import { useState } from "react";

export default function Courses() {
  const courses = [
    {
      id: 1,
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React.",
      duration: "3 Months",
      level: "Beginner to Advanced",
    },
    {
      id: 2,
      title: "Data Science",
      description: "Python, Data Analysis, Machine Learning.",
      duration: "4 Months",
      level: "Intermediate",
    },
    {
      id: 3,
      title: "UI / UX Design",
      description: "Design user-friendly interfaces and experiences.",
      duration: "2 Months",
      level: "Beginner",
    },
  ];

  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="courses-wrapper">
      {!selectedCourse ? (
        /* COURSE CARDS */
        <div className="cards-container">
          {courses.map((course) => (
            <div
              className="card"
              key={course.id}
              onClick={() => setSelectedCourse(course)}
            >
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span className="click-text">Click to view details</span>
            </div>
          ))}
        </div>
      ) : (
        /* COURSE DETAILS */
        <div className="course-details">
          <h2>{selectedCourse.title}</h2>
          <p>
            <strong>Description:</strong> {selectedCourse.description}
          </p>
          <p>
            <strong>Duration:</strong> {selectedCourse.duration}
          </p>
          <p>
            <strong>Level:</strong> {selectedCourse.level}
          </p>

          <button onClick={() => setSelectedCourse(null)}>
            ← Back to Courses
          </button>
        </div>
      )}
    </div>
  );
}
