import { useParams, useNavigate } from "react-router-dom";

const courses = [
  {
    id: "1",
    title: "Web Development",
    description: "Learn HTML, CSS, JavaScript and React.",
    duration: "3 Months",
    level: "Beginner to Advanced",
  },
  {
    id: "2",
    title: "Data Science",
    description: "Python, ML, Data Analysis",
    duration: "4 Months",
    level: "Intermediate",
  },
];

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);

  if (!course) return <h2>Course not found</h2>;

  return (
    <div className="course-details">
      <h2>{course.title}</h2>
      <p>
        <b>Description:</b> {course.description}
      </p>
      <p>
        <b>Duration:</b> {course.duration}
      </p>
      <p>
        <b>Level:</b> {course.level}
      </p>

      <button onClick={() => navigate("/login")} className="enroll-btn">
        Enroll Now
      </button>
    </div>
  );
}
