export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>LMS Platform</h3>
        <p>Learn • Practice • Grow</p>

        <div className="footer-links">
          <span>Courses</span>
          <span>About</span>
          <span>Contact</span>
          <span>Privacy Policy</span>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} LMS Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
