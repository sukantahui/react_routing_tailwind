import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic3_files/prior_probability_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Prior probability",
  "badgeCategory": "Components • Baseline Prevalence & Class Imbalance",
  "heroSummary": "Class Prior P(C_k) encodes how frequent each target label is BEFORE reading any features of the query instance—acting as the starting bias that anchors predictions on ambiguous or scarce evidence.",
  "kpis": [
    {
      "label": "Empirical Formula",
      "value": "P(C_k) = N_k / N",
      "sub": "Training frequency ratio"
    },
    {
      "label": "Sum Constraint",
      "value": "Σ_{k=1..K} P(C_k) = 1",
      "sub": "Exhaustive disjoint classes"
    },
    {
      "label": "Sklearn Parameter",
      "value": "fit_prior / class_prior",
      "sub": "Learned vs uniform vs custom"
    },
    {
      "label": "Decision Effect",
      "value": "+log P(C_k) Bias",
      "sub": "Shifts intercept threshold"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Prior Probability?",
      "body": "Prior probability P(C_k) represents the unconditional distribution of target classes in the domain—for example, out of 1,000 normal inbox messages in Kolkata, perhaps 300 are Spam (P(Spam)=0.30) and 700 are Ham (P(Ham)=0.70)."
    },
    {
      "heading": "Why Does Prior Choice Strongly Shift Borderline Decisions?",
      "body": "When an unseen input has neutral likelihoods (P(x|C_1) ≈ P(x|C_0)), the classifier falls back smoothly toward the higher prior class rather than flipping an uninformed 50/50 coin."
    },
    {
      "heading": "How Is Prior Estimated and Tuned?",
      "body": "Standard Maximum Likelihood estimates P(C_k) = N_k / N directly from training counts. If your training set was artificially oversampled (e.g. SMOTE balanced 50/50) while production is 98/2, override priors via `class_prior=[0.98, 0.02]`!"
    },
    {
      "heading": "When Should You Override Learned Priors With Uniform Priors?",
      "body": "Set `fit_prior=False` (uniform 1/K) when training frequencies reflect arbitrary collection convenience rather than real-world prevalence—such as balanced 100-per-digit image sets where rare classes deserve equal sensitivity."
    }
  ],
  "metaphors": [
    {
      "icon": "🌤️",
      "title": "Kolkata July vs December Rain Headstart",
      "text": "Before looking outside your Chandan Pukur window, July already carries a huge rain prior (70%), whereas December carries a tiny prior (3%)."
    },
    {
      "icon": "⚖️",
      "title": "Headstart Handicap on a Race Track",
      "text": "In log-score form (`log P(C_k) + Σ log P(x_i|C_k)`), log P(C_k) literally gives the majority class a starting meter advantage before feature votes begin."
    },
    {
      "icon": "🏥",
      "title": "Emergency Triage Prevalence Shift",
      "text": "A clinic near a malaria hotspot uses a different prior than a hill-station clinic—even with the exact same thermometer and symptom table!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Prior Setting",
      "Formula / Source",
      "Sklearn Code",
      "When Appropriate"
    ],
    "rows": [
      [
        "Empirical (Default)",
        "N_k / N",
        "fit_prior=True",
        "Training data matches production class distribution"
      ],
      [
        "Uniform",
        "1 / K for all classes",
        "fit_prior=False",
        "Balanced lab datasets or equal cost/prevalence across classes"
      ],
      [
        "Domain Override",
        "Manually calibrated vector",
        "class_prior=[0.98, 0.02]",
        "Training set was resampled/balanced differently from live traffic"
      ],
      [
        "Smoothed Class Prior",
        "(N_k + α) / (N + Kα)",
        "Manual prior smoothing",
        "Tiny sample datasets where a minor class count could approach zero"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Empirical Prior",
      "definition": "Relative frequency N_k / N estimated straight from training target vector y.",
      "relevance": "Minimum error rate Bayes rule when sample proportions match reality."
    },
    {
      "term": "Uniform (Non-Informative) Prior",
      "definition": "Assigning equal probability 1/K to every candidate class.",
      "relevance": "Makes MAP classification identical to Maximum Likelihood (MLE)."
    },
    {
      "term": "Log-Prior `class_log_prior_`",
      "definition": "Natural logarithm log P(C_k) stored internally in trained sklearn models.",
      "relevance": "Acts exactly as bias intercept `b` in Naive Bayes decision planes."
    },
    {
      "term": "Prior Shift (Label Shift)",
      "definition": "Production class proportions differ from training set proportions while P(X|Y) stays constant.",
      "relevance": "Solved instantaneously by updating `class_prior` without retraining features!"
    },
    {
      "term": "Imbalanced Class Bias",
      "definition": "Extreme skew like 99.5% vs 0.5% pulling majority log-prior way ahead unless recall cost is adjusted.",
      "relevance": "Important when missing rare fraud/disease costs far more than false alerts."
    }
  ],
  "studioMode": "prior",
  "formulas": [
    {
      "name": "Empirical Maximum Likelihood Prior",
      "equation": "P̂(C_k) = count(y = C_k) / N",
      "notes": "Unbiased sample proportion maximizing target marginal likelihood."
    },
    {
      "name": "Log-Score Bias Role",
      "equation": "score(C_k | x) = log P(C_k) + Σ_{i=1..d} log P(x_i | C_k)",
      "notes": "Notice log P(C_k) acts identically to the bias intercept in linear classifiers!"
    },
    {
      "name": "Prior Shift Adaptation Formula",
      "equation": "P_prod(C_k | x) ∝ [ P_prod(C_k) / P_train(C_k) ] · P_train(C_k | x)",
      "notes": "Clean reweighting when moving trained classifier between regions/seasons."
    },
    {
      "name": "Uniform Reduction Identity",
      "equation": "P(C_k) = 1/K  ⇒  argmax_k P(C_k)P(x|C_k) ≡ argmax_k P(x|C_k)",
      "notes": "Equal priors turn MAP straight into Maximum Likelihood."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Enrolment Desk",
      "title": "Seasonal Course Prior Adjustment",
      "detail": "In March (Board Exam week), P(CrashCourse)=0.75 vs Regular=0.25. Adjusting only the prior re-calibrates lead routing instantaneously without touching student questionnaire likelihoods."
    },
    {
      "location": "Kolkata E-Commerce Fraud Team",
      "title": "Training on 50/50 Undersampled Data, Deploying at 1%",
      "detail": "Training NB on 1,000 frauds + 1,000 valid rows sets fake 50% priors; passing `priors=[0.99, 0.01]` stops 98% of false card blocks!"
    },
    {
      "location": "Naihati Agricultural Helpline",
      "title": "Balanced Seed Grading with `fit_prior=False`",
      "detail": "Because rare blight photos were actively photographed more often than healthy crops, uniform priors stop biased over-prediction."
    },
    {
      "location": "Jadavpur Sentiment Dataset",
      "title": "Neutral vs Positive Prior Skew in Reviews",
      "detail": "Demonstrating how log-priors shift the score margin cleanly when reviews contain neutral adjectives."
    }
  ],
  "pitfalls": [
    "Training on 50/50 artificially balanced data and forgetting to restore true production priors at deployment.",
    "Letting a 0-count rare class enter training, turning its prior P(C_k)=0 and locking it out forever.",
    "Confusing prior P(Spam) with posterior P(Spam | Email).",
    "Assuming changing class priors requires recomputing word/feature likelihood tables P(x_i|C_k)—it doesn't!"
  ],
  "bestPractices": [
    "Inspect `np.bincount(y)` / `value_counts(normalize=True)` before fitting any Naive Bayes classifier.",
    "Store `fit_prior=True` when dataset mirrors natural real-world ratios; pass explicit `class_prior` when training was stratified or oversampled.",
    "Remember that updating Naive Bayes for a new region's prevalence requires swapping ONLY the prior vector—zero feature retraining needed!",
    "Tune decision threshold alongside priors using Precision-Recall or F1 when class costs are asymmetric."
  ],
  "hintPrompt": "Why can you train a Naive Bayes spam filter on a 50/50 balanced dataset and deploy it accurately to an inbox with only 5% spam without retraining any word likelihoods?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You train Naive Bayes on an artificially balanced dataset (500 Fraud + 500 Valid), while production has 2% Fraud. Which change fixes live over-flagging cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Keep learned P(X|Y) likelihoods intact and override priors to [0.98, 0.02]"
        },
        {
          "label": "B",
          "text": "Throw away word likelihoods and collect only valid transactions"
        },
        {
          "label": "C",
          "text": "Set Laplace alpha = 100"
        },
        {
          "label": "D",
          "text": "Drop `fit_prior` to uniform [0.5, 0.5]"
        }
      ],
      "correct": "A",
      "explanation": "P(X|Y) does not depend on prevalence! Supplying true production priors `[0.98, 0.02]` recalibrates Bayes' numerator cleanly."
    },
    {
      "id": 2,
      "scenario": "If all 4 candidate classes share uniform priors `0.25` each, what does Naive Bayes MAP classification reduce to?",
      "options": [
        {
          "label": "A",
          "text": "Maximum Likelihood Estimation (selecting highest ∏ P(x_i | C_k))"
        },
        {
          "label": "B",
          "text": "Random guessing at 25% accuracy"
        },
        {
          "label": "C",
          "text": "ZeroR majority prediction"
        },
        {
          "label": "D",
          "text": "Zero-variance cutoff"
        }
      ],
      "correct": "A",
      "explanation": "Multiplying every class score by identical 0.25 preserves exact argmax order of likelihoods."
    }
  ],
  "labFileName": "prior_probability_lab.py",
  "teacherNote": "Always remind Tuhina and Debangshu: changing class priors takes ZERO retraining—if you built a spam engine on balanced training data, adjust `class_prior` to your true inbox rate before going live!"
};

export default function Topic3() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
