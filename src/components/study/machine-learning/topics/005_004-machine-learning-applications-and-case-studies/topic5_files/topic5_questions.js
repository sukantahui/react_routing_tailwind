/**
 * Topic 5: ML applications in business
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What is the Newsvendor Critical Fractile formula?",
    "shortAnswer": "`q* = C_underage / (C_underage + C_overage)` determines optimal stocking percentile.",
    "explanation": "`q* = C_underage / (C_underage + C_overage)` determines optimal stocking percentile.",
    "hint": "Maximizes net inventory profit.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"Cu / (Cu + Co)\""
  },
  {
    "id": 2,
    "question": "Why does MSE underestimate stockout risk?",
    "shortAnswer": "MSE aims for the symmetric conditional mean (~50% stockout frequency).",
    "explanation": "MSE aims for the symmetric conditional mean (~50% stockout frequency).",
    "hint": "Use Pinball / Quantile loss instead.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"quantile_loss\""
  },
  {
    "id": 3,
    "question": "Why does WAPE beat MAPE in retail operations?",
    "shortAnswer": "Aggregates total volume in denominator so zero-sale SKUs never yield infinity.",
    "explanation": "Aggregates total volume in denominator so zero-sale SKUs never yield infinity.",
    "hint": "Safe standard forecasting KPI.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"sum|e| / sum(y)\""
  },
  {
    "id": 4,
    "question": "What is Forecast Bias?",
    "shortAnswer": "Signed ratio `sum(yhat - y) / sum(y)` measuring systematic over- or under-prediction.",
    "explanation": "Signed ratio `sum(yhat - y) / sum(y)` measuring systematic over- or under-prediction.",
    "hint": "Prevents chronic bloat or famine.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"bias_pct\""
  },
  {
    "id": 5,
    "question": "What is Horizon Leakage in demand models?",
    "shortAnswer": "Using actual next-day weather or traffic in a 7-day ahead forecast.",
    "explanation": "Using actual next-day weather or traffic in a 7-day ahead forecast.",
    "hint": "Freeze strictly to lead-time lags.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"lag >= horizon\""
  },
  {
    "id": 6,
    "question": "Why require Predictive Maintenance lead time (e.g. 48h)?",
    "shortAnswer": "Alarms arriving 10 seconds before breakdown prevent zero scheduled repair savings.",
    "explanation": "Alarms arriving 10 seconds before breakdown prevent zero scheduled repair savings.",
    "hint": "Predict failure inside `[t+12h, t+48h]`.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"rul_window\""
  },
  {
    "id": 7,
    "question": "What simple baseline must every business forecast beat?",
    "shortAnswer": "Seasonal Naive (`same weekday last week`) or 4-week rolling average.",
    "explanation": "Seasonal Naive (`same weekday last week`) or 4-week rolling average.",
    "hint": "Validates added engineering ROI.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"y_hat = y[t-7]\""
  },
  {
    "id": 8,
    "question": "How do intermittent slow-moving spare parts behave?",
    "shortAnswer": "Mostly zeros with rare spikes—Croston or simple min-max safety buffers beat standard MSE.",
    "explanation": "Mostly zeros with rare spikes—Croston or simple min-max safety buffers beat standard MSE.",
    "hint": "Recognize zero-inflated intermittency.",
    "level": "Basic",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"zero_inflated\""
  },
  {
    "id": 9,
    "question": "Why keep human exception overrides for holidays/pandemics?",
    "shortAnswer": "Sudden strikes or unannounced promos lie outside historical features.",
    "explanation": "Sudden strikes or unannounced promos lie outside historical features.",
    "hint": "Planner + ML override workflow.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"manual_promo_flag\""
  },
  {
    "id": 10,
    "question": "What is B2B Lead Scoring?",
    "shortAnswer": "Ranking inbound enterprise inquiries by closed-deal propensity + expected ACV.",
    "explanation": "Ranking inbound enterprise inquiries by closed-deal propensity + expected ACV.",
    "hint": "Focuses sales rep call time.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"prob_close * acv\""
  },
  {
    "id": 11,
    "question": "Why avoid training support routing exclusively on manual department tags without auditing?",
    "shortAnswer": "Agents bounce difficult tickets across queues (`noisy historical reassignments`).",
    "explanation": "Agents bounce difficult tickets across queues (`noisy historical reassignments`).",
    "hint": "Predict final resolver team.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"final_resolver_dept\""
  },
  {
    "id": 12,
    "question": "How should supplier delay models handle seasonality?",
    "shortAnswer": "Use calendar cyclical features (`monsoon, festival week`) and expanding CV.",
    "explanation": "Use calendar cyclical features (`monsoon, festival week`) and expanding CV.",
    "hint": "Prevents winter/summer overfitting.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"expanding_cv\""
  },
  {
    "id": 13,
    "question": "What separates Anomaly Detection from Supervised Maintenance?",
    "shortAnswer": "Rare zero-failure new machines lack labeled crashes -> use unsupervised residual reconstruction first.",
    "explanation": "Rare zero-failure new machines lack labeled crashes -> use unsupervised residual reconstruction first.",
    "hint": "Cold-start unlabeled equipment.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"unsupervised_drift\""
  },
  {
    "id": 14,
    "question": "Why use Pinball Loss for quantile evaluation?",
    "shortAnswer": "Weights positive vs negative errors asymmetrically by exact target percentile q.",
    "explanation": "Weights positive vs negative errors asymmetrically by exact target percentile q.",
    "hint": "Objective for quantile GBDT/Linear.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"max(q*e, (q-1)*e)\""
  },
  {
    "id": 15,
    "question": "How do inventory systems absorb sudden promotional campaigns?",
    "shortAnswer": "Include forward-known planned promo depth & email drop flags explicitly in X.",
    "explanation": "Include forward-known planned promo depth & email drop flags explicitly in X.",
    "hint": "Separates exogenous levers.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"known_promo_calendar\""
  },
  {
    "id": 16,
    "question": "Why track Stockout Rate alongside WAPE?",
    "shortAnswer": "Good global WAPE can hide persistent empty shelves on top-20 high-margin flagship items.",
    "explanation": "Good global WAPE can hide persistent empty shelves on top-20 high-margin flagship items.",
    "hint": "Monitor top-A SKU tiers separately.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"abc_tier_audit\""
  },
  {
    "id": 17,
    "question": "When should manufacturing alerts trigger automated machine shutdown vs technician audit?",
    "shortAnswer": "Shutdown only on validated imminent safety limits; advisory ML triggers scheduled inspect.",
    "explanation": "Shutdown only on validated imminent safety limits; advisory ML triggers scheduled inspect.",
    "hint": "Balances safety vs false downtime.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"two_tier_thresholds\""
  },
  {
    "id": 18,
    "question": "Why check residual autocorrelation in weekly sales?",
    "shortAnswer": "Correlated residuals expose missing trend, holiday, or carryover signals.",
    "explanation": "Correlated residuals expose missing trend, holiday, or carryover signals.",
    "hint": "Inspect ACF of OOF errors.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"acf_residuals\""
  },
  {
    "id": 19,
    "question": "How does multi-warehouse clustering help routing?",
    "shortAnswer": "Groups similar store demand velocities (`high-turn metro vs slow rural`) for pooled shrinkage.",
    "explanation": "Groups similar store demand velocities (`high-turn metro vs slow rural`) for pooled shrinkage.",
    "hint": "Stabilizes sparse store curves.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"hierarchical_pooling\""
  },
  {
    "id": 20,
    "question": "Why store prediction confidence intervals alongside point forecasts?",
    "shortAnswer": "Allows finance teams to simulate best/worst-case cash flow buffers cleanly.",
    "explanation": "Allows finance teams to simulate best/worst-case cash flow buffers cleanly.",
    "hint": "Serve `[P10, P50, P90]`.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"quantile_intervals\""
  },
  {
    "id": 21,
    "question": "What is Concept Drift in post-pandemic retail?",
    "shortAnswer": "Structural shift from in-store footfall to e-commerce delivery changes baselines permanently.",
    "explanation": "Structural shift from in-store footfall to e-commerce delivery changes baselines permanently.",
    "hint": "Retrain with recent window weights.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"recency_weighted_fit\""
  },
  {
    "id": 22,
    "question": "Why audit SLA Latency on customer support classifiers?",
    "shortAnswer": "Live ticket triage must classify inside <100ms before routing queue waits.",
    "explanation": "Live ticket triage must classify inside <100ms before routing queue waits.",
    "hint": "Prefer compact TF-IDF + Logistic.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"tfidf_logreg\""
  },
  {
    "id": 23,
    "question": "How do cost-weighted confusion matrices guide staffing?",
    "shortAnswer": "Overstaffing a support shift costs wage; understaffing drops CSAT and loses contracts.",
    "explanation": "Overstaffing a support shift costs wage; understaffing drops CSAT and loses contracts.",
    "hint": "Optimize expected total ops cost.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"shift_cost_min\""
  },
  {
    "id": 24,
    "question": "Why validate multi-horizon predictions (`t+1` .. `t+14`) step-by-step?",
    "shortAnswer": "Recursive multi-step forecasts compound error unless evaluated directly at day 14.",
    "explanation": "Recursive multi-step forecasts compound error unless evaluated directly at day 14.",
    "hint": "Log horizon-by-horizon WAPE.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"wape_h1_to_h14\""
  },
  {
    "id": 25,
    "question": "Summarize Operational Business ML discipline:",
    "shortAnswer": "Beat Seasonal Naive -> Align Cost Quantiles (`q*`) -> Use WAPE + Bias -> Monitor Seasonality & Lead Time.",
    "explanation": "Beat Seasonal Naive -> Align Cost Quantiles (`q*`) -> Use WAPE + Bias -> Monitor Seasonality & Lead Time.",
    "hint": "Profitable unit economics.",
    "level": "Advanced",
    "codeExample": "# Topic 5: ML applications in business\n# Key Takeaway Check\nrule_check = \"WAPE + Pinball + Bias\""
  }
];

export default questions;
