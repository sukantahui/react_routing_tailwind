import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic5_files/frequency_distributions_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Frequency distributions",
  "badgeCategory": "Tabulation & Density",
  "heroSummary": "Frequency distributions organize raw observations into mutually exclusive values or class intervals paired with absolute counts, relative proportions, and cumulative percentages — forming the foundation of histograms, probability mass estimates, and target balance audits.",
  "kpis": [
    {
      "label": "Absolute Freq",
      "value": "f_i (count)",
      "sub": "Sum equals N"
    },
    {
      "label": "Relative Freq",
      "value": "p_i = f_i / N",
      "sub": "Sums to 1.0 (100%)"
    },
    {
      "label": "Cumulative Freq",
      "value": "CF_k = sum_{j<=k} f_j",
      "sub": "Tracks <= boundary"
    },
    {
      "label": "Class Rule",
      "value": "Sturges / FD Binning",
      "sub": "Continuous grouping"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Frequency Distribution?",
      "body": "A structured table or mapping that pairs every unique category or numeric class interval with how often observations occur inside it."
    },
    {
      "heading": "Why Build One in EDA?",
      "body": "It exposes modal peaks, class imbalance, rare categories (<1%), typos ('Kolkatta' vs 'Kolkata'), and cumulative quantiles cleanly."
    },
    {
      "heading": "How Are Continuous Variables Tabulated?",
      "body": "Divide `[min, max]` into `k` contiguous non-overlapping bins (`[lo, hi)`), count values falling in each bin, and optionally compute relative (`f_i/N`) and cumulative (`CF_i`) shares."
    },
    {
      "heading": "When to Use Absolute vs Relative?",
      "body": "Use relative frequencies (%) whenever comparing cohorts of unequal total size (e.g., 120 Barrackpore students vs 400 Kolkata students)."
    }
  ],
  "metaphors": [
    {
      "icon": "🧾",
      "title": "Cinema Ticket Tiers Summary",
      "text": "Instead of reading 300 individual ticket stubs, grouping them into Silver (120), Gold (135), Platinum (45) instantly shows demand share."
    },
    {
      "icon": "📏",
      "title": "School Height Lineup Buckets",
      "text": "Grouping heights into 145–155, 155–165, 165–175 cm converts messy decimal measurements into a readable shape."
    },
    {
      "icon": "🏦",
      "title": "UPI Transaction Banding",
      "text": "Binning ₹ transactions into `<₹500`, `₹500–2000`, `>₹2000` exposes micro-payment dominance at a glance."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Frequency Type",
      "Definition",
      "Totals To",
      "Primary Insight"
    ],
    "rows": [
      [
        "Absolute Frequency (f_i)",
        "Raw count of observations in bin/category i",
        "N (total valid rows)",
        "Sample size per bucket"
      ],
      [
        "Relative Frequency (f_i / N)",
        "Proportion or % share of total observations",
        "1.0 (100%)",
        "Fair comparison across unequal groups"
      ],
      [
        "Cumulative Frequency (CF_k)",
        "Running sum of counts up to interval k",
        "Ends at N (100%)",
        "Fraction scoring <= upper bin limit"
      ],
      [
        "Cross-Tabulation (2D)",
        "Joint frequency table across 2 categorical variables",
        "N across grid",
        "Checks association / conditional rates"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Class Interval (Bin)",
      "definition": "Half-open numeric bracket `[lower, upper)` capturing continuous measurements in a grouped frequency table.",
      "relevance": "Must be mutually exclusive and collectively exhaustive."
    },
    {
      "term": "Sturges' Rule",
      "definition": "Heuristic bin count rule: k = ceil(1 + log2(N)) for roughly normal distributions.",
      "relevance": "Good baseline bin count before checking Freedman-Diaconis."
    },
    {
      "term": "Cumulative Relative Frequency (ECDF)",
      "definition": "Fraction of sample observations less than or equal to each threshold x.",
      "relevance": "Non-parametric probability distribution without any bin-width distortion."
    },
    {
      "term": "Long-Tail Category",
      "definition": "Many rare categorical labels each appearing in <1% of rows.",
      "relevance": "Merging rare labels into `'Other'` prevents sparse overfitting."
    }
  ],
  "studioMode": "frequency_hist",
  "formulas": [
    {
      "name": "Relative & Cumulative Frequency",
      "equation": "rf_i = f_i / N   |   CF_k = sum_{i=1}^k f_i",
      "notes": "Sum of rf_i equals 1.00; final cumulative relative frequency equals 1.00."
    },
    {
      "name": "Sturges & Freedman-Diaconis Bin Width",
      "equation": "k_sturges = 1 + 3.322 * log10(N)   |   h_FD = 2 * IQR * N^(-1/3)",
      "notes": "Freedman-Diaconis adapts safely to skewed distributions using IQR instead of N alone."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Admission Audit",
      "title": "Spotting Misspelled Locality Names",
      "detail": "Frequency tabulation exposed 'Barackpore', 'Barrackpur', and 'Barrackpore ' creating 3 split categories until normalized."
    },
    {
      "location": "Kolkata Micro-Credit Default Check",
      "title": "Revealing 96% / 4% Target Imbalance",
      "detail": "Relative frequency on `default` flag alerted team to use Stratified K-Fold and PR-AUC rather than plain Accuracy."
    }
  ],
  "pitfalls": [
    "Leaving overlapping class bounds like `0-10`, `10-20` ambiguous (`[0,10)` vs `(10,20]` inconsistency).",
    "Forgetting `dropna=False` in `value_counts()`, hiding missing categories completely.",
    "Comparing raw frequencies across two differently sized groups instead of relative percentages."
  ],
  "bestPractices": [
    "Always inspect `value_counts(dropna=False)` and `value_counts(normalize=True)` for categoricals.",
    "Group rare tail categories (<2% share) into `'Other'` during feature preprocessing.",
    "Use `pd.crosstab()` for 2-variable categorical frequency inspection."
  ],
  "hintPrompt": "Why does `df['city'].value_counts()` hide missing values unless you pass `dropna=False` explicitly?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Batch A has 40 students (30 Passed); Batch B has 100 students (50 Passed). Which metric compares pass performance fairly?",
      "options": [
        {
          "label": "A",
          "text": "Absolute count (50 > 30 so Batch B performed better)"
        },
        {
          "label": "B",
          "text": "Relative frequency (75% in Batch A vs 50% in Batch B)"
        }
      ],
      "correct": "B",
      "explanation": "Relative frequencies normalize unequal sample sizes."
    },
    {
      "id": 2,
      "scenario": "If 25% of observations fall in [0, 50) and 40% in [50, 75), what is the Cumulative Relative Frequency at 75?",
      "options": [
        {
          "label": "A",
          "text": "40%"
        },
        {
          "label": "B",
          "text": "65%"
        }
      ],
      "correct": "B",
      "explanation": "Cumulative sums all intervals up to the current upper boundary: 25% + 40% = 65%."
    }
  ],
  "labFileName": "frequency_distributions_lab.py",
  "teacherNote": "Always pass `dropna=False` to `.value_counts()`, and normalize to percentages whenever comparing two different cohorts! Hidden nulls and unequal group sizes fool even experienced analysts. — Sukanta Hui"
};

export default function Topic5() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
