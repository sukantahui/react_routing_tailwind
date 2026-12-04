import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export const LOG_SLUG = "010_002b_logarithms-in-computer-science-and-complexity-analysis";

export const LOG_TOPICS = [
  "Zero-Math Intuition & Halving Basics",
  "Why Log Base Doesn't Matter (Km vs Miles)",
  "Spotting ×2 & ÷2 Loops in Code",
  "Bits, Yes/No Questions & Tree Height",
  "Double Log & Iterated Log (Tiny Steps!)",
  "Sorting Lower Bound: O(N log N) Explained",
  "Practical Hardware Benchmark Lab",
  "10 Practical Coding Projects & Answers",
];

export function LogTopicNav({ currentIndex }) {
  return (
    <nav className="max-w-5xl mx-auto mb-8 rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <Link
          to={`/dsa/module/${LOG_SLUG}`}
          className="text-cyan-400 hover:text-cyan-300 font-semibold transition"
        >
          ← Back to Logarithms Module Overview
        </Link>
        <span className="text-slate-400">
          Topic {currentIndex + 1} of {LOG_TOPICS.length} · Non-Math Friendly Track
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {LOG_TOPICS.map((title, idx) => (
          <Link
            key={title}
            to={`/dsa/topic/${LOG_SLUG}/${idx}`}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition ${
              idx === currentIndex
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            {idx}. {title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function LogTopicFooter({ currentIndex }) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < LOG_TOPICS.length - 1;

  return (
    <section className="max-w-5xl mx-auto mt-10 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
      {hasPrev ? (
        <Link
          to={`/dsa/topic/${LOG_SLUG}/${currentIndex - 1}`}
          className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-semibold text-cyan-300 hover:border-cyan-400 transition"
        >
          ← Topic {currentIndex - 1}: {LOG_TOPICS[currentIndex - 1]}
        </Link>
      ) : (
        <span className="text-xs font-mono text-slate-500">Module Start · Topic 0</span>
      )}
      {hasNext ? (
        <Link
          to={`/dsa/topic/${LOG_SLUG}/${currentIndex + 1}`}
          className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
        >
          Topic {currentIndex + 1}: {LOG_TOPICS[currentIndex + 1]} →
        </Link>
      ) : (
        <Link
          to="/dsa/topic/010_003_recurrence-relations-and-divide-and-conquer/0"
          className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
        >
          Next Module: Recurrence Relations →
        </Link>
      )}
    </section>
  );
}

export function NonMathAnalogyBox({
  emoji = "🌟",
  badge = "Zero-Math Stream Explanation",
  title,
  everydayStory,
  takeaway,
  comparison = [],
}) {
  return (
    <section className="max-w-5xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-emerald-950/35 via-slate-900 to-slate-900 border border-emerald-500/35 p-6 sm:p-7 space-y-4 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{emoji}</span>
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
              {badge} · No Math Background Needed
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white">{title}</h2>
          </div>
        </div>
      </div>

      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{everydayStory}</p>

      {comparison.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {comparison.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-1"
            >
              <div className="text-xs font-mono font-bold uppercase text-cyan-300">{item.label}</div>
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.detail}</div>
            </div>
          ))}
        </div>
      )}

      {takeaway && (
        <div className="rounded-xl bg-emerald-950/50 border border-emerald-500/40 px-4 py-3 text-xs sm:text-sm text-emerald-200 leading-relaxed">
          <strong className="text-emerald-300">Plain-English Rule:</strong> {takeaway}
        </div>
      )}
    </section>
  );
}

const EVERYDAY_STORIES = [
  {
    id: "dictionary",
    emoji: "📖",
    title: "1. Opening a 1,000-Page Dictionary",
    nonMathWay:
      "Suppose you want to find the word 'Mango'. You do NOT read page 1, page 2, page 3... Instead, you open the book near the middle! If 'M' comes later, you throw away the entire first half and never look at it again. Each flip chops the remaining book in HALF.",
    result: "1,024 pages → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1. Only 10 flips!",
    csLink: "That's Binary Search — O(log N)!",
  },
  {
    id: "tournament",
    emoji: "🏏",
    title: "2. Knockout Cricket / Football Tournament",
    nonMathWay:
      "64 teams enter a knockout World Cup. After Round 1, half go home (32 left). After Round 2, 16 left. After Round 6, 1 champion remains! What if next year FIFA invites 128 teams (DOUBLE the teams)? You only need ONE extra round (Round 7), NOT double the rounds!",
    result: "64 teams = 6 rounds (log₂ 64 = 6). 128 teams = 7 rounds (log₂ 128 = 7).",
    csLink: "Doubling the size adds ONLY +1 step!",
  },
  {
    id: "chocolate",
    emoji: "🍫",
    title: "3. Breaking a Chocolate Bar in Half",
    nonMathWay:
      "Imagine a giant chocolate bar with 32 squares. Break it in half (16), break one piece in half (8), again (4), again (2), again (1 single square). How many breaks did it take? 5 breaks! Notice nobody used any algebra — you just counted how many halves reached 1.",
    result: "32 squares → 16 → 8 → 4 → 2 → 1 (5 breaks → log₂ 32 = 5).",
    csLink: "log₂(N) literally means: 'How many halves until 1?'",
  },
  {
    id: "doubling",
    emoji: "🪜",
    title: "4. Doubling Forward vs Counting Backward",
    nonMathWay:
      "Start with ₹1. Every day it doubles: Day 1 = ₹2, Day 2 = ₹4, Day 3 = ₹8, Day 4 = ₹16, ..., Day 10 = ₹1,024, ..., Day 20 = ₹10,48,576 (over 10 Lakhs!). Logarithm just asks the backward question: 'To reach ₹10 Lakhs by doubling, how many days did it take?' Answer: 20 days!",
    result: "Power goes forward (2²⁰ ≈ 10 Lakhs). Logarithm asks backward (log₂(10 Lakhs) ≈ 20).",
    csLink: "Logarithm is just the reverse button of Doubling!",
  },
];

export function NonMathIntuitionPlayground() {
  const [activeTab, setActiveTab] = useState("guess"); // 'guess' | 'stories' | 'spotter'
  const [maxRange, setMaxRange] = useState(1000);
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(1000);
  const [guesses, setGuesses] = useState([]);
  const [found, setFound] = useState(false);

  const mid = Math.floor((low + high) / 2);
  const remaining = Math.max(0, high - low + 1);
  const maxPossibleGuesses = Math.ceil(Math.log2(maxRange));

  const resetGame = (newMax = maxRange) => {
    setMaxRange(newMax);
    setLow(1);
    setHigh(newMax);
    setGuesses([]);
    setFound(false);
  };

  const handleFeedback = (direction) => {
    if (found || low > high) return;
    if (direction === "found") {
      setGuesses((prev) => [...prev, { step: prev.length + 1, guess: mid, low, high, action: "FOUND!" }]);
      setFound(true);
      return;
    }
    if (direction === "higher") {
      setGuesses((prev) => [...prev, { step: prev.length + 1, guess: mid, low, high, action: `Too low → search ${mid + 1}..${high}` }]);
      setLow(Math.min(high, mid + 1));
    } else {
      setGuesses((prev) => [...prev, { step: prev.length + 1, guess: mid, low, high, action: `Too high → search ${low}..${mid - 1}` }]);
      setHigh(Math.max(low, mid - 1));
    }
  };

  const autoDemoTrace = useMemo(() => {
    // Trace finding target = maxRange (worst case) via repeated halving
    let l = 1;
    let h = maxRange;
    const target = Math.max(1, Math.floor(maxRange * 0.73));
    const trace = [];
    while (l <= h && trace.length < 35) {
      const m = Math.floor((l + h) / 2);
      const count = h - l + 1;
      if (m === target) {
        trace.push({ step: trace.length + 1, range: `${l.toLocaleString()} – ${h.toLocaleString()}`, leftCount: count, guess: m, status: "Found!" });
        break;
      }
      const goRight = m < target;
      trace.push({
        step: trace.length + 1,
        range: `${l.toLocaleString()} – ${h.toLocaleString()}`,
        leftCount: count,
        guess: m,
        status: goRight ? "Secret is Higher" : "Secret is Lower",
      });
      if (goRight) l = m + 1;
      else h = m - 1;
    }
    return { target, trace };
  }, [maxRange]);

  return (
    <section className="max-w-5xl mx-auto mb-12 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/40 p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono font-bold uppercase text-emerald-400">
            Friendly Start for Non-Math Backgrounds · Zero Equations
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            What Does &ldquo;log N&rdquo; Mean in Plain Everyday Language?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Forget school logarithm formulas for a moment. Every time you cut a problem in HALF instead of checking one-by-one, you are using <strong className="text-emerald-300">log</strong>!
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          {[
            { id: "guess", label: "🎯 Play Guessing Game" },
            { id: "stories", label: "📖 4 Everyday Examples" },
            { id: "spotter", label: "🚦 Spot log in Code" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                activeTab === t.id
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "guess" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Pick how big the list is:</span>
            {[100, 1000, 1000000, 1000000000].map((val) => (
              <button
                key={val}
                onClick={() => resetGame(val)}
                className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                  maxRange === val
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                1 to {val >= 1e9 ? "1 Billion" : val >= 1e6 ? "1 Million" : val.toLocaleString()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Interactive Game */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
              <div className="text-xs font-mono uppercase text-cyan-400 font-bold">
                Try It Live: Think of ANY secret number between 1 and {maxRange.toLocaleString()}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Don&apos;t tell the computer! Just answer whether your secret number is <strong>Higher</strong> or <strong>Lower</strong> than the computer&apos;s guess below:
              </p>

              <div className="rounded-xl bg-slate-900 border border-cyan-500/30 p-4 text-center space-y-2">
                <div className="text-[11px] font-mono text-slate-400">
                  Remaining candidates: <strong className="text-amber-300">{remaining.toLocaleString()}</strong> · Guesses used:{" "}
                  <strong className="text-emerald-300">{guesses.length}</strong> / max {maxPossibleGuesses}
                </div>
                {found ? (
                  <div className="text-lg font-bold text-emerald-300">
                    Guessed your number ({mid.toLocaleString()}) in just {guesses.length} tries!
                  </div>
                ) : (
                  <div className="text-2xl font-black font-mono text-cyan-300">
                    Is it {mid.toLocaleString()}?
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => handleFeedback("lower")}
                  disabled={found}
                  className="px-3.5 py-2 rounded-lg bg-amber-500/15 border border-amber-400/50 text-amber-200 text-xs font-bold cursor-pointer disabled:opacity-40"
                >
                  ⬇️ My number is Lower
                </button>
                <button
                  onClick={() => handleFeedback("found")}
                  disabled={found}
                  className="px-3.5 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 text-xs font-bold cursor-pointer disabled:opacity-40"
                >
                  ✅ Exact Match!
                </button>
                <button
                  onClick={() => handleFeedback("higher")}
                  disabled={found}
                  className="px-3.5 py-2 rounded-lg bg-sky-500/15 border border-sky-400/50 text-sky-200 text-xs font-bold cursor-pointer disabled:opacity-40"
                >
                  ⬆️ My number is Higher
                </button>
                <button
                  onClick={() => resetGame(maxRange)}
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 text-xs cursor-pointer"
                >
                  ↻ Reset
                </button>
              </div>

              {guesses.length > 0 && (
                <div className="max-h-32 overflow-y-auto text-[11px] font-mono space-y-1 border-t border-slate-800 pt-2">
                  {guesses.map((g) => (
                    <div key={g.step} className="text-slate-300 flex justify-between">
                      <span>Guess #{g.step}: {g.guess.toLocaleString()}</span>
                      <span className="text-cyan-300">{g.action}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Instant Auto Comparison vs Guessing One-by-One */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <div className="text-xs font-mono uppercase text-emerald-400 font-bold">
                Why This Shocked Everyone: One-by-One vs Halving
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Notice: if you guessed <strong className="text-rose-300">1, 2, 3, 4...</strong> one by one, finding <strong className="text-amber-300">{autoDemoTrace.target.toLocaleString()}</strong> would take <strong className="text-rose-300">{autoDemoTrace.target.toLocaleString()} guesses</strong>. By cutting the list in half each time, here is the ENTIRE search:
              </p>
              <div className="max-h-52 overflow-y-auto divide-y divide-slate-800/80 rounded-lg border border-slate-800 bg-slate-900/60 text-[11px] font-mono">
                {autoDemoTrace.trace.map((row) => (
                  <div key={row.step} className="px-3 py-1.5 flex items-center justify-between gap-2">
                    <span className="text-emerald-300 font-bold">#{row.step}</span>
                    <span className="text-slate-400">{row.leftCount.toLocaleString()} left</span>
                    <span className="text-cyan-300">try {row.guess.toLocaleString()}</span>
                    <span className="text-amber-200">{row.status}</span>
                  </div>
                ))}
              </div>
              <div className="text-xs text-emerald-300 font-semibold">
                Worst-case for {maxRange.toLocaleString()} items = ONLY {maxPossibleGuesses} steps! That number ({maxPossibleGuesses}) is literally what programmers call log₂({maxRange.toLocaleString()}).
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "stories" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EVERYDAY_STORIES.map((story) => (
            <div
              key={story.id}
              className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{story.emoji}</span>
                <h3 className="text-base font-bold text-white">{story.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{story.nonMathWay}</p>
              <div className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-xs font-mono text-amber-300">
                {story.result}
              </div>
              <div className="text-xs font-semibold text-emerald-300">{story.csLink}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "spotter" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-rose-950/20 border border-rose-500/40 p-5 space-y-2">
              <div className="text-xs font-mono font-bold uppercase text-rose-300">
                🚶 Walking Step-by-Step → O(N) Linear
              </div>
              <pre className="rounded-lg bg-slate-950 p-3 text-xs font-mono text-rose-200 overflow-x-auto">
{`for (int i = 1; i <= N; i = i + 1) {
    // 1, 2, 3, 4, 5 ... N
}`}
              </pre>
              <p className="text-xs text-slate-300 leading-relaxed">
                The counter adds <strong>+1</strong> each step. For 1,000,000 items, you walk all <strong>1,000,000</strong> steps.
              </p>
            </div>

            <div className="rounded-xl bg-emerald-950/25 border border-emerald-500/40 p-5 space-y-2">
              <div className="text-xs font-mono font-bold uppercase text-emerald-300">
                🚀 Doubling / Halving Jumps → O(log N) Logarithmic
              </div>
              <pre className="rounded-lg bg-slate-950 p-3 text-xs font-mono text-emerald-200 overflow-x-auto">
{`for (int i = 1; i <= N; i = i * 2) {
    // 1, 2, 4, 8, 16, 32 ... stops in ~20 steps!
}
// OR dividing: for (int i = N; i > 0; i = i / 2)`}
              </pre>
              <p className="text-xs text-slate-300 leading-relaxed">
                Whenever the loop <strong>multiplies (*2)</strong> or <strong>divides (/2)</strong> the remaining work, it finishes 1,000,000 items in just <strong>20 steps</strong>!
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
            <strong className="text-cyan-300">Zero-Math Shortcut Rule:</strong> You NEVER need to solve a log equation during an exam or interview. Just ask yourself: <em>&ldquo;In each step, am I shrinking the remaining work by a percentage (like half / one-third), or only removing 1 item?&rdquo;</em> Removing 1 item = <code className="text-rose-300 font-mono">O(N)</code>. Cutting by half (or multiplying steps) = <code className="text-emerald-300 font-mono">O(log N)</code>!
          </div>
        </div>
      )}
    </section>
  );
}
