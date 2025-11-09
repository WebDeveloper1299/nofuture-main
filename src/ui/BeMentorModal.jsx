import React, { useState } from "react";
import { X } from "lucide-react";

export default function BeMentorModal({ onClose, course }) {
  const [form, setForm] = useState({
    name:"", email:"", role:"", specialty:"", availability:"", school:""
  });

  const submit = (e) => {
    e.preventDefault();
    // For now we just log; wire to backend later
    console.log("BeMentor submission", { course: course.slug, ...form });
    alert("Thanks! We’ll review your mentor submission.");
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}><X/></button>
        <h3>Be a Mentor</h3>
        <p className="modal-sub">Share your experience and guide learners interested in <b>{course.title}</b>.</p>

        <form onSubmit={submit} className="form-grid">
          <label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
          <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
          <label>Role<input value={form.role} onChange={e=>setForm({...form,role:e.target.value})}/></label>
          <label>Specialty<input value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})}/></label>
          <label>Availability<input value={form.availability} onChange={e=>setForm({...form,availability:e.target.value})}/></label>
          <label>School<input value={form.school} onChange={e=>setForm({...form,school:e.target.value})}/></label>
          <div className="form-actions">
            <button type="button" className="ghost" onClick={onClose}>Cancel</button>
            <button className="fs-btn" type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
