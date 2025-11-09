import React from "react";
import SearchBar from "../ui/SearchBar.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="fs-stage">
      <div className="fs-wrapper">
        <header className="fs-header">
          <h1 className="fs-title">FORESIGHT</h1>
          <p className="fs-sub">Your higher-education course matching companion.</p>
        </header>

        <SearchBar />

        <div className="fs-cards">
          <div className="fs-card fs-gradA">
            <h3>Course Finder Quiz</h3>
            <p>Answer a few prompts to discover programs that fit your interests.</p>
            <Link to="/courses?mode=quiz" className="fs-btn">Start Quiz →</Link>
          </div>

          <div className="fs-card fs-gradB">
            <h3>Explore Courses</h3>
            <p>Browse all courses, filter by school and theme, and save picks.</p>
            <Link to="/courses" className="fs-btn">View All →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
