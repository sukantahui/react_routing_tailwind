import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic1_files/descriptive_statistics_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Descriptive statistics",
  "badgeCategory": "Quantitative Summary",
  "heroSummary": "Descriptive statistics condenses thousands of raw observations into concise numerical summaries across four pillars: Central Tendency, Dispersion (Spread), Position (Quantiles/Percentiles), and Shape (Skewness & Kurtosis).",
  "kpis": [
    {
      "label": "Location",
      "value": "Mean · Median · Mode",
      "sub": "Where data centers"
    },
    {
      "label": "Dispersion",
      "value": "Var · Std · IQR · Range",
      "sub": "How wide data spreads"
    },
    {
      "label": "Position",
      "value": "Min · Q1 · Q2 · Q3 · Max",
      "sub": "5-Number Summary"
    },
    {
      "label": "Shape",
      "value": "Skewness & Kurtosis",
      "sub": "Asymmetry & tail weight"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Descriptive Statistics?",
      "body": "Quantitative metrics that faithfully summarize observed sample properties without making inferential claims about unseen populations."
    },
    {
      "heading": "Why Use Them?",
      "body": "Human brains cannot grasp 50,000 CSV rows directly; .describe() compresses each feature into count, mean, std, quartiles, and extrema in milliseconds."
    },
    {
      "heading": "How Are They Categorized?",
      "body": "Into Central Tendency (typical value), Dispersion (variability), Order/Position statistics (quartiles), and Distributional Shape (skew/kurtosis)."
    },
    {
      "heading": "When to Pair With Plots?",
      "body": "Always! Equal descriptive summaries can correspond to vastly different visual distributions (bimodal vs normal vs skewed)."
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Student Report Card Summary",
      "text": "Instead of reading 180 daily quiz slips for Sachin and Tuhina, the school summary prints average score (center), top/lowest mark (bounds), and spread (consistency)."
    },
    {
      "icon": "🏥",
      "title": "ICU Vital Signs Monitor",
      "text": "Resting heart rate average shows baseline level while variability shows stability under stress."
    },
    {
      "icon": "🚆",
      "title": "Local Train Punctuality Audit",
      "text": "Sealdah-Barrackpore local average delay tells expected wait, while 95th percentile reveals worst rush-hour risk."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Category",
      "Key Metrics",
      "Robust to Outliers?",
      "Best Paired Visual"
    ],
    "rows": [
      [
        "Central Tendency",
        "Mean, Median, Mode",
        "Median & Mode: Yes; Mean: No",
        "Histogram vertical line"
      ],
      [
        "Dispersion",
        "Range, Variance, Std Dev, IQR",
        "IQR: Yes; Range & Std: No",
        "Box plot width / Error bars"
      ],
      [
        "Position / Rank",
        "Percentiles, Q1, Q2, Q3",
        "Yes (rank-ordered)",
        "Cumulative curve / Box plot"
      ],
      [
        "Shape",
        "Skewness, Kurtosis",
        "Sample skew sensitive to extremes",
        "Histogram / Density curve"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "5-Number Summary",
      "definition": "Minimum, Q1 (25th), Median (50th), Q3 (75th), and Maximum values.",
      "relevance": "Forms the backbone of box plots and skewed summaries."
    },
    {
      "term": "Skewness",
      "definition": "Measure of distributional asymmetry around the mean (positive = right tail, negative = left tail).",
      "relevance": "Guides whether log transformations or median imputation are needed."
    },
    {
      "term": "Interquartile Range (IQR)",
      "definition": "Spread of the middle 50% of data: IQR = Q3 - Q1.",
      "relevance": "Outlier-resistant alternative to standard deviation."
    },
    {
      "term": "Count & Non-Null Share",
      "definition": "Total valid non-missing observations for each feature.",
      "relevance": "Reveals silent sample-size drops across columns."
    }
  ],
  "studioMode": "central_tendency",
  "formulas": [
    {
      "name": "5-Number Summary Vector",
      "equation": "S = (min(X), Q1, Median, Q3, max(X))",
      "notes": "Summarizes order, center, middle-half spread (Q3-Q1), and boundary extremes simultaneously."
    },
    {
      "name": "Fisher-Pearson Skewness",
      "equation": "g_1 = [ (1/N) * sum((x_i - mu)^3) ] / sigma^3",
      "notes": "g_1 > 0 indicates right tail (e.g. house prices ₹); g_1 < 0 indicates left tail (e.g. easy test scores)."
    }
  ],
  "caseStudies": [
    {
      "location": "Shyamnagar E-Commerce Orders",
      "title": "Why 95th Percentile Beats Mean Delivery Time",
      "detail": "Mean delivery took 24 minutes, masking delayed monsoon orders captured by Q3 = 29m and P95 = 58m."
    },
    {
      "location": "Kolkata University Semester Results",
      "title": "Comparing Consistency Across Batches",
      "detail": "Two batches shared Mean = 74, yet Std Dev 4.2 vs 16.8 revealed Batch B mixed top rankers with struggling learners."
    }
  ],
  "pitfalls": [
    "Summarizing binary 0/1 flags or encoded IDs with arithmetic mean/std as if continuous.",
    "Ignoring column `count` differences that hide 30% missing values.",
    "Reporting Mean +/- Std on heavily skewed ₹ salary distributions instead of Median + IQR."
  ],
  "bestPractices": [
    "Inspect `count` alongside `mean`, `median (50%)`, `IQR`, and `min/max`.",
    "Separate numeric, ordinal, and categorical columns before computing descriptive stats.",
    "Always pair numeric summary tables with histograms or box plots."
  ],
  "hintPrompt": "When you see `mean = ₹85,000` and `50% (median) = ₹42,000` in .describe(), what shape does the income histogram have immediately?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In df.describe(), column 'price_lakhs' has mean = 92.4 and 50% (median) = 54.0. What does this gap prove?",
      "options": [
        {
          "label": "A",
          "text": "Strong right (positive) skewness caused by high-priced outliers"
        },
        {
          "label": "B",
          "text": "Perfectly symmetric normal distribution"
        }
      ],
      "correct": "A",
      "explanation": "Right tails pull the mean far above the median."
    },
    {
      "id": 2,
      "scenario": "Which 5 numbers constitute Tukey's 5-number summary?",
      "options": [
        {
          "label": "A",
          "text": "Mean, Mode, Std Dev, Variance, Skew"
        },
        {
          "label": "B",
          "text": "Minimum, Q1, Median (Q2), Q3, Maximum"
        }
      ],
      "correct": "B",
      "explanation": "The 5-number summary tracks order boundaries and quartiles."
    }
  ],
  "labFileName": "descriptive_statistics_lab.py",
  "teacherNote": "Read df.describe() vertically AND horizontally: compare `count` for nulls, `mean` vs `50%` for skew, and `min/max` for corrupted bounds. Those four quick glances catch 80% of real-world data bugs! — Sukanta Hui"
};

export default function Topic1() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
