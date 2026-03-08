import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { API_BASE_URL } from "../config/api";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    
    try {
      const response = await fetch(`${API_BASE_URL}/api/signup/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const responseText = await response.text();
      const data = responseText ? JSON.parse(responseText) : {};

      if (response.ok) {
        setMessage("✅ Account created! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(data.error || "Signup failed");
      }
    } catch (err) {
      setMessage(`Connection failed. Please ensure the backend is running.`);
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-6 py-24 animate-fade-in">
      <div className="w-full max-w-md">
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-50 border border-accent-200 mb-6 animate-scale-in">
            <span className="text-sm font-semibold text-accent-700">Join NewsXpose</span>
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-3 tracking-tight">Create Account</h1>
          <p className="text-neutral-600 text-base">Start verifying news today</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-semibold text-center border ${message.startsWith("✅")
            ? "bg-success/10 border-success/30 text-success"
            : "bg-danger/10 border-danger/30 text-danger"
            }`}>
            {message}
          </div>
        )}

        <div className="card-modern p-8">
          <form onSubmit={handleSignup} className="space-y-5" autoComplete="off">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700">Full Name</label>
              <input
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="input-modern input-premium"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-neutral-700">Email Address</label>
              <input
                type="email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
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
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-neutral-600 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-accent-500 hover:text-accent-600 transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
