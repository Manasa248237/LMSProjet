export const enrollCourse = (course) => {
  const enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  const exists = enrolled.find((c) => c.id === course.id);
  if (!exists) {
    enrolled.push(course);
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
  }
};

export const getEnrolledCourses = () => {
  return JSON.parse(localStorage.getItem("enrolledCourses")) || [];
};

export const isEnrolled = (courseId) => {
  const enrolled = getEnrolledCourses();
  return enrolled.some((c) => c.id === courseId);
};
