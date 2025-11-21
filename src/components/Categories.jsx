import React from "react";
import categories from "../data/categories";

export default function Categories() {
  return (
    <div className="categories">
      <h2>Top Categories</h2>
      <div className="categories-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="category-item">
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
}
