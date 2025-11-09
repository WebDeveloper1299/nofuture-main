import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function MentorCard({ mentor }) {
  return (
    <div className="mentor card-soft">
      <img className="avatar" src={mentor.photo} alt={mentor.name}/>
      <div className="m-body">
        <h4>{mentor.name}</h4>
        <div className="m-sub">{mentor.role}</div>
        <div className="m-row"><Mail size={16}/><span>{mentor.email}</span></div>
        <div className="m-row"><Phone size={16}/><span>{mentor.phone}</span></div>
        <div className="m-row"><MapPin size={16}/><span>{mentor.school}</span></div>
        <div className="m-note"><b>Speciality:</b> {mentor.speciality}</div>
        <div className="m-note"><b>Availability:</b> {mentor.availability}</div>
      </div>
    </div>
  );
}
