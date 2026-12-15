import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic13_files/project_report_preparation_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import { questions } from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Project report preparation",
  "badgeCategory": "Stage 14 • IMRaD Engineering Structure, Reproducibility Appendix, Limitations & Ethics",
  "heroSummary": "A clean Project Report reads like a **defensible technical audit**—not a raw dump of Jupyter cells! Structure cleanly around **Executive Summary -> Problem & Data Spec -> Leak-Free Methodology -> Paired Baselines & Cost Metrics -> Error Analysis & Ethical Limitations -> Reproducible Run Guide**.",
  "kpis": [
    {
      "label": "Section 1",
      "value": "Exec Summary",
      "sub": "Impact & winner on Page 1!"
    },
    {
      "label": "Section 2–3",
      "value": "Data + Leak Audit",
      "sub": "Cutoff, Grain & Split assertions"
    },
    {
      "label": "Section 4–5",
      "value": "Paired Table + Errors",
      "sub": "Baselines, Profit, Worst Misses"
    },
    {
      "label": "Section 6",
      "value": "Model Card + Ethics",
      "sub": "Scope limits & DI parity!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Exact Sections Define a Distinction-Grade ML Project Report?",
      "body": "Organize logically: 1) **Executive Summary** (`decision, winner, business ROI in 1 paragraph`); 2) **Problem Charter & Observation Cutoff**; 3) **Dataset Provenance & Train-Only EDA Takeaways**; 4) **Split Integrity & Preprocessing Pipelines**; 5) **Paired Multi-Model Benchmarks (`CV ± SE`, `Latency`, `Threshold tau*`, `Sealed Test`)**; 6) **Interpretation, Worst-Error Audit, Ethics (`DI`) & Deployment Card**!",
      "bulletPoints": [
        "Lead with concrete findings upfront (`not after 8 pages of background theory!`)",
        "State negative findings & rejected leaky paths honestly (`builds massive reviewer trust!`)",
        "Include explicit `README / Reproducibility` run commands & random seeds"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'Chronological Diary' Reports (`Cell 1..Cell 50 Screenshots`) Fail Reviews",
      "body": "Reviewers & faculty grade reproducibility, methodological rigor, and critical thinking—not `'I tried 4 libraries and got 89%'` diary dumps filled with pasted verbose traceback logs and zero discussion of limitations or ethics!",
      "bulletPoints": [
        "Never hide limitations (`e.g. Reject Inference`, `2024 Cohort Scope`, `Small N=240 CI`)",
        "Report exact units, thresholds, random seeds, and library versions",
        "Cite exact observed experiment logs cleanly rather than vague hand-waving"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Self-Auditing Report Completeness Checklist Works",
      "body": "Before exporting PDF/Markdown, audit every section: Are Dummy/Rule floors printed? Are Split Zero-Overlap assertions verified? Are units identical across models? Is `Sealed Test` clearly separated from CV Tuning? Does Section 6 state concrete scope boundaries & `DI` parity?"
    },
    {
      "tag": "WHEN",
      "heading": "When Technical Appendices Separate Deep Code From Readable Body Narrative",
      "body": "Keep the main 6–10 page report crisp with takeaway tables & curated figures; push full hyperparameter search grids, raw environment pins (`requirements.txt`), & complete 25-feature tables neatly into Appendices!"
    }
  ],
  "metaphors": [
    {
      "title": "Architectural Structural Inspection Report vs Builders' Daily Diary",
      "text": "Inspectors never read `'Monday we bought cement, Tuesday it rained'`—they read exact load specs (`CV ± SE`), stress-test results (`Sealed Test`), material limits (`Scope Boundaries`), and emergency exits (`Fallback Rules`)!"
    },
    {
      "title": "Honest Limitations Turn Weaknesses Into Proof of Maturity",
      "text": "Writing `'Rejected-applicant outcomes unavailable (Selection Bias limit)'` earns instant respect in interviews instead of pretending perfection."
    }
  ],
  "comparisonTable": {
    "title": "Weak Student Notebook Dump vs Production Engineering Report",
    "headers": [
      "Report Quality Aspect",
      "Weak Notebook Printout",
      "Strong Engineering Report"
    ],
    "rows": [
      [
        "Opening Page",
        "Long Wikipedia summary of 'What is ML?'",
        "Crisp 1-paragraph **Exec Outcome, Profit Lift, & Champion Model**"
      ],
      [
        "Data Section",
        "Screenshots of raw `df.head()`",
        "Grain, Observation Cutoff, Null Policy, Split Assertions, & Provenance"
      ],
      [
        "Results Table",
        "Single raw Accuracy number (`0.88`)",
        "Paired `Dummy` + Challengers: `CV ± SE`, `Test`, `Profit/Cost`, `ms`, `DI`"
      ],
      [
        "Honesty & Close",
        "Stops right after accuracy printout",
        "**Error Taxonomy, Ethical/Bias Limits, Model Card, & Kill-Switch Plan**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Executive Summary",
      "definition": "Front-page standalone synthesis covering problem, winner, quantified lift over baseline, & deployment caveat.",
      "relevance": "Captures busy reviewers immediately."
    },
    {
      "term": "Ablation Study",
      "definition": "Isolating individual pipeline components (`e.g. Raw vs log1p+Z` or `With vs Without Leak Col`) to measure true contribution.",
      "relevance": "Proves engineering steps empirically."
    },
    {
      "term": "Model Card Appendix",
      "definition": "Formal closing summary of intended scope, forbidden applications, fairness audits, & retraining triggers.",
      "relevance": "Modern responsible AI standard."
    },
    {
      "term": "Reproducibility Spec",
      "definition": "Exact seeds, command execution line, dependency pins, & dataset commit/hash.",
      "relevance": "Lets evaluators reproduce exact decimals."
    }
  ],
  "studioMode": "communication",
  "formulas": [
    {
      "name": "Report Claim Verification Standard",
      "equation": "Every Numeric Claim = (Exact Metric + Unit + Sample N + Uncertainty/Baseline Context)",
      "note": "E.g., 'Sealed Test MAE = Rs 6.9L (vs Rs 14.8L Baseline, N=120, 2025 Holdout)'."
    },
    {
      "name": "Complete Report Gate Score",
      "equation": "Completeness = Sum( Charter, Split_Assert, Baseline, Paired_CV_SE, Test_Once, Errors, Ethics )",
      "note": "Missing any single gate leaves vulnerabilities open during live viva defense!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Academic Capstone Gold Standard",
      "title": "Adding 'Ablation Fixing Leak 0.99 -> Honest 0.81' Won Top Viva Distinction",
      "detail": "Rather than hiding an early leakage discovery, report cleanly documented catching & scrubbing `stamp_duty` during Stage 4 EDA.",
      "outcome": "Examiners praised genuine engineering honesty & methodology over shiny fake 99% peers."
    },
    {
      "domain": "Corporate Internal Design Doc",
      "title": "One-Page Executive Summary Accelerated Infrastructure Sign-Off",
      "detail": "Summarized `+₹3.8L` test profit, `<1ms` latency, `DI=0.89`, and fallback heuristic on Page 1.",
      "outcome": "Eliminated back-and-forth clarifications during deployment review."
    }
  ],
  "pitfalls": [
    "Pasting raw `df.info()` or 4-page terminal stack traces verbatim into main text.",
    "Writing long generic definitions of `'What is Decision Tree'` instead of specific project design choices.",
    "Omitting Error Analysis, Negative Results, Latency SLAs, & Ethical Limitations."
  ],
  "bestPractices": [
    "Follow clean engineering structure: Exec Summary -> Charter -> Data/Split Audit -> Paired Benchmarks -> Interpretation & Ethics -> Reproducibility.",
    "Document ablations transparently (`what changed between baseline and tuned pipeline?`).",
    "Include an explicit **Release & Monitoring Checklist + Model Card** closing page."
  ],
  "hintPrompt": "Switch Communication Studio to `Academic Viva / Report Structure` and run Topic 13's pure-Python Automated Report Completeness & Consistency Checker!",
  "diagnosticQuestions": [
    {
      "id": "mp13_d1",
      "scenario": "Why do senior reviewers trust a project report MORE when it documents catching and fixing an early Target Leak (`dropping fake 98% AUC cleanly to honest 83%`)?",
      "options": [
        {
          "label": "A",
          "text": "Demonstrates genuine scientific skepticism, causal timestamp awareness, & rigorous error diagnostics (`rare in toy projects!`)"
        },
        {
          "label": "B",
          "text": "Because 83% mathematically guarantees larger `L2`"
        },
        {
          "label": "C",
          "text": "Because Target Leakage fixes missing data"
        },
        {
          "label": "D",
          "text": "To shorten the report page count"
        }
      ],
      "correct": "A",
      "explanation": "Transparent error discovery and rigorous remediation prove authentic ML engineering mastery."
    },
    {
      "id": "mp13_d2",
      "scenario": "What critical rule governs Page 1 (`Executive Summary`) of any ML engineering report?",
      "options": [
        {
          "label": "A",
          "text": "State crisp Problem, Champion vs Baseline Impact (`in real units & ± CI`), Fairness/SLA status, & Key Limit right up front!"
        },
        {
          "label": "B",
          "text": "Provide 3 pages explaining Bayes' Theorem history from 1763"
        },
        {
          "label": "C",
          "text": "List every `import numpy` line verbatim"
        },
        {
          "label": "D",
          "text": "Keep final metrics secret until Page 18"
        }
      ],
      "correct": "A",
      "explanation": "Executive summaries lead with validated conclusions, quantified business impact, and scope clarity."
    }
  ],
  "labFileName": "project_report_preparation_lab.py",
  "teacherNote": "Write reports for busy engineers and graders: put your validated impact upfront on Page 1, prove leak-free splits explicitly, verify every claim with exact units + baseline comparison, and close candidly with Errors, Ethics, & Model Card limits."
};

export default function Topic13() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
