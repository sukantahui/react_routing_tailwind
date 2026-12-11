import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic12_files/interpreting_patterns_and_relationships_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Interpreting patterns and relationships",
  "badgeCategory": "Signal Discovery & Synthesis",
  "heroSummary": "Distinguish true predictive signal from noise by evaluating relationships across four dimensions (Direction, Form, Strength, Outliers) while hunting down hidden subgroups, non-linear curves, Simpson's Paradox, and confounding drivers.",
  "kpis": [
    {
      "label": "4-Part Read",
      "value": "Dir · Form · Strength · Dev",
      "sub": "Scatter checklist"
    },
    {
      "label": "Non-Linear Cue",
      "value": "Curved Residuals / r ≈ 0",
      "sub": "Needs polynomial/tree"
    },
    {
      "label": "Simpson Trap",
      "value": "Aggregate Reverses Subgroup",
      "sub": "Hue faceting exposes"
    },
    {
      "label": "Confounder Check",
      "value": "Z -> X and Z -> Y",
      "sub": "Never confuse with cause"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Pattern Interpretation Involve?",
      "body": "Synthesizing univariate shapes, bivariate plots, and grouped statistics to explain WHY variables move together and which model family fits best."
    },
    {
      "heading": "Why Can Aggregate Patterns Reverse?",
      "body": "Simpson's Paradox happens when an ignored confounding category (e.g. Campus Difficulty or Flat Locality) reverses the apparent aggregate trend inside every subgroup!"
    },
    {
      "heading": "How to Read Any Bivariate Plot?",
      "body": "Assess Direction (positive/negative), Form (linear, exponential, parabolic, step), Strength (tightness around curve), and Unusual Deviations."
    },
    {
      "heading": "When Do Relationships Signal Feature Engineering?",
      "body": "Curved trends motivate polynomial/log terms; fanned variance suggests target log transform; separated diagonal bands motivate interaction terms (`X1 * X2`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🌀",
      "title": "Simpson's Paradox in Batch Admissions",
      "text": "Combining Easy vs Hard test batches can make overall attendance look weakly correlated with marks even when attendance strongly raises scores inside BOTH batches!"
    },
    {
      "icon": "🌡️",
      "title": "Hidden Thermometer Confounder",
      "text": "Cooler AC electricity bills correlate with ice cream sales in Salt Lake — not because ice cream melts ACs, but because May heat drives both."
    },
    {
      "icon": "🔍",
      "title": "Layered Subgroup Detective",
      "text": "Always color scatter plots by categorical features (`hue`) so hidden subgroup stripes never Masquerade as noisy scatter."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Observed Pattern",
      "Hidden Mechanism",
      "Wrong Interpretation",
      "Correct EDA Conclusion"
    ],
    "rows": [
      [
        "Curved parabola (U)",
        "Non-linear optimum / saturation",
        "r = 0 => useless feature!",
        "Add squared feature or use Decision Trees"
      ],
      [
        "Positive overall, negative inside groups",
        "Simpson's Paradox via confounder",
        "Trust aggregate correlation blindly",
        "Condition/include confounding category in model"
      ],
      [
        "Flat horizontal band at top/bottom",
        "Ceiling/floor censoring or quantization",
        "Continuous unconstrained growth",
        "Treat boundary cap carefully"
      ],
      [
        "Two diverging rays from origin",
        "Multiplicative interaction (`X1 * X2`)",
        "Pure additive linear effect",
        "Create explicit interaction term `X1 * X2`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Simpson's Paradox",
      "definition": "A trend appearing across multiple separate subgroups disappears or completely reverses when subgroups are pooled together.",
      "relevance": "One of the deadliest statistical traps in tabular business analytics."
    },
    {
      "term": "Interaction Effect",
      "definition": "When the effect of feature X₁ on Y depends directly on the value of another feature X₂ (non-parallel subgroup slopes).",
      "relevance": "Requires `X1 * X2` product features for Linear Models or Tree splits."
    },
    {
      "term": "Saturation / Diminishing Returns",
      "definition": "Curved relationship where increasing X initially lifts Y steeply, then flattens out past a threshold.",
      "relevance": "Modeled cleanly using `log(X)` or `sqrt(X)` rather than raw straight lines."
    },
    {
      "term": "Stratification / Conditioning",
      "definition": "Holding a confounding variable fixed (`groupby` / `hue` / `FacetGrid`) to inspect clean within-group trends.",
      "relevance": "Isolates genuine direct effects cleanly."
    }
  ],
  "studioMode": "correlation_scatter",
  "formulas": [
    {
      "name": "Diminishing Returns Transform",
      "equation": "y_hat = b0 + b1 * log(1 + x)   (when curve flattens right)",
      "notes": "Linearizes saturating phenomena such as ad spend vs clicks or study hours past burnout."
    },
    {
      "name": "Interaction Feature Model",
      "equation": "y_hat = b0 + b1*x1 + b2*x2 + b3*(x1 * x2)",
      "notes": "Captures diverging slopes between subgroups (e.g. Area slope in Barrackpore vs Salt Lake!)."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata vs Barrackpore Real Estate Slopes",
      "title": "Unequal Price-per-SqFt Interactions",
      "detail": "Scatter colored by locality revealed steeper slope (₹9,500/sqft) in Salt Lake vs gentler slope (₹4,200/sqft) in Barrackpore — justifying `area * locality` interaction features."
    },
    {
      "location": "Shyamnagar Coaching Attendance Study",
      "title": "Resolving Simpson's Paradox Across Tracks",
      "detail": "Overall pooled attendance showed flat correlation until splitting Beginner vs Olympiad batches exposed strong positive slopes within both."
    }
  ],
  "pitfalls": [
    "Seeing `r = 0` or a weak aggregate correlation and dropping a strong non-linear or confounded feature prematurely.",
    "Drawing causal policy recommendations ('increase X to boost Y') without verifying confounding variables.",
    "Ignoring interaction divergence (`hue` subgroups crossing slopes) and fitting one global slope."
  ],
  "bestPractices": [
    "Describe every scatter using Direction + Form + Strength + Outliers.",
    "Check suspected flat features against `groupby` / `hue` subgroup faceting for Simpson's Paradox.",
    "Use `log(X)` or quadratic features when curved scatter bends appear cleanly."
  ],
  "hintPrompt": "How can every individual department at a university show higher female acceptance rates, yet overall pooled university data show lower female acceptance? (Simpson's Paradox!)",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Inside Group A slope = +2.5 and inside Group B slope = +2.1, yet pooled data has slope = -0.8. What phenomenon occurred?",
      "options": [
        {
          "label": "A",
          "text": "Simpson's Paradox caused by subgroup offset/size imbalance"
        },
        {
          "label": "B",
          "text": "Software floating-point rounding error"
        }
      ],
      "correct": "A",
      "explanation": "Group baseline shifts combined with unequal subgroup sizes reverse aggregate slope."
    },
    {
      "id": 2,
      "scenario": "Scatter of `Ad_Spend` vs `Conversions` rises fast from ₹1k–₹10k, then flattens cleanly past ₹20k. Which feature transform helps linear models?",
      "options": [
        {
          "label": "A",
          "text": "log1p(Ad_Spend)"
        },
        {
          "label": "B",
          "text": "Multiply by -1"
        }
      ],
      "correct": "A",
      "explanation": "Logarithmic transformation turns diminishing-returns curves into straight linear slopes."
    }
  ],
  "labFileName": "interpreting_patterns_and_relationships_lab.py",
  "teacherNote": "If a single scatter plot ever looks weirdly flat or contradictory (`r ≈ 0` or negative), ALWAYS color the dots by subgroup (`hue`) and fit separate curves! Simpson's Paradox and U-curves fool careless analysts every week. — Sukanta Hui"
};

export default function Topic12() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
