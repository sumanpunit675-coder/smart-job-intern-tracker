
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

const API_BASE_URL = "http://localhost:8000";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registrationSuccess =
    location.state?.registrationSuccess;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/user/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          // Browser will handle the authentication cookie.
          credentials: "include",

          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          "Login failed. Please check your credentials."
        );
      }

      // Do not save the JWT in localStorage or sessionStorage.
      // FastAPI should have set an HttpOnly cookie.

      navigate("/dashboard", { replace: true });

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend and CORS settings."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <Link to="/" className="login-brand">
        Smart<span>Intern</span>
      </Link>

      <section className="login-frame">
        <div className="login-card">

          <div className="login-heading">
            <div className="login-symbols">
              <span>◀</span>
              <span className="login-heart">♥</span>
            </div>

            <h1>LOGIN</h1>

            <p>
              Welcome back! Continue your career journey.
            </p>

            {registrationSuccess && (
              <p className="login-message" role="status">
                Account created successfully! Please sign in.
              </p>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="login-form"
          >
            {/* Email */}
            <label
              className="sr-only"
              htmlFor="login-email"
            >
              Email address
            </label>

            <input
              id="login-email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password */}
            <div className="login-password-wrapper">
              <label
                className="sr-only"
                htmlFor="login-password"
              >
                Password
              </label>

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Error */}
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="login-links">
            <Link to="/register">
              Create an account
            </Link>
          </div>

        </div>
      </section>

      <p className="login-footer">
        Developed by Punit suman
      </p>
    </main>
  );
}

export default Login;
