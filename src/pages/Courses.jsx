import { useNavigate } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Web Development",
    description: "HTML, CSS, JavaScript, React",
    duration: "3 Months",
    level: "Beginner to Advanced",
  },
  {
    id: 2,
    title: "Data Science",
    description: "Python, ML, Data Analysis",
    duration: "4 Months",
    level: "Intermediate",
  },
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <div className="cards-container">
      {courses.map((course) => (
        <div
          key={course.id}
          className="card"
          onClick={() => navigate(`/courses/${course.id}`)}
        >
          <h3>{course.title}</h3>
          <p>{course.description}</p>
        </div>
      ))}
    </div>
  );
}
