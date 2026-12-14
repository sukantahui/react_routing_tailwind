import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic5_files/posterior_probability_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Posterior probability",
  "badgeCategory": "Inference • Unnormalized Scores, Log-Sum-Exp & Underflow Prevention",
  "heroSummary": "Posterior probability P(C_k | X) is the final output of Bayesian inference after combining Prior and all feature Likelihoods—computed numerically in log-space with log-sum-exp normalization to prevent floating-point underflow on long feature vectors.",
  "kpis": [
    {
      "label": "Posterior Identity",
      "value": "P(C_k|X) ∝ P(C_k)∏P(x_i|C_k)",
      "sub": "Proportionality before normalize"
    },
    {
      "label": "Log-Space Score",
      "value": "log P(C_k) + Σ log P(x_i|C_k)",
      "sub": "Turns products into sums"
    },
    {
      "label": "Underflow Danger",
      "value": "(0.01)^160 = 0.0",
      "sub": "IEEE-754 underflows < 1e-308"
    },
    {
      "label": "Calibration Fix",
      "value": "Log-Sum-Exp Shift",
      "sub": "Subtract max_log before exp()"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Posterior Probability P(C_k | X)?",
      "body": "Posterior P(C_k | X) is the true normalized probability summing to 1.000 across all classes K after incorporating BOTH baseline prevalence (Prior) and every observed feature (Likelihoods)."
    },
    {
      "heading": "Why Do Real Systems Compute Log-Posteriors Instead of Raw Products?",
      "body": "Multiplying 150 word probabilities around 0.005 each creates 0.005^150 ≈ 10^-345, which silently rounds down to exact `0.0` in 64-bit IEEE-754 floats (`underflow`)! Taking natural logarithms turns tiny products into well-behaved sums like `-794.7`."
    },
    {
      "heading": "How Does Log-Sum-Exp Recover Exact Calibrated Probabilities?",
      "body": "Given unnormalized log scores [L_1, L_2, ..., L_K], find m = max(L). Compute exp(L_k - m) for every class so the winner becomes exp(0) = 1.0 safely without overflow/underflow, then divide each shifted exponential by their sum!"
    },
    {
      "heading": "When Do You Need Normalized Posteriors vs Unnormalized Log Scores?",
      "body": "For `.predict()` (just choosing the highest class label), comparing unnormalized log scores is fastest and exact. When setting custom fraud/medical cutoffs (`.predict_proba()`, ROC-AUC, Log-Loss), run full Log-Sum-Exp normalization."
    }
  ],
  "metaphors": [
    {
      "icon": "🔢",
      "title": "Sliding Down Into Float Zero-Floor",
      "text": "Multiplying fractions like 0.01 two hundred times drops below IEEE-754 double precision (`~5e-324`). Logarithms turn shrinking multiplications into gentle addition!"
    },
    {
      "icon": "🏔️",
      "title": "Re-Zeroing Mountain Peaks (Log-Sum-Exp)",
      "text": "Instead of comparing heights -794m vs -796m at deep ocean depth (`exp(-794)=0`), shift the highest peak to 0m (`0` vs `-2`): exp(0)=1.0, exp(-2)=0.135 -> 88.1% vs 11.9%!"
    },
    {
      "icon": "🎯",
      "title": "Ratio Normalization Guarantees 100%",
      "text": "Unnormalized scores `0.0004` vs `0.0001` are NOT probabilities yet—dividing both by their sum `0.0005` converts them to `80.0%` vs `20.0%`."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Chain Length (d tokens)",
      "Raw Product (0.01)^d",
      "Log-Space Score d·ln(0.01)",
      "Outcome"
    ],
    "rows": [
      [
        "d = 5",
        "1.00 × 10^-10",
        "-23.03",
        "Safe either way"
      ],
      [
        "d = 50",
        "1.00 × 10^-100",
        "-230.26",
        "Approaching danger zone"
      ],
      [
        "d = 170",
        "0.000000 (Underflow!)",
        "-782.88",
        "Raw breaks completely (`0/0 = NaN`!); Log-Sum-Exp exact"
      ],
      [
        "d = 2,000 (Essay)",
        "0.0 (Destroyed)",
        "-9,210.34",
        "Only Log-Sum-Exp survives cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Unnormalized Posterior",
      "definition": "Numerator P(C_k) ∏ P(x_i | C_k) prior to dividing by evidence P(X).",
      "relevance": "Enough for winner selection (`argmax`), NOT calibrated percentage."
    },
    {
      "term": "Floating-Point Underflow",
      "definition": "Silent truncation to `0.0` when positive products fall below IEEE-754 representable minimum (~2.2e-308).",
      "relevance": "Breaks long document Naive Bayes unless logs are used."
    },
    {
      "term": "Log-Sum-Exp Trick",
      "definition": "Computing log Σ exp(L_k) as `m + log Σ exp(L_k − m)` where m = max(L_k).",
      "relevance": "Numerically bulletproof way to turn log-scores back into normalized `.predict_proba()`."
    },
    {
      "term": "MAP Decision Rule",
      "definition": "ŷ = argmax_k P(C_k | X).",
      "relevance": "Minimizes 0-1 misclassification loss."
    },
    {
      "term": "Cost-Sensitive Threshold",
      "definition": "Predicting Class 1 whenever P(C_1 | X) >= τ (where τ ≠ 0.50 when FN is costlier than FP).",
      "relevance": "Important reason normalized posteriors matter in healthcare & fraud."
    }
  ],
  "studioMode": "posterior",
  "formulas": [
    {
      "name": "Unnormalized vs Normalized Posterior",
      "equation": "P(C_k | X) = U_k / Σ_{j=1..K} U_j ,   where U_k = P(C_k) · ∏_i P(x_i | C_k)",
      "notes": "Guarantees exact sum Σ P(C_k | X) = 1.0."
    },
    {
      "name": "Log-Posterior Score",
      "equation": "L_k = ln P(C_k) + Σ_{i=1..d} ln P(x_i | C_k)",
      "notes": "Since ln() is strictly monotonic, argmax L_k ≡ argmax U_k identically."
    },
    {
      "name": "Log-Sum-Exp Safe Normalization",
      "equation": "P(C_k | X) = exp(L_k − max_j L_j) / Σ_j exp(L_j − max_j L_j)",
      "notes": "Guarantees largest numerator is exp(0)=1.0, immune to both underflow and overflow."
    },
    {
      "name": "Binary Posterior Difference Shortcut",
      "equation": "P(C_1 | X) = 1 / ( 1 + exp(L_0 − L_1) ) = σ(L_1 − L_0)",
      "notes": "Connects Naive Bayes directly to Sigmoid Logistic function!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Legal Document Review",
      "title": "2,000-Word Contracts Underflow Without Log-Space",
      "detail": "Raw probability multiplication turned ALL 2,000-word contract classes into exact 0.0 (`ZeroDivisionError: 0.0 / 0.0`). Switching to Log-Sum-Exp achieved 96.4% precision."
    },
    {
      "location": "Barrackpore Medical Referral Portal",
      "title": "Custom Threshold `τ = 0.20` Using Normalized Posteriors",
      "detail": "Susmita calibrates normalized posterior probabilities so any serious symptom probability >= 20% books an immediate doctor call."
    },
    {
      "location": "Chandan Pukur Student Forum",
      "title": "Fast `argmax` Tag Routing Without Exp()",
      "detail": "Tagging short 10-word help questions compares integer-fast dot products against precomputed log-probability matrices in under 0.1ms."
    },
    {
      "location": "Jadavpur Calibration Audit",
      "title": "Detecting Overconfident NB Posteriors",
      "detail": "Inspecting reliability curves shows uncalibrated NB piling predictions at 0.01 and 0.99 when word bigrams overlap heavily."
    }
  ],
  "pitfalls": [
    "Multiplying raw decimals inside Python loops on long text documents (d > 150) -> silent `0.0 / 0.0 = NaN` crashes!",
    "Reporting unnormalized scores like `0.012` vs `0.004` directly as '1.2% vs 0.4%' without normalizing to `75% vs 25%`.",
    "Applying `math.exp(L)` directly on `L = -800` BEFORE subtracting `max(L)` (exp(-800) still underflows to 0!).",
    "Taking log of 0 if Laplace smoothing was forgotten (`ValueError: math domain error`)."
  ],
  "bestPractices": [
    "Always compute feature evidence chains in natural log space (`math.log`), never raw floating-point multiplication in production code.",
    "Always normalize via shifted Log-Sum-Exp (`L_k - max(L)`) whenever outputting `.predict_proba()`.",
    "Validate with `assert abs(sum(posteriors) - 1.0) < 1e-9` inside test scripts.",
    "Remember that when only `.predict()` label is needed, returning `argmax(log_scores)` avoids expensive `exp()` calls."
  ],
  "hintPrompt": "Why does subtracting the maximum log-score `max(L)` from every class's log-score NOT change the final normalized percentages at all?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You computed unnormalized class scores `U(Yes) = 0.015` and `U(No) = 0.005`. What are the true normalized Posterior Probabilities?",
      "options": [
        {
          "label": "A",
          "text": "P(Yes|X) = 0.75 (75%), P(No|X) = 0.25 (25%)"
        },
        {
          "label": "B",
          "text": "P(Yes|X) = 1.5%, P(No|X) = 0.5%"
        },
        {
          "label": "C",
          "text": "P(Yes|X) = 0.015, P(No|X) = 0.985"
        },
        {
          "label": "D",
          "text": "Cannot determine without knowing P(X) separately"
        }
      ],
      "correct": "A",
      "explanation": "P(X) = 0.015 + 0.005 = 0.020; dividing gives 0.015/0.020 = 0.75 and 0.005/0.020 = 0.25."
    },
    {
      "id": 2,
      "scenario": "Log-scores for Spam vs Ham on a 500-word newsletter are `L(Spam) = -812.0` and `L(Ham) = -814.0`. Using Log-Sum-Exp, what is `P(Spam | X)`?",
      "options": [
        {
          "label": "A",
          "text": "exp(0) / (exp(0) + exp(-2)) = 1 / 1.1353 ≈ 88.1%"
        },
        {
          "label": "B",
          "text": "0% because exp(-812) underflows to 0.0"
        },
        {
          "label": "C",
          "text": "-812 / (-812 - 814) = 49.9%"
        },
        {
          "label": "D",
          "text": "100% because L(Spam) is negative"
        }
      ],
      "correct": "A",
      "explanation": "Subtracting m = -812 gives shifted exponents 0 and -2, avoiding underflow cleanly!"
    }
  ],
  "labFileName": "posterior_probability_lab.py",
  "teacherNote": "Tell Debangshu and Abhronila to test `(0.01)**200` right inside Python REPL—seeing `0.0` appear with their own eyes makes why every production Naive Bayes uses `log` + `Log-Sum-Exp` unforgettable."
};

export default function Topic5() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
