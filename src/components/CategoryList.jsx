import React from "react";
import { categories } from "../data/categories";
import "../styles/category.css";

export default function CategoryList() {
  return (
    <section className="category-section">
      {categories.map((cat) => (
        <div key={cat} className="category-item">
          {cat}
        </div>
      ))}
    </section>
  );
}
