import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic5_files/false_positive_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "False Positive",
  "badgeCategory": "Type I Error • False Alarm Cost & Precision Penalty",
  "heroSummary": "A False Positive (FP)—also known as a Type I Error or False Alarm—occurs when reality is Negative (`Actual = 0`), yet the model falsely cries Positive (`Predicted = 1`). False Positives directly slash Precision (`TP/(TP+FP)`), waste investigation budgets, and punish applications like Spam filtering and Legal convictions.",
  "kpis": [
    {
      "label": "Condition",
      "value": "Actual=0 & Pred=1",
      "sub": "False alarm (Type I)"
    },
    {
      "label": "Sklearn Position",
      "value": "cm[0, 1]",
      "sub": "Top-right `[0,1]` matrix"
    },
    {
      "label": "Directly Punishes",
      "value": "Precision = TP/(TP+FP)",
      "sub": "FP rises -> Precision drops"
    },
    {
      "label": "ROC X-Axis",
      "value": "FPR = FP / (TN + FP)",
      "sub": "1 − Specificity"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a False Positive (FP)?",
      "body": "FP happens whenever an actually negative sample (`Actual = 0`) gets incorrectly flagged Positive (`Predicted = 1`)—like sending a legitimate job offer email to Spam, declining an honest shopper's UPI card, or wrongly alarming a healthy screening patient."
    },
    {
      "heading": "Why Is FP Called a 'Type I Error' and Why Does It Hurt?",
      "body": "In statistics, falsely rejecting a benign baseline null hypothesis (`Actual = Normal`) is Type I Error. Operational harm includes lost customer trust, alert fatigue (doctors/SOC engineers ignoring warnings when 90% are false), and wasted human audit costs (₹)."
    },
    {
      "heading": "How Do We Suppress False Positives Safely?",
      "body": "1) Raise probability cutoff threshold `τ` (e.g. `0.50 -> 0.85`). 2) Engineer cleaner negative discriminative features (like sender whitelist / Ham context). 3) Calibrate priors & remove data duplication exaggerating scores."
    },
    {
      "heading": "When Is Minimizing FP Higher Priority Than Minimizing FN?",
      "body": "Prioritize curbing FP (`High Precision / F0.5`) in Spam blocking (never junk real bills/interviews), courtroom conviction (`convicting an innocent`), YouTube copyright strikes, and high-friction auto-ban systems."
    }
  ],
  "metaphors": [
    {
      "icon": "🐺",
      "title": "The Boy Who Cried Wolf (Alert Fatigue)",
      "text": "When 9 out of 10 alerts are False Positives, security guards in Kolkata stop rushing when the real wolf arrives—turning FP overload into FN disasters!"
    },
    {
      "icon": "🚫",
      "title": "Locking an Honest Buyer Out at Billing",
      "text": "At ₹8,000 store checkout in Chandan Pukur, wrongly flagging Swadeep's card (`FP`) humiliates him and sends the sale straight to a competitor!"
    },
    {
      "icon": "🔔",
      "title": "Fire Drill From Burnt Toast",
      "text": "Smoke alarm blares when toast burns slightly (`Actual=Safe, Pred=Fire`). Raising smoke sensitivity threshold slightly fixes burnt-toast FPs cleanly!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Application",
      "Concrete False Positive Example",
      "Business / Human Consequence",
      "How We Fix FP"
    ],
    "rows": [
      [
        "Email Spam Filter",
        "Placement interview invite lands in Junk",
        "Student misses dream career call",
        "Raise threshold τ >= 0.85; optimize Precision"
      ],
      [
        "Legal Guilty Verdict",
        "Innocent defendant convicted",
        "Irreversible injustice",
        "Require overwhelming confidence threshold"
      ],
      [
        "Alert SOC Security",
        "Harmless software update flagged as malware",
        "Analysts waste 20 hrs/week chasing ghosts",
        "Whitelist hashes & improve features"
      ],
      [
        "Medical Biopsy",
        "Healthy patient sent for painful invasive surgery",
        "Psychological stress + surgical cost ₹40,000",
        "Two-stage confirmatory testing"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Type I Error (α Error)",
      "definition": "Formal statistical label for False Positive (`FP`).",
      "relevance": "Memory trick: 'Falsely Positive = Type I Alarm'."
    },
    {
      "term": "False Positive Rate (FPR)",
      "definition": "`FP / (TN + FP)` — fraction of Actual Negatives wrongly flagged.",
      "relevance": "Forms horizontal X-axis of every ROC curve."
    },
    {
      "term": "False Discovery Rate (FDR)",
      "definition": "`FP / (TP + FP) = 1 − Precision` — share of issued alerts that turn out wrong.",
      "relevance": "Directly measures alert waste!"
    },
    {
      "term": "Alert Fatigue",
      "definition": "Human operators ignoring warning systems flooded by high False Positives.",
      "relevance": "Crucial real-world operational cost of poor Precision."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Counting Formula",
      "equation": "FP = Σ_{i=1..N} I(y_true[i] == 0  AND  y_pred[i] == 1)",
      "notes": "In Python/NumPy: `np.sum((y_true == 0) & (y_pred == 1))`."
    },
    {
      "name": "False Positive Rate (FPR = Fall-Out)",
      "equation": "FPR = FP / (TN + FP) = 1 − Specificity",
      "notes": "Fraction of healthy/legit negatives disturbed by false alarms."
    },
    {
      "name": "False Discovery Rate (FDR)",
      "equation": "FDR = FP / (TP + FP) = 1 − Precision",
      "notes": "If Precision is 70%, then 30% of positive alerts are wasted False Positives!"
    },
    {
      "name": "FP Inflation Under Massive Skew",
      "equation": "Even small FPR = 5% on 10,000 Negatives produces FP = 500 alarms!",
      "notes": "Why `FPR = 5%` looks clean on ROC while crushing Precision on 1%-rare positives!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching SMS Filter",
      "title": "Why 3% FPR Still Flooded Support",
      "detail": "At 3% FPR across 50,000 daily messages (`N_neg = 49,000`), `0.03 × 49,000 = 1,470` valid notices hit Junk daily! Shifting threshold dropped FP to 45/day."
    },
    {
      "location": "Kolkata E-Commerce UPI Shield",
      "title": "Cost of Over-Blocking Honest Spenders",
      "detail": "Blocking 120 honest buyers (`FP=120`) cancelled ₹4,20,000 in weekend revenue—proving Precision & FPR limits belong inside production SLAs."
    },
    {
      "location": "Jadavpur Cancer Screening Wing",
      "title": "Secondary MRI Cuts FP Costs Before Biopsy",
      "detail": "Using cheap blood test (`Recall 95%`, tolerate moderate FP) followed by MRI confirmation slashed unnecessary invasive biopsies (`FP`) by 82%."
    },
    {
      "location": "Shyamnagar Factory Auto-Sorter",
      "title": "Good Mangoes Dumped in Scrap Bin",
      "detail": "Camera glare mimicked bruises (`FP`), wasting 8% Grade-A harvest until lighting calibration restored Specificity."
    }
  ],
  "pitfalls": [
    "Confusing `FPR = FP / (TN + FP)` (divides by Actual Negatives) with `FDR = FP / (TP + FP)` (`1 − Precision`, divides by Predicted Positives)!",
    "Assuming `FPR = 2%` means 'only 2% of alarms are false'—on rare 0.1% fraud, `2%` FPR causes >95% of alarms to be false!",
    "Raising `τ` carelessly to kill all FP (`FP = 0`) without noticing Recall dropped to 10%!",
    "Confusing Type I Error (`FP`) with Type II Error (`FN`)."
  ],
  "bestPractices": [
    "Keep BOTH metrics clear: **FPR (`FP/(TN+FP)`)** for background disturbance rate, and **Precision (`1-FDR`)** for alarm trustworthiness.",
    "Always inspect high-confidence False Positives (`max(probs[y_true==0])`) during error analysis.",
    "Optimize `F_{0.5}` or set strict minimum Precision floor (e.g. `>= 98%`) whenever FPs directly harm users.",
    "Pair cheap sensitive Stage-1 models with high-Precision Stage-2 checks."
  ],
  "hintPrompt": "Why can a model boasting `FPR = 1%` (`Specificity = 99%`) still leave `91%` of all fraud alerts WRONG when true fraud prevalence is `0.1%`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Among `10,000` UPI transactions, `10` are real fraud (catching all `10`, `TP=10`), and `9,990` are valid. If `FPR = 1%` (`FP ≈ 100`), what is the model's `Precision` and `FDR`?",
      "options": [
        {
          "label": "A",
          "text": "Precision = 10 / 110 ≈ 9.1%, meaning 90.9% (FDR) of positive alarms are False Positives despite 99% Specificity!"
        },
        {
          "label": "B",
          "text": "Precision = 99% because FPR is 1%"
        },
        {
          "label": "C",
          "text": "Precision = 100% because all 10 frauds were caught"
        },
        {
          "label": "D",
          "text": "FDR = 1%"
        }
      ],
      "correct": "A",
      "explanation": "Even 1% of 9,990 valid swipes produces ~100 false alarms swamping 10 true hits (`10/110 = 9.1%`)."
    },
    {
      "id": 2,
      "scenario": "In statistical testing and confusion matrices, what is another name for a False Positive (`Actual = 0, Pred = 1`)?",
      "options": [
        {
          "label": "A",
          "text": "Type I Error (False Alarm)"
        },
        {
          "label": "B",
          "text": "Type II Error (Miss)"
        },
        {
          "label": "C",
          "text": "Sensitivity"
        },
        {
          "label": "D",
          "text": "NPV"
        }
      ],
      "correct": "A",
      "explanation": "Type I = False Positive (alarm); Type II = False Negative (miss)."
    }
  ],
  "labFileName": "false_positive_lab.py",
  "teacherNote": "Use the Golden Decoder Trick with every beginner: the SECOND word (`Positive`/`Negative`) tells what the MODEL PREDICTED; the FIRST word (`True`/`False`) tells whether that prediction was CORRECT! So `False Positive` = predicted Positive (`1`), which was False (`Actual=0`)."
};

export default function Topic5() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
