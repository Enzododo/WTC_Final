import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconWallet } from "../components/Icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const { login, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isRegister) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-side">
        <div className="auth-side-brand">
          <IconWallet size={26} />
          Finance Tracker
        </div>
        <blockquote>
          "Every dollar tells a story. Keep the ledger, and the story keeps you honest."
        </blockquote>
        <cite>A running record of where your money goes</cite>
      </div>

      <div className="auth-page-form-side">
        <form onSubmit={handleSubmit} className="auth-form">
          <h1>{isRegister ? "Create account" : "Welcome back"}</h1>
          <p className="auth-form-subtitle">
            {isRegister ? "Start your ledger in under a minute." : "Sign in to see today's balance."}
          </p>
          {error && <p className="error">{error}</p>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">{isRegister ? "Create account" : "Sign in"}</button>
          <div className="divider">or</div>
          <button type="button" onClick={handleGoogleLogin} className="google-btn">
            Continue with Google
          </button>
          <p className="toggle-auth" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Already have an account? Sign in" : "No account? Register"}
          </p>
        </form>
      </div>
    </div>
  );
}
