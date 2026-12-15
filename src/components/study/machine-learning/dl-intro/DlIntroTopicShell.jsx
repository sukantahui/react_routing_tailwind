import React, { useState, useMemo } from "react";
import clsx from "clsx";
import PythonFileLoader from "../../../../common/PythonFileLoader";
import FAQTemplate from "../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import Teacher from "../../../../common/TeacherSukantaHui";
import DlIntroInteractiveStudio from "./DlIntroVisualizers";

function RichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.88em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

export default function DlIntroTopicShell({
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
  }, [jargonTerms, jargonQuery]);

  const scrollToSection = (id) => {
    setActiveNav(id);
    const el = document.getElementById(`dl-intro-topic-${topicIndex}-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "theory", label: "Concepts" },
    { id: "studio", label: "Interactive Lab" },
    { id: "formulas", label: "Formulas & Rules" },
    { id: "cases", label: "Examples" },
    { id: "pitfalls", label: "Pitfalls" },
    { id: "code", label: "Python & Notes" },
    { id: "faqs", label: "Viva Q&A" }
  ];

  return (
    <div className="space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16">
      <nav className="sticky top-2 z-30 flex flex-wrap items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-950/90 border border-slate-800/80 backdrop-blur-md shadow-xl text-xs">
        <span className="font-bold text-cyan-400 mr-2 hidden sm:inline">
          DEEP LEARNING FOUNDATIONS • TOPIC {topicIndex}
        </span>
        {navItems.map((n) => (
          <button
            key={n.id}
            onClick={() => scrollToSection(n.id)}
            className={clsx(
              "px-2.5 py-1 rounded-lg transition-all cursor-pointer font-medium",
              activeNav === n.id
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/70"
            )}
          >
            {n.label}
          </button>
        ))}
      </nav>

      <header
        id={`dl-intro-topic-${topicIndex}-overview`}
        className="bg-gradient-to-br from-slate-900 via-cyan-950/45 to-slate-900 p-6 sm:p-8 rounded-3xl border border-cyan-800/40 shadow-2xl relative overflow-hidden"
      >
        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full">
              BCAC701B • Introduction to Deep Learning • Topic {topicIndex}
            </span>
            <span className="px-3 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
              {badgeCategory}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{title}</h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
            <RichText text={heroSummary} />
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 shadow-inner"
              >
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {kpi.label}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5">{kpi.value}</div>
                <div className="text-[11px] text-cyan-300/90 mt-0.5">{kpi.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section id={`dl-intro-topic-${topicIndex}-theory`} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {whatWhyHowWhen.map((card, idx) => (
            <div
              key={idx}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-lg space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {card.tag}
                </span>
                <span className="text-xs text-slate-400">0{idx + 1}</span>
              </div>
              <h2 className="text-lg font-bold text-white">{card.heading}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <RichText text={card.body} />
              </p>
              {card.bulletPoints && (
                <ul className="space-y-1.5 text-xs text-slate-300 pt-1">
                  {card.bulletPoints.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">›</span>
                      <span>
                        <RichText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Intuitive Metaphors &amp; Architectural Insights
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metaphors.map((m, idx) => (
              <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="text-sm font-bold text-white">
                  <RichText text={m.title} />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <RichText text={m.text} />
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 overflow-hidden">
          <h3 className="text-lg font-bold text-white">{comparisonTable.title}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-cyan-300">
                  {comparisonTable.headers.map((h, i) => (
                    <th key={i} className="py-2.5 px-3 font-bold uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={clsx("py-2.5 px-3", cIdx === 0 ? "font-bold text-white" : "text-slate-300")}
                      >
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">Key Deep Learning Terminology</h3>
              <p className="text-xs text-slate-400">
                <RichText text="Filter concepts (`layer`, `backprop`, `representation`, `GPU`, `scaling`, `embedding`)" />
              </p>
            </div>
            <input
              type="text"
              value={jargonQuery}
              onChange={(e) => setJargonQuery(e.target.value)}
              placeholder="Filter terms (e.g. GPU, ReLU, workflow)..."
              className="px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-500 w-64"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredJargon.map((j, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-cyan-300">
                  <RichText text={j.term} />
                </div>
                <p className="text-xs text-slate-300">
                  <RichText text={j.definition} />
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">
                  Why it matters: <RichText text={j.relevance} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id={`dl-intro-topic-${topicIndex}-studio`}
        className="bg-slate-900/95 border border-cyan-500/30 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Interactive Visual Laboratory
            </span>
            <h2 className="text-xl font-bold text-white">Live Deep Learning Scaling, Hierarchy &amp; Lifecycle Studio</h2>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
            Studio Mode: {studioMode}
          </span>
        </div>

        <DlIntroInteractiveStudio mode={studioMode} />
      </section>

      <section id={`dl-intro-topic-${topicIndex}-formulas`} className="space-y-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-xl font-bold text-white">Mathematical Foundations &amp; Scaling Laws</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formulas.map((f, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">{f.name}</div>
                <div className="font-mono text-xs sm:text-sm text-indigo-300 bg-slate-900 p-3 rounded-lg border border-slate-800 overflow-x-auto">
                  {f.equation}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <RichText text={f.note} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id={`dl-intro-topic-${topicIndex}-cases`} className="space-y-4">
        <h2 className="text-xl font-bold text-white px-1">Applied Deep Learning Case Studies &amp; Engineering Reality</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {caseStudies.map((cs, idx) => (
            <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-lg">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{cs.domain}</div>
              <h3 className="text-base font-bold text-white">
                <RichText text={cs.title} />
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                <RichText text={cs.detail} />
              </p>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-cyan-300 font-mono">
                Outcome: <RichText text={cs.outcome} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id={`dl-intro-topic-${topicIndex}-pitfalls`} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-rose-300">Common Deep Learning Pitfalls</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {pitfalls.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>
                    <RichText text={p} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-emerald-300">Best Practices &amp; Modern Discipline</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {bestPractices.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>
                    <RichText text={b} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-5 space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">Think About This &amp; Verify</div>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              <RichText text={hintPrompt} />
            </p>
          </div>

          <div className="space-y-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 uppercase">Quick Diagnostic Check</span>
              <button
                onClick={() => setQuizSubmitted(true)}
                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
              >
                Check Answers
              </button>
            </div>
            {diagnosticQuestions.map((dq, idx) => {
              const chosen = quizAnswers[dq.id];
              return (
                <div key={dq.id} className="space-y-2 text-xs border-b border-slate-800/80 pb-3 last:border-b-0">
                  <p className="font-semibold text-slate-200">
                    Q{idx + 1}. <RichText text={dq.scenario} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {dq.options.map((opt) => {
                      const isSel = chosen === opt.label;
                      const isRight = opt.label === dq.correct;
                      return (
                        <button
                          key={opt.label}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [dq.id]: opt.label }))}
                          className={clsx(
                            "text-left p-2.5 rounded-xl border transition-all cursor-pointer",
                            quizSubmitted && isRight
                              ? "bg-emerald-950/50 border-emerald-500 text-emerald-200"
                              : quizSubmitted && isSel && !isRight
                              ? "bg-rose-950/50 border-rose-500 text-rose-200"
                              : isSel
                              ? "bg-indigo-600/30 border-indigo-400 text-white"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
                          )}
                        >
                          <span className="font-bold mr-1.5">{opt.label}.</span>
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-[11px] text-cyan-300">
                      Explanation: <RichText text={dq.explanation} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id={`dl-intro-topic-${topicIndex}-code`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white">Python Implementation &amp; Revision Notes</h2>
          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setResourceTab("lab")}
              className={clsx(
                "px-3 py-1.5 rounded-lg font-bold border cursor-pointer",
                resourceTab === "lab"
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-950 text-slate-300 border-slate-800"
              )}
            >
              Executable Python Lab
            </button>
            <button
              onClick={() => setResourceTab("note")}
              className={clsx(
                "px-3 py-1.5 rounded-lg font-bold border cursor-pointer",
                resourceTab === "note"
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-950 text-slate-300 border-slate-800"
              )}
            >
              Printable Revision Sheet
            </button>
          </div>
        </div>

        {resourceTab === "lab" ? (
          <PythonFileLoader
            code={labCode}
            fileName={labFileName}
            title={`Topic ${topicIndex}: ${title}`}
          />
        ) : (
          <PlainTextPrint
            content={noteText}
            title={`Deep Learning Intro Topic ${topicIndex} Revision Note — ${title}`}
          />
        )}
      </section>

      <section
        id={`dl-intro-topic-${topicIndex}-faqs`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <FAQTemplate
          title={`Topic ${topicIndex} Viva, Exam & Interview FAQ Bank (25 Questions)`}
          questions={questions}
        />
      </section>

      <Teacher note={teacherNote} />
    </div>
  );
}
