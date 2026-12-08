
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function NavBar() {
  const { token, role, logout } = useContext(AuthContext);

  return (
    <header className="site-header">
      <nav className="site-nav">

        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          <span>Swift<span className="brand-highlight">Parcel</span></span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>

          {token ? (
            <>
              <Link to="/book" className="nav-link">
                Book Parcel
              </Link>

              <Link to="/my-parcels" className="nav-link">
                My Parcels
              </Link>

              {role === "agent" && (
                <Link to="/agent" className="nav-link">
                  Agent Panel
                </Link>
              )}
            </>
          ) : (
            <>
              <a href="#services" className="nav-link">
                Services
              </a>

              <a href="#login-form" className="nav-link">
                Login
              </a>
            </>
          )}
        </div>

        <div className="nav-action">
          {token ? (
            <button className="nav-button" onClick={logout}>
              Logout ↗
            </button>
          ) : (
            <a href="#login-form" className="nav-button">
              Get Started →
            </a>
          )}
        </div>

      </nav>
    </header>
  );
}

export default NavBar;
