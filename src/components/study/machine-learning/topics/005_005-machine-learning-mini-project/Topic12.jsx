import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic12_files/visualisation_of_results_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Visualisation of results",
  "badgeCategory": "Stage 13 • Honest Axes, PR vs ROC Curves, Calibration Plots, Decile Lift & Accessible Color",
  "heroSummary": "Data Visualization in ML Projects communicates truth clearly rather than hiding noise behind rainbow 3D pies: plot **Cost-Aligned Curves (`PR-AUC, Net Profit vs tau*, Reliability Diagram, Residual Diagnostics`)**, preserve **honest Y-axes**, and pair every chart with **one crisp action headline**!",
  "kpis": [
    {
      "label": "Rule 1",
      "value": "1 Chart = 1 Insight",
      "sub": "Title states exact takeaway!"
    },
    {
      "label": "Rule 2",
      "value": "Right Plot for Skew",
      "sub": "PR Curve > ROC on rare events"
    },
    {
      "label": "Rule 3",
      "value": "Honest Zero Axes",
      "sub": "Don't crop 94..95% to fake 2x!"
    },
    {
      "label": "Rule 4",
      "value": "Colorblind Safe",
      "sub": "Okabe-Ito / Viridis + Labels"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Essential Diagnostic & Executive Charts Belong in Every ML Project?",
      "body": "Skip useless 3D pie charts and raw unlabelled scatter clouds! High-impact ML reports include strictly purposeful charts: 1) **Baseline vs Candidate Leaderboard (`Mean ± SE error bars!`)**; 2) **Threshold Utility / PR-Curve (`marking chosen tau* cleanly!`)**; 3) **Calibration Curve + Residual/Pred-vs-Actual Plot**; 4) **Subgroup Slice Comparison (`DI & TPR bars`)**.",
      "bulletPoints": [
        "Regression: Actual vs Predicted (`y=x line`!) + Residuals vs Fitted (`spot bias/fans`)",
        "Imbalanced Classification: Precision-Recall Curve (showing base-rate dashed line!)",
        "Executive Impact: Profit / Saved LTV Curve across Cutoff Thresholds vs Flat Baseline"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Bad Charts Deceive Readers (`Truncated Axes, 3D Pies & Omitted Base Rates`)",
      "body": "Cropping bar charts strictly between `93.5%` and `94.2%` makes a statistically meaningless `+0.4%` jump look `10x` bigger visually! Similarly, plotting ROC Curves alone on 0.5% fraud exaggerates separability visually while omitting zero-baseline reference lines.",
      "bulletPoints": [
        "Bar charts comparing magnitudes MUST include `0` or clearly broken axis markers (`prefer dot/interval plots!`)",
        "Show explicit uncertainty error bars (`Mean ± 1 SE` across folds)",
        "Never use red-green only palettes without shapes/direct bar labels (`8% male color blindness`)"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How to Design Self-Contained High-Clarity ML Visuals",
      "body": "Start each plot with an **Action Title** (`'Log-Scaled Ridge Cuts Valuation MdAPE 51% vs Baseline'`), add direct endpoint labels reducing eye ping-pong to legends, plot reference baselines (`Diagonal Calibration, Random PR floor, tau* marker`), and label physical units (`INR Lakhs, ms, %`)."
    },
    {
      "tag": "WHEN",
      "heading": "When Crisp Summary Tables Outperform Charts Completely",
      "body": "When stakeholders need exact lookup numbers (`Model CV ± SE, Test Profit ₹, Latency ms, DI ratio`) across 4 models, a clean right-aligned number table communicates vastly faster than crowded grouped bar plots!"
    }
  ],
  "metaphors": [
    {
      "title": "Newspaper Front-Page Headline Above Every Graph",
      "text": "Instead of generic `'Figure 4: PR Curve'`, write `'Scaled Logistic Captures 78% Churners at 45% Precision (4.1x Lift)'`—readers understand the takeaway in 2 seconds!"
    },
    {
      "title": "Diagonal Reference Mirror (`y = x`) Reveals Truth Immediately",
      "text": "Without the diagonal `y = x` line on Predicted-vs-Actual and Calibration charts, curves hide systematic bias shifts completely."
    }
  ],
  "comparisonTable": {
    "title": "Choosing the Right ML Evaluation Visual",
    "headers": [
      "Diagnostic Question",
      "Weak / Misleading Visual",
      "Best-Practice ML Chart"
    ],
    "rows": [
      [
        "Model CV Comparison",
        "Bar chart zoomed to `84.0..85.2%` (no error bars)",
        "Horizontal Dot/Point Interval Plot (`Mean ± 1 SE`) + Baseline Line"
      ],
      [
        "1% Fraud Triage",
        "ROC Curve only (`looks overly crisp!`)",
        "**Precision-Recall Curve** + Random Base Floor + Chosen `tau*` star"
      ],
      [
        "Probability Honesty",
        "Accuracy vs Epoch alone",
        "**Calibration Reliability Curve** (`10 bins vs y=x diagonal + hist`)"
      ],
      [
        "Housing Error Health",
        "`R² = 0.89` badge alone",
        "**Predicted vs Actual** (`INR`, `y=x`) + **Residuals vs Fitted**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Truncated Axis Distortion",
      "definition": "Cropping bar-chart baselines above zero so trivial `0.3%` gaps visually appear huge.",
      "relevance": "Violates quantitative honesty."
    },
    {
      "term": "Dot-and-Interval Plot",
      "definition": "Clean point estimate (`Mean CV`) flanked by horizontal `± 1 SE` whisker bars (`no zero-bar bias!`).",
      "relevance": "Ideal for tight high-precision metric differences (`0.84..0.88`)."
    },
    {
      "term": "Takeaway Action Title",
      "definition": "Chart header summarizing the concrete decision/conclusion rather than generic axis repetition.",
      "relevance": "Doubles executive comprehension speed."
    },
    {
      "term": "Okabe-Ito Palette",
      "definition": "Standard colorblind-safe categorical palette pairing distinct hues (`blue, orange, teal, vermilion`) with line dashes/markers.",
      "relevance": "Accessible to all color vision types."
    }
  ],
  "studioMode": "communication",
  "formulas": [
    {
      "name": "Binned Calibration Curve Coordinates",
      "equation": "Bin_k:  x_k = mean(p_hat in Bin_k),   y_k = mean(y_true in Bin_k)   (ideal: y_k == x_k)",
      "note": "Reveals systematic S-shaped overconfidence or under-prediction across score range."
    },
    {
      "name": "Cumulative Gain / Lift Visualization",
      "equation": "Gain(pct) = Positives_Found_in_Top_pct / Total_Positives   vs Random diagonal Gain = pct",
      "note": "Immediately visualizes CRM outreach ROI (`e.g. calling top 20% captures 68% churners!`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Executive Fraud Review Redesign",
      "title": "Profit vs Cutoff Curve Unblocked Immediate Finance Sign-Off",
      "detail": "Finance rejected abstract ROC-AUC slides until engineers plotted `Decision Threshold (0.05..0.80)` vs `Monthly Net Saved Rupees`, highlighting Bayes peak cleanly at `tau* = 0.14`.",
      "outcome": "Approved rollout unanimously in one meeting."
    },
    {
      "domain": "Diagnostic Regression Residuals",
      "title": "Residuals vs Fitted Plot Immediately Exposed Un-Inverted Log Bias",
      "detail": "Curved negative banana residual pattern immediately revealed forgotten quadratic/log curvature cleanly.",
      "outcome": "Guided transformation fix cutting MAE cleanly."
    }
  ],
  "pitfalls": [
    "Cropping bar chart Y-axis from `91.0%` to `92.5%` without clear dot-interval encoding (`visual exaggeration!`).",
    "Shipping raw tiny 7pt Matplotlib fonts unreadable when shrunk onto slides.",
    "Omitting baseline lines (`random floor`, `y=x diagonal`) and unit labels (`Rupees, ms, %`)."
  ],
  "bestPractices": [
    "Use **Dot + Error-Bar Plots (`Mean ± SE`)** when comparing tight candidate metrics.",
    "Mark exact chosen operating thresholds (`tau*` or `q*`) directly onto PR, Profit, & Confusion visuals.",
    "Use accessible high-contrast palettes (`plus dashed vs solid lines`) and crisp takeaway titles."
  ],
  "hintPrompt": "Inspect the Audience Visual Strategy cards inside Communication Studio and run Topic 12's pure-NumPy Binned Calibration, Cumulative Gain & ASCII Residual Diagnostic generator!",
  "diagnosticQuestions": [
    {
      "id": "mp12_d1",
      "scenario": "You want to plot tight 5-Fold CV AUC differences (`Logistic = 0.854 ± 0.012`, `GBDT = 0.861 ± 0.014`, `KNN = 0.822 ± 0.019`). Which visual is BOTH completely honest AND shows gaps clearly?",
      "options": [
        {
          "label": "A",
          "text": "**Horizontal Dot-and-Error-Bar (`Mean ± 1 SE`) Interval Plot** (`points naturally zoom into 0.78..0.90 without implying solid-bar length proportions!`)"
        },
        {
          "label": "B",
          "text": "Solid Vertical Bar Chart cut arbitrarily at Y=0.81"
        },
        {
          "label": "C",
          "text": "3D Pie Chart comparing CV AUCs"
        },
        {
          "label": "D",
          "text": "Raw unlabelled confusion heatmap"
        }
      ],
      "correct": "A",
      "explanation": "Point/interval dot plots show close values & overlapping SE uncertainty honestly without misleading truncated bar lengths."
    },
    {
      "id": "mp12_d2",
      "scenario": "Why plot **Profit vs Decision Cutoff Curve** instead of **ROC Curve alone** when pitching Business stakeholders?",
      "options": [
        {
          "label": "A",
          "text": "Translates abstract TPR/FPR directly into exact optimal Rupee peak (`tau*`) & financial ROI impact"
        },
        {
          "label": "B",
          "text": "Because ROC Curves only run in Matplotlib"
        },
        {
          "label": "C",
          "text": "To conceal False Positives"
        },
        {
          "label": "D",
          "text": "Because Profit ignores base prevalence"
        }
      ],
      "correct": "A",
      "explanation": "Threshold-profit charts link ML sensitivity cleanly to real money saved."
    }
  ],
  "labFileName": "visualisation_of_results_lab.py",
  "teacherNote": "Every chart you put in a report earns its space strictly by driving a decision: state the takeaway in the headline, overlay the `y=x` or Random Baseline, include `± SE` uncertainty, and plot in real domain units!"
};

export default function Topic12() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
