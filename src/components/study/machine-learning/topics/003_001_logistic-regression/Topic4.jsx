import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic4_files/logistic_function_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Logistic function",
  "badgeCategory": "Mathematical Core • Sigmoid Activation",
  "heroSummary": "The Logistic (Sigmoid) function σ(z) = 1 / (1 + e^(-z)) bridges unbounded algebra (-∞, +∞) to valid probabilities (0, 1). Explore its S-shaped geometry, shift symmetry σ(-z) = 1 - σ(z), role of weight slope w and bias shift b, and its celebrated self-referential derivative σ'(z) = σ(z)(1 - σ(z)).",
  "kpis": [
    {
      "label": "Formula",
      "value": "1 / (1 + e^(-z))",
      "sub": "Smooth S-shaped activation"
    },
    {
      "label": "Domain & Range",
      "value": "ℝ → (0, 1)",
      "sub": "Strictly bounded open interval"
    },
    {
      "label": "Center Point",
      "value": "σ(0) = 0.5",
      "sub": "Steepest slope = 0.25"
    },
    {
      "label": "Clean Derivative",
      "value": "σ(z)(1 - σ(z))",
      "sub": "Drives effortless backprop/GD"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Logistic (Sigmoid) Function?",
      "body": "Defined as σ(z) = 1 / (1 + e^(-z)), the standard logistic function smoothly maps any real number z ∈ (-∞, +∞) onto an S-curve lying strictly inside (0, 1) without sharp kinks or jumps."
    },
    {
      "heading": "Why Do Classifiers Use Sigmoid Instead of a Hard Step Function?",
      "body": "A hard binary step (0 for z<0, 1 for z>=0) has zero derivative everywhere and breaks calculus at z=0, making Gradient Descent blind! Sigmoid is infinitely differentiable, smooth, and conveys uncertainty near the boundary."
    },
    {
      "heading": "How Do Weight w and Bias b Shape σ(w·x + b)?",
      "body": "Increasing magnitude |w| squeezes the S-curve vertically steeper toward a step; flipping sign w < 0 reverses the S from rising to falling. Changing bias b shifts the entire curve left or right, moving the 50% crossing point x* = -b / w."
    },
    {
      "heading": "When Does Sigmoid Run Into Saturation?",
      "body": "For extreme |z| > 6, σ(z) flattens close to 0 or 1 so its slope σ(z)(1-σ(z)) shrinks near zero — helpful against extreme outliers in logistic classifiers, yet the root cause of vanishing gradients in deep sigmoid networks."
    }
  ],
  "metaphors": [
    {
      "icon": "🎢",
      "title": "Smooth Railway S-Ramp",
      "text": "Instead of dropping off a vertical 90-degree cliff at z=0 (step function), a smooth S-ramp climbs gently at first, surges steeply across 0, and levels off calmly near 1.0."
    },
    {
      "icon": "🎚️",
      "title": "Steepness & Slider Controls",
      "text": "Parameter w turns the sharpness dial (gentle slope vs razor-sharp edge); bias b slides the entire curve horizontally along the track."
    },
    {
      "icon": "🔄",
      "title": "Odd-Symmetric Mirror",
      "text": "Rotating the S-curve 180 degrees around (0, 0.5) maps it onto itself: moving +2 units right adds just as much probability as moving -2 units left subtracts (σ(-z) = 1 - σ(z))."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Input z",
      "σ(z) Exact Value",
      "Slope σ'(z) = σ(1-σ)",
      "Physical Interpretation"
    ],
    "rows": [
      [
        "z = -6.0",
        "0.0025 (0.25%)",
        "0.0025",
        "Nearly certain Class 0; flat tail saturation"
      ],
      [
        "z = -2.0",
        "0.1192 (11.9%)",
        "0.1050",
        "Moderate tilt toward Class 0"
      ],
      [
        "z = 0.0",
        "0.5000 (50.0%)",
        "0.2500 (MAX)",
        "Exact decision indifference; steepest sensitivity"
      ],
      [
        "z = +2.0",
        "0.8808 (88.1%)",
        "0.1050",
        "Mirror complement of z=-2 (1 - 0.1192)"
      ],
      [
        "z = +6.0",
        "0.9975 (99.8%)",
        "0.0025",
        "Nearly certain Class 1; flat upper tail"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sigmoid / Standard Logistic Curve",
      "definition": "Continuous strictly increasing function σ(z) = 1/(1 + e^(-z)) bounded smoothly inside (0, 1).",
      "relevance": "Converts linear scores into probabilities."
    },
    {
      "term": "Inflection Point (z = 0)",
      "definition": "Center point where curvature flips from convex (below 0.5) to concave (above 0.5) and slope peaks at 0.25.",
      "relevance": "Marks exact 50% uncertainty cutoff."
    },
    {
      "term": "Asymptotes (y = 0, y = 1)",
      "definition": "Horizontal ceiling and floor approached exponentially without ever touching at finite z.",
      "relevance": "Prevents confident zero division when numerically safeguarded."
    },
    {
      "term": "Saturation / Vanishing Gradient Tail",
      "definition": "Flat ends where |z| > 5 cause σ'(z) -> 0, slowing updates if paired with wrong loss (like MSE).",
      "relevance": "Explains why Binary Cross-Entropy cancels σ'(z) cleanly!"
    }
  ],
  "studioMode": "sigmoid_curve",
  "formulas": [
    {
      "name": "Two Equivalent Algebraic Forms of Sigmoid",
      "equation": "σ(z) = 1 / (1 + e^(-z))  =  e^z / (1 + e^z)",
      "notes": "Use 1/(1+e^(-z)) when z >= 0 and e^z/(1+e^z) when z < 0 to guarantee zero overflow!"
    },
    {
      "name": "Symmetry & Calculus Derivative",
      "equation": "σ(-z) = 1 - σ(z)   |   dσ/dz = σ(z) · (1 - σ(z))",
      "notes": "At z=0, slope = 0.5 * 0.5 = 0.25 (maximum possible derivative)."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Python Lab",
      "title": "Fixing OverflowError at z = -1000",
      "detail": "When Tuhina fed raw z = -1000 into naive `1 / (1 + math.exp(-z))`, Python raised `OverflowError`. Switching to branch-safe form `exp(z)/(1+exp(z))` for negative z fixed inference instantly."
    },
    {
      "location": "Ichapur IoT Sensor Gate",
      "title": "Calibrating Steepness Weight w",
      "detail": "Mahima tuned w from 0.4 (gradual ramp across 5–10°C) up to 2.5 so voltage warning alerts transitioned crisply across a tight 1°C safety margin."
    }
  ],
  "pitfalls": [
    "Computing `1 / (1 + math.exp(-z))` directly when z = -900, triggering `OverflowError: math range error`.",
    "Expecting σ(z) to hit exact 0.0 or 1.0 mathematically — it only approaches asymptotes without reaching them at finite inputs.",
    "Confusing Sigmoid (maps into (0, 1)) with Tanh (maps into (-1, +1))."
  ],
  "bestPractices": [
    "Implement branch-safe Sigmoid (`exp(z)/(1+exp(z))` for z < 0) or clamp z within [-35, 35].",
    "Verify derivative code analytically via `p * (1 - p)` instead of calling `exp()` a second time.",
    "Remember 50% crossing always solves `x* = -b / w` for 1D inputs."
  ],
  "hintPrompt": "Verify quickly by mental math: without using a calculator, if you know σ(+1.5) ≈ 0.818, what must σ(-1.5) equal, and what is its derivative σ'(+1.5)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For a 1D logistic model σ(2.0 · x - 8.0), at what input value x does the predicted probability equal exactly 0.50?",
      "options": [
        {
          "label": "A",
          "text": "x = 4.0"
        },
        {
          "label": "B",
          "text": "x = -8.0"
        },
        {
          "label": "C",
          "text": "x = 2.0"
        },
        {
          "label": "D",
          "text": "x = 0.0"
        }
      ],
      "correct": "A",
      "explanation": "Setting 2x - 8 = 0 yields x* = -(-8)/2 = 4.0, where σ(0) = 0.50."
    },
    {
      "id": 2,
      "scenario": "If σ(z) = 0.80 at some point z, what is the exact slope (derivative dσ/dz) at that point?",
      "options": [
        {
          "label": "A",
          "text": "0.16"
        },
        {
          "label": "B",
          "text": "0.80"
        },
        {
          "label": "C",
          "text": "0.20"
        },
        {
          "label": "D",
          "text": "0.64"
        }
      ],
      "correct": "A",
      "explanation": "dσ/dz = σ(z)(1 - σ(z)) = 0.80 × 0.20 = 0.16."
    }
  ],
  "labFileName": "logistic_function_lab.py",
  "teacherNote": "Memorize two handy anchors for fast exam mental math: σ(0) = 0.50, σ(1) ≈ 0.73, σ(2) ≈ 0.88, and remember the miracle formula σ(ln(k)) = k / (k + 1)!"
};

export default function Topic4() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
