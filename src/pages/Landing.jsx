import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import CategoryList from "../components/CategoryList";
import CourseCarousel from "../components/CourseCarousel";
import TrustedCompanies from "../components/TrustedCompanies";

export default function Landing() {
  return (
    <div>
      <Header />
      <Hero />
      <CategoryList />
      <CourseCarousel />
      <TrustedCompanies />
    </div>
  );
}
