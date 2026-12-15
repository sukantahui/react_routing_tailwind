import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic5_files/ml_applications_in_business_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "ML applications in business",
  "badgeCategory": "Enterprise Operations • Demand Forecasting, Predictive Maintenance & Dynamic Routing",
  "heroSummary": "Operational Business ML optimizes real physical constraints: **Asymmetric Safety-Stock Inventory (`Pinball Loss`)**, **Predictive Factory Maintenance (`costly unplanned downtime vs cheap inspections`)**, and **Lead-Scoring / Support Routing** grounded in unit economics.",
  "kpis": [
    {
      "label": "Inventory Rule",
      "value": "Critical Fractile",
      "sub": "Pinball quantile optimization"
    },
    {
      "label": "Error Metric",
      "value": "WAPE + Bias",
      "sub": "Avoids MAPE zero-trap"
    },
    {
      "label": "Maintenance",
      "value": "Time-Window Split",
      "sub": "Predict failure 48h prior"
    },
    {
      "label": "ROI Gate",
      "value": "Beat Seasonal Naive",
      "sub": "Always benchmark baseline!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Core Business Operations Deploy Machine Learning?",
      "body": "High-ROI enterprise deployments include SKU Demand & Staffing Forecasting, Predictive Equipment Maintenance, B2B Lead Scoring, Supply Delay Risk, and Ticket Auto-Triage.",
      "bulletPoints": [
        "Supply Chain: P70/P90 safety stock quantiles covering lead times",
        "Manufacturing: Sensor vibration anomaly & Remaining Useful Life alerts",
        "Operations: Routing complex customer complaints to specialist queues"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Symmetric MSE & Random Folds Lose Money in Supply Chains",
      "body": "MSE predicts the **mean**, causing stockouts 50% of the time—whereas under-stocking a high-margin SKU loses vastly more than holding 1 extra day in a warehouse (`asymmetric overage vs underage cost`).",
      "bulletPoints": [
        "Critical Fractile quantile `q* = Cu / (Cu + Co)` handles cost asymmetry",
        "Zero-sales SKU days divide MAPE by zero (`use WAPE = sum|e|/sum(y)`)",
        "Always verify beating simple Moving-Average / Seasonal-Naive baseline"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Quantile Regression & Time-Series CV Align Operations",
      "body": "Use `TimeSeriesSplit` respecting replenishment lead times (`horizon H`), evaluate WAPE and Pinball Loss on quantile q*, and convert forecasts cleanly into order quantities (`Order = Q_q* - On_Hand`)."
    },
    {
      "tag": "WHEN",
      "heading": "When Simple Inventory Buffers Beat Complex Forecast Stacks",
      "body": "For ultra-erratic slow-moving spare parts selling 2 units per year, seasonal Poisson/min-max buffers are mathematically cleaner and vastly cheaper than GBDT pipelines."
    }
  ],
  "metaphors": [
    {
      "title": "Bakery Baking Croissants Before Morning Rush",
      "text": "Running out costs ₹40 profit (`Cu=40`); throwing away unsold bread costs ₹10 flour (`Co=10`). Optimal baker aims at the `40/(40+10) = 80th percentile` demand—not the 50% mean!"
    },
    {
      "title": "Factory Check-Engine Light 48 Hours Early",
      "text": "Maintenance alarms must fire early enough to schedule spare parts cleanly—never 2 seconds before shaft failure."
    }
  ],
  "comparisonTable": {
    "title": "Business Operations Problem vs Metric & Cost Alignment",
    "headers": [
      "Ops Domain",
      "Cost Asymmetry",
      "Optimal Metric",
      "Baseline Floor"
    ],
    "rows": [
      [
        "Retail Inventory",
        "Stockout Cu vs Holding Co",
        "Pinball Loss @ q* + WAPE",
        "Seasonal Naive (`t - 7 days`)"
      ],
      [
        "Factory Maintenance",
        "Breakdown Stoppage vs Inspect",
        "F2 / Recall @ Lead-Time",
        "Hours-since-service rule"
      ],
      [
        "Support Ticket Routing",
        "SLA Breach Escalation",
        "Weighted Macro-F1 & Latency",
        "Keyword Regex Rules"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Newsvendor Critical Fractile",
      "definition": "Optimal demand forecast percentile q* = Cu / (Cu + Co) balancing underage vs overage cost.",
      "relevance": "Turn raw predictions into profit-optimal stock."
    },
    {
      "term": "WAPE",
      "definition": "Weighted Absolute Percentage Error: sum(|y - yhat|) / sum(|y|).",
      "relevance": "Safe percentage metric across zero-demand SKU rows."
    },
    {
      "term": "Predictive Maintenance",
      "definition": "Forecasting Remaining Useful Life (RUL) from telemetry prior to scheduled downtime.",
      "relevance": "Replaces fixed calendars & emergencies."
    },
    {
      "term": "Forecast Horizon Leakage",
      "definition": "Using tomorrow's weather/returns actuals when evaluating multi-day horizon H forecasts.",
      "relevance": "Must use only H-day lagged info."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Newsvendor Optimal Quantile",
      "equation": "q* = C_underage / (C_underage + C_overage)",
      "note": "Order Q at percentile q* of residual distribution rather than naive mean."
    },
    {
      "name": "Weighted Absolute Percentage Error (WAPE)",
      "equation": "WAPE = sum(|y_i - yhat_i|) / sum(|y_i|)",
      "note": "Volume-weights accuracy smoothly without MAPE division-by-zero blowups."
    }
  ],
  "caseStudies": [
    {
      "domain": "Regional FMCG Distribution (West Bengal)",
      "title": "Pinball Quantile Replenishment Across 600 Grocery SKUs",
      "detail": "Replaced mean RMSE demand estimates with 75th-percentile quantile forecasts conditioned on monsoon rain & festival calendar.",
      "outcome": "Cut festival stockouts 34% while lowering total warehouse spoilage 14%."
    },
    {
      "domain": "Textile Loom Maintenance",
      "title": "48-Hour Bearing Vibration Failure Horizon",
      "detail": "Trained sensor gradient alerts strictly with 48h future warning window.",
      "outcome": "Prevented 78% unplanned mid-shift stops cleanly at modest check cost."
    }
  ],
  "pitfalls": [
    "Using MAPE across slow SKUs with zero sales days (`inf errors!`).",
    "Fitting random K-Fold splits over correlated daily demand series.",
    "Ignoring forecast Bias (`systematically +10% high over-fills warehouses steadily`)."
  ],
  "bestPractices": [
    "Report BOTH WAPE and signed Forecast Bias (`sum(yhat - y)/sum(y)`).",
    "Always benchmark against `Seasonal Naive` (`y[t-7]`) before declaring ML wins.",
    "Match validation horizon `H` identically to supplier shipping lead time."
  ],
  "hintPrompt": "Select `Business Ops (Demand & Inventory)` in the Studio above and note how Critical Fractile alignment outperforms raw RMSE/MAPE!",
  "diagnosticQuestions": [
    {
      "id": "t5_d1",
      "scenario": "A missed SKU sale loses ₹80 profit (`Cu=80`); holding an extra unsold unit costs ₹20 (`Co=20`). Which demand percentile minimizes expected loss?",
      "options": [
        {
          "label": "A",
          "text": "80th percentile (`80 / (80+20) = 0.80`)"
        },
        {
          "label": "B",
          "text": "50th median percentile"
        },
        {
          "label": "C",
          "text": "20th percentile"
        },
        {
          "label": "D",
          "text": "Always stock 0 units"
        }
      ],
      "correct": "A",
      "explanation": "Critical fractile q* = Cu / (Cu + Co) = 80 / 100 = 0.80 stocks at the 80th percentile."
    },
    {
      "id": "t5_d2",
      "scenario": "Why did MAPE crash (`inf`) on daily SKU retail CSV evaluation while WAPE worked smoothly?",
      "options": [
        {
          "label": "A",
          "text": "Zero-sale item days trigger division-by-zero in MAPE (`|e|/0`) whereas WAPE divides once by aggregate sum(y)"
        },
        {
          "label": "B",
          "text": "WAPE converts strings automatically"
        },
        {
          "label": "C",
          "text": "MAPE ignores negative forecasts"
        },
        {
          "label": "D",
          "text": "WAPE scales features internally"
        }
      ],
      "correct": "A",
      "explanation": "Per-row percentage averages blow up whenever any SKU records zero volume on a day."
    }
  ],
  "labFileName": "ml_applications_in_business_lab.py",
  "teacherNote": "Operations executives measure savings in prevented stockouts and avoided machine downtime—always align forecasts to supplier lead times, asymmetric Pinball costs, and volume-safe WAPE."
};

export default function Topic5() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
