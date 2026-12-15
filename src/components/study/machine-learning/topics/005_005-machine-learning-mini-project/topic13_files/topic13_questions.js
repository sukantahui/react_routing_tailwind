/**
 * Topic 13: Project report preparation
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What differentiates an engineering ML Report from a chronological `'Cell 1..50'` notebook dump?",
    "shortAnswer": "Follows logical decision narrative (`Exec Summary -> Charter -> Splits -> Paired Benchmarks -> Errors -> Ethics/Model Card`), omitting verbose code noise.",
    "explanation": "Follows logical decision narrative (`Exec Summary -> Charter -> Splits -> Paired Benchmarks -> Errors -> Ethics/Model Card`), omitting verbose code noise.",
    "hint": "Structure for readers, not runtime history.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"structured_engineering_doc\""
  },
  {
    "id": 2,
    "question": "What MUST appear in the 1-paragraph Executive Summary on Page 1?",
    "shortAnswer": "Exact problem solved, chosen Champion vs Baseline improvement (`in real units`), primary fairness/latency status, & concrete deployment limit.",
    "explanation": "Exact problem solved, chosen Champion vs Baseline improvement (`in real units`), primary fairness/latency status, & concrete deployment limit.",
    "hint": "Lead with validated conclusions.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"exec_summary_page1\""
  },
  {
    "id": 3,
    "question": "Why NEVER open a technical project report with 2 pages defining `'What is Machine Learning'`?",
    "shortAnswer": "Evaluators already know textbook ML; dedicate space strictly to **your project choices, splits, trade-offs, & error insights**.",
    "explanation": "Evaluators already know textbook ML; dedicate space strictly to **your project choices, splits, trade-offs, & error insights**.",
    "hint": "Focus on project decisions.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"skip_textbook_filler\""
  },
  {
    "id": 4,
    "question": "How should Dataset Limitations & Potential Biases be written cleanly?",
    "shortAnswer": "Directly state coverage exclusions (`metro only`, `past-approved selection bias`, `N=240 CI width`) inside a dedicated Limitations/Model Card block.",
    "explanation": "Directly state coverage exclusions (`metro only`, `past-approved selection bias`, `N=240 CI width`) inside a dedicated Limitations/Model Card block.",
    "hint": "Candid provenance builds credibility.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"limitations_block\""
  },
  {
    "id": 5,
    "question": "What makes a Model Comparison Table genuinely complete in Section 4?",
    "shortAnswer": "Rows for `Dummy/Rule` + Diverse Models across columns: `CV Mean ± SE`, `Test Metric`, `Profit/Cost`, `Latency ms`, & `Interpretability`.",
    "explanation": "Rows for `Dummy/Rule` + Diverse Models across columns: `CV Mean ± SE`, `Test Metric`, `Profit/Cost`, `Latency ms`, & `Interpretability`.",
    "hint": "All comparison dimensions side-by-side.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"complete_table\""
  },
  {
    "id": 6,
    "question": "Why verify that numbers reported in Narrative Text match Figures & Final Python Outputs 100%?",
    "shortAnswer": "Stale mismatched numbers (`writing 89% in abstract while table reads 84%` after fixing a leak) undermine grader trust instantaneously!",
    "explanation": "Stale mismatched numbers (`writing 89% in abstract while table reads 84%` after fixing a leak) undermine grader trust instantaneously!",
    "hint": "Reconcile metrics after final run.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"reconcile_final_numbers\""
  },
  {
    "id": 7,
    "question": "How should Failed Experiments or Caught Leakage Bugs appear inside reports?",
    "shortAnswer": "Include cleanly as **Ablation Evidence** (`e.g. scrubbing Stamp_Duty dropped fake 99% -> honest 83%`) proving methodology maturity.",
    "explanation": "Include cleanly as **Ablation Evidence** (`e.g. scrubbing Stamp_Duty dropped fake 99% -> honest 83%`) proving methodology maturity.",
    "hint": "Report honest ablations.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"ablation_evidence\""
  },
  {
    "id": 8,
    "question": "What belongs in a brief **Reproducibility Appendix**?",
    "shortAnswer": "Exact Python/NumPy library versions, `random_state` seed, data snapshot instructions, & 1-line CLI execution command.",
    "explanation": "Exact Python/NumPy library versions, `random_state` seed, data snapshot instructions, & 1-line CLI execution command.",
    "hint": "Lets reviewers re-run cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"repro_appendix\""
  },
  {
    "id": 9,
    "question": "Why include Qualitative Error Taxonomy samples inside Section 5?",
    "shortAnswer": "3–5 concrete misclassified rows (`annotated with why model missed`) show deep understanding past blind metric numbers.",
    "explanation": "3–5 concrete misclassified rows (`annotated with why model missed`) show deep understanding past blind metric numbers.",
    "hint": "Annotate top errors concretely.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"error_examples\""
  },
  {
    "id": 10,
    "question": "How should Mathematical Equations appear concisely inside reports (`Bayes tau*, log1p, DI`)?",
    "shortAnswer": "Strictly equations directly governing YOUR pipeline choices—explicitly tying symbols directly to your dataset variables.",
    "explanation": "Strictly equations directly governing YOUR pipeline choices—explicitly tying symbols directly to your dataset variables.",
    "hint": "Applied equations only.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"applied_formulas\""
  },
  {
    "id": 11,
    "question": "Why separate Main Report body (`6–10 crisp pages`) from verbose Appendices?",
    "shortAnswer": "Keeps narrative fast and persuasive while preserving full grid parameters & feature lists cleanly for deep inspection.",
    "explanation": "Keeps narrative fast and persuasive while preserving full grid parameters & feature lists cleanly for deep inspection.",
    "hint": "Clean hierarchy.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"body_vs_appendix\""
  },
  {
    "id": 12,
    "question": "What ethical & governance sections belong cleanly before Conclusion?",
    "shortAnswer": "Subgroup Fairness Audit (`DI >= 0.80, ΔTPR`), Privacy PII scrubbing notes, Actionable Recourse plan, & Live PSI Monitoring / Kill-Switch rules.",
    "explanation": "Subgroup Fairness Audit (`DI >= 0.80, ΔTPR`), Privacy PII scrubbing notes, Actionable Recourse plan, & Live PSI Monitoring / Kill-Switch rules.",
    "hint": "End-to-end stewardship.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"ethics_governance_sec\""
  },
  {
    "id": 13,
    "question": "Why cite exact `N` (`sample count`) alongside percentages cleanly (`84.2%, 101/120`)?",
    "shortAnswer": "Prevents small-sample ambiguity (`90%` means vastly more at `N=900/1000` than `N=9/10`!).",
    "explanation": "Prevents small-sample ambiguity (`90%` means vastly more at `N=900/1000` than `N=9/10`!).",
    "hint": "Always anchor `%` with `N`.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"pct_with_N\""
  },
  {
    "id": 14,
    "question": "What grammar style elevates technical reports cleanly?",
    "shortAnswer": "Concise active voice stating exact observed inputs & outputs (`'StandardScaler reduced GD iterations from 1,200 to 110'`).",
    "explanation": "Concise active voice stating exact observed inputs & outputs (`'StandardScaler reduced GD iterations from 1,200 to 110'`).",
    "hint": "Active precise prose.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"active_precise_prose\""
  },
  {
    "id": 15,
    "question": "How should hyperparameter tuning results summarize cleanly?",
    "shortAnswer": "Compact summary table of searched grids/distributions + chosen `best_params_` + verification that optimum sits strictly inside grid edges!",
    "explanation": "Compact summary table of searched grids/distributions + chosen `best_params_` + verification that optimum sits strictly inside grid edges!",
    "hint": "Show boundary check.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"tuning_summary\""
  },
  {
    "id": 16,
    "question": "Why include a brief **Future v2 Roadmap** anchored strictly to Section 5 Error Analysis?",
    "shortAnswer": "Links observed validation misses directly to practical next fixes (`e.g. adding Card_Expiry_Days captures 42% of missed churners!`).",
    "explanation": "Links observed validation misses directly to practical next fixes (`e.g. adding Card_Expiry_Days captures 42% of missed churners!`).",
    "hint": "Evidence-driven roadmap.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"error_driven_v2\""
  },
  {
    "id": 17,
    "question": "What file format preserves clean layout across graders & OS (`macOS/Windows/Linux`)?",
    "shortAnswer": "Export compiled **PDF** (`clean headings, clickable table of contents, crisp 300 DPI figures`) beside Git repo Markdown README.",
    "explanation": "Export compiled **PDF** (`clean headings, clickable table of contents, crisp 300 DPI figures`) beside Git repo Markdown README.",
    "hint": "Deliver crisp formatted PDF + MD.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"pdf_plus_readme\""
  },
  {
    "id": 18,
    "question": "Why avoid hiding low subgroup counts (`n=4 rural failures`) without flagging small-N uncertainty?",
    "shortAnswer": "Small subgroup denominators carry huge variance—explicitly mark `n < 20 (wide CI)` transparently!",
    "explanation": "Small subgroup denominators carry huge variance—explicitly mark `n < 20 (wide CI)` transparently!",
    "hint": "Disclose small subgroup Ns.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"flag_small_slice_n\""
  },
  {
    "id": 19,
    "question": "What quick consistency check catches broken references inside reports?",
    "shortAnswer": "Verify every `Table X` and `Figure Y` mentioned in prose matches exact numbered captions and clear high-res renders.",
    "explanation": "Verify every `Table X` and `Figure Y` mentioned in prose matches exact numbered captions and clear high-res renders.",
    "hint": "Verify cross-references.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"caption_check\""
  },
  {
    "id": 20,
    "question": "How do `Confusion Matrices` + `Threshold Profit Summaries` read best side-by-side?",
    "shortAnswer": "Raw counts beside exact Unit Cost totals (`e.g. 12 FN * ₹80k = ₹9.6L loss`) linking engineering stats to CFO math.",
    "explanation": "Raw counts beside exact Unit Cost totals (`e.g. 12 FN * ₹80k = ₹9.6L loss`) linking engineering stats to CFO math.",
    "hint": "Tie counts to ₹ costs.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"cm_to_cost_table\""
  },
  {
    "id": 21,
    "question": "Why include a 5-bullet **Checklist Proof of Zero Leakage** cleanly inside Methodology?",
    "shortAnswer": "`1. Sealed Test Day 1; 2. Time cutoff < Outcome; 3. Zero ID/Group overlap; 4. Fit-on-Train Pipelines; 5. Test Evaluated ONCE`.",
    "explanation": "`1. Sealed Test Day 1; 2. Time cutoff < Outcome; 3. Zero ID/Group overlap; 4. Fit-on-Train Pipelines; 5. Test Evaluated ONCE`.",
    "hint": "Explicit leak-free proof box.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"leak_proof_box\""
  },
  {
    "id": 22,
    "question": "Should report authors list exact library citations / dataset source links cleanly?",
    "shortAnswer": "Yes—proper open dataset attribution (`UCI/OpenML/Gov Portal URLs & collection years`) maintains academic integrity.",
    "explanation": "Yes—proper open dataset attribution (`UCI/OpenML/Gov Portal URLs & collection years`) maintains academic integrity.",
    "hint": "Cite data & tools properly.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"proper_citations\""
  },
  {
    "id": 23,
    "question": "What prevents last-minute typo disasters right before submission?",
    "shortAnswer": "24-hour cooling read + Peer read-aloud of Exec Summary & Final Conclusion verifying clarity without jargon overload.",
    "explanation": "24-hour cooling read + Peer read-aloud of Exec Summary & Final Conclusion verifying clarity without jargon overload.",
    "hint": "Proofread Executive Sections.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"peer_read_aloud\""
  },
  {
    "id": 24,
    "question": "How long should a sharp Mini Project Technical Report run?",
    "shortAnswer": "Typically **6–12 tight value-dense pages** (`zero fluff padding!`) plus clean optional Code/Grid Appendices.",
    "explanation": "Typically **6–12 tight value-dense pages** (`zero fluff padding!`) plus clean optional Code/Grid Appendices.",
    "hint": "Dense quality over page bloat.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"concise_6_12_pages\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 14 Report Preparation excellence:",
    "shortAnswer": "Exec ROI Upfront -> Charter -> Leak-Free Split Proof -> Paired Table + Units -> Errors, DI Ethics, & Model Card.",
    "explanation": "Exec ROI Upfront -> Charter -> Leak-Free Split Proof -> Paired Table + Units -> Errors, DI Ethics, & Model Card.",
    "hint": "Clear, honest, reproducible.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Project report preparation\n# Key Takeaway Check\nrule_check = \"exec_split_paired_ethics\""
  }
];

export default questions;
