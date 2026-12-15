import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Real-World ML Workflow & Sector Domain Blueprint ----------
const SECTOR_BLUEPRINTS = {
  education: {
    label: "Education (Student Early-Warning)",
    task: "Binary Risk Alert + Ranked Triage",
    primaryMetric: "PR-AUC & Recall@Top-20%",
    fatalTrap: "Training on post-midterm grades that trigger AFTER dropout counseling deadline!",
    slaGate: "Explainable drivers ('Attendance < 70%, 3 missed labs') for faculty mentors; strict anti-profiling parity check.",
    baseline: "Simple rule: Attendance < 75% OR Assignment Avg < 40% (baseline F1 = 0.54)"
  },
  finance: {
    label: "Finance (Credit & Fraud Scoring)",
    task: "Calibrated Default Probability (PD) -> Expected Loss",
    primaryMetric: "PR-AUC, Log-Loss / Brier, & Expected Profit",
    fatalTrap: "Evaluated on all historical loans including Rejected Applicants never observed (`Selection Bias`) or Raw Accuracy (`99% Dummy`)!",
    slaGate: "Mandatory Adverse-Action reason codes (ECOA/RBI compliance), `< 15 ms` API latency, & 0.80 Disparate Impact parity.",
    baseline: "Log-odds Scorecard on Debt-to-Income & Bureau Score (ROC-AUC = 0.78)"
  },
  healthcare: {
    label: "Healthcare (ICU Sepsis / Screening)",
    task: "Cost-Asymmetric Clinical Triage (C_FN >> C_FP)",
    primaryMetric: "Sensitivity / F2-Score, Calibration Slope, & Net Benefit",
    fatalTrap: "Predicting treatment/antibiotic order (`label leakage` — clinician already diagnosed patient!) instead of prior vitals!",
    slaGate: "Temporal + multi-hospital external validation; human-in-the-loop nurse review (never autonomous irreversible action).",
    baseline: "qSOFA / MEWS clinical rule heuristic (F2 = 0.61)"
  },
  marketing: {
    label: "Marketing (Churn & Uplift)",
    task: "Persuadable Target Uplift (`Treatment - Control`)",
    primaryMetric: "Qini / Uplift AUC & ROI@Top-Decile Budget",
    fatalTrap: "Sending coupons strictly to highest-churn scores wastes budget on `Lost Causes` or insults `Sure Things` (`Sleeping Dogs`)!",
    slaGate: "Holdout control group (`A/B 10%`) maintained permanently to audit incremental ROI vs organic conversions.",
    baseline: "RFM Recency > 45 days rule (net campaign ROI = +1.4x)"
  },
  business: {
    label: "Business Ops (Demand & Inventory)",
    task: "Quantile Forecast (`P50 & P90 Safety Stock`)",
    primaryMetric: "WAPE (`sum|e|/sum(y)`) & Pinball Loss",
    fatalTrap: "Random K-Fold CV across SKU time series leaks next-week promo calendar cleanly; `MAPE` divides by zero on slow SKUs!",
    slaGate: "TimeSeriesSplit + stockout asymmetry (`under-forecasting > over-forecasting cost`) aligned to warehouse replenishment lead time.",
    baseline: "Seasonal Naive (`same day 4 weeks ago`, WAPE = 18.2%)"
  }
};

const PIPELINE_STAGES = [
  {
    id: "frame",
    step: "1. Frame & Baseline",
    desc: "Convert vague executive wish into exact Supervised/Unsupervised target, cost matrix, & naive baseline floor BEFORE touching neural/tree libraries."
  },
  {
    id: "split",
    step: "2. Leakage-Proof Split",
    desc: "Partition Sealed X_test respecting timestamps, entity groups (`Student_ID / Customer_ID`), and label availability cutoffs (`observation point`)."
  },
  {
    id: "pipe",
    step: "3. Pipeline & Features",
    desc: "Wrap imputers, scalers, and target/TF-IDF encoders inside fit-on-train Pipelines; validate monotonic/causal domain sanity."
  },
  {
    id: "eval",
    step: "4. Tune & Cost Threshold",
    desc: "Select simplest family within 1-SE CV margin; optimize Bayes probability threshold tau* = C_FP / (C_FP + C_FN) on out-of-fold probabilities."
  },
  {
    id: "ops",
    step: "5. Shadow -> Monitor",
    desc: "Deploy canary/shadow mode first; track feature PSI drift, subgroup fairness gaps, and trigger retraining before silent degradation."
  }
];

function WorkflowDomainStudio() {
  const [sectorKey, setSectorKey] = useState("finance");
  const [stageIdx, setStageIdx] = useState(1);
  const s = SECTOR_BLUEPRINTS[sectorKey];
  const activeStage = PIPELINE_STAGES[stageIdx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(SECTOR_BLUEPRINTS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setSectorKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              sectorKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] uppercase tracking-wider font-bold text-cyan-400">
            Formulation &amp; Primary Metric
          </div>
          <div className="text-sm font-bold text-white">{s.task}</div>
          <div className="text-emerald-300 font-mono font-semibold">Metric: {s.primaryMetric}</div>
          <div className="text-slate-400">Simple Baseline: {s.baseline}</div>
        </div>

        <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-700/40 space-y-2">
          <div className="text-[11px] uppercase tracking-wider font-bold text-rose-300">
            Production Trap &amp; Governance Gate
          </div>
          <p className="text-rose-200 font-semibold leading-relaxed">Hazard: {s.fatalTrap}</p>
          <p className="text-slate-300 leading-relaxed">SLA Gate: {s.slaGate}</p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="text-[11px] uppercase tracking-wider font-bold text-indigo-300">
          5-Stage End-to-End Delivery Checklist
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PIPELINE_STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => setStageIdx(idx)}
              className={clsx(
                "px-2.5 py-1 rounded-md border font-semibold cursor-pointer transition",
                stageIdx === idx
                  ? "bg-emerald-600 text-white border-emerald-400"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              )}
            >
              {st.step}
            </button>
          ))}
        </div>
        <p className="text-slate-200 bg-slate-900 p-3 rounded-xl border border-slate-800 leading-relaxed">
          {activeStage.desc}
        </p>
      </div>
    </div>
  );
}

// ---------- Mode 2: Interactive Case Study Risk, Attribution & Cost Threshold Studio ----------
const CASE_SCENARIOS = {
  churn: {
    label: "Telecom Churn (Logistic + Cost Cutoff)",
    positiveName: "Churn Probability",
    costFP: 400,
    costFN: 3600,
    profiles: {
      high: {
        name: "Month-to-Month · 4 Support Tickets · Price Hike",
        prob: 0.78,
        drivers: [
          { feat: "Contract = Month-to-Month", contrib: +1.18 },
          { feat: "4 Unresolved Billing Tickets", contrib: +0.94 },
          { feat: "Monthly Charge > Rs 1,200", contrib: +0.42 },
          { feat: "Tenure = 32 months", contrib: -0.35 }
        ]
      },
      borderline: {
        name: "1-Yr Renewal Near · Usage Dropped 25%",
        prob: 0.34,
        drivers: [
          { feat: "Usage Drop -25% MoM", contrib: +0.62 },
          { feat: "1 Support Ticket", contrib: +0.21 },
          { feat: "Auto-Pay Enabled", contrib: -0.48 },
          { feat: "Tenure = 18 months", contrib: -0.31 }
        ]
      },
      safe: {
        name: "2-Yr Bundle + Auto-Pay + Stable Usage",
        prob: 0.06,
        drivers: [
          { feat: "2-Year Fiber Bundle", contrib: -1.35 },
          { feat: "Tenure = 44 months", contrib: -0.68 },
          { feat: "0 Support Tickets", contrib: -0.42 },
          { feat: "Addon OTT Active", contrib: -0.25 }
        ]
      }
    }
  },
  loan: {
    label: "Loan Approval Risk (Credit PD Scoring)",
    positiveName: "Default Probability (PD)",
    costFP: 1800, // Missed interest opportunity if rejecting safe applicant
    costFN: 18200, // Unrecovered principal write-off if approving defaulter
    profiles: {
      high: {
        name: "DTI 58% · 2 Recent Delinquencies · High Utilization",
        prob: 0.42,
        drivers: [
          { feat: "Credit Utilization = 89%", contrib: +0.96 },
          { feat: "2 Past 60-Day Delinquencies", contrib: +0.88 },
          { feat: "Debt-to-Income = 58%", contrib: +0.55 },
          { feat: "Verified Payroll", contrib: -0.32 }
        ]
      },
      borderline: {
        name: "DTI 38% · Thin Credit File · Steady Job",
        prob: 0.14,
        drivers: [
          { feat: "Credit History < 18 mo", contrib: +0.44 },
          { feat: "Debt-to-Income = 38%", contrib: +0.22 },
          { feat: "Zero Late Payments", contrib: -0.65 },
          { feat: "Verified Employer (3 yrs)", contrib: -0.54 }
        ]
      },
      safe: {
        name: "DTI 19% · 785 Score · 7 Yrs Clean History",
        prob: 0.03,
        drivers: [
          { feat: "Bureau Score = 785", contrib: -1.48 },
          { feat: "DTI = 19%", contrib: -0.71 },
          { feat: "Utilization = 14%", contrib: -0.48 },
          { feat: "Auto-Debit Verified", contrib: -0.22 }
        ]
      }
    }
  },
  student: {
    label: "Student Performance Early-Warning (Education)",
    positiveName: "At-Risk Fail Probability",
    costFP: 150, // Extra mentor check-in slot
    costFN: 2850, // Late-semester failure / dropout
    profiles: {
      high: {
        name: "Attendance 61% · Quiz1 34% · 3 Missed Labs",
        prob: 0.81,
        drivers: [
          { feat: "3 Consecutive Missed Labs", contrib: +1.12 },
          { feat: "Week-4 Attendance = 61%", contrib: +0.86 },
          { feat: "Quiz 1 Score = 34%", contrib: +0.68 },
          { feat: "LMS Video Views (4)", contrib: -0.18 }
        ]
      },
      borderline: {
        name: "Attendance 78% · Quiz1 54% · Slow Lab Submits",
        prob: 0.29,
        drivers: [
          { feat: "Late Submissions (2)", contrib: +0.49 },
          { feat: "Quiz 1 Score = 54%", contrib: +0.26 },
          { feat: "Attendance = 78%", contrib: -0.28 },
          { feat: "Peer Forum Active", contrib: -0.39 }
        ]
      },
      safe: {
        name: "Attendance 94% · Quiz1 88% · All Labs On Time",
        prob: 0.05,
        drivers: [
          { feat: "All Week 1–4 Labs = 100%", contrib: -1.18 },
          { feat: "Attendance = 94%", contrib: -0.82 },
          { feat: "Quiz 1 = 88%", contrib: -0.64 },
          { feat: "LMS Streak 18d", contrib: -0.31 }
        ]
      }
    }
  }
};

function CaseStudySimulatorStudio() {
  const [caseKey, setCaseKey] = useState("loan");
  const [profKey, setProfKey] = useState("borderline");
  const [threshold, setThreshold] = useState(0.5);

  const cur = CASE_SCENARIOS[caseKey];
  const prof = cur.profiles[profKey];
  const bayesCutoff = +(cur.costFP / (cur.costFP + cur.costFN)).toFixed(2);
  const flagged = prof.prob >= threshold;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(CASE_SCENARIOS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => {
              setCaseKey(k);
              const opt = +(val.costFP / (val.costFP + val.costFN)).toFixed(2);
              setThreshold(opt);
            }}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              caseKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
        <div className="flex flex-wrap gap-2">
          {["high", "borderline", "safe"].map((pk) => (
            <button
              key={pk}
              onClick={() => setProfKey(pk)}
              className={clsx(
                "px-2.5 py-1 rounded-md border font-semibold cursor-pointer capitalize",
                profKey === pk
                  ? "bg-cyan-600 text-white border-cyan-400"
                  : "bg-slate-900 border-slate-800 text-slate-300"
              )}
            >
              {pk} Case
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Decision Cutoff τ:</span>
          <input
            type="range"
            min="0.05"
            max="0.80"
            step="0.01"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="w-28 accent-indigo-500 cursor-pointer"
          />
          <span className="font-mono font-bold text-indigo-300">{threshold.toFixed(2)}</span>
          <button
            onClick={() => setThreshold(bayesCutoff)}
            className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700 text-emerald-300 font-mono cursor-pointer hover:bg-emerald-900/60"
          >
            Set Bayes τ*={bayesCutoff.toFixed(2)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] text-slate-400 font-semibold">{prof.name}</div>
          <div className="text-xs text-slate-400">{cur.positiveName}</div>
          <div className="text-2xl font-extrabold font-mono text-white">
            {(prof.prob * 100).toFixed(0)}%
          </div>
          <div
            className={clsx(
              "inline-block px-2.5 py-1 rounded-lg font-bold border",
              flagged
                ? "bg-amber-950/50 border-amber-500/50 text-amber-300"
                : "bg-emerald-950/50 border-emerald-500/50 text-emerald-300"
            )}
          >
            {flagged
              ? `FLAGGED / INTERVENE (p=${prof.prob.toFixed(2)} >= τ=${threshold.toFixed(2)})`
              : `PASS / STANDARD FLOW (p=${prof.prob.toFixed(2)} < τ=${threshold.toFixed(2)})`}
          </div>
          <div className="text-[11px] text-slate-400 pt-1">
            Cost Ratio: FP = {cur.costFP} vs FN = {cur.costFN} ⇒ Bayes τ* = C_FP/(C_FP+C_FN) ={" "}
            <span className="text-cyan-300 font-mono font-bold">{bayesCutoff.toFixed(2)}</span>
          </div>
        </div>

        <div className="md:col-span-7 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-indigo-300">
            SHAP-Style Additive Log-Odds Feature Attribution
          </div>
          {prof.drivers.map((d) => {
            const pct = Math.min(100, Math.round((Math.abs(d.contrib) / 1.5) * 100));
            const isRisk = d.contrib > 0;
            return (
              <div key={d.feat} className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-200">{d.feat}</span>
                  <span className={isRisk ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>
                    {isRisk ? `+${d.contrib.toFixed(2)} Risk` : `${d.contrib.toFixed(2)} Safe`}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className={clsx("h-full rounded-full", isRisk ? "bg-rose-500" : "bg-emerald-500")}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Dataset Bias vs Model Bias Fairness Auditor ----------
const FAIRNESS_MODES = {
  proxy: {
    label: "1. Fairness Through Unawareness (Proxy Leakage)",
    selA: 0.72,
    selB: 0.44,
    tprA: 0.85,
    tprB: 0.54,
    fprA: 0.22,
    fprB: 0.08,
    summary:
      "Dropping Gender/Category columns DID NOT remove discrimination: correlated proxies (`PIN Code, School Tier`) let the optimizer reconstruct almost identical disparity!"
  },
  labelBias: {
    label: "2. Historical Label Bias (Selective Auditing)",
    selA: 0.68,
    selB: 0.31,
    tprA: 0.82,
    tprB: 0.41,
    fprA: 0.25,
    fprB: 0.06,
    summary:
      "Training solely on historically funded/hired rows encodes past human prejudice as Objective Ground Truth—even a linear regression cleanly memorizes and scales the inequality!"
  },
  calibrated: {
    label: "3. Fair Group Thresholds + Debiased Features",
    selA: 0.62,
    selB: 0.56,
    tprA: 0.80,
    tprB: 0.78,
    fprA: 0.14,
    fprB: 0.15,
    summary:
      "Auditing Equal Opportunity (`TPR_A ≈ TPR_B`) and dropping proxy columns brings Disparate Impact above 0.80 cleanly while preserving global predictive rank!"
  }
};

function FairnessBiasAuditorStudio() {
  const [fKey, setFKey] = useState("proxy");
  const cur = FAIRNESS_MODES[fKey];
  const diRatio = cur.selB / cur.selA;
  const dpGap = Math.abs(cur.selA - cur.selB);
  const eoGap = Math.abs(cur.tprA - cur.tprB);
  const passesFourFifths = diRatio >= 0.8;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(FAIRNESS_MODES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setFKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              fKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Disparate Impact (P_B / P_A)</div>
          <div className={clsx("text-2xl font-extrabold", passesFourFifths ? "text-emerald-400" : "text-rose-400")}>
            {diRatio.toFixed(2)}
          </div>
          <div className="text-[11px] font-sans text-slate-300">
            Four-Fifths Rule (&ge; 0.80):{" "}
            <span className={passesFourFifths ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
              {passesFourFifths ? "PASS" : "VIOLATION"}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Demographic Parity Gap |ΔP|</div>
          <div className="text-2xl font-extrabold text-cyan-300">{(dpGap * 100).toFixed(1)}%</div>
          <div className="text-[11px] font-sans text-slate-400">
            Grp A: {(cur.selA * 100).toFixed(0)}% vs Grp B: {(cur.selB * 100).toFixed(0)}%
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Equal Opportunity Gap |ΔTPR|</div>
          <div className="text-2xl font-extrabold text-amber-300">{(eoGap * 100).toFixed(1)}%</div>
          <div className="text-[11px] font-sans text-slate-400">
            TPR_A: {(cur.tprA * 100).toFixed(0)}% vs TPR_B: {(cur.tprB * 100).toFixed(0)}%
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed">
        {cur.summary}
      </div>
    </div>
  );
}

// ---------- Mode 4: Responsible ML Ops, Drift Monitor & Governance ----------
const DRIFT_STATES = {
  baseline: {
    label: "Month 1: Clean Production Baseline",
    psi: 0.04,
    liveF1: "0.86 ± 0.01",
    brier: "0.082 (Well Calibrated)",
    status: "HEALTHY — Auto-Scoring Permitted",
    color: "emerald",
    action: "Log 10% shadow audit samples + monthly fairness slice checks automatically."
  },
  covariate: {
    label: "Month 5: Covariate & Price Shift",
    psi: 0.29,
    liveF1: "0.78 (Degraded -0.08)",
    brier: "0.149 (Mis-calibrated)",
    status: "WARNING (PSI > 0.25) — Scheduled Retrain Triggered",
    color: "amber",
    action: "Input income/ticket volume shifted past training quantiles; re-run Time-Split CV & verify threshold before traffic ramp."
  },
  concept: {
    label: "Month 7: Policy Concept Drift + Override",
    psi: 0.41,
    liveF1: "0.61 (Critical Drop)",
    brier: "0.264 (Overconfident Errors)",
    status: "CIRCUIT BREAKER — Fallback to Human + Rule Engine",
    color: "rose",
    action: "User behavior vs target changed fundamentally (`post-tariff rule`); trigger emergency model rollback & mandatory Human-in-the-Loop review!"
  }
};

function ResponsibleOpsDriftStudio() {
  const [dKey, setDKey] = useState("baseline");
  const cur = DRIFT_STATES[dKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(DRIFT_STATES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setDKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              dKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Population Stability Index (PSI)</div>
          <div
            className={clsx(
              "text-2xl font-extrabold",
              cur.psi < 0.1 ? "text-emerald-400" : cur.psi < 0.25 ? "text-amber-300" : "text-rose-400"
            )}
          >
            {cur.psi.toFixed(2)}
          </div>
          <div className="text-[11px] font-sans text-slate-400">&lt;0.10 Safe | &gt;0.25 Major Shift</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Rolling Production F1</div>
          <div className="text-lg font-extrabold text-white">{cur.liveF1}</div>
          <div className="text-[11px] font-sans text-slate-400">Baseline floor = 0.58</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
          <div className="text-[11px] font-sans text-slate-400">Probability Calibration (Brier)</div>
          <div className="text-lg font-extrabold text-cyan-300">{cur.brier}</div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div
          className={clsx(
            "font-extrabold text-sm",
            cur.color === "emerald" ? "text-emerald-400" : cur.color === "amber" ? "text-amber-300" : "text-rose-400"
          )}
        >
          {cur.status}
        </div>
        <p className="text-slate-200 leading-relaxed">{cur.action}</p>
      </div>
    </div>
  );
}

export default function ApplicationsInteractiveStudio({ mode = "workflow" }) {
  if (mode === "cases") return <CaseStudySimulatorStudio />;
  if (mode === "bias") return <FairnessBiasAuditorStudio />;
  if (mode === "lifecycle") return <ResponsibleOpsDriftStudio />;
  return <WorkflowDomainStudio />;
}
