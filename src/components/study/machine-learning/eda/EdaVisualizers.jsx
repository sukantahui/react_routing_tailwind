import React, { useState, useMemo } from "react";
import clsx from "clsx";

// Helper math functions for real-time EDA computations
function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 !== 0 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function quartile(sorted, q) {
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sorted[base + 1] !== undefined) {
    return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
  }
  return sorted[base];
}

function pearsonR(xs, ys) {
  const mx = mean(xs);
  const my = mean(ys);
  let num = 0, dx2 = 0, dy2 = 0;
  for (let i = 0; i < xs.length; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  const denom = Math.sqrt(dx2 * dy2);
  return denom === 0 ? 0 : num / denom;
}

// ---------------------------------------------------------------------------
// 1. EDA WORKFLOW & VISUALIZATION SELECTOR STUDIO (Topic 0 & Topic 7)
// ---------------------------------------------------------------------------
function EdaWorkflowStudio({ topicIndex }) {
  const [stage, setStage] = useState(topicIndex === 7 ? "visual_map" : "inspect");
  const [chartChoice, setChartChoice] = useState("histogram");

  const stages = [
    { id: "inspect", label: "1. Schema & Audit", desc: "Inspect .shape, .dtypes, null counts, duplicate rows, and sentinel values (-999) across Barrackpore student logs." },
    { id: "univariate", label: "2. Univariate Moments", desc: "Compute Mean, Median, IQR, Std Dev, and Skewness to check whether numeric columns are symmetric or heavy-tailed." },
    { id: "bivariate", label: "3. Bivariate Relationships", desc: "Measure Pearson/Spearman correlation and examine scatter plots for non-linear patterns or subgroups." },
    { id: "visual_map", label: "4. Chart Selection Matrix", desc: "Match variable count and type (continuous vs categorical) to Histogram, Bar Chart, Scatter Plot, or Box Plot." }
  ];

  const activeStage = stages.find((s) => s.id === stage) || stages[0];

  const chartMeta = {
    histogram: { title: "Histogram (1 Continuous Variable)", gap: "No gaps between touching bin bars", bestFor: "Detecting unimodal/bimodal peaks, skewness, and tail spread." },
    bar: { title: "Bar Chart (1 Categorical + Metric)", gap: "Distinct spacing between category bars", bestFor: "Comparing discrete groups such as Kolkata campuses or payment modes." },
    scatter: { title: "Scatter Plot (2 Continuous Variables)", gap: "Cartesian (X, Y) coordinate pairs", bestFor: "Revealing linear/non-linear trends, clusters, and bivariate anomalies." },
    boxplot: { title: "Box Plot (5-Number Summary)", gap: "Whiskers anchored to Q1/Q3 +/- 1.5xIQR", bestFor: "Spotting statistical outliers and comparing median/spread across cohorts." }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {stages.map((s) => (
          <button
            key={s.id}
            onClick={() => setStage(s.id)}
            className={clsx(
              "px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
              stage === s.id
                ? "bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/20"
                : "bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
            Active EDA Pipeline Phase
          </div>
          <h4 className="text-lg font-bold text-white">{activeStage.label}</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{activeStage.desc}</p>

          {stage === "visual_map" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {Object.keys(chartMeta).map((key) => (
                  <button
                    key={key}
                    onClick={() => setChartChoice(key)}
                    className={clsx(
                      "px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border cursor-pointer",
                      chartChoice === key ? "bg-cyan-600 text-white border-cyan-400" : "bg-slate-900 text-slate-300 border-slate-700"
                    )}
                  >
                    {key}
                  </button>
                ))}
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                <div className="font-bold text-white">{chartMeta[chartChoice].title}</div>
                <div className="text-emerald-400">Structure: {chartMeta[chartChoice].gap}</div>
                <div className="text-slate-300">Purpose: {chartMeta[chartChoice].bestFor}</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Raw Records Audited</div>
                <div className="text-base font-bold text-indigo-300 font-mono">N = 1,240 rows</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Anomalies Flagged</div>
                <div className="text-base font-bold text-rose-400 font-mono">14 nulls · 3 spikes</div>
              </div>
            </div>
          )}
        </div>

        {/* Pipeline SVG Diagram */}
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <svg viewBox="0 0 460 190" className="w-full h-44">
            <defs>
              <marker id="eda-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>
            {[
              { id: "inspect", x: 15, label: "Audit", sub: "Schema/Nulls", fill: "#1e293b" },
              { id: "univariate", x: 125, label: "Stats", sub: "Mean/IQR", fill: "#1e293b" },
              { id: "bivariate", x: 235, label: "Correlate", sub: "r / Plots", fill: "#1e293b" },
              { id: "visual_map", x: 345, label: "Clean Fit", sub: "ML Ready", fill: "#064e3b" }
            ].map((node, i) => (
              <g key={node.id}>
                <rect
                  x={node.x}
                  y="55"
                  width="95"
                  height="72"
                  rx="12"
                  fill={stage === node.id ? "#312e81" : node.fill}
                  stroke={stage === node.id ? "#38bdf8" : "#475569"}
                  strokeWidth={stage === node.id ? "2.5" : "1.5"}
                />
                <text x={node.x + 47} y="85" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  {node.label}
                </text>
                <text x={node.x + 47} y="106" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  {node.sub}
                </text>
                {i < 3 && (
                  <line x1={node.x + 95} y1="91" x2={node.x + 109} y2="91" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#eda-arrow)" />
                )}
              </g>
            ))}
            <circle cy="35" r="5" fill="#38bdf8">
              <animate attributeName="cx" values="62;172;282;392" dur="4s" repeatCount="indefinite" />
            </circle>
            <text x="230" y="165" textAnchor="middle" fill="#64748b" fontSize="11">
              Data understanding precedes every reliable ML model
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. CENTRAL TENDENCY & OUTLIER DRIFT STUDIO (Topic 1 & Topic 2)
// ---------------------------------------------------------------------------
function CentralTendencyStudio() {
  const [extraVal, setExtraVal] = useState(76);
  const baseScores = [62, 68, 72, 72, 74, 78, 82, 86];
  const dataset = useMemo(() => [...baseScores, extraVal], [extraVal]);
  const sorted = useMemo(() => [...dataset].sort((a, b) => a - b), [dataset]);

  const meanVal = mean(dataset);
  const medianVal = median(dataset);
  const freqMap = {};
  dataset.forEach((v) => { freqMap[v] = (freqMap[v] || 0) + 1; });
  const modeVal = Object.keys(freqMap).reduce((a, b) => (freqMap[a] >= freqMap[b] ? a : b));
  const rangeVal = sorted[sorted.length - 1] - sorted[0];

  const toX = (val) => 30 + ((val - 50) / 170) * 420;

  return (
    <div className="space-y-5 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-white">Live Outlier Sensitivity: Mean vs Median vs Mode vs Range</h4>
          <p className="text-xs text-slate-400">
            Drag observation #9 (Barrackpore stipend/score) from 65 to 210 to observe how Mean and Range inflate while Median resists.
          </p>
        </div>
        <button
          onClick={() => setExtraVal(76)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 cursor-pointer"
        >
          Reset to Normal (76)
        </button>
      </div>

      <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-300">9th Value (x₉):</span>
          <span className={clsx("font-bold", extraVal > 120 ? "text-rose-400" : "text-emerald-400")}>{extraVal}</span>
        </div>
        <input
          type="range"
          min="55"
          max="215"
          step="1"
          value={extraVal}
          onChange={(e) => setExtraVal(Number(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-rose-500/30">
          <div className="text-slate-400">Arithmetic Mean</div>
          <div className="text-lg font-mono font-bold text-rose-400">{meanVal.toFixed(2)}</div>
          <div className="text-[11px] text-slate-500">Sensitive to spikes</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30">
          <div className="text-slate-400">Median (Q2)</div>
          <div className="text-lg font-mono font-bold text-emerald-400">{medianVal.toFixed(2)}</div>
          <div className="text-[11px] text-slate-500">Robust center</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30">
          <div className="text-slate-400">Mode</div>
          <div className="text-lg font-mono font-bold text-cyan-400">{modeVal}</div>
          <div className="text-[11px] text-slate-500">Most frequent value</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/30">
          <div className="text-slate-400">Range (Max - Min)</div>
          <div className="text-lg font-mono font-bold text-amber-400">{rangeVal}</div>
          <div className="text-[11px] text-slate-500">Span width</div>
        </div>
      </div>

      <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <svg viewBox="0 0 480 130" className="w-full h-32">
          <line x1="30" y1="85" x2="450" y2="85" stroke="#475569" strokeWidth="2" />
          {[60, 100, 140, 180, 210].map((tick) => (
            <g key={tick}>
              <line x1={toX(tick)} y1="80" x2={toX(tick)} y2="90" stroke="#64748b" />
              <text x={toX(tick)} y="106" textAnchor="middle" fill="#94a3b8" fontSize="10">{tick}</text>
            </g>
          ))}
          {dataset.map((v, idx) => (
            <circle
              key={idx}
              cx={toX(v)}
              cy={idx === dataset.length - 1 ? 68 : 74}
              r={idx === dataset.length - 1 ? 6 : 4}
              fill={idx === dataset.length - 1 ? "#f43f5e" : "#38bdf8"}
            />
          ))}
          <line x1={toX(medianVal)} y1="22" x2={toX(medianVal)} y2="85" stroke="#10b981" strokeWidth="2" />
          <text x={toX(medianVal)} y="16" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">Median</text>
          <line x1={toX(meanVal)} y1="36" x2={toX(meanVal)} y2="85" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 2" />
          <text x={toX(meanVal)} y="31" textAnchor="middle" fill="#f43f5e" fontSize="10" fontWeight="bold">Mean</text>
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. DISPERSION STUDIO: VARIANCE, STD DEV, MIN & MAX (Topic 3 & Topic 4)
// ---------------------------------------------------------------------------
function SpreadDispersionStudio() {
  const [spread, setSpread] = useState(1.0);
  const center = 70;
  const offsets = [-12, -8, -4, 0, 4, 8, 12];
  const values = useMemo(() => offsets.map((d) => Number((center + d * spread).toFixed(1))), [spread]);

  const mu = mean(values);
  const sqDiffs = values.map((v) => (v - mu) ** 2);
  const popVar = sqDiffs.reduce((a, b) => a + b, 0) / values.length;
  const sampleVar = sqDiffs.reduce((a, b) => a + b, 0) / (values.length - 1);
  const popStd = Math.sqrt(popVar);
  const sampleStd = Math.sqrt(sampleVar);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);

  return (
    <div className="space-y-5 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div>
        <h4 className="text-base font-bold text-white">Spread, Deviation &amp; Bessel&apos;s Correction Studio</h4>
        <p className="text-xs text-slate-400">
          Adjust the dispersion multiplier around mean = 70 to watch squared deviations, sample vs population variance, and min/max bounds scale.
        </p>
      </div>

      <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-300">Dispersion Scale Factor:</span>
          <span className="text-indigo-400 font-bold">{spread.toFixed(2)}x</span>
        </div>
        <input
          type="range"
          min="0.25"
          max="2.20"
          step="0.05"
          value={spread}
          onChange={(e) => setSpread(Number(e.target.value))}
          className="w-full accent-cyan-500 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Min / Max Bounds</div>
          <div className="text-base font-mono font-bold text-cyan-300">{minVal} .. {maxVal}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Range (Max - Min)</div>
          <div className="text-base font-mono font-bold text-amber-300">{(maxVal - minVal).toFixed(1)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Sample Var s² (N-1)</div>
          <div className="text-base font-mono font-bold text-indigo-300">{sampleVar.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Std Dev s vs σ</div>
          <div className="text-base font-mono font-bold text-emerald-300">{sampleStd.toFixed(2)} vs {popStd.toFixed(2)}</div>
        </div>
      </div>

      <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <svg viewBox="0 0 460 120" className="w-full h-28">
          <line x1="20" y1="70" x2="440" y2="70" stroke="#475569" strokeWidth="2" />
          <line x1="230" y1="20" x2="230" y2="85" stroke="#10b981" strokeWidth="2" />
          <text x="230" y="14" textAnchor="middle" fill="#10b981" fontSize="10">Mean = 70.0</text>
          {values.map((v, i) => {
            const x = 230 + (v - 70) * 6.5;
            return (
              <g key={i}>
                <line x1={x} y1="70" x2={230} y2="70" stroke="#38bdf8" strokeWidth="2" opacity="0.35" />
                <circle cx={x} cy="70" r="5" fill="#38bdf8" />
                <text x={x} y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">{v}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. FREQUENCY DISTRIBUTION & HISTOGRAM BINNER (Topic 5 & Topic 8)
// ---------------------------------------------------------------------------
function HistogramFrequencyStudio() {
  const [bins, setBins] = useState(5);
  const scores = [42, 46, 51, 54, 58, 61, 63, 66, 68, 70, 72, 74, 75, 76, 77, 79, 81, 83, 85, 88, 91, 94];

  const buckets = useMemo(() => {
    const minV = 40, maxV = 100;
    const width = (maxV - minV) / bins;
    const arr = Array.from({ length: bins }, (_, idx) => {
      const lo = minV + idx * width;
      const hi = lo + width;
      const count = scores.filter((s) => (idx === bins - 1 ? s >= lo && s <= hi : s >= lo && s < hi)).length;
      return { label: `${lo.toFixed(0)}-${hi.toFixed(0)}`, count };
    });
    return arr;
  }, [bins]);

  const maxCount = Math.max(...buckets.map((b) => b.count), 1);

  return (
    <div className="space-y-5 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div>
        <h4 className="text-base font-bold text-white">Interactive Histogram Bin Width &amp; Frequency Table</h4>
        <p className="text-xs text-slate-400">
          Slide bin count k from 3 (oversmoothed) to 10 (jagged) on 22 Barrackpore student marks to inspect shape stability.
        </p>
      </div>

      <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-300">Number of Equal-Width Bins (k):</span>
          <span className="text-cyan-400 font-bold">{bins} bins (width {(60 / bins).toFixed(1)})</span>
        </div>
        <input
          type="range"
          min="3"
          max="10"
          step="1"
          value={bins}
          onChange={(e) => setBins(Number(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
          <svg viewBox="0 0 420 180" className="w-full h-44">
            <line x1="35" y1="145" x2="405" y2="145" stroke="#475569" strokeWidth="1.5" />
            <line x1="35" y1="20" x2="35" y2="145" stroke="#475569" strokeWidth="1.5" />
            {buckets.map((b, i) => {
              const barW = 360 / bins;
              const barH = (b.count / maxCount) * 110;
              const x = 40 + i * barW;
              const y = 145 - barH;
              return (
                <g key={b.label}>
                  <rect x={x} y={y} width={barW - 1} height={barH} fill="#6366f1" stroke="#38bdf8" strokeWidth="1" />
                  <text x={x + barW / 2} y={Math.max(y - 4, 15)} textAnchor="middle" fill="#e2e8f0" fontSize="10">{b.count}</text>
                  <text x={x + barW / 2} y="162" textAnchor="middle" fill="#94a3b8" fontSize="8">{b.label}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-2.5">Class Interval</th>
                <th className="p-2.5">Freq (f)</th>
                <th className="p-2.5">Rel Freq %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {buckets.map((b) => (
                <tr key={b.label}>
                  <td className="p-2 font-mono text-indigo-300">{b.label}</td>
                  <td className="p-2 font-bold text-white">{b.count}</td>
                  <td className="p-2 text-emerald-400">{((b.count / scores.length) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. CORRELATION & SCATTER PATTERNS STUDIO (Topic 6, 10, 12)
// ---------------------------------------------------------------------------
function CorrelationScatterStudio() {
  const [preset, setPreset] = useState("positive");
  const [withOutlier, setWithOutlier] = useState(false);

  const presets = {
    positive: {
      label: "Strong Positive (Study Hours vs Score)",
      pts: [[2, 48], [4, 56], [6, 65], [8, 72], [10, 81], [12, 88], [14, 95]]
    },
    negative: {
      label: "Strong Negative (Travel Commute vs Study Time)",
      pts: [[2, 92], [4, 84], [6, 77], [8, 69], [10, 58], [12, 50], [14, 42]]
    },
    nonlinear: {
      label: "Quadratic Trap (Pearson r ~ 0 despite exact pattern)",
      pts: [[2, 88], [4, 62], [6, 46], [8, 40], [10, 46], [12, 62], [14, 88]]
    }
  };

  const active = presets[preset];
  const points = useMemo(() => (withOutlier ? [...active.pts, [14, 38]] : active.pts), [active, withOutlier]);
  const rVal = pearsonR(points.map((p) => p[0]), points.map((p) => p[1]));

  return (
    <div className="space-y-5 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {Object.entries(presets).map(([k, v]) => (
            <button
              key={k}
              onClick={() => setPreset(k)}
              className={clsx(
                "px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer",
                preset === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700"
              )}
            >
              {k.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          onClick={() => setWithOutlier((v) => !v)}
          className={clsx(
            "px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer",
            withOutlier ? "bg-rose-600 text-white border-rose-400" : "bg-slate-900 text-slate-300 border-slate-700"
          )}
        >
          {withOutlier ? "Remove Bivariate Outlier" : "+ Inject 1 Bivariate Outlier"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        <div className="lg:col-span-2 bg-slate-900/70 p-3 rounded-xl border border-slate-800">
          <svg viewBox="0 0 420 190" className="w-full h-44">
            <line x1="40" y1="160" x2="395" y2="160" stroke="#475569" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="160" stroke="#475569" strokeWidth="1.5" />
            {points.map(([x, y], idx) => {
              const sx = 45 + (x / 15) * 335;
              const sy = 155 - ((y - 30) / 70) * 125;
              const isOut = withOutlier && idx === points.length - 1;
              return <circle key={idx} cx={sx} cy={sy} r={isOut ? 6 : 4.5} fill={isOut ? "#f43f5e" : "#38bdf8"} />;
            })}
          </svg>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Pearson Correlation (r)</div>
            <div className={clsx("text-2xl font-mono font-bold", Math.abs(rVal) > 0.7 ? "text-emerald-400" : "text-amber-400")}>
              {rVal >= 0 ? `+${rVal.toFixed(3)}` : rVal.toFixed(3)}
            </div>
            <div className="text-slate-400 mt-1">{active.label}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
            Correlation alone hides curved relationships and extreme leverage points unless plotted visually!
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. CATEGORICAL BAR CHART STUDIO (Topic 9)
// ---------------------------------------------------------------------------
function BarChartStudio() {
  const [sortMode, setSortMode] = useState("desc");
  const raw = [
    { label: "Barrackpore", students: 145 },
    { label: "Kolkata", students: 210 },
    { label: "Ichapur", students: 88 },
    { label: "Jadavpur", students: 164 },
    { label: "Shyamnagar", students: 72 }
  ];

  const rows = useMemo(() => {
    const copy = [...raw];
    if (sortMode === "desc") return copy.sort((a, b) => b.students - a.students);
    if (sortMode === "asc") return copy.sort((a, b) => a.students - b.students);
    return copy.sort((a, b) => a.label.localeCompare(b.label));
  }, [sortMode]);

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <h4 className="text-base font-bold text-white">Ordered Categorical Bar Chart (Discrete Campuses)</h4>
        <div className="flex gap-2">
          {["desc", "asc", "alpha"].map((m) => (
            <button
              key={m}
              onClick={() => setSortMode(m)}
              className={clsx(
                "px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer",
                sortMode === m ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700"
              )}
            >
              Sort: {m.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <svg viewBox="0 0 460 180" className="w-full h-44">
          <line x1="40" y1="145" x2="435" y2="145" stroke="#475569" strokeWidth="1.5" />
          {rows.map((r, i) => {
            const x = 55 + i * 76;
            const h = (r.students / 220) * 115;
            return (
              <g key={r.label}>
                <rect x={x} y={145 - h} width="46" height={h} rx="4" fill="#38bdf8" />
                <text x={x + 23} y={139 - h} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">{r.students}</text>
                <text x={x + 23} y="162" textAnchor="middle" fill="#94a3b8" fontSize="9">{r.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. BOX PLOT & TUKEY IQR OUTLIER STUDIO (Topic 11, 13, 16)
// ---------------------------------------------------------------------------
function BoxPlotOutlierStudio() {
  const [spike, setSpike] = useState(142);
  const [kMult, setKMult] = useState(1.5);
  const base = [45, 48, 52, 55, 58, 61, 64, 67, 72];
  const all = useMemo(() => [...base, spike].sort((a, b) => a - b), [spike]);

  const q1 = quartile(all, 0.25);
  const q2 = quartile(all, 0.5);
  const q3 = quartile(all, 0.75);
  const iqr = q3 - q1;
  const lowFence = q1 - kMult * iqr;
  const highFence = q3 + kMult * iqr;
  const inliers = all.filter((v) => v >= lowFence && v <= highFence);
  const outliers = all.filter((v) => v < lowFence || v > highFence);
  const whiskerLo = Math.min(...inliers);
  const whiskerHi = Math.max(...inliers);

  const toX = (v) => 30 + ((v - 30) / 140) * 400;

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h4 className="text-base font-bold text-white">5-Number Summary &amp; Tukey Fence Box Plot Studio</h4>
          <p className="text-xs text-slate-400">Adjust suspect point x₁₀ and multiplier k (1.5x mild vs 3.0x extreme) to flag anomalies live.</p>
        </div>
        <div className="flex gap-2">
          {[1.5, 3.0].map((k) => (
            <button
              key={k}
              onClick={() => setKMult(k)}
              className={clsx(
                "px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer",
                kMult === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700"
              )}
            >
              k = {k}x IQR
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-300">Suspect Value (x₁₀):</span>
          <span className={clsx("font-bold", outliers.length ? "text-rose-400" : "text-emerald-400")}>
            {spike} ({outliers.length} outlier{outliers.length === 1 ? "" : "s"} detected)
          </span>
        </div>
        <input type="range" min="40" max="165" value={spike} onChange={(e) => setSpike(Number(e.target.value))} className="w-full accent-rose-500 cursor-pointer" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800"><span className="text-slate-400">Q1:</span> <strong className="text-cyan-300 font-mono">{q1.toFixed(1)}</strong></div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800"><span className="text-slate-400">Median:</span> <strong className="text-emerald-300 font-mono">{q2.toFixed(1)}</strong></div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800"><span className="text-slate-400">Q3:</span> <strong className="text-cyan-300 font-mono">{q3.toFixed(1)}</strong></div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800"><span className="text-slate-400">IQR:</span> <strong className="text-indigo-300 font-mono">{iqr.toFixed(1)}</strong></div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800"><span className="text-slate-400">Upper Fence:</span> <strong className="text-rose-300 font-mono">{highFence.toFixed(1)}</strong></div>
      </div>

      <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <svg viewBox="0 0 460 110" className="w-full h-28">
          <line x1="30" y1="85" x2="430" y2="85" stroke="#475569" />
          <line x1={toX(whiskerLo)} y1="45" x2={toX(whiskerHi)} y2="45" stroke="#94a3b8" strokeWidth="2" />
          <line x1={toX(whiskerLo)} y1="33" x2={toX(whiskerLo)} y2="57" stroke="#94a3b8" strokeWidth="2" />
          <line x1={toX(whiskerHi)} y1="33" x2={toX(whiskerHi)} y2="57" stroke="#94a3b8" strokeWidth="2" />
          <rect x={toX(q1)} y="26" width={Math.max(toX(q3) - toX(q1), 4)} height="38" fill="#312e81" stroke="#38bdf8" strokeWidth="2" />
          <line x1={toX(q2)} y1="26" x2={toX(q2)} y2="64" stroke="#10b981" strokeWidth="2.5" />
          <line x1={toX(Math.min(highFence, 168))} y1="15" x2={toX(Math.min(highFence, 168))} y2="75" stroke="#f59e0b" strokeDasharray="3 2" />
          {outliers.map((o, idx) => (
            <circle key={idx} cx={toX(o)} cy="45" r="5.5" fill="#f43f5e" stroke="#fff" strokeWidth="1" />
          ))}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. WORKED CASE STUDY DASHBOARDS (Topic 14 Students & Topic 15 Houses)
// ---------------------------------------------------------------------------
function WorkedCaseDashboard({ topicIndex }) {
  const isHouse = topicIndex === 15;
  const [logScale, setLogScale] = useState(false);

  const studentRows = [
    { name: "Mamata (Barrackpore)", hrs: 22, att: 94, score: 91 },
    { name: "Mahima (Kolkata)", hrs: 19, att: 90, score: 86 },
    { name: "Susmita (Ichapur)", hrs: 16, att: 85, score: 79 },
    { name: "Debangshu (Salt Lake)", hrs: 9, att: 68, score: 61 },
    { name: "Abhronila (Jadavpur)", hrs: 25, att: 96, score: 95 },
    { name: "Swadeep (Shyamnagar)", hrs: 12, att: 74, score: 69 }
  ];

  const houseRows = [
    { locality: "Barrackpore Flat", area: 950, price: 42 },
    { locality: "Ichapur 2BHK", area: 1050, price: 46 },
    { locality: "Shyamnagar Duplex", area: 1320, price: 61 },
    { locality: "Jadavpur 3BHK", area: 1580, price: 96 },
    { locality: "Salt Lake Sector V", area: 1850, price: 135 },
    { locality: "Ballygunge Villa (Outlier)", area: 3600, price: 390 }
  ];

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h4 className="text-base font-bold text-white">
          {isHouse ? "Kolkata & Barrackpore Real Estate EDA (Prices in ₹ Lakhs)" : "Student Performance Multi-Variable EDA Audit"}
        </h4>
        {isHouse && (
          <button
            onClick={() => setLogScale((v) => !v)}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            {logScale ? "View Raw ₹ Lakhs (Skewed)" : "Apply log1p(Price) Transform"}
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-2.5">{isHouse ? "Locality" : "Student"}</th>
              <th className="p-2.5">{isHouse ? "Area (sq.ft.)" : "Weekly Hours"}</th>
              <th className="p-2.5">{isHouse ? (logScale ? "log1p(Price)" : "Price (₹ Lakhs)") : "Attendance %"}</th>
              <th className="p-2.5">{isHouse ? "₹ / sq.ft." : "Final Score"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {isHouse
              ? houseRows.map((h) => (
                  <tr key={h.locality}>
                    <td className="p-2.5 font-medium text-white">{h.locality}</td>
                    <td className="p-2.5 font-mono">{h.area}</td>
                    <td className="p-2.5 font-mono text-emerald-400">
                      {logScale ? Math.log1p(h.price).toFixed(2) : `₹${h.price}L`}
                    </td>
                    <td className="p-2.5 font-mono text-cyan-300">₹{Math.round((h.price * 100000) / h.area)}</td>
                  </tr>
                ))
              : studentRows.map((s) => (
                  <tr key={s.name}>
                    <td className="p-2.5 font-medium text-white">{s.name}</td>
                    <td className="p-2.5 font-mono">{s.hrs} hrs</td>
                    <td className="p-2.5 font-mono text-cyan-300">{s.att}%</td>
                    <td className="p-2.5 font-mono text-emerald-400">{s.score}</td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 9. PRACTICE WORKBENCH (Topic 17)
// ---------------------------------------------------------------------------
function PracticeWorkbenchStudio() {
  const [selected, setSelected] = useState({});
  const problems = [
    { id: 1, prompt: "Dataset [12, 14, 15, 18, 95]: Which measure best represents typical value?", opts: ["Mean (30.8)", "Median (15)", "Range (83)"], ans: 1 },
    { id: 2, prompt: "If Q1 = 40 and Q3 = 68, what is the Tukey Upper Fence (k = 1.5)?", opts: ["96", "110", "82"], ans: 1 },
    { id: 3, prompt: "Pearson r = 0.02 on a U-shaped curve means:", opts: ["No relationship at all", "Zero linear correlation despite non-linear structure", "Invalid data"], ans: 1 }
  ];

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <h4 className="text-base font-bold text-white">Interactive EDA Calculation Workbench</h4>
      <div className="space-y-4">
        {problems.map((p) => (
          <div key={p.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5 text-xs">
            <div className="font-semibold text-white">{p.id}. {p.prompt}</div>
            <div className="flex flex-wrap gap-2">
              {p.opts.map((opt, idx) => {
                const picked = selected[p.id] === idx;
                const isRight = picked && idx === p.ans;
                return (
                  <button
                    key={opt}
                    onClick={() => setSelected((prev) => ({ ...prev, [p.id]: idx }))}
                    className={clsx(
                      "px-3 py-1.5 rounded-lg border cursor-pointer transition-all",
                      !picked
                        ? "bg-slate-950 text-slate-300 border-slate-700"
                        : isRight
                        ? "bg-emerald-600/30 text-emerald-300 border-emerald-500"
                        : "bg-rose-600/30 text-rose-300 border-rose-500"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EdaInteractiveStudio({ mode, topicIndex }) {
  switch (mode) {
    case "central_tendency":
      return <CentralTendencyStudio />;
    case "spread_dispersion":
      return <SpreadDispersionStudio />;
    case "frequency_hist":
      return <HistogramFrequencyStudio />;
    case "correlation_scatter":
      return <CorrelationScatterStudio />;
    case "bar_chart_categorical":
      return <BarChartStudio />;
    case "boxplot_outliers":
      return <BoxPlotOutlierStudio />;
    case "worked_case_eda":
      return <WorkedCaseDashboard topicIndex={topicIndex} />;
    case "practice_workbench":
      return <PracticeWorkbenchStudio />;
    case "eda_workflow":
    default:
      return <EdaWorkflowStudio topicIndex={topicIndex} />;
  }
}
