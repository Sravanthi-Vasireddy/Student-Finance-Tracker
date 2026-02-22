import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FinanceProvider } from "./FinanceContext";

import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Transactions from "./Transactions";
import Savings from "./Savings";
import Analytics from "./Analytics";
import Profile from "./Profile";
// import Analytics from "./Analytics";
// import Profile from "./Profile";

function App() {
  return (
    <FinanceProvider>
      <Router>
        <Routes>

          {/* Auth */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Main Pages */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />

          {/* Optional (if created) */}
          {/* <Route path="/analytics" element={<Analytics />} /> */}
          {/* <Route path="/profile" element={<Profile />} /> */}

        </Routes>
      </Router>
    </FinanceProvider>
  );
}

export default App;