import React, { useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { courses } from "../store/data.js";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SearchBar from "../ui/SearchBar.jsx";
import QuizStepper from "../ui/QuizStepper.jsx";

const useQuery = () => new URLSearchParams(useLocation().search);

export default function Courses() {
  const q = useQuery();
  const quizMode = q.get("mode") === "quiz";

  const [search, setSearch] = useState("");
  const [school, setSchool] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const list = useMemo(() => {
    const s = search.trim().toLowerCase();
    return courses.filter(c =>
      (school === "All" || c.school === school) &&
      (s === "" || c.title.toLowerCase().includes(s) || c.tags.join("|").toLowerCase().includes(s))
    );
  }, [search, school]);

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const paged = list.slice((page - 1) * pageSize, page * pageSize);

  if (quizMode) return <QuizStepper />;

  return (
    <section className="fs-stage">
      <div className="fs-wrapper">
        <h2 className="fs-title" style={{fontSize: 32}}>Explore Courses</h2>
        <p className="fs-sub">Filter and search programs from different schools.</p>

        <SearchBar value={search} onChange={setSearch} />

        <div className="filters">
          <label>School</label>
          <select value={school} onChange={e => {setPage(1); setSchool(e.target.value);}}>
            <option>All</option>
            <option>RP</option>
            <option>NP</option>
            <option>SP</option>
          </select>
        </div>

        <div className="grid">
          {paged.map(c => (
            <Link key={c.slug} to={`/courses/${c.slug}`} className="coursecard">
              <div className="thumb" style={{backgroundImage: `url(${c.cover})`}} />
              <div className="cc-body">
                <h3>{c.title}</h3>
                <p>{c.snippet}</p>
                <div className="tags">
                  {c.tags.slice(0, 3).map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            </Link>
          ))}
          {paged.length === 0 && <div className="empty">No matches. Try a different keyword.</div>}
        </div>

        <div className="pager">
          <button disabled={page===1} onClick={() => setPage(p => p-1)}><ChevronLeft size={18}/>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page===totalPages} onClick={() => setPage(p => p+1)}>Next<ChevronRight size={18}/></button>
        </div>
      </div>
    </section>
  );
}
