import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic2_files/naive_bayes_assumption_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Naive Bayes assumption",
  "badgeCategory": "Core Mechanism • Conditional Independence & Zero Smoothing",
  "heroSummary": "The 'Naive' assumption declares that all input features are conditionally independent of each other given the class label—collapsing exponential joint probability tables into O(d) simple products, stabilized by Laplace smoothing.",
  "kpis": [
    {
      "label": "Core Factorization",
      "value": "P(X|C) = ∏ P(x_i|C)",
      "sub": "Product of marginals given C"
    },
    {
      "label": "Parameter Scaling",
      "value": "2^d − 1 → d",
      "sub": "Exponential to linear O(d)"
    },
    {
      "label": "Zero Collapse Guard",
      "value": "Laplace α = 1",
      "sub": "Prevents 0-product wipeout"
    },
    {
      "label": "Paradoxical Accuracy",
      "value": "Works Even If Violated",
      "sub": "Argmax order survives correlation"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Conditional Independence Assumption?",
      "body": "Normally P(x_1, x_2, ..., x_d | C) requires modeling how every pair, triple, and tuple of features interacts inside class C. The Naive Bayes assumption posits P(x_i | x_1..x_{i-1}, C) = P(x_i | C), allowing full factorization: ∏_{i=1..d} P(x_i | C)."
    },
    {
      "heading": "Why Is This Assumption Called 'Naive' Yet Essential?",
      "body": "In real text ('Barrackpore' & 'Kolkata', 'credit' & 'card'), words clearly correlate! Yet estimating joint combinations over d=10,000 vocabulary words would require > 2^10000 training documents. Naive factorization learns all 10,000 word probabilities from small corpora effortlessly."
    },
    {
      "heading": "How Does Laplace Smoothing Protect Product Chains?",
      "body": "Because Naive Bayes multiplies probabilities together, a single unseen feature with P(x_j | C) = 0 turns the ENTIRE product ∏ P(x_i | C) into 0.000—erasing 99 strong supporting words! Adding Laplace α=1 gives (count + α) / (total + α·V) so every word stays strictly positive."
    },
    {
      "heading": "When Does Naive Bayes Still Classify Accurately Despite Dependence?",
      "body": "As Domingos & Pazzani (1997) proved, Naive Bayes classification accuracy stays high whenever dependencies push both competing classes proportionally or do not flip which class wins the argmax ranking—though raw posterior probabilities may shift toward extreme 0.0/1.0."
    }
  ],
  "metaphors": [
    {
      "icon": "🧩",
      "title": "Solo Interview Panel Scoring",
      "text": "Instead of gathering all 20 interviewers to debate every joint combo of marks, each panelist independently scores one subject given Candidate=Selected vs Rejected."
    },
    {
      "icon": "💣",
      "title": "The Single-Zero Chain Bomb",
      "text": "Multiply 0.9 × 0.8 × 0.95 × 0.85 × 0.0 and everything collapses to ZERO instantly! Laplace α=1 turns that fatal 0 into a tiny positive ε so surviving votes remain alive."
    },
    {
      "icon": "📉",
      "title": "Winning the Race vs Recording Exact Clock Time",
      "text": "Even if correlated features exaggerate scores (saying 0.999 instead of 0.82), as long as the true winner still finishes #1, classification accuracy stays stellar!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension d (Binary)",
      "Full Joint Bayes Params (2^d − 1 per class)",
      "Naive Bayes Params (d per class)",
      "Feasibility With 500 Rows"
    ],
    "rows": [
      [
        "d = 3",
        "7 combinations",
        "3 probabilities",
        "Easy for both"
      ],
      [
        "d = 10",
        "1,023 combinations",
        "10 probabilities",
        "Full Joint collapses (<1 row/cell)"
      ],
      [
        "d = 20",
        "1,048,575 combinations",
        "20 probabilities",
        "Impossible for Full Joint"
      ],
      [
        "d = 5,000 (Text)",
        "2^5000 (More than atoms in universe)",
        "5,000 probabilities",
        "Only Naive Bayes works cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Conditional Independence",
      "definition": "P(x_1, x_2 | C) = P(x_1|C) · P(x_2|C) once class label C is fixed.",
      "relevance": "Does NOT mean features are marginally independent overall!"
    },
    {
      "term": "Zero-Frequency Problem",
      "definition": "A single unseen feature-class count=0 multiplying an entire likelihood product down to zero.",
      "relevance": "Resolved completely via Laplace/Lidstone smoothing."
    },
    {
      "term": "Laplace Smoothing (α = 1)",
      "definition": "Add-1 smoothing estimator: P(w|C) = (count(w,C) + 1) / (N_C + V).",
      "relevance": "Standard default in `MultinomialNB(alpha=1.0)`."
    },
    {
      "term": "Lidstone Smoothing (0 < α < 1)",
      "definition": "Fractional smoothing generalization using tunable pseudocount α.",
      "relevance": "Tuned via GridSearchCV when α=1 over-smooths rare tokens."
    },
    {
      "term": "Overconfident Posteriors",
      "definition": "When correlated duplicate features get double-counted, pushing `.predict_proba()` artificially near 0.0 or 1.0.",
      "relevance": "Explain why NB ranks well yet gives skewed raw probabilities."
    },
    {
      "term": "Combinatorial Explosion",
      "definition": "Exponential growth O(k^d) in parameter count required by non-factorized joint models.",
      "relevance": "The exact bottleneck Naive Bayes eliminates."
    }
  ],
  "studioMode": "independence",
  "formulas": [
    {
      "name": "Naive Conditional Factorization",
      "equation": "P(x_1, ..., x_d | C_k)  ≈  ∏_{i=1..d} P(x_i | C_k)",
      "notes": "Reduces parameter complexity from O(2^d) strictly down to O(d)."
    },
    {
      "name": "Laplace (Add-One) Multinomial Estimator",
      "equation": "P̂(w | C_k) = ( count(w, C_k) + α ) / ( Σ_{v∈V} count(v, C_k) + α·|V| )",
      "notes": "When α=1 and |V|=vocab size, denominator ensures Σ_{w∈V} P̂(w|C_k) = 1.000 exactly."
    },
    {
      "name": "Categorical (Discrete K_i levels) Estimator",
      "equation": "P̂(x_i = v | C_k) = ( count(x_i=v, C_k) + α ) / ( count(C_k) + α · K_i )",
      "notes": "K_i is the number of distinct categories taken by feature i (e.g. Outlook has K_1 = 3)."
    },
    {
      "name": "Marginal vs Conditional Subtlety",
      "equation": "P(x_1, x_2) = Σ_C P(C)P(x_1|C)P(x_2|C)  ≠  P(x_1)P(x_2)",
      "notes": "Features STILL correlate marginally through shared class label C!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Bengali/English News Classifier",
      "title": "10,000-Word Vocabulary Without Explosion",
      "detail": "Full joint news tables over 10,000 keywords are physically impossible; Naive Bayes fits effortlessly in milliseconds using only 10,000 counts per topic category."
    },
    {
      "location": "Chandan Pukur Bookstore Inventory",
      "title": "Zero-Frequency Trap on New Author Tag",
      "detail": "A genuine programming order includes 'Rust' never seen before in 'Textbook' emails. Without Laplace α=1, `P(Textbook|Order)` crashes to 0.0 despite 8 other matching tags!"
    },
    {
      "location": "Salt Lake Credit Scoring Desk",
      "title": "Double-Counting Income & Tax Bracket",
      "detail": "Susmita shows how putting both Monthly Salary and Annual Salary (exact ×12 copies!) causes Naive Bayes to square that signal's weight relative to independent features."
    },
    {
      "location": "Ichapur Clinic Symptom Checker",
      "title": "Common-Cause Dependence (Fever & Chills)",
      "detail": "Fever and chills correlate marginally because Malaria causes both; once conditioned on C=Malaria, Naive Bayes treats each symptom independently."
    }
  ],
  "pitfalls": [
    "Thinking Naive Bayes assumes features are globally uncorrelated — wrong! It assumes CONDITIONAL independence given class Y.",
    "Setting α = 0 in bag-of-words classification and losing predictions due to one rare typo.",
    "Feeding duplicated/collinear features (like Height_cm and Height_inches) without dropping redundancy — naive multiplication counts the same signal twice!",
    "Adding vocabulary |V| mistakenly inside the categorical formula instead of feature level count K_i."
  ],
  "bestPractices": [
    "Keep Laplace smoothing α >= 0.5–1.0 active on discrete/text tasks to eliminate zero-frequency crashes.",
    "Remove strictly redundant features (100% duplicates) so Naive Bayes doesn't double-weight one attribute.",
    "Trust class rankings (`argmax`) more than raw `.predict_proba()` confidence when features heavily correlate—or calibrate with `CalibratedClassifierCV`.",
    "Check both K_i (per feature category count) and |V| (word vocab size) carefully when computing Laplace denominators by hand."
  ],
  "hintPrompt": "Wait: if Naive Bayes assumes features are conditionally independent, why does adding an exact copy of a feature change Naive Bayes predictions when Logistic Regression barely notices?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which probability rule best summarizes the 'Naive' assumption inside Naive Bayes for features x₁, x₂, x₃ and label Y?",
      "options": [
        {
          "label": "A",
          "text": "P(x₁, x₂, x₃ | Y) = P(x₁|Y) · P(x₂|Y) · P(x₃|Y)"
        },
        {
          "label": "B",
          "text": "P(x₁, x₂, x₃) = P(Y) / 3"
        },
        {
          "label": "C",
          "text": "P(Y | x₁) + P(Y | x₂) + P(Y | x₃) = 1"
        },
        {
          "label": "D",
          "text": "Features must have zero Pearson correlation overall in X"
        }
      ],
      "correct": "A",
      "explanation": "Conditional independence given Y turns the joint class likelihood into a simple product of 1D conditional distributions."
    },
    {
      "id": 2,
      "scenario": "An unseen word appears once in a test message for Class Spam (count=0 out of 40 total spam words, Vocab V=10). With Laplace smoothing α=1, what is P(word | Spam)?",
      "options": [
        {
          "label": "A",
          "text": "(0 + 1) / (40 + 10) = 1 / 50 = 0.02"
        },
        {
          "label": "B",
          "text": "0 / 40 = 0.00"
        },
        {
          "label": "C",
          "text": "(0 + 1) / 40 = 0.025"
        },
        {
          "label": "D",
          "text": "1 / 10 = 0.10"
        }
      ],
      "correct": "A",
      "explanation": "Add α=1 to numerator and α·V = 10 to denominator: 1 / (40 + 10) = 0.02."
    }
  ],
  "labFileName": "naive_bayes_assumption_lab.py",
  "teacherNote": "Remind Swadeep and Tuhina: 'Naive' means conditionally independent GIVEN Class Y—it is NOT an assumption that your dataset columns have zero correlation overall!"
};

export default function Topic2() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
