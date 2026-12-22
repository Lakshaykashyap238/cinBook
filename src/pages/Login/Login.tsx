
import { useState } from "react";
import {
  Eye,
  EyeOff,
  Film,
  LockKeyhole,
  User,
} from "lucide-react";

import LoginPageBackground from "./loginPageBack";
import "./Login.css";

interface LoginProps {
  onLogin?: (userId: string, password: string) => void;
  onCreateAccount?: () => void;
}

const Login = ({ onLogin, onCreateAccount }: LoginProps) => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userId.trim() || !password.trim()) {
      alert("Please enter your User ID and Password.");
      return;
    }

    if (onLogin) {
      onLogin(userId, password);
    } else {
      alert("Login UI ready! Authentication will be connected next.");
    }
  };

  return (
    <LoginPageBackground>
      <section className="login-container">

        {/* Brand */}
        <div className="login-brand">
          <div className="brand-icon">
            <Film size={27} />
          </div>

          <h1>
            CIN<span>BOOK</span>
          </h1>

          <p>YOUR MOVIE. YOUR EXPERIENCE.</p>
        </div>

        {/* Login Card */}
        <div className="login-card">

          <div className="login-heading">
            <h2>Welcome Back</h2>
            <p>Sign in to continue your movie experience.</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* User ID */}
            <div className="login-input-group">
              <label htmlFor="userId">User ID / Email</label>

              <div className="login-input-wrapper">
                <User size={19} />

                <input
                  type="text"
                  id="userId"
                  placeholder="Enter your User ID or Email"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-input-group">
              <label htmlFor="password">Password</label>

              <div className="login-input-wrapper">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  alert("Forgot password will be added next.")
                }
              >
                Forgot Password?
              </button>
            </div>

            {/* Sign In */}
            <button type="submit" className="login-submit-btn">
              Sign In
              <span>→</span>
            </button>

          </form>

          {/* Signup Navigation */}
          <div className="login-signup">
            <p>
              New to CINBOOK?
              <button
                type="button"
                onClick={onCreateAccount}
              >
                Create Account
              </button>
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>© 2026 CINBOOK. All rights reserved.</p>
          <p>Experience Cinema Like Never Before.</p>
        </div>

      </section>
    </LoginPageBackground>
  );
};

export default Login;
