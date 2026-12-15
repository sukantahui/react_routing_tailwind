import React, { useState, useMemo } from "react";
import clsx from "clsx";
import PythonFileLoader from "../../../../common/PythonFileLoader";
import FAQTemplate from "../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../common/PlainTextPrint";
import Teacher from "../../../../common/TeacherSukantaHui";
import BackpropInteractiveStudio from "./BackpropVisualizers";

function RichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const renderCode = (str, keyPrefix) => {
    if (!str.includes("`")) return str;
    return str.split(/(`[^`]+`)/g).map((seg, j) =>
      seg.startsWith("`") && seg.endsWith("`") && seg.length > 2 ? (
        <code
          key={`${keyPrefix}-${j}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.88em]"
        >
          {seg.slice(1, -1)}
        </code>
      ) : (
        seg
      )
    );
  };
  return text.split(/(\*\*.*?\*\*)/g).map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {renderCode(tok.slice(2, -2), `b-${i}`)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{renderCode(tok, `t-${i}`)}</React.Fragment>;
  });
}

function renderTipItem(item) {
  if (typeof item === "string") {
    return <RichText text={item} />;
  }
  return (
    <>
      <strong className="font-semibold text-white">
        <RichText text={item.title} />:
      </strong>{" "}
      <RichText text={item.detail} />
    </>
  );
}

export default function BackpropTopicShell({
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
  faqs,
  teacherNote
}) {
  const faqList = questions || faqs || [];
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
    const el = document.getElementById(`bp-topic-${topicIndex}-${id}`);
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
          BACKPROPAGATION • TOPIC {topicIndex}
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
        id={`bp-topic-${topicIndex}-overview`}
        className="bg-gradient-to-br from-slate-900 via-cyan-950/45 to-slate-900 p-6 sm:p-8 rounded-3xl border border-cyan-800/40 shadow-2xl relative overflow-hidden"
      >
        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full">
              Module 007_008 • Backpropagation Learning • Topic {topicIndex}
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
                <div className="text-lg sm:text-xl font-bold text-white mt-1">{kpi.value}</div>
                <div className="text-xs text-cyan-300/90 mt-0.5">{kpi.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section id={`bp-topic-${topicIndex}-theory`} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {whatWhyHowWhen.map((block, idx) => (
            <article
              key={idx}
              className="bg-slate-900/80 border border-slate-800/90 rounded-3xl p-6 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {block.tag}
                </span>
                <span className="text-xs text-slate-500 font-mono">0{idx + 1}</span>
              </div>
              <h2 className="text-lg font-bold text-white mb-2.5"><RichText text={block.heading} /></h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                <RichText text={block.body} />
              </p>
              {block.bulletPoints && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {block.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">*</span>
                      <span>
                        <RichText text={bp} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {metaphors?.length > 0 && (
          <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-cyan-950/60 border border-indigo-500/30 rounded-3xl p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 mb-3">
              Mental Models &amp; Reverse Credit Assignment Intuition
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {metaphors.map((m, i) => (
                <div key={i} className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800">
                  <div className="font-bold text-white text-sm mb-1"><RichText text={m.title} /></div>
                  <p className="text-xs sm:text-sm text-slate-300">
                    <RichText text={m.text} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {comparisonTable && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/60">
              <h3 className="text-base font-bold text-white"><RichText text={comparisonTable.title} /></h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[11px]">
                  <tr>
                    {comparisonTable.headers.map((h, i) => (
                      <th key={i} className="px-5 py-3 font-semibold">
                        <RichText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-800/35">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={clsx(
                            "px-5 py-3.5 align-top",
                            cIdx === 0 ? "font-semibold text-white" : "text-slate-300"
                          )}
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
        )}

        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">Key Terminology &amp; Differentiation Vocabulary</h3>
              <p className="text-xs text-slate-400">
                Filter essential chain-rule, delta sensitivity &amp; parameter update terms cleanly.
              </p>
            </div>
            <input
              type="text"
              value={jargonQuery}
              onChange={(e) => setJargonQuery(e.target.value)}
              placeholder="Filter terms..."
              className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400 w-56"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredJargon.map((item, idx) => (
              <div key={idx} className="bg-slate-950/75 border border-slate-800 rounded-2xl p-4">
                <div className="text-sm font-bold text-cyan-300"><RichText text={item.term} /></div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  <RichText text={item.definition} />
                </p>
                <div className="text-[11px] text-emerald-400 mt-2">
                  Why it matters: <RichText text={item.relevance} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id={`bp-topic-${topicIndex}-studio`}>
        <BackpropInteractiveStudio mode={studioMode} />
      </section>

      <section id={`bp-topic-${topicIndex}-formulas`} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-5">
        <h2 className="text-xl font-bold text-white">Mathematical Foundations &amp; Reverse-Mode Laws</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formulas.map((f, idx) => (
            <div key={idx} className="bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                <RichText text={f.name} />
              </div>
              <pre className="text-xs sm:text-sm font-mono text-indigo-200 bg-slate-900/90 p-3 rounded-xl overflow-x-auto border border-slate-800 whitespace-pre-wrap">
                {f.equation}
              </pre>
              <p className="text-xs text-slate-300 leading-relaxed">
                <RichText text={f.note} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id={`bp-topic-${topicIndex}-cases`} className="space-y-4">
        <h2 className="text-xl font-bold text-white">Applied Audits, Gradient Checks &amp; Numerical Proofs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseStudies.map((cs, idx) => (
            <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {cs.domain}
              </span>
              <h3 className="text-base font-bold text-white"><RichText text={cs.title} /></h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <RichText text={cs.detail} />
              </p>
              <div className="text-xs text-cyan-300 font-medium pt-1">
                Key Outcome: <RichText text={cs.outcome} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id={`bp-topic-${topicIndex}-pitfalls`} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-rose-950/20 border border-rose-500/30 rounded-3xl p-6 space-y-3">
          <h3 className="text-base font-bold text-rose-300">Common Pitfalls &amp; Misconceptions</h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {pitfalls.map((p, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">!</span>
                <span>{renderTipItem(p)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-3xl p-6 space-y-3">
          <h3 className="text-base font-bold text-emerald-300">Backpropagation Best Practices</h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {bestPractices.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">+</span>
                <span>{renderTipItem(b)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-amber-950/25 border border-amber-500/35 rounded-3xl p-6 space-y-5">
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
            Think About It + Quick Checkpoint
          </span>
          <p className="text-sm font-medium text-white">
            <RichText text={hintPrompt} />
          </p>
        </div>

        <div className="space-y-4">
          {diagnosticQuestions.map((dq, qIdx) => (
            <div key={dq.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-white">
                Q{qIdx + 1}: <RichText text={dq.scenario} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dq.options.map((opt) => {
                  const picked = quizAnswers[dq.id] === opt.label;
                  const isCorrect = quizSubmitted && opt.label === dq.correct;
                  const isWrongPick = quizSubmitted && picked && opt.label !== dq.correct;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setQuizAnswers((prev) => ({ ...prev, [dq.id]: opt.label }));
                        if (quizSubmitted) setQuizSubmitted(false);
                      }}
                      className={clsx(
                        "text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer",
                        isCorrect
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                          : isWrongPick
                          ? "bg-rose-500/20 border-rose-400 text-rose-200"
                          : picked
                          ? "bg-indigo-600/30 border-indigo-400 text-white"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                      )}
                    >
                      <span className="font-bold mr-1.5">{opt.label}.</span>
                      {opt.text}
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <div className="text-xs text-cyan-300 bg-slate-900/90 px-3 py-2 rounded-xl border border-slate-800">
                  Explanation ({dq.correct}): <RichText text={dq.explanation} />
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => setQuizSubmitted(true)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer transition-colors"
        >
          Check Checkpoint Answers
        </button>
      </div>

      <section id={`bp-topic-${topicIndex}-code`} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Executable Pure-NumPy Lab &amp; Printable Revision Note</h2>
            <p className="text-xs text-slate-400">
              Self-contained NumPy verification script paired with one-page exam revision sheet.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setResourceTab("lab")}
              className={clsx(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border",
                resourceTab === "lab"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                  : "bg-slate-950 text-slate-400 border-slate-800"
              )}
            >
              Python Lab ({labFileName})
            </button>
            <button
              onClick={() => setResourceTab("note")}
              className={clsx(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border",
                resourceTab === "note"
                  ? "bg-indigo-500/20 text-indigo-300 border-indigo-400"
                  : "bg-slate-950 text-slate-400 border-slate-800"
              )}
            >
              Revision Note (.txt)
            </button>
          </div>
        </div>

        {resourceTab === "lab" ? (
          <PythonFileLoader title={`Topic ${topicIndex} Executable Lab`} fileName={labFileName} code={labCode} />
        ) : (
          <PlainTextPrint
            title={`Topic ${topicIndex} Revision Note (${title})`}
            fileName={`topic${topicIndex}_note.txt`}
            content={noteText}
          />
        )}
      </section>

      <section id={`bp-topic-${topicIndex}-faqs`}>
        <FAQTemplate title={`Topic ${topicIndex} Viva & Interview Q&A (${faqList.length} Questions)`} questions={faqList} />
      </section>

      <Teacher note={<RichText text={teacherNote} />} />
    </div>
  );
}
