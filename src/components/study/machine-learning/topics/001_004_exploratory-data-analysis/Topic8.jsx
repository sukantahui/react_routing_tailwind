import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic8_files/histogram_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Histogram",
  "badgeCategory": "Continuous Distribution Plot",
  "heroSummary": "Histograms visualize the empirical density distribution of a single continuous numeric variable by partitioning `[min, max]` into contiguous touching intervals (bins) and plotting observation counts or density per bin.",
  "kpis": [
    {
      "label": "Data Type",
      "value": "1 Continuous Numeric",
      "sub": "Touch-to-touch bins"
    },
    {
      "label": "Key Shapes",
      "value": "Symmetric · Skewed · Bimodal",
      "sub": "Unimodal vs Multi-peak"
    },
    {
      "label": "Bin Hazard",
      "value": "Too Few vs Too Many",
      "sub": "Under/Over-smoothing"
    },
    {
      "label": "Area Rule",
      "value": "Proportional to Probability",
      "sub": "density=True normalizes"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Histogram?",
      "body": "A bar-like frequency graphic for continuous measurements where adjacent bins touch with zero gaps, representing uninterrupted numeric intervals."
    },
    {
      "heading": "Why Use Histograms Instead of Just Mean/Std?",
      "body": "Histograms reveal distribution shape immediately: bell curves, heavy right skew, bimodal split populations, truncation spikes, or missing gaps."
    },
    {
      "heading": "How Are Histograms Built?",
      "body": "Choose bin edges covering `[min, max]` via Sturges/Freedman-Diaconis/domain intervals, count observations inside `[lo, hi)`, and plot touching rectangles."
    },
    {
      "heading": "When Does Bin Choice Distort Truth?",
      "body": "Too few bins (e.g. k=2) hide bimodal dips; too many narrow bins (k=50 on N=30) turn smooth signals into erratic single-count spikes."
    }
  ],
  "metaphors": [
    {
      "icon": "🪙",
      "title": "Coin Sorting Tray",
      "text": "Dropping random coins into continuous millimeter slots builds stacks whose silhouette immediately shows which coin size dominates."
    },
    {
      "icon": "🏔️",
      "title": "Mountain Skyline Silhouette",
      "text": "One clean peak = unimodal batch; two separated peaks = two distinct student levels mixed together; long slope right = right-skewed income."
    },
    {
      "icon": "🔍",
      "title": "Camera Focus Resolution",
      "text": "Changing bin width adjusts visual resolution: too blurry (few bins) merges hills; too grainy (tiny bins) exposes random noise."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Visual Feature",
      "Histogram",
      "Bar Chart"
    ],
    "rows": [
      [
        "Input Variable Type",
        "1 Continuous numeric feature",
        "1 Discrete categorical feature + metric"
      ],
      [
        "Spacing Between Bars",
        "Zero gaps (continuous touching intervals)",
        "Clear spacing gaps separating distinct categories"
      ],
      [
        "X-Axis Reordering",
        "STRICTLY forbidden — numeric order is fixed",
        "Recommended (sort Pareto descending by count)"
      ],
      [
        "Bin Width Sensitivity",
        "High — bin edges strongly alter shape perception",
        "Not applicable (categories are fixed)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Unimodal vs Bimodal",
      "definition": "Distribution having 1 peak vs 2 distinct separated peaks.",
      "relevance": "Bimodality often signals two underlying subgroups (e.g. full-time vs part-time workers) mixed together."
    },
    {
      "term": "Density Normalization",
      "definition": "Scaling vertical bars by `(count / (N * bin_width))` so total histogram area equals 1.0.",
      "relevance": "Allows overlaying theoretical PDF / KDE curves directly over the histogram."
    },
    {
      "term": "Kernel Density Estimate (KDE)",
      "definition": "Smooth continuous curve summing small Gaussian bumps centered at every observation.",
      "relevance": "Supplements binned histograms cleanly without hard edge jumps."
    },
    {
      "term": "Right-Truncated Spike",
      "definition": "Sudden tall bar at an artificial ceiling (e.g., all >₹50L properties capped at ₹50L).",
      "relevance": "Exposes survey or sensor clipping artifacts instantly."
    }
  ],
  "studioMode": "frequency_hist",
  "formulas": [
    {
      "name": "Probability Density Bar Height",
      "equation": "height_i = count_i / (N * bin_width_i)",
      "notes": "Sum(height_i * bin_width_i) = 1.0 across all bins — mandatory whenever bin widths vary."
    },
    {
      "name": "Freedman-Diaconis Optimal Width",
      "equation": "h = 2 * IQR(X) * N^(-1/3)   =>   k = ceil((max - min) / h)",
      "notes": "Adapts cleanly when outliers inflate range without distorting inner IQR."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Mock Exam Analysis",
      "title": "Uncovering Two Hidden Learner Tiers",
      "detail": "Mean = 68 looked normal until Histogram revealed bimodal peaks at 52 (foundation) and 84 (advanced), reshaping instruction."
    },
    {
      "location": "Kolkata House Prices Histogram",
      "title": "Guiding log1p Target Transformation",
      "detail": "Heavy right tail from ₹28L up to ₹3.9Cr visually justified `np.log1p(price)` before linear regression."
    }
  ],
  "pitfalls": [
    "Confusing Bar Charts and Histograms (never reorder histogram bins or leave category gaps between numeric bins!).",
    "Relying on Matplotlib's tiny default `bins=10` when N=10,000 or N=15 without checking multiple bin counts.",
    "Comparing raw-count histograms of two differently sized groups instead of passing `density=True` / `stat='probability'`."
  ],
  "bestPractices": [
    "Test at least 2–3 bin widths (`bins='fd'`, `bins='auto'`) plus KDE overlay (`kde=True`) to confirm shapes aren't binning artifacts.",
    "Annotate Mean (dashed) and Median (solid) vertical lines directly over skewed histograms.",
    "Use `stat='density'` or `common_norm=False` when comparing overlapping histograms across groups."
  ],
  "hintPrompt": "Why can simply shifting bin boundaries by +2 marks suddenly make a unimodal dataset look bimodal on small N?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You notice two separated humps on your salary histogram at ₹4 LPA and ₹18 LPA. What EDA action should follow?",
      "options": [
        {
          "label": "A",
          "text": "Segment by categorical features (e.g. role/experience) to see if two subpopulations are mixed"
        },
        {
          "label": "B",
          "text": "Force k=2 giant bins to smooth away both peaks"
        }
      ],
      "correct": "A",
      "explanation": "Bimodality almost always reveals distinct subgroups merged into one column."
    },
    {
      "id": 2,
      "scenario": "Why are bars drawn touching with zero gaps in a Histogram?",
      "options": [
        {
          "label": "A",
          "text": "Because the numeric X-axis spans continuous adjacent intervals without breaks"
        },
        {
          "label": "B",
          "text": "Only to save horizontal margin space"
        }
      ],
      "correct": "A",
      "explanation": "Touching bars signify uninterrupted continuous class intervals."
    }
  ],
  "labFileName": "histogram_lab.py",
  "teacherNote": "Never trust just one histogram bin setting! Drag `k` from 3 to 10 in the live studio above to feel how bin width can sharpen peaks or inject comb noise. Always add Mean & Median reference lines! — Sukanta Hui"
};

export default function Topic8() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
