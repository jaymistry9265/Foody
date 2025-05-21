import React, { useState } from "react";
import "./Login.css";
import { GoogleLogin } from "@react-oauth/google";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../Feactures/userSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // loading state
  const [error, setError] = useState(""); // error message
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear any previous errors
    setIsLoading(true); // Set loading state to true

    try {
      const res = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include", // 🔥 This sends/receives cookies
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setIsLoading(false);
        return;
      }

      dispatch(loginSuccess(data)); // data = { user, token }
      if (rememberMe) {
        localStorage.setItem("user", JSON.stringify(data));
      }
      alert("Login successful");
      navigate("/"); // Navigate to home
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    setIsLoading(true); // Set loading state to true

    try {
      const res = await fetch("http://localhost:5000/users/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: credentialResponse.credential }),
        credentials: "include", // ✅ this enables sending/receiving cookies
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Google login failed");
        setIsLoading(false);
        return;
      }

      dispatch(loginSuccess(data));
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/"); // Navigate to home
    } catch (error) {
      console.error(error);
      setError("Something went wrong");
      setIsLoading(false);
    }
  };

  return (
    <div className="loginWrapper">
      <div className="card">
        <h2 className="title">Welcome Back</h2>
        <p className="subtitle">Login to your account</p>
        <form onSubmit={handleSubmit} className="form">
          <label className="label">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            required
          />

          <div className="checkboxContainer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="checkbox"
            />
            <label className="rememberMe">Remember me</label>
          </div>

          <button type="submit" className="button" disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}{" "}
        {/* Display error message */}
        <div className="divider">or</div>
        <div className="social">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => console.log("Google login failed")}
          />
        </div>
        <p className="signupLink">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
