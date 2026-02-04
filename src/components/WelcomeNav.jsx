// src/components/WelcomeNavbar.jsx
import { Link } from "react-router-dom";

export default function WelcomeNavbar() {
  return (
    <nav
      style={{
        padding: "10px 20px",
        background: "#007bff",
        color: "#fff",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link
        to="/welcome/dashboard"
        style={{ color: "#fff", textDecoration: "none" }}
      >
        Dashboard
      </Link>
      <Link
        to="/welcome/courses"
        style={{ color: "#fff", textDecoration: "none" }}
      >
        Courses
      </Link>
      <Link
        to="/welcome/instructor"
        style={{ color: "#fff", textDecoration: "none" }}
      >
        Instructor Dashboard
      </Link>
    </nav>
  );
}
