import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic16_files/responsible_use_of_machine_learning_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import { questions } from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Responsible use of Machine Learning",
  "badgeCategory": "ML Governance & MLOps • Shadow Deployment, PSI Drift, Model Cards, Recourse & Kill-Switch",
  "heroSummary": "Responsible Machine Learning transforms static ethical ideals into **enforceable production engineering**: **Model Cards**, **Shadow Canary Launches**, **Automated PSI Covariate + Concept Drift Monitors**, **Human-in-the-Loop Escalation**, and **Tested Fallback Kill-Switches**.",
  "kpis": [
    {
      "label": "Documentation",
      "value": "Model Cards",
      "sub": "Scope & forbidden domains"
    },
    {
      "label": "Launch Gate",
      "value": "Shadow + Canary",
      "sub": "Prove live parity risk-free"
    },
    {
      "label": "Live Telemetry",
      "value": "PSI + Calibration",
      "sub": "Catch silent drift early"
    },
    {
      "label": "Safety Net",
      "value": "Human + Kill-Switch",
      "sub": "Instant rule fallback!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Engineering Controls Operationalize Responsible ML Post-Launch?",
      "body": "Shipping `.pkl` weights marks Day 1 of responsibility—not the finish line! Responsible ML spans **Transparent Model Cards**, **Shadow Mode Certification**, **Continuous Feature PSI & Subgroup Fairness Monitors**, **Contestability/Recourse Workflows**, and **One-Click Fallback Kill-Switches**.",
      "bulletPoints": [
        "Model Cards restrict accidental off-label reuse (`e.g. adult model on children`)",
        "Canary rollout checks live API latency, schema contracts, and prediction histograms",
        "Circuit breaker auto-reverts to crisp heuristic rules if PSI or nulls spike"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Models Degrade Silently in Production (`Covariate vs Concept Drift`)",
      "body": "Software bugs throw 500 HTTP crashes loudly; ML models keep returning smooth `200 OK` HTTP payloads (`0.82 confidence`) even while inflation, sensor grime, or new user behavior renders predictions wildly wrong!",
      "bulletPoints": [
        "Covariate Drift (`P(X)` shifts): incoming incomes/ages move outside training bands (`PSI > 0.25`)",
        "Concept Drift (`P(Y|X)` flips): post-policy change alters how old features relate to default/churn",
        "Automation Bias: tired human reviewers approving garbage ML flags blindly"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Governance Pipelines Monitor, Alert, Escalate & Roll Back",
      "body": "Log input distributions & scores continuously -> trigger **PSI Warning (`> 0.10..0.25`)** for scheduled retrain -> trigger **Circuit Breaker Escalation (`> 0.25` or Brier spike)** routing borderline cases straight to human operators + baseline rule engines!"
    },
    {
      "tag": "WHEN",
      "heading": "When Human-in-the-Loop Intervention & Emergency Rollback Must Fire",
      "body": "Never hesitate to trip the **Kill-Switch** during sudden external shocks (`pandemics, regulatory resets, upstream API nulls`). A rock-solid simple fallback rule outperforms a hallucinating drifted model every time."
    }
  ],
  "metaphors": [
    {
      "title": "Airplane Black-Box + Autopilot Disengage Switch",
      "text": "Pilots rely smoothly on autopilot while airspeed sensors match reality—yet clean cockpit alerts & instant manual disengage prevent silent stall crashes!"
    },
    {
      "title": "Pharmaceutical Expiration & Scope Label",
      "text": "A Model Card acts like medicine dosage instructions: clear intended population, validated date window, side-effect warnings (`subgroup variance`), and forbidden uses."
    }
  ],
  "comparisonTable": {
    "title": "Production ML Drift Failures & Responsible Operational Controls",
    "headers": [
      "Operational Risk",
      "Early Symptom",
      "Automated Responsible Control"
    ],
    "rows": [
      [
        "Schema / Upstream Bug",
        "Sudden `null_rate` jump or negative age",
        "Pydantic Data Contract fails closed -> fallback rule"
      ],
      [
        "Covariate Drift (`P(X)`)",
        "Feature PSI rises past `0.25` cleanly",
        "Schedule temporal refresh + verify OOT holdout"
      ],
      [
        "Concept Drift (`P(Y|X)`)",
        "Rolling F1 & Brier score degrade post-label lag",
        "Retrain on recency-weighted window + audit feature shift"
      ],
      [
        "Fairness Erosion",
        "Live Subgroup `DI < 0.80` or `ΔTPR` widens",
        "Throttle automation + Human Equity Review"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Model Card",
      "definition": "Standardized governance dossier stating intended scope, training/test data dates, subgroup metrics, & prohibited uses.",
      "relevance": "Stops reckless off-label model adoption."
    },
    {
      "term": "Population Stability Index (PSI)",
      "definition": "Symmetric KL-style divergence tracking how live feature distributions diverge from training quantiles.",
      "relevance": "Detects covariate drift instantly before labels arrive."
    },
    {
      "term": "Human-in-the-Loop (HITL)",
      "definition": "System architecture keeping accountable human experts reviewing uncertain, high-stakes, or disputed predictions.",
      "relevance": "Balances automation speed with ethical judgment."
    },
    {
      "term": "ML Circuit Breaker (Kill-Switch)",
      "definition": "Tested automated fallback routing inference back to safe rule baselines whenever schema or drift breaches limits.",
      "relevance": "Guarantees resilience during emergencies."
    }
  ],
  "studioMode": "lifecycle",
  "formulas": [
    {
      "name": "PSI Drift Monitor Alert Policy",
      "equation": "PSI < 0.10: Green | 0.10 <= PSI < 0.25: Amber Watch | PSI >= 0.25: Red Retrain/Audit",
      "note": "Evaluated weekly across top-5 permutation drivers and predicted score bins."
    },
    {
      "name": "Calibrated Brier Drift Check",
      "equation": "Brier = mean( (p_hat_i - y_i)^2 )",
      "note": "Spikes instantaneously when Concept Drift breaks probability calibration!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Digital Micro-Lending Startup",
      "title": "Kill-Switch Saved Default Portfolio During Unexpected Regional Flood Shock",
      "detail": "Monthly PSI monitor tripped `0.42` within 72 hours of sudden agricultural disruption; circuit breaker auto-routed borderline scores to human forbearance officers.",
      "outcome": "Avoided blind automated harsh credit penalties during disaster recovery."
    },
    {
      "domain": "E-Commerce Fraud Engine",
      "title": "Shadow Mode Uncovered Silent Currency-Unit Conversion Mismatch",
      "detail": "Before turning on live auto-declines, shadow deployment caught Paise vs Rupees `100x` scale discrepancy in one microservice payload.",
      "outcome": "Zero innocent shoppers blocked (`0%` customer fallout during cutover!)."
    }
  ],
  "pitfalls": [
    "Re-using a clean adult metropolitan classifier on undocumented new youth or rural verticals (`Model Card violation`).",
    "Shipping models without testing upstream `NaN`/missing schema contracts or fallback rule behavior.",
    "Blindly scheduling automatic auto-retrain loops on noisy unverified live logs (`feedback poisoning`)."
  ],
  "bestPractices": [
    "Maintain a concise **Model Card**, automated **PSI/Null Alerts**, **Human Appeal Logs**, and a live **Rollback Rule**.",
    "Always launch new models via **Shadow Mode -> 5% Canary -> Full Traffic**.",
    "Keep humans empowered with uncertainty flags & clear override authority (`prevent automation bias`)."
  ],
  "hintPrompt": "Test all 3 production stages in the Drift & Governance Studio below (`Month 1 -> Month 5 Covariate Shift -> Month 7 Concept Drift`) and observe PSI + Brier alerting!",
  "diagnosticQuestions": [
    {
      "id": "t16_d1",
      "scenario": "Why do Responsible ML teams insist on Shadow Mode + Canary Rollout BEFORE routing 100% live user decisions through a newly retrained model?",
      "options": [
        {
          "label": "A",
          "text": "Verifies real API payload contracts (`no unit/encoding skew`), real latency p99, and safe score calibration cleanly with zero/bounded user harm!"
        },
        {
          "label": "B",
          "text": "Because Shadow Mode computes training weights faster"
        },
        {
          "label": "C",
          "text": "To double test-set size artificially"
        },
        {
          "label": "D",
          "text": "To bypass Cross-Validation"
        }
      ],
      "correct": "A",
      "explanation": "Shadow scoring tests true microservice integrations & feature pipelines live before user verdicts depend on them."
    },
    {
      "id": "t16_d2",
      "scenario": "Live feature `monthly_spend` matches training perfectly (`PSI = 0.03`), yet rolling production Brier calibration error doubles cleanly after a new tax policy takes effect. What drifted?",
      "options": [
        {
          "label": "A",
          "text": "Concept Drift — `P(Y|X)` relationship changed even while `P(X)` stayed stable!"
        },
        {
          "label": "B",
          "text": "Hardware GPU bit flip"
        },
        {
          "label": "C",
          "text": "Covariate PSI failure"
        },
        {
          "label": "D",
          "text": "Data leakage inside training splits"
        }
      ],
      "correct": "A",
      "explanation": "PSI measures `P(X)` only; when feature inputs stay steady yet true outcomes shift, Concept Drift has occurred."
    }
  ],
  "labFileName": "responsible_use_of_machine_learning_lab.py",
  "teacherNote": "Responsible ML is proactive engineering discipline—not an ethics essay at the end! Document limits in Model Cards, test in Shadow mode, watch PSI & calibration weekly, and keep your Human + Rule Kill-Switch tested."
};

export default function Topic16() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
