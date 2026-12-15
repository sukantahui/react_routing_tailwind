import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic3_files/margin_classification_noise_survival_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Margin-based classification",
  "badgeCategory": "Safety Corridor • Functional vs Geometric Margin & Generalization Bounds",
  "heroSummary": "**Margin-Based Classification** elevates raw zero-error separation into **safety-first confidence**: distinguishing scale-sensitive **Functional Margin `m_func = y_i(w^T x_i + b)`** from true scale-invariant **Geometric Margin `m_geom = y_i(w^T x_i + b) / ||w||_2`**—unlocking **lower variance bounds**, **noise immunity**, and the **Support Vector core**!",
  "kpis": [
    {
      "label": "Functional Margin",
      "value": "y_i * (w^T x_i + b)",
      "sub": "Scale-sensitive! Doubles if w doubles"
    },
    {
      "label": "Geometric Margin",
      "value": "y_i*(w^T x+b) / ||w||",
      "sub": "True physical Euclidean meters!"
    },
    {
      "label": "Canonical Anchor",
      "value": "min_i m_func == 1",
      "sub": "Fixes scale freedom cleanly for SVM"
    },
    {
      "label": "Generalization Law",
      "value": "Large Margin = Low Err",
      "sub": "R^2 / gamma^2 VC radius bound!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Functional Margin vs. Geometric Margin: Never Confuse the Two!",
      "body": "Look closely at BOTH margin definitions for sample `(x_i, y_i)` with `y_i in {-1, +1}`: **(1) Functional Margin** **`gamma_hat_i = y_i (w^T x_i + b)`** measures raw score sign-agreement (`> 0` right, `>= 1` outside hinge!). **(2) Geometric Margin** **`gamma_i = y_i (w^T x_i + b) / ||w||_2`** divides by weight norm `||w||_2` to return **actual perpendicular Euclidean distance** to the boundary wall!",
      "bulletPoints": [
        "**Scaling Test**: multiply `(w, b)` by `10x` -> **Functional Margin jumps `10x`**, while **Geometric Margin stays `100.0%` identical!**",
        "Dataset Margin: `gamma = min_{i=1..N} gamma_i` (`worst-case closest sample clearance!`).",
        "Inside Margin Zones: **`gamma_hat < 0`** = misclassified error; **`0 <= gamma_hat < 1`** = right side yet violating safety corridor (`Slack > 0`!); **`gamma_hat >= 1`** = comfortably clear!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Maximizing Geometric Margin Slashes Test Error Even When Training Error = 0%",
      "body": "Suppose two candidate linear classifiers BOTH score **`100.0%` (`0` errors)** on training samples: Line A hugs `2` dots within **`0.02` units**, whereas Line B splits cleanly down the dead center giving **`+0.85` margin clearance** (`42x` wider!). Vapnik & Chervonenkis proved **Margin Generalization Theorem**: effective hypothesis complexity shrinks cleanly with **`(R / gamma)^2`** (`bounding test risk by radius-to-margin ratio even in infinite dimensions!` ).",
      "bulletPoints": [
        "Real test data arrives jittered by sensor noise `+-eps`: narrow `0.02` lanes flip wrong; wide `0.85` lanes stay 100% immune!",
        "Perceptron (`0`-error stop rule) often stalls at skinny Line A; **Max-Margin Optimization (`SVM`)** finds centered Line B!",
        "Even **AdaBoost** and **Regularized Logistic GD** implicitly boost margins (`Soudry et al.`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Taming Scale Freedom Cleanly via Canonical Scaling + Soft Slack (`xi_i`)",
      "body": "Try maximizing raw functional margin without bounding `||w||`: solver simply shoots `w -> infinity` infinitely (`faking fake large scores without moving the wall!` ). Enforcing canonical normalization **`min_i y_i (w^T x_i + b) == 1`** fixes Geometric Margin cleanly at **`gamma = 1 / ||w||_2`** (`total street = 2 / ||w||_2`). When classes overlap slightly, introduce non-negative **slack `xi_i = max(0, 1 - y_i f_i)`** allowing soft violations inside the street!",
      "bulletPoints": [
        "**Hard Margin (`xi_i = 0`)**: feasible ONLY if data is cleanly linearly separable (`crashes / explodes on noisy overlaps!` ).",
        "**Soft Margin (`xi_i >= 0`)**: accepts small violations `0 < xi_i < 1` (`inside corridor`) or misses `xi_i > 1` cleanly!",
        "**Bonus Sparsity**: samples cleanly past `y_i f_i > 1` exert zero tension on the boundary (`non-Support Vectors`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Evaluating & Diagnosing Margin Health on Real Classification Pipelines",
      "body": "Track **margin cumulative distributions (`CDF of y_i f(x_i) / ||w||`)** rather than scalar `0/1` accuracy alone! Two models sharing identical `92%` validation accuracy can diverge wildly on reliability: Model 1 holding tight median margin `+0.15` collapses under minor covariate shift, while Model 2 holding crisp `+0.95` median margin withstands deployment noise effortlessly!",
      "bulletPoints": [
        "Watch out for **Noisy Outliers**: hard max-margin chasing `0` outliers skews the entire street violently unless **Soft Margin / Hinge C** trades outlier slack cleanly!",
        "In **Module `007_004` Topics 4–7**, Hinge Loss literally implements this soft-margin objective cleanly for gradient descent!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Crossing a Canyon Tightrope vs. Driving a Wide 4-Lane Highway Bridge",
      "text": "Both a `6`-inch tightrope (`Perceptron thin margin`) and a `40`-foot highway bridge (`Max-Margin`) have **zero crashes in calm indoor wind (`0%` train error)**. Step outside into real highway crosswinds (`noisy unseen test data`): the tightrope throws drivers instantly while the wide bridge keeps traffic effortlessly safe!"
    }
  ],
  "comparisonTable": {
    "title": "Functional Margin vs. Geometric Margin Across Four Sample Zones (`w=[0.6, 0.8]`, `b=-1`)",
    "headers": [
      "Sample Zone (`y_i * f_i`)",
      "Predicted Correctly?",
      "Functional Margin `y*f`",
      "Geometric Margin (`||w||=1`)",
      "Hinge Slack Status"
    ],
    "rows": [
      [
        "**Safe Clear (`y*f = +2.4`)**",
        "Yes (`+`)",
        "`+2.40` (doubles if `w->2w`)",
        "`+2.40` (unit-invariant!)",
        "**Outside corridor (`loss = 0`)**"
      ],
      [
        "**Gutter Anchor (`y*f = +1.0`)**",
        "Yes (`+`)",
        "`+1.00` (Canonical)",
        "`+1.00`",
        "**Exact street boundary (`SV!`)**"
      ],
      [
        "**Inside Street (`y*f = +0.3`)**",
        "Yes (`+`)",
        "`+0.30`",
        "`+0.30`",
        "**Right sign YET inside margin (`slack 0.7`)**"
      ],
      [
        "**Error Miss (`y*f = -1.5`)**",
        "**No (`-`)**",
        "`-1.50`",
        "`-1.50`",
        "**Wrong side (`loss = 2.5`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Functional Margin (y_i f_i)",
      "definition": "Scale-sensitive confidence score y_i(w^T x_i + b) positive on correct predictions and >= 1 beyond the safety street.",
      "relevance": "Direct numeric input evaluated inside Hinge Loss."
    },
    {
      "term": "Geometric Margin (y_i f_i / ||w||_2)",
      "definition": "True physical Euclidean perpendicular distance from sample x_i to the boundary w^T x + b = 0.",
      "relevance": "Invariant under positive weight scaling; governs robustness to noise."
    },
    {
      "term": "Slack Variable (xi_i)",
      "definition": "Hinge shortfall max(0, 1 - y_i f_i) quantifying how deeply sample i encroaches inside or crosses the margin.",
      "relevance": "Enables soft-margin robustness on overlapping real datasets."
    },
    {
      "term": "Margin Generalization Bound",
      "definition": "Theoretical theorem bounding unseen error cleanly by effective radius-to-margin ratio (R / gamma)^2 independent of raw dimension D.",
      "relevance": "Explains why large-margin SVMs generalize cleanly even in infinite RBF space."
    }
  ],
  "studioMode": "margin_corridor",
  "formulas": [
    {
      "name": "Exact Functional vs. Geometric Margin Relation",
      "equation": "gamma_func(x_i) = y_i * (w^T x_i + b)     |     gamma_geom(x_i) = gamma_func(x_i) / ||w||_2",
      "note": "Remember: inflating **`w -> 10*w`** fakes `10x` larger **`gamma_func`**, whereas true **`gamma_geom`** stays `100%` unchanged!"
    },
    {
      "name": "Hard vs. Soft Margin Geometric Equivalence",
      "equation": "max (1 / ||w||_2)  subject to  y_i(w^T x_i + b) >= 1 - xi_i   <==>   min 0.5 ||w||_2^2 + C sum xi_i",
      "note": "Setting slack **`xi_i = max(0, 1 - y_i(w^T x_i + b))`** literally converts the constrained QP straight into **Topic 4's Hinge Loss**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Perceptron Thin Line vs. Max-Margin Wide Corridor Under Test Jitter",
      "title": "Comparing Noise Survival Across Identical `100%` Separable Training Clouds",
      "detail": "Take a clean 2D separable cloud with `4` tight borderline points (`100%` training accuracy). Early-stopped Perceptron freezes cleanly at a crooked razor-thin lane (`gamma_geom = 0.04`). Adding `sigma = 0.25` realistic measurement noise drops Perceptron test accuracy cleanly to **`84.5%`**, while Centered Max-Margin (`gamma_geom = 0.62`) retains **`98.2%`** accuracy!",
      "outcome": "Quantifies why wide geometric clearance beats zero-training-error thin splits."
    }
  ],
  "pitfalls": [
    "Thinking **maximizing raw `y_i(w^T x_i + b)` without restricting `||w||`** finds a good classifier (`solver cheats by exploding w -> infinity without changing the actual boundary!` ).",
    "Mistaking **inside-margin positive `y*f = +0.4` (`correct sign!`)** as zero-loss (`soft-margin Hinge penalizes EVERY sample < +1.0!`).",
    "Forgetting **`||w||_2`** normalization when ranking clearance between two classifiers trained with differing regularization `C`."
  ],
  "bestPractices": [
    "Always inspect **Geometric Margin (`y*f / ||w||_2`)** rather than raw unnormalized functional scores when judging noise safety.",
    "Allow soft slack (`C` tuned via CV) on non-separable or outlier-prone real data (`avoid rigid hard margins!`).",
    "Audit boundary support points (`y*f <= 1`)—noisy mislabeled points sitting deep inside `-3` slack often flag label errors!"
  ],
  "hintPrompt": "A student scales linear classifier `(w, b)` cleanly by **`5x`** so every training point now satisfies **`y_i * (5w^T x_i + 5b) >= 5.0`**. Did they genuinely widen the physical **Geometric Margin** by `5x`, or stayed trapped at identical street clearance?",
  "diagnosticQuestions": [
    {
      "id": "hl3_q1",
      "scenario": "If weight vector w = [3, 4], bias b = -2, and sample (x, y) yields functional margin y*(w^T x + b) = +10.0, what is its exact Geometric Margin?",
      "options": [
        {
          "label": "A",
          "text": "10.0 units"
        },
        {
          "label": "B",
          "text": "10.0 / ||[3, 4]||_2 = 10.0 / 5 = 2.0 Euclidean units"
        },
        {
          "label": "C",
          "text": "50.0 units"
        },
        {
          "label": "D",
          "text": "-2.0 units"
        }
      ],
      "correct": "B",
      "explanation": "Geometric Margin divides Functional Margin (+10.0) by ||w||_2 = sqrt(3^2 + 4^2) = 5 -> +2.0 units."
    },
    {
      "id": "hl3_q2",
      "scenario": "Why do two classifiers sharing 0% training error perform differently on jittered unseen test samples?",
      "options": [
        {
          "label": "A",
          "text": "The classifier with larger minimum Geometric Margin keeps borderline samples farther from the decision wall against noise!"
        },
        {
          "label": "B",
          "text": "Because larger biases eliminate noise"
        },
        {
          "label": "C",
          "text": "Because functional margins scale negatively"
        },
        {
          "label": "D",
          "text": "They always perform identically on test sets"
        }
      ],
      "correct": "A",
      "explanation": "Larger geometric clearance (gamma) absorbs larger input perturbations without crossing f = 0."
    }
  ],
  "teacherNote": "Show **Perceptron Thin Line vs Centered Max-Margin Street Survival Under Test Noise (`98%` vs `84%`!)** AND verify **Scale-Invariance of Geometric Margin vs 5x Inflation of Functional Margin** cleanly inside `Topic 3 Lab`!"
};

export default function Topic3() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="margin_classification_noise_survival_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
