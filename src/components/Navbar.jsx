import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" onClick={close}>
          <span className="logo-dot" />
          Glow & Grow
        </Link>

        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={close}>
            Home
          </NavLink>
          <NavLink to="/quiz" onClick={close}>
            Skin Quiz
          </NavLink>
          <NavLink to="/tips" onClick={close}>
            Tips & Habits
          </NavLink>
          <NavLink to="/breakouts" onClick={close}>
            Breakout Map
          </NavLink>
          <Link to="/quiz" className="btn btn-primary nav-cta" onClick={close}>
            Take the Quiz
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
