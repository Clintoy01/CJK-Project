import { useState } from "react";
import { User, Lock } from "lucide-react";
import "../styles/Login.css";

export default function Login({ onLogin }) {
  const [form, setForm]       = useState({ username: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.username, password: form.password })
      });

      const result = await response.json();

      if (result.success) {
        // Store token in sessionStorage (clears on tab close)
        sessionStorage.setItem("auth_token", result.token);
        sessionStorage.setItem("auth_user",  JSON.stringify(result.user));
        onLogin(result.user);
      } else {
        setError(result.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* Background decoration */}
      <div className="login-bg">
        <div className="bg-diamond bg-d1">◆</div>
        <div className="bg-diamond bg-d2">◇</div>
        <div className="bg-diamond bg-d3">⬟</div>
        <div className="bg-diamond bg-d4">◈</div>
      </div>

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <span className="login-logo-icon">◆</span>
          <span className="login-logo-text">BEBENG<span>👑</span></span>
        </div>

        <div className="login-header">
          <h1>Welcome back</h1>
          <p>Sign in to your dashboard</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {/* Username */}
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className={`input-wrap ${error ? "input-error" : ""}`}>
              <span className="input-icon"><User size={18} /></span>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Enter your username"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className={`input-wrap ${error ? "input-error" : ""}`}>
              <span className="input-icon"><Lock size={18} /></span>
              <input
                id="password"
                name="password"
                type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="toggle-pass"
                onClick={() => setShowPass(!showPass)}
                tabIndex={-1}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="login-error">
              <span>⚠</span> {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className={`login-btn ${loading ? "loading" : ""}`}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner" />
            ) : (
              <>Sign In <span>◆</span></>
            )}
          </button>
        </form>

        <p className="login-footer">
          Protected by <span>BEBENG 👑</span> Authentication
        </p>
      </div>
    </div>
  );
}


