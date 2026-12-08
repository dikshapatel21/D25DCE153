
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [role, setRole] = useState("customer");

  const handleLogin = (e) => {
    e.preventDefault();

    login(name, "demo-token-123", role);

    if (role === "agent") {
      navigate("/agent");
    } else {
      navigate("/book");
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

            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Login As</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">Customer</option>
              <option value="agent">Agent</option>
            </select>

            <button type="submit" className="login-button">
              Login to SwiftParcel →
            </button>

          </form>

          <div className="login-note">
            🔐 Secure and simple demo login
          </div>

        </div>

      </section>

      <footer className="site-footer">
        <p>© 2026 SwiftParcel. Delivering happiness, one parcel at a time.</p>
      </footer>

    </div>
  );
}

export default LoginPage;
