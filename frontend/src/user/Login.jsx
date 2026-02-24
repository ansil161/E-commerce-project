import { useNavigate, Link } from "react-router-dom";
import "./styles/Lg.css";
import { useEffect, useState } from "react";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../api/api";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    await api.post("auth/login/", { email, password });


    const me = await api.get("auth/me/");

    const user = me.data;
    localStorage.setItem("user", JSON.stringify(user));

    toast.success("Login successful");

    if (user.role === "admin") {
      navigate("/Dash");
    } else {
      navigate("/");
    }
  } catch (err) {
    const msg = err.response?.data?.message || "Invalid email or password";
    setError(msg);
    toast.error(msg);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="logincontainer">
      <form className="loginform" onSubmit={handleLogin}>
        <h1 className="title">Login to Your Account</h1>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <span className="error">{error}</span>}

        <button type="submit" className="loginbutton" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="signuptext">
          Don't have an account? <Link to="/Register">Sign up here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login