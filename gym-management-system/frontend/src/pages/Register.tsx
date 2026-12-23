import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Apple,
  ArrowRight,
  Check,
  Dumbbell,
  Eye,
  EyeOff,
  Fingerprint,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const goals = ["Weight Loss", "Endurance", "General Fitness"];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [goal, setGoal] = useState("General Fitness");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [terms, setTerms] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(name, email, password);
      navigate("/login");
    } catch (err: unknown) {
      const response = (
        err as { response?: { data?: { message?: string } } }
      ).response;
      setError(response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="register-page">
      <section className="register-visual">
        <div className="register-shade" aria-hidden="true" />
        <Link to="/register" className="register-brand">
          <span><Dumbbell size={32} /></span>
          <b>FITZONE</b>
          <small>FUEL YOUR PROGRESS</small>
        </Link>

        <div className="register-benefits">
          <h2><span>★</span> Interactive Member Perks</h2>
          <ul>
            <li><Check size={15} /> 24/7 Premium Gym Access</li>
            <li><Check size={15} /> Personalized Workout & Diet Plans</li>
            <li><Check size={15} /> Class Booking & Trainer Tracking</li>
            <li><Check size={15} /> Live Gym Capacity - 42% Optimal</li>
          </ul>

          <div className="membership-panel">
            <p>Membership Tier Quick-Selector</p>
            <div>
              <span>Basic</span>
              <span>Pro Popular</span>
              <span>Elite</span>
            </div>
          </div>

          <div className="active-members">
            <span>Join 12,450+ Active Members</span>
            <i />
          </div>
        </div>
      </section>

      <section className="register-form-side">
        <div className="register-top-actions">
          <Link to="/register" className="active">Join FitZone</Link>
          <Link to="/login">Sign In</Link>
        </div>

        <div className="register-card">
          <div className="register-heading">
            <h1>CREATE YOUR ACCOUNT</h1>
            <p>Step 1 of 2: Account Details</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="register-field">
              <span>Full Name</span>
              <div>
                <UserRound size={18} />
                <input
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                />
                {name && <Check size={16} />}
              </div>
            </label>

            <label className="register-field">
              <span>Email Address</span>
              <div>
                <Mail size={18} />
                <input
                  type="email"
                  placeholder="alex.morgan@fitzone.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
                {email && <Check size={16} />}
              </div>
            </label>

            <label className="register-field">
              <span>Password</span>
              <div>
                <LockKeyhole size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <div className="password-meter">
              <div>
                {[1, 2, 3, 4].map((level) => (
                  <i key={level} className={strength >= level ? "filled" : ""} />
                ))}
              </div>
              <span>Password strength: {strength >= 3 ? "Strong" : "Keep improving"}</span>
            </div>

            <fieldset className="goal-selector">
              <legend>Select Primary Goal</legend>
              <div>
                {goals.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={goal === item ? "selected" : ""}
                    onClick={() => setGoal(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="register-checks">
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                <span><Check size={12} /></span>
                Remember me
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(event) => setTerms(event.target.checked)}
                />
                <span><Check size={12} /></span>
                I agree to Terms & Conditions
              </label>
            </div>

            {error && <p className="register-error">{error}</p>}

            <button
              type="submit"
              className="register-submit"
              disabled={submitting || !terms}
            >
              {submitting ? "CREATING ACCOUNT..." : "CREATE ACCOUNT & START FREE TRIAL"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="register-divider"><span>or continue with</span></div>

          <div className="register-social">
            <button type="button"><span className="google-mark">G</span> Google</button>
            <button type="button"><Apple size={23} fill="currentColor" /> Apple</button>
          </div>

          <button type="button" className="register-biometric">
            <Fingerprint size={22} /> Quick Login with Fingerprint / Face ID
          </button>

          <p className="register-login">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
