import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Branding panel - hidden on small screens */}
      <div className="hidden md:flex md:w-1/2 bg-navy text-white flex-col justify-center px-16">
        <div className="flex items-center gap-2 text-amber font-display font-semibold text-xl mb-6">
          <GraduationCap size={28} />
          Placement Tracker
        </div>
        <h1 className="font-display text-3xl font-semibold leading-snug mb-4">
          Track every application, <br /> one stage at a time.
        </h1>
        <p className="text-white/60 max-w-sm">
          From "Applied" to "Selected" — keep your companies, tasks and DSA
          progress in one dashboard built for placement season.
        </p>
        <div className="flex gap-2 mt-10 font-mono text-xs text-white/50">
          <span className="px-3 py-1 rounded-full bg-white/10">Applied</span>
          <span className="px-3 py-1 rounded-full bg-white/10">OA</span>
          <span className="px-3 py-1 rounded-full bg-white/10">Interview</span>
          <span className="px-3 py-1 rounded-full bg-amber/20 text-amber">
            Selected
          </span>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="md:hidden flex items-center gap-2 text-navy font-display font-semibold text-lg mb-8">
            <GraduationCap size={24} className="text-amber" />
            Placement Tracker
          </div>

          <h2 className="text-2xl font-display font-semibold text-navy mb-1">
            Welcome back
          </h2>
          <p className="text-ink-muted text-sm mb-6">
            Log in to see your placement dashboard.
          </p>

          {error && (
            <p className="bg-danger/10 text-danger text-sm rounded-lg px-3 py-2 mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary mt-2">
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="text-sm text-ink-muted mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-indigo font-medium">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
