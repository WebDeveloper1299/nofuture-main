import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { courses, mentors, reviews } from "../store/data.js";
import MentorCard from "../ui/MentorCard.jsx";
import BeMentorModal from "../ui/BeMentorModal.jsx";

const Tab = { INFO: "info", MENTORS: "mentors", REVIEWS: "reviews" };

export default function CourseDetail() {
  const { slug } = useParams();
  const course = useMemo(() => courses.find(c => c.slug === slug), [slug]);
  const [tab, setTab] = useState(Tab.INFO);
  const [openBeMentor, setOpenBeMentor] = useState(false);

  if (!course) return <div className="fs-stage"><div className="fs-wrapper">Course not found.</div></div>;

  const courseReviews = reviews[slug] || [];
  const courseMentors = mentors.filter(m => m.courses.includes(slug));

  return (
    <section className="fs-stage">
      <div className="fs-wrapper">
        <h2 className="detail-title">{course.title} <span className="pill">{course.school}</span></h2>
        <p className="detail-sub">{course.long}</p>

        <div className="tabs">
          <button className={tab===Tab.INFO ? "active":""} onClick={() => setTab(Tab.INFO)}>Course Information</button>
          <button className={tab===Tab.MENTORS ? "active":""} onClick={() => setTab(Tab.MENTORS)}>Find Mentors</button>
          <button className={tab===Tab.REVIEWS ? "active":""} onClick={() => setTab(Tab.REVIEWS)}>Reviews</button>
        </div>

        {tab===Tab.INFO && (
          <div className="info-grid">
            <div className="panel card-soft">
              <h4>Schools offering the course</h4>
              <ul className="bullets">
                {course.offeredAt.map((x,i)=><li key={i}>{x}</li>)}
              </ul>
              <h4>What you’ll learn</h4>
              <ul className="bullets">
                {course.learn.map((x,i)=><li key={i}>{x}</li>)}
              </ul>
            </div>

            <div className="panel card-soft">
              <h4>Experiential opportunities</h4>
              <div className="exp-list">
                {course.experiential.map((x,i)=>(
                  <div key={i} className="exp">
                    <div className="exp-title">{x.title}</div>
                    <div className="exp-desc">{x.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab===Tab.MENTORS && (
          <>
            <div className="mentor-grid">
              {courseMentors.map(m => <MentorCard key={m.id} mentor={m} />)}
            </div>
            <div className="cta-row">
              <button className="fs-btn" onClick={()=>setOpenBeMentor(true)}>Be a Mentor</button>
            </div>
          </>
        )}

        {tab===Tab.REVIEWS && (
          <div className="reviews card-soft">
            {courseReviews.map((r,i)=>(
              <div key={i} className="review">
                <div className="stars">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
                <p className="r-title">{r.title}</p>
                <p className="r-body">{r.body}</p>
                <div className="r-meta">by {r.author}</div>
              </div>
            ))}
            {courseReviews.length===0 && <div>No reviews yet.</div>}
          </div>
        )}
      </div>

      {openBeMentor && <BeMentorModal onClose={()=>setOpenBeMentor(false)} course={course} />}
    </section>
  );
}
