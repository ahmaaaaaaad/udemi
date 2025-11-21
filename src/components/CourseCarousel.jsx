import React from "react";
import { courses } from "../data/courses";
import "../styles/courses.css";

export default function CourseCarousel() {
  return (
    <section className="course-section">
      <h2>Students are viewing</h2>

      <div className="course-grid">
        {courses.map((c) => (
          <div key={c.title} className="course-card">
            <h3>{c.title}</h3>
            <p>{c.author}</p>
            <strong>Rating: {c.rating}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
