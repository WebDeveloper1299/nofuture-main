import React from "react";
import { Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";

export default function App() {
  return (
    <div className="app">
      <nav className="topnav">
        <Link to="/" className="brand">FORESIGHT</Link>
        <div className="navlinks">
          <NavLink to="/courses" className="navlink">Explore</NavLink>
          <a className="navpill">Try the Quiz</a>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
      </Routes>
    </div>
  );
}
