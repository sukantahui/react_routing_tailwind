import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/AsymptoticAnalysisDemo.c?raw";
import { ComplexityGrowthGraph } from "../010_001b_step-by-step-time-complexity-calculator-and-solver/stepCalcShared";
import { Cpu, AlertTriangle, CheckCircle2, Gauge, Compass, Wrench } from "lucide-react";

const HARDWARE_PROFILES = [
  { id: "old", label: "2016 Budget Laptop (-O0)", nsPerStep: 12.0, note: "Slow clock + unoptimized codegen" },
  { id: "modern", label: "Modern Workstation (-O2)", nsPerStep: 1.5, note: "High clock + optimized scalar loop" },
  { id: "o3", label: "Server CPU + -O3 Auto-Vec", nsPerStep: 0.4, note: "Aggressive SIMD / vectorization" },
];

const CACHE_MODES = [
  { id: "cold", label: "Cold Cache + OS Background Noise", factor: 2.8 },
  { id: "warm", label: "Warm L1/L2 Cache (Isolated Core)", factor: 1.0 },
];

const PITFALLS = [
  {
    num: "Pitfall 1",
    title: "Hardware, CPU Speed & OS Scheduling Noise",
    desc: "Running identical O(N²) Bubble Sort on a 2025 workstation vs a 2016 netbook yields vastly different milliseconds. Even on one machine, antivirus scans, thermal throttling, turbo boost, and OS context switches cause erratic latency spikes.",
    example: "At N = 5,000, Bubble Sort on a 5 GHz desktop (~15 ms) beats Merge Sort on an old throttled microcontroller (~40 ms) — misleadingly making Bubble Sort look 'faster'!",
  },
  {
    num: "Pitfall 2",
    title: "Compiler Optimization & Dead-Code Elimination (-O0 vs -O3)",
    desc: "Modern compilers like GCC/Clang evaluate unused or mathematically reducible loops at compile time. Forgetting a volatile sink or observable output deletes the entire benchmarked loop down to 0.000 ms!",
    example: "for (int i=0; i<N; i++) sum += i; runs in ~3 sec with gcc -O0, yet collapses to O(1) formula N*(N-1)/2 (~0.000 ms) under gcc -O3 if sum is printed or deleted completely if unused!",
  },
  {
    num: "Pitfall 3",
    title: "Small-N Crossover Illusion",
    desc: "When an asymptotically faster algorithm has a larger constant overhead c, empirical tests on small N crown the slower-scaling quadratic algorithm as the winner.",
    example: "Alg A takes 200·N steps (O(N)) and Alg B takes N² steps (O(N²)). At N = 50: A = 10,000 vs B = 2,500 (B looks 4x faster!). Crossover occurs at n0 = 200; by N = 100,000, A = 20M vs B = 10 Billion (A is 500x faster!).",
  },
  {
    num: "Pitfall 4",
    title: "Cold vs Warm CPU Cache & Branch Misprediction",
    desc: "Run #1 loads scattered pages from main RAM (~100 ns latency per miss). Run #2 hits already-warm L1 cache (~1 ns). Similarly, if (a[i] >= 128) runs 4x faster on sorted data than unsorted data purely due to hardware branch prediction!",
    example: "Benchmarking without warm-up iterations or across only one run mixes L1 cache temperature into algorithm speed.",
  },
  {
    num: "Pitfall 5",
    title: "Input Bias & Physical Impossibility at Large N",
    desc: "Benchmarks only report what happened on the exact test data you supplied, hiding pathological worst cases. Furthermore, exponential algorithms cannot even be timed at moderate N.",
    example: "QuickSort passes random N = 50,000 in 3 ms yet collapses to O(N²) (~2s) on sorted inputs. Meanwhile, an O(2ⁿ) bug at N = 100 cannot finish before the sun burns out!",
  },
];

function fmtTimeNs(ns) {
  if (ns < 1000) return `${ns.toFixed(0)} ns`;
  if (ns < 1e6) return `${(ns / 1000).toFixed(2)} µs`;
  if (ns < 1e9) return `${(ns / 1e6).toFixed(2)} ms`;
  return `${(ns / 1e9).toFixed(2)} sec`;
}

export default function Topic0() {
  const [nVal, setNVal] = useState(50);
  const [hwId, setHwId] = useState("modern");
  const [cacheId, setCacheId] = useState("warm");

  const hw = HARDWARE_PROFILES.find((h) => h.id === hwId) || HARDWARE_PROFILES[1];
  const cache = CACHE_MODES.find((c) => c.id === cacheId) || CACHE_MODES[1];

  // RAM invariant step counts: Alg A = 200*N (O(N)), Alg B = N^2 (O(N^2))
  const stepsA = 200 * nVal;
  const stepsB = nVal * nVal;

  // Simulated empirical wall-clock timings driven by hardware & cache factors
  const timeNsA = stepsA * hw.nsPerStep * cache.factor;
  const timeNsB = stepsB * hw.nsPerStep * cache.factor;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      {/* SECTION 1: HEADER & CLEAR DEFINITIONS */}
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            DSA SEGMENT 10 · MODULE 010_001 · TOPIC 0
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
            EMPIRICAL PITFALLS VS RAM ASYMPTOTIC MODEL
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Empirical Benchmarking Pitfalls vs{" "}
          <span className="text-cyan-400">Asymptotic Growth Model</span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-4xl leading-relaxed">
          Why measuring algorithms with a stopwatch (clock()) routinely deceives engineers, how the
          hardware-independent <strong>RAM Machine Model</strong> gives universal clarity, and exactly when real-world teams rely on <strong>both</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-2xl bg-slate-950/80 border border-rose-500/30 p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-rose-300">
              Definition 1 · Empirical Benchmarking (Experimental Timing)
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Compiling code and measuring <strong>actual physical execution time</strong> (ms/µs/cycles) on real silicon using timers (<code>clock()</code>, <code>clock_gettime()</code>, <code>perf</code>) on finite sample inputs.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-emerald-300">
              Definition 2 · Asymptotic Growth Model (RAM Machine Model)
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Evaluating algorithms on an idealized <strong>Random Access Machine (RAM)</strong> where every basic instruction costs <strong>1 unit step</strong> sequentially, measuring how total step count <code>T(n)</code> grows as <code>n → ∞</code>.
            </p>
          </div>
        </div>
      </header>

      {/* SECTION 2: TEACHER'S DESK & CLASSROOM LAB */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/30 p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-2xl">
            👨‍🏫
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
              Teacher&apos;s Desk: Why Stopwatches Lie Without Math
            </h2>
            <p className="text-xs font-mono text-slate-400">
              Sukanta Hui &amp; Barrackpore Lab Discussion
            </p>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-2.5">
          <h3 className="text-base font-bold text-emerald-300">
            💡 Car Top Speed vs Highway Traffic (Analogy)
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Measuring algorithm quality by running a timer once on <code>N = 50</code> on a fast gaming PC is like judging a bicycle vs a bullet train across a 10-meter living room — the bicycle starts moving slightly quicker, so a naive stopwatch crowns the bicycle the winner! The Asymptotic Growth Model zooms out to 1,000 kilometers (N = 100,000+), where growth rate (O(N log N) vs O(N²)) dwarfs every local constant.
          </p>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
          <h3 className="text-base font-bold text-sky-300">💬 Barrackpore Lab Classroom Dialogue</h3>
          <div className="space-y-3 border-l-2 border-cyan-500/40 pl-4 text-xs sm:text-sm">
            <p className="text-slate-200 leading-relaxed">
              <strong className="text-emerald-300">Swadeep:</strong>{" "}
              <em>&ldquo;Sir! I timed an O(N²) loop with N = 100,000 under gcc -O3 and it printed 0.000 ms! Does -O3 make O(N²) run in O(1)?&rdquo;</em>
            </p>
            <p className="text-slate-200 leading-relaxed">
              <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
              <em>&ldquo;Great catch, Swadeep! You just fell into Dead-Code Elimination! Because you didn&apos;t print or assign your loop result to a volatile variable, GCC proved nobody read it and deleted your entire O(N²) loop at compile time! Never trust a benchmark timer blindly!&rdquo;</em>
            </p>
            <p className="text-slate-200 leading-relaxed">
              <strong className="text-emerald-300">Tuhina:</strong>{" "}
              <em>&ldquo;And when we use the RAM Machine Model, we count the exact loop operations mathematically BEFORE compiling — so compiler tricks or old CPUs can&apos;t hide an O(N²) bottleneck!&rdquo;</em>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE SIMULATOR — EMPIRICAL ILLUSION VS RAM STEP COUNTER */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <Gauge size={22} /> Interactive Dual Simulator: Empirical Timing vs RAM Steps (Crossover n0 = 200)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Compare <strong>Algorithm A</strong> (<code>T(n) = 200·n</code> → <code>O(n)</code>) against{" "}
              <strong>Algorithm B</strong> (<code>T(n) = n²</code> → <code>O(n²)</code>). Toggle CPU speed, cache state, and N!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase">1. Select Input Size N</div>
            <div className="flex flex-wrap gap-2">
              {[50, 200, 500, 5000, 50000].map((v) => (
                <button
                  key={v}
                  onClick={() => setNVal(v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    nVal === v
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  N={v.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase">2. Hardware &amp; Compiler Flag</div>
            <div className="flex flex-col gap-1.5">
              {HARDWARE_PROFILES.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setHwId(h.id)}
                  className={`text-left px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                    hwId === h.id
                      ? "bg-sky-500/20 border-sky-400 text-sky-200"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase">3. Cache &amp; OS Noise State</div>
            <div className="flex flex-col gap-1.5">
              {CACHE_MODES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCacheId(c.id)}
                  className={`text-left px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                    cacheId === c.id
                      ? "bg-amber-500/20 border-amber-400 text-amber-200"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-950 border border-emerald-500/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-300">Algorithm A · O(N) [200 · N]</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                Linear Growth
              </span>
            </div>
            <div className="text-xs font-mono text-slate-400">
              RAM Model Step Count (Invariant across ALL CPUs):
            </div>
            <div className="text-2xl font-mono font-extrabold text-white">
              {stepsA.toLocaleString()} steps
            </div>
            <div className="text-xs font-mono text-sky-300">
              Simulated Stopwatch Time ({hw.label} / {cache.id}): <strong>{fmtTimeNs(timeNsA)}</strong>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-rose-500/40 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-300">Algorithm B · O(N²) [N²]</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/15 text-rose-300">
                Quadratic Growth
              </span>
            </div>
            <div className="text-xs font-mono text-slate-400">
              RAM Model Step Count (Invariant across ALL CPUs):
            </div>
            <div className="text-2xl font-mono font-extrabold text-white">
              {stepsB.toLocaleString()} steps
            </div>
            <div className="text-xs font-mono text-amber-300">
              Simulated Stopwatch Time ({hw.label} / {cache.id}): <strong>{fmtTimeNs(timeNsB)}</strong>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-cyan-950/30 border border-cyan-500/30 px-4 py-3 text-xs sm:text-sm text-cyan-200 font-mono">
          {nVal < 200
            ? `Small-N Illusion Active (N=${nVal} < 200): Quadratic Algorithm B looks ${(stepsA / stepsB).toFixed(1)}x faster empirically because constant 200 dominates small N!`
            : nVal === 200
            ? "Exact Crossover Point (n0 = 200): 200 * 200 = 40,000 steps == 200^2! Past N = 200, Linear A wins forever!"
            : `Asymptotic Victory (N=${nVal.toLocaleString()} > 200): Linear Algorithm A is ${(stepsB / stepsA).toFixed(1)}x faster regardless of CPU speed, cache, or compiler flags!`}
        </div>
      </section>

      {/* SECTION 4: THE 5 EMPIRICAL BENCHMARKING PITFALLS */}
      <section className="max-w-6xl mx-auto space-y-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="text-rose-400" size={24} />
          <h2 className="text-2xl font-bold text-rose-300">
            5 Critical Empirical Benchmarking Pitfalls (With Concrete Examples)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PITFALLS.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl bg-slate-900/90 border border-rose-500/30 p-5 space-y-2.5"
            >
              <div className="text-xs font-mono font-bold uppercase text-rose-400">{p.num}</div>
              <h3 className="text-lg font-bold text-white">{p.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-amber-200 leading-relaxed">
                <strong>Example:</strong> {p.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: ASYMPTOTIC GROWTH MODEL (RAM MACHINE MODEL) */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Cpu className="text-emerald-400" size={24} />
          <h2 className="text-2xl font-bold text-emerald-300">
            Asymptotic Growth Model (RAM Machine Model) — Rules &amp; Worked Proof Example
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
            <h3 className="font-bold text-sky-300">4 Core Assumptions of the RAM Model</h3>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside">
              <li>
                <strong>Sequential Single CPU:</strong> Instructions execute one after another (no hidden GPU/multi-core parallelism).
              </li>
              <li>
                <strong>Unit Arithmetic &amp; Logic Cost (1 step):</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>&lt;</code>, assignment on fixed-width words take 1 unit step.
              </li>
              <li>
                <strong>Uniform Memory Access (1 step):</strong> Reading <code>arr[i]</code> or <code>node-&gt;next</code> takes 1 step (cache hierarchy idealized away).
              </li>
              <li>
                <strong>Asymptotic Focus (<code>n → ∞</code>):</strong> Drop constants and lower terms from <code>T(n)</code> to isolate growth class (Big-O, Ω, Θ).
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
            <h3 className="font-bold text-emerald-300">Worked Example: Counting Exact RAM Steps</h3>
            <pre className="text-xs font-mono text-cyan-200 bg-slate-900 p-3.5 rounded-lg border border-slate-800 overflow-x-auto leading-relaxed">
{`long sumPairs(int arr[], int n) {
  long sum = 0;                 // 1 step
  for (int i = 0; i < n; i++)   // 1 + (n+1) + n checks/incs
    for (int j = i+1; j < n; j++) // n(n-1)/2 iterations
      sum += arr[i] + arr[j];   // 3 ops * n(n-1)/2
  return sum;                   // 1 step
}`}
            </pre>
            <p className="text-xs font-mono text-emerald-200">
              Exact T(n) = 1.5·n² + 0.5·n + 4  ⇒  Dominant Asymptotic Growth ={" "}
              <strong>Θ(n²)</strong> on EVERY CPU!
            </p>
          </div>
        </div>

        {/* Formal Asymptotic Simplification Terminologies */}
        <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-emerald-300">
            Asymptotic Reduction Terminologies Applied Above (as n → ∞)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
              <div className="font-mono font-bold text-emerald-300">
                Dominant (Fastest-Growing) Term: n²
              </div>
              <p className="text-slate-300 leading-relaxed">
                Among 1.5n², 0.5n, and 4, <strong>n²</strong> grows fastest as n → ∞ (since lim (0.5n + 4) / n² = 0). This leading growth term dictates scalability.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
              <div className="font-mono font-bold text-sky-300">
                Lower-Order Terms: 0.5·n and 4
              </div>
              <p className="text-slate-300 leading-relaxed">
                Additive terms growing strictly slower than n². At n = 10,000, 1.5n² = 150,000,000 while 0.5n + 4 = 5,004 (just 0.003% of total work) — so they are dropped.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
              <div className="font-mono font-bold text-amber-300">
                Constant Factor (Coefficient): 1.5
              </div>
              <p className="text-slate-300 leading-relaxed">
                The fixed multiplier in front of n². Because hardware clock speeds and compilers vary constants anyway, we ignore 1.5 to write pure <strong>Θ(n²)</strong> (while keeping separate variables like O(V + E)).
              </p>
            </div>
          </div>
        </div>

        {/* Visual Growth Rate Chart */}
        <ComplexityGrowthGraph />
      </section>

      {/* SECTION 6: PRACTICAL USES OF BOTH APPROACHES */}
      <section className="max-w-6xl mx-auto space-y-5">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-cyan-400" size={24} />
          <h2 className="text-2xl font-bold text-cyan-300">
            Practical Engineering Uses: Where Asymptotic Analysis &amp; Empirical Benchmarking Shine
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 space-y-3">
            <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
              <Compass size={18} /> Uses of Asymptotic Growth Model (Before Coding)
            </h3>
            <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
              <li>
                <strong>Scalability Forecasting &amp; TLE Filtering:</strong> Reject <code>O(N²)</code> immediately when constraints allow <code>N = 10⁵</code> without wasting hours coding it.
              </li>
              <li>
                <strong>Hardware-Independent Comparison:</strong> Compare algorithms fairly across mobile ARM chips, Linux servers, and embedded C boards.
              </li>
              <li>
                <strong>Worst-Case Security SLAs:</strong> Guarantee servers will not hang under adversarial sorted or hash-flood inputs.
              </li>
              <li>
                <strong>Proving Theoretical Lower Bounds:</strong> Establish hard impossibility boundaries (e.g. comparison sorting cannot beat <code>Ω(N log N)</code>).
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-900/90 border border-sky-500/30 p-6 space-y-3">
            <h3 className="text-lg font-bold text-sky-300 flex items-center gap-2">
              <Wrench size={18} /> Uses of Empirical Benchmarking (During Optimization)
            </h3>
            <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
              <li>
                <strong>Breaking Ties Inside the Same Big-O Tier:</strong> Compare <code>i-k-j</code> vs <code>i-j-k</code> matrix loops (both <code>O(N³)</code>, 8x cache gap) or Hash Table vs Balanced BST constants.
              </li>
              <li>
                <strong>Tuning Hybrid Cutoffs:</strong> Empirically locate crossover thresholds (why <code>std::sort</code> switches from QuickSort to Insertion Sort below <code>N ≤ 16</code>).
              </li>
              <li>
                <strong>Measuring Hardware Factors RAM Ignores:</strong> Catch CPU L1/L2 cache misses (<code>Cachegrind</code>), SIMD vectorization, branch mispredictions, and disk/network I/O.
              </li>
              <li>
                <strong>CI/CD Performance Regression Testing:</strong> Alert immediately if a pull request silently doubles production latency via the Doubling Ratio Test <code>T(2N)/T(N)</code>.
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-sky-950/40 border border-cyan-500/30 p-5 text-center text-sm text-cyan-200 font-medium">
          <strong className="text-white">Golden Engineering Workflow:</strong> Use the{" "}
          <span className="text-emerald-300 font-bold">Asymptotic Growth Model</span> first to pick the winning algorithm family (<code>O(N log N)</code> over <code>O(N²)</code>), then apply{" "}
          <span className="text-sky-300 font-bold">controlled Empirical Benchmarking</span> (warm caches, <code>-O2/-O3</code>, <code>volatile</code> sinks, multi-scale <code>N</code>) to tune hardware speed!
        </div>
      </section>

      {/* SECTION 7: CODE DEMO */}
      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
          <span>🛠️</span> Runnable C Experiment: Empirical clock() vs Invariant RAM Step Counting
        </h2>
        <EditableCCodeBlock
          code={demoCode}
          initialCode={demoCode}
          title="AsymptoticAnalysisDemo.c"
        />
      </section>

      {/* SECTION 8: FAQS (30 QUESTIONS) */}
      <section className="max-w-6xl mx-auto">
        <FAQTemplate
          title="Topic 0 Mastery Check: 30 Empirical Benchmarking & RAM Model Questions"
          subtitle="Test your grasp of benchmarking pitfalls (-O3 dead code, cache warmth, crossover n0), RAM assumptions, and real-world uses"
          questions={questions}
        />
      </section>

      {/* SECTION 9: PRINTABLE NOTE */}
      <section className="max-w-6xl mx-auto">
        <PlainTextPrint
          content={noteText}
          title="DSA Topic Note: Empirical Benchmarking Pitfalls vs Asymptotic Growth Model (RAM)"
        />
      </section>

      {/* SECTION 10: MENTOR CARD */}
      <section className="max-w-6xl mx-auto">
        <Teacher />
      </section>
    </div>
  );
}
