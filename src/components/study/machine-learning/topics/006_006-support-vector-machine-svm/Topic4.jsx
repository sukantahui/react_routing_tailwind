import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic4_files/support_vectors_kkt_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Support vectors",
  "badgeCategory": "Sparsity • Active Boundary Anchors (`alpha_i > 0`)",
  "heroSummary": "**Support Vectors** are the **select subset of borderline training points** satisfying `alpha_i > 0`—in Hard-Margin SVM they sit strictly ON the `±1` curbs (`y_i(w^T x_i + b) = 1`); in Soft-Margin SVM they include BOTH curb vectors (`0 < alpha_i < C`) AND margin violators (`alpha_i = C`).",
  "kpis": [
    {
      "label": "Dual Condition",
      "value": "alpha_i > 0",
      "sub": "KKT complementary slackness"
    },
    {
      "label": "Hard-Margin SVs",
      "value": "y_i(w^T x_i + b) = 1",
      "sub": "Strictly touch ±1 street curbs"
    },
    {
      "label": "Soft-Margin SVs",
      "value": "0 < alpha_i <= C",
      "sub": "Boundary (alpha<C) + Slackers (alpha=C)"
    },
    {
      "label": "Non-SV Points",
      "value": "alpha_i = 0",
      "sub": "Zero influence on w, b, or predictions!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "The Few Critical Points That Hold Up the Entire Model",
      "body": "Under Lagrangian duality, optimal weights write cleanly as **`w* = Σ_{i=1..N} alpha_i y_i x_i`**. By **KKT Complementary Slackness**, **`alpha_i * [ y_i(w^T x_i + b) - 1 ] = 0`**—so any comfortable point strictly outside `> 1` MUST force **`alpha_i = 0`** (`completely discarded!`), leaving ONLY **Support Vectors (`alpha_i > 0`)**!",
      "bulletPoints": [
        "**Free / Margin SVs (`0 < alpha_i < C`)**: sit dead ON the `±1` gutter lines (`xi_i = 0`) and pin exact bias `b`!",
        "**Bounded / Slack SVs (`alpha_i == C`)**: sit INSIDE the corridor (`0 < xi_i < 1`) or crossed `f=0` (`xi_i > 1`).",
        "**Non-Support Points (`alpha_i == 0`)**: safely outside `y_i f_i > 1` -> delete them and retrain -> identical plane!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Sparsity in `alpha` Powers Both Memory Efficiency & Kernel Speed",
      "body": "Unlike `k`-Nearest Neighbors (`which stores and searches ALL N training rows at inference`) or Logistic Regression (`every row affects gradient`), SVM retains **ONLY Support Vectors** (`clf.support_vectors_`) inside memory once training ends!",
      "bulletPoints": [
        "Typical clean problems keep only **5%–20%** of rows as active Support Vectors.",
        "Leave-One-Out Cross-Validation Error is strictly upper-bounded by **`(# SVs) / N`**!",
        "Deleting non-SV samples does zero harm (`great diagnostic sanity test`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Recovering Primal `w` and Intercept `b` Strictly From SVs",
      "body": "Once dual solver optimizes `(alpha_1..alpha_N)`: compute **`w = Σ_{i in SV} alpha_i y_i x_i`**, select any **unbounded margin SV (`0 < alpha_s < C`)** where `xi_s = 0` holds strictly, and extract **`b = y_s - w^T x_s`** (`averaged across all free SVs for stability`)!",
      "bulletPoints": [
        "Must check `0 < alpha_s < C` (`never pick a slacker alpha_s == C to extract b`!).",
        "For kernel SVMs, compute `b = y_s - Σ_{i in SV} alpha_i y_i K(x_i, x_s)`.",
        "Verify dual zero-sum force equilibrium: **`Σ alpha_i y_i == 0`** identically (`balanced torque!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Interpreting Support Vector Counts Across Datasets",
      "body": "Inspect **`len(clf.support_)`** after every RBF or Soft-Margin run: tiny percentage means sharp wide clean boundary; creeping above `60–80%` warns of overlapping noise, excessive **`gamma`**, or over-permissive **tiny `C`**!",
      "bulletPoints": [
        "Too few SVs (`e.g. 2` on 10k pts? Rare linearly, check overfitting on RBF!).",
        "Too many SVs (`> 70%`) hurts test latency `O(#SV * P)` in kernel SVMs (`switch to LinearSVC!`).",
        "Watch bounded vs free SV breakdown (`|alpha_i == C|`) to gauge label noise."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Beams Holding Up a Flat Roof (`Torque Balance`)",
      "text": "A steel plank resting over uneven pillars only touches the **few tallest pillars (`Support Vectors`)**. Shorter beams below (`alpha_i = 0`) never touch the plank at all (`you could saw them down cleanly with zero roof tilt`!)."
    },
    {
      "title": "Equilibrium Tug-of-War (`Σ alpha_i y_i = 0`)",
      "text": "Positive Support Vectors push the wall toward `-1` with total force `Σ_+ alpha_i`; Negative Support Vectors push back with equal opposing force `Σ_- alpha_i`, locking zero net drift!"
    }
  ],
  "comparisonTable": {
    "title": "Classification of Every Training Point via Dual `alpha_i` & KKT Rules",
    "headers": [
      "Point Type",
      "Dual Value `alpha_i`",
      "Functional Margin `y_i f(x_i)`",
      "Slack `xi_i`",
      "Role in Final Model"
    ],
    "rows": [
      [
        "**Comfortable Non-SV**",
        "`alpha_i == 0`",
        "**`> 1.0`**",
        "`0`",
        "Zero weight; completely ignored at inference"
      ],
      [
        "**Free Gutter SV**",
        "**`0 < alpha_i < C`**",
        "**`== 1.0` exact**",
        "`0`",
        "Anchors exact hyperplane & solves exact bias **`b`**"
      ],
      [
        "**Margin-Corridor SV**",
        "**`alpha_i == C`**",
        "`0 <= y_i f < 1`",
        "`0 < xi_i <= 1`",
        "Inside street curb; pulls boundary carefully toward itself"
      ],
      [
        "**Misclassified SV**",
        "**`alpha_i == C`**",
        "`< 0.0`",
        "**`xi_i > 1.0`**",
        "Wrong side; clamped safely at max pull force **`C`**!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Support Vectors",
      "definition": "Active subset of training points having non-zero dual weight `alpha_i > 0`.",
      "relevance": "Sole records stored inside kernel SVMs."
    },
    {
      "term": "Complementary Slackness (KKT)",
      "definition": "Optimality equation forcing `alpha_i * [y_i f_i - 1 + xi_i] = 0` on every row.",
      "relevance": "Mechanically zeros alpha outside gutters."
    },
    {
      "term": "Free (Unbounded) SV",
      "definition": "Support vector satisfying `0 < alpha_i < C` lying strictly on `|f(x)| = 1`.",
      "relevance": "Used strictly to recover bias intercept `b`."
    },
    {
      "term": "Bounded (Boxed) SV",
      "definition": "Support vector maxed out at box cap `alpha_i = C` (`violating margin`).",
      "relevance": "Caps single-outlier force to prevent warping."
    },
    {
      "term": "Support Vector Span / LOO Bound",
      "definition": "Theorem proving Leave-One-Out CV errors never exceed `(#Support Vectors) / N`.",
      "relevance": "Sparse SVs imply rock-solid generalization!"
    },
    {
      "term": "Zero-Sum Force Balance",
      "definition": "Dual constraint `Σ alpha_i y_i = 0` requiring equal total pull from both classes.",
      "relevance": "Physical equilibrium wrt bias translation `b`."
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Primal Weight Expansion & Dual Force Equilibrium",
      "equation": "w* = sum_{i in SV} alpha_i * y_i * x_i   with   sum_{i in SV} alpha_i * y_i = 0   and   0 <= alpha_i <= C",
      "note": "Both positive and negative SVs balance forces horizontally while shaping normal vector `w`."
    },
    {
      "name": "KKT Bias Recovery from Unbounded SV (`0 < alpha_s < C`)",
      "equation": "b* = y_s - w*^T x_s = y_s - sum_{i in SV} alpha_i * y_i * K(x_i, x_s)",
      "note": "Averaging `b*` across ALL free SVs maximizes floating-point numerical accuracy!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Production Kernel Inference Latency",
      "title": "Why Reducing SVs Speeds Edge Deployment 10x",
      "detail": "On a 10,000-sample dataset, `gamma=10` flagged `7,800` Support Vectors (`78%`), making prediction run `7,800` RBF evaluations per request. Tuning `gamma=0.2, C=2` cut SVs cleanly down to `620` (`6.2%`)!",
      "outcome": "Higher test accuracy AND 12.5x faster inference throughput."
    },
    {
      "domain": "Checking Outlier Immunity via Box Cap `0 <= alpha_i <= C`",
      "title": "How Soft-Margin Caps Poisoned Samples",
      "detail": "Even when one adversarial label flips far inside the opposite cluster (`x = (50, 50)`), its dual weight clamps cleanly at `alpha_i <= C` rather than blowing up infinitely.",
      "outcome": "Bounded influence protects street geometry cleanly against isolated outliers."
    }
  ],
  "pitfalls": [
    "Thinking ALL Support Vectors sit strictly on `|f(x)| = 1` (`true in Hard Margin, FALSE in Soft Margin where violators also become SVs with alpha_i = C`!).",
    "Using a bounded slacker (`alpha_s == C`) inside `b = y_s - w^T x_s` (`wrong! slack xi_s != 0 ruins b recovery — use 0 < alpha_s < C strictly`).",
    "Ignoring `clf.n_support_` (`e.g. [450, 450] out of 1,000 rows`) during hyperparameter search (`dead giveaway of excessive RBF gamma`!)."
  ],
  "bestPractices": [
    "Verify `abs(sum(alpha * y)) < 1e-6` whenever coding or inspecting dual QP solutions.",
    "Average `b` cleanly across all free margin vectors (`1e-5 < alpha_s < C - 1e-5`) for precision.",
    "Report `% Support Vectors = len(sv) / N_train` alongside accuracy as a sparsity & capacity check."
  ],
  "hintPrompt": "Suppose an RBF SVM trained on `1,000` points stores `920` Support Vectors (`alpha_i > 0`). Does that spell great compression or severe trouble (`either over-tiny C or excessive gamma`)?",
  "diagnosticQuestions": [
    {
      "id": "svm4_q1",
      "scenario": "In Soft-Margin SVM with C = 5.0, sample x_k has alpha_k = 5.0 (alpha_k == C). Where does x_k sit geometrically?",
      "options": [
        {
          "label": "A",
          "text": "Deep safely outside the gutter with zero slack"
        },
        {
          "label": "B",
          "text": "Inside or across the wrong side of the gutter (margin violator / boundary cap)"
        },
        {
          "label": "C",
          "text": "Not a support vector"
        },
        {
          "label": "D",
          "text": "Always dead on f(x) = +100"
        }
      ],
      "correct": "B",
      "explanation": "When alpha_k hits the upper box cap C, its complementary slackness allows non-zero slack xi_k >= 0 (inside or across the street)."
    },
    {
      "id": "svm4_q2",
      "scenario": "If an SVM retains 80 Support Vectors out of N = 1,000 training rows, what happens to inference speed compared to k-NN (`k=5` brute force)?",
      "options": [
        {
          "label": "A",
          "text": "Linear SVM runs O(P) independent of N; Kernel SVM only touches 80 rows instead of all 1,000 in k-NN"
        },
        {
          "label": "B",
          "text": "SVM must store all 1,000 rows identically to k-NN"
        },
        {
          "label": "C",
          "text": "k-NN runs faster because 5 < 80"
        },
        {
          "label": "D",
          "text": "SVM deletes feature weights during inference"
        }
      ],
      "correct": "A",
      "explanation": "SVM achieves sparse model compression: dual evaluation uses only the 80 alpha_i > 0 support vectors (or 1 merged vector w in linear case!)."
    }
  ],
  "labFileName": "support_vectors_kkt_lab.py",
  "teacherNote": "Show students BOTH **`alpha_i > 0`** classes side-by-side (`0 < alpha < C` = gutter wall with `xi = 0`, vs `alpha = C` = inside-street slacker with `xi > 0`). And emphasize why Leave-One-Out CV error can NEVER exceed `(# SVs) / N`!"
};

export default function Topic4() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
