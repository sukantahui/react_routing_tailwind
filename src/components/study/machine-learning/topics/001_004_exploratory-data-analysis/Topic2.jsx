import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic2_files/mean_median_mode_and_range_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Mean, median, mode and range",
  "badgeCategory": "Central Tendency & Span",
  "heroSummary": "Master the core measures of location (Arithmetic Mean, Median, Mode) and basic span (Range), understanding their algebraic properties, breakdown points under outliers, and exact rules for choosing the right measure per data type.",
  "kpis": [
    {
      "label": "Mean Breakdown",
      "value": "0% (1 Outlier)",
      "sub": "Any extreme shifts x̄"
    },
    {
      "label": "Median Breakdown",
      "value": "50% Resistant",
      "sub": "Middle rank position"
    },
    {
      "label": "Mode Scope",
      "value": "Categorical + Numeric",
      "sub": "Peak frequency value"
    },
    {
      "label": "Range",
      "value": "max(X) - min(X)",
      "sub": "Total boundary width"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are They?",
      "body": "Mean is the sum-average balance point, Median is the 50th-percentile middle element, Mode is the most frequent value, and Range is max minus min."
    },
    {
      "heading": "Why Choose Carefully?",
      "body": "A single ₹10 Crore outlier salary doubles the company Mean while Median stays true to the typical Barrackpore engineer's ₹5.4 LPA salary."
    },
    {
      "heading": "How to Compute Exactly?",
      "body": "Sort data ascending for Median & Range; sum and divide by N for Mean; tally exact value counts for Mode (which can be unimodal, bimodal, or multimodal)."
    },
    {
      "heading": "When to Use Each?",
      "body": "Mean for symmetric interval/ratio data; Median for skewed continuous data or ordinal ranks; Mode for nominal categories; Range as a quick boundary check."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "See-Saw Physics (Mean)",
      "text": "Arithmetic Mean acts like a see-saw fulcrum: one heavy boulder placed far out on the right tips the entire plank even if 8 kids sit together on the left."
    },
    {
      "icon": "🏃",
      "title": "Finish Line Middle Runner (Median)",
      "text": "In a 9-runner race in Kolkata Maidan, even if the 9th runner bikes ahead by 50 minutes, the 5th runner's finish time (Median) barely budges."
    },
    {
      "icon": "🗳️",
      "title": "Election Winner (Mode)",
      "text": "Mode doesn't average votes—it picks the single most-voted candidate or most popular course at Coder & AccoTax."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Measure",
      "Formula / Rule",
      "Valid Data Types",
      "Outlier Sensitivity",
      "Unique Value Always?"
    ],
    "rows": [
      [
        "Arithmetic Mean",
        "(1/N) * sum(x_i)",
        "Interval, Ratio",
        "High (0% breakdown)",
        "Yes"
      ],
      [
        "Median",
        "Middle sorted element (avg of 2 if N even)",
        "Ordinal, Interval, Ratio",
        "Low (50% breakdown)",
        "Yes"
      ],
      [
        "Mode",
        "argmax count(x)",
        "Nominal, Ordinal, Discrete",
        "Zero for tail extremes",
        "No (can be bimodal/none)"
      ],
      [
        "Range",
        "max(X) - min(X)",
        "Ordinal (numeric), Interval, Ratio",
        "Extreme (100% determined by bounds)",
        "Yes"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Breakdown Point",
      "definition": "Proportion of arbitrarily corrupted observations a statistic can tolerate before becoming unbounded.",
      "relevance": "Mean has 0% breakdown; Median has 50% breakdown."
    },
    {
      "term": "Bimodal Distribution",
      "definition": "A distribution with two distinct local frequency peaks (modes).",
      "relevance": "Often indicates two hidden subgroups (e.g., beginner vs advanced batches mixed)."
    },
    {
      "term": "Midrange",
      "definition": "Average of minimum and maximum values: (min + max) / 2.",
      "relevance": "Quick symmetric-range proxy, though fragile to outliers."
    },
    {
      "term": "Zero-Sum Deviation Property",
      "definition": "Sum of signed deviations around Mean always equals zero: sum(x_i - x_bar) = 0.",
      "relevance": "Explains why Mean acts as center of mass."
    }
  ],
  "studioMode": "central_tendency",
  "formulas": [
    {
      "name": "Arithmetic Mean",
      "equation": "x_bar = (x_1 + x_2 + ... + x_N) / N",
      "notes": "Minimizes sum of squared deviations sum((x_i - c)^2)."
    },
    {
      "name": "Median (Ordered x_(1)..x_(N))",
      "equation": "Odd N: x_((N+1)/2)   |   Even N: (x_(N/2) + x_(N/2 + 1)) / 2",
      "notes": "Minimizes sum of absolute deviations sum(|x_i - c|)."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore IT Placement Survey",
      "title": "Avoiding Inflated Average Package Claims",
      "detail": "Nine grads earned ₹4–7 LPA and one earned ₹48 LPA; reporting Median ₹5.5 LPA rather than Mean ₹9.7 LPA gave honest expectations."
    },
    {
      "location": "Ichapur Retail Footfall Mode",
      "title": "Peak Counter Staffing via Mode",
      "detail": "Tracking mode order hour (7 PM–8 PM) lets shop owners schedule maximum cashiers instead of using average daily hour."
    }
  ],
  "pitfalls": [
    "Computing Mean of nominal labels (e.g. City IDs 1, 2, 3) and claiming average city = 2.1.",
    "Forgetting to sort numbers before picking the middle value for Median.",
    "Assuming every dataset has a single unique Mode."
  ],
  "bestPractices": [
    "Check both Mean and Median; divergence (>15%) flags skewness or outliers.",
    "Use Mode for filling missing categorical values (cities, payment channels).",
    "Inspect Range alongside IQR so one extreme spike isn't mistaken for typical variation."
  ],
  "hintPrompt": "Why does Median minimize the sum of absolute errors |x_i - c|, while Mean minimizes the sum of squared errors (x_i - c)^2?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Scores for 6 students are [50, 55, 60, 70, 75, 90]. What is the exact Median?",
      "options": [
        {
          "label": "A",
          "text": "65.0"
        },
        {
          "label": "B",
          "text": "60.0"
        }
      ],
      "correct": "A",
      "explanation": "For even N=6, Median averages 3rd and 4th sorted elements: (60 + 70)/2 = 65.0."
    },
    {
      "id": 2,
      "scenario": "Which central tendency metric works natively on nominal strings like ['UPI', 'Cash', 'UPI', 'Card']?",
      "options": [
        {
          "label": "A",
          "text": "Mean"
        },
        {
          "label": "B",
          "text": "Mode"
        }
      ],
      "correct": "B",
      "explanation": "Only frequency counting (Mode = 'UPI') applies to nominal labels."
    }
  ],
  "labFileName": "mean_median_mode_and_range_lab.py",
  "teacherNote": "Whenever you compute an average in real business or ML data, immediately check Median next to it. If they agree closely, your data is well-behaved; if they split apart, an outlier or heavy skew is hiding! — Sukanta Hui"
};

export default function Topic2() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
