import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic0_files/need_for_splitting_criteria_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Need for splitting criteria",
  "badgeCategory": "Motivation • Replacing Arbitrary Thresholds With Strict Concavity",
  "heroSummary": "A splitting criterion is the mathematical compass guiding EVERY internal split of a Decision Tree—replacing subjective guesses or flawed Accuracy rules (`1 - max p`) with strictly concave purity scores (`Entropy` & `Gini`) that reliably isolate clean subgroups.",
  "kpis": [
    {
      "label": "Core Question",
      "value": "Which (Feat, t) Best?",
      "sub": "Ranks candidate partitions"
    },
    {
      "label": "Goal of Split",
      "value": "Maximize Homogeneity",
      "sub": "Purest possible child buckets"
    },
    {
      "label": "Required Math Shape",
      "value": "Strictly Concave",
      "sub": "Beats flat Accuracy slopes!"
    },
    {
      "label": "Common Criteria",
      "value": "Entropy, Gini, MSE",
      "sub": "Classification vs Regression"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Splitting Criterion?",
      "body": "An impurity scoring rule evaluated over EVERY possible `(feature, cutoff)` pair inside a node so the tree chooses objectively WHICH single test turns messy parent targets into clean homogeneous children."
    },
    {
      "heading": "Why Fails Naive Classification Accuracy (`Misclassification Error`) as a Split Criterion?",
      "body": "Consider Parent `[8 PASS, 2 FAIL]` (`Error = 0.20`). Split A gives `Left [6 PASS, 0 FAIL]` & `Right [2 PASS, 2 FAIL]` -> Weighted Error `0.6*0 + 0.4*0.5 = 0.20` (`ZERO Accuracy Gain!`). Split A clearly created a 100% pure group (`6 PASS`), yet raw Accuracy stayed blind—whereas concave **Entropy** drops `0.722 -> 0.400` (`+0.322 Gain!`)!"
    },
    {
      "heading": "How Do Concave Criteria Solve That Blindness?",
      "body": "Because Shannon Entropy (`-Σ p log₂ p`) and Gini (`1 - Σ p²`) bow smoothly strictly upward inside `(0, 1)`, mixing two different distributions ALWAYS raises weighted impurity strictly above their pure components (`Jensen's Inequality`)!"
    },
    {
      "heading": "When Do You Pick Entropy vs Gini vs MSE?",
      "body": "Use **Entropy / Log-Loss** when rooted in Information Theory / ID3 / C4.5 bits, **Gini** for fast CART production speed, and **MSE Variance** for continuous numerical Regression."
    }
  ],
  "metaphors": [
    {
      "icon": "🧭",
      "title": "Blind Guesswork vs High-Precision Compass",
      "text": "Without a numeric purity score, picking Root (`Attendance` vs `MockScore` vs `Labs`) turns into office politics! Criteria put exact numbers on every option."
    },
    {
      "icon": "🎈",
      "title": "Bent Rubber Dome (`Strict Concavity`)",
      "text": "Because Accuracy forms a rigid straight tent roof (`/ \\`), moving points horizontally along ONE side produces ZERO tilt change; Entropy's smooth dome curve rewards EVERY step toward edges!"
    },
    {
      "icon": "🧼",
      "title": "Laundry Sorting Efficiency",
      "text": "Putting 100% pure white shirts into one pure basket FIRST (`even if colored basket still holds mixtures`) clearly moves sorting closer to done—concave Gain celebrates that step!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Candidate Criterion",
      "Formula",
      "Concavity",
      "Split Quality Assessment"
    ],
    "rows": [
      [
        "**Shannon Entropy**",
        "`-Σ p_c log₂(p_c)`",
        "Strictly Concave",
        "Excellent! Sensitive to pure child isolation"
      ],
      [
        "**Gini Impurity**",
        "`1 - Σ p_c²`",
        "Strictly Concave",
        "Excellent! Fast arithmetic (`no log2`), sklearn default"
      ],
      [
        "**Misclassification Error**",
        "`1 - max_c(p_c)`",
        "Piecewise Linear (NOT strictly concave!)",
        "POOR split rule—frequently scores 0 Gain on asymmetric pure splits! (OK only for post-pruning accuracy checks)"
      ],
      [
        "Variance / MSE",
        "`(1/n) Σ (y - ȳ)²`",
        "Convex Error Loss",
        "Standard Regression split criterion for continuous `y`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Impurity Function (`I(D)`)",
      "definition": "Scalar scoring `0` when 100% single-class pure and peaking under uniform multi-class mixture.",
      "relevance": "Foundation of every split evaluation."
    },
    {
      "term": "Strict Concavity",
      "definition": "Property where connecting ANY two distinct class ratios lies strictly BELOW the curve—guaranteeing positive gain (`Gain > 0`) whenever children hold differing proportions!",
      "relevance": "Exact math proof why Entropy & Gini beat Error Rate!"
    },
    {
      "term": "Classification Error Rate",
      "definition": "`1 - max(p_c)` (`majority error`)—piecewise flat triangle lacking strict concavity.",
      "relevance": "Used strictly for post-fit Accuracy / Reduced-Error pruning, NOT node growing."
    },
    {
      "term": "Multi-Way Fragmentation Bias",
      "definition": "ID3 raw Gain favoring features with dozens of unique branches (`solved via Gain Ratio or binary CART`).",
      "relevance": "Requires normalized or binary splitting rules."
    }
  ],
  "studioMode": "entropyCurve",
  "formulas": [
    {
      "name": "Misclassification Error Counter-Example",
      "equation": "Parent [8+, 2-] (Err=0.20) → [6+, 0-] & [2+, 2-]  ⇒  Weighted Err = 0.6(0) + 0.4(0.5) = 0.20  (Gain = 0!)",
      "notes": "Raw accuracy fails completely even though 6 positives became 100% pure!"
    },
    {
      "name": "Jensen's Strict Concavity Inequality",
      "equation": "I( w·p_1 + (1−w)·p_2 ) > w·I(p_1) + (1−w)·I(p_2)   whenever p_1 ≠ p_2",
      "notes": "Guarantees Gain > 0 whenever child class odds improve over parent!"
    },
    {
      "name": "Binary Entropy Peak & Scaling",
      "equation": "H(0.5) = 1.000 bit   |   2·Gini(0.5) = 1.000",
      "notes": "Notice Entropy sits higher at skewed `p = 0.1` (`0.469` vs `2*0.18 = 0.360`), reacting strongly to minority splits."
    },
    {
      "name": "General Split Scoring Template",
      "equation": "Score(j, t) = I(D) − [ (N_L/N)·I(D_L) + (N_R/N)·I(D_R) ]",
      "notes": "Identical framework whether `I` is Entropy, Gini, or Variance!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "When Manual `'Guess Majority Pass'` Splits Missed `Attendance >= 75%`",
      "detail": "Teacher initially checked Error Rate on `[8 PASS, 2 FAIL]` splitting into `[6P, 0F]` vs `[2P, 2F]` and got zero tie-break; switching to Entropy immediately spotlighted the pure `[6P, 0F]` block (`+0.3219` Gain)!"
    },
    {
      "location": "Kolkata FinTech Risk Engine",
      "title": "Catching Rare `5% Default` Pockets Under Entropy",
      "detail": "While raw Accuracy scored `0.000` Gain splitting `[95 Safe, 5 Default]` into `[80 Safe, 0 Default]` + `[15 Safe, 5 Default]`, Entropy dropped `0.286 -> 0.162` cleanly!"
    },
    {
      "location": "Shyamnagar E-Commerce Inventory",
      "title": "Why Balanced Random Guess (`50/50`) Cannot Be Root Criterion",
      "detail": "Trying arbitrary median cuts ignored `y` completely; supervised impurity drop lowered classification errors by 44%."
    },
    {
      "location": "Salt Lake Benchmarking Suite",
      "title": "Comparing Runtime & Tree Quality: Gini vs Entropy",
      "detail": "Both outperformed Misclassification Error wildly on unseen ROC-AUC (`0.91` vs `0.74`)."
    }
  ],
  "pitfalls": [
    "Using plain Classification Error (`1 - max p`) to decide splits during tree construction!",
    "Picking split thresholds that merely divide dataset `50/50` by sample size (`median split`) without measuring target class purity `y`!",
    "Thinking higher Entropy means better split (`lower weighted child Entropy = higher Information Gain!`).",
    "Forgetting that continuous Regression requires variance (`MSE`), NOT classification Entropy."
  ],
  "bestPractices": [
    "Always choose a **strictly concave** impurity criterion (`Entropy` or `Gini`) when growing Classification Trees.",
    "Compare `Gain(Feature A)` vs `Gain(Feature B)` at the exact same parent node before expanding.",
    "Keep Classification Error (`Accuracy`) for final `y_test` evaluation & Reduced-Error post-pruning—not greedy splitting!",
    "Sanity-check that every chosen child division shifts class proportions closer toward extremes (`0` or `1`)."
  ],
  "hintPrompt": "Check the Binary Entropy Curve vs dashed Gini Curve above! Why does ANY chord connecting two points `(p_L, H(p_L))` and `(p_R, H(p_R))` ALWAYS sit strictly **below** the curved blue dome?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Parent node holds `[8 PASS, 2 FAIL]` (`Error = 0.20`). Splitting puts `[6 PASS, 0 FAIL]` Left (`100% pure!`) and `[2 PASS, 2 FAIL]` Right. What does **Accuracy/Error Gain** score vs **Entropy Gain**?",
      "options": [
        {
          "label": "A",
          "text": "Error Gain = **`0.000`** (`blind to the pure child!`), while Entropy Gain = **`+0.3219 bits`** cleanly!"
        },
        {
          "label": "B",
          "text": "Both give `+0.3219` identically"
        },
        {
          "label": "C",
          "text": "Error Gain = `+0.50` while Entropy = `0`"
        },
        {
          "label": "D",
          "text": "Entropy Gain turns negative `-0.20`"
        }
      ],
      "correct": "A",
      "explanation": "Weighted error `(0.6*0 + 0.4*0.5) = 0.20 == 0.20` ties Parent completely; strict concavity makes Entropy reward purity immediately!"
    },
    {
      "id": 2,
      "scenario": "What mathematical shape property guarantees a splitting criterion yields strictly positive Gain whenever Left and Right children differ in class mixture?",
      "options": [
        {
          "label": "A",
          "text": "**Strict Concavity** (`like Shannon Entropy & Gini Impurity`)!"
        },
        {
          "label": "B",
          "text": "Linearity (`flat slope`)"
        },
        {
          "label": "C",
          "text": "Stepwise discontinuity"
        },
        {
          "label": "D",
          "text": "Periodic oscillation"
        }
      ],
      "correct": "A",
      "explanation": "Jensen's inequality guarantees strictly curved concave roofs always beat weighted chord mixes."
    }
  ],
  "labFileName": "need_for_splitting_criteria_lab.py",
  "teacherNote": "Master Need for splitting criteria (Motivation • Replacing Arbitrary Thresholds With Strict Concavity) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic0 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic0;
