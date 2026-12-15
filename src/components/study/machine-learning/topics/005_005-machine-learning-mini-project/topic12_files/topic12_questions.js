/**
 * Topic 12: Visualisation of results
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why put an **Action / Takeaway Headline** as a chart title instead of `'Figure 3: PR Curve'`?",
    "shortAnswer": "Tells busy readers the central finding cleanly in 2 seconds before they decode axes.",
    "explanation": "Tells busy readers the central finding cleanly in 2 seconds before they decode axes.",
    "hint": "Headline states exact insight.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"action_chart_title\""
  },
  {
    "id": 2,
    "question": "Why do truncated solid bar charts (`Y-axis 92.0% to 93.5%`) distort ML results visually?",
    "shortAnswer": "Exaggerates trivial 0.5% differences into huge visual towers; prefer full-zero bars or horizontal Dot-and-SE interval plots!",
    "explanation": "Exaggerates trivial 0.5% differences into huge visual towers; prefer full-zero bars or horizontal Dot-and-SE interval plots!",
    "hint": "Honest visual geometry.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"dot_se_no_crop\""
  },
  {
    "id": 3,
    "question": "When should **Precision-Recall Curves** replace or sit beside **ROC Curves**?",
    "shortAnswer": "Whenever minority positives fall `<15%`, because massive negatives keep ROC falsely sunny even when Precision collapses!",
    "explanation": "Whenever minority positives fall `<15%`, because massive negatives keep ROC falsely sunny even when Precision collapses!",
    "hint": "Match visual to class skew.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"pr_for_imbalance\""
  },
  {
    "id": 4,
    "question": "What visual check validates Probability Calibration directly?",
    "shortAnswer": "**Reliability Diagram** plotting mean predicted probability per bin against empirical positive rate vs `y = x` diagonal.",
    "explanation": "**Reliability Diagram** plotting mean predicted probability per bin against empirical positive rate vs `y = x` diagonal.",
    "hint": "Shows exact confidence accuracy.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"reliability_diagram\""
  },
  {
    "id": 5,
    "question": "What does a **Residuals vs Fitted Values** plot detect visually in regression?",
    "shortAnswer": "Fan/trumpet spread (`heteroscedasticity -> log1p needed!`) or curved U-trends (`missing non-linearity`).",
    "explanation": "Fan/trumpet spread (`heteroscedasticity -> log1p needed!`) or curved U-trends (`missing non-linearity`).",
    "hint": "Diagnoses error patterns cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"residuals_vs_fitted\""
  },
  {
    "id": 6,
    "question": "Why mark the exact chosen **Bayes Threshold `tau*`** with a star/marker directly onto PR and Profit curves?",
    "shortAnswer": "Connects abstract curve geometry directly to the real deployed operating point and alert rate!",
    "explanation": "Connects abstract curve geometry directly to the real deployed operating point and alert rate!",
    "hint": "Anchor operating decision visually.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"plot_tau_star_marker\""
  },
  {
    "id": 7,
    "question": "What is a **Cumulative Gain / Lift Chart** used for visually in marketing & triage?",
    "shortAnswer": "Shows share of positives captured (`Y`) across top `K%` ranked candidates (`X`) compared directly against random diagonal line.",
    "explanation": "Shows share of positives captured (`Y`) across top `K%` ranked candidates (`X`) compared directly against random diagonal line.",
    "hint": "Explains Top-K ROI visually cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"cumulative_gain\""
  },
  {
    "id": 8,
    "question": "Why draw **Uncertainty Error Bars (`± 1 SE` or `95% CI`)** on model comparison charts?",
    "shortAnswer": "Exposes statistically tied overlapping models honestly instead of hyping 0.3% random split luck.",
    "explanation": "Exposes statistically tied overlapping models honestly instead of hyping 0.3% random split luck.",
    "hint": "Communicate error uncertainty cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"error_bars_se\""
  },
  {
    "id": 9,
    "question": "How should charts stay accessible to ~8% colorblind viewers?",
    "shortAnswer": "Use colorblind-safe Okabe-Ito/Viridis hues (`blue/orange` NOT pure red/green) + distinct line styles/shapes + direct bar labels!",
    "explanation": "Use colorblind-safe Okabe-Ito/Viridis hues (`blue/orange` NOT pure red/green) + distinct line styles/shapes + direct bar labels!",
    "hint": "Dual-encode color with style.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"colorblind_safe\""
  },
  {
    "id": 10,
    "question": "When does a **Crisp Table** outperform a chart cleanly?",
    "shortAnswer": "When exact numeric comparisons across 4 models (`CV ± SE, Profit INR, ms, DI`) need rapid scanning without guessing pixel heights.",
    "explanation": "When exact numeric comparisons across 4 models (`CV ± SE, Profit INR, ms, DI`) need rapid scanning without guessing pixel heights.",
    "hint": "Table for exact multi-metric lookup.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"precision_table_wins\""
  },
  {
    "id": 11,
    "question": "Why drop unnecessary `'3D effects, gridlines clutter, & tiny 7pt fonts'`?",
    "shortAnswer": "Maximizes data-ink clarity (`Tufte principle`) so key patterns jump out cleanly even on projector slides.",
    "explanation": "Maximizes data-ink clarity (`Tufte principle`) so key patterns jump out cleanly even on projector slides.",
    "hint": "High data-to-ink ratio.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"high_data_ink\""
  },
  {
    "id": 12,
    "question": "What visual proves **K-Means RFM Personas** cleanly to CRM leadership?",
    "shortAnswer": "Normalized Snake/Heatmap profile paired directly alongside **Median Rupee & Days data labels**!",
    "explanation": "Normalized Snake/Heatmap profile paired directly alongside **Median Rupee & Days data labels**!",
    "hint": "Readable persona contrast visual.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"rfm_heatmap_with_inr\""
  },
  {
    "id": 13,
    "question": "How do **Training vs Validation Learning Curves (`Score vs Sample Size N`)** help stakeholders?",
    "shortAnswer": "Visualizes visually whether collecting more labeled data narrows Variance or hits a flat High-Bias wall!",
    "explanation": "Visualizes visually whether collecting more labeled data narrows Variance or hits a flat High-Bias wall!",
    "hint": "Guides data budget investment.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"learning_curve_plot\""
  },
  {
    "id": 14,
    "question": "Why include a histogram of **Predicted Probabilities** right underneath Calibration Diagrams?",
    "shortAnswer": "Shows whether bins contain 500 scores vs merely 3 sparse points (`calibration weights matter!`).",
    "explanation": "Shows whether bins contain 500 scores vs merely 3 sparse points (`calibration weights matter!`).",
    "hint": "Shows sample support per bin.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"cal_hist_support\""
  },
  {
    "id": 15,
    "question": "What makes **SHAP Waterfall / Local Bar Plots** ideal for loan & student explanations?",
    "shortAnswer": "Positive red & protective green bars show exact push-pull sum cleanly from baseline to final applicant decision!",
    "explanation": "Positive red & protective green bars show exact push-pull sum cleanly from baseline to final applicant decision!",
    "hint": "Clear intuitive case breakdown.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"shap_waterfall\""
  },
  {
    "id": 16,
    "question": "Why avoid overlapping `50` jagged lines on one spaghetti graph?",
    "shortAnswer": "Creates unreadable visual soup (`plot Champion vs Baseline highlights cleanly, keeping extras faded grey`).",
    "explanation": "Creates unreadable visual soup (`plot Champion vs Baseline highlights cleanly, keeping extras faded grey`).",
    "hint": "Use grey background + 1–2 highlights.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"highlight_vs_muted_grey\""
  },
  {
    "id": 17,
    "question": "Why put physical units (`₹ Lakhs`, `%`, `ms`, `Days`) cleanly inside axis labels & tick formatting?",
    "shortAnswer": "Prevents readers confusing `0.22 log RMSE` for `₹0.22L` (`explicit units prevent costly misreads!`).",
    "explanation": "Prevents readers confusing `0.22 log RMSE` for `₹0.22L` (`explicit units prevent costly misreads!`).",
    "hint": "Explicit units everywhere.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"explicit_axis_units\""
  },
  {
    "id": 18,
    "question": "How do **Confusion Matrix Heatmaps** improve with BOTH counts AND row-normalized percentages?",
    "shortAnswer": "Counts show real alert workload (`e.g. 42 calls`) while row % displays true Recall/Precision balance regardless of skew.",
    "explanation": "Counts show real alert workload (`e.g. 42 calls`) while row % displays true Recall/Precision balance regardless of skew.",
    "hint": "Show counts + % together.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"cm_counts_and_pct\""
  },
  {
    "id": 19,
    "question": "Why save report/slide figures reproducibly at high vector (`SVG/PDF`) or `300 DPI PNG`?",
    "shortAnswer": "Prevents blurry pixelated axis text inside printed PDF reports and projector presentations.",
    "explanation": "Prevents blurry pixelated axis text inside printed PDF reports and projector presentations.",
    "hint": "Export 300 DPI / Vector cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"dpi_300_vector\""
  },
  {
    "id": 20,
    "question": "How can **Scatter + `y=x` Diagonal (`Pred vs Actual`)** spot ceiling clipping or bias instantly?",
    "shortAnswer": "Clusters dropping systematically below `y=x` on high luxury tiers expose under-prediction shrinkage clearly.",
    "explanation": "Clusters dropping systematically below `y=x` on high luxury tiers expose under-prediction shrinkage clearly.",
    "hint": "Inspect high-end alignment.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"pred_vs_actual_yx\""
  },
  {
    "id": 21,
    "question": "Why avoid plotting raw `Train Accuracy` beside `Test Accuracy` as proof `'Only 2% gap'` without CV baselines?",
    "shortAnswer": "Training fit depends heavily on regularization; always show **CV Fold Mean ± SE** vs **Baseline Floor** cleanly!",
    "explanation": "Training fit depends heavily on regularization; always show **CV Fold Mean ± SE** vs **Baseline Floor** cleanly!",
    "hint": "Anchor vs Naive Baseline + CV.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"anchor_cv_and_base\""
  },
  {
    "id": 22,
    "question": "What visual warns **Covariate Shift Drift** cleanly across months (`Month 1 vs Month 6`)?",
    "shortAnswer": "Overlaid density curves (`Train Histogram vs Live Score Histogram`) paired with printed **PSI badge**!",
    "explanation": "Overlaid density curves (`Train Histogram vs Live Score Histogram`) paired with printed **PSI badge**!",
    "hint": "Overlaid distribution shift visual.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"overlay_psi_hist\""
  },
  {
    "id": 23,
    "question": "Why use **Logarithmic X/Y Axes** carefully when plotting raw housing prices or income histograms?",
    "shortAnswer": "Linear histogram bins cram 95% of homes into 1 tiny left spike; log-scaled axis reveals inner multimodal tiers clearly (`state Log-Scale explicitly!`).",
    "explanation": "Linear histogram bins cram 95% of homes into 1 tiny left spike; log-scaled axis reveals inner multimodal tiers clearly (`state Log-Scale explicitly!`).",
    "hint": "Label log axes boldly.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"log_axis_clearly_marked\""
  },
  {
    "id": 24,
    "question": "How does Direct Annotation (`labeling peaks directly on lines`) speed up slide comprehension?",
    "shortAnswer": "Eliminates back-and-forth legend hunting cleanly (`readers grasp threshold peak immediately`).",
    "explanation": "Eliminates back-and-forth legend hunting cleanly (`readers grasp threshold peak immediately`).",
    "hint": "Direct line/bar labeling.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"direct_annotations\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 13 Visualization Excellence:",
    "shortAnswer": "1 Chart = 1 Action Title + Right Curve for Skew (`PR/Profit/Reliability`) + Honest Axes + Uncertainty Bars.",
    "explanation": "1 Chart = 1 Action Title + Right Curve for Skew (`PR/Profit/Reliability`) + Honest Axes + Uncertainty Bars.",
    "hint": "Clear visual truth.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Visualisation of results\n# Key Takeaway Check\nrule_check = \"clear_honest_visuals\""
  }
];

export default questions;
