const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => {
  res.send("Backend running ✅");
});

/* ================= REGISTER ================= */
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.log("Register Error:", err);
      return res.status(500).send("DB Error ❌");
    }

    res.json({
      message: "User registered ✅",
      userId: result.insertId,
    });
  });
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log("Login Error:", err);
      return res.status(500).send("DB Error ❌");
    }

    if (result.length > 0) {
      res.json(result[0]);   // 👈 IMPORTANT (returns full user object)
    } else {
      res.status(401).send("Invalid credentials ❌");
    }
  });
});

/* ================= ADD EXPENSE ================= */
app.post("/add-expense", (req, res) => {
  const { user_id, title, amount, type } = req.body;

  const sql =
    "INSERT INTO expenses (user_id, title, amount, type) VALUES (?, ?, ?, ?)";

  db.query(sql, [user_id, title, amount, type], (err) => {
    if (err) {
      console.log("Add Expense Error:", err);
      return res.status(500).send("DB Error ❌");
    }

    res.json({ message: "Expense added ✅" });
  });
});

/* ================= GET EXPENSES ================= */
app.get("/expenses/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = "SELECT * FROM expenses WHERE user_id=?";

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.log("Fetch Expense Error:", err);
      return res.status(500).send("DB Error ❌");
    }

    res.json(result);
  });
});
app.delete("/delete-expense/:id", (req, res) => {
  const sql = "DELETE FROM expenses WHERE id=?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).send("Error deleting");
    res.send("Deleted successfully");
  });
});
app.put("/update-expense/:id", (req, res) => {
  const { title, amount, type } = req.body;

  const sql =
    "UPDATE expenses SET title=?, amount=?, type=? WHERE id=?";

  db.query(sql, [title, amount, type, req.params.id], (err) => {
    if (err) return res.status(500).send("Error updating");
    res.send("Updated successfully");
  });
});
app.post("/add-goal", (req, res) => {
  const { user_id, title, target, location } = req.body;

  const sql =
    "INSERT INTO savings_goals (user_id, title, target, saved, location) VALUES (?, ?, ?, 0, ?)";

  db.query(sql, [user_id, title, target, location], (err) => {
    if (err) return res.status(500).send("Error adding goal");
    res.send("Goal added");
  });
});
app.get("/goals/:userId", (req, res) => {
  const sql = "SELECT * FROM savings_goals WHERE user_id=?";

  db.query(sql, [req.params.userId], (err, result) => {
    if (err) return res.status(500).send("Error fetching goals");
    res.json(result);
  });
});
app.put("/update-goal/:id", (req, res) => {
  const { title, target, saved, location } = req.body;

  const sql =
    "UPDATE savings_goals SET title=?, target=?, saved=?, location=? WHERE id=?";

  db.query(sql, [title, target, saved,location, req.params.id], (err) => {
    if (err) return res.status(500).send("Error updating");
    res.send("Updated successfully");
  });
});
app.delete("/delete-goal/:id", (req, res) => {
  const sql = "DELETE FROM savings_goals WHERE id=?";

  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).send("Error deleting");
    res.send("Deleted successfully");
  });
});
app.put("/add-to-goal/:id", (req, res) => {
  const { amount } = req.body;

  const sql = `
    UPDATE savings_goals
    SET saved = saved + ?
    WHERE id = ?
  `;

  db.query(sql, [amount, req.params.id], (err) => {
    if (err) {
      console.log("Add Money Error:", err);
      return res.status(500).send("Error adding money");
    }

    res.json({ message: "Money added to savings ✅" });
  });
});

/* ================= UPDATE PROFILE ================= */
app.put("/update-profile/:id", (req, res) => {
  const { name, email, monthly_budget } = req.body;

  const sql =
    "UPDATE users SET name=?, email=?, monthly_budget=? WHERE id=?";

  db.query(
    sql,
    [name, email, monthly_budget, req.params.id],
    (err) => {
      if (err) {
        console.log("Update Profile Error:", err);
        return res.status(500).send("Error updating profile");
      }

      res.json({ message: "Profile updated successfully" });
    }
  );
});
/* ================= START SERVER ================= */
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});