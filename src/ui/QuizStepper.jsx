import React, { useMemo, useState } from "react";
import { courses } from "../store/data.js";

const STEPS = [
  { key: "theme",  q: "Which area attracts you most?",  options: ["Science", "Design", "Computing", "Business"] },
  { key: "style",  q: "Preferred learning style?",      options: ["Hands-on", "Theoretical", "Team projects"] },
  { key: "future", q: "What outcome matters most?",     options: ["Employability", "Further study", "Portfolio"] },
];

export default function QuizStepper() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);

  const done = step >= STEPS.length;

  const results = useMemo(() => {
    if (!done) return [];
    // naive scoring: +1 for each matching tag/attr
    return courses
      .map(c => {
        let score = 0;
        if (answers.theme && c.tags.includes(answers.theme)) score++;
        if (answers.style && c.attributes.includes(answers.style)) score++;
        if (answers.future && c.goals.includes(answers.future)) score++;
        return { ...c, score };
      })
      .sort((a,b)=>b.score-a.score)
      .slice(0,6);
  }, [answers, done]);

  return (
    <div className="quiz card-soft">
      {!done ? (
        <>
          <div className="quiz-header">
            <span className="bulb">💡</span>
            <h3>Course Finder Quiz</h3>
          </div>
          <p className="quiz-desc">{STEPS[step].q}</p>
          <div className="quiz-options">
            {STEPS[step].options.map(opt=>(
              <button
                key={opt}
                className={answers[STEPS[step].key]===opt ? "opt active":"opt"}
                onClick={()=>setAnswers(a=>({...a,[STEPS[step].key]:opt}))}
              >{opt}</button>
            ))}
          </div>
          <div className="quiz-controls">
            <button disabled={step===0} onClick={()=>setStep(s=>s-1)}>Back</button>
            <button disabled={!answers[STEPS[step].key]} onClick={()=>setStep(s=>s+1)}>Next</button>
          </div>
        </>
      ) : (
        <>
          <h3 className="quiz-results">Suggested matches</h3>
          <div className="grid">
            {results.map(r=>(
              <a key={r.slug} href={`/courses/${r.slug}`} className="coursecard">
                <div className="thumb" style={{backgroundImage:`url(${r.cover})`}}/>
                <div className="cc-body">
                  <h3>{r.title}</h3>
                  <p>{r.snippet}</p>
                </div>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
