import React from "react";
import { Search } from "lucide-react";

export default function SearchBar({ value="", onChange=()=>{} }) {
  return (
    <div className="fs-search">
      <Search className="fs-search-icon" />
      <input
        type="text"
        placeholder="Search courses"
        className="fs-search-input"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
