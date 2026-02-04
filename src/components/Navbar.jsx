import { Link } from "react-router-dom";
import logo from "../assets/edulms-logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="EduLMS Logo" className="logo-img" />
        <span className="logo-text">EduLMS</span>
      </div>
      <ul className="nav-right">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>About Us</li>
        <li>Contact Us</li>
        <li className="login-btn">
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
}
