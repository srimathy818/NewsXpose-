import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { API_BASE_URL } from "../config/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    
    const params = new URLSearchParams(window.location.search);
    const redirectPath = params.get("redirect") || "/check";

    try {
      const res = await fetch(`${API_BASE_URL}/api/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include"
      });

      const responseText = await res.text();
      const data = responseText ? JSON.parse(responseText) : {};

      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("isAdmin", data.is_admin);

        if (data.is_admin) {
          navigate("/admin-panel");
        } else {
          navigate(redirectPath);
        }
      }
    } catch (err) {
      setError(`Connection failed. Please ensure the backend is running.`);
    }

    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-6 py-24 animate-fade-in">
      <div className="w-full max-w-md">
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-6 animate-scale-in">
            <span className="text-sm font-semibold text-primary-700">Secure Authentication</span>
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-3 tracking-tight">Welcome Back</h1>
          <p className="text-neutral-600 text-base">Access your intelligence dashboard</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger text-sm font-semibold text-center">
            {error}
          </div>
        )}

        <div className="card-modern p-8">
          <form onSubmit={handleLogin} className="space-y-5" autoComplete="off">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700">Email Address</label>
              <input
                type="email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@newsxpose.com"
                className="input-modern input-premium"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-neutral-700">Password</label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-neutral-400 hover:text-accent-500 transition-colors focus:outline-none"
                >
                  {showPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                </button>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-modern input-premium"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3.5 text-base btn-premium"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-neutral-600 text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-accent-500 hover:text-accent-600 transition-colors">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
