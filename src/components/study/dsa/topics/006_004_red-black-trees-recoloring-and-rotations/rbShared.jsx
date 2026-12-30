import React from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { Compass, Terminal } from "lucide-react";

const RB_CHAPTERS = [
  { idx: 0, label: "0: 5 Invariants & Black-Height" },
  { idx: 1, label: "1: Red vs Black Uncle Lab" },
  { idx: 2, label: "2: AVL vs RB & C Insert" },
  { idx: 3, label: "3: Bugs & Exam Drills" },
];

export function RbTreeSvg({ nodes = [], edges = [], note }) {
  return (
    <div className="space-y-2">
      <svg viewBox="0 0 600 240" className="w-full max-h-[260px] bg-slate-950 border border-slate-800 rounded-2xl">
        {edges.map(([x1, y1, x2, y2, highlight], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={highlight ? "#fbbf24" : "#475569"}
            strokeWidth={highlight ? "3" : "2"}
          />
        ))}
        {nodes.map((n, i) => {
          const isRed = n.color === "RED";
          return (
            <g key={i} transform={`translate(${n.x}, ${n.y})`}>
              <circle
                r={n.nil ? "11" : "19"}
                fill={n.nil ? "#020617" : isRed ? "#dc2626" : "#0f172a"}
                stroke={n.violation ? "#fbbf24" : isRed ? "#fca5a5" : "#cbd5e1"}
                strokeWidth={n.violation ? "3" : "2"}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize={n.nil ? "9" : "12"}
                fontFamily="monospace"
                fontWeight="bold"
              >
                {n.nil ? "NIL" : n.val}
              </text>
              {n.tag && (
                <text
                  y="-25"
                  textAnchor="middle"
                  fill="#fbbf24"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {n.tag}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {note && <div className="text-xs font-mono text-amber-300 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2">{note}</div>}
    </div>
  );
}

export function RbLayout({
  topicNumber,
  badgeText,
  title,
  highlightWord,
  subtitle,
  rules = [],
  children,
  codeTitle,
  cCode,
  faqTitle,
  faqSubtitle,
  questions,
  noteTitle,
  noteText,
  noteFileName,
  teacherTopic,
  mentorAdvice,
}) {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/35 border border-rose-500/30 p-6 sm:p-9 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-300 font-bold">
            DSA PRO EXTENSION · RED-BLACK TREES · TOPIC {topicNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-600 text-slate-200 font-bold">
            {badgeText}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          {title} {highlightWord && <span className="text-rose-400">{highlightWord}</span>}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{subtitle}</p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {RB_CHAPTERS.map((ch) =>
            ch.idx === topicNumber ? (
              <span key={ch.idx} className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow">
                {ch.label}
              </span>
            ) : (
              <Link
                key={ch.idx}
                to={`/dsa/topic/006_004_red-black-trees-recoloring-and-rotations/${ch.idx}`}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
              >
                {ch.label}
              </Link>
            )
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto space-y-8">
        {rules.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rules.map((r, i) => (
              <div key={i} className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>LAW {i + 1}: {r.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        )}
        {children}
      </main>

      {cCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-rose-400 flex items-center gap-2">
            <Terminal className="w-5 h-5" /> {codeTitle}
          </h2>
          <EditableCCodeBlock code={cCode} initialCode={cCode} title={codeTitle} />
        </section>
      )}

      {questions?.length > 0 && (
        <section className="max-w-6xl mx-auto">
          <FAQTemplate title={faqTitle} subtitle={faqSubtitle} questions={questions} />
        </section>
      )}

      {noteText && (
        <section className="max-w-6xl mx-auto">
          <PlainTextPrint content={noteText} title={noteTitle} downloadFileName={noteFileName} />
        </section>
      )}

      <section className="max-w-6xl mx-auto">
        <Teacher topicName={teacherTopic} mentorAdvice={mentorAdvice} />
      </section>
    </div>
  );
}
