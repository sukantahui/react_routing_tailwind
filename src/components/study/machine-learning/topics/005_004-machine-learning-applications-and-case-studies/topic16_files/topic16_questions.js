/**
 * Topic 16: Responsible use of Machine Learning
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What goes inside a complete ML Model Card?",
    "shortAnswer": "Model architecture, intended scope, out-of-scope bans, training cohort dates, global + subgroup KPIs, & contact owner.",
    "explanation": "Model architecture, intended scope, out-of-scope bans, training cohort dates, global + subgroup KPIs, & contact owner.",
    "hint": "Prevents dangerous off-label deployment.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"model_card.md\""
  },
  {
    "id": 2,
    "question": "Why is Silent Model Degradation harder to detect than classic software outages?",
    "shortAnswer": "ML APIs keep returning crisp HTTP `200 OK` responses (`p=0.79`) silently while calibration & accuracy decay.",
    "explanation": "ML APIs keep returning crisp HTTP `200 OK` responses (`p=0.79`) silently while calibration & accuracy decay.",
    "hint": "Requires statistical PSI + KPI telemetry.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"monitor_stats_not_just_http\""
  },
  {
    "id": 3,
    "question": "Compare Covariate Drift vs Concept Drift cleanly.",
    "shortAnswer": "Covariate shifts input distribution `P(X)`; Concept shifts the actual input-to-outcome law `P(Y|X)`.",
    "explanation": "Covariate shifts input distribution `P(X)`; Concept shifts the actual input-to-outcome law `P(Y|X)`.",
    "hint": "Watch both PSI and rolling outcomes.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"P(X) vs P(Y|X)\""
  },
  {
    "id": 4,
    "question": "Why run Shadow Deployment before Canary rollout?",
    "shortAnswer": "Processes exact real live traffic without impacting users, verifying latency, schema contracts, & offline parity.",
    "explanation": "Processes exact real live traffic without impacting users, verifying latency, schema contracts, & offline parity.",
    "hint": "Zero-risk live validation.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"shadow_mode\""
  },
  {
    "id": 5,
    "question": "What does an ML Circuit Breaker (`Kill-Switch`) do?",
    "shortAnswer": "Automatically routes live decisions to verified simple deterministic heuristics + human review when PSI or nulls spike.",
    "explanation": "Automatically routes live decisions to verified simple deterministic heuristics + human review when PSI or nulls spike.",
    "hint": "Limits outage/drift blast radius.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"fallback_to_rules\""
  },
  {
    "id": 6,
    "question": "What PSI thresholds govern production governance alerts?",
    "shortAnswer": "`PSI < 0.10` healthy; `0.10–0.25` schedule retrain; `>= 0.25` major distribution shift trigger.",
    "explanation": "`PSI < 0.10` healthy; `0.10–0.25` schedule retrain; `>= 0.25` major distribution shift trigger.",
    "hint": "Industry standard drift gauge.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"psi_thresholds\""
  },
  {
    "id": 7,
    "question": "Why enforce Data Contracts (`schema validators`) at inference endpoints?",
    "shortAnswer": "Upstream database migrations silently turning missing ages into `0` or `-999` crash predictions instantly.",
    "explanation": "Upstream database migrations silently turning missing ages into `0` or `-999` crash predictions instantly.",
    "hint": "Reject/clamp contract breaches cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"pydantic_contract\""
  },
  {
    "id": 8,
    "question": "What is Human-in-the-Loop (`HITL`) Automation Bias?",
    "shortAnswer": "When human operators rubber-stamp AI outputs uncritically over time (`pseudo-oversight`).",
    "explanation": "When human operators rubber-stamp AI outputs uncritically over time (`pseudo-oversight`).",
    "hint": "Show confidence uncertainty & audit overrides.",
    "level": "Basic",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"prevent_rubber_stamping\""
  },
  {
    "id": 9,
    "question": "Why avoid blind fully-automated nightly retraining on unverified user clicks?",
    "shortAnswer": "Poisoned bots, seasonal glitches, or self-reinforcing bias spirals get baked straight into fresh weights!",
    "explanation": "Poisoned bots, seasonal glitches, or self-reinforcing bias spirals get baked straight into fresh weights!",
    "hint": "Require human/CI gate before promote.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"ci_retrain_gate\""
  },
  {
    "id": 10,
    "question": "How should systems offer Actionable Recourse (`Contestability`) to rejected users?",
    "shortAnswer": "Supply truthful mutable factors (`Reduce card utilization <40%`) plus an accessible human dispute channel.",
    "explanation": "Supply truthful mutable factors (`Reduce card utilization <40%`) plus an accessible human dispute channel.",
    "hint": "Preserves dignity and fixes errors.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"appeal_plus_recourse\""
  },
  {
    "id": 11,
    "question": "Why log both Model Version ID AND Input Feature Vector Snapshot on every scored transaction?",
    "shortAnswer": "Auditors & debuggers must reconstruct precisely why Customer #812 received prediction `0.73` 6 months ago.",
    "explanation": "Auditors & debuggers must reconstruct precisely why Customer #812 received prediction `0.73` 6 months ago.",
    "hint": "Immutable prediction audit log.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"log(ver, feats, score)\""
  },
  {
    "id": 12,
    "question": "How does Canary Release (`5% -> 25% -> 100%`) lower risk vs Big-Bang cutover?",
    "shortAnswer": "Contains unexpected user behavior feedback or latency tails on small traffic slices safely.",
    "explanation": "Contains unexpected user behavior feedback or latency tails on small traffic slices safely.",
    "hint": "Progressive traffic ramp.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"canary_rollout\""
  },
  {
    "id": 13,
    "question": "Why audit Subgroup Fairness (`DI, ΔTPR`) post-deployment, not just at training time?",
    "shortAnswer": "New user acquisition campaigns shift demographic mix monthly, quietly drifting parity below `0.80`!",
    "explanation": "New user acquisition campaigns shift demographic mix monthly, quietly drifting parity below `0.80`!",
    "hint": "Continuous subgroup fairness watch.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"live_fairness_slice\""
  },
  {
    "id": 14,
    "question": "What security risk do unthrottled `predict_proba` APIs pose (`Model Extraction / Membership Inference`)?",
    "shortAnswer": "Competitors or attackers probe boundary queries repeatedly to clone model weights or sniff confidential training records.",
    "explanation": "Competitors or attackers probe boundary queries repeatedly to clone model weights or sniff confidential training records.",
    "hint": "Rate-limit, round confidence, & auth.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"api_rate_limit\""
  },
  {
    "id": 15,
    "question": "How does Label Delay complicate production drift monitoring?",
    "shortAnswer": "Credit defaults take 90 days to arrive—so monitor Feature PSI & Predicted Score Histogram immediately while awaiting labels!",
    "explanation": "Credit defaults take 90 days to arrive—so monitor Feature PSI & Predicted Score Histogram immediately while awaiting labels!",
    "hint": "Leading PSI + Lagging Calibration.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"psi_now + brier_90d\""
  },
  {
    "id": 16,
    "question": "Why test the Fallback Rule / Kill-Switch quarterly in staging drills?",
    "shortAnswer": "An untested emergency parachute frequently fails when crisis traffic finally hits!",
    "explanation": "An untested emergency parachute frequently fails when crisis traffic finally hits!",
    "hint": "Chaos test rollback regularly.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"drill_rollback\""
  },
  {
    "id": 17,
    "question": "What sustainability consideration (`Green AI`) applies to responsible operations?",
    "shortAnswer": "Prefer compact pruned ensembles / Logistic models over needlessly giant GPU models when CV ties cleanly.",
    "explanation": "Prefer compact pruned ensembles / Logistic models over needlessly giant GPU models when CV ties cleanly.",
    "hint": "Match compute footprint to gain.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"compute_parsimony\""
  },
  {
    "id": 18,
    "question": "How should models handle inputs lying completely outside training bounds (`OOD`)?",
    "shortAnswer": "Flag `out_of_distribution` uncertainty explicitly cleanly routing to human review instead of wild linear extrapolation.",
    "explanation": "Flag `out_of_distribution` uncertainty explicitly cleanly routing to human review instead of wild linear extrapolation.",
    "hint": "Enforce domain validity warnings.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"ood_escalation\""
  },
  {
    "id": 19,
    "question": "Why separate Exploratory Sandbox Experiments from Locked Production Branches?",
    "shortAnswer": "Jupyter trials shouldn't mutate live pipelines without code review, automated tests, and data parity checks.",
    "explanation": "Jupyter trials shouldn't mutate live pipelines without code review, automated tests, and data parity checks.",
    "hint": "CI/CD promotion pipeline.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"ci_cd_mlops\""
  },
  {
    "id": 20,
    "question": "What triggers a Planned Retirement (`Sunsetting`) of an ML system?",
    "shortAnswer": "When shifting regulations, irreparable bias, or stale business processes render retraining cheaper to replace cleanly.",
    "explanation": "When shifting regulations, irreparable bias, or stale business processes render retraining cheaper to replace cleanly.",
    "hint": "Define end-of-life policy upfront.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"sunset_criteria\""
  },
  {
    "id": 21,
    "question": "Why verify third-party foundation/API models cleanly against local data?",
    "shortAnswer": "External API updates change weights silently (`API model drift`), breaking carefully tuned cutoff `tau*`!",
    "explanation": "External API updates change weights silently (`API model drift`), breaking carefully tuned cutoff `tau*`!",
    "hint": "Pin model snapshots & evaluate regressions.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"pin_version + eval\""
  },
  {
    "id": 22,
    "question": "How do Feedback Loops occur in live recommender / risk engines?",
    "shortAnswer": "Users only click what top-3 slots display, starving alternate choices of positive training data unless randomized exploration runs.",
    "explanation": "Users only click what top-3 slots display, starving alternate choices of positive training data unless randomized exploration runs.",
    "hint": "Maintain small random exploration budget.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"epsilon_explore\""
  },
  {
    "id": 23,
    "question": "Why summarize complex model uncertainty for non-technical executives honestly?",
    "shortAnswer": "Explicit confidence bands (`MAE ± ₹4L`) prevent false certainty in boardroom financial commitments.",
    "explanation": "Explicit confidence bands (`MAE ± ₹4L`) prevent false certainty in boardroom financial commitments.",
    "hint": "Communicate error margins upfront.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"uncertainty_intervals\""
  },
  {
    "id": 24,
    "question": "What check verifies a retrained candidate is actually safe to promote?",
    "shortAnswer": "Head-to-head shadow/offline evaluation confirming **Better/Equal Primary Metric + Equal/Better Subgroup Parity + Latency <= SLA**.",
    "explanation": "Head-to-head shadow/offline evaluation confirming **Better/Equal Primary Metric + Equal/Better Subgroup Parity + Latency <= SLA**.",
    "hint": "Multi-gate release promotion.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"multi_gate_promote\""
  },
  {
    "id": 25,
    "question": "Summarize Responsible ML Deployment in 4 words:",
    "shortAnswer": "Document -> Shadow -> Monitor -> Fallback.",
    "explanation": "Document -> Shadow -> Monitor -> Fallback.",
    "hint": "Engineering discipline builds trust.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Responsible use of Machine Learning\n# Key Takeaway Check\nrule_check = \"card_shadow_psi_rollback\""
  }
];

export default questions;
