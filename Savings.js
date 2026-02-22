import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFinance } from "./FinanceContext";
import Layout from "./Layout";
import "./Savings.css";

function Savings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { triggerRefresh } = useFinance();

  const [goals, setGoals] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [addMoneyModal, setAddMoneyModal] = useState(false);

  const [editId, setEditId] = useState(null);
  const [selectedGoalId, setSelectedGoalId] = useState(null);
  const [addAmount, setAddAmount] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    target: "",
    saved: 0,
    location: "Cash",
  });

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchGoals();
      fetchTransactions();
    }
  }, []);

  const fetchGoals = async () => {
    const res = await axios.get(
      `http://localhost:5000/goals/${user.id}`
    );
    setGoals(res.data);
  };

  const fetchTransactions = async () => {
    const res = await axios.get(
      `http://localhost:5000/expenses/${user.id}`
    );
    setTransactions(res.data);
  };

  /* Budget calculation */
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalSaved = goals
    .reduce((sum, g) => sum + Number(g.saved), 0);

  const availableBudget =
    totalIncome - totalExpense - totalSaved;

  /* Add / Update Goal */
  const handleSubmit = async () => {
    if (editId) {
      await axios.put(
        `http://localhost:5000/update-goal/${editId}`,
        formData
      );
    } else {
      await axios.post("http://localhost:5000/add-goal", {
        user_id: user.id,
        title: formData.title,
        target: formData.target,
        location: formData.location,
      });
    }

    setShowModal(false);
    setFormData({
      title: "",
      target: "",
      saved: 0,
      location: "Cash",
    });
    setEditId(null);
    fetchGoals();
    triggerRefresh();
  };

  /* Add Money */
  const handleAddMoney = async () => {
    if (!addAmount || addAmount <= 0) {
      alert("Enter valid amount");
      return;
    }

    if (addAmount > availableBudget) {
      alert("Not enough budget ❌");
      return;
    }

    await axios.put(
      `http://localhost:5000/add-to-goal/${selectedGoalId}`,
      { amount: Number(addAmount) }
    );

    setAddMoneyModal(false);
    setAddAmount("");
    fetchGoals();
    triggerRefresh();
  };

  /* Delete */
  const deleteGoal = async (id) => {
    await axios.delete(
      `http://localhost:5000/delete-goal/${id}`
    );
    fetchGoals();
    triggerRefresh();
  };

  const editGoal = (goal) => {
    setFormData(goal);
    setEditId(goal.id);
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="savings-page">
        <h2>Savings Goals</h2>
        <p>Available Budget: ₹{availableBudget}</p>

        <button
          className="new-goal-btn"
          onClick={() => setShowModal(true)}
        >
          + New Goal
        </button>

        {goals.map((goal) => {
          const percent =
            (goal.saved / goal.target) * 100;

          return (
            <div key={goal.id} className="goal-card">
              <h3>{goal.title}</h3>
              <p>
                ₹{goal.saved} / ₹{goal.target}
              </p>
              <p className="location-text">
                Saved in: {goal.location}
              </p>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>

              <button
                onClick={() => {
                  setSelectedGoalId(goal.id);
                  setAddMoneyModal(true);
                }}
              >
                Add Money
              </button>

              <button onClick={() => editGoal(goal)}>
                Edit
              </button>

              <button onClick={() => deleteGoal(goal.id)}>
                Delete
              </button>
            </div>
          );
        })}

        {/* Add Goal Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <input
                placeholder="Goal Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Target Amount"
                value={formData.target}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    target: e.target.value,
                  })
                }
              />

              <select
                value={formData.location}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: e.target.value,
                  })
                }
              >
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="UPI">UPI</option>
                <option value="Wallet">Wallet</option>
                <option value="Fixed Deposit">Fixed Deposit</option>
                <option value="Other">Other</option>
              </select>

              <button onClick={handleSubmit}>
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        )}

        {/* Add Money Modal */}
        {addMoneyModal && (
          <div className="modal-overlay">
            <div className="modal">
              <input
                type="number"
                placeholder="Enter amount"
                value={addAmount}
                onChange={(e) =>
                  setAddAmount(e.target.value)
                }
              />

              <button onClick={handleAddMoney}>
                Add
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Savings;