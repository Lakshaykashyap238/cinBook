
import { useState } from "react";
import {
  Eye,
  EyeOff,
  Film,
  User,
  Mail,
  LockKeyhole,
  UserPlus,
  AtSign,
} from "lucide-react";

import LoginPageBackground from "../loginPageBack";
import "./SignUp.css";

interface Account {
  name: string;
  userId: string;
  email: string;
  password: string;
}

interface SignUpProps {
  onCreateAccount: (account: Account) => void;
  onSignIn?: () => void;
}

const SignUp = ({ onCreateAccount, onSignIn }: SignUpProps) => {
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    const account: Account = {
      name: name.trim(),
      userId: userId.trim(),
      email: email.trim(),
      password,
    };

    onCreateAccount(account);
  };

  return (
    <LoginPageBackground>
      <div className="signup-page">
        <div className="signup-card">

          {/* Logo */}
          <div className="signup-logo">
            <Film size={30} />
            <span>
              CIN<span>BOOK</span>
            </span>
          </div>

          {/* Heading */}
          <div className="signup-heading">
            <h1>Create Account</h1>
            <p>Join CinBook and enjoy your movie experience.</p>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="signup-input-group">
              <label>Full Name</label>

              <div className="signup-input-wrapper">
                <User size={18} />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* User ID */}
            <div className="signup-input-group">
              <label>User ID</label>

              <div className="signup-input-wrapper">
                <AtSign size={18} />

                <input
                  type="text"
                  placeholder="Create your user ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  minLength={3}
                />
              </div>
            </div>

            {/* Email */}
            <div className="signup-input-group">
              <label>Email Address</label>

              <div className="signup-input-wrapper">
                <Mail size={18} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="signup-input-group">
              <label>Password</label>

              <div className="signup-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="signup-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="signup-input-group">
              <label>Confirm Password</label>

              <div className="signup-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="signup-eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="signup-submit-btn">
              <UserPlus size={18} />
              Create Account
            </button>

          </form>

          {/* Sign In Footer */}
          <div className="signup-footer">
            <p>
              Already have an account?

              <button type="button" onClick={onSignIn}>
                Sign In
              </button>
            </p>
          </div>

        </div>
      </div>
    </LoginPageBackground>
  );
};

export default SignUp;
