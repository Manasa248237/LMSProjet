import React from "react";

export default function Cards() {
  const services = [
    {
      title: "Online Courses",
      description: "High quality courses with expert instructors.",
    },
    {
      title: "Certifications",
      description: "Get industry-recognized certificates.",
    },
    {
      title: "Skill Assessment",
      description: "Test your skills with quizzes and assignments.",
    },
  ];

  return (
    <div className="cards-container">
      {services.map((item, index) => (
        <div className="card" key={index}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
