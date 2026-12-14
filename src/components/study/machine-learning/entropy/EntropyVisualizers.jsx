import React, { useState } from "react";
import clsx from "clsx";

function calcBinaryEntropy(p) {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

// ---------- Mode 1: Interactive Binary Entropy Curve & Self-Information Explorer ----------
function BinaryEntropyCurveExplorer() {
  const [p, setP] = useState(0.5);
  const h = calcBinaryEntropy(p);
  const g = 2 * p * (1 - p);
  const infoBits = p > 0.001 ? -Math.log2(p) : 9.97;
  const infoOther = 1 - p > 0.001 ? -Math.log2(1 - p) : 9.97;

  // Build SVG path p in [0, 1] -> x in [50..530], y in [180..25]
  const ptsH = [];
  const ptsG = [];
  for (let i = 0; i <= 40; i++) {
    const pv = i / 40;
    const x = 50 + pv * 480;
    const yH = 180 - calcBinaryEntropy(pv) * 145;
    const yG = 180 - 2 * pv * (1 - pv) * 145; // raw Gini peaks at 0.50 -> y = 107.5
    ptsH.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${yH.toFixed(1)}`);
    ptsG.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${yG.toFixed(1)}`);
  }

  const curX = 50 + p * 480;
  const curYH = 180 - h * 145;
  const curYG = 180 - g * 145;

  return (
    <div className="space-y-4 text-xs">
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold text-slate-200">
            Positive Class Probability `p`: <span className="font-mono text-cyan-300">{p.toFixed(2)}</span> (Other class `1-p = {(1 - p).toFixed(2)}`)
          </span>
          <div className="flex gap-1.5">
            {[
              { label: "Pure 0.00", v: 0.0 },
              { label: "Skewed 0.25", v: 0.25 },
              { label: "Max Chaos 0.50", v: 0.5 },
              { label: "Rare 0.90", v: 0.9 },
              { label: "Pure 1.00", v: 1.0 }
            ].map((b) => (
              <button
                key={b.label}
                onClick={() => setP(b.v)}
                className={clsx(
                  "px-2.5 py-1 rounded border font-semibold cursor-pointer",
                  Math.abs(p - b.v) < 0.01 ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700"
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={p}
          onChange={(e) => setP(Number(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-3">
          <svg viewBox="0 0 560 205" className="w-full h-auto">
            <line x1={50} y1={180} x2={535} y2={180} stroke="#475569" />
            <line x1={50} y1={25} x2={50} y2={180} stroke="#475569" />
            <text x={290} y={199} textAnchor="middle" fill="#94a3b8" fontSize={10}>Probability p (0.0 → 1.0)</text>
            <text x={18} y={102} fill="#94a3b8" fontSize={10} transform="rotate(-90 18 102)">Impurity</text>

            <line x1={50} y1={35} x2={530} y2={35} stroke="#1e293b" strokeDasharray="3 3" />
            <text x={30} y={39} fill="#38bdf8" fontSize={9.5}>1.0</text>
            <line x1={50} y1={107.5} x2={530} y2={107.5} stroke="#1e293b" strokeDasharray="3 3" />
            <text x={30} y={111} fill="#34d399" fontSize={9.5}>0.5</text>

            <path d={ptsH.join(" ")} fill="none" stroke="#38bdf8" strokeWidth={2.8} />
            <path d={ptsG.join(" ")} fill="none" stroke="#34d399" strokeWidth={2.2} strokeDasharray="5 3" />

            <line x1={curX} y1={25} x2={curX} y2={180} stroke="#fbbf24" strokeDasharray="4 4" />
            <circle cx={curX} cy={curYH} r={5.5} fill="#38bdf8" stroke="#fff" strokeWidth={1.5} />
            <circle cx={curX} cy={curYG} r={5} fill="#34d399" stroke="#fff" strokeWidth={1.5} />

            <text x={375} y={24} fill="#38bdf8" fontSize={10} fontWeight="bold">Entropy H(p) — max 1.0 bit</text>
            <text x={375} y={39} fill="#34d399" fontSize={10} fontWeight="bold">Gini(p) — max 0.50</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5 font-mono">
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-sky-300 font-bold">Binary Shannon Entropy H(p)</div>
            <div className="text-xl font-extrabold text-white mt-0.5">{h.toFixed(4)} bits</div>
            <div className="text-[11px] font-sans text-slate-400 mt-1">
              {h === 0 ? "Zero uncertainty! Completely pure node." : h > 0.95 ? "Near maximum mixture chaos!" : "Partially skewed impurity."}
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-emerald-300 font-bold">Gini Comparison `2p(1-p)`</div>
            <div className="text-lg font-extrabold text-white mt-0.5">{g.toFixed(4)}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-amber-300 font-bold">Self-Information `-log2(p)`</div>
            <div className="text-slate-200 mt-1">
              Event `p`: <span className="text-amber-300 font-bold">{p > 0 ? infoBits.toFixed(2) : "∞"} bits</span> | Other `1-p`: <span className="text-cyan-300 font-bold">{1 - p > 0 ? infoOther.toFixed(2) : "∞"} bits</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Weighted Entropy & Information Gain Split Simulator (Classic N=14 Play Tennis!) ----------
const CANDIDATE_SPLITS = {
  outlook: {
    name: "Outlook (3 Branches — ID3 Root Winner!)",
    parentH: 0.9403,
    children: [
      { label: "Sunny", yes: 2, no: 3 },
      { label: "Overcast (PURE!)", yes: 4, no: 0 },
      { label: "Rain", yes: 3, no: 2 }
    ]
  },
  humidity: {
    name: "Humidity (2 Branches)",
    parentH: 0.9403,
    children: [
      { label: "High", yes: 3, no: 4 },
      { label: "Normal", yes: 6, no: 1 }
    ]
  },
  windy: {
    name: "Windy (2 Branches)",
    parentH: 0.9403,
    children: [
      { label: "Weak", yes: 6, no: 2 },
      { label: "Strong (50/50 Chaos)", yes: 3, no: 3 }
    ]
  },
  temp: {
    name: "Temperature (3 Branches)",
    parentH: 0.9403,
    children: [
      { label: "Hot", yes: 2, no: 2 },
      { label: "Mild", yes: 4, no: 2 },
      { label: "Cool", yes: 3, no: 1 }
    ]
  }
};

function WeightedEntropySplitStudio() {
  const [feat, setFeat] = useState("outlook");
  const cur = CANDIDATE_SPLITS[feat];
  const totalN = cur.children.reduce((acc, c) => acc + c.yes + c.no, 0);

  let weightedH = 0;
  const rows = cur.children.map((c) => {
    const n = c.yes + c.no;
    const hChild = calcBinaryEntropy(c.yes / n);
    const contrib = (n / totalN) * hChild;
    weightedH += contrib;
    return { ...c, n, hChild, contrib };
  });
  const ig = cur.parentH - weightedH;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="font-bold text-slate-300">Evaluate Candidate Split (`N=14: 9 Yes, 5 No | H(S)=0.9403`):</span>
        {[
          { id: "outlook", label: "Outlook" },
          { id: "humidity", label: "Humidity" },
          { id: "windy", label: "Windy" },
          { id: "temp", label: "Temperature" }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => setFeat(b.id)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer",
              feat === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="font-bold text-cyan-300">{cur.name}</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 font-mono">
          {rows.map((r) => (
            <div key={r.label} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="font-bold text-slate-100">{r.label}</div>
              <div className="text-slate-300">[{r.yes} Yes, {r.no} No] • n={r.n}/14</div>
              <div className="text-sky-300">H(child) = {r.hChild.toFixed(4)} bits</div>
              <div className="text-slate-400 text-[11px]">Weight Share: ({r.n}/14) × {r.hChild.toFixed(3)} = {r.contrib.toFixed(4)}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-700/50 font-mono">
          <div>
            Weighted Child Entropy = <span className="text-sky-300 font-bold">{weightedH.toFixed(4)} bits</span>
          </div>
          <div>
            Information Gain = 0.9403 − {weightedH.toFixed(4)} ={" "}
            <span className={clsx("text-base font-extrabold", ig > 0.2 ? "text-emerald-300" : "text-amber-300")}>
              +{ig.toFixed(4)} bits {feat === "outlook" ? "(ELECTED ROOT!)" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Worked Examples & Numerical Drills Verifier ----------
const WORKED_ENTROPY = {
  ex1: {
    title: "Worked Ex 1: Binary Dataset Entropy (N=10: 6 PASS, 4 FAIL)",
    summary: "H = −(0.6)·log2(0.6) − (0.4)·log2(0.4) = −(0.6)(−0.7370) − (0.4)(−1.3219) = 0.4422 + 0.5288 = 0.9710 bits!"
  },
  ex2: {
    title: "Worked Ex 2: Information Gain for Attendance Feature (N=10)",
    summary: "Parent [6P, 4F] H=0.9710 splits cleanly via Attendance into Left [0P, 4F] (H=0.000) & Right [6P, 0F] (H=0.000) -> Weighted = 0.000 -> Maximum Gain = +0.9710 bits!"
  },
  ex3: {
    title: "Worked Ex 3: Selecting Root Node on Play Tennis (N=14)",
    summary: "Compare all 4 features: IG(Outlook) = +0.2467 > IG(Humidity) = +0.1518 > IG(Windy) = +0.0481 > IG(Temp) = +0.0292 -> Outlook wins Root!"
  },
  drills: {
    title: "Numerical Drills Summary",
    summary: "1) Balanced 3-class [4,4,4] => log2(3) = 1.5850 bits; 2) Unbalanced [9+, 3-] => 0.8113 bits; 3) Info content p=1/8 => −log2(1/8) = 3.000 bits."
  }
};

function WorkedEntropyExplorer() {
  const [tab, setTab] = useState("ex1");
  const cur = WORKED_ENTROPY[tab];
  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "ex1", label: "Ex 1: Binary [6P, 4F]" },
          { id: "ex2", label: "Ex 2: Feature IG" },
          { id: "ex3", label: "Ex 3: Play Tennis Root" },
          { id: "drills", label: "Numerical Drills" }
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

export default function EntropyInteractiveStudio({ mode = "entropyCurve" }) {
  if (mode === "weighted") return <WeightedEntropySplitStudio />;
  if (mode === "worked") return <WorkedEntropyExplorer />;
  return <BinaryEntropyCurveExplorer />;
}
