/**
 * Topic 9: Prediction
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why does calling `fit_transform` during inference crash N=1 live API calls?",
    "shortAnswer": "A single observation has sample SD = 0, creating `0/0 = NaN` standardization errors (`always freeze .transform()`).",
    "explanation": "A single observation has sample SD = 0, creating `0/0 = NaN` standardization errors (`always freeze .transform()`).",
    "hint": "Freeze scaler inside Pipeline.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"frozen_transform_only\""
  },
  {
    "id": 2,
    "question": "Why prefer `.predict_proba()[:, 1]` over `.predict()` in production wrappers?",
    "shortAnswer": "Enables domain cutoffs `tau* != 0.50`, 3-tier uncertainty bands, and proper calibration/ranking metrics.",
    "explanation": "Enables domain cutoffs `tau* != 0.50`, 3-tier uncertainty bands, and proper calibration/ranking metrics.",
    "hint": "Preserve continuous risk scores.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"predict_proba[:, 1]\""
  },
  {
    "id": 3,
    "question": "What goes wrong if `TransformedTargetRegressor` / `expm1` is omitted at prediction time?",
    "shortAnswer": "Log-scale predictions (`14.3`) serve directly to users expecting real INR (`₹16.2L`)!",
    "explanation": "Log-scale predictions (`14.3`) serve directly to users expecting real INR (`₹16.2L`)!",
    "hint": "Always invert log targets cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"np.expm1(y_log)\""
  },
  {
    "id": 4,
    "question": "Why guard API predictions with explicit Out-of-Distribution (`|Z| > 4`) checks?",
    "shortAnswer": "Unconstrained linear/MLP weights extrapolate wildly into nonsense on weird sensor spikes (`Age=240`).",
    "explanation": "Unconstrained linear/MLP weights extrapolate wildly into nonsense on weird sensor spikes (`Age=240`).",
    "hint": "Route OOD rows to manual review.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"if any(|z| > 4): review\""
  },
  {
    "id": 5,
    "question": "What does Three-Tier Routing (`Approve / Review / Decline`) gain over hard binary cutoffs?",
    "shortAnswer": "Resolves borderline predictions near `tau*` via cheap verification (`OTP / payslip`) while automating clear decisions.",
    "explanation": "Resolves borderline predictions near `tau*` via cheap verification (`OTP / payslip`) while automating clear decisions.",
    "hint": "Cuts false declines & errors.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"approve_review_decline\""
  },
  {
    "id": 6,
    "question": "How should unseen new categorical strings (`'UPI_New'`) behave during inference?",
    "shortAnswer": "`OneHotEncoder(handle_unknown='ignore')` produces an all-zero category subvector safely without throwing `ValueError`!",
    "explanation": "`OneHotEncoder(handle_unknown='ignore')` produces an all-zero category subvector safely without throwing `ValueError`!",
    "hint": "Configure OHE unknown fallback.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"handle_unknown='ignore'\""
  },
  {
    "id": 7,
    "question": "What columns belong in every production prediction audit log?",
    "shortAnswer": "`request_id, timestamp, model_version, sanitized_input_hash, predicted_prob, decision_label, & fallback_used`.",
    "explanation": "`request_id, timestamp, model_version, sanitized_input_hash, predicted_prob, decision_label, & fallback_used`.",
    "hint": "Enables debugging & drift tracking.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"audit_log_schema\""
  },
  {
    "id": 8,
    "question": "Why test inference with explicit `None / NaN` missing values in CI unit tests?",
    "shortAnswer": "Live mobile/web clients frequently omit optional attributes—verifies Pipeline Imputer protects uptime.",
    "explanation": "Live mobile/web clients frequently omit optional attributes—verifies Pipeline Imputer protects uptime.",
    "hint": "Unit test messy payloads.",
    "level": "Basic",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"test_nan_json\""
  },
  {
    "id": 9,
    "question": "What happens if inference JSON column order differs (`{'income': 50, 'dti': 0.3}` vs training order)?",
    "shortAnswer": "Array-only pipelines swap columns silently unless mapped cleanly by **explicit named DataFrame/dict schema alignment**!",
    "explanation": "Array-only pipelines swap columns silently unless mapped cleanly by **explicit named DataFrame/dict schema alignment**!",
    "hint": "Index explicitly by feature name list!",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"select_ordered_cols\""
  },
  {
    "id": 10,
    "question": "Why monitor single-row p95/p99 latency rather than vectorized 10,000-row batch speed for web APIs?",
    "shortAnswer": "Array overhead dominates per-request HTTP latency completely (`always benchmark 1-row loop!`).",
    "explanation": "Array overhead dominates per-request HTTP latency completely (`always benchmark 1-row loop!`).",
    "hint": "Benchmark N=1 latency.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"benchmark_single_row_ms\""
  },
  {
    "id": 11,
    "question": "When is Asynchronous Batch Prediction preferable to Synchronous REST API?",
    "shortAnswer": "Weekly mentor check-ins, nightly retention scoring, or monthly CRM RFM persona tagging (`high throughput, zero user wait`).",
    "explanation": "Weekly mentor check-ins, nightly retention scoring, or monthly CRM RFM persona tagging (`high throughput, zero user wait`).",
    "hint": "Match serving mode to UI.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"nightly_batch_vs_rest\""
  },
  {
    "id": 12,
    "question": "Why round/bin extreme high-precision public `.predict_proba()` (`8 decimals -> 2 tiers`) if untrusted users call endpoints?",
    "shortAnswer": "Thwarts Model Extraction & Membership Inference confidence-probing attacks.",
    "explanation": "Thwarts Model Extraction & Membership Inference confidence-probing attacks.",
    "hint": "Limit raw API confidence leaks.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"round_or_band_api\""
  },
  {
    "id": 13,
    "question": "What happens when a fallback Kill-Switch activates during prediction?",
    "shortAnswer": "Wrapper intercepts validation/schema breach and returns verified deterministic heuristic output cleanly (`preserving uptime`).",
    "explanation": "Wrapper intercepts validation/schema breach and returns verified deterministic heuristic output cleanly (`preserving uptime`).",
    "hint": "Fail gracefully via baseline rules.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"fallback_heuristic\""
  },
  {
    "id": 14,
    "question": "How do `Predict` outputs power human explanations concurrently (`top_reasons`)?",
    "shortAnswer": "Compute row-level `z_j * w_j` (or fast TreeSHAP) alongside `prob` in the same payload for UI display.",
    "explanation": "Compute row-level `z_j * w_j` (or fast TreeSHAP) alongside `prob` in the same payload for UI display.",
    "hint": "Co-serve predictions + reasons.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"prob + top_reasons\""
  },
  {
    "id": 15,
    "question": "Why NEVER expose internal training ID/Target columns inside API prediction schemas?",
    "shortAnswer": "Prevents accidental leakage assumptions and trims redundant network bytes.",
    "explanation": "Prevents accidental leakage assumptions and trims redundant network bytes.",
    "hint": "Strict apply-time input schema.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"apply_time_schema\""
  },
  {
    "id": 16,
    "question": "How can **Prediction Caching (`Redis`)** accelerate repeated identical entity calls?",
    "shortAnswer": "Stable entity features (`user credit tier over same hour`) return cached risk in `<1ms` cleanly while resetting on profile edits.",
    "explanation": "Stable entity features (`user credit tier over same hour`) return cached risk in `<1ms` cleanly while resetting on profile edits.",
    "hint": "Cache deterministic scores safely.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"ttl_score_cache\""
  },
  {
    "id": 17,
    "question": "Why verify `pipeline.predict_proba(X).shape == (N, 2)` and sum = `1.0`?",
    "shortAnswer": "Guards against single-class collapse (`if train subset accidentally lost all positives!`) cleanly.",
    "explanation": "Guards against single-class collapse (`if train subset accidentally lost all positives!`) cleanly.",
    "hint": "Sanity assert output shape.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"assert_proba_shape\""
  },
  {
    "id": 18,
    "question": "What transforms should execute deterministically BEFORE feeding text classifiers cleanly at prediction time?",
    "shortAnswer": "Exact identical text cleaning (`lowercase, HTML strip, unicode NFKC`) wrapped as a shared callable inside the Pipeline!",
    "explanation": "Exact identical text cleaning (`lowercase, HTML strip, unicode NFKC`) wrapped as a shared callable inside the Pipeline!",
    "hint": "Wrap text cleaner inside `FunctionTransformer`.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"FunctionTransformer(clean)\""
  },
  {
    "id": 19,
    "question": "Why avoid silent default zero fills (`dict.get(k, 0)`) when missing field means `'Unknown'`, NOT zero (`e.g. Blood Pressure`)?",
    "shortAnswer": "Setting missing Blood Pressure = `0` kills patients mathematically—pass explicit `np.nan` into trained Pipeline Imputer!",
    "explanation": "Setting missing Blood Pressure = `0` kills patients mathematically—pass explicit `np.nan` into trained Pipeline Imputer!",
    "hint": "Pass `np.nan` to Imputer cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"default_np_nan\""
  },
  {
    "id": 20,
    "question": "How does **Canary / Blue-Green Prediction Routing** safely deploy v2 updates?",
    "shortAnswer": "Serves 5% live payloads via v2 comparing parity & error telemetry cleanly before switching 100%.",
    "explanation": "Serves 5% live payloads via v2 comparing parity & error telemetry cleanly before switching 100%.",
    "hint": "Progressive zero-downtime rollout.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"canary_5_pct\""
  },
  {
    "id": 21,
    "question": "Why double-check prediction column index (`predict_proba[:, 1]` vs `[:, 0]`) using `classes_`?",
    "shortAnswer": "Inspect `model.classes_` (`e.g. ['No', 'Yes']` vs `[1, 0]`) so you never accidentally score Non-Event probability!",
    "explanation": "Inspect `model.classes_` (`e.g. ['No', 'Yes']` vs `[1, 0]`) so you never accidentally score Non-Event probability!",
    "hint": "Check `classes_` index explicitly!",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"idx = list(classes_).index(pos)\""
  },
  {
    "id": 22,
    "question": "When forecasting multi-step horizons (`t+1 .. t+7`), how do predictions avoid recursive drift?",
    "shortAnswer": "Evaluate direct horizon targets or monitor compounding predicted lags cleanly.",
    "explanation": "Evaluate direct horizon targets or monitor compounding predicted lags cleanly.",
    "hint": "Validate actual day-7 accuracy.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"eval_horizon_7\""
  },
  {
    "id": 23,
    "question": "Why log both Model Score AND Triggered Decision (`Approve/Decline`)?",
    "shortAnswer": "If policy threshold `tau*` changes next quarter, historical logs still show raw underlying score behavior cleanly.",
    "explanation": "If policy threshold `tau*` changes next quarter, historical logs still show raw underlying score behavior cleanly.",
    "hint": "Store continuous score alongside threshold label.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"log_score_and_label\""
  },
  {
    "id": 24,
    "question": "What verifies saved `.joblib` artifact matches live notebook outputs bit-for-bit?",
    "shortAnswer": "Save `hash / sample_5_predictions` at training export and assert `max|live_p - saved_p| < 1e-9` at API startup!",
    "explanation": "Save `hash / sample_5_predictions` at training export and assert `max|live_p - saved_p| < 1e-9` at API startup!",
    "hint": "Startup golden-parity self-test.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"golden_parity_assert\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 10 Prediction excellence:",
    "shortAnswer": "Explicit named columns + `np.nan` contract -> Frozen `.transform()` -> `predict_proba` + `tau*` / `expm1` -> OOD guard + Top Reasons.",
    "explanation": "Explicit named columns + `np.nan` contract -> Frozen `.transform()` -> `predict_proba` + `tau*` / `expm1` -> OOD guard + Top Reasons.",
    "hint": "Safe, fast, uncrashable serving.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Prediction\n# Key Takeaway Check\nrule_check = \"frozen_proba_oom_ood\""
  }
];

export default questions;
