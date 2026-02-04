// src/pages/Welcome.jsx
import { Routes, Route, useLocation, useLocation } from "react-router-dom";
import WelcomeNavbar from "../components/WelcomeNavbar";
import Dashboard from "./Dashboard";
import Courses from "./Courses";
import InstructorDashboard from "./InstructorDashboard"; // create this page

export default function Welcome() {
  const location = useLocation();

  const username = location.state?.username || "User";

  return (
    <div>
      <WelcomeNavbar />

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Welcome, {username}!</h2>
      </div>

      <Routes>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="instructor" element={<InstructorDashboard />} />
      </Routes>
    </div>
  );
}
