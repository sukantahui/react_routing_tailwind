import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic0_files/meaning_and_purpose_of_eda_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Meaning and purpose of EDA",
  "badgeCategory": "Data Understanding & Audit",
  "heroSummary": "Exploratory Data Analysis (EDA), pioneered by John W. Tukey in 1977, is the disciplined first-pass investigation of raw datasets using summary statistics, data-quality audits, and visualizations before fitting any Machine Learning model.",
  "kpis": [
    {
      "label": "Origin",
      "value": "Tukey (1977)",
      "sub": "Detective Data Work"
    },
    {
      "label": "Audit Scope",
      "value": "Schema + Dist + Anomalies",
      "sub": "Univariate & Bivariate"
    },
    {
      "label": "Rule #1",
      "value": "Train-Split Only",
      "sub": "Zero Test Leakage"
    },
    {
      "label": "Outcome",
      "value": "Clean Feature Hypotheses",
      "sub": "Informed Model Choice"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is EDA?",
      "body": "EDA is the structured process of inspecting rows, columns, missingness, distributions, correlations, and unexpected anomalies to understand a dataset's true signal and flaws."
    },
    {
      "heading": "Why Is EDA Essential?",
      "body": "Without EDA, silent corruption such as negative ages, string placeholders ('N/A'), skewed prices (₹), duplicate records, or target leakage destroys downstream model accuracy."
    },
    {
      "heading": "How Does EDA Work?",
      "body": "Practitioners follow a four-phase workflow: (1) Schema & null audit, (2) Univariate location/spread summaries, (3) Bivariate relationships, and (4) Visualizing anomalies and subgroups."
    },
    {
      "heading": "When Should EDA Run?",
      "body": "Immediately after acquiring raw data and isolating the held-out test split — BEFORE feature scaling, imputation, or model training."
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Diagnostic Checkup Before Surgery",
      "text": "Just as a doctor at a Barrackpore clinic reviews blood work and ECG charts before prescribing treatment, a data scientist inspects distributions and missingness before choosing an algorithm."
    },
    {
      "icon": "🕵️",
      "title": "John Tukey's Detective Metaphor",
      "text": "Classical Confirmatory Analysis is the courtroom judge verifying one pre-stated hypothesis; EDA is the field detective gathering every clue from raw evidence."
    },
    {
      "icon": "🧱",
      "title": "Soil Testing Before Construction",
      "text": "In Kolkata high-rise projects, engineers inspect load-bearing soil layers before pouring concrete. Fitting ML without EDA builds on unverified terrain."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Exploratory Data Analysis (EDA)",
      "Confirmatory Data Analysis (CDA)",
      "Blind Model Fitting"
    ],
    "rows": [
      [
        "Primary Goal",
        "Discover hidden structure, flaws, hypotheses",
        "Test formal pre-stated p-value hypotheses",
        "Minimize training loss blindly"
      ],
      [
        "Key Tools",
        "Histograms, Box plots, IQR, Pearson r",
        "t-tests, ANOVA, chi-square tests",
        "Gradient Descent / Tree splitting"
      ],
      [
        "Leakage / Garbage Risk",
        "Low — catches corruptions upfront",
        "Medium if distributional assumptions fail",
        "Critical —Garbage In, Garbage Out"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Univariate Analysis",
      "definition": "Examining one variable in isolation (its center, spread, shape, and missing count).",
      "relevance": "Detects skewed columns and impossible bounds early."
    },
    {
      "term": "Bivariate Analysis",
      "definition": "Studying the joint relationship between two variables (e.g., study hours vs score).",
      "relevance": "Reveals linear slopes, curves, and hidden subgroups."
    },
    {
      "term": "Multivariate Analysis",
      "definition": "Inspecting three or more features simultaneously via correlation matrices or grouped plots.",
      "relevance": "Uncovers multicollinearity and interaction effects."
    },
    {
      "term": "Data Auditing",
      "definition": "Systematic verification of types, row counts, null counts, duplicates, and domain bounds.",
      "relevance": "Prevents silent runtime crashes or nonsensical predictions."
    }
  ],
  "studioMode": "eda_workflow",
  "formulas": [
    {
      "name": "Missingness Rate per Column",
      "equation": "missing_pct(X_j) = (count(X_j is NaN) / N) * 100%",
      "notes": "Columns with >40% missingness often require domain investigation or structural missingness flags rather than naive mean fill."
    },
    {
      "name": "Data Leakage Safety Boundary",
      "equation": "EDA(D_train)  only   -- NEVER inspect D_test statistics",
      "notes": "Inspecting test-set outliers or medians introduces optimistic bias when selecting preprocessing rules."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Cohort",
      "title": "Detecting Sentinel -1 Marks Before Regression",
      "detail": "Mamata and Mahima noticed marks recorded as -1 for absent students; replacing -1 with NaN prevented severe downward distortion of class mean."
    },
    {
      "location": "Salt Lake FinTech Credit Audit",
      "title": "Catching Mixed String Currencies",
      "detail": "Debangshu discovered annual incomes mixed '₹45,000' monthly rows with '₹6,00,000' annual salaries during EDA, preventing 12x prediction errors."
    }
  ],
  "pitfalls": [
    "Running df.fit() directly after reading CSV without checking dtypes, nulls, or negative bounds.",
    "Performing EDA on the combined train+test dataset, leaking held-out anomalies into feature rules.",
    "Trusting summary averages (mean/std) alone without plotting Anscombe-style distributions."
  ],
  "bestPractices": [
    "Split into Train and Test first, then run deep EDA exclusively on the Training split.",
    "Audit shape, dtypes, missingness %, duplicates, and domain min/max before plotting.",
    "Combine numeric moments (median, IQR) with visual plots (histogram + box plot + scatter)."
  ],
  "hintPrompt": "Why can two datasets share the exact same Mean, Standard Deviation, and Correlation r = +0.816 yet look completely different when plotted? (Search: Anscombe's Quartet!)",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You receive a Kolkata retail CSV with 5,000 rows. What is your very first technical step before training a model?",
      "options": [
        {
          "label": "A",
          "text": "Fit Random Forest immediately"
        },
        {
          "label": "B",
          "text": "Split holdout test set and run schema, missing-value, and distribution EDA on train data"
        }
      ],
      "correct": "B",
      "explanation": "Auditing schema, nulls, and distributions on training data catches corruption before fitting."
    },
    {
      "id": 2,
      "scenario": "Why did John Tukey contrast EDA with Confirmatory Data Analysis?",
      "options": [
        {
          "label": "A",
          "text": "EDA discovers unexpected patterns and flaws without rigid prior assumptions"
        },
        {
          "label": "B",
          "text": "EDA skips visualizations entirely"
        }
      ],
      "correct": "A",
      "explanation": "EDA acts as visual and quantitative detective work before formal testing."
    }
  ],
  "labFileName": "meaning_and_purpose_of_eda_lab.py",
  "teacherNote": "Never rush straight to model.fit()! Spend your first 30% of project time inside EDA checking nulls, impossible values, shapes, and subgroup scatter plots. Clean intuition beats blind tuning every time. — Sukanta Hui"
};

export default function Topic0() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
