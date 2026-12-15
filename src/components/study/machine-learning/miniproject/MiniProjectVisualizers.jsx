import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Problem Framing, Data Selection, Schema, Cleaning & EDA/Feature Studio ----------
const TRACK_SCHEMAS = {
  house: {
    label: "House Price Prediction (Regression)",
    taskType: "Continuous Regression (`log1p(Price)` -> `expm1` INR)",
    targetCol: "Sale_Price_Lakhs (e.g. 28L .. 420L)",
    mustExclude: "Price_per_SqFt, Stamp_Duty_Paid, Closing_Brokerage (Target Leaks!)",
    cleaningCheck: "Garage_Area NaN on apartments -> 0 + has_garage=0; check 800 sqm vs 8000 sqft typos",
    topFeatures: "SqFt_Area, Locality_OOF_Mean, Metro_Dist_Km, Floor_Age_Interaction"
  },
  student: {
    label: "Student Performance Prediction (Early Risk)",
    taskType: "Binary Triage (`At_Risk < 50%`) or Mark Forecast (`MAE`)",
    targetCol: "Final_Pass_Fail / Final_Marks (Frozen AFTER Sem End)",
    mustExclude: "Week-12 Remedial Attendance, Hall_Ticket_Blocked, Parental Income/Caste",
    cleaningCheck: "Zero-click NaNs -> 0 active hours + missed_quiz1 flag; normalize quiz scores by section Z",
    topFeatures: "Week4_Attendance, Lab_Deadline_Buffer, Quiz1_Section_Z"
  },
  customer: {
    label: "Customer Segmentation (Unsupervised RFM)",
    taskType: "Unsupervised K-Means Clustering (`K=4` Personas)",
    targetCol: "None (`Unsupervised Discovery -> Campaign A/B Lift`)",
    mustExclude: "Customer_ID integer, Null Anonymous Guest IDs (`GUEST`), Gross pre-refund returns",
    cleaningCheck: "Net spend = Sales - Returns clamped >= 0; apply log1p(Freq, Monetary) + StandardScaler!",
    topFeatures: "Recency_Days, log1p(Net_Frequency), log1p(Net_Monetary), Tenure_Months"
  },
  loan: {
    label: "Loan Approval Prediction (Underwriting PD*)",
    taskType: "Calibrated Probability of Default -> Break-Even PD* Cutoff",
    targetCol: "Default_90DPD (0 = Repaid Cleanly, 1 = Defaulted)",
    mustExclude: "First_EMI_Bounce, Collection_Status, Approved_APR (Post-Apply Feedback!), Zip_Proxy",
    cleaningCheck: "Thin-file missing bureau -> isolate is_thin_file=1 -> manual docs tier (`never global mean!`)",
    topFeatures: "Debt_to_Income (DTI), Credit_Utilization, Past_12m_Delinquencies"
  }
};

const PREP_STAGES = [
  { id: "def", title: "1. Frame Objective", text: "Lock target y, prediction timestamp (`observation point`), and business cost matrix (C_FP vs C_FN or MAE) BEFORE touching CSV files." },
  { id: "load", title: "2. Load & Schema Audit", text: "Assert primary key uniqueness (`no silent duplicate Customer_IDs`), parse timestamps strictly, and inspect null % and data types upfront." },
  { id: "clean", title: "3. Semantic Cleaning", text: "Separate genuine nulls (`NaN = missed quiz` or `0 garage`) from bad units (`₹1 nominal sale`), strictly AFTER reserving untouched Test split!" },
  { id: "eda", title: "4. Train-Only EDA", text: "Inspect skew (`log1p needed?`), class balance (`15% rare?`), collinear twins, and target/future leakage signals purely inside Train_Pool!" },
  { id: "feat", title: "5. Pipeline Selection", text: "Encode inside Pipeline (`OHE handle_unknown='ignore'`, `StandardScaler`), prune noisy IDs via Validation Permutation, and preserve interpretability." }
];

function ProjectScopingStudio() {
  const [track, setTrack] = useState("loan");
  const [stepIdx, setStepIdx] = useState(0);
  const cur = TRACK_SCHEMAS[track];
  const st = PREP_STAGES[stepIdx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(TRACK_SCHEMAS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setTrack(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              track === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-cyan-400">Task &amp; Clean Signal Spec</div>
          <div className="text-sm font-bold text-white">{cur.taskType}</div>
          <div className="text-slate-300"><span className="text-emerald-300 font-semibold">Target:</span> {cur.targetCol}</div>
          <div className="text-slate-300"><span className="text-indigo-300 font-semibold">Top Features:</span> {cur.topFeatures}</div>
        </div>
        <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-700/40 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-rose-300">Leakage &amp; Cleaning Guardrail</div>
          <p className="text-rose-200 font-semibold">Must Exclude: {cur.mustExclude}</p>
          <p className="text-slate-300">Cleaning Rule: {cur.cleaningCheck}</p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {PREP_STAGES.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setStepIdx(i)}
              className={clsx(
                "px-2.5 py-1 rounded-md border font-semibold cursor-pointer",
                stepIdx === i ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-800 text-slate-400"
              )}
            >
              {p.title}
            </button>
          ))}
        </div>
        <p className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 leading-relaxed">{st.text}</p>
      </div>
    </div>
  );
}

// ---------- Mode 2: Leakage-Free Split, Training, Prediction & Evaluation Studio ----------
const SPLIT_MODES = {
  leaky: {
    label: "Broken Workflow (Scale X_all + Random Split + Tune on Test)",
    cvScore: "0.942 ± 0.008 (Fake Optimism!)",
    testScore: "0.684 Live Collapse (-0.258 Drop!)",
    verdict: "REJECT — Failed Future Generalization Due to Scaler & Temporal Leakage",
    good: false,
    notes: "Global mean/variance leaked test quantiles into CV, while random row splits smeared neighboring weeks backwards."
  },
  clean: {
    label: "Disciplined Workflow (Seal Future Test + Pipeline CV + 1-SE + Refit)",
    cvScore: "0.846 ± 0.014 (Honest CV Estimate)",
    testScore: "0.839 Sealed Future Test (-0.007 Stable!)",
    verdict: "APPROVED — Reliable Out-of-Sample Parity Inside 1 SE",
    good: true,
    notes: "Preprocessing fits strictly inside each training fold; sealed holdout runs once post-refit predicting within ±1 SE of CV!"
  }
};

function ModelingEvalStudio() {
  const [mode, setMode] = useState("clean");
  const cur = SPLIT_MODES[mode];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(SPLIT_MODES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              mode === k
                ? k === "clean"
                  ? "bg-emerald-600 text-white border-emerald-400"
                  : "bg-rose-600 text-white border-rose-400"
                : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Offline Validation Score</div>
          <div className="text-xl font-extrabold text-cyan-300">{cur.cvScore}</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Unseen Production / Future Holdout</div>
          <div className={clsx("text-xl font-extrabold", cur.good ? "text-emerald-400" : "text-rose-400")}>
            {cur.testScore}
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
        <div className={clsx("font-extrabold text-sm", cur.good ? "text-emerald-400" : "text-rose-400")}>
          {cur.verdict}
        </div>
        <p className="text-slate-200 leading-relaxed">{cur.notes}</p>
      </div>
    </div>
  );
}

// ---------- Mode 3: Result Interpretation, Visualization, Report & Presentation Studio ----------
const AUDIENCE_VIEWS = {
  exec: {
    label: "Executive / Client Slide Deck",
    headline: "+₹14.2L Projected Quarterly Savings at 99.9% Gate Speed",
    chartNote: "Lead strictly with Business Impact -> Decision Cutoff (`PD* = 0.12`) -> Top 3 Actionable Drivers -> Deployment Risk Limit.",
    avoid: "Do NOT spend 6 slides recapping SGD gradient math or raw Standardized Z-scores!"
  },
  eng: {
    label: "Technical Code & Model Review",
    headline: "5-Fold Pipeline CV (`PR-AUC 0.85 ± 0.015`), Calibration Brier 0.084, 0.04ms SLA",
    chartNote: "Include Dummy vs Logistic vs Tree CV table, Confusion Cost Matrix at tau*, Subgroup Disparate Impact (`0.91`), and PSI monitor baseline.",
    avoid: "Do NOT quote Train-split Gini `feature_importances_` or bare Accuracy without prevalence context!"
  },
  viva: {
    label: "Academic Viva / Report Structure",
    headline: "Structured Story: Problem -> Data Audit -> Leak-Free Pipeline -> Baselines -> Error & Ethics",
    chartNote: "Report must include Limitations (`Reject Inference / Scope`), Negative Ablation (`Raw vs Scaled`), and Concrete Real-Unit Samples.",
    avoid: "Do NOT paste 15 raw unlabelled correlation heatmaps without stating what decision changed!"
  }
};

function CommunicationReportStudio() {
  const [aud, setAud] = useState("exec");
  const cur = AUDIENCE_VIEWS[aud];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(AUDIENCE_VIEWS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setAud(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              aud === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="text-[11px] uppercase tracking-wider font-bold text-emerald-400">Winning Storyboard Headline</div>
        <div className="text-base font-extrabold text-white">{cur.headline}</div>
        <p className="text-slate-200 leading-relaxed"><span className="text-cyan-300 font-bold">Include:</span> {cur.chartNote}</p>
        <p className="text-rose-300 leading-relaxed"><span className="font-bold">Avoid:</span> {cur.avoid}</p>
      </div>
    </div>
  );
}

// ---------- Mode 4: Complete Example Projects Showcase (Projects 1..4) ----------
const EXAMPLE_PROJECTS = {
  p1: {
    label: "Project 1: House Price AVM",
    baseline: "Pin-Code Median × SqFt Rule: MAE = ₹14.8L, MdAPE = 15.2%",
    champion: "Log1p Ridge + Expm1 Temporal Pipeline: MAE = ₹6.9L, MdAPE = 7.4%",
    drivers: "+SqFt Area, -Metro Walk Distance, +Locality OOF Comps",
    gate: "Chronological 2022–24 -> 2025 Holdout | Zero Price_per_SqFt Leak | Raw INR Units Checked"
  },
  p2: {
    label: "Project 2: Student Early-Warning",
    baseline: "Rule (`Att < 70%`): Week-4 Recall = 52%, F2 = 0.56",
    champion: "Scaled Logistic (`tau = 0.28`): Test Recall = 83%, F2 = 0.80",
    drivers: "Week-4 Attendance, Lab Timeliness, Section-Normalized Quiz 1",
    gate: "Student_ID Group Split + Batch 2025 Holdout | Rural vs Metro TPR Parity Checked"
  },
  p3: {
    label: "Project 3: Customer Segmentation",
    baseline: "Unscaled K-Means: Monetary crushes Freq/Rec (`Sil = 0.24 noisy`)",
    champion: "log1p + StandardScaler K=4: Crisp 4 CRM Personas (`Sil = 0.49`, Seed Stable)",
    drivers: "Reverse Medians in Days, Orders & Net Rupees (`Champions, At-Risk VIPs, Loyals, Dormants`)",
    gate: "Refund Returns Subtracted | Guest Null IDs Filtered | Frozen Centroids for Migration"
  },
  p4: {
    label: "Project 4: Loan Approval PD*",
    baseline: "Flat `0.50` Cutoff: Severe Write-Off Losses (`Negative Profit`)",
    champion: "Scaled Monotonic LogReg (`Bayes PD* = 0.12`): Net Profit +₹3.8L, Top Reason Codes",
    drivers: "Debt-to-Income (+Risk), Past 12m Delinquencies (+Risk), Credit Utilization (+Risk)",
    gate: "Origin-Only Features | Adverse-Action Codes Emitted | Four-Fifths DI = 0.89 (>= 0.80)"
  }
};

function ExampleProjectsShowcaseStudio() {
  const [pKey, setPKey] = useState("p1");
  const cur = EXAMPLE_PROJECTS[pKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(EXAMPLE_PROJECTS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setPKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              pKey === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Naive / Flawed Baseline</div>
          <div className="text-sm font-bold text-amber-300">{cur.baseline}</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-700/40 space-y-1">
          <div className="text-[11px] font-sans text-emerald-400 font-bold">Production Champion Pipeline</div>
          <div className="text-sm font-bold text-white">{cur.champion}</div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
        <div className="text-cyan-300 font-semibold">Primary Drivers: {cur.drivers}</div>
        <div className="text-emerald-300 font-mono text-[11px]">Verification Gate: {cur.gate}</div>
      </div>
    </div>
  );
}

export default function MiniProjectInteractiveStudio({ mode = "scoping" }) {
  if (mode === "modeling") return <ModelingEvalStudio />;
  if (mode === "communication") return <CommunicationReportStudio />;
  if (mode === "showcase") return <ExampleProjectsShowcaseStudio />;
  return <ProjectScopingStudio />;
}
