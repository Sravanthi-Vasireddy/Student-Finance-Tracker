import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { useFinance } from "./FinanceContext";
import Layout from "./Layout";
import "./Analytics.css";

function Analytics() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { refresh } = useFinance();

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (!user) navigate("/");
    else fetchTransactions();
  }, [refresh]);

  const fetchTransactions = async () => {
    const res = await axios.get(
      `http://localhost:5000/expenses/${user.id}`
    );
    setTransactions(res.data);
  };

  /* ================= TOTAL CALCULATIONS ================= */

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  /* ================= PIE DATA ================= */

  const pieData = [
    { name: "Income", value: totalIncome },
    { name: "Expenses", value: totalExpense }
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  /* ================= MONTHLY GROUPING ================= */

  const monthlyMap = {};

  transactions.forEach(t => {
    if (!t.created_at) return;

    const date = new Date(t.created_at);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = {
        name: date.toLocaleString("default", { month: "short" }),
        income: 0,
        expense: 0,
        sortKey: monthKey
      };
    }

    if (t.type === "income") {
      monthlyMap[monthKey].income += Number(t.amount);
    } else {
      monthlyMap[monthKey].expense += Number(t.amount);
    }
  });

  const monthlyData = Object.values(monthlyMap)
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .map(({ sortKey, ...rest }) => rest);

  return (
    <Layout>
      <div className="analytics-page">
        <h2>Analytics</h2>
        <p>Real-time breakdown of your finances</p>

        <div className="analytics-grid">

          {/* PIE CHART */}
          <div className="analytics-card">
            <h3>Income vs Expenses</h3>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  outerRadius={100}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* BAR CHART */}
          <div className="analytics-card">
            <h3>Monthly Income vs Expense</h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#22c55e" />
                <Bar dataKey="expense" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* LINE CHART */}
          <div className="analytics-card full-width">
            <h3>Spending Trend</h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#ef4444"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Analytics;