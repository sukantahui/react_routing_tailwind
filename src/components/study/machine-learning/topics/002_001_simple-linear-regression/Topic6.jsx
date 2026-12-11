import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic6_files/regression_line_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Regression line",
  "badgeCategory": "Geometric View • Line of Best Fit",
  "heroSummary": "Geometrically, the regression line (line of best fit) is the unique straight line cutting through a 2D scatter cloud that minimizes total squared vertical distance to every observed point, passing strictly through the mean anchor (x̄, ȳ).",
  "kpis": [
    {
      "label": "Geometric Criterion",
      "value": "Min Σ e_i²",
      "sub": "Vertical squared gaps"
    },
    {
      "label": "Pivot Anchor",
      "value": "(x̄, ȳ)",
      "sub": "Exact centroid of data"
    },
    {
      "label": "Balance Property",
      "value": "Σ e_i = 0",
      "sub": "Positive & negative errors cancel"
    },
    {
      "label": "Degrees of Freedom",
      "value": "n - 2",
      "sub": "Two constraints determine line"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Regression Line?",
      "body": "It is the visual line plotting ŷ = b0 + b1·x across the observed predictor span [x_min, x_max], representing the average expected path through noisy scatter points."
    },
    {
      "heading": "Why Is It Uniquely 'Best'?",
      "body": "Infinite straight lines can cross a point cloud, and several might give Σe_i = 0 by pivoting on (x̄, ȳ). Only ONE line simultaneously minimizes the sum of squared vertical offsets SSE."
    },
    {
      "heading": "How Does It Differ from Connecting Dots?",
      "body": "Connecting adjacent points zig-zags through random noise ε and predicts nonsense on new values; the regression line trades exact training hits for smooth generalization."
    },
    {
      "heading": "When Is a Straight Line Visually Valid?",
      "body": "When points form an elliptical or cigar-shaped band around a straight axis without systematic bends, curves, or isolated extreme leverage outliers."
    }
  ],
  "metaphors": [
    {
      "icon": "🪀",
      "title": "Stiff Spring Pivot at (x̄, ȳ)",
      "text": "Imagine every data point tugging vertically with a Hooke's Law spring whose stored energy is ½·k·e_i². The line settles at minimum total spring energy!"
    },
    {
      "icon": "🚂",
      "title": "Straight Railway Track Through Hills",
      "text": "Rather than climbing every tiny mound (noise), engineers lay a smooth straight grade balancing cuts above and fills below."
    },
    {
      "icon": "⚖️",
      "title": "Seesaw Torque Equilibrium",
      "text": "Both vertical forces cancel (Σe_i = 0) AND rotational torque around the pivot cancels (Σ(x_i - x̄)e_i = 0)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Line Candidate",
      "Passes Through (x̄, ȳ)?",
      "Σe_i = 0?",
      "Minimizes Σe_i²?"
    ],
    "rows": [
      [
        "OLS Regression Line",
        "Yes (always)",
        "Yes (always)",
        "Yes — unique global minimum"
      ],
      [
        "Wrong-Slope Pivot Line",
        "Yes",
        "Yes",
        "No — strictly higher SSE"
      ],
      [
        "Median-Median Line (Tukey)",
        "Approximately",
        "Not guaranteed",
        "No — minimizes robustness to outliers"
      ],
      [
        "Connecting First & Last Point",
        "Rarely",
        "Rarely",
        "No — ignores middle (n-2) points"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Line of Best Fit",
      "definition": "Common visual name for the OLS regression line minimizing vertical squared error.",
      "relevance": "Visualizes signal strength and tightness of point clustering immediately."
    },
    {
      "term": "Scatter Envelope / Band",
      "definition": "Width of data points above and below the regression line.",
      "relevance": "Narrow envelope indicates high R² and low prediction uncertainty."
    },
    {
      "term": "Anscombe's Quartet",
      "definition": "Four wildly different datasets sharing nearly identical mean, variance, correlation, and fitted regression line.",
      "relevance": "Famous proof that inspecting the scatter plot around the regression line is non-negotiable!"
    },
    {
      "term": "Torque Balance (Σ x_i·e_i = 0)",
      "definition": "Condition ensuring points far left and far right do not exert net rotational pull on the fitted line.",
      "relevance": "Gives mechanical intuition for the second Normal Equation."
    }
  ],
  "studioMode": "slope_intercept_ols",
  "formulas": [
    {
      "name": "Spring Energy / SSE Objective",
      "equation": "SSE(b0, b1) = Σ_{i=1..n} [ y_i - (b0 + b1·x_i) ]²",
      "notes": "Squaring penalizes large vertical gaps heavily and makes the surface smooth and convex."
    },
    {
      "name": "Line Through Centroid Form",
      "equation": "ŷ - ȳ = b1 · (x - x̄)",
      "notes": "Point-slope representation anchoring the regression line visibly at (x̄, ȳ)."
    }
  ],
  "caseStudies": [
    {
      "location": "New Town Flat Sales Visual Audit",
      "title": "Spotting a Non-Linear Curve Under a Straight Line",
      "detail": "Plotting prices across 500 to 3500 sq ft showed small studios and luxury penthouses rising slightly faster than the middle tier — clear only after overlaying the regression line on the scatter plot."
    },
    {
      "location": "Coder & AccoTax Classroom Demo",
      "title": "Comparing Naive Two-Point Line vs True OLS Line",
      "detail": "Mahima drew a ruler line joining just the lowest and highest points; Python proved her ruler line had 34% higher SSE than the true OLS line across all 10 students."
    }
  ],
  "pitfalls": [
    "Plotting a fitted line across X ranges far beyond the dataset without marking extrapolation boundaries.",
    "Drawing a line solely by joining min(X) and max(X), throwing away information from all interior points.",
    "Trusting an impressive regression line equation without checking a scatter plot (Anscombe's Quartet trap)."
  ],
  "bestPractices": [
    "Plot raw scatter points, the OLS line, and the centroid marker (x̄, ȳ) together on every diagnostic chart.",
    "Verify numerically that slight perturbations (±0.1) to slope or intercept strictly increase SSE.",
    "Annotate the line directly on the graph with ŷ = b0 + b1·x and R²."
  ],
  "hintPrompt": "Any straight line passing through (x̄, ȳ) satisfies Σe_i = 0! Why does the OLS regression line STILL beat every other line passing through (x̄, ȳ)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which geometric statement holds true for EVERY OLS regression line containing an intercept?",
      "options": [
        {
          "label": "A",
          "text": "It passes through (x̄, ȳ) and makes Σe_i = 0"
        },
        {
          "label": "B",
          "text": "It must pass through the origin (0, 0)"
        },
        {
          "label": "C",
          "text": "It must touch at least two observed points exactly"
        },
        {
          "label": "D",
          "text": "Half of the points always lie strictly on the line"
        }
      ],
      "correct": "A",
      "explanation": "An OLS line with intercept always passes through centroid (x̄, ȳ) and satisfies zero residual sum Σe_i = 0, even if zero data points lie directly on it."
    },
    {
      "id": 2,
      "scenario": "If you draw any other line passing through (x̄, ȳ) with a slightly tilted slope compared to OLS b1, what happens?",
      "options": [
        {
          "label": "A",
          "text": "Σe_i remains 0, but total squared error SSE strictly increases"
        },
        {
          "label": "B",
          "text": "SSE stays identical"
        },
        {
          "label": "C",
          "text": "Σe_i becomes negative"
        },
        {
          "label": "D",
          "text": "Correlation r drops to zero"
        }
      ],
      "correct": "A",
      "explanation": "Every line through (x̄, ȳ) balances Σe_i = 0, yet the OLS slope b1 achieves the unique minimum SSE."
    }
  ],
  "labFileName": "regression_line_lab.py",
  "teacherNote": "Run the Python perturbation test live: nudging b1 by just ±0.1 proves immediately to students that OLS sits at the bottom of a clean parabola!"
};

export default function Topic6() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
