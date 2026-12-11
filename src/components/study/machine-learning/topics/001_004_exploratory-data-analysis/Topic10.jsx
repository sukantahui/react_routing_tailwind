import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic10_files/scatter_plot_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Scatter plot",
  "badgeCategory": "Bivariate Relationship Plot",
  "heroSummary": "Scatter plots project paired continuous measurements `(x_i, y_i)` directly onto Cartesian coordinates, revealing linear trends, non-linear curves, clusters, heteroscedasticity (fanning variance), and high-leverage bivariate outliers invisible to 1D plots.",
  "kpis": [
    {
      "label": "Axes",
      "value": "2 Continuous Features",
      "sub": "X predictor vs Y outcome"
    },
    {
      "label": "Signals Shown",
      "value": "Linearity · Curve · Clusters",
      "sub": "Shape + Spread + Outliers"
    },
    {
      "label": "3rd Dimension",
      "value": "Hue Color / Size",
      "sub": "Subgroup separation"
    },
    {
      "label": "Large N Fix",
      "value": "alpha + s / Hexbin",
      "sub": "Mitigates overplotting"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Scatter Plot?",
      "body": "A Cartesian 2D coordinate plot marking every single observation `(x_i, y_i)` as an independent dot without assuming an equation beforehand."
    },
    {
      "heading": "Why Is It Irreplaceable in EDA?",
      "body": "No summary metric (not Mean, not Std, not Pearson r) distinguishes a straight line from a U-curve, two separated clusters, or one high-leverage corner point as clearly as a scatter plot."
    },
    {
      "heading": "How to Enhance It for 3–4 Dimensions?",
      "body": "Encode a 3rd categorical feature via `hue` (color) or marker shape, or a 3rd continuous magnitude via point area (`size` -> Bubble Chart)."
    },
    {
      "heading": "When Does It Suffer Overplotting?",
      "body": "Above ~2,000 points, solid markers overlap into opaque blobs; counter with `alpha=0.15–0.3`, tiny marker size, jittering, or `hexbin` density."
    }
  ],
  "metaphors": [
    {
      "icon": "🌌",
      "title": "Constellation Star Mapping",
      "text": "Individual stars plotted by coordinates suddenly trace recognizable constellations, clusters, and isolated rogue stars."
    },
    {
      "icon": "📡",
      "title": "Radar Target Plot",
      "text": "Seeing two tight fighter clusters vs random scatter noise tells air traffic control whether targets fly in formation."
    },
    {
      "icon": "📏",
      "title": "Straight Edge vs Curved Road",
      "text": "Pearson r only fits a straight yardstick; a scatter plot shows you when the road actually bends in a sharp U-turn!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Visual Pattern Seen",
      "Diagnostic Meaning",
      "Statistical / Modeling Action"
    ],
    "rows": [
      [
        "Tight upward diagonal cloud",
        "Strong positive linear correlation",
        "Linear Regression / Ridge fits cleanly"
      ],
      [
        "Clear U-shape or parabola",
        "Strong non-linear relationship (r may be ≈ 0!)",
        "Add polynomial features (`x²`) or use Tree models"
      ],
      [
        "Cone / Fan widening right",
        "Heteroscedasticity (variance grows with X)",
        "Apply `log(Y)` transform before linear regression"
      ],
      [
        "2+ separated point islands",
        "Hidden cluster / categorical confounding subgroup",
        "Color by `hue` or run K-Means clustering"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Heteroscedasticity",
      "definition": "Vertical spread (variance) of Y changes systematically across values of X, forming a fan/cone shape.",
      "relevance": "Violates OLS homoscedasticity; fixable via log transform."
    },
    {
      "term": "Leverage Point",
      "definition": "Observation sitting at an extreme X coordinate far outside bulk X values.",
      "relevance": "Has massive pull on OLS regression slope and Pearson r."
    },
    {
      "term": "Bivariate Outlier",
      "definition": "Point normal in X alone AND normal in Y alone, yet blatantly abnormal as an `(X, Y)` pair (e.g., 500 sq.ft. priced ₹3.5Cr!).",
      "relevance": "Only Scatter plots or Mahalanobis distance catch bivariate anomalies!"
    },
    {
      "term": "Jittering",
      "definition": "Adding tiny uniform random noise to overlapping discrete integers so stacked dots separate cleanly.",
      "relevance": "Reveals point density when discrete integer scores collide."
    }
  ],
  "studioMode": "correlation_scatter",
  "formulas": [
    {
      "name": "OLS Linear Trend Overlay",
      "equation": "y_hat = b0 + b1 * x   where   b1 = r * (s_y / s_x)",
      "notes": "Visualizing this line atop scatter immediately checks residual flatness vs curved bias."
    },
    {
      "name": "Anscombe Benchmark Insight",
      "equation": "Equal (mean_x, mean_y, var_x, var_y, r = 0.816)  !=  Equal Geometry",
      "notes": "All 4 Anscombe datasets share identical numbers yet scatter plots expose linear, curved, outlier-line, and vertical-spike geometries."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Property Area vs Price",
      "title": "Spotting Fan Shape Heteroscedasticity",
      "detail": "Small flats clustered tightly around ₹40L while luxury villas fanned widely across ₹1.8Cr–₹4.2Cr; log1p(Price) stabilized spread."
    },
    {
      "location": "Barrackpore Study vs Score Scatter",
      "title": "Catching Bivariate Anomaly (2 hrs, 99 Marks)",
      "detail": "Neither 2 hours nor 99 marks looked unusual alone in 1D histograms, yet scatter flagged an anomalous cheating/typo coordinate immediately."
    }
  ],
  "pitfalls": [
    "Plotting categorical names on X or Y in a plain scatter plot, stacking hundreds of points on single vertical lines without jitter.",
    "Plotting 50,000 opaque default dots (`alpha=1.0`), hiding true dense cores.",
    "Connecting raw scatter dots sequentially when X is unsorted (`plt.plot` instead of `plt.scatter`)."
  ],
  "bestPractices": [
    "Always inspect scatter plots (`sns.pairplot`) alongside `df.corr()` to catch non-linear curves and leverage points.",
    "Color points by categorical subgroup (`hue`) to uncover Simpson's Paradox and cluster splits.",
    "Use `alpha` transparency or `plt.hexbin` when sample counts exceed several thousand."
  ],
  "hintPrompt": "How can an observation be completely invisible as an outlier in BOTH the Histogram of Area AND Histogram of Price, yet stand out glaringly on an `Area vs Price` Scatter Plot?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A scatter plot shows points arranged cleanly along an inverted-U arch, yet Pearson `r = +0.02`. Why?",
      "options": [
        {
          "label": "A",
          "text": "Variables have zero linear trend because positive left slope and negative right slope cancel"
        },
        {
          "label": "B",
          "text": "The dataset contains no pattern"
        }
      ],
      "correct": "A",
      "explanation": "Scatter plots reveal strong non-linear curves even when Pearson r equals zero."
    },
    {
      "id": 2,
      "scenario": "As `Area` increases from 500 to 4000 sq.ft., the vertical spread of `Price` widens from ±₹5L to ±₹80L. What is this pattern called?",
      "options": [
        {
          "label": "A",
          "text": "Multicollinearity"
        },
        {
          "label": "B",
          "text": "Heteroscedasticity (fan/cone shape)"
        }
      ],
      "correct": "B",
      "explanation": "Non-constant error variance across X is heteroscedasticity."
    }
  ],
  "labFileName": "scatter_plot_lab.py",
  "teacherNote": "Pair every correlation table (`df.corr()`) with a scatter plot! Scatter plots are the fastest detector for curved U-shapes, subgroup islands, fan variance, and sneaky bivariate outliers. — Sukanta Hui"
};

export default function Topic10() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
