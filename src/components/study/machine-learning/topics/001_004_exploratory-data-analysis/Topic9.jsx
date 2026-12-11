import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic9_files/bar_chart_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Bar chart",
  "badgeCategory": "Categorical Comparison",
  "heroSummary": "Bar charts compare counts, totals, or aggregated metrics across discrete categories using separated rectangular bars aligned to a strict zero baseline — offering clear ranking, grouped/stacked cross-comparisons, and readable horizontal layouts.",
  "kpis": [
    {
      "label": "Data Type",
      "value": "Discrete Categorical",
      "sub": "Nominal or Ordinal"
    },
    {
      "label": "Visual Spacing",
      "value": "Clear Gaps Between Bars",
      "sub": "Marks distinct groups"
    },
    {
      "label": "Baseline Rule",
      "value": "Must Start at Zero (0)",
      "sub": "Length encodes ratio"
    },
    {
      "label": "Layout Rule",
      "value": "Sort Pareto / Use Barh",
      "sub": "Readable text labels"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Bar Chart?",
      "body": "A graphic representing discrete categories along one axis and quantitative counts or aggregated values along a zero-anchored numeric axis with separated bars."
    },
    {
      "heading": "Why Separate Bars with Gaps?",
      "body": "Gaps visually signal discrete non-continuous categories (e.g. Kolkata vs Barrackpore vs Ichapur) that can be freely reordered."
    },
    {
      "heading": "How to Choose Vertical vs Horizontal (`barh`)?",
      "body": "Use vertical bars for short labels or ordinal steps (Jan–Dec); switch to horizontal bars (`barh`) whenever category names exceed ~7–10 characters."
    },
    {
      "heading": "When Are Stacked vs Grouped Bars Better?",
      "body": "Grouped bars directly compare exact subgroup heights on a shared baseline; Stacked bars compare total category sums + proportional composition (though upper segments lack common zero alignment)."
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Parallel Voting Ballot Stacks",
      "text": "Each candidate gets an independent stack starting on the same zero table floor so voters judge exact lead margins at a glance."
    },
    {
      "icon": "📐",
      "title": "Horizontal Signboards (`barh`)",
      "text": "Writing West Bengal locality names horizontally on the Y-axis keeps 'Chandan Pukur' and 'Salt Lake Sector V' crisp without awkward 45° diagonal craning."
    },
    {
      "icon": "🔀",
      "title": "Sorted Pareto Priority",
      "text": "Ordering bars highest-to-lowest turns a messy alphabet list into an instant 80/20 action priority ranking."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Bar Variant",
      "Encodes",
      "Best For",
      "Watch Out For"
    ],
    "rows": [
      [
        "Simple Frequency Bar (`countplot`)",
        "Category counts",
        "Class balance, top labels, typos",
        "Remember missing/null category if any"
      ],
      [
        "Aggregated Bar (`barplot`)",
        "Mean/Sum/Median + CI error bar",
        "Avg Price (₹) per locality",
        "Mean bars can hide high internal spread/outliers"
      ],
      [
        "Grouped Bar Chart",
        "Metric split by 2nd category (`hue`)",
        "Pass rate across Campuses × Year",
        "Clutters fast if >4 hue sub-bars"
      ],
      [
        "100% Stacked Bar",
        "Relative % composition per bar",
        "Comparing % breakdown across unequal groups",
        "Hides absolute group sample counts (N)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Zero-Baseline Invariant",
      "definition": "Mandatory requirement that bar magnitude axes begin at exactly 0 so visual length equals true ratio.",
      "relevance": "Breaking this rule produces visual exaggeration propaganda."
    },
    {
      "term": "Pareto Sorting",
      "definition": "Sorting nominal bars in descending order of height (with optional cumulative % line).",
      "relevance": "Highlights dominant contributors instantly."
    },
    {
      "term": "Error Bar (95% CI)",
      "definition": "Confidence interval whisker drawn on aggregated mean bars in Seaborn.",
      "relevance": "Warns readers when small groups have huge estimation uncertainty."
    },
    {
      "term": "Count Plot vs Bar Plot",
      "definition": "`countplot` counts rows per category; `barplot` aggregates a second numeric column (`mean` by default).",
      "relevance": "Frequent Seaborn distinction in Python interviews."
    }
  ],
  "studioMode": "bar_chart_categorical",
  "formulas": [
    {
      "name": "Visual Lie Factor Check",
      "equation": "Lie_Factor = (Visual_Ratio_Size) / (True_Numeric_Ratio)",
      "notes": "Cropping Y-axis causes Lie Factor >> 1.0! Keep Y_min = 0 so visual ratio matches true ratio."
    },
    {
      "name": "Normalized Share Share (%)",
      "equation": "share_k = (count_k / sum_all) * 100%",
      "notes": "Annotating raw count + % on top of bars delivers complete clarity."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Campus Enrollments",
      "title": "Pareto Bar Ranking Across Branches",
      "detail": "Sorting Kolkata, Jadavpur, Barrackpore, and Ichapur branches descending quickly identified top 3 centres generating 81% of admissions."
    },
    {
      "location": "Kolkata Restaurant Delivery Ratings",
      "title": "Horizontal Bars Fixing Clipped Labels",
      "detail": "Switching 12 Bengali cuisine labels from rotated vertical bars to sorted `barh` eliminated overlapping text completely."
    }
  ],
  "pitfalls": [
    "Starting bar chart axis above 0 (e.g., `ylim(80, 100)`), creating dramatic fake bar ratios.",
    "Plotting 40+ tiny categories at once instead of Top-10 + `'Other'` aggregation.",
    "Drawing raw `barplot` averages without inspecting sample size `N` or outliers inside each category."
  ],
  "bestPractices": [
    "Always start value axis strictly at `0` for bar charts.",
    "Sort nominal bars descending; keep ordinal/time bars in natural sequence.",
    "Display exact numeric data labels (`bar_label`) or switch to `barh` for long category names."
  ],
  "hintPrompt": "Why should Top-10 + `'Other'` aggregation replace plotting 60 sparse bars in real business EDA reports?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Bar A = 102 and Bar B = 100. If you set `ax.set_ylim(98, 104)`, how much taller does Bar A appear visually?",
      "options": [
        {
          "label": "A",
          "text": "2% taller, matching reality"
        },
        {
          "label": "B",
          "text": "Twice as tall (height 4 vs height 2), severely distorting a tiny 2% gap"
        }
      ],
      "correct": "B",
      "explanation": "Cropping 0 turns true 1.02x ratio into deceptive 2.00x bar height!"
    },
    {
      "id": 2,
      "scenario": "You have 12 long Indian city names on the category axis. Which layout prevents tilted crowded labels cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Horizontal Bar Chart (`plt.barh` / `y='city'`)"
        },
        {
          "label": "B",
          "text": "3D vertical bars"
        }
      ],
      "correct": "A",
      "explanation": "Horizontal bars allow natural left-to-right text labels with zero overlap."
    }
  ],
  "labFileName": "bar_chart_lab.py",
  "teacherNote": "Two golden Bar Chart rules: ALWAYS anchor the numeric axis at 0, and if your labels look cramped vertically, flip straight to Horizontal Bars sorted largest-to-smallest! — Sukanta Hui"
};

export default function Topic9() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
