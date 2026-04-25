import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
  }, [location]); // runs when route changes

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <main style={{ marginTop: "40px" }}>
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="navtitle">
            iNotebook
          </Link>
          <ul className="nav-links">
            <li><Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>Home</Link></li>
            <li>
              <Link
                to="/about" className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}>About</Link>
            </li>
            <li>
              <Link
                to="/notes" className={`nav-link ${location.pathname === "/notes" ? "active" : ""}`}>Notes</Link>
            </li>
            <li>
              <Link to="/allnotes" className={`nav-link ${location.pathname === "/allnotes" ? "active" : ""}`}> AllNotes</Link>
            </li>
          </ul>
        </div>
        <div className="nav-right">
          {isLoggedIn ? (
            <button onClick={handleLogout} className="btn logout-btn">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn">
                Login
              </Link>
              <Link to="/signup" className="btn">
                Signup
              </Link>
            </>
          )}
        </div>
      </nav>
    </main>
  );
};

export default Navbar;
