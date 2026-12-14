import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Interactive Workflow & Live Inference Sandbox ----------
function PipelineAndPredictionStudio() {
  const [step, setStep] = useState(2);
  const [cibil, setCibil] = useState(740);
  const [income, setIncome] = useState(48000);
  const [collateral, setCollateral] = useState(false);

  const steps = [
    { id: 0, title: "1. Prepare & Encode", detail: "Strip CustomerID keys, impute missing median values, one-hot encode categorical Employment, keep Rupees unscaled!" },
    { id: 1, title: "2. Stratified Split", detail: "Divide data cleanly (75% Train / 25% Test) with stratify=y BEFORE touching model hyperparameters." },
    { id: 2, title: "3. Fit Constrained CART", detail: "Fit DecisionTreeClassifier(max_depth=3, min_samples_leaf=8, random_state=42) on X_train, y_train." },
    { id: 3, title: "4. Predict & Export Rules", detail: "Evaluate unseen X_test F1/AUC, inspect export_text rules, and ship predict() + predict_proba()." }
  ];

  // Deterministic policy evaluation:
  // CIBIL >= 700 -> Income >= 35000 -> Approve (0.93) else Reject (0.28)
  // CIBIL < 700 -> Collateral True -> Approve (0.78) else Reject (0.12)
  let verdict = "DECLINE";
  let pApprove = 0.12;
  let fired = "CIBIL < 700 AND Collateral == No";
  if (cibil >= 700 && income >= 35000) {
    verdict = "APPROVE";
    pApprove = 0.93;
    fired = "CIBIL >= 700 AND MonthlyIncome >= ₹35,000";
  } else if (cibil >= 700 && income < 35000) {
    verdict = "DECLINE";
    pApprove = 0.28;
    fired = "CIBIL >= 700 AND MonthlyIncome < ₹35,000";
  } else if (cibil < 700 && collateral) {
    verdict = "APPROVE (Secured)";
    pApprove = 0.78;
    fired = "CIBIL < 700 AND Collateral == Yes";
  }

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {steps.map((s) => (
          <button
            key={s.id}
            onClick={() => setStep(s.id)}
            className={clsx(
              "p-3 rounded-xl border text-left transition cursor-pointer",
              step === s.id ? "bg-indigo-600/30 border-indigo-400 text-white" : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
            )}
          >
            <div className="font-bold">{s.title}</div>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-700/40 text-slate-200">
        <span className="font-bold text-cyan-300 mr-2">Stage Summary:</span>
        {steps[step].detail}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
        <div className="lg:col-span-7 space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-300 font-semibold">Credit Score (CIBIL)</span>
              <span className="font-mono text-cyan-300 font-bold">{cibil}</span>
            </div>
            <input type="range" min={520} max={860} value={cibil} onChange={(e) => setCibil(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-300 font-semibold">Monthly Income (INR)</span>
              <span className="font-mono text-cyan-300 font-bold">₹{income.toLocaleString("en-IN")}</span>
            </div>
            <input type="range" min={15000} max={120000} step={1000} value={income} onChange={(e) => setIncome(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-slate-300 font-semibold">
            <input type="checkbox" checked={collateral} onChange={(e) => setCollateral(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
            Has Secured Collateral (FD / Property / Gold Pledge)
          </label>
        </div>

        <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 font-mono">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Live Leaf Prediction</div>
          <div className={clsx("text-xl font-extrabold", verdict.startsWith("APPROVE") ? "text-emerald-400" : "text-rose-400")}>
            {verdict}
          </div>
          <div className="text-slate-300">
            predict_proba(Repay): <span className="text-cyan-300 font-bold">{(pApprove * 100).toFixed(0)}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden">
            <div className={clsx("h-full", verdict.startsWith("APPROVE") ? "bg-emerald-500" : "bg-rose-500")} style={{ width: `${pApprove * 100}%` }} />
          </div>
          <div className="text-[11px] font-sans text-slate-300 pt-1">
            Fired Rule: <span className="text-amber-300 font-mono">{fired}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Gini Importance vs Test-Set Permutation Importance ----------
const IMPORTANCE_DATA = {
  gini: [
    { feat: "CIBIL_Score", val: 0.44, tag: "Genuine Signal" },
    { feat: "MonthlyIncome_INR", val: 0.25, tag: "Genuine Signal" },
    { feat: "Noisy_SignupPinCode", val: 0.19, tag: "FALSE BIAS (High Cardinality!)" },
    { feat: "Has_Collateral", val: 0.12, tag: "Genuine Binary Flag" }
  ],
  perm: [
    { feat: "CIBIL_Score", val: 0.28, tag: "Drop on X_test Shuffle" },
    { feat: "MonthlyIncome_INR", val: 0.14, tag: "Drop on X_test Shuffle" },
    { feat: "Has_Collateral", val: 0.09, tag: "Clean True Utility" },
    { feat: "Noisy_SignupPinCode", val: 0.00, tag: "EXPOSED: Zero Test Drop!" }
  ]
};

function FeatureImportanceStudio() {
  const [method, setMethod] = useState("gini");
  const rows = IMPORTANCE_DATA[method];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMethod("gini")}
          className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", method === "gini" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300")}
        >
          Train Gini Importance (Biased Toward High-Cardinality!)
        </button>
        <button
          onClick={() => setMethod("perm")}
          className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", method === "perm" ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-700 text-slate-300")}
        >
          Test Permutation Importance (Honest Ground Check)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        {rows.map((r) => (
          <div key={r.feat} className="space-y-1">
            <div className="flex justify-between font-mono">
              <span className="font-bold text-slate-200">{r.feat}</span>
              <span className={r.feat.includes("PinCode") ? "text-rose-400 font-bold" : "text-cyan-300 font-bold"}>
                {r.val.toFixed(2)} — {r.tag}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden">
              <div
                className={clsx("h-full transition-all", r.feat.includes("PinCode") ? "bg-rose-500" : "bg-cyan-500")}
                style={{ width: `${Math.max(3, r.val * 210)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Mode 3: Comparing Shallow vs Balanced vs Deep Overfit Trees ----------
const DEPTH_PROFILES = {
  shallow: {
    name: "Shallow Stump / d = 1",
    trainAcc: "73.5%",
    testAcc: "71.8%",
    leaves: 2,
    avgSamples: "120 / leaf",
    verdict: "Underfitting (High Bias): misses secondary interactions like Income & Labs."
  },
  sweet: {
    name: "Balanced Tree / d = 3 (Tuned)",
    trainAcc: "89.6%",
    testAcc: "88.2%",
    leaves: 7,
    avgSamples: "34 / leaf",
    verdict: "Optimal Generalization: clean readable rules, tight 1.4% train-test gap!"
  },
  deep: {
    name: "Unpruned Deep / d = 12",
    trainAcc: "99.8%",
    testAcc: "69.4%",
    leaves: 74,
    avgSamples: "3.2 / leaf",
    verdict: "Severe Overfitting (High Variance): memorizes individual outliers in tiny leaves!"
  }
};

function ShallowVsDeepStudio() {
  const [tier, setTier] = useState("sweet");
  const cur = DEPTH_PROFILES[tier];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "shallow", label: "Shallow (d = 1)" },
          { id: "sweet", label: "Balanced Sweet Spot (d = 3)" },
          { id: "deep", label: "Unpruned Deep (d = 12)" }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => setTier(b.id)}
            className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", tier === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300")}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono p-4 rounded-2xl bg-slate-950 border border-slate-800">
        <div>
          <div className="text-slate-400 text-[11px]">Train Accuracy</div>
          <div className="text-lg font-extrabold text-sky-300">{cur.trainAcc}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[11px]">Unseen Test Acc</div>
          <div className={clsx("text-lg font-extrabold", tier === "sweet" ? "text-emerald-400" : "text-rose-400")}>{cur.testAcc}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[11px]">Terminal Leaves</div>
          <div className="text-lg font-extrabold text-white">{cur.leaves}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[11px]">Avg Rows / Leaf</div>
          <div className="text-lg font-extrabold text-amber-300">{cur.avgSamples}</div>
        </div>
        <p className="col-span-2 sm:col-span-4 font-sans text-slate-300 pt-2 border-t border-slate-800">{cur.verdict}</p>
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Builds & Coding Exercises Verifier ----------
const WORKED_PRACTICAL = {
  student: {
    title: "Worked Ex 1: Complete Student Prediction Model (N=120 Synthetic Cohort)",
    summary: "Stratified 80/20 split -> DecisionTreeClassifier(max_depth=3, min_samples_leaf=6) -> 87.5% Test Accuracy with 5 clean mentor rules & Permutation Importance confirming Attendance + MockScore dominate!"
  },
  loan: {
    title: "Worked Ex 2: End-to-End Bank Loan Approval Model (INR)",
    summary: "Encodes Employment with OneHotEncoder (drop='if_binary'), preserves MonthlyIncome INR unscaled, verifies CIBIL >= 700 & Collateral rescue rules, and tunes probability cutoff to protect principal risk."
  },
  depth: {
    title: "Worked Ex 3: Shallow (d=2/3) vs Deep (d=12) Model Audit",
    summary: "Demonstrates d=12 memorizing 100% training noise (`38 leaves`) while dropping Validation Accuracy 17 points below pruned d=3 (`6 leaves`)!"
  },
  coding: {
    title: "Coding Exercises: Data Prep, Fitting, Rule Dump & Overfit Guard",
    summary: "Four production coding tasks: (1) Leak-free stratified split, (2) Fitting + checking get_depth/get_n_leaves, (3) Extracting human rules & top features, (4) Sweeping min_samples_leaf to stabilize Test F1!"
  }
};

function WorkedPracticalStudio() {
  const [tab, setTab] = useState("student");
  const cur = WORKED_PRACTICAL[tab];
  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "student", label: "Ex 1: Student Model" },
          { id: "loan", label: "Ex 2: Loan Model (INR)" },
          { id: "depth", label: "Ex 3: Shallow vs Deep" },
          { id: "coding", label: "Coding Exercises" }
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

export default function DtPracticeInteractiveStudio({ mode = "pipeline" }) {
  if (mode === "importance") return <FeatureImportanceStudio />;
  if (mode === "depthCompare") return <ShallowVsDeepStudio />;
  if (mode === "worked") return <WorkedPracticalStudio />;
  return <PipelineAndPredictionStudio />;
}
