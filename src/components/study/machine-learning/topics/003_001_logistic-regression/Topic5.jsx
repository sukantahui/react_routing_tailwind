import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic5_files/probability_output_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Probability output",
  "badgeCategory": "Inference • Odds, Log-Odds & Calibration",
  "heroSummary": "Logistic Regression outputs continuous calibrated probabilities P(Y=1 | X) rather than just brittle 0/1 guesses. Master how Probability p, Odds p/(1-p), and Log-Odds (Logit) ln(p/(1-p)) translate across each other, and how exponentiating learned weights yields intuitive Odds Ratios.",
  "kpis": [
    {
      "label": "Probability p",
      "value": "p ∈ (0, 1)",
      "sub": "Returned by .predict_proba()"
    },
    {
      "label": "Odds Ratio",
      "value": "p / (1 - p)",
      "sub": "Positive-to-negative chance ratio"
    },
    {
      "label": "Log-Odds (Logit)",
      "value": "ln(p / (1-p))",
      "sub": "Literally equals linear z = w·x+b"
    },
    {
      "label": "Weight Effect",
      "value": "e^(w_j) Multiplier",
      "sub": "Multiplicative change per unit x_j"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Logistic Regression Output Before Thresholding?",
      "body": "Before comparing against any threshold cutoff, Logistic Regression computes soft posterior probability estimates P(Y=1|X) = σ(w^T x + b) via `.predict_proba(X)`."
    },
    {
      "heading": "Why Do Calibrated Probabilities Beat Raw Hard Labels?",
      "body": "Knowing P(Fraud)=0.51 vs P(Fraud)=0.99 distinguishes borderline manual reviews from auto-frozen cards! Risk engines, medical scores, and ad bidding rely directly on probability magnitude."
    },
    {
      "heading": "How Do Probability, Odds, and Logit Connect?",
      "body": "If probability p = 0.80, then Failure probability is 1-p = 0.20, Odds = 0.80/0.20 = 4.0 ('4 to 1 in favor'), and Log-Odds = ln(4.0) ≈ +1.386, which equals raw linear score z = w·x + b!"
    },
    {
      "heading": "When to Interpret Weights via Exponentiated Odds Ratios",
      "body": "Increasing feature x_j by 1 unit adds w_j to Log-Odds, which multiplies Odds by exp(w_j). For w_j = +0.693, every +1 unit of x_j doubles (exp(0.693) ≈ 2.0×) the odds of Class 1!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎲",
      "title": "Cricket Match Win Probability vs Odds",
      "text": "Saying India has 75% win probability is identical to 3:1 Odds in favor (3 wins for every 1 loss), which turns symmetric around zero via ln(3) = +1.099."
    },
    {
      "icon": "🪜",
      "title": "Three-Rung Translation Ladder",
      "text": "Linear Score z (-∞,+∞) --[exp]--> Odds (0,+∞) --[k/(k+1)]--> Probability (0,1). Stepping up or down changes units, not meaning."
    },
    {
      "icon": "🧭",
      "title": "Confidence Gauge vs Traffic Light",
      "text": "Probability is the speedometer reading 52 km/h vs 110 km/h; hard class prediction is just one red light over 50."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Probability p",
      "Complement 1-p",
      "Odds p / (1-p)",
      "Log-Odds ln(Odds) = z"
    ],
    "rows": [
      [
        "0.10 (10%)",
        "0.90",
        "0.111 (1 : 9)",
        "-2.197"
      ],
      [
        "0.25 (25%)",
        "0.75",
        "0.333 (1 : 3)",
        "-1.099"
      ],
      [
        "0.50 (50%)",
        "0.50",
        "1.000 (1 : 1)",
        "0.000"
      ],
      [
        "0.75 (75%)",
        "0.25",
        "3.000 (3 : 1)",
        "+1.099"
      ],
      [
        "0.90 (90%)",
        "0.10",
        "9.000 (9 : 1)",
        "+2.197"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Odds",
      "definition": "Ratio of event probability to non-event probability: Odds = p / (1 - p), ranging cleanly across (0, +∞).",
      "relevance": "Bridges probability [0,1] halfway toward linear unbounded regression."
    },
    {
      "term": "Log-Odds (Logit)",
      "definition": "Natural logarithm of Odds: ln(p / (1 - p)) = z, mapping (0, 1) symmetrically onto (-∞, +∞).",
      "relevance": "Literally the target quantity fitted linearly by Logistic Regression."
    },
    {
      "term": "Odds Ratio (e^w)",
      "definition": "Factor by which positive odds multiply when feature x_j increases by 1 unit while all other features stay fixed.",
      "relevance": "Standard clinical & financial weight interpretation metric."
    },
    {
      "term": "Probability Calibration",
      "definition": "Property that among all samples predicted at ~70% confidence, roughly 70% truly belong to Class 1.",
      "relevance": "Logistic Regression naturally produces well-calibrated probabilities under Log-Loss."
    }
  ],
  "studioMode": "probability_odds",
  "formulas": [
    {
      "name": "Probability ↔ Odds ↔ Logit Conversions",
      "equation": "Odds = p / (1 - p)   |   z = ln(Odds)   |   p = Odds / (1 + Odds)",
      "notes": "All three representations carry identical ranking information."
    },
    {
      "name": "Multiplicative Odds Ratio Interpretation",
      "equation": "New_Odds = Old_Odds · e^(w_j)   for Δx_j = +1",
      "notes": "If w_j = 0.405, +1 unit raises positive odds by exp(0.405) = 1.50x (+50% higher odds!)."
    }
  ],
  "caseStudies": [
    {
      "location": "Jadavpur Medical Analytics",
      "title": "Translating Logit Weights Into Doctor-Friendly Odds",
      "detail": "Instead of quoting 'log-odds slope = 0.693', Abhronila reported Odds Ratio = e^(0.693) = 2.00x to physicians, explaining clearly that each step doubled risk odds."
    },
    {
      "location": "Kolkata EdTech Retention Dashboard",
      "title": "Priority Queue via Probability Ranking",
      "detail": "Swadeep ranked 500 enrolled students by `.predict_proba(X)[:, 1]` drop-out probability so mentors called the 92% high-risk students first rather than 51% borderline ones."
    }
  ],
  "pitfalls": [
    "Saying 'w_j = +0.5 means probability increases by +50 percentage points' — FALSE! It adds +0.5 to log-odds (multiplying Odds by e^0.5 ≈ 1.65x); probability change depends on starting baseline!",
    "Confusing Probability (1/5 = 0.20) with Odds (1/4 = 0.25).",
    "Forgetting `.predict_proba(X)` returns shape `(N, 2)` and passing the whole 2D matrix into `roc_auc_score` instead of `[:, 1]`."
  ],
  "bestPractices": [
    "Slice `probs = model.predict_proba(X_test)[:, 1]` cleanly for positive-class probabilities.",
    "Translate weights via `math.exp(coef)` when presenting Logistic Regression findings to non-technical stakeholders.",
    "Validate probability calibration using Brier Score or calibration bins when predicted % informs financial reserves."
  ],
  "hintPrompt": "If baseline probability is p = 0.20 (Odds = 0.25) and a single +1 change in Hours Studied has weight w = +1.386 (meaning Odds multiply by e^1.386 = 4.0×), what do the New Odds and New Probability become?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A bank loan model predicts repayment probability p = 0.80 for a client in Barrackpore. What are the Odds of repayment?",
      "options": [
        {
          "label": "A",
          "text": "4.0 (4 to 1)"
        },
        {
          "label": "B",
          "text": "0.80"
        },
        {
          "label": "C",
          "text": "1.25"
        },
        {
          "label": "D",
          "text": "0.20"
        }
      ],
      "correct": "A",
      "explanation": "Odds = p / (1 - p) = 0.80 / 0.20 = 4.0."
    },
    {
      "id": 2,
      "scenario": "In scikit-learn, `model.predict_proba(X)` returns `[[0.18, 0.82]]` for one sample. What is P(Class 1 | X)?",
      "options": [
        {
          "label": "A",
          "text": "0.82"
        },
        {
          "label": "B",
          "text": "0.18"
        },
        {
          "label": "C",
          "text": "1.00"
        },
        {
          "label": "D",
          "text": "0.64"
        }
      ],
      "correct": "A",
      "explanation": "Column 0 corresponds to Class 0 (0.18) and Column 1 corresponds to Class 1 (0.82)."
    }
  ],
  "labFileName": "probability_output_lab.py",
  "teacherNote": "Never say 'weight w = 0.5 adds 50% probability'! Always convert weight to Odds Ratio e^w: 'each +1 unit multiplies the odds by e^w'."
};

export default function Topic5() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
