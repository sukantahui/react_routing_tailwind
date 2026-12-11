import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic11_files/box_plot_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Box plot",
  "badgeCategory": "5-Number Summary & Fences",
  "heroSummary": "Box-and-Whisker Plots (invented by John Tukey) compress a continuous distribution into a compact visual summary anchored by Q1, Median, Q3, IQR, Tukey 1.5xIQR Whisker Boundaries, and plotted Outlier dots — ideal for comparing multiple subgroups cleanly side-by-side.",
  "kpis": [
    {
      "label": "Box Span",
      "value": "Q1 to Q3 (Middle 50%)",
      "sub": "IQR = Q3 - Q1"
    },
    {
      "label": "Center Line",
      "value": "Median (Q2 / 50th%)",
      "sub": "Not Mean (unless marked)"
    },
    {
      "label": "Tukey Fences",
      "value": "Q1 - 1.5·IQR .. Q3 + 1.5·IQR",
      "sub": "Whisker limits"
    },
    {
      "label": "Outlier Dots",
      "value": "Outside Fences",
      "sub": "Actual data max/min inlier"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Box Plot?",
      "body": "A compact visual rendering of the 5-number summary (Min inlier, Q1, Median, Q3, Max inlier) plus individual dots marking values beyond 1.5xIQR."
    },
    {
      "heading": "Why Use Box Plots Across Subgroups?",
      "body": "Comparing 10 overlaid histograms becomes an illegible mess, whereas 10 side-by-side Box Plots compare medians, spreads, skew, and outliers effortlessly."
    },
    {
      "heading": "How Are Whiskers Drawn Correctly?",
      "body": "Whiskers do NOT end blindly at Q1 - 1.5xIQR! They extend ONLY as far as the farthest actual observed data point still inside `[Lower Fence, Upper Fence]`."
    },
    {
      "heading": "When Does a Box Plot Fall Short?",
      "body": "Because a box summarizes only quartiles, it hides bimodal double-hump shapes (a Violin Plot or Swarm overlay exposes hidden peaks!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🧳",
      "title": "Packed Suitcase Core vs Loose Carry-ons",
      "text": "The sturdy rectangular box holds the core middle 50% of observations (Q1..Q3); whiskers stretch to normal edge items, and stray outliers float outside."
    },
    {
      "icon": "🪜",
      "title": "Parallel Score Comparison",
      "text": "Placing 5 vertical box plots side-by-side for Kolkata, Barrackpore, Ichapur, Jadavpur, and Shyamnagar compares batch performance in one horizontal sweep."
    },
    {
      "icon": "🚧",
      "title": "Tukey Fence Guardrails",
      "text": "Any measurement stepping beyond `Q3 + 1.5 * IQR` or below `Q1 - 1.5 * IQR` crosses the mathematical guardrail and gets flagged as an outlier circle."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Component",
      "Mathematical Definition",
      "Common Misconception"
    ],
    "rows": [
      [
        "Bottom / Top of Box",
        "Q1 (25th) and Q3 (75th) percentiles",
        "NOT Mean +/- Std Dev!"
      ],
      [
        "Middle Line in Box",
        "Median (Q2 / 50th percentile)",
        "Often mistaken for Mean"
      ],
      [
        "Whisker Endpoints",
        "Farthest real data points INSIDE Tukey fences",
        "NOT blindly drawn to exact Q3 + 1.5*IQR"
      ],
      [
        "Isolated Dots",
        "Points < Q1 - 1.5*IQR or > Q3 + 1.5*IQR",
        "Not automatically deletion targets — inspect domain first!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Interquartile Range (IQR)",
      "definition": "Width of the central box: IQR = Q3 - Q1, spanning the middle 50% of data.",
      "relevance": "Outlier-resistant dispersion backbone."
    },
    {
      "term": "Tukey's Fences",
      "definition": "Lower Fence = Q1 - 1.5*IQR; Upper Fence = Q3 + 1.5*IQR.",
      "relevance": "Standard automated outlier threshold (~0.7% flagged on clean Normal data)."
    },
    {
      "term": "Violin Plot",
      "definition": "Hybrid plot wrapping a central Box Plot / IQR bar inside mirrored KDE density curves.",
      "relevance": "Fixes box plots' blindness to bimodal distributions."
    },
    {
      "term": "Notched Box Plot",
      "definition": "Adds triangular notches around Median representing ~95% confidence interval of the median.",
      "relevance": "Non-overlapping notches suggest statistically distinct group medians."
    }
  ],
  "studioMode": "boxplot_outliers",
  "formulas": [
    {
      "name": "Tukey Inner Fences (Mild Outliers)",
      "equation": "Fence_Low = Q1 - 1.5 * IQR   |   Fence_High = Q3 + 1.5 * IQR",
      "notes": "Points outside [Fence_Low, Fence_High] appear as individual circles."
    },
    {
      "name": "Tukey Outer Fences (Extreme Outliers)",
      "equation": "Extreme_Low = Q1 - 3.0 * IQR   |   Extreme_High = Q3 + 3.0 * IQR",
      "notes": "Using whis=3.0 targets strictly severe anomalies without flooding skewed data."
    }
  ],
  "caseStudies": [
    {
      "location": "West Bengal Campus Placement Packages",
      "title": "Side-by-Side Box Plots Expose Outlier Offers",
      "detail": "Comparing 4 centres showed similar medians (~₹5.5 LPA) while Kolkata had two extreme ₹38–42 LPA outliers plotted cleanly above its upper whisker."
    },
    {
      "location": "Ichapur Clinic Waiting Times",
      "title": "Spotting Right-Skew via Box Asymmetry",
      "detail": "Median sat near Q1 with a much longer upper whisker and high dots, revealing afternoon rush bottlenecks."
    }
  ],
  "pitfalls": [
    "Thinking whisker ends always equal `Q3 + 1.5 * IQR` instead of the farthest real inlier inside the fence.",
    "Assuming a symmetric rectangular box proves unimodal normality (a bimodal U-shape can also produce a symmetric box!).",
    "Blindly deleting every plotted dot beyond `1.5 * IQR` on skewed ₹ prices where 10% legitimate high values exceed the fence."
  ],
  "bestPractices": [
    "Always pair Box Plots with Histogram/Violin or `sns.stripplot` overlay on small samples (`N < 150`).",
    "Use Grouped Box Plots (`x='category', y='metric'`) to compare subgroups without overlapping lines.",
    "Inspect raw rows for dots beyond `3.0 * IQR` before deciding between keeping, capping, or fixing data."
  ],
  "hintPrompt": "Why did John Tukey choose `1.5 * IQR` as the fence multiplier instead of `1.0 * IQR` or `2.0 * IQR`? (Calculate where `Q3 + 1.5*IQR` lands in terms of σ for a Standard Normal distribution!)",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For Q1 = 40, Q3 = 60, and max observed value = 78, where does the upper whisker end (with k = 1.5)?",
      "options": [
        {
          "label": "A",
          "text": "At 90 (the exact Upper Fence formula)"
        },
        {
          "label": "B",
          "text": "At 78 (the largest real data value inside the Upper Fence 90)"
        }
      ],
      "correct": "B",
      "explanation": "Whiskers stop at the farthest observed inlier inside `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]`."
    },
    {
      "id": 2,
      "scenario": "What distributional feature is completely hidden by a standalone Box Plot?",
      "options": [
        {
          "label": "A",
          "text": "Bimodality (two separated peaks inside Q1..Q3)"
        },
        {
          "label": "B",
          "text": "Skewness direction"
        }
      ],
      "correct": "A",
      "explanation": "Box plots only show quartiles, missing inner humps revealed by Histograms/Violin plots."
    }
  ],
  "labFileName": "box_plot_lab.py",
  "teacherNote": "Remember: a Box Plot whisker NEVER blindly lands on `Q3 + 1.5*IQR` — it stops at the farthest real point inside that fence! And never forget a symmetric box can hide two bimodal peaks, so always double-check with Histograms or Violins. — Sukanta Hui"
};

export default function Topic11() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
