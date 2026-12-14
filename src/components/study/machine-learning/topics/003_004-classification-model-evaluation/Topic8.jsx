import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic8_files/precision_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Precision",
  "badgeCategory": "Alert Purity • Positive Predictive Value & Alarm Trustworthiness",
  "heroSummary": "Precision (Positive Predictive Value) answers one razor-sharp question: 'Whenever my classifier actually raises a Positive alarm (`Predicted = 1`), what percentage of those alarms are genuinely right (`TP / (TP + FP)`)?' It directly governs Spam filters, recommendations, and high-cost manual investigations.",
  "kpis": [
    {
      "label": "Core Formula",
      "value": "TP / (TP + FP)",
      "sub": "Correct / Total Predicted Pos"
    },
    {
      "label": "Clinical Synonym",
      "value": "PPV (Pos Predictive Value)",
      "sub": "P(Actual=1 | Pred=1)"
    },
    {
      "label": "False Ratio Link",
      "value": "1 − Precision = FDR",
      "sub": "False Discovery Rate"
    },
    {
      "label": "Priority Domains",
      "value": "Spam, Legal, Ads, Recs",
      "sub": "Where FP hurts heavily"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Precision?",
      "body": "Precision measures the purity/reliability of positive predictions: dividing True Positives (`TP`) by ALL cases flagged Positive (`TP + FP`), reading strictly vertically down the `Predicted = 1` column!"
    },
    {
      "heading": "Why Can't Precision Alone Tell the Whole Story?",
      "body": "Notice a lazy trick: flag ONLY ONE ultra-obvious super-spam email (`TP = 1, FP = 0`) and let 999 scams enter Inbox (`FN = 999`) -> your Precision prints **100.0%** (`1/1`) while catching `0.1%` Recall! Always verify Recall alongside Precision."
    },
    {
      "heading": "How Do We Boost Precision & Spot Trade-Offs?",
      "body": "Raise decision threshold `τ` (demanding stronger evidence before predicting `1`) so borderline False Positives fall back into `0`—or improve discriminating features. Watch Recall closely so catching true cases doesn't collapse!"
    },
    {
      "heading": "When Is High Precision Non-Negotiable?",
      "body": "Use high Precision targets (`>= 95–99%`) in Email Spam detection (never junk client invoices), Kids Safe Content Filtering (never pass bad videos), Search Engine Page-1 relevance, and automated account suspension."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Sniper Accuracy Over Every Shot Fired",
      "text": "Precision asks strictly: out of the bullets you ACTUALLY fired (`TP + FP`), how many hit real targets (`TP`)—ignoring targets you stayed silent on!"
    },
    {
      "icon": "⚖️",
      "title": "Courtroom Proof 'Beyond Reasonable Doubt'",
      "text": "Convicting only when extremely certain keeps innocent False Positives (`FP`) near zero -> maximizing verdict Precision!"
    },
    {
      "icon": "🧺",
      "title": "Purity of Harvested Mango Basket",
      "text": "If 18/20 fruits inside your `'Ripe'` basket are actually ripe (`TP=18, FP=2`), Precision = 90%—even if 50 ripe mangoes stayed unpicked on the tree!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric",
      "Denominator",
      "Conditional Probability View",
      "Can High Score Fake Quality Alone?"
    ],
    "rows": [
      [
        "Precision (PPV)",
        "Predicted Positives (TP + FP)",
        "P(Actual=1 | Pred=1)",
        "Yes! Predict 1 ultra-safe case (TP=1,FP=0) -> 100%!"
      ],
      [
        "Recall (TPR)",
        "Actual Positives (TP + FN)",
        "P(Pred=1 | Actual=1)",
        "Yes! Predict EVERYONE Pos -> 100%!"
      ],
      [
        "F1-Score",
        "Harmonic Blend (TP, FP, FN)",
        "Balances Precision & Recall",
        "Harder to cheat—collapses near min(P, R)!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Positive Predictive Value (PPV)",
      "definition": "Epidemiological/medical exact synonym for Precision (`TP/(TP+FP)`).",
      "relevance": "Depends heavily on underlying disease prevalence!"
    },
    {
      "term": "Predicted Positive Column",
      "definition": "Sum `TP + FP` of all records labeled `1` by the classifier.",
      "relevance": "Precision denominator!"
    },
    {
      "term": "Precision@K",
      "definition": "Fraction of relevant items among top K ranked predictions (e.g. Google Page 1 Top 10).",
      "relevance": "Standard ranking metric in search & e-commerce."
    },
    {
      "term": "Zero-Division Undefined (`0/0`)",
      "definition": "Occurs when model outputs zero positive alerts (`TP=0, FP=0`).",
      "relevance": "Configure `precision_score(..., zero_division=0)` cleanly."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Precision Definition",
      "equation": "Precision = TP / (TP + FP) = P(Actual = 1 | Predicted = 1)",
      "notes": "Directly drops as False Positives (FP) rise."
    },
    {
      "name": "Relationship With False Discovery Rate",
      "equation": "Precision + FDR = 1.000   ⇒   FDR = FP / (TP + FP)",
      "notes": "Precision = 85% means 15% of alerts are wasted False Discoveries."
    },
    {
      "name": "Bayes Prevalence Dependence Formula",
      "equation": "PPV = [Sens · Prev] / [Sens · Prev + (1 − Spec) · (1 − Prev)]",
      "notes": "Unlike Sensitivity & Specificity, Precision (`PPV`) shifts dramatically if class prevalence changes!"
    },
    {
      "name": "Sklearn Multi-Class Macro vs Weighted Precision",
      "equation": "Macro = (1/K) Σ P_k   |   Weighted = Σ (Support_k / N) · P_k",
      "notes": "Macro treats tiny rare classes equally; Weighted reflects dataset dominance."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Catalog Search",
      "title": "Precision@5 Driving Checkout Clicks",
      "detail": "Showcasing top 5 laptop results where 5/5 match user specs gives 100% Precision@5 even though 400 relevant laptops remain unseen on Page 2!"
    },
    {
      "location": "Barrackpore Tuition Fee Reminder",
      "title": "Never Accuse Paid Students (`FP = 0` Target)",
      "detail": "Flagging a student who already paid ₹8,000 fees causes embarrassment—Tuhina tuned cutoff `τ = 0.92` hitting `99.1%` Precision before sending overdue notices."
    },
    {
      "location": "Shyamnagar Medical Rapid Lab",
      "title": "Why Screening Precision Drops in Off-Season",
      "detail": "Notice how PPV equation falls from 65% in monsoon peak (`20%` prevalence) down to 16% in winter (`1%` prevalence) using the EXACT same test kit!"
    },
    {
      "location": "Ichapur Spam Inbox Shield",
      "title": "Tracking False Discovery Rate Weekly",
      "detail": "Keeping Precision > 98.5% ensured <1.5% of junked mail required user rescue."
    }
  ],
  "pitfalls": [
    "Dividing `TP` by `TP + FN` (Recall) when asked for Precision (`TP / (TP + FP)`)! Memory tip: `P`recision divides by `P`redicted Positives (`TP + FP`)!",
    "Reporting `100% Precision` achieved by tuning threshold so strictly high that `TP = 2` and `FN = 98`!",
    "Assuming Precision learned at 50/50 clinic validation holds identically at 1%-prevalence general screening (PPV drops sharply with lower prevalence!).",
    "Letting `zero_division` emit noisy RuntimeWarnings when models issue 0 positive predictions during sweeps."
  ],
  "bestPractices": [
    "Memorize the clean mnemonic: **P**recision = TP / **P**redicted Positives (`TP + FP`); **R**ecall = TP / **R**eal Positives (`TP + FN`).",
    "Always display `Recall` right alongside `Precision` (and plot Precision-Recall curves).",
    "Pass `zero_division=0` cleanly inside automated Python threshold loops.",
    "Prefer Precision@K when humans only inspect the top K ranked alerts per day."
  ],
  "hintPrompt": "Spot Sukanta Hui's effortless mnemonic: **P**recision divides by **P**redicted Positives (`TP+FP`); **R**ecall divides by **R**eal Actual Positives (`TP+FN`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A Spam detector places `80` real spam emails into Junk (`TP=80`) alongside `20` legitimate GST invoices (`FP=20`), while `10` spams reach Inbox (`FN=10`). What is Precision?",
      "options": [
        {
          "label": "A",
          "text": "80 / (80 + 20) = 80.0%"
        },
        {
          "label": "B",
          "text": "80 / (80 + 10) = 88.9%"
        },
        {
          "label": "C",
          "text": "20 / 100 = 20.0%"
        },
        {
          "label": "D",
          "text": "80 / 110 = 72.7%"
        }
      ],
      "correct": "A",
      "explanation": "Precision divides TP by total Predicted Positives `(TP + FP) = 80 + 20 = 100` -> `80%`."
    },
    {
      "id": 2,
      "scenario": "How can a tricky student cheat `100.0%` Precision (`1.00`) on almost any dataset, and which companion metric exposes the trick immediately?",
      "options": [
        {
          "label": "A",
          "text": "Raise cutoff so only 1 obvious sample gets predicted Positive (`TP=1, FP=0` -> 100% Precision); Recall collapses near 0% and exposes it!"
        },
        {
          "label": "B",
          "text": "Predict everyone Positive -> Accuracy exposes it"
        },
        {
          "label": "C",
          "text": "Set threshold τ=0.0 -> Specificity exposes it"
        },
        {
          "label": "D",
          "text": "Precision cannot reach 100% without 100% Accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Tiny ultra-confident predictions eliminate FP (`1/1=100%` Precision) at the expense of near-zero Recall."
    }
  ],
  "labFileName": "precision_lab.py",
  "teacherNote": "Have Mahima drill the **P**redicted vs **R**eal mnemonic once: **P**recision = TP / **P**redicted Positives (`TP+FP`); **R**ecall = TP / **R**eal Positives (`TP+FN`)—zero swaps ever again!"
};

export default function Topic8() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
