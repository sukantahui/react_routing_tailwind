import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic3_files/ml_applications_in_healthcare_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "ML applications in healthcare",
  "badgeCategory": "Clinical & Medical AI • Cost-Asymmetric Triage, Calibration & Hospital Shift",
  "heroSummary": "Healthcare ML balances extreme **False Negative safety stakes (`missed sepsis or cancer`)** against **Clinician Alert Fatigue (`excess false alarms`)**, demanding **multi-hospital external validation**, **Zero treatment-leakage**, and **Decision Curve Net Benefit**.",
  "kpis": [
    {
      "label": "Cost Skew",
      "value": "C_FN >> C_FP",
      "sub": "Use F2 / High Sensitivity"
    },
    {
      "label": "Validation",
      "value": "Site + Time Split",
      "sub": "Single-ward CV fails!"
    },
    {
      "label": "Calibration",
      "value": "Decision Curve",
      "sub": "Net Clinical Benefit"
    },
    {
      "label": "Governance",
      "value": "Clinician Assists",
      "sub": "Advisory, never autopilot"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Clinical Tasks Benefit From Disciplined ML Triage?",
      "body": "ML aids early sepsis prediction in ICU vitals, radiology priority queues (`flagging urgent scans first`), hospital bed/readmission scheduling, and diabetic retinopathy screening.",
      "bulletPoints": [
        "Triage prioritization (`order critical scans within 5 mins`)",
        "Early warning scores (`MEWS/qSOFA + temporal lab slopes`)",
        "Resource planning (`ICU length of stay quantiles`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Accuracy & Treatment Leakage Endanger Patients",
      "body": "Training on whether blood cultures or IV antibiotics were ordered predicts **existing clinician suspicion**, not hidden onset! Meanwhile, models trained on Scanner A fail silently on Scanner B at a rural clinic.",
      "bulletPoints": [
        "Treatment-Order Leakage fails during real pre-diagnostic screening",
        "Alert Fatigue (`90% false alarms`) makes nurses mute monitors completely",
        "Under-represented patient demographics skew risk cutoffs"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Hospital-Grouped Splits & Calibration Curves Ensure Safety",
      "body": "Split cleanly by **Patient_ID** (never put Tuesday & Wednesday vitals of one patient into Train & Test!), test across held-out Hospitals, and plot Clinical Calibration & Net Benefit curves."
    },
    {
      "tag": "WHEN",
      "heading": "When Simple Explainable Scores Beat Deep Ensembles in Wards",
      "body": "If an interpretable Logistic/Risk-Point table achieves equivalent CV Net Benefit within 1 SE, physicians can inspect vitals (`Lactate > 2.2, HR > 110`) immediately under emergency stress."
    }
  ],
  "metaphors": [
    {
      "title": "Smoke Alarm vs Boy Who Cried Wolf",
      "text": "Too insensitive (`misses fires` = high FN harm); buzzing every burnt toast (`alert fatigue` = nurses unplug battery). F2-score + Precision@Sensitivity=85% tunes the sweet spot."
    },
    {
      "title": "Transferring Across Hospital Scanners",
      "text": "Training on Mumbai tertiary private ICU data doesn't guarantee calibration on district hospital clinics without external site validation."
    }
  ],
  "comparisonTable": {
    "title": "Clinical ML Evaluation & Safety Safeguards",
    "headers": [
      "Design Layer",
      "Unsafe Shortcut",
      "Clinical ML Standard"
    ],
    "rows": [
      [
        "Dataset Split",
        "Random row split across visits",
        "GroupSplit(Patient_ID) + External Hospital Holdout"
      ],
      [
        "Features",
        "All EHR rows up to discharge",
        "Strict Pre-Order vitals prior to clinical suspicion"
      ],
      [
        "Metric",
        "Overall Accuracy / Unchecked AUC",
        "Sensitivity @ Fixed PPV, F2-Score & Brier Calibration"
      ],
      [
        "Role",
        "Autonomous diagnosis override",
        "Advisory triage alert with vitals driver attribution"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Treatment Leakage",
      "definition": "Input reflects a doctor's intervention triggered because diagnosis already occurred.",
      "relevance": "Collapses prospective screening utility."
    },
    {
      "term": "Alert Fatigue",
      "definition": "Clinicians ignoring alarms when False Positive rate overwhelms busy ward capacity.",
      "relevance": "Must cap alerts per bed-shift."
    },
    {
      "term": "External Validation",
      "definition": "Testing fitted pipeline on untouched hospitals with distinct hardware & patient demographics.",
      "relevance": "Detects site/scanner shortcut overfitting."
    },
    {
      "term": "Net Clinical Benefit",
      "definition": "Decision curve score balancing True Positives weighted against False Positive harm at threshold pt.",
      "relevance": "Connects probabilities directly to bedside value."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Clinical Net Benefit (Vickers)",
      "equation": "NetBenefit(pt) = TP/N - (FP/N) * (pt / (1 - pt))",
      "note": "Compares model vs 'Treat All' and 'Treat None' across decision thresholds pt."
    },
    {
      "name": "Recall-Heavy F2 Score",
      "equation": "F2 = (5 * Precision * Recall) / (4 * Precision + Recall)",
      "note": "Weights missed diagnosis (FN) 4x heavier than extra diagnostic lab checks (FP)."
    }
  ],
  "caseStudies": [
    {
      "domain": "ICU Early Sepsis Alert",
      "title": "Eliminating Antibiotic-Order Shortcuts From EHR Logs",
      "detail": "Removing post-order pharmacy codes reduced validation AUC from 0.92 to 0.81—reflecting genuine 4-hour earlier vitals foresight.",
      "outcome": "Physicians received 4-hour advance warnings with 42% PPV cleanly."
    },
    {
      "domain": "Chest X-Ray Screening Triage",
      "title": "Scanner Watermark Shortcut Uncovered by External Hospital Holdout",
      "detail": "A classifier hit 97% AUC inside Hospital A by subtly memorizing portable-bed ICU scanner headers instead of lung pathology.",
      "outcome": "External Hospital B holdout exposed the bias upfront before patient deployment."
    }
  ],
  "pitfalls": [
    "Splitting multiple ICU timestamps of one patient across Train and Test.",
    "Deploying unverified single-hospital models into distinct community clinics.",
    "Driving Precision below 10% (`19 false alarms per true case`), inducing Alert Fatigue."
  ],
  "bestPractices": [
    "Enforce Patient_ID Group splits + Multi-Site External Validation.",
    "Inspect feature importance & saliency for medical plausibility (`no scanner text`).",
    "Check calibration separately across age, sex, and rural/urban subgroups."
  ],
  "hintPrompt": "Switch the Workflow Studio to `Healthcare (ICU Triage)` and compare Clinical Net Benefit against naive `Treat All` / Accuracy traps!",
  "diagnosticQuestions": [
    {
      "id": "t3_d1",
      "scenario": "With N=1000 patients and risk threshold pt=0.20, a model yields TP=40 and FP=80. What is Clinical Net Benefit?",
      "options": [
        {
          "label": "A",
          "text": "0.040 - 0.080 * (0.20/0.80) = +0.020"
        },
        {
          "label": "B",
          "text": "0.040 + 0.080 = 0.120"
        },
        {
          "label": "C",
          "text": "(40+80)/1000 = 0.12"
        },
        {
          "label": "D",
          "text": "40/80 = 0.50"
        }
      ],
      "correct": "A",
      "explanation": "NetBenefit = TP/N - (FP/N) * pt/(1-pt) = 0.04 - 0.08 * 0.25 = +0.020 positive net clinical utility."
    },
    {
      "id": "t3_d2",
      "scenario": "Why is Patient_ID Group splitting mandatory on EHR vitals tables?",
      "options": [
        {
          "label": "A",
          "text": "Hourly measurements of the same patient share baseline anatomy & labels—leaking identity if split randomly"
        },
        {
          "label": "B",
          "text": "Python Pandas requires integer IDs"
        },
        {
          "label": "C",
          "text": "Reduces memory RAM"
        },
        {
          "label": "D",
          "text": "Forces Decision Trees to use Gini"
        }
      ],
      "correct": "A",
      "explanation": "Patient overlap across train/test causes models to memorize patient signatures instead of disease biomarkers."
    }
  ],
  "labFileName": "ml_applications_in_healthcare_lab.py",
  "teacherNote": "In medicine, false confidence kills twice: once via missed illness, and again via alarm-fatigued staff ignoring noisy alerts. Demand Patient-Group splits, external site tests, and calibrated probabilities."
};

export default function Topic3() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
