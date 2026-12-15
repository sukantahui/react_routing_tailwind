/**
 * Topic 0: Real-world Machine Learning workflow
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is Business Framing Phase 1 of every ML project?",
    "shortAnswer": "Because optimizing wrong targets or ignoring asymmetric error costs renders 99% model accuracy useless.",
    "explanation": "Because optimizing wrong targets or ignoring asymmetric error costs renders 99% model accuracy useless.",
    "hint": "Define target and KPI cost matrix upfront.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"Cost = FP*C_fp + FN*C_fn\""
  },
  {
    "id": 2,
    "question": "What is Observation Point Cutoff?",
    "shortAnswer": "Strict historical timestamp at which prediction occurs in live operations.",
    "explanation": "Strict historical timestamp at which prediction occurs in live operations.",
    "hint": "Prevents post-decision label leakage.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"cutoff_date < outcome_date\""
  },
  {
    "id": 3,
    "question": "How does Training-Serving Skew arise?",
    "shortAnswer": "Offline training computes mean/encoders differently from online API code.",
    "explanation": "Offline training computes mean/encoders differently from online API code.",
    "hint": "Wrap transforms in atomic Pipelines.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"joblib.dump(pipeline)\""
  },
  {
    "id": 4,
    "question": "Why use Shadow Deployment before user rollout?",
    "shortAnswer": "Scores live requests quietly without taking real actions while auditing latency and parity.",
    "explanation": "Scores live requests quietly without taking real actions while auditing latency and parity.",
    "hint": "Zero user risk verification.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"Live_P == Batch_P\""
  },
  {
    "id": 5,
    "question": "What PSI value signals severe covariate shift?",
    "shortAnswer": "PSI > 0.25 signals significant feature distribution drift from training.",
    "explanation": "PSI > 0.25 signals significant feature distribution drift from training.",
    "hint": "Triggers retrain audit.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"sum((L-T)*ln(L/T))\""
  },
  {
    "id": 6,
    "question": "When should simple heuristics beat ML?",
    "shortAnswer": "When N < 300, rules suffice cleanly, or delayed labels forbid feedback.",
    "explanation": "When N < 300, rules suffice cleanly, or delayed labels forbid feedback.",
    "hint": "Avoid unnecessary maintenance cost.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"if x > threshold: flag\""
  },
  {
    "id": 7,
    "question": "Why keep a simple Naive/Rule Baseline forever?",
    "shortAnswer": "Serves as health floor and instant circuit breaker if ML pipeline crashes.",
    "explanation": "Serves as health floor and instant circuit breaker if ML pipeline crashes.",
    "hint": "Protects SLAs during outages.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"fallback_rule(row)\""
  },
  {
    "id": 8,
    "question": "Why does random split fail daily logs?",
    "shortAnswer": "Sequential autocorrelation leaks near-identical neighboring timestamps into validation.",
    "explanation": "Sequential autocorrelation leaks near-identical neighboring timestamps into validation.",
    "hint": "Use TimeSeriesSplit or cutoff dates.",
    "level": "Basic",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"max(train_dt) < min(test_dt)\""
  },
  {
    "id": 9,
    "question": "What is a Data Contract?",
    "shortAnswer": "Versioned schema constraint guaranteeing column types, units, and null bounds.",
    "explanation": "Versioned schema constraint guaranteeing column types, units, and null bounds.",
    "hint": "Catches silent broken joins.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"assert df['age'].between(0,120)\""
  },
  {
    "id": 10,
    "question": "What separates Validation from Test in production?",
    "shortAnswer": "Validation tunes hyperparameters & cutoff tau*; Test is untouched once.",
    "explanation": "Validation tunes hyperparameters & cutoff tau*; Test is untouched once.",
    "hint": "Prevents optimistic reporting.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"tune(X_val) -> certify(X_test)\""
  },
  {
    "id": 11,
    "question": "Why use Canary Rollout (5% -> 25% -> 100%)?",
    "shortAnswer": "Limits blast radius if unforeseen edge latency or calibration bugs emerge.",
    "explanation": "Limits blast radius if unforeseen edge latency or calibration bugs emerge.",
    "hint": "Safe progressive traffic shift.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"route_percent = 0.05\""
  },
  {
    "id": 12,
    "question": "What is Concept Drift vs Covariate Drift?",
    "shortAnswer": "Covariate shifts P(X); Concept drift alters underlying P(Y|X) rules.",
    "explanation": "Covariate shifts P(X); Concept drift alters underlying P(Y|X) rules.",
    "hint": "Concept drift breaks even clean calibration.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"P_live(y|x) != P_train(y|x)\""
  },
  {
    "id": 13,
    "question": "Why monitor subgroup slices continuously?",
    "shortAnswer": "Global accuracy hides collapsing errors in one city or age cohort.",
    "explanation": "Global accuracy hides collapsing errors in one city or age cohort.",
    "hint": "Fairness + operational safety.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"f1_per_region\""
  },
  {
    "id": 14,
    "question": "How do Pipelines block preprocessing leakage?",
    "shortAnswer": "Imputer/Scaler call .fit_transform strictly on train fold inside CV.",
    "explanation": "Imputer/Scaler call .fit_transform strictly on train fold inside CV.",
    "hint": "Unbiased OOF metrics.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"pipe.fit(X_tr, y_tr)\""
  },
  {
    "id": 15,
    "question": "What belongs in a Model Card?",
    "shortAnswer": "Intended domain, excluded uses, training dates, metrics, fairness slices, & cutoff.",
    "explanation": "Intended domain, excluded uses, training dates, metrics, fairness slices, & cutoff.",
    "hint": "Auditable institutional memory.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"model_card.md\""
  },
  {
    "id": 16,
    "question": "Why log inference inputs alongside scores?",
    "shortAnswer": "Enables retroactive debugging and ground-truth backfilling when outcomes arrive.",
    "explanation": "Enables retroactive debugging and ground-truth backfilling when outcomes arrive.",
    "hint": "Closes telemetry loop.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"log(req_id, feats, p)\""
  },
  {
    "id": 17,
    "question": "Why is probability calibration critical for expected value?",
    "shortAnswer": "Expected Cost = p * LGD requires p to represent empirical risk frequency.",
    "explanation": "Expected Cost = p * LGD requires p to represent empirical risk frequency.",
    "hint": "Check Brier / Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"CalibratedClassifierCV\""
  },
  {
    "id": 18,
    "question": "How do delayed labels complicate monitoring?",
    "shortAnswer": "Loan default takes 90+ days; monitor feature PSI immediately in the interim.",
    "explanation": "Loan default takes 90+ days; monitor feature PSI immediately in the interim.",
    "hint": "Leading indicator vs lagging KPI.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"psi_weekly + bad_rate_90d\""
  },
  {
    "id": 19,
    "question": "What is an ML Circuit Breaker?",
    "shortAnswer": "Automated safety gate switching traffic to rule engine if latency or PSI spikes.",
    "explanation": "Automated safety gate switching traffic to rule engine if latency or PSI spikes.",
    "hint": "Maintains uptime guarantees.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"if psi > 0.4: use_fallback()\""
  },
  {
    "id": 20,
    "question": "Why test inference with NaN/unknown categories?",
    "shortAnswer": "Live client payloads frequently drop fields or emit unseen categories.",
    "explanation": "Live client payloads frequently drop fields or emit unseen categories.",
    "hint": "Handle handle_unknown='ignore' & imputers.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"SimpleImputer + OHE\""
  },
  {
    "id": 21,
    "question": "What determines hard API timeout SLA?",
    "shortAnswer": "Upstream user interface budget (e.g., <20ms ad bid vs nightly batch job).",
    "explanation": "Upstream user interface budget (e.g., <20ms ad bid vs nightly batch job).",
    "hint": "Constrains model complexity early.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"p99_latency_ms < SLA\""
  },
  {
    "id": 22,
    "question": "Why decouple training schedule from retrain triggers?",
    "shortAnswer": "Calendar retraining wastes compute if stable or reacts too late to sudden shock.",
    "explanation": "Calendar retraining wastes compute if stable or reacts too late to sudden shock.",
    "hint": "Combine scheduled + PSI/perf triggers.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"trigger_on(psi > 0.25)\""
  },
  {
    "id": 23,
    "question": "What makes labels noisy in real companies?",
    "shortAnswer": "Human manual tags vary across reviewers and miss undetected fraud.",
    "explanation": "Human manual tags vary across reviewers and miss undetected fraud.",
    "hint": "Audit label provenance carefully.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"inter_annotator_kappa\""
  },
  {
    "id": 24,
    "question": "How do A/B tests validate live business lift?",
    "shortAnswer": "Compare Random Control vs ML-treated cohorts over real profit metrics.",
    "explanation": "Compare Random Control vs ML-treated cohorts over real profit metrics.",
    "hint": "Offline AUC is proxy only.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"uplift = conv_T - conv_C\""
  },
  {
    "id": 25,
    "question": "What is the #1 rule of production ML maintainability?",
    "shortAnswer": "Simplest well-calibrated model meeting SLA within 1 SE beats fragile ensembles.",
    "explanation": "Simplest well-calibrated model meeting SLA within 1 SE beats fragile ensembles.",
    "hint": "Reduces debugging & debt.",
    "level": "Advanced",
    "codeExample": "# Topic 0: Real-world Machine Learning workflow\n# Key Takeaway Check\nrule_check = \"1-SE parsimony rule\""
  }
];

export default questions;
