import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic0_files/model_complexity_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Model complexity",
  "badgeCategory": "Hypothesis Flexibility • Degrees of Freedom & Capacity Control",
  "heroSummary": "Model Complexity measures the representational flexibility (effective capacity / degrees of freedom) of a Machine Learning hypothesis space—controlled by polynomial degree, tree depth, neighbor count 1/k, feature count, and regularization strength lambda.",
  "kpis": [
    {
      "label": "Linear Line",
      "value": "Low Capacity",
      "sub": "1 slope + 1 intercept"
    },
    {
      "label": "Poly / Tree",
      "value": "Scales Fast",
      "sub": "Up to 2^D leaves"
    },
    {
      "label": "KNN Rule",
      "value": "1 / k",
      "sub": "Small k = high complexity!"
    },
    {
      "label": "Validation Rule",
      "value": "Match True Signal",
      "sub": "Neither stiff nor wiggly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Model Complexity in Machine Learning?",
      "body": "Model complexity quantifies the richness of functions an estimator can express—from rigid 2-parameter lines (`low complexity`) to degree-12 curves, unconstrained trees (`max_depth=None`), or `k=1` Nearest Neighbors (`extreme non-parametric complexity`)."
    },
    {
      "heading": "Why Does Choosing Wrong Complexity Hurt Predictive Accuracy?",
      "body": "Too little complexity renders the model blind to real curved or interaction rules (`Underfitting`); excess complexity grants enough free parameters to bend violently around random training noise (`Overfitting`)."
    },
    {
      "heading": "How Do Knobs Across Algorithms Shift Model Complexity?",
      "body": "Tree complexity climbs with `max_depth` and `max_leaf_nodes` and drops with `min_samples_leaf` / `ccp_alpha`. Linear complexity grows with polynomial degree / feature count and shrinks with `Ridge alpha` (`or inverse C` in Logistic/SVM). KNN complexity INCREASES as `k` shrinks toward `1`!"
    },
    {
      "heading": "When Should Model Complexity Expand as Dataset Size Grows?",
      "body": "More diverse labeled training samples constrain complex patterns tightly without overfitting—meaning deep networks or deeper trees (`depth 6..8`) only earn their keep once `N` scales cleanly upward (`thousands vs dozens`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🪢",
      "title": "Rigid Steel Bar vs Elastic Wire",
      "text": "A straight steel bar (`Deg 1`) refuses to bend even when the road curves (`High Bias`); a loose thin wire (`Deg 9`) twists around every tiny pebble (`High Variance`)."
    },
    {
      "icon": "🎹",
      "title": "Degrees of Freedom Dial",
      "text": "Adding parameters increases knobs to match data—too few knobs play one flat chord, too many knobs mimic random static background noise."
    },
    {
      "icon": "🔁",
      "title": "Inverted KNN Complexity (`1/k`)",
      "text": "Watch out on exams: in Decision Trees bigger `max_depth` = HIGHER complexity, whereas in KNN smaller `k=1` = HIGHEST complexity and `k=N` = lowest constant line!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Algorithm Family",
      "Low-Complexity Knobs",
      "High-Complexity Knobs",
      "Complexity Trap"
    ],
    "rows": [
      [
        "Polynomial Regression",
        "`degree=1`, high Ridge `alpha`",
        "`degree=9+`, zero regularization",
        "Wild Runge oscillations between sparse endpoints"
      ],
      [
        "Decision Trees (`CART`)",
        "`max_depth=1..2`, high `min_samples_leaf`",
        "`max_depth=None`, `min_samples_leaf=1`",
        "Micro-leaves isolating 1 noisy row"
      ],
      [
        "K-Nearest Neighbors",
        "Large `k` (`e.g. k=51`)",
        "Tiny `k` (`k=1` or `k=3`)",
        "Inverse direction: tiny `k` has highest flexibility!"
      ],
      [
        "RBF SVM",
        "Small `C`, small `gamma`",
        "Huge `C`, huge `gamma`",
        "Tight islands hugging individual points"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hypothesis Space (H)",
      "definition": "Total set of candidate functions from which `.fit()` may select.",
      "relevance": "Setting hyperparameters restricts or widens H."
    },
    {
      "term": "Degrees of Freedom (`df`)",
      "definition": "Effective number of independent parameters free to respond to noisy observations (`shrunk smoothly by Ridge penalty`).",
      "relevance": "Explains why penalized regression has lower effective complexity than unpenalized OLS."
    },
    {
      "term": "Effective Complexity vs Parameter Count",
      "definition": "Raw weights alone don't capture complexity cleanly—strongly regularized 1,000-weight Ridge models behave much smoother than unregularized 15-weight polynomials.",
      "relevance": "Regularization controls *effective* complexity."
    },
    {
      "term": "VC Dimension",
      "definition": "Theoretical measure of largest point set a classifier family can shatter arbitrarily.",
      "relevance": "Bounds worst-case generalization error gap."
    }
  ],
  "studioMode": "complexity",
  "formulas": [
    {
      "name": "Polynomial Free Parameter Count (`1D`)",
      "equation": "P(degree) = degree + 1   (e.g. Deg 9 = 10 weights)",
      "notes": "In d multivariate dimensions, combinations grow combinatorially as C(d + deg, deg)!"
    },
    {
      "name": "Effective Degrees of Freedom in Ridge Regression",
      "equation": "df(lam) = trace( X (X^T X + lam * I)^(-1) X^T ) = Sum_j [ sigma_j^2 / (sigma_j^2 + lam) ]",
      "notes": "At `lam = 0`, `df = p`; as `lam -> infinity`, effective complexity shrinks smoothly toward 0!"
    },
    {
      "name": "Tree Maximum Capacity Upper Bound",
      "equation": "Max_Regions(depth D) = 2^D",
      "notes": "Exponential flexibility doubling per added depth layer."
    },
    {
      "name": "KNN Effective Complexity Heuristic",
      "equation": "df_knn ≈ N / k   (at k=1 -> N degrees of freedom!)",
      "notes": "Notice how `k=1` consumes `100%` of N degrees of freedom fitting 1 parameter per training row."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Power Grid Demand",
      "title": "Mismatching Linear Model to U-Shaped Temperature Curve",
      "detail": "AC power jumps in hot summer AND heaters raise load slightly in cold winter—Degree 1 linear (`low complexity`) missed the U-shape completely until Degree 2 unlocked."
    },
    {
      "location": "Bengaluru Credit Tree Calibration",
      "title": "Controlling Exponential Tree Complexity",
      "detail": "Dropping `max_depth` from unconstrained (`12` levels, `290` leaves) to `depth=4` (`13` leaves) cut Test error gap cleanly by `11%`."
    },
    {
      "location": "KNN Retail Churn Confusion",
      "title": "Student Inverted Complexity Knob (`k=1 vs k=35`)",
      "detail": "Raising `k` upward moved KNN LEFTWARD on the complexity curve (`smoother, lower variance`), unlike raising `max_depth` in trees!"
    },
    {
      "location": "Multivariate Feature Explosion",
      "title": "Degree-3 Polynomial Across 20 Inputs Generated 1,771 Columns",
      "detail": "`PolynomialFeatures(3)` over 20 attributes overwhelmed 400 training rows until scaled down + Ridge regularized."
    }
  ],
  "pitfalls": [
    "Assuming bigger numeric hyperparameter always equals higher complexity (`false for KNN k and SVM/LogReg regularization penalties!`).",
    "Forgetting multivariate polynomial expansion explodes features combinatorially (`C(d+deg, deg)`).",
    "Confusing training runtime speed with hypothesis complexity (`k=1 KNN trains in 0ms yet has huge effective capacity!`).",
    "Selecting complexity by picking minimum Training Loss (`always favors maximum complexity!`)."
  ],
  "bestPractices": [
    "Verify hyperparameter direction (`higher max_depth/gamma/C -> higher capacity; higher alpha/lambda/k/min_samples_leaf -> lower capacity`).",
    "Plot **Validation Curves** sweeping complexity parameters on Train vs CV (`accuracy_score` or `neg_RMSE`).",
    "Pair richer hypothesis classes (`Deg 4, GBDT`) cleanly with explicit regularization (`alpha, ccp_alpha, min_samples_leaf`).",
    "Prefer simplest complexity tied within 1 standard error across validation folds (`Occam's Razor`)."
  ],
  "hintPrompt": "Click across `Deg 1 -> Deg 3 -> Deg 9` inside the SVG curve studio below—watch how `Deg 1` misses the wave (`Underfit`), `Deg 3` traces the clean signal (`90% Test`), and `Deg 9` loops wildly through noise!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which hyperparameter change **DECREASES** effective model complexity?",
      "options": [
        {
          "label": "A",
          "text": "Increasing `k` from `1` to `25` in `KNeighborsClassifier` (or increasing `alpha` in Ridge)"
        },
        {
          "label": "B",
          "text": "Increasing `max_depth` from `3` to `15` in `DecisionTreeClassifier`"
        },
        {
          "label": "C",
          "text": "Increasing `C` from `0.01` to `100` in `SVC`"
        },
        {
          "label": "D",
          "text": "Increasing polynomial degree from `2` to `8`"
        }
      ],
      "correct": "A",
      "explanation": "Larger neighborhood `k` averages broader neighbors (`smoother`); higher Ridge `alpha` shrinks weights toward zero."
    },
    {
      "id": 2,
      "scenario": "As `max_depth` in CART increases from `1 -> 12`, why can Training Error never rise while Testing Error forms a U-shape?",
      "options": [
        {
          "label": "A",
          "text": "Extra depth creates strictly nested partitions refining training purity toward 0, whereas unseen noise variance climbs once depth passes true signal!"
        },
        {
          "label": "B",
          "text": "Because deeper trees drop noisy training samples silently."
        },
        {
          "label": "C",
          "text": "Because test targets always invert past depth 5."
        },
        {
          "label": "D",
          "text": "Because training sets automatically scale down to 10 rows."
        }
      ],
      "correct": "A",
      "explanation": "Nested refinement strictly lowers or ties training impurity while excess splits eventually memorize sample noise."
    }
  ],
  "labFileName": "model_complexity_lab.py",
  "teacherNote": "Master which way every knob moves complexity! On board & technical interviews, students frequently mix up `KNN k` (`small = complex`) and `Logistic C` (`big = complex`) vs `Ridge alpha` (`big = simple`)."
};

export default function Topic0() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
