import React, { useState } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
  ComplexityGrowthGraph,
  SmartCodeComplexityAnalyzer,
} from "./stepCalcShared";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/FrequencyTableDemo.c?raw";

const ALGORITHMS = [
  {
    id: "sum",
    title: "1. Array Sum (Simple Loop)",
    complexity: "Θ(n)",
    poly: (n) => `1 + 1 + (${n + 1}) + ${n} + ${n} + 1 = ${3 * n + 4}`,
    formulaText: "T(n) = 3n + 4  ⇒  Drop 4, drop 3  ⇒  Θ(n)",
    lines: [
      { code: "int sum = 0;", cost: "1", freqLabel: "1", evalFreq: () => 1, why: "Runs once before the loop." },
      { code: "int i = 0;", cost: "1", freqLabel: "1", evalFreq: () => 1, why: "Loop initializer runs once." },
      { code: "while (i < n)", cost: "1", freqLabel: "n + 1", evalFreq: (n) => n + 1, why: "Checks n True times + 1 final False exit check!" },
      { code: "  sum += arr[i];", cost: "1", freqLabel: "n", evalFreq: (n) => n, why: "Body runs ONLY on the n True iterations." },
      { code: "  i++;", cost: "1", freqLabel: "n", evalFreq: (n) => n, why: "Increment runs n times." },
      { code: "return sum;", cost: "1", freqLabel: "1", evalFreq: () => 1, why: "Final return runs once." },
    ],
  },
  {
    id: "matrix",
    title: "2. N × N Matrix Sum (Nested Square)",
    complexity: "Θ(n²)",
    poly: (n) => `1 + (${n + 1}) + ${n * (n + 1)} + ${n * n} + 1 = ${2 * n * n + 2 * n + 3}`,
    formulaText: "T(n) = 2n² + 2n + 3  ⇒  Drop 2n + 3, drop 2  ⇒  Θ(n²)",
    lines: [
      { code: "long sum = 0;", cost: "1", freqLabel: "1", evalFreq: () => 1, why: "Executed once." },
      { code: "for (i = 0; i < n; i++)", cost: "1", freqLabel: "n + 1", evalFreq: (n) => n + 1, why: "Outer header checks n + 1 times." },
      { code: "  for (j = 0; j < n; j++)", cost: "1", freqLabel: "n · (n + 1)", evalFreq: (n) => n * (n + 1), why: "Each of n outer iterations runs (n + 1) inner checks!" },
      { code: "    sum += mat[i][j];", cost: "1", freqLabel: "n²", evalFreq: (n) => n * n, why: "Inner body runs n × n times." },
      { code: "return sum;", cost: "1", freqLabel: "1", evalFreq: () => 1, why: "Runs once." },
    ],
  },
  {
    id: "linearsearch",
    title: "3. Linear Search (Best vs Worst)",
    complexity: "Best Θ(1) · Worst Θ(n)",
    poly: (n) => `Worst: 1 + (${n}) + ${n} + 1 = ${2 * n + 2} (Best = 3)`,
    formulaText: "Worst T(n) = 2n + 2 ⇒ O(n) | Best T(n) = 3 ⇒ Ω(1)",
    lines: [
      { code: "for (i = 0; i < n; i++)", cost: "1", freqLabel: "n (Worst) / 1 (Best)", evalFreq: (n) => n, why: "Stops immediately on match; runs n times if missing." },
      { code: "  if (arr[i] == key)", cost: "1", freqLabel: "n (Worst) / 1 (Best)", evalFreq: (n) => n, why: "Compares element i against key." },
      { code: "    return i;", cost: "1", freqLabel: "0 (Worst) / 1 (Best)", evalFreq: () => 0, why: "Fires at most once upon finding key." },
      { code: "return -1;", cost: "1", freqLabel: "1 (Worst) / 0 (Best)", evalFreq: () => 1, why: "Runs once only when key is absent." },
    ],
  },
];

export default function Topic0() {
  const [algId, setAlgId] = useState("sum");
  const [nVal, setNVal] = useState(5);
  const [nDom, setNDom] = useState(1000);
  const [activeLine, setActiveLine] = useState(2);

  const domMain = 3 * nDom * nDom;
  const domMid = 50 * nDom;
  const domConst = 1000;
  const domTotal = domMain + domMid + domConst;

  const alg = ALGORITHMS.find((a) => a.id === algId) || ALGORITHMS[0];
  const line = alg.lines[activeLine] || alg.lines[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={0} />

      <StepCalcHeader
        topicIndex={0}
        title={
          <>
            The 5-Step Method to Calculate{" "}
            <span className="text-cyan-400">Time Complexity</span> Line-by-Line
          </>
        }
        subtitle="Learn the exact university & interview recipe to turn ANY C algorithm into an algebraic step formula T(n) using a Frequency Count Table — including why loop headers always run (n + 1) times!"
        badges={["5-Step Method", "Frequency Table", "n + 1 Header Rule", "Drop Constants"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Grocery Receipt vs Guessing Total Bill"
        metaphorBody="When someone asks how fast code runs, beginners look at the screen and guess. Instead, behave like an accountant writing a grocery receipt: Column 1 = Line of Code, Column 2 = Unit Price (cost = 1 step), Column 3 = Quantity (how many times that line runs), Column 4 = Subtotal. Add every subtotal to get T(n), then drop small change!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, why does for (i = 0; i < n; i++) say n + 1 in the Frequency Table instead of n?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Try n = 3 on paper! i = 0 checks 0 < 3 (True, #1), i = 1 checks 1 < 3 (True, #2), i = 2 checks 2 < 3 (True, #3)... then i becomes 3, and it MUST check 3 < 3 (False, #4) to know when to stop! So the condition runs n + 1 times while the body runs n times!",
          },
        ]}
      />

      {/* 5-Step Checklist */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
          The Universal 5-Step Pen-and-Paper Recipe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {[
            ["Step 1 · Input Variable", "Name input sizes cleanly (n, or n, m, or V, E)."],
            ["Step 2 · Unit Cost", "Each primitive statement costs 1 (helper calls keep their own cost!)."],
            ["Step 3 · Frequency", "Count how many times EACH line runs (n + 1 for loop check, n for body)."],
            ["Step 4 · Sum T(n)", "Multiply Cost × Frequency per row and add them into T(n)."],
            ["Step 5 · Asymptotics", "Drop lower-order terms and leading constant multiplier → Θ(...)."],
          ].map(([head, body]) => (
            <div key={head} className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
              <div className="font-mono font-bold text-emerald-300">{head}</div>
              <p className="text-slate-300 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMAL TERMINOLOGIES FOR STEP 5: DOMINANT TERM, LOWER-ORDER TERMS & CONSTANT FACTORS */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="space-y-1">
          <div className="text-xs font-mono font-bold uppercase text-emerald-400">
            Step 5 Deep Dive · Essential Asymptotic Terminologies
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Why We Keep Only the Fastest-Growing Term (as n → ∞) &amp; Drop Lower-Order Terms and Constant Factors
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Once Step 4 produces a concrete step count expression such as{" "}
            <code className="font-mono text-cyan-300">T(n) = 3n² + 50n + 1000</code>, Step 5 reduces it using three exact computer science concepts:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-950 border border-emerald-500/40 p-5 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-emerald-300">
              1. Dominant (Fastest-Growing / Leading) Term
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The single additive term whose growth rate outpaces every other term as <code>n → ∞</code> (mathematically{" "}
              <code>lim(n→∞) [other(n) / dominant(n)] = 0</code>).
            </p>
            <div className="text-xs font-mono text-emerald-200 bg-slate-900 p-2.5 rounded border border-slate-800">
              In 3n² + 50n + 1000: <strong>n²</strong> is the Dominant Term.
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-sky-500/40 p-5 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-sky-300">
              2. Lower-Order (Non-Dominant) Terms
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              All smaller additive terms that grow strictly slower than the dominant term. For sufficiently large <code>n</code>, their combined share approaches <strong>0%</strong> of total runtime, so they are ignored.
            </p>
            <div className="text-xs font-mono text-sky-200 bg-slate-900 p-2.5 rounded border border-slate-800">
              In 3n² + 50n + 1000: <strong>50n</strong> and <strong>1000</strong> are Lower-Order Terms.
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-amber-500/40 p-5 space-y-2">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              3. Constant Factors (Coefficients)
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Fixed numeric multipliers attached to the dominant term (<code>3</code> in <code>3n²</code>) and fixed startup constants (<code>1000</code>). Because CPU clock speeds and compiler flags change constants arbitrarily, Big-O/Θ drops them to isolate pure scaling shape.
            </p>
            <div className="text-xs font-mono text-amber-200 bg-slate-900 p-2.5 rounded border border-slate-800">
              Drop <strong>3</strong> and <strong>50n + 1000</strong> ⇒ <strong>Θ(n²)</strong>!
            </div>
          </div>
        </div>

        {/* Live Percentage Share Proof as n -> infinity */}
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-cyan-300">
                Proof by Numbers: Watch T(n) = 3n² + 50n + 1000 as n Approaches ∞
              </h3>
              <p className="text-xs text-slate-400">
                Click larger values of n to watch lower-order terms vanish into insignificance!
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {[10, 100, 1000, 10000, 1000000].map((v) => (
                <button
                  key={v}
                  onClick={() => setNDom(v)}
                  className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                    nDom === v
                      ? "bg-emerald-500 text-slate-950 border-emerald-400"
                      : "bg-slate-900 text-slate-300 border-slate-700"
                  }`}
                >
                  n={v.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-900 border border-emerald-500/30">
              <div className="text-emerald-300">Dominant Term (3n²)</div>
              <div className="text-lg font-extrabold text-white mt-0.5">
                {((domMain / domTotal) * 100).toFixed(4)}%
              </div>
              <div className="text-slate-400">{domMain.toLocaleString()} ops</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-sky-500/30">
              <div className="text-sky-300">Lower-Order Term (50n)</div>
              <div className="text-lg font-extrabold text-white mt-0.5">
                {((domMid / domTotal) * 100).toFixed(4)}%
              </div>
              <div className="text-slate-400">{domMid.toLocaleString()} ops</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-amber-500/30">
              <div className="text-amber-300">Constant Term (1000)</div>
              <div className="text-lg font-extrabold text-white mt-0.5">
                {((domConst / domTotal) * 100).toFixed(4)}%
              </div>
              <div className="text-slate-400">{domConst.toLocaleString()} ops</div>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-300">
            <strong className="text-cyan-300">Standard Growth Order Ladder (Slowest → Fastest Dominant Term):</strong>{" "}
            1 ≺ log(log n) ≺ log n ≺ √n ≺ n ≺ n log n ≺ n² ≺ n³ ≺ 2ⁿ ≺ n! ≺ nⁿ.{" "}
            <span className="text-rose-300">(Exception: Never drop independent variables like m in Θ(n + m) or E in Θ(V + E)!)</span>
          </div>
        </div>

        {/* Visual Growth Rate Graph Demonstrating Dominance */}
        <ComplexityGrowthGraph />
      </section>

      {/* Interactive Line-by-Line Frequency Table Stepper */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
              Interactive Frequency-Count Line Table Calculator
            </h2>
            <p className="text-xs text-slate-400">
              Click any code line below to inspect WHY its frequency is 1, n, n + 1, or n², and adjust n!
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400">n =</span>
            {[3, 5, 10, 50].map((v) => (
              <button
                key={v}
                onClick={() => setNVal(v)}
                className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
                  nVal === v ? "bg-cyan-500 text-slate-950" : "bg-slate-900 text-slate-300"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALGORITHMS.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                setAlgId(a.id);
                setActiveLine(0);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                algId === a.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {a.title}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 px-3">Line Statement</th>
                <th className="py-2 px-3">Cost</th>
                <th className="py-2 px-3">Symbolic Freq</th>
                <th className="py-2 px-3 text-cyan-300">Count at n={nVal}</th>
              </tr>
            </thead>
            <tbody>
              {alg.lines.map((l, idx) => {
                const selected = idx === activeLine;
                return (
                  <tr
                    key={idx}
                    onClick={() => setActiveLine(idx)}
                    className={`border-b border-slate-900 cursor-pointer transition ${
                      selected ? "bg-cyan-950/50" : "hover:bg-slate-950/60"
                    }`}
                  >
                    <td className="py-2 px-3 text-slate-100 whitespace-pre">{l.code}</td>
                    <td className="py-2 px-3 text-slate-400">{l.cost}</td>
                    <td className="py-2 px-3 text-emerald-300 font-bold">{l.freqLabel}</td>
                    <td className="py-2 px-3 text-cyan-300 font-bold">{l.evalFreq(nVal)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-sky-500/30 space-y-1">
            <div className="text-sky-300 font-bold">Selected Line Explanation:</div>
            <div className="text-slate-200 font-sans text-sm">{line.why}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1">
            <div className="text-emerald-300 font-bold">Total Step Polynomial → Asymptotic Result:</div>
            <div className="text-slate-200">At n={nVal}: {alg.poly(nVal)}</div>
            <div className="text-amber-300 font-bold pt-1">{alg.formulaText}</div>
          </div>
        </div>
      </section>

      <SmartCodeComplexityAnalyzer />

      <StepCalcFooter
        currentTopicIndex={0}
        demoCode={demoCode}
        codeTitle="FrequencyTableDemo.c"
        questions={questions}
        faqTitle="Topic 0 Practice Quiz: Frequency Count Tables (30 Questions)"
        faqSubtitle="Mastering line-by-line counting, n+1 loop headers, do-while vs while, and helper costs"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 0: The 5-Step Method"
      />
    </div>
  );
}
