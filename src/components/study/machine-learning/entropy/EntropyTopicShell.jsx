import React, { useState, useMemo } from "react";
import clsx from "clsx";
import PythonFileLoader from "../../../../common/PythonFileLoader";
import FAQTemplate from "../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import Teacher from "../../../../common/TeacherSukantaHui";
import EntropyInteractiveStudio from "./EntropyVisualizers";

export default function EntropyTopicShell({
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
    const el = document.getElementById(`ent-topic-${topicIndex}-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "theory", label: "Foundations" },
    { id: "studio", label: "Interactive Lab" },
    { id: "formulas", label: "Formulas" },
    { id: "cases", label: "Cases" },
    { id: "pitfalls", label: "Pitfalls" },
    { id: "code", label: "Python & Notes" },
    { id: "faqs", label: "Viva Q&A" }
  ];

  return (
    <div className="space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16">
      {/* Sticky quick section nav */}
      <nav className="sticky top-2 z-30 flex flex-wrap items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-950/90 border border-slate-800/80 backdrop-blur-md shadow-xl text-xs">
        <span className="font-bold text-indigo-400 mr-2 hidden sm:inline">
          ENTROPY &amp; IG • TOPIC {topicIndex}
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

      {/* Hero Header */}
      <header
        id={`ent-topic-${topicIndex}-overview`}
        className="bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden"
      >
        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
              BCAC701B • Entropy &amp; Info Gain • Topic {topicIndex}
            </span>
            <span className="px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full">
              {badgeCategory}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
            {heroSummary}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {kpis.map((k, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800/90 space-y-1"
              >
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {k.label}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-cyan-300 font-mono">
                  {k.value}
                </div>
                <div className="text-[11px] text-slate-400">{k.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* What / Why / How / When Grid */}
      <section
        id={`ent-topic-${topicIndex}-theory`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <span>Information Theory Intuition: What, Why, How &amp; When</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whatWhyHowWhen.map((card, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                {card.heading}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Intuitive Metaphors */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
            Real-World Intuition &amp; Mental Models
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {metaphors.map((m, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-amber-950/20 border border-amber-800/30 space-y-1.5"
              >
                <div className="text-base font-bold text-amber-200 flex items-center gap-2">
                  <span>{m.icon}</span>
                  <span>{m.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-950 text-indigo-300 border-b border-slate-800">
                {comparisonTable.headers.map((h, i) => (
                  <th key={i} className="p-3.5 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900/40">
              {comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={clsx(
                        "p-3.5",
                        cIdx === 0 ? "font-semibold text-white" : "text-slate-300"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Searchable Jargon Buster */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Searchable Information Theory Glossary
            </h3>
            <input
              type="text"
              value={jargonQuery}
              onChange={(e) => setJargonQuery(e.target.value)}
              placeholder="Filter terms (e.g., bit, surprise, gain)..."
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredJargon.map((j, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1"
              >
                <div className="font-bold text-cyan-300 text-sm">{j.term}</div>
                <p className="text-xs text-slate-300">{j.definition}</p>
                <div className="text-[11px] text-emerald-400 font-medium">
                  Why it matters: {j.relevance}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Studio */}
      <section
        id={`ent-topic-${topicIndex}-studio`}
        className="bg-slate-900/90 border border-indigo-700/40 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-cyan-400">
              Interactive Visual Laboratory
            </span>
            <h2 className="text-xl font-bold text-white">
              Live Shannon Entropy &amp; Split Gain Explorer
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs border border-indigo-500/30 font-semibold">
            Studio Mode: {studioMode}
          </span>
        </div>

        <EntropyInteractiveStudio mode={studioMode} />
      </section>

      {/* Mathematical Equations & Structural Rules */}
      <section
        id={`ent-topic-${topicIndex}-formulas`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <h2 className="text-xl font-bold text-white">
          Core Equations &amp; Logarithmic Identities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formulas.map((f, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
                {f.name}
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-xs sm:text-sm text-cyan-200 overflow-x-auto">
                {f.equation}
              </div>
              <p className="text-xs text-slate-400">{f.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section
        id={`ent-topic-${topicIndex}-cases`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <h2 className="text-xl font-bold text-white">
          Local &amp; Production Case Studies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseStudies.map((cs, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950/75 border border-slate-800 space-y-1.5"
            >
              <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                {cs.location}
              </div>
              <div className="font-bold text-white text-sm">{cs.title}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{cs.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pitfalls, Best Practices & Quick Check */}
      <section
        id={`ent-topic-${topicIndex}-pitfalls`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-700/40 space-y-3">
            <h3 className="text-base font-bold text-rose-300">
              Common Pitfalls &amp; Arithmetic Traps
            </h3>
            <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
              {pitfalls.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-700/40 space-y-3">
            <h3 className="text-base font-bold text-emerald-300">
              Best Practices &amp; Fast Shortcuts
            </h3>
            <ul className="space-y-2 text-xs text-slate-300 list-disc pl-4">
              {bestPractices.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>

        {hintPrompt && (
          <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-600/40 text-xs text-amber-200">
            <span className="font-bold uppercase tracking-wider mr-2">Self-Check Hint:</span>
            {hintPrompt}
          </div>
        )}

        {/* Inline Mini Diagnostic */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">
              Quick Concept Checkpoint ({diagnosticQuestions.length} Questions)
            </h3>
            <button
              onClick={() => setQuizSubmitted(true)}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
            >
              Verify Answers
            </button>
          </div>

          <div className="space-y-4">
            {diagnosticQuestions.map((dq, idx) => {
              const chosen = quizAnswers[dq.id];
              return (
                <div key={dq.id} className="space-y-2 text-xs border-b border-slate-800/80 pb-3 last:border-b-0">
                  <p className="font-semibold text-slate-200">
                    Q{idx + 1}. {dq.scenario}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {dq.options.map((opt) => {
                      const isSel = chosen === opt.label;
                      const isRight = opt.label === dq.correct;
                      return (
                        <button
                          key={opt.label}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [dq.id]: opt.label }))
                          }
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
                      Explanation: {dq.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Python Lab & Printable Summary Notes */}
      <section
        id={`ent-topic-${topicIndex}-code`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white">
            Python Implementation &amp; Revision Notes
          </h2>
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
            title={`Entropy & Info Gain Topic ${topicIndex} Revision Note — ${title}`}
          />
        )}
      </section>

      {/* 25 Graded Viva / Exam FAQs */}
      <section
        id={`ent-topic-${topicIndex}-faqs`}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4"
      >
        <FAQTemplate
          title={`Topic ${topicIndex} Viva, Board & Interview FAQ Bank (25 Questions)`}
          questions={questions}
        />
      </section>

      {/* Teacher Guidance Footer */}
      <Teacher note={teacherNote} />
    </div>
  );
}
