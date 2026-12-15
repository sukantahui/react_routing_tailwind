/**
 * Topic 14: Project presentation
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "How many minutes should Slide 1 + Setup take in a crisp 5-minute defense?",
    "shortAnswer": "At most ~60–90 seconds combined (`save >= 3 minutes for Splits, Leaderboard, Profit Impact, Error Analysis, & Fairness!`).",
    "explanation": "At most ~60–90 seconds combined (`save >= 3 minutes for Splits, Leaderboard, Profit Impact, Error Analysis, & Fairness!`).",
    "hint": "Front-load impact, don't stall on imports.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"60s_setup_rule\""
  },
  {
    "id": 2,
    "question": "What makes an **Action Slide Title** better than `'Results'` or `'EDA'`?",
    "shortAnswer": "Writes concrete takeaway upfront (`'Log1p Ridge Halves Appraisal Error vs Baseline to 7.4% MdAPE'`).",
    "explanation": "Writes concrete takeaway upfront (`'Log1p Ridge Halves Appraisal Error vs Baseline to 7.4% MdAPE'`).",
    "hint": "Panel absorbs core message instantly.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"action_titles\""
  },
  {
    "id": 3,
    "question": "Why enforce `<= 35 words` and `>= 18pt` text per slide?",
    "shortAnswer": "Eliminates reading walls of tiny text so examiners stay engaged listening to your concise verbal explanation.",
    "explanation": "Eliminates reading walls of tiny text so examiners stay engaged listening to your concise verbal explanation.",
    "hint": "Visual slides assist speech.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"35_words_18pt\""
  },
  {
    "id": 4,
    "question": "How should students prepare cleanly for live interactive demo risks?",
    "shortAnswer": "Test exact CLI/API dry run beforehand AND place pre-captured PNG screenshots on hidden Backup Slides!",
    "explanation": "Test exact CLI/API dry run beforehand AND place pre-captured PNG screenshots on hidden Backup Slides!",
    "hint": "Zero demo crash panic.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"backup_screenshots\""
  },
  {
    "id": 5,
    "question": "What are the Top-3 viva questions examiners ALWAYS test across ML projects?",
    "shortAnswer": "1) `'Where could leakage enter your split/scaling?'`; 2) `'Why this metric & cutoff instead of Accuracy/0.50?'`; 3) `'Why this model over simpler/complex alternatives?'`",
    "explanation": "1) `'Where could leakage enter your split/scaling?'`; 2) `'Why this metric & cutoff instead of Accuracy/0.50?'`; 3) `'Why this model over simpler/complex alternatives?'`",
    "hint": "Drill these 3 until effortless.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"top_3_viva_qs\""
  },
  {
    "id": 6,
    "question": "Why never paste raw 30-line Python syntax blocks onto slides?",
    "shortAnswer": "Projectors make raw code unreadable (`distill pipeline architecture cleanly into 4–5 connected diagram boxes`).",
    "explanation": "Projectors make raw code unreadable (`distill pipeline architecture cleanly into 4–5 connected diagram boxes`).",
    "hint": "Diagrams beat raw code walls.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"diagram_not_code_wall\""
  },
  {
    "id": 7,
    "question": "How do you defend a chosen model cleanly if CV tied a fancier neural network within `0.5%`?",
    "shortAnswer": "Cite **`1-SE` Parsimony Rule**, **sub-millisecond SLA latency**, & **100% Native Reason-Code Transparency**!",
    "explanation": "Cite **`1-SE` Parsimony Rule**, **sub-millisecond SLA latency**, & **100% Native Reason-Code Transparency**!",
    "hint": "Principled Occam's Razor.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"1_se_viva_defense\""
  },
  {
    "id": 8,
    "question": "What opens a **30-Second Executive Hook** cleanly?",
    "shortAnswer": "Combine real domain dollar/human stake (`cost asymmetry`) directly with achieved validated gain (`vs simple baseline`).",
    "explanation": "Combine real domain dollar/human stake (`cost asymmetry`) directly with achieved validated gain (`vs simple baseline`).",
    "hint": "Start with why anyone cares.",
    "level": "Basic",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"domain_stake_hook\""
  },
  {
    "id": 9,
    "question": "Why dedicate an explicit Slide/Bullet strictly to **Limitations & When NOT to Use Your Model**?",
    "shortAnswer": "Anticipates adversarial questions proactively (`honest boundaries convey technical seniority!`).",
    "explanation": "Anticipates adversarial questions proactively (`honest boundaries convey technical seniority!`).",
    "hint": "Own your model boundaries.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"state_limitations\""
  },
  {
    "id": 10,
    "question": "How should you answer if an examiner spots a genuine weakness (`e.g. 'Rural counts small n=15'`)?",
    "shortAnswer": "Never bluff! Acknowledge exact `n=15` CI uncertainty honestly and describe exact multi-site sampling/weighting cure for v2.",
    "explanation": "Never bluff! Acknowledge exact `n=15` CI uncertainty honestly and describe exact multi-site sampling/weighting cure for v2.",
    "hint": "Honesty beats defensive bluffing.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"acknowledge_and_remediate\""
  },
  {
    "id": 11,
    "question": "Why explain your **Negative Ablation (`Catching & Dropping Leaky Stamp_Duty`)** during the presentation?",
    "shortAnswer": "Proves rigorous data hygiene and separates thoughtful engineering from naive Kaggle chasing.",
    "explanation": "Proves rigorous data hygiene and separates thoughtful engineering from naive Kaggle chasing.",
    "hint": "Highlight leak catch proudly.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"show_leak_ablation\""
  },
  {
    "id": 12,
    "question": "Which chart communicates **Business ROI** fastest during Client/Management briefings?",
    "shortAnswer": "`Threshold Cutoff vs Net Saved Rupees` (or `Predicted vs Baseline MdAPE`) with clear `tau*` annotation.",
    "explanation": "`Threshold Cutoff vs Net Saved Rupees` (or `Predicted vs Baseline MdAPE`) with clear `tau*` annotation.",
    "hint": "Visual monetary impact.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"profit_cutoff_slide\""
  },
  {
    "id": 13,
    "question": "How should slide legends and direct labels work on projector screens?",
    "shortAnswer": "Put big direct data labels (`'Logistic 0.85'`, `'Dummy 0.50'`) right next to curve endpoints so eyes never hunt tiny corner legends.",
    "explanation": "Put big direct data labels (`'Logistic 0.85'`, `'Dummy 0.50'`) right next to curve endpoints so eyes never hunt tiny corner legends.",
    "hint": "Direct labeling over tiny legends.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"direct_curve_labels\""
  },
  {
    "id": 14,
    "question": "Why practice pacing aloud strictly against a 5-minute stopwatch twice beforehand?",
    "shortAnswer": "Ensures transitions feel effortless and keeps time for live Q&A without speeding frantically through Slide 6!",
    "explanation": "Ensures transitions feel effortless and keeps time for live Q&A without speeding frantically through Slide 6!",
    "hint": "Dry-run timed aloud.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"timed_rehearsal\""
  },
  {
    "id": 15,
    "question": "Should team presentations divide slides cleanly per topic or flow one story cleanly?",
    "shortAnswer": "Follow logical narrative flow smoothly while letting each teammate own deep Q&A domains cleanly.",
    "explanation": "Follow logical narrative flow smoothly while letting each teammate own deep Q&A domains cleanly.",
    "hint": "Smooth narrative handoffs.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"unified_story_flow\""
  },
  {
    "id": 16,
    "question": "How do you explain **Confusion Matrix errors** verbally cleanly?",
    "shortAnswer": "`'At optimal tau*=0.12, we caught 84% of defaults while flagging only 9 borderline manual checks per 100 loans!'`",
    "explanation": "`'At optimal tau*=0.12, we caught 84% of defaults while flagging only 9 borderline manual checks per 100 loans!'`",
    "hint": "Natural rate translation.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"plain_english_cm\""
  },
  {
    "id": 17,
    "question": "Why avoid hiding low/mediocre metrics behind deceptive color themes or cropped bar axes?",
    "shortAnswer": "Sharp examiners catch truncated Y-axes immediately and question total report integrity.",
    "explanation": "Sharp examiners catch truncated Y-axes immediately and question total report integrity.",
    "hint": "Integrity first on every axis.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"honest_axes_always\""
  },
  {
    "id": 18,
    "question": "What belongs on the closing Slide #7 (`Recommendations & Future`)",
    "shortAnswer": "Immediate Deployment Decision (`Shadow -> 5% Canary -> PSI Monitor`) + Exact #1 Data Upgrade identified by Error Taxonomy.",
    "explanation": "Immediate Deployment Decision (`Shadow -> 5% Canary -> PSI Monitor`) + Exact #1 Data Upgrade identified by Error Taxonomy.",
    "hint": "Actionable concrete close.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"concrete_next_steps\""
  },
  {
    "id": 19,
    "question": "When answering an unexpected question you didn't pre-test (`'What if inflation triples?'`), what crisp structure works?",
    "shortAnswer": "1) Acknowledge exact scenario (`Covariate/Concept shift`); 2) Explain how **PSI Monitor + Fallback Kill-Switch + Temporal Retrain** detects & resolves cleanly!",
    "explanation": "1) Acknowledge exact scenario (`Covariate/Concept shift`); 2) Explain how **PSI Monitor + Fallback Kill-Switch + Temporal Retrain** detects & resolves cleanly!",
    "hint": "Structured operational reasoning.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"answer_drift_framework\""
  },
  {
    "id": 20,
    "question": "Why keep slide visual styling unified (`1 dark/light template, 2 accent hues max`)?",
    "shortAnswer": "Polished typography signals disciplined engineering craftsmanship subconsciously before you even speak.",
    "explanation": "Polished typography signals disciplined engineering craftsmanship subconsciously before you even speak.",
    "hint": "Consistent clean design.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"unified_palette\""
  },
  {
    "id": 21,
    "question": "How do you summarize **Fairness (`DI`)** concisely in 15 seconds on Slide 6?",
    "shortAnswer": "`'Evaluated Four-Fifths DI at deployment cutoff tau*: Unprivileged approval sits at 0.89 of Privileged (passing >=0.80 cleanly), audited monthly!'`",
    "explanation": "`'Evaluated Four-Fifths DI at deployment cutoff tau*: Unprivileged approval sits at 0.89 of Privileged (passing >=0.80 cleanly), audited monthly!'`",
    "hint": "Concise metric + threshold.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"concise_di_pitch\""
  },
  {
    "id": 22,
    "question": "Why never apologize (`'Sorry this is just a small student project...'`) during opening remarks?",
    "shortAnswer": "Own your engineering discipline confidently (`small clean scope solved rigorously beats sprawling fragile hype!`).",
    "explanation": "Own your engineering discipline confidently (`small clean scope solved rigorously beats sprawling fragile hype!`).",
    "hint": "Quiet confident rigor.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"own_clean_rigor\""
  },
  {
    "id": 23,
    "question": "What quick slide check prevents broken projector text overflows?",
    "shortAnswer": "Test deck PDF exported cleanly across full-screen display verifying fonts & equations never wrap into overlaps.",
    "explanation": "Test deck PDF exported cleanly across full-screen display verifying fonts & equations never wrap into overlaps.",
    "hint": "Export PDF & test fullscreen.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"pdf_fullscreen_test\""
  },
  {
    "id": 24,
    "question": "Why keep 3 hidden Appendix slides (`Full Hyperparameter Grid, Complete Feature List, Data Dictionary`) behind Thanks/Conclusion?",
    "shortAnswer": "Ready instantaneously if technical examiners drill deep without cluttering your crisp 7-slide core deck!",
    "explanation": "Ready instantaneously if technical examiners drill deep without cluttering your crisp 7-slide core deck!",
    "hint": "Clean core + deep appendix.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"appendix_depth\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 15 Presentation mastery:",
    "shortAnswer": "30s Cost Hook -> Leak-Free Split Proof -> Paired Table + Impact Chart -> Errors, Fairness & Scope Limits in 7 Crisp Slides.",
    "explanation": "30s Cost Hook -> Leak-Free Split Proof -> Paired Table + Impact Chart -> Errors, Fairness & Scope Limits in 7 Crisp Slides.",
    "hint": "Clear, calm, persuasive.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Project presentation\n# Key Takeaway Check\nrule_check = \"hook_proof_impact_honesty\""
  }
];

export default questions;
