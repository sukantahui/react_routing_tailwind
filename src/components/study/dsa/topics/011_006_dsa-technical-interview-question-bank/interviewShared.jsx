import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { Search, Eye, EyeOff, CheckCircle2, AlertTriangle, Code2, Sparkles, BookOpen, Terminal } from "lucide-react";

const STORAGE_KEY = "dsa_interview_practiced_v1";

const INTERVIEW_CHAPTERS = [
  { idx: 0, label: "0: Arrays, Lists, Stacks & Queues" },
  { idx: 1, label: "1: Trees, BST, AVL, RB & Heaps" },
  { idx: 2, label: "2: Hashing, Graphs & Shortest Paths" },
  { idx: 3, label: "3: Recursion, Greedy & DP" },
  { idx: 4, label: "4: Search, Sort & Complexity" },
  { idx: 5, label: "5: Strings, Tries & Matching" },
  { idx: 6, label: "6: Bit Manipulation & Masks" },
  { idx: 7, label: "7: DSU, Segment/BIT & B+ Trees" },
  { idx: 8, label: "8: C Memory, Pointers & Padding" },
  { idx: 9, label: "9: Mock Interview Lab (75 Qs)" },
];

export function FormatInline({ text }) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/80 text-sky-300 font-mono text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className="text-white font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function TeacherExplanation({ text }) {
  if (!text) return null;
  const lines = String(text)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return (
    <div className="space-y-2 text-slate-200 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, i) => (
        <p key={i}>
          <FormatInline text={line} />
        </p>
      ))}
    </div>
  );
}

function matchesCompanyTier(companyStr = "", tier) {
  if (tier === "All") return true;
  const low = companyStr.toLowerCase();
  if (tier === "Campus") return /tcs|infosys|wipro|accenture|capgemini|cognizant|zoho|paytm/.test(low);
  return /google|amazon|microsoft|meta|uber|flipkart|goldman|adobe|oracle|atlassian|bloomberg|nvidia|qualcomm|linux|mysql/.test(low);
}

export function InterviewChapterLayout({
  topicNumber,
  badgeText,
  title,
  highlightWord,
  subtitle,
  questions = [],
  cCode,
  codeTitle,
  noteTitle,
  noteText,
  noteFileName,
  teacherTopic,
  mentorAdvice,
  children,
}) {
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [companyTier, setCompanyTier] = useState("All");
  const [revealed, setRevealed] = useState({});
  const [practiced, setPracticed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(practiced));
    } catch {
      // ignore storage quota errors
    }
  }, [practiced]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (levelFilter !== "All" && item.level !== levelFilter) return false;
      if (!matchesCompanyTier(item.company, companyTier)) return false;
      if (!q) return true;
      return `${item.q} ${item.short} ${item.detail} ${item.pattern} ${item.company}`.toLowerCase().includes(q);
    });
  }, [questions, query, levelFilter, companyTier]);

  const practicedCount = questions.filter((item) => practiced[item.id]).length;
  const pct = questions.length > 0 ? Math.round((practicedCount / questions.length) * 100) : 0;

  const revealAll = () => {
    const next = {};
    filtered.forEach((item) => {
      next[item.id] = true;
    });
    setRevealed((prev) => ({ ...prev, ...next }));
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/50 border border-indigo-500/30 p-6 sm:p-9 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold">
            SEGMENT 11 · DSA INTERVIEW QUESTION BANK · TOPIC {topicNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-bold">
            {badgeText}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          {title} {highlightWord && <span className="text-indigo-400">{highlightWord}</span>}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{subtitle}</p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {INTERVIEW_CHAPTERS.map((ch) =>
            ch.idx === topicNumber ? (
              <span key={ch.idx} className="px-3 py-1.5 rounded-xl bg-indigo-500 text-white text-xs font-bold shadow">
                {ch.label}
              </span>
            ) : (
              <Link
                key={ch.idx}
                to={`/dsa/topic/011_006_dsa-technical-interview-question-bank/${ch.idx}`}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
              >
                {ch.label}
              </Link>
            )
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto space-y-8">
        {children}

        {questions.length > 0 && (
          <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 sm:p-7 space-y-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" /> Curated Interview Questions ({filtered.length}/{questions.length})
                </h2>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-slate-400">
                    Practiced: <strong className="text-emerald-400">{practicedCount} / {questions.length}</strong> ({pct}%)
                  </span>
                  <div className="w-28 h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                {[
                  { id: "All", label: "All Companies" },
                  { id: "Campus", label: "Service/Campus" },
                  { id: "Product", label: "Product/FAANG" },
                ].map((ct) => (
                  <button
                    key={ct.id}
                    type="button"
                    onClick={() => setCompanyTier(ct.id)}
                    className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                      companyTier === ct.id
                        ? "bg-sky-500 border-sky-300 text-slate-950 font-bold"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    {ct.label}
                  </button>
                ))}

                {["All", "Easy", "Medium", "Hard"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                      levelFilter === lvl
                        ? "bg-indigo-500 border-indigo-400 text-white"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={revealAll}
                  className="px-3 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold cursor-pointer"
                >
                  Reveal All
                </button>
                <button
                  type="button"
                  onClick={() => setRevealed({})}
                  className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 cursor-pointer"
                >
                  Hide All
                </button>
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by topic, company (Amazon, Google, TCS, Infosys), or keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div className="space-y-4">
              {filtered.map((item, idx) => {
                const isOpen = !!revealed[item.id];
                const isDone = !!practiced[item.id];
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 sm:p-6 space-y-3.5 transition ${
                      isDone ? "bg-emerald-950/15 border-emerald-500/40" : "bg-slate-950/90 border-slate-800"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-indigo-300 font-bold">
                            IQ-{idx + 1}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-bold border ${
                              item.level === "Easy"
                                ? "bg-emerald-950/70 border-emerald-500/40 text-emerald-300"
                                : item.level === "Medium"
                                ? "bg-amber-950/70 border-amber-500/40 text-amber-300"
                                : "bg-rose-950/70 border-rose-500/40 text-rose-300"
                            }`}
                          >
                            {item.level}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-sky-950/50 border border-sky-500/30 text-sky-300">
                            {item.pattern}
                          </span>
                          <span className="text-slate-400">{item.company}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                          <FormatInline text={item.q} />
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPracticed((p) => ({ ...p, [item.id]: !p[item.id] }))}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                            isDone
                              ? "bg-emerald-600 border-emerald-400 text-white"
                              : "bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-400"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isDone ? "Practiced" : "Mark"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRevealed((r) => ({ ...r, [item.id]: !r[item.id] }))}
                          className="px-3 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/50 text-indigo-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                        >
                          {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isOpen ? "Hide" : "Answer"}</span>
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="space-y-3 pt-3 border-t border-slate-800/80 text-xs sm:text-sm">
                        <div className="p-3.5 rounded-xl bg-emerald-950/30 border-l-4 border-emerald-500 text-emerald-100 leading-relaxed">
                          <span className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider block mb-1">
                            In Short (What to Answer First)
                          </span>
                          <FormatInline text={item.short} />
                        </div>

                        <div className="p-4 rounded-xl bg-sky-950/20 border-l-4 border-sky-500 space-y-2">
                          <span className="font-bold text-sky-400 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" /> Teacher&apos;s Step-by-Step Explanation &amp; Example
                          </span>
                          <TeacherExplanation text={item.detail} />
                        </div>

                        {item.trap && (
                          <div className="p-3.5 rounded-xl bg-amber-950/30 border-l-4 border-amber-500 text-amber-100 text-xs leading-relaxed flex items-start gap-2.5">
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-amber-300 uppercase text-[10px] tracking-wider block mb-0.5">
                                Common Mistake to Avoid
                              </span>
                              <FormatInline text={item.trap} />
                            </div>
                          </div>
                        )}

                        {item.code && (
                          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-sky-300 overflow-x-auto">
                            <div className="text-[10px] text-slate-400 mb-1.5 flex items-center gap-1.5 font-sans font-bold uppercase">
                              <Code2 className="w-3.5 h-3.5 text-sky-400" /> Clean C Code ({item.complexity})
                            </div>
                            <pre className="whitespace-pre-wrap leading-relaxed">{item.code}</pre>
                          </div>
                        )}
                        {!item.code && item.complexity && (
                          <div className="text-xs font-mono text-sky-300 bg-slate-900/70 border border-slate-800 rounded-lg px-3 py-1.5 inline-block">
                            Complexity: <strong>{item.complexity}</strong>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {cCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-indigo-400 flex items-center gap-2">
            <Terminal className="w-5 h-5" /> {codeTitle || "Whiteboard C Practice Lab"}
          </h2>
          <EditableCCodeBlock code={cCode} initialCode={cCode} title={codeTitle} />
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
