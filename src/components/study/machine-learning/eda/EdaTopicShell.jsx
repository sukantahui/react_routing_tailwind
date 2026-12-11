import React, { useState, useMemo } from "react";
import clsx from "clsx";
import PythonFileLoader from "../../../../common/PythonFileLoader";
import FAQTemplate from "../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import Teacher from "../../../../common/TeacherSukantaHui";
import EdaInteractiveStudio from "./EdaVisualizers";

export default function EdaTopicShell({
  topicIndex,
  title,
  badgeCategory,
  heroSummary,
  kpis,
  whatWhyHowWhen,
  metaphors,
  comparisonTable,
  jargonTerms,
  studioMode,
  formulas,
  caseStudies,
  pitfalls,
  bestPractices,
  hintPrompt,
  diagnosticQuestions,
  labCode,
  labFileName,
  noteText,
  questions,
  teacherNote
}) {
  const [activeNav, setActiveNav] = useState("overview");
  const [jargonQuery, setJargonQuery] = useState("");
  const [resourceTab, setResourceTab] = useState("lab");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filteredJargon = useMemo(() => {
    if (!jargonQuery.trim()) return jargonTerms;
    const q = jargonQuery.toLowerCase();
    return jargonTerms.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.relevance.toLowerCase().includes(q)
    );
  }, [jargonQuery, jargonTerms]);

  const quizScore = useMemo(() => {
    if (!quizSubmitted) return 0;
    return diagnosticQuestions.reduce((acc, q) => acc + (quizAnswers[q.id] === q.correct ? 1 : 0), 0);
  }, [quizSubmitted, quizAnswers, diagnosticQuestions]);

  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-3 sm:px-6">
      {/* QUICK JUMP NAVIGATION */}
      <nav aria-label="Topic navigation" className="sticky top-3 z-40 bg-slate-900/90 backdrop-blur-md p-2.5 rounded-2xl border border-indigo-500/30 shadow-xl flex items-center gap-2 overflow-x-auto">
        <span className="px-2.5 text-xs font-bold uppercase tracking-wider text-indigo-300 whitespace-nowrap">
          EDA Topic {topicIndex}
        </span>
        {[
          { id: "overview", label: "Overview" },
          { id: "foundations", label: "Foundations" },
          { id: "studio", label: "Interactive Lab" },
          { id: "math", label: "Formulas" },
          { id: "cases", label: "Cases" },
          { id: "pitfalls", label: "Pitfalls" },
          { id: "code", label: "Python & Notes" },
          { id: "faq", label: "Viva Q&A" }
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveNav(item.id)}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap",
              activeNav === item.id ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* 1. HERO HEADER */}
      <header id="overview" className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl space-y-5 relative overflow-hidden">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
            BCAC701B • Exploratory Data Analysis • Topic {topicIndex}
          </span>
          <span className="px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full">
            {badgeCategory}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {title}
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
          {heroSummary}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400">{kpi.label}</div>
              <div className="text-sm sm:text-base font-bold text-cyan-300 font-mono mt-0.5">{kpi.value}</div>
              <div className="text-[11px] text-slate-500">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </header>

      {/* 2. DEDICATED TOPIC DESCRIPTION (WHAT / WHY / HOW / WHEN) + METAPHORS */}
      <section id="foundations" className="space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Conceptual Architecture: What, Why, How &amp; When</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {whatWhyHowWhen.map((block) => (
            <div key={block.heading} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">{block.heading}</div>
              <p className="text-slate-300 leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {metaphors.map((m) => (
            <div key={m.title} className="p-4 rounded-2xl bg-slate-950/60 border border-cyan-500/20 space-y-2">
              <div className="text-xl">{m.icon}</div>
              <h3 className="text-sm font-bold text-white">{m.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        {comparisonTable && (
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  {comparisonTable.headers.map((h) => (
                    <th key={h} className="p-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/40">
                {comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-800/30">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={clsx("p-3", cIdx === 0 && "font-semibold text-indigo-300")}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Jargon Buster */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">EDA Terminology &amp; Jargon Lookup</h3>
            <input
              type="text"
              value={jargonQuery}
              onChange={(e) => setJargonQuery(e.target.value)}
              placeholder="Filter glossary terms..."
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredJargon.map((j) => (
              <div key={j.term} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <div className="text-sm font-bold text-cyan-300">{j.term}</div>
                <div className="text-xs text-slate-300">{j.definition}</div>
                <div className="text-[11px] text-slate-400 italic">Why it matters: {j.relevance}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE VISUALIZATION STUDIO */}
      <section id="studio" className="space-y-4 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Interactive Simulation &amp; Visual Studio</h2>
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono">
            Live Parameter Studio
          </span>
        </div>
        <EdaInteractiveStudio mode={studioMode} topicIndex={topicIndex} />
      </section>

      {/* 4. MATHEMATICAL FORMULATIONS */}
      <section id="math" className="space-y-4 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Mathematical Formulations &amp; Method Signatures</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formulas.map((f) => (
            <div key={f.name} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-sm font-bold text-indigo-300">{f.name}</div>
              <pre className="p-2.5 rounded-lg bg-slate-900 text-cyan-300 font-mono text-xs overflow-x-auto">{f.equation}</pre>
              <p className="text-xs text-slate-300 leading-relaxed">{f.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. REAL-WORLD REGIONAL CASE STUDIES */}
      <section id="cases" className="space-y-4 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Regional Applications &amp; Case Studies (West Bengal)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseStudies.map((cs) => (
            <div key={cs.title} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="text-xs font-mono text-amber-400">{cs.location}</div>
              <h3 className="text-sm font-bold text-white">{cs.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{cs.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PITFALLS, BEST PRACTICES & THINK ABOUT THIS HINT */}
      <section id="pitfalls" className="space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Common Pitfalls, Best Practices &amp; Quick Check</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-400">Beginner Pitfalls</div>
            <ul className="space-y-2 text-xs text-slate-300 list-disc list-inside">
              {pitfalls.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Best Practices</div>
            <ul className="space-y-2 text-xs text-slate-300 list-disc list-inside">
              {bestPractices.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-xs sm:text-sm text-amber-200">
          <strong className="text-amber-400">Think About This... </strong>
          {hintPrompt}
        </div>

        {/* Diagnostic Check */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-white">Scenario Diagnostic Self-Check</h3>
          {diagnosticQuestions.map((dq) => (
            <div key={dq.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-slate-200">{dq.id}. {dq.scenario}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dq.options.map((opt) => {
                  const chosen = quizAnswers[dq.id] === opt.label;
                  const isCorrect = quizSubmitted && opt.label === dq.correct;
                  const isWrong = quizSubmitted && chosen && opt.label !== dq.correct;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => !quizSubmitted && setQuizAnswers((prev) => ({ ...prev, [dq.id]: opt.label }))}
                      className={clsx(
                        "p-2.5 rounded-lg border text-left transition-all cursor-pointer",
                        isCorrect
                          ? "bg-emerald-600/30 border-emerald-500 text-emerald-200"
                          : isWrong
                          ? "bg-rose-600/30 border-rose-500 text-rose-200"
                          : chosen
                          ? "bg-indigo-600/30 border-indigo-400 text-white"
                          : "bg-slate-900 border-slate-700 text-slate-300"
                      )}
                    >
                      <strong>{opt.label}.</strong> {opt.text}
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <div className="text-[11px] text-emerald-300 pt-1">{dq.explanation}</div>
              )}
            </div>
          ))}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuizSubmitted(true)}
              disabled={Object.keys(quizAnswers).length < diagnosticQuestions.length}
              className="px-4 py-2 rounded-xl bg-indigo-600 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-bold cursor-pointer"
            >
              Check Diagnostic Score
            </button>
            {quizSubmitted && (
              <span className="text-xs font-mono text-cyan-300">
                Score: {quizScore} / {diagnosticQuestions.length}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 7. PYTHON LAB & PRINTABLE STUDY NOTES */}
      <section id="code" className="space-y-4 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Python Laboratory &amp; Revision Notes</h2>
            <p className="text-xs text-slate-400">Pure Python standard-library implementation &amp; printable revision sheet</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setResourceTab("lab")}
              className={clsx("px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer", resourceTab === "lab" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300")}
            >
              Python Lab ({labFileName})
            </button>
            <button
              onClick={() => setResourceTab("notes")}
              className={clsx("px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer", resourceTab === "notes" ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-300")}
            >
              Study Notes
            </button>
          </div>
        </div>

        {resourceTab === "lab" ? (
          <PythonFileLoader fileModule={labCode} title={`${title} (${labFileName})`} highlightLines={[]} />
        ) : (
          <div className="space-y-4">
            <PlainTextPrint
              content={noteText}
              title={`Topic ${topicIndex}: ${title}`}
              stampEnabled={true}
              showDownload={true}
              downloadButtonText="Download Note"
              downloadFileName={`eda_topic${topicIndex}_note.txt`}
            />
            <pre className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {noteText}
            </pre>
          </div>
        )}
      </section>

      {/* 8. FAQ & TEACHER GUIDANCE */}
      <section id="faq" className="space-y-8">
        <FAQTemplate
          title={`Topic ${topicIndex}: ${title} — Assessment FAQs`}
          subtitle={`${questions.length} Graded Analytical Questions (Basic to Advanced)`}
          questions={questions}
        />
        <Teacher note={teacherNote} topicName={title} />
      </section>
    </div>
  );
}
