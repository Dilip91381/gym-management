import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  Apple,
  Dumbbell,
  Eye,
  EyeOff,
  Fingerprint,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err: unknown) {
      const response = (
        err as { response?: { data?: { message?: string } } }
      ).response;
      setError(response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="iron-login">
      <div className="iron-login-shade" aria-hidden="true" />

      <div className="iron-login-shell">
        <header className="iron-brand">
          <div className="iron-brand-icon">
            <Dumbbell size={35} strokeWidth={2.4} />
            <Activity size={28} strokeWidth={2.5} />
          </div>
          <div>
            <strong>IRON PULSE</strong>
            <span>FITNESS & PERFORMANCE CLUB</span>
          </div>
        </header>

        <section className="iron-welcome">
          <h1>WELCOME BACK</h1>
          <p>Log in to fuel your fitness journey</p>
        </section>

        <form className="iron-form" onSubmit={handleSubmit}>
          <label className="iron-field">
            <Mail size={23} />
            <input
              type="email"
              placeholder="Email or Member ID"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />
          </label>

          <label className="iron-field">
            <LockKeyhole size={23} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={23} /> : <Eye size={23} />}
            </button>
          </label>

          {error && <p className="iron-error">{error}</p>}

          <button type="button" className="iron-forgot">
            Forgot Password?
          </button>

          <button
            type="submit"
            className="iron-submit"
            disabled={submitting}
          >
            {submitting ? "LOGGING IN..." : "LOG IN"}
          </button>
        </form>

        <div className="iron-divider"><span>or continue with</span></div>

        <div className="iron-social">
          <button type="button">
            <span className="google-mark">G</span>
            <b>Google</b>
          </button>
          <button type="button">
            <Apple size={29} fill="currentColor" />
            <b>Apple</b>
          </button>
        </div>

        <button type="button" className="iron-biometric">
          <Fingerprint size={26} />
          <span>Quick Login with Biometrics</span>
        </button>

        <p className="iron-signup">
          Don&apos;t have an account?
          <Link to="/register">Join Iron Pulse</Link>
        </p>
      </div>
    </main>
  );
}
