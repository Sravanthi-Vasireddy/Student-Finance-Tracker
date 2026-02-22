import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "./Layout";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchTransactions();
      fetchGoals();
    }
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/expenses/${user.id}`
      );
      setTransactions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchGoals = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/goals/${user.id}`
      );
      setGoals(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= CALCULATIONS ================= */

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalSaved = goals
    .reduce((sum, g) => sum + Number(g.saved), 0);

  const budgetLeft = totalIncome - totalExpense - totalSaved;

  /* ================= UI ================= */

  return (
    <Layout>
      <div className="welcome-text">
        Welcome back, {user?.name}
      </div>

      <h2 className="dashboard-title">Dashboard</h2>
      <p className="dashboard-subtitle">
        Financial Overview
      </p>

      {/* Stat Cards */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-info">
            <p>Total Income</p>
            <h3>₹{totalIncome}</h3>
          </div>
          <div className="icon green"></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Total Expenses</p>
            <h3>₹{totalExpense}</h3>
          </div>
          <div className="icon red"></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Total Saved</p>
            <h3>₹{totalSaved}</h3>
          </div>
          <div className="icon blue"></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Budget Left</p>
            <h3>₹{budgetLeft}</h3>
          </div>
          <div className="icon yellow"></div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="bottom-grid">

        <div className="bottom-card">
          <h4>Recent Transactions</h4>
          {transactions.length === 0 ? (
            <p>No transactions yet. Add your first one!</p>
          ) : (
            transactions.slice(0, 5).map((t) => (
              <div key={t.id} className="transaction-row">
                {t.title} - ₹{t.amount}
              </div>
            ))
          )}
        </div>

        <div className="bottom-card">
          <h4>Savings Goals</h4>
          {goals.length === 0 ? (
            <p>No savings goals yet. Create one to get started!</p>
          ) : (
            goals.slice(0, 3).map((g) => (
              <div key={g.id}>
                {g.title} - ₹{g.saved} / ₹{g.target}
              </div>
            ))
          )}
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;