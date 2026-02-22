import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFinance } from "./FinanceContext";
import Layout from "./Layout";
import "./Transactions.css";

function Transactions() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { triggerRefresh } = useFinance();

  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
  });

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchTransactions();
    }
  }, []);

  const fetchTransactions = async () => {
    const res = await axios.get(
      `http://localhost:5000/expenses/${user.id}`
    );
    setTransactions(res.data);
  };

  /* ================= ADD / UPDATE ================= */

  const handleSubmit = async () => {
    if (editId) {
      await axios.put(
        `http://localhost:5000/update-expense/${editId}`,
        formData
      );
    } else {
      await axios.post("http://localhost:5000/add-expense", {
        user_id: user.id,
        title: formData.title,
        amount: formData.amount,
        type: formData.type,
      });
    }

    setShowModal(false);
    setFormData({ title: "", amount: "", type: "expense" });
    setEditId(null);
    fetchTransactions();
    triggerRefresh();
  };

  /* ================= DELETE ================= */

  const deleteTransaction = async (id) => {
    await axios.delete(
      `http://localhost:5000/delete-expense/${id}`
    );
    fetchTransactions();
    triggerRefresh();
  };

  /* ================= EDIT ================= */

  const editTransaction = (t) => {
    setFormData(t);
    setEditId(t.id);
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="transactions-page">
        <h2>Transactions</h2>

        <button
          className="add-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Transaction
        </button>

        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>₹{t.amount}</td>
                  <td>{t.type}</td>
                  <td>
                    <button onClick={() => editTransaction(t)}>
                      Edit
                    </button>
                    <button onClick={() => deleteTransaction(t.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>{editId ? "Edit" : "Add"} Transaction</h3>

              <input
                placeholder="Title"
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
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value,
                  })
                }
              />

              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value,
                  })
                }
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <button onClick={handleSubmit}>
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Transactions;