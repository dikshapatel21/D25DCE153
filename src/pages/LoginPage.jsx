
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("customer@example.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      login(data.user, data.token, data.user.role);

      if (data.user.role === "agent") {
        navigate("/agent");
      } else {
        navigate("/my-parcels");
      }
    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            ✦ SMART & RELIABLE DELIVERY
          </span>

          <h1>
            Deliver More.
            <br />
            <span>Worry Less.</span>
          </h1>

          <p className="hero-description">
            Your parcels deserve the fastest and safest journey.
            Experience simple booking, reliable delivery and
            convenient parcel tracking with SwiftParcel.
          </p>

          <div className="hero-features" id="services">
            <div className="feature">
              <span className="feature-icon">📦</span>
              <div>
                <h4>Easy Booking</h4>
                <p>Book parcels in seconds</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-icon">🚚</span>
              <div>
                <h4>Fast Delivery</h4>
                <p>Reliable parcel service</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-icon">🔒</span>
              <div>
                <h4>Safe Shipping</h4>
                <p>Your parcel, our priority</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-card" id="login-form">
          <div className="login-icon">📦</div>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Login to continue with SwiftParcel
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="error-message">{error}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to SwiftParcel →"}
            </button>
          </form>

          <div className="login-note">
            🔐 Secure and simple demo login
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>
          © 2026 SwiftParcel. Delivering happiness, one parcel at a time.
        </p>
      </footer>
    </div>
  );
}

export default LoginPage;
