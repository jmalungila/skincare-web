import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-dot" />
          <h3>Glow & Grow</h3>
          <p>
            Your personalized skincare helper — built for real skin, real
            budgets, real results.
          </p>
        </div>

        <div className="footer-cols">
          <div>
            <h4>Explore</h4>
            <Link to="/quiz">Skin Quiz</Link>
            <Link to="/tips">Tips & Habits</Link>
            <Link to="/breakouts">Breakout Map</Link>
          </div>
          <div>
            <h4>Reminders</h4>
            <p>Patch test new products.</p>
            <p>Wear SPF every day.</p>
            <p>Consistency beats intensity.</p>
          </div>
          <div>
            <h4>Disclaimer</h4>
            <p>
              This site is for educational purposes only. For persistent skin
              concerns please see a licensed dermatologist.
            </p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Glow & Grow. Made with care for your
          skin.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
