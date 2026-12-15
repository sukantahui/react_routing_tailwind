import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic8_files/interpreting_model_performance_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Interpreting model performance",
  "badgeCategory": "Executive Readout • Error Analysis, Confusion Costs, Stability & Final Decision",
  "heroSummary": "Interpreting model performance goes cleanly beyond ranking scalars—auditing **where** mistakes happen (`Confusion Matrix, OOF Error Slices, Residual Tails`), checking **statistical vs practical significance** (`Fold ± Std`, `Confidence Intervals`), verifying **Probability Calibration**, and weighing **Operational Constraints (`Latency, Auditability, Drift`)** before signing off a champion!",
  "kpis": [
    {
      "label": "Error Forensics",
      "value": "Worst 20 OOF Rows",
      "sub": "Finds label bugs & biases"
    },
    {
      "label": "Slice Audit",
      "value": "Subgroup Parity",
      "sub": "Rural vs Urban / Age tiers"
    },
    {
      "label": "Significance",
      "value": "Mean ± CI vs Noise",
      "sub": "Ignore +/-0.2% mirage"
    },
    {
      "label": "Release Check",
      "value": "Cost + SLA + Rules",
      "sub": "Holistic final go/no-go"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Interpreting Model Performance Mean After Benchmarks Finish?",
      "body": "Raw numbers (`AUC = 0.89`, `RMSE = 4.2`) never explain *why* failures happen or *whether* a model is safe! Interpreting performance means dissecting OOF predictions through: 1) **Confusion / Error Matrix (`FP vs FN costs`)**; 2) **Subgroup Slice Auditing (`accuracy per region, age, product`)**; 3) **Inspection of Highest-Loss Individual Misses (`often uncovers dirty labels or missing features!`)**; 4) **Uncertainty (`CV ± Std`, binomial SE) & SLA Readiness**."
    },
    {
      "heading": "Why Is 'Auditing the Top 20 Worst Out-Of-Fold Mistakes' the Highest-ROI Habit in ML?",
      "body": "Looking manually at the 20 test/OOF rows where your champion felt `99%` confident yet missed spectacularly almost ALWAYS surfaces actionable breakthroughs (`broken currency commas, corrupted sensor units, swapped Yes/No codes in 1 clinic, or exact missing interaction variable!`)."
    },
    {
      "heading": "How Do We Judge Whether a `+0.6%` Benchmark Gain Actually Deserves Deployment Complexity?",
      "body": "Compute 1) **Confidence Width / Fold Std** (`if ± Std = 1.5%`, `+0.6%` sits well inside sampling variation); 2) **Dollar / Risk Impact** (`if +0.6% at 10M daily txns prevents ₹4Cr fraud -> huge ROI! vs 200 monthly forms -> irrelevant!`); 3) **Maintenance & Latency Overhead**."
    },
    {
      "heading": "When Must a High-Scoring Model Still Fail Release Sign-Off?",
      "body": "1) Severe failure on one protected or rural slice (`89% overall hiding 54% failure on District B!`); 2) Overconfident uncalibrated probabilities breaking downstream expected-value payouts; 3) Unexplainable opaque architecture violating strict regulatory policy; 4) Heavy degradation on Out-Of-Time latest month!"
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Post-Game Film Review (`Inspect Worst Misses`)",
      "text": "Athletes don't just stare at final scoreboard (`87%`); watching clips of their 10 worst plays immediately reveals exact blind spots fixable before the next tournament!"
    },
    {
      "icon": "🔬",
      "title": "Average Room Temperature Fallacy (`Error Slicing`)",
      "text": "Having your head in an oven (`120°F`) and feet in ice (`20°F`) averages `70°F` comfort (`89% aggregate accuracy`)—Error Slicing exposes hidden localized collapses!"
    },
    {
      "icon": "🚦",
      "title": "Four-Light Release Gate (`Score · Stability · Slice · SLA`)",
      "text": "Only turn Launch Green when Score beats Baseline, Fold Std stays tight, Subgroup slices hold above floors, AND Latency/Explainability meet SLA!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Diagnostic Lens",
      "Questions Answered",
      "Concrete Warning Red Flag"
    ],
    "rows": [
      [
        "Confusion / Cost Breakdown",
        "Are misses False Positives or costly False Negatives?",
        "High Accuracy (`92%`) paired with `40%` missed critical Positives (`low Recall`)"
      ],
      [
        "Worst OOF Error Audit",
        "Are errors irreducible overlaps OR broken data quirks?",
        "`7/20` top errors share corrupted `-1` age or inverted branch tags!"
      ],
      [
        "Subgroup Slice Telemetry",
        "Does performance hold fairly across segments/regions/tiers?",
        "`Urban = 94%` masking `Rural = 58%` failure!"
      ],
      [
        "Confidence & Calibration",
        "Do predicted `p = 0.80` actually verify positive ~80% of the time?",
        "Sigmoidal extremes (`Log-Loss` spikes) or `+0.4%` CV tie framed falsely as breakthrough"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Error Analysis / Worst-Misses Review",
      "definition": "Manual inspection of `15–30` out-of-fold examples incurring maximum loss (`|y - p_hat|` or `Log-Loss`) to categorize fixable vs irreducible causes.",
      "relevance": "Routinely drives +5%–15% feature engineering breakthroughs faster than blind algorithm swapping!"
    },
    {
      "term": "Slice-Based Evaluation (`Subgroup Parity`)",
      "definition": "Stratifying final validation accuracy/F1/RMSE cleanly across demographic, geographic, and device cohorts.",
      "relevance": "Prevents silent minority-group harm & localized product failure."
    },
    {
      "term": "Statistical vs Practical Significance",
      "definition": "Distinguishing mathematically detectable differences (`on 1M rows +0.05% can hit p<0.01`) from practically worthwhile business complexity.",
      "relevance": "Protects engineering velocity from pointless micro-optimizations."
    },
    {
      "term": "Deployment Readiness Matrix",
      "definition": "Holistic sign-off combining Accuracy/AUC, Calibration, Worst-Slice floor, Latency ms, Explainability, and Drift resilience.",
      "relevance": "Bridges Jupyter metrics cleanly to real production operations."
    }
  ],
  "studioMode": "decision",
  "formulas": [
    {
      "name": "Individual Sample Confidence Error Audit",
      "equation": "Sample_Loss_i = -( y_i log(p_hat_i) + (1 - y_i) log(1 - p_hat_i) )  ->  Inspect Top-20 argmax(Sample_Loss)!",
      "notes": "Sorting CV OOF rows by descending `Sample_Loss_i` spotlights worst mistakes instantly!"
    },
    {
      "name": "95% Confidence Interval on Single Holdout Accuracy",
      "equation": "CI_95 ≈ p_hat  ±  1.96 * sqrt( p_hat * (1 - p_hat) / N_test )",
      "notes": "On `N_test=200` at `85%`, uncertainty equals `±4.9%` (`80.1% .. 89.9%`)—never fight over `0.5%` on tiny holdouts!"
    },
    {
      "name": "Subgroup Worst-Slice Floor Gate",
      "equation": "Deploy iff:  min_{segment g} Metric(Segment_g) >= Floor_SLA   (No collapsed cohort!)",
      "notes": "Protects equitable quality across stores, clinics, and user devices."
    },
    {
      "name": "Calibration Error Check (ECE Intuition)",
      "equation": "ECE = Sum_{bin m} ( |B_m| / N ) * | Acc(B_m) - Avg_Confidence(B_m) |",
      "notes": "Measures average absolute gap between predicted probability confidence and observed outcome frequency."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Hospital Triage Audit",
      "title": "Inspecting Top-20 Worst OOF Misses Uncovered `°F` vs `°C` Mixing!",
      "detail": "Sorting OOF Log-Loss revealed 14 worst misses shared `Temperature = 37` (`Celsius` inside a `98.6°F` hospital form!)—normalizing units jumped Test F1 `+9%` overnight!"
    },
    {
      "location": "Bengaluru FinTech Loan Audit",
      "title": "Slice Check Caught `Self-Employed` Tier Failing Silently (`64%` vs `91%` Salaried)",
      "detail": "Overall `88%` looked stellar until slice inspection exposed massive under-coverage for self-employed bank statements (`re-weighted training + targeted features fixed cleanly!`)."
    },
    {
      "location": "Chennai Ad Bidding Scale",
      "title": "Statistical `p < 0.001` (`+0.08%` AUC) Rejected Under Complexity Check",
      "detail": "On 2M ad logs, `+0.08%` passed `p<0.001` statistically yet demanded 15x RAM (`rejected by Practical Utility matrix`)."
    },
    {
      "location": "Executive Policy Sign-Off",
      "title": "Confidence Interval Framing Stopped Premature Model Churn",
      "detail": "Showing `86.2% ± 3.1%` vs `85.5% ± 3.2%` visually proved both matched cleanly within `N=400` test uncertainty."
    }
  ],
  "pitfalls": [
    "Celebrating aggregate `90%` Accuracy without slicing cohorts by region, gender, tier, or age (`masking silent group failures!`).",
    "Claiming `+0.5%` superiority on `N_test = 100` (`where 1.96 * SE already spans ±7%!`).",
    "Ignoring `Top-K Worst OOF Misses` (`wasting weeks tuning hyperparameters instead of spotting dirty input units or inverted labels!`).",
    "Treating Statistical Significance (`low p-value` on 10M rows) as identical to Business Worthiness."
  ],
  "bestPractices": [
    "Always compute **`± 1.96 * SE`** (`or CV ± Std`) right next to every single Test accuracy reported.",
    "Sort **OOF samples by largest Error (`|y - y_hat|` or `Log-Loss`)** and inspect top 20 manually in EVERY project!",
    "Break metrics down cleanly across **Subgroup Slices** (`check min(slice_score)`) + **Confusion Matrix counts**.",
    "Apply a **4-Light Release Check**: Score Lift + Stability/SE + Worst-Slice Parity + Operational Latency/Explainability."
  ],
  "hintPrompt": "Inside the Production Decision Matrix Studio below, toggle `Bank Credit Approval` -> `Ad-Click Engine` -> `Offline Fraud Batch Audit` to see how Latency, Auditability, and Accuracy criteria pick distinct final winners cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With `N_test = 160` untouched samples and `Test Accuracy = 85.0%` (`1.96 * SE ≈ ±5.5%`), Model B (`ensemble`) scores `86.2%` vs Model A (`Logistic`) `85.0%`. How should you interpret that `+1.2%` edge?",
      "options": [
        {
          "label": "A",
          "text": "Inside `±5.5%` binomial uncertainty (`86.2%` and `85.0%` overlap comfortably statistically—prefer faster/simpler Logistic unless larger CV/OOF proves consistent gains across folds!)."
        },
        {
          "label": "B",
          "text": "Mathematical proof that Model B is guaranteed strictly better permanently."
        },
        {
          "label": "C",
          "text": "Model A has `High Bias` requiring `5,000` tree ensembles."
        },
        {
          "label": "D",
          "text": "Test set accuracy uncertainty is `0.0%` regardless of `N`."
        }
      ],
      "correct": "A",
      "explanation": "Understanding finite test confidence intervals prevents mistaking 2-sample random jitter for real algorithmic edge."
    },
    {
      "id": 2,
      "scenario": "Why does **Sorting CV OOF Rows by Highest Error** (`top 20 worst misses`) often unlock larger gains than running another 200 tuning combinations?",
      "options": [
        {
          "label": "A",
          "text": "Exposes real concrete bugs (`corrupted sensor units, inverted CSV labels, missing edge scenarios, broken missing-value flags`) invisible inside overall average accuracy!"
        },
        {
          "label": "B",
          "text": "Because deleting those 20 hardest rows from `X_test` inflates Test Accuracy safely."
        },
        {
          "label": "C",
          "text": "Because Log-Loss equals `0.0` once top misses are printed."
        },
        {
          "label": "D",
          "text": "Because sorting permutes `X_train`."
        }
      ],
      "correct": "A",
      "explanation": "Direct qualitative error analysis pinpoints high-leverage data fixes and missing features immediately."
    }
  ],
  "labFileName": "interpreting_model_performance_lab.py",
  "teacherNote": "An exceptional ML engineer treats metrics as **clues, never blind trophies**! Print your Confidence Intervals, inspect your **20 Worst OOF Misses** by hand, check **Worst Subgroup Slices**, and match operational latency & auditability before declaring a champion."
};

export default function Topic8() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
