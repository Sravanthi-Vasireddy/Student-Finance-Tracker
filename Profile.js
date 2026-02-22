import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { useFinance } from "./FinanceContext";
import Layout from "./Layout";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const { triggerRefresh } = useFinance();
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    monthly_budget: 0
  });

  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      setFormData({
        name: user.name,
        email: user.email,
        monthly_budget: user.monthly_budget || 0
      });

      fetchData();
    }
  }, []);

  const fetchData = async () => {
    const tx = await axios.get(
      `http://localhost:5000/expenses/${user.id}`
    );
    setTransactions(tx.data);

    const gl = await axios.get(
      `http://localhost:5000/goals/${user.id}`
    );
    setGoals(gl.data);
  };

  /* ================= SAVE PROFILE ================= */

  const handleSave = async () => {
    await axios.put(
      `http://localhost:5000/update-profile/${user.id}`,
      formData
    );

    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, ...formData })
    );

    triggerRefresh();
    alert("Profile updated successfully ✅");
  };

  /* ================= BADGE LOGIC ================= */

  const firstTransaction = transactions.length >= 1;
  const goalSetter = goals.length >= 1;
  const budgetPro = formData.monthly_budget > 0;
  const consistentTracker = transactions.length >= 10;

  return (
    <Layout>
      <div className="profile-page">

        <div className="welcome-text">
          Welcome back, {user?.name}
        </div>

        <h2>Profile</h2>
        <p>Manage your account settings</p>

        {/* Account Settings */}
        <div className="profile-card">
          <h3>Account Settings</h3>

          <label>Email</label>
          <input
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <label>Full Name</label>
          <input
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label>Monthly Budget (₹)</label>
          <input
            type="number"
            value={formData.monthly_budget}
            onChange={(e) =>
              setFormData({
                ...formData,
                monthly_budget: e.target.value
              })
            }
          />

          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>

        {/* Badges */}
        <div className="profile-card">
          <h3>Achievement Badges</h3>

          <div className="badges">

            <div className={`badge ${firstTransaction ? "active" : ""}`}>
              📈
              <h4>First Transaction</h4>
              <p>Add your first transaction</p>
            </div>

            <div className={`badge ${goalSetter ? "active" : ""}`}>
              🎯
              <h4>Goal Setter</h4>
              <p>Create a savings goal</p>
            </div>

            <div className={`badge ${budgetPro ? "active" : ""}`}>
              💰
              <h4>Budget Pro</h4>
              <p>Set a monthly budget</p>
            </div>

            <div className={`badge ${consistentTracker ? "active" : ""}`}>
              🏆
              <h4>Consistent Tracker</h4>
              <p>Log 10+ transactions</p>
            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Profile;