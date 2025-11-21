import React from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedCourses from "./components/FeaturedCourses";
import TrustedCompanies from "./components/TrustedCompanies";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedCourses />
      <TrustedCompanies />
    </>
  );
}
