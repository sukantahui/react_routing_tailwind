import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic7_files/prediction_using_a_regression_equation_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Prediction using a regression equation",
  "badgeCategory": "Inference • Interpolation vs Extrapolation",
  "heroSummary": "Once b0 and b1 are fitted from training data, plugging any new input x_new into ŷ_new = b0 + b1·x_new produces an immediate point forecast — provided x_new lies safely inside the observed interpolation span rather than risky extrapolation.",
  "kpis": [
    {
      "label": "Point Forecast",
      "value": "ŷ = b0 + b1·x_new",
      "sub": "Estimated conditional mean"
    },
    {
      "label": "Safe Zone",
      "value": "[x_min, x_max]",
      "sub": "Interpolation range"
    },
    {
      "label": "Uncertainty Center",
      "value": "Lowest at x̄",
      "sub": "Band widens with (x_new - x̄)²"
    },
    {
      "label": "Prediction vs Mean",
      "value": "PI > CI",
      "sub": "Single outcome adds ±σ² noise"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Regression Prediction?",
      "body": "Prediction uses the fitted rule ŷ_new = b0 + b1·x_new to estimate the unseen outcome Y for a brand-new input x_new not necessarily present in training rows."
    },
    {
      "heading": "Why Is Interpolation Reliable While Extrapolation Is Dangerous?",
      "body": "Inside [x_min, x_max], linearity has been directly observed. Far outside [x_min, x_max], the straight trend often bends, saturates, or hits biological/economic limits (e.g., studying 20 hours/day scoring 160 marks!)."
    },
    {
      "heading": "How Wide Is Forecast Uncertainty Around x_new?",
      "body": "Even an unbiased point forecast sits inside an expanding hyperbolic uncertainty funnel proportional to (x_new - x̄)². Moreover, forecasting one individual student (Prediction Interval) is wider than forecasting the cohort mean (Confidence Interval)."
    },
    {
      "heading": "When Must Prediction Be Avoided?",
      "body": "Avoid extrapolating more than ~15–20% beyond the observed X boundaries, predicting across regime shifts (e.g., pre-pandemic vs post-pandemic demand), or predicting out-of-bounds capped metrics like marks > 100."
    }
  ],
  "metaphors": [
    {
      "icon": "🌉",
      "title": "Bridge Span vs Open Air",
      "text": "Interpolation walks across a bridge anchored between sturdy piers [x_min, x_max]; extrapolation steps off the end of the plank assuming the road continues straight."
    },
    {
      "icon": "🔦",
      "title": "Flashlight Beam Spread",
      "text": "Forecast uncertainty is crispest at the center (x̄) and flares wider like a flashlight beam as x_new moves out toward the margins."
    },
    {
      "icon": "🎯",
      "title": "Individual Dart vs Average Score",
      "text": "Predicting the average score of 100 students studying 6 hours (narrow CI) is far tighter than predicting Swadeep's single exam score (wide PI including individual ε)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Concept",
      "Interpolation",
      "Extrapolation"
    ],
    "rows": [
      [
        "Input Location",
        "x_new ∈ [x_min, x_max]",
        "x_new < x_min  or  x_new > x_max"
      ],
      [
        "Empirical Evidence",
        "Trend slope verified near x_new",
        "Zero observed examples in region"
      ],
      [
        "Uncertainty Funnel",
        "Tightest near x̄",
        "Grows quadratically with (x_new - x̄)²"
      ],
      [
        "Domain Failure Example",
        "Marks at 6.5 hrs (training 2–9 hrs)",
        "Predicting 135 marks at 16 hrs (cap is 100!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Point Forecast (ŷ_new)",
      "definition": "Single expected value output by ŷ = b0 + b1·x_new before adding confidence margins.",
      "relevance": "Used directly for revenue targets, capacity budgets, and comparative estimates."
    },
    {
      "term": "Interpolation Range",
      "definition": "Closed interval [min(X), max(X)] spanned by training predictors.",
      "relevance": "Defines the safe operating zone of a fitted regression line."
    },
    {
      "term": "Extrapolation Risk",
      "definition": "Evaluating ŷ = b0 + b1·x_new far outside observed training X bounds.",
      "relevance": "Can predict impossible values (negative flat prices, >100% pass scores)."
    },
    {
      "term": "Confidence Interval vs Prediction Interval",
      "definition": "CI bands the uncertain average E[Y | x_new]; PI bands an actual individual outcome Y_new = E[Y|x_new] + ε.",
      "relevance": "Prediction Intervals are always strictly wider because an individual observation carries extra error σ²."
    }
  ],
  "studioMode": "prediction_extrapolation",
  "formulas": [
    {
      "name": "Standard Error of Mean Forecast E[Y | x_new]",
      "equation": "SE(ŷ_mean) = s_e · sqrt( 1/n + (x_new - x̄)² / S_xx )",
      "notes": "Achieves its global minimum at x_new = x̄ and widens symmetrically away from x̄."
    },
    {
      "name": "Standard Error of Single Individual Prediction Y_new",
      "equation": "SE(Y_pred) = s_e · sqrt( 1 + 1/n + (x_new - x̄)² / S_xx )",
      "notes": "Notice the extra '1 +' inside the radical accounting for single-row irreducible variance σ²!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Marks Model",
      "title": "Capping Impossible Scores Above 100",
      "detail": "Trained on 2 to 9 study hours (y = 27.5 + 6.9·Hours), predicting for 7 hours (interpolation) gives 75.8 marks reliably. Extrapolating to 14 hours outputs 124.1 marks — mathematically exceeding the 100-mark exam ceiling!"
    },
    {
      "location": "Durgapur Steel Plant Maintenance",
      "title": "Narrow Mean Forecast vs Wide Unit Interval",
      "detail": "A supervisor can quote average daily repair cost within ±₹1,200 (CI for mean), whereas budgeting for a single emergency breakdown requires the wider ±₹5,400 individual PI."
    }
  ],
  "pitfalls": [
    "Extrapolating straight trends blindly until predictions turn negative or exceed physical caps (100 marks, 100%).",
    "Quoting a Confidence Interval for the mean when a user actually asked for a range covering one individual case (PI).",
    "Using a model trained solely on one season or branch to predict across structurally altered regimes without recalibration."
  ],
  "bestPractices": [
    "Return an explicit '[INTERPOLATION]' vs '[EXTRAPOLATION WARNING]' flag inside prediction functions whenever x_new leaves [x_min, x_max].",
    "Always pair high-stakes point predictions with an approximate Prediction Interval ŷ ± t·SE(Y_pred).",
    "Check physical bounds (e.g., non-negativity, score ceiling) on every predicted output."
  ],
  "hintPrompt": "At x_new = x̄, does uncertainty shrink to zero? Why does SE(Y_pred) stay >= s_e even with infinite training samples (n → ∞)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A training dataset covers house areas between 600 and 1,800 sq ft, yielding Price(₹L) = 5 + 0.055 × Area. Predicting for a 1,250 sq ft flat vs a 5,000 sq ft villa represents:",
      "options": [
        {
          "label": "A",
          "text": "1,250 sq ft is Interpolation (reliable); 5,000 sq ft is Extrapolation (high risk)"
        },
        {
          "label": "B",
          "text": "Both are safe interpolations since Area > 0"
        },
        {
          "label": "C",
          "text": "Both are extrapolations"
        },
        {
          "label": "D",
          "text": "5,000 sq ft has narrower standard error because X is larger"
        }
      ],
      "correct": "A",
      "explanation": "1,250 lies strictly inside [600, 1800], whereas 5,000 lies nearly triple max(X), risking severe extrapolation error."
    },
    {
      "id": 2,
      "scenario": "Why is a 95% Prediction Interval for one individual house's selling price ALWAYS wider than a 95% Confidence Interval for the average price of flats of that size?",
      "options": [
        {
          "label": "A",
          "text": "An individual sale includes single-flat random noise ε on top of line estimation uncertainty"
        },
        {
          "label": "B",
          "text": "Prediction intervals drop the intercept b0"
        },
        {
          "label": "C",
          "text": "Prediction intervals square the slope"
        },
        {
          "label": "D",
          "text": "Confidence intervals ignore sample size n"
        }
      ],
      "correct": "A",
      "explanation": "SE(Y_pred) includes the extra '1 +' term representing irreducible noise variance σ² for a single observation."
    }
  ],
  "labFileName": "prediction_using_a_regression_equation_lab.py",
  "teacherNote": "Have students run prediction scripts that enforce range alerts (`INTERPOLATION` vs `EXTRAPOLATION WARNING`): building safety rails directly into ML wrappers is vital engineering discipline."
};

export default function Topic7() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
