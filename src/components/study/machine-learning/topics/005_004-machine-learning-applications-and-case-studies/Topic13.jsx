import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic13_files/ethical_considerations_in_machine_learning_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import { questions } from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Ethical considerations in Machine Learning",
  "badgeCategory": "AI Ethics & Governance • Fairness, Transparency, Privacy, Consent & Accountability",
  "heroSummary": "Ethical Machine Learning governs **real human stakes**—protecting **Demographic Parity & Equal Opportunity**, preventing **Proxy Discrimination**, preserving **Privacy & Informed Consent**, enforcing **Human Recourse & Accountability**, and refusing deceptive manipulative designs.",
  "kpis": [
    {
      "label": "Core Pillars",
      "value": "FAT + Privacy",
      "sub": "Fair, Accountable, Transparent"
    },
    {
      "label": "Trap",
      "value": "Blind Deletion",
      "sub": "Proxies still leak inequality!"
    },
    {
      "label": "Fairness Conflict",
      "value": "Impossibility Theorem",
      "sub": "Choose metric per context"
    },
    {
      "label": "Mandate",
      "value": "Human Recourse",
      "sub": "Appeal + Reason Codes"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Ethical Risks Emerge When Predictive Systems Scale Across Society?",
      "body": "Automated scoring affects credit, hiring, bail, university scholarships, and hospital ICU beds. Without governance, historical inequity scales at software speed (`100,000 silent biased denials per hour`), violating privacy and lacking human appeal paths.",
      "bulletPoints": [
        "Algorithmic Discrimination: uneven TPR/FPR across protected groups",
        "Privacy Re-Identification: linking 'anonymized' datasets back to real people",
        "Opacity & Lack of Contestability: unappealable black-box verdicts"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'Math Is Neutral' & 'We Deleted Gender' Are Dangerous Myths",
      "body": "Optimizers minimize loss strictly over historical outcomes (`y`) reflecting past unequal human decisions. Even deleting protected attributes leaves correlated **proxies (`PIN Code, School Name, Device Brand`)** rebuilding exact disparities silently!",
      "bulletPoints": [
        "Chouldechova / Kleinberg Impossibility Theorem: when group base rates differ, you CANNOT simultaneously force Demographic Parity, Calibration, AND Equal Error Rates (`must choose consciously!`)",
        "Re-identification attacks break naive name-deletion via 3 fields (`DOB + Gender + PIN`)",
        "Silent feedback loops deepen disadvantage exponentially (`predictive policing`)"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Responsible Organizations Operationalize Ethical ML Guardrails",
      "body": "Run pre-launch **Fairness Slice Audits (`DI, Equal Opportunity`)**, publish **Model Cards** stating boundaries cleanly, enforce **Human-in-the-Loop Appeals**, protect PII via minimization/aggregation, and test red-team abuse scenarios."
    },
    {
      "tag": "WHEN",
      "heading": "When Ethical Review Dictates NOT Building or Automating at All",
      "body": "High-stakes emotion-surveillance hiring cameras, unverified criminal-intent face scoring, or life-altering denials without human appeal must be rejected outright regardless of test AUC."
    }
  ],
  "metaphors": [
    {
      "title": "Amplifying Historical Map Mistakes Into Highways",
      "text": "Training on biased historic labels without auditing treats past prejudice as physics law—automating discrimination cleanly without malicious intent!"
    },
    {
      "title": "Bridge Inspection Certificate Before Traffic Opens",
      "text": "An uninspected 95%-accurate classifier deployed across credit or healthcare is an uncertified bridge carrying millions silently."
    }
  ],
  "comparisonTable": {
    "title": "Fairness Criteria & Ethical Governance Trade-Offs",
    "headers": [
      "Criterion",
      "Mathematical Check",
      "Best Used When"
    ],
    "rows": [
      [
        "Demographic Parity",
        "`P(Ŷ=1 | A) ≈ P(Ŷ=1 | B)`",
        "Equal representation outreach / ad targeting (`DI >= 0.80`)"
      ],
      [
        "Equal Opportunity",
        "`TPR_A ≈ TPR_B` (`Equal Recall`)",
        "Hiring, Scholarships, ICU screening (`qualified people get fair shot!`)"
      ],
      [
        "Calibration Parity",
        "`P(Y=1 | S=p, A) ≈ P(Y=1 | S=p, B)`",
        "Risk probabilities feeding actuarially priced underwriting"
      ],
      [
        "Unawareness Only",
        "Drop protected col blindly (`unsafe!`)",
        "NEVER sufficient alone due to correlated proxies"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Algorithmic Fairness",
      "definition": "Formal criteria preventing unjustified outcome, recall, or false-positive disparities across demographic cohorts.",
      "relevance": "Protects civil rights in automated scoring."
    },
    {
      "term": "Proxy Discrimination",
      "definition": "Indirect discrimination occurring when neutral variables (`PIN, surname, college`) track protected identity closely.",
      "relevance": "Defeats naive 'drop protected col' defenses."
    },
    {
      "term": "Fairness Impossibility Theorem",
      "definition": "Mathematical proof that Calibration, Demographic Parity, and Equalized Error Rates cannot all hold simultaneously if true base rates differ.",
      "relevance": "Forces explicit ethical priority choice."
    },
    {
      "term": "Contestability / Recourse",
      "definition": "Affected person's right to inspect clear drivers, correct dirty input errors, and request human review.",
      "relevance": "Prevents Kafkaesque black-box harm."
    }
  ],
  "studioMode": "bias",
  "formulas": [
    {
      "name": "Demographic Parity Disparate Impact",
      "equation": "DI = P(Y_hat = 1 | Unprivileged) / P(Y_hat = 1 | Privileged) >= 0.80",
      "note": "US/Global Four-Fifths rule flags disparate selection gaps below 0.80 cleanly."
    },
    {
      "name": "Equal Opportunity Disparity",
      "equation": "| TPR(Group A) - TPR(Group B) | <= epsilon",
      "note": "Checks equally qualified individuals across groups receive equal true-positive recognition!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Automated Resume Screening",
      "title": "Uncovering Sports-Club & Women's-College Penalty Proxies",
      "detail": "Trained purely on 10 years of historic tech hires, NLP keyword models implicitly down-weighted phrases containing `'women's chess club'` even after stripping explicit gender.",
      "outcome": "Decommissioned automated score ranking in favor of structured blind skill rubrics + audited Equal Opportunity TPR parity."
    },
    {
      "domain": "Diagnostic Telemetry Privacy",
      "title": "Stopping Quasi-Identifier Re-Identification Before Public Dataset Share",
      "detail": "Deleting `Patient_Name` left `{DOB, Gender, 6-digit PIN}` uniquely identifying 84% of residents.",
      "outcome": "Applied generalization (`Age 5-yr bands, 3-digit PIN`) ensuring k-anonymity >= 10 cleanly."
    }
  ],
  "pitfalls": [
    "Assuming 'we didn't put race/gender in `X`, so the model is completely fair.'",
    "Optimizing conflicting fairness definitions blindly without acknowledging Impossibility trade-offs.",
    "Collecting invasive personal data beyond minimal task necessity (`privacy bloat`)."
  ],
  "bestPractices": [
    "Evaluate BOTH **Global Accuracy/AUC** AND **Subgroup Parity (`DI, ΔTPR, ΔFPR`)** before shipping.",
    "Minimize PII retention, strip quasi-identifiers cleanly, and publish transparent Model Cards.",
    "Provide actionable explanation + fast human appeal path for adverse outcomes."
  ],
  "hintPrompt": "Open the Interactive Fairness Bias Auditor below and toggle between `1. Blind Deletion (Proxy Leakage)` and `3. Fair Group Thresholds` to watch Disparate Impact climb from 0.61 -> 0.90!",
  "diagnosticQuestions": [
    {
      "id": "t13_d1",
      "scenario": "With `P(Approve | Privileged A) = 0.70` and `P(Approve | Unprivileged B) = 0.42`, does the model pass the Four-Fifths (`0.80`) Disparate Impact screen?",
      "options": [
        {
          "label": "A",
          "text": "NO — `0.42 / 0.70 = 0.60 < 0.80` (Severe Disparate Impact violation!)"
        },
        {
          "label": "B",
          "text": "YES — difference is only 0.28"
        },
        {
          "label": "C",
          "text": "YES — `0.70 / 0.42 = 1.67 >= 0.80`"
        },
        {
          "label": "D",
          "text": "Cannot test without K-Means"
        }
      ],
      "correct": "A",
      "explanation": "Disparate Impact puts Unprivileged rate in numerator (`0.42 / 0.70 = 0.60`), failing `>= 0.80` cleanly."
    },
    {
      "id": "t13_d2",
      "scenario": "Which ethical failure breaks naive `'We dropped Name and Patient_ID'` data anonymization?",
      "options": [
        {
          "label": "A",
          "text": "Quasi-identifier linkage (`DOB + Gender + PIN Code`) uniquely identifies individuals (`k-anonymity breach`)"
        },
        {
          "label": "B",
          "text": "Python float64 rounding errors"
        },
        {
          "label": "C",
          "text": "Log-loss overflow"
        },
        {
          "label": "D",
          "text": "Excess stratified CV folds"
        }
      ],
      "correct": "A",
      "explanation": "Unique combinations of age, geography, and date of birth trivially re-identify records when joined with public lists."
    }
  ],
  "labFileName": "ethical_considerations_in_machine_learning_lab.py",
  "teacherNote": "Technical accuracy without ethical stewardship is dangerous engineering: never accept 'Blind Unawareness' as fairness proof—audit subgroups directly, guard privacy via k-anonymity, and guarantee human recourse."
};

export default function Topic13() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
