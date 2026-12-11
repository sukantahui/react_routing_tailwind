import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";

function isCorrectResponse(q, userVal) {
  if (userVal === undefined || userVal === null || userVal === "") return null; // unattempted

  if (q.qType === "MCQ") {
    return Number(userVal) === Number(q.answer);
  }
  if (q.qType === "MSQ") {
    const picked = Array.isArray(userVal) ? [...userVal].sort((a, b) => a - b) : [];
    if (picked.length === 0) return null;
    const expected = [...q.answer].sort((a, b) => a - b);
    return (
      picked.length === expected.length &&
      picked.every((val, i) => val === expected[i])
    );
  }
  if (q.qType === "NAT") {
    const trimmed = String(userVal).trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    if (Number.isNaN(num)) return false;
    if (Array.isArray(q.answer)) {
      return num >= q.answer[0] && num <= q.answer[1];
    }
    return Math.abs(num - Number(q.answer)) < 1e-4;
  }
  return null;
}

function questionMarksDelta(q, isCorrect) {
  if (isCorrect === null) return 0;
  if (isCorrect) return q.marks;
  if (q.qType === "MCQ") {
    return q.marks === 2 ? -2 / 3 : -1 / 3;
  }
  return 0; // Zero negative marking for MSQ & NAT
}

export default function GateQuestionSetEngine({
  questions = [],
  title = "GATE CSE Practice Question Set",
  suggestedMinutes = 25,
}) {
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [responses, setResponses] = useState({});
  const [checkedIds, setCheckedIds] = useState({});
  const [revealAll, setRevealAll] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(suggestedMinutes * 60);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerActive, secondsLeft]);

  const filteredQuestions = useMemo(() => {
    if (typeFilter === "ALL") return questions;
    return questions.filter((q) => q.qType === typeFilter);
  }, [questions, typeFilter]);

  const stats = useMemo(() => {
    let maxMarks = 0;
    let earnedMarks = 0;
    let attempted = 0;
    let correct = 0;
    let wrong = 0;

    for (const q of questions) {
      maxMarks += q.marks;
      const verdict = isCorrectResponse(q, responses[q.id]);
      if (verdict !== null) {
        attempted++;
        if (verdict) correct++;
        else wrong++;
        earnedMarks += questionMarksDelta(q, verdict);
      }
    }
    return {
      maxMarks,
      earnedMarks: Math.round(earnedMarks * 100) / 100,
      attempted,
      correct,
      wrong,
    };
  }, [questions, responses]);

  const setMcq = (id, optIdx) => {
    setResponses((prev) => ({ ...prev, [id]: optIdx }));
  };

  const toggleMsq = (id, optIdx) => {
    setResponses((prev) => {
      const curr = Array.isArray(prev[id]) ? prev[id] : [];
      const next = curr.includes(optIdx)
        ? curr.filter((x) => x !== optIdx)
        : [...curr, optIdx];
      return { ...prev, [id]: next };
    });
  };

  const setNat = (id, val) => {
    setResponses((prev) => ({ ...prev, [id]: val }));
  };

  const handleReset = () => {
    setResponses({});
    setCheckedIds({});
    setRevealAll(false);
    setTimerActive(false);
    setSecondsLeft(suggestedMinutes * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section className="space-y-6">
      {/* Top Scoreboard & Timer Bar */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35 border border-cyan-500/40 p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-cyan-400">
              Official GATE CBT Format · MCQ (−1/3, −2/3) · MSQ &amp; NAT (0 Negative)
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <div className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{mm}:{ss}</span>
              <button
                type="button"
                onClick={() => setTimerActive((v) => !v)}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                title={timerActive ? "Pause timer" : "Start timer"}
              >
                {timerActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-extrabold">
              Score: {stats.earnedMarks} / {stats.maxMarks} Marks
            </div>
          </div>
        </div>

        {/* Metrics & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2">
            {["ALL", "MCQ", "MSQ", "NAT"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  typeFilter === t
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {t === "ALL"
                  ? `All (${questions.length})`
                  : `${t} (${questions.filter((q) => q.qType === t).length})`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400">
              Attempted: <strong className="text-white">{stats.attempted}</strong> | Correct:{" "}
              <strong className="text-emerald-300">{stats.correct}</strong> | Wrong:{" "}
              <strong className="text-rose-400">{stats.wrong}</strong>
            </span>
            <button
              type="button"
              onClick={() => setRevealAll((r) => !r)}
              className="px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 hover:bg-indigo-500/30 cursor-pointer font-semibold"
            >
              {revealAll ? "Hide All Solutions" : "Reveal All Solutions"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 hover:border-cyan-400 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {filteredQuestions.map((q, idx) => {
          const userVal = responses[q.id];
          const verdict = isCorrectResponse(q, userVal);
          const showSol = revealAll || Boolean(checkedIds[q.id]);

          return (
            <div
              key={q.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-lg"
            >
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-950 border border-cyan-700/60 text-cyan-300 font-bold">
                    Q{idx + 1}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-bold border ${
                      q.qType === "MCQ"
                        ? "bg-sky-950/70 border-sky-700/60 text-sky-300"
                        : q.qType === "MSQ"
                        ? "bg-purple-950/70 border-purple-700/60 text-purple-300"
                        : "bg-amber-950/70 border-amber-700/60 text-amber-300"
                    }`}
                  >
                    {q.qType}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 font-bold">
                    {q.marks} {q.marks === 1 ? "Mark" : "Marks"}
                  </span>
                  <span className="text-slate-400">
                    {q.qType === "MCQ"
                      ? `Negative: ${q.marks === 2 ? "−2/3" : "−1/3"}`
                      : "No Negative Marking"}
                  </span>
                  {q.syllabusTopic && (
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                      {q.syllabusTopic}
                    </span>
                  )}
                </div>

                {q.yearTag && (
                  <span className="text-[11px] font-mono text-slate-400">{q.yearTag}</span>
                )}
              </div>

              {/* Prompt */}
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed whitespace-pre-line">
                {q.question}
              </p>

              {/* Optional Code Block */}
              {q.code && (
                <pre className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
                  {q.code}
                </pre>
              )}

              {/* Answer Controls */}
              {q.qType === "MCQ" && Array.isArray(q.options) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = userVal === optIdx;
                    const isAns = optIdx === q.answer;
                    let cls = "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600";
                    if (showSol) {
                      if (isAns) cls = "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-semibold";
                      else if (selected) cls = "bg-rose-500/20 border-rose-400 text-rose-200";
                    } else if (selected) {
                      cls = "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-semibold";
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setMcq(q.id, optIdx)}
                        className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-mono transition cursor-pointer flex items-start gap-2.5 ${cls}`}
                      >
                        <span className="font-bold text-cyan-400 shrink-0">
                          ({String.fromCharCode(65 + optIdx)})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.qType === "MSQ" && Array.isArray(q.options) && (
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-purple-300">
                    Select ALL correct options (multiple may apply):
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const pickedArr = Array.isArray(userVal) ? userVal : [];
                      const selected = pickedArr.includes(optIdx);
                      const isAns = Array.isArray(q.answer) && q.answer.includes(optIdx);
                      let cls = "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600";
                      if (showSol) {
                        if (isAns) cls = "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-semibold";
                        else if (selected) cls = "bg-rose-500/20 border-rose-400 text-rose-200";
                      } else if (selected) {
                        cls = "bg-purple-500/20 border-purple-400 text-purple-200 font-semibold";
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => toggleMsq(q.id, optIdx)}
                          className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-mono transition cursor-pointer flex items-start gap-2.5 ${cls}`}
                        >
                          <span className="font-bold text-purple-300 shrink-0">
                            {selected ? "[✓]" : "[ ]"} ({String.fromCharCode(65 + optIdx)})
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {q.qType === "NAT" && (
                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-xs font-mono text-amber-300 font-bold">
                    Enter Numerical Answer:
                  </label>
                  <input
                    type="text"
                    value={userVal || ""}
                    onChange={(e) => setNat(q.id, e.target.value)}
                    placeholder="Type exact number..."
                    className="w-44 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm font-mono text-white"
                  />
                  {showSol && (
                    <span className="text-xs font-mono text-emerald-300 font-bold">
                      Accepted Answer:{" "}
                      {Array.isArray(q.answer)
                        ? `${q.answer[0]} to ${q.answer[1]}`
                        : q.answer}
                    </span>
                  )}
                </div>
              )}

              {/* Check Button & Solution Area */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setCheckedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-cyan-300 cursor-pointer transition"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showSol ? "Hide Solution" : "Check & View Trace"}</span>
                </button>

                {showSol && verdict !== null && (
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold ${
                      verdict ? "text-emerald-300" : "text-rose-400"
                    }`}
                  >
                    {verdict ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>+{q.marks} Mark(s)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>
                          Incorrect ({questionMarksDelta(q, false).toFixed(2)} marks)
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {showSol && (
                <div className="rounded-xl bg-slate-950/90 border border-sky-700/40 p-4 space-y-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <div className="font-mono font-bold text-sky-400 text-xs uppercase">
                    Step-by-Step Solution &amp; Concept Verification
                  </div>
                  <p className="whitespace-pre-line">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
