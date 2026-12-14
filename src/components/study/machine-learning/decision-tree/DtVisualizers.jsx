import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Interactive Decision Tree Anatomy & Rule Tracer ----------
function TreeAnatomyExplorer() {
  const [selectedPart, setSelectedPart] = useState("root");
  const [att, setAtt] = useState(82);
  const [mock, setMock] = useState(64);
  const [labs, setLabs] = useState(7);

  // Live trace evaluation:
  // Root: att >= 75?
  //   True -> Internal1: mock >= 50?
  //     True -> Leaf PASS (High Cohesion 18 PASS / 1 FAIL)
  //     False -> Internal2: labs >= 6? -> True PASS (4P/1F) / False FAIL (0P/6F)
  //   False -> Leaf FAIL (0 PASS / 11 FAIL)
  const rootPass = att >= 75;
  const mockPass = mock >= 50;
  const labsPass = labs >= 6;

  let activeLeaf = "leaf_fail_att";
  let activeRule = "IF Attendance < 75% THEN Prediction = FAIL (Shortage)";
  if (rootPass && mockPass) {
    activeLeaf = "leaf_pass_direct";
    activeRule = "IF Attendance >= 75% AND MockScore >= 50% THEN Prediction = PASS (Direct)";
  } else if (rootPass && !mockPass && labsPass) {
    activeLeaf = "leaf_pass_labs";
    activeRule = "IF Attendance >= 75% AND MockScore < 50% AND Labs >= 6 THEN Prediction = PASS (Lab Recovery)";
  } else if (rootPass && !mockPass && !labsPass) {
    activeLeaf = "leaf_fail_labs";
    activeRule = "IF Attendance >= 75% AND MockScore < 50% AND Labs < 6 THEN Prediction = FAIL";
  }

  const partsInfo = {
    root: {
      title: "Root Node (Depth 0)",
      desc: "Topmost starting node holding ALL 40 training records (`100%` data). Chosen greedily because `Attendance >= 75%` delivers the highest initial purity gain!"
    },
    internal1: {
      title: "Internal Decision Node (Depth 1)",
      desc: "Tests `MockScore >= 50%` exclusively on the 29 students who passed the Root branch (`Attendance >= 75%`)."
    },
    internal2: {
      title: "Internal Node (Depth 2)",
      desc: "Edge-case tie-breaker (`Labs >= 6`) rescuing regular attendees whose MockScore slipped below `50%`."
    },
    branch: {
      title: "Decision Branch / Edge",
      desc: "Directional connector carrying a mutually exclusive Boolean condition (`True / Yes` left vs `False / No` right) downward toward a subset."
    },
    leaf: {
      title: "Terminal Leaf Node",
      desc: "Final endpoint containing zero further splits. Every record reaching a Leaf receives its majority class label (`PASS` or `FAIL`) plus confidence probability."
    }
  };

  const info = partsInfo[selectedPart];

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-300 font-semibold">Attendance (%)</span>
            <span className="font-mono text-cyan-300 font-bold">{att}%</span>
          </div>
          <input type="range" min={45} max={98} value={att} onChange={(e) => setAtt(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-300 font-semibold">Mock Score (%)</span>
            <span className="font-mono text-cyan-300 font-bold">{mock}%</span>
          </div>
          <input type="range" min={25} max={95} value={mock} onChange={(e) => setMock(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-300 font-semibold">Labs Completed</span>
            <span className="font-mono text-cyan-300 font-bold">{labs}/10</span>
          </div>
          <input type="range" min={1} max={10} value={labs} onChange={(e) => setLabs(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
        </div>
      </div>

      {/* Part Selector Buttons */}
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: "root", label: "Root Node" },
          { id: "internal1", label: "Internal Node 1" },
          { id: "internal2", label: "Internal Node 2" },
          { id: "branch", label: "Branches (Edges)" },
          { id: "leaf", label: "Leaf Nodes" }
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedPart(p.id)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-semibold cursor-pointer transition",
              selectedPart === p.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
            )}
          >
            Inspect: {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Tree SVG */}
        <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 p-3">
          <svg viewBox="0 0 640 330" className="w-full h-auto select-none">
            {/* Branch Lines */}
            {/* Root -> Fail Att (Right) */}
            <line x1={320} y1={52} x2={515} y2={130} stroke={!rootPass ? "#f43f5e" : "#334155"} strokeWidth={!rootPass ? 3.5 : 2} strokeDasharray={!rootPass ? "" : "4 4"} onClick={() => setSelectedPart("branch")} className="cursor-pointer" />
            <text x={440} y={82} fill={!rootPass ? "#fda4af" : "#94a3b8"} fontSize={11} fontWeight="bold">False (&lt;75%)</text>

            {/* Root -> Internal1 (Left) */}
            <line x1={320} y1={52} x2={185} y2={130} stroke={rootPass ? "#22d3ee" : "#334155"} strokeWidth={rootPass ? 3.5 : 2} onClick={() => setSelectedPart("branch")} className="cursor-pointer" />
            <text x={198} y={82} fill={rootPass ? "#67e8f9" : "#94a3b8"} fontSize={11} fontWeight="bold">True (≥75%)</text>

            {/* Internal1 -> Pass Direct (Left) */}
            <line x1={185} y1={165} x2={95} y2={250} stroke={rootPass && mockPass ? "#10b981" : "#334155"} strokeWidth={rootPass && mockPass ? 3.5 : 2} />
            <text x={96} y={208} fill={rootPass && mockPass ? "#6ee7b7" : "#94a3b8"} fontSize={11} fontWeight="bold">True</text>

            {/* Internal1 -> Internal2 (Right) */}
            <line x1={185} y1={165} x2={315} y2={215} stroke={rootPass && !mockPass ? "#22d3ee" : "#334155"} strokeWidth={rootPass && !mockPass ? 3.5 : 2} />
            <text x={256} y={185} fill={rootPass && !mockPass ? "#67e8f9" : "#94a3b8"} fontSize={11} fontWeight="bold">False</text>

            {/* Internal2 -> Pass Labs / Fail Labs */}
            <line x1={315} y1={248} x2={235} y2={292} stroke={activeLeaf === "leaf_pass_labs" ? "#10b981" : "#334155"} strokeWidth={activeLeaf === "leaf_pass_labs" ? 3.5 : 2} />
            <text x={242} y={272} fill="#94a3b8" fontSize={10}>True</text>

            <line x1={315} y1={248} x2={415} y2={292} stroke={activeLeaf === "leaf_fail_labs" ? "#f43f5e" : "#334155"} strokeWidth={activeLeaf === "leaf_fail_labs" ? 3.5 : 2} />
            <text x={378} y={272} fill="#94a3b8" fontSize={10}>False</text>

            {/* Nodes */}
            {/* Root */}
            <g onClick={() => setSelectedPart("root")} className="cursor-pointer">
              <rect x={220} y={14} width={200} height={42} rx={12} fill="#1e1b4b" stroke={selectedPart === "root" ? "#38bdf8" : "#818cf8"} strokeWidth={selectedPart === "root" ? 3 : 1.5} />
              <text x={320} y={32} textAnchor="middle" fill="#e0e7ff" fontSize={12} fontWeight="bold">ROOT: Attendance ≥ 75%?</text>
              <text x={320} y={47} textAnchor="middle" fill="#a5b4fc" fontSize={10}>n = 40 students (Depth 0)</text>
            </g>

            {/* Internal 1 */}
            <g onClick={() => setSelectedPart("internal1")} className="cursor-pointer">
              <rect x={95} y={128} width={180} height={40} rx={10} fill="#0f172a" stroke={selectedPart === "internal1" ? "#38bdf8" : rootPass ? "#22d3ee" : "#475569"} strokeWidth={2} />
              <text x={185} y={145} textAnchor="middle" fill="#f8fafc" fontSize={11.5} fontWeight="bold">MockScore ≥ 50%?</text>
              <text x={185} y={160} textAnchor="middle" fill="#94a3b8" fontSize={10}>Internal Node • n = 29 (Depth 1)</text>
            </g>

            {/* Leaf FAIL Att */}
            <g onClick={() => setSelectedPart("leaf")} className="cursor-pointer">
              <rect x={445} y={128} width={150} height={44} rx={12} fill={activeLeaf === "leaf_fail_att" ? "#4c0519" : "#1e293b"} stroke={activeLeaf === "leaf_fail_att" ? "#fb7185" : "#475569"} strokeWidth={2} />
              <text x={520} y={147} textAnchor="middle" fill="#fda4af" fontSize={12} fontWeight="bold">LEAF: FAIL</text>
              <text x={520} y={163} textAnchor="middle" fill="#cbd5e1" fontSize={10}>[0 PASS, 11 FAIL] • D1</text>
            </g>

            {/* Leaf PASS Direct */}
            <g onClick={() => setSelectedPart("leaf")} className="cursor-pointer">
              <rect x={18} y={248} width={155} height={46} rx={12} fill={activeLeaf === "leaf_pass_direct" ? "#064e3b" : "#1e293b"} stroke={activeLeaf === "leaf_pass_direct" ? "#34d399" : "#475569"} strokeWidth={2} />
              <text x={95} y={268} textAnchor="middle" fill="#6ee7b7" fontSize={12} fontWeight="bold">LEAF: PASS</text>
              <text x={95} y={284} textAnchor="middle" fill="#cbd5e1" fontSize={10}>[18 PASS, 1 FAIL] • D2</text>
            </g>

            {/* Internal 2 */}
            <g onClick={() => setSelectedPart("internal2")} className="cursor-pointer">
              <rect x={235} y={210} width={160} height={38} rx={10} fill="#0f172a" stroke={selectedPart === "internal2" ? "#38bdf8" : rootPass && !mockPass ? "#22d3ee" : "#475569"} strokeWidth={2} />
              <text x={315} y={226} textAnchor="middle" fill="#f8fafc" fontSize={11} fontWeight="bold">LabsDone ≥ 6?</text>
              <text x={315} y={240} textAnchor="middle" fill="#94a3b8" fontSize={9.5}>Internal • n = 10 (Depth 2)</text>
            </g>

            {/* Leaf PASS Labs */}
            <g onClick={() => setSelectedPart("leaf")} className="cursor-pointer">
              <rect x={175} y={288} width={125} height={38} rx={10} fill={activeLeaf === "leaf_pass_labs" ? "#064e3b" : "#1e293b"} stroke={activeLeaf === "leaf_pass_labs" ? "#34d399" : "#475569"} strokeWidth={2} />
              <text x={237} y={304} textAnchor="middle" fill="#6ee7b7" fontSize={11} fontWeight="bold">LEAF: PASS</text>
              <text x={237} y={319} textAnchor="middle" fill="#cbd5e1" fontSize={9}>[4 P, 0 F] • Depth 3</text>
            </g>

            {/* Leaf FAIL Labs */}
            <g onClick={() => setSelectedPart("leaf")} className="cursor-pointer">
              <rect x={355} y={288} width={125} height={38} rx={10} fill={activeLeaf === "leaf_fail_labs" ? "#4c0519" : "#1e293b"} stroke={activeLeaf === "leaf_fail_labs" ? "#fb7185" : "#475569"} strokeWidth={2} />
              <text x={417} y={304} textAnchor="middle" fill="#fda4af" fontSize={11} fontWeight="bold">LEAF: FAIL</text>
              <text x={417} y={319} textAnchor="middle" fill="#cbd5e1" fontSize={9}>[0 P, 6 F] • Depth 3</text>
            </g>
          </svg>
        </div>

        {/* Live Inspector & Active Rule */}
        <div className="lg:col-span-4 space-y-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-700/40 space-y-1.5">
            <div className="font-bold text-indigo-300 uppercase tracking-wider text-[11px]">{info.title}</div>
            <p className="text-slate-300 leading-relaxed">{info.desc}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-700/40 space-y-1.5">
            <div className="font-bold text-emerald-300 uppercase tracking-wider text-[11px]">Active Rule Fired</div>
            <p className="font-mono text-slate-200 leading-relaxed">{activeRule}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Splitting Data & Impurity Reduction Simulator ----------
const SPLIT_STUDENTS = [
  { name: "Rohan", att: 52, score: 38, pass: 0 },
  { name: "Tuhina", att: 60, score: 42, pass: 0 },
  { name: "Ananya", att: 68, score: 46, pass: 0 },
  { name: "Swadeep", att: 71, score: 49, pass: 0 },
  { name: "Debangshu", att: 74, score: 66, pass: 1 },
  { name: "Susmita", att: 78, score: 62, pass: 1 },
  { name: "Sachin", att: 82, score: 75, pass: 1 },
  { name: "Mahima", att: 86, score: 88, pass: 1 },
  { name: "Abhronila", att: 90, score: 84, pass: 1 },
  { name: "Arjun", att: 93, score: 91, pass: 1 }
];

function gini(items) {
  if (!items.length) return 0;
  const p1 = items.filter((x) => x.pass === 1).length / items.length;
  return 1 - p1 * p1 - (1 - p1) * (1 - p1);
}

function SplitPurityLab() {
  const [thresh, setThresh] = useState(73);
  const left = SPLIT_STUDENTS.filter((s) => s.att < thresh);
  const right = SPLIT_STUDENTS.filter((s) => s.att >= thresh);

  const gParent = gini(SPLIT_STUDENTS);
  const gLeft = gini(left);
  const gRight = gini(right);
  const gWeighted = (left.length / SPLIT_STUDENTS.length) * gLeft + (right.length / SPLIT_STUDENTS.length) * gRight;
  const gGain = gParent - gWeighted;

  return (
    <div className="space-y-4 text-xs">
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold text-slate-200">Test Root Split Rule: <span className="font-mono text-cyan-300">Attendance &lt; {thresh}%</span></span>
          <button onClick={() => setThresh(73)} className="px-3 py-1 rounded bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 font-semibold cursor-pointer">
            Jump to Pure Best Split (73%)
          </button>
        </div>
        <input type="range" min={54} max={92} value={thresh} onChange={(e) => setThresh(Number(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-400">Left (&lt; {thresh}%) — n = {left.length}</div>
          <div className="text-base font-bold text-rose-300 mt-1">
            PASS: {left.filter((x) => x.pass === 1).length} | FAIL: {left.filter((x) => x.pass === 0).length}
          </div>
          <div className="text-slate-400 mt-1">Child Gini = {gLeft.toFixed(3)}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-400">Right (≥ {thresh}%) — n = {right.length}</div>
          <div className="text-base font-bold text-emerald-300 mt-1">
            PASS: {right.filter((x) => x.pass === 1).length} | FAIL: {right.filter((x) => x.pass === 0).length}
          </div>
          <div className="text-slate-400 mt-1">Child Gini = {gRight.toFixed(3)}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-indigo-700/50">
          <div className="text-indigo-300 font-bold">Gini Purity Gain</div>
          <div className="text-lg font-extrabold text-amber-300 mt-1">+{gGain.toFixed(3)}</div>
          <div className="text-slate-400 mt-1">Parent {gParent.toFixed(3)} → {gWeighted.toFixed(3)}</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Tree Depth, Overfitting & Pruning Studio ----------
const DEPTH_CURVE = [
  { d: 1, train: 72, val: 70, leaves: 2, note: "Underfit: High bias, ignores nuance" },
  { d: 2, train: 83, val: 82, leaves: 4, note: "Improving: Clean interpretable rules" },
  { d: 3, train: 90, val: 89, leaves: 7, note: "Sweet Spot: Peak Validation Accuracy!" },
  { d: 4, train: 94, val: 84, leaves: 12, note: "Mild Overfit: Noise splits begin" },
  { d: 5, train: 98, val: 76, leaves: 21, note: "Overfit: Deep memorizing pockets" },
  { d: 6, train: 100, val: 68, leaves: 34, note: "Severe Overfit: 1-sample leaves!" }
];

function DepthPruningLab() {
  const [depth, setDepth] = useState(3);
  const cur = DEPTH_CURVE.find((x) => x.d === depth) || DEPTH_CURVE[2];
  const xPos = (d) => 60 + (d - 1) * 90;
  const yPos = (acc) => 170 - (acc - 60) * 3.4;

  const trainPath = DEPTH_CURVE.map((p, i) => `${i === 0 ? "M" : "L"}${xPos(p.d)},${yPos(p.train)}`).join(" ");
  const valPath = DEPTH_CURVE.map((p, i) => `${i === 0 ? "M" : "L"}${xPos(p.d)},${yPos(p.val)}`).join(" ");

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-slate-300 font-bold">Select `max_depth`:</span>
        {DEPTH_CURVE.map((item) => (
          <button
            key={item.d}
            onClick={() => setDepth(item.d)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-mono font-bold cursor-pointer",
              depth === item.d ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            d = {item.d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-3">
          <svg viewBox="0 0 560 195" className="w-full h-auto">
            <line x1={55} y1={170} x2={525} y2={170} stroke="#475569" />
            <line x1={55} y1={25} x2={55} y2={170} stroke="#475569" />
            <text x={290} y={189} textAnchor="middle" fill="#94a3b8" fontSize={10}>max_depth (Tree Complexity →)</text>
            <text x={20} y={98} fill="#94a3b8" fontSize={10} transform="rotate(-90 20 98)">Accuracy %</text>

            {/* Sweet spot highlight */}
            <rect x={xPos(3) - 18} y={24} width={36} height={146} fill="rgba(16,185,129,0.10)" />
            <line x1={xPos(depth)} y1={24} x2={xPos(depth)} y2={170} stroke="#fbbf24" strokeDasharray="4 4" />

            <path d={trainPath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />
            <path d={valPath} fill="none" stroke="#f43f5e" strokeWidth={2.5} />

            {DEPTH_CURVE.map((p) => (
              <g key={p.d}>
                <circle cx={xPos(p.d)} cy={yPos(p.train)} r={depth === p.d ? 6 : 3.5} fill="#38bdf8" />
                <circle cx={xPos(p.d)} cy={yPos(p.val)} r={depth === p.d ? 6 : 3.5} fill="#f43f5e" />
                <text x={xPos(p.d)} y={182} textAnchor="middle" fill="#cbd5e1" fontSize={10}>d={p.d}</text>
              </g>
            ))}

            <text x={430} y={32} fill="#38bdf8" fontSize={10.5} fontWeight="bold">Train Acc</text>
            <text x={430} y={48} fill="#f43f5e" fontSize={10.5} fontWeight="bold">Validation Acc</text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono">
          <div className="text-cyan-300 font-bold">Depth = {cur.d} Snapshot</div>
          <div>Train Accuracy: <span className="text-sky-300 font-bold">{cur.train}%</span></div>
          <div>Validation Acc: <span className="text-rose-300 font-bold">{cur.val}%</span></div>
          <div>Generalization Gap: <span className="text-amber-300 font-bold">{(cur.train - cur.val).toFixed(1)}%</span></div>
          <div>Est. Leaves Count: <span className="text-slate-200">{cur.leaves}</span></div>
          <p className="font-sans text-slate-300 pt-1 leading-relaxed">{cur.note}</p>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Examples Verifier ----------
const WORKED_EXAMPLES = {
  student: {
    title: "Worked Ex 1: Student Pass/Fail Tree (Barrackpore Mock Cohort)",
    summary: "Root `Attendance >= 75%` filters low-attendance drops cleanly -> Internal `MockScore >= 50%` clears 18 strong performers -> Tie-breaker `Labs >= 6` rescues dedicated practical learners!"
  },
  loan: {
    title: "Worked Ex 2: Retail Bank Loan Approval Tree (INR)",
    summary: "Root `CreditScore >= 700` splits safe vs risky -> Internal `MonthlyIncome >= ₹35,000` approves standard loans -> High-risk branch `CreditScore < 700` requires `Collateral == Yes` before manual review."
  },
  product: {
    title: "Worked Ex 3: Simple E-Commerce Product Classification Tree",
    summary: "Classifies catalog SKUs into `[Budget Impulse | Mid Core | Premium Flagship]` purely from transparent rules on `UnitPrice (₹)` and `WarrantyMonths`—zero black-box math!"
  }
};

function WorkedDtExplorer() {
  const [tab, setTab] = useState("student");
  const cur = WORKED_EXAMPLES[tab];
  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "student", label: "Ex 1: Student Pass/Fail" },
          { id: "loan", label: "Ex 2: Loan Approval (₹)" },
          { id: "product", label: "Ex 3: Product Tree" }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => setTab(b.id)}
            className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", tab === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300")}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="font-bold text-cyan-300 font-mono">{cur.title}</div>
        <p className="text-slate-300 leading-relaxed">{cur.summary}</p>
      </div>
    </div>
  );
}

export default function DtInteractiveStudio({ mode = "anatomy" }) {
  if (mode === "impurity") return <SplitPurityLab />;
  if (mode === "overfit") return <DepthPruningLab />;
  if (mode === "worked") return <WorkedDtExplorer />;
  return <TreeAnatomyExplorer />;
}
