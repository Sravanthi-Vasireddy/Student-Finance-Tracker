import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";   // IMPORTANT

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/register", {
        name,
        email,
        password,
      });

      alert("Registered Successfully ✅");
      navigate("/");
    } catch (err) {
      alert("Error registering ❌");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
  type="text"
  name="random-email-field-123"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  autoComplete="new-password"
/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Register
        </button>

        <p onClick={() => navigate("/")} className="login-link">
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;