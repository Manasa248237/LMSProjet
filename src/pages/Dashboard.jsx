import Navbar from "../components/Navbar";

export default function Dashboard() {
  const name = localStorage.getItem("username");

  return (
    <>
      <Navbar />
      <div style={{ padding: "30px" }}>
        <h2>Welcome {name} 👋</h2>

        <h3>Your Courses</h3>
        <ul>
          <li>Web Development</li>
          <li>Data Science</li>
        </ul>

        <h3>Quizzes</h3>
        <ul>
          <li>HTML Quiz</li>
          <li>JavaScript Quiz</li>
        </ul>
      </div>
    </>
  );
}
