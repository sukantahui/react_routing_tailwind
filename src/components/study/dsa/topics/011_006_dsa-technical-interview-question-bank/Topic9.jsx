import React, { useMemo, useState } from "react";
import { FormatInline, InterviewChapterLayout, TeacherExplanation } from "./interviewShared";
import { ALL_INTERVIEW_QS_MASTER } from "./interviewBankExtra";
import { Shuffle, Eye, CheckCircle2, RotateCcw, AlertTriangle, BookOpen } from "lucide-react";

const stripMd = (s = "") => String(s).replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

const RAPID_NOTE = [
  `COMPLETE DSA INTERVIEW TEACHER GUIDE (${ALL_INTERVIEW_QS_MASTER.length} CORE QUESTIONS)`,
  "==========================================================================",
  ...ALL_INTERVIEW_QS_MASTER.map(
    (q, i) =>
      `${i + 1}. [${q.level}] (${q.pattern}) ${stripMd(q.q)}\n   In Short: ${stripMd(q.short)}\n   Trap: ${stripMd(q.trap || "None")}\n   Complexity: ${q.complexity || "See topic"}`
  ),
].join("\n\n");

function pickRandomSubset(pool, count) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export default function Topic9() {
  const [tier, setTier] = useState("All");
  const [count, setCount] = useState(5);
  const [deck, setDeck] = useState(() => pickRandomSubset(ALL_INTERVIEW_QS_MASTER, 5));
  const [cursor, setCursor] = useState(0);
  const [showAns, setShowAns] = useState(false);
  const [grades, setGrades] = useState({});

  const filteredPool = useMemo(
    () => (tier === "All" ? ALL_INTERVIEW_QS_MASTER : ALL_INTERVIEW_QS_MASTER.filter((q) => q.level === tier)),
    [tier]
  );

  const generateMock = (nextTier = tier, nextCount = count) => {
    const pool = nextTier === "All" ? ALL_INTERVIEW_QS_MASTER : ALL_INTERVIEW_QS_MASTER.filter((q) => q.level === nextTier);
    setDeck(pickRandomSubset(pool, nextCount));
    setCursor(0);
    setShowAns(false);
    setGrades({});
  };

  const cur = deck[Math.min(cursor, deck.length - 1)];
  const confidentCount = Object.values(grades).filter((v) => v === "confident").length;
  const reviewList = deck.filter((item) => grades[item.id] === "review");

  return (
    <InterviewChapterLayout
      topicNumber={9}
      badgeText={`TIMED MOCK ROUND · ${ALL_INTERVIEW_QS_MASTER.length}-QUESTION MASTER POOL`}
      title="Mock Interview Simulator:"
      highlightWord="Randomized Rapid-Fire Round & Master Sheet"
      subtitle={`Draw ${count} randomized interview prompts across all ${ALL_INTERVIEW_QS_MASTER.length} teacher-explained DSA questions (Arrays to Segment Trees & C Memory), practice explaining out loud, and export the complete sheet.`}
      questions={[]}
      noteTitle={`Complete Printable DSA Interview Master Bank (All ${ALL_INTERVIEW_QS_MASTER.length} Q&As)`}
      noteText={RAPID_NOTE}
      noteFileName="DSA_Complete_Interview_Bank.txt"
      teacherTopic="Mock DSA Interview Simulator"
      mentorAdvice="Explain each concept slowly with a small 3-to-4 element example BEFORE clicking Reveal Model Answer! Clarity with concrete examples beats rushing jargon."
    >
      <section className="rounded-3xl bg-slate-900/90 border border-indigo-500/40 p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Shuffle className="w-5 h-5 text-indigo-400" /> Live Mock Interview Deck
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              Question {cursor + 1} / {deck.length} · Confident: <strong className="text-emerald-400">{confidentCount}</strong> · Needs Review: <strong className="text-amber-300">{reviewList.length}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {["All", "Easy", "Medium", "Hard"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTier(t);
                  generateMock(t, count);
                }}
                className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                  tier === t ? "bg-indigo-500 border-indigo-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                {t}
              </button>
            ))}
            {[5, 10, 15].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCount(c);
                  generateMock(tier, c);
                }}
                className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${
                  count === c ? "bg-sky-500 border-sky-300 text-slate-950" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                {c} Qs
              </button>
            ))}
            <button
              type="button"
              onClick={() => generateMock(tier, count)}
              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold cursor-pointer inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> New Draw ({filteredPool.length} pool)
            </button>
          </div>
        </div>

        {cur && (
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded bg-indigo-950 border border-indigo-500/40 text-indigo-300 font-bold">
                {cur.level}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-sky-950 border border-sky-500/40 text-sky-300">
                {cur.pattern}
              </span>
              <span className="text-slate-400">{cur.company}</span>
            </div>

            <h3 className="text-base sm:text-xl font-bold text-white leading-snug">
              <FormatInline text={cur.q} />
            </h3>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowAns((s) => !s)}
                className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs sm:text-sm cursor-pointer inline-flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>{showAns ? "Hide Answer" : "Reveal Model Answer"}</span>
              </button>

              <button
                type="button"
                onClick={() => setGrades((g) => ({ ...g, [cur.id]: "confident" }))}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 ${
                  grades[cur.id] === "confident"
                    ? "bg-emerald-600 border-emerald-400 text-white"
                    : "bg-slate-900 border-slate-700 text-emerald-300 hover:border-emerald-400"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Nailed It
              </button>

              <button
                type="button"
                onClick={() => setGrades((g) => ({ ...g, [cur.id]: "review" }))}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 ${
                  grades[cur.id] === "review"
                    ? "bg-amber-600 border-amber-400 text-white"
                    : "bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400"
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Review Later
              </button>

              <div className="ml-auto flex gap-2 text-xs">
                <button
                  type="button"
                  disabled={cursor <= 0}
                  onClick={() => {
                    setCursor((c) => Math.max(0, c - 1));
                    setShowAns(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={cursor >= deck.length - 1}
                  onClick={() => {
                    setCursor((c) => Math.min(deck.length - 1, c + 1));
                    setShowAns(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>

            {showAns && (
              <div className="space-y-3 pt-3 border-t border-slate-800 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-emerald-950/30 border-l-4 border-emerald-500 text-emerald-100 leading-relaxed">
                  <span className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider block mb-1">
                    In Short (What to Answer First)
                  </span>
                  <FormatInline text={cur.short} />
                </div>
                <div className="p-4 rounded-xl bg-sky-950/20 border-l-4 border-sky-500 space-y-2">
                  <span className="font-bold text-sky-400 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Teacher&apos;s Step-by-Step Explanation &amp; Example
                  </span>
                  <TeacherExplanation text={cur.detail} />
                </div>
                {cur.trap && (
                  <div className="p-3.5 rounded-xl bg-amber-950/30 border-l-4 border-amber-500 text-amber-100 text-xs leading-relaxed flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-300 uppercase text-[10px] tracking-wider block mb-0.5">
                        Common Mistake to Avoid
                      </span>
                      <FormatInline text={cur.trap} />
                    </div>
                  </div>
                )}
                {cur.complexity && (
                  <div className="text-xs font-mono text-sky-300 bg-slate-900/70 border border-slate-800 rounded-lg px-3 py-1.5 inline-block">
                    Complexity: <strong>{cur.complexity}</strong>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </InterviewChapterLayout>
  );
}
