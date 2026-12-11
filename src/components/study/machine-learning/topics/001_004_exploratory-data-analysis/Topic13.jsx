import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic13_files/detecting_unusual_observations_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Detecting unusual observations",
  "badgeCategory": "Outliers & Anomaly Diagnostics",
  "heroSummary": "Distinguish true rare signals from corrupted noise across Point Outliers (Tukey IQR, Modified Z-Score via MAD), Contextual/Seasonal Anomalies, and Bivariate Leverage Anomalies — then select the right response: Fix, Flag, Cap (Winsorize), Transform, or Preserve.",
  "kpis": [
    {
      "label": "Tukey IQR",
      "value": "Q1 - 1.5*IQR .. Q3 + 1.5*IQR",
      "sub": "Univariate robust fence"
    },
    {
      "label": "Modified Z-Score",
      "value": "0.6745*(x - Med)/MAD",
      "sub": "|M_i| > 3.5 flag"
    },
    {
      "label": "Z-Score Risk",
      "value": "Masking Effect",
      "sub": "1 outlier breaks σ"
    },
    {
      "label": "Golden Rule",
      "value": "Never Delete Blindly",
      "sub": "Audit root cause first"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is an Unusual Observation?",
      "body": "Any record deviating sharply from surrounding observations: either a corrupted typo/sensor fault, an unencoded sentinel (-999), OR a genuine rare extreme event (fraud, VIP luxury mansion)."
    },
    {
      "heading": "Why Can't You Auto-Delete Outliers?",
      "body": "In fraud detection, cyber intrusion, or ICU triage, the unusual observation IS the target class you are trying to predict! Deleting anomalies destroys signal."
    },
    {
      "heading": "How Do We Detect Them Reliably?",
      "body": "Avoid plain Z-score on skewed/dirty columns (masking); combine Domain Bounds, Tukey IQR Fences, Modified Z-score (Median/MAD), and Scatter residual inspection."
    },
    {
      "heading": "When to Cap vs Remove vs Transform?",
      "body": "Fix/remove impossible sensor bugs (`age = -5`); log-transform or Winsorize genuine skewed ₹ extremes; keep + add indicator flags if legitimate extremes drive business risk."
    }
  ],
  "metaphors": [
    {
      "icon": "💎",
      "title": "Diamond vs Broken Glass",
      "text": "Both sparkle apart from gray gravel, yet one is a priceless genuine anomaly (fraud/VIP) while the other is measurement junk (`age = 999`). Inspect before sweeping away!"
    },
    {
      "icon": "🪜",
      "title": "Swamped Tall Ladder (Masking Effect)",
      "text": "If one 500-foot tower stands in a village of 10-foot huts, computing average height makes BOTH 10-foot huts and 40-foot trees look 'close to average' under plain Std Dev!"
    },
    {
      "icon": "🛡️",
      "title": "Median + MAD Bodyguard",
      "text": "Modified Z-Score anchors at Median and MAD rather than Mean and Std Dev, refusing to be bribed by extreme corrupted records."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Detector Method",
      "Works on Skewed / Dirty Data?",
      "Threshold",
      "Best Used For"
    ],
    "rows": [
      [
        "Domain / Business Rules",
        "Yes (absolute rules)",
        "e.g. age < 0 or pct > 100",
        "Always Step 1: physical impossibilities"
      ],
      [
        "Plain Z-Score `(x-μ)/σ`",
        "No (suffers Masking Effect)",
        "`|z| > 3.0`",
        "Only roughly Normal clean distributions"
      ],
      [
        "Tukey IQR Fence",
        "Moderate (mild fails on heavy skew)",
        "`1.5*IQR` / `3.0*IQR`",
        "General univariate box-plot screening"
      ],
      [
        "Modified Z-Score (MAD)",
        "Yes (50% breakdown point)",
        "`|M_i| > 3.5`",
        "Dirty datasets with multiple clustered spikes"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Masking Effect",
      "definition": "When extreme outliers inflate sample Mean and Std Dev so much that standard Z-scores fail to flag any anomalies (`|z| < 3`).",
      "relevance": "Proves why plain Z-score fails on dirty datasets!"
    },
    {
      "term": "Modified Z-Score (Iglewicz-Hoaglin)",
      "definition": "M_i = 0.6745 * (x_i - Median) / MAD where MAD = Median(|x_i - Median|).",
      "relevance": "Robust anomaly detector with 50% breakdown tolerance."
    },
    {
      "term": "Point vs Contextual vs Collective Outlier",
      "definition": "Point = single abnormal value; Contextual = normal value out-of-context (35°C in Kolkata Dec winter!); Collective = sequence pattern.",
      "relevance": "Guides time-series and sequence anomaly models."
    },
    {
      "term": "Leverage vs Influence",
      "definition": "Extreme X-coordinate has high leverage; removing it dramatically shifts the fitted regression slope -> high influence (Cook's Distance).",
      "relevance": "Distinguishes harmless tail points from slope-hijacking points."
    }
  ],
  "studioMode": "boxplot_outliers",
  "formulas": [
    {
      "name": "Modified Z-Score (MAD-Based)",
      "equation": "MAD = median(|x_i - median(X)|)   |   M_i = 0.6745 * (x_i - median(X)) / MAD",
      "notes": "Standard rule flags |M_i| > 3.5. Constant 0.6745 aligns MAD with σ for Standard Normal data."
    },
    {
      "name": "Tukey Mild vs Extreme Fences",
      "equation": "Mild: Q3 + 1.5*IQR   |   Extreme: Q3 + 3.0*IQR",
      "notes": "If data is strongly skewed, transform via log1p() BEFORE applying fences."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Ledger Audit",
      "title": "Separating ₹0 Scholarship vs ₹4,50,000 Typo",
      "detail": "Modified Z-score flagged both ₹0 and ₹4,50,000; audit kept valid ₹0 scholarship (added flag) and fixed typo ₹45,000."
    },
    {
      "location": "Kolkata Power Grid Sensor Feed",
      "title": "Masking Effect Defeated by MAD",
      "detail": "Three 9999 fault readings inflated plain σ so |z| = 1.9 missed a 420-unit anomaly, while Modified Z-score flagged all four cleanly at |M| > 15."
    }
  ],
  "pitfalls": [
    "Deleting outlier rows blindly without auditing whether they are errors or valid rare VIP/fraud events.",
    "Applying Z-score `(x - μ)/σ` when multiple large outliers already inflated `σ` (masking).",
    "Fitting outlier clip bounds across Train+Test together, leaking test spikes into preprocessing."
  ],
  "bestPractices": [
    "Audit physical domain bounds first, then check Modified Z-score (`|M| > 3.5`) & Tukey IQR.",
    "Print flagged anomalous rows side-by-side (`df.loc[mask]`) to investigate root causes before editing.",
    "When clipping genuine heavy tails, add a binary `was_clipped_flag` column and test `log1p()` transformation."
  ],
  "hintPrompt": "Wait — what happens to Modified Z-Score `M_i = 0.6745*(x - Med)/MAD` if over 50% of values in a column are tied at the exact same number (making `MAD == 0`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Values = [10, 11, 12, 11, 10, 5000]. Plain Z-score of 5000 is ONLY ~2.04 (< 3.0)! Why?",
      "options": [
        {
          "label": "A",
          "text": "Small N and the Masking Effect: 5000 inflated Mean to 842 and Std Dev to 2037!"
        },
        {
          "label": "B",
          "text": "5000 is statistically normal"
        }
      ],
      "correct": "A",
      "explanation": "One giant outlier inflates Mean and σ simultaneously, keeping its own Z-score bounded below sqrt(N-1)."
    },
    {
      "id": 2,
      "scenario": "You discover 1.5% of valid credit card transactions exceed `Q3 + 1.5*IQR` by huge ₹ amounts in a fraud dataset. Should you drop them?",
      "options": [
        {
          "label": "A",
          "text": "No! High-value outliers carry primary fraud signal; inspect and keep/transform instead of dropping"
        },
        {
          "label": "B",
          "text": "Yes, drop every row outside 1.5*IQR immediately"
        }
      ],
      "correct": "A",
      "explanation": "Never delete legitimate target-rich anomalies in fraud or risk datasets!"
    }
  ],
  "labFileName": "detecting_unusual_observations_lab.py",
  "teacherNote": "Two unforgettable anomaly laws: (1) Samuelson proved plain Z-score |z|>3 misses giant outliers on small N because the outlier inflates Mean & σ! Use MAD/IQR instead. (2) NEVER delete an outlier before checking whether it's an error OR your most valuable signal (fraud/VIP)! — Sukanta Hui"
};

export default function Topic13() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
