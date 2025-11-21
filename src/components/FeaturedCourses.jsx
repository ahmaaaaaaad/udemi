// src/components/FeaturedCourses.jsx
import React from "react";
import courses from "../data/courses";

export default function FeaturedCourses() {
  return (
    <div className="courses">
      <h2>Students are viewing</h2>
      <div className="course-list">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <img src={course.img} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.instructor}</p>
            <b>${course.price}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
