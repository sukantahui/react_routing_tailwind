/**
 * Topic 13: Ethical considerations in Machine Learning
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why does 'dropping Gender/Race from X' fail to ensure algorithmic fairness?",
    "shortAnswer": "Proxy features (`PIN code, college name, shopping patterns`) correlate closely with protected groups and preserve disparity.",
    "explanation": "Proxy features (`PIN code, college name, shopping patterns`) correlate closely with protected groups and preserve disparity.",
    "hint": "Measure outcome metrics per group directly.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"proxy_leakage\""
  },
  {
    "id": 2,
    "question": "State the Four-Fifths Disparate Impact Rule mathematically.",
    "shortAnswer": "`Selection_Rate(Unprivileged) / Selection_Rate(Privileged) >= 0.80`.",
    "explanation": "`Selection_Rate(Unprivileged) / Selection_Rate(Privileged) >= 0.80`.",
    "hint": "Screening floor for potential adverse impact.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"P_B / P_A >= 0.80\""
  },
  {
    "id": 3,
    "question": "Define Equal Opportunity fairness.",
    "shortAnswer": "True Positive Rate (`Recall`) among genuinely qualified applicants stays equal across groups.",
    "explanation": "True Positive Rate (`Recall`) among genuinely qualified applicants stays equal across groups.",
    "hint": "Prioritized in hiring & admissions.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"TPR_A == TPR_B\""
  },
  {
    "id": 4,
    "question": "What is the Algorithmic Fairness Impossibility Theorem?",
    "shortAnswer": "When underlying base rates differ across groups, Demographic Parity, Calibration, and Equalized Error Rates cannot all be satisfied simultaneously.",
    "explanation": "When underlying base rates differ across groups, Demographic Parity, Calibration, and Equalized Error Rates cannot all be satisfied simultaneously.",
    "hint": "Must consciously choose primary fairness criterion.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"chouldechova_kleinberg\""
  },
  {
    "id": 5,
    "question": "What makes data Privacy fail even after deleting Customer_Name?",
    "shortAnswer": "Joining BirthDate + Gender + ZIP (`quasi-identifiers`) uniquely fingerprints >80% of residents (`Sweeney's attack`).",
    "explanation": "Joining BirthDate + Gender + ZIP (`quasi-identifiers`) uniquely fingerprints >80% of residents (`Sweeney's attack`).",
    "hint": "Apply k-anonymity & aggregation.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"k_anonymity\""
  },
  {
    "id": 6,
    "question": "What does Differential Privacy guarantee formally?",
    "shortAnswer": "Adding calibrated mathematical noise limits how much any single person's presence changes query outputs (`privacy budget epsilon`).",
    "explanation": "Adding calibrated mathematical noise limits how much any single person's presence changes query outputs (`privacy budget epsilon`).",
    "hint": "Prevents membership inference leaks.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"epsilon_dp\""
  },
  {
    "id": 7,
    "question": "Why is Contestability (`Human Appeal`) essential in automated rejections?",
    "shortAnswer": "Data pipelines contain stale errors (`wrongly merged credit files`); citizens need clear explanations and fast dispute resolution.",
    "explanation": "Data pipelines contain stale errors (`wrongly merged credit files`); citizens need clear explanations and fast dispute resolution.",
    "hint": "Preserve human review appeal loop.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"appeal_workflow\""
  },
  {
    "id": 8,
    "question": "What belongs inside an ethical Model Card?",
    "shortAnswer": "Intended purpose, forbidden out-of-scope uses, training demographics, subgroup accuracy/fairness breakdowns, and limitations.",
    "explanation": "Intended purpose, forbidden out-of-scope uses, training demographics, subgroup accuracy/fairness breakdowns, and limitations.",
    "hint": "Prevents misuse across inappropriate contexts.",
    "level": "Basic",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"model_card\""
  },
  {
    "id": 9,
    "question": "Explain Feedback-Loop Amplification in predictive policing or credit.",
    "shortAnswer": "Over-policing Neighborhood A logs more arrests -> model sends even more patrols -> logs even more arrests (`self-reinforcing cycle`).",
    "explanation": "Over-policing Neighborhood A logs more arrests -> model sends even more patrols -> logs even more arrests (`self-reinforcing cycle`).",
    "hint": "Introduce exploration / debias weights.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"break_feedback_loop\""
  },
  {
    "id": 10,
    "question": "Why enforce Data Minimization (`collect only strictly needed inputs`)?",
    "shortAnswer": "Reduces breach blast radius and stops intrusive surveillance profiling.",
    "explanation": "Reduces breach blast radius and stops intrusive surveillance profiling.",
    "hint": "Only store features proving CV utility.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"minimize_pii\""
  },
  {
    "id": 11,
    "question": "When should AI automation be strictly advisory (`Human-in-the-Loop`) vs fully autonomous?",
    "shortAnswer": "High-impact clinical, judicial, loan denial, or school suspension verdicts require meaningful human oversight.",
    "explanation": "High-impact clinical, judicial, loan denial, or school suspension verdicts require meaningful human oversight.",
    "hint": "Reserve full autonomy strictly for low-harm steps.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"human_in_loop\""
  },
  {
    "id": 12,
    "question": "Why differentiate Equal Opportunity (`TPR parity`) from Equalized Odds (`TPR AND FPR parity`)?",
    "shortAnswer": "Equalized Odds demands BOTH qualified capture (`TPR`) AND false accusation (`FPR`) match evenly across groups.",
    "explanation": "Equalized Odds demands BOTH qualified capture (`TPR`) AND false accusation (`FPR`) match evenly across groups.",
    "hint": "Stronger error parity constraint.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"TPR_eq & FPR_eq\""
  },
  {
    "id": 13,
    "question": "How can Generative/Dark-Pattern ML harm consumer welfare?",
    "shortAnswer": "Exploiting addiction vulnerability, personalized urgency lies, or predatory pricing against urgent shoppers.",
    "explanation": "Exploiting addiction vulnerability, personalized urgency lies, or predatory pricing against urgent shoppers.",
    "hint": "Prohibit manipulative dark patterns.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"no_predatory_opt\""
  },
  {
    "id": 14,
    "question": "Why check Consent & Purpose Limitation (`DPDP / GDPR`) before repurposing logs?",
    "shortAnswer": "Telemetry gathered for fraud prevention shouldn't silently train unauthorized insurance premium hikes without user consent.",
    "explanation": "Telemetry gathered for fraud prevention shouldn't silently train unauthorized insurance premium hikes without user consent.",
    "hint": "Bind data strictly to consented purpose.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"purpose_limitation\""
  },
  {
    "id": 15,
    "question": "What is Membership Inference Attack against ML models?",
    "shortAnswer": "Adversary probes API confidence scores to detect whether a specific patient record participated in confidential training.",
    "explanation": "Adversary probes API confidence scores to detect whether a specific patient record participated in confidential training.",
    "hint": "Limit raw confidence precision & regularize.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"anti_memorization\""
  },
  {
    "id": 16,
    "question": "Why verify whether training labels reflect biased human history vs objective truth?",
    "shortAnswer": "If historical managers promoted primarily one demographic, supervised fitting mimics human bias as `'accuracy'`!",
    "explanation": "If historical managers promoted primarily one demographic, supervised fitting mimics human bias as `'accuracy'`!",
    "hint": "Audit ground-truth label provenance.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"label_provenance\""
  },
  {
    "id": 17,
    "question": "What ethical danger lies in Facial Emotion or Criminality Inference apps?",
    "shortAnswer": "Lack scientific validity (`pseudoscientific phrenology`) while automating discriminatory gatekeeping cleanly.",
    "explanation": "Lack scientific validity (`pseudoscientific phrenology`) while automating discriminatory gatekeeping cleanly.",
    "hint": "Refuse scientifically invalid high-risk claims.",
    "level": "Intermediate",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"reject_unscientific_ai\""
  },
  {
    "id": 18,
    "question": "How does Environmental / Compute Ethics apply to Model Selection?",
    "shortAnswer": "Training giant GPU clusters blindly for `+0.1%` over clean Logistic/GBDT wastes energy needlessly (`Green AI`).",
    "explanation": "Training giant GPU clusters blindly for `+0.1%` over clean Logistic/GBDT wastes energy needlessly (`Green AI`).",
    "hint": "Use 1-SE parsimony & early stopping.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"compute_parsimony\""
  },
  {
    "id": 19,
    "question": "Why measure subgroup metrics on Intersectional cohorts (`e.g. Elderly Rural Women`), not just broad Gender alone?",
    "shortAnswer": "Averaging broad slices can conceal severe errors landing precisely on overlapping minority subgroups!",
    "explanation": "Averaging broad slices can conceal severe errors landing precisely on overlapping minority subgroups!",
    "hint": "Slice intersectional cohorts (`A x B`).",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"intersectional_eval\""
  },
  {
    "id": 20,
    "question": "What should engineers do when an external vendor refuses to reveal training coverage or bias audits?",
    "shortAnswer": "Treat unverified black-box third-party scores as compliance risk—demand benchmark audits on your population before buying.",
    "explanation": "Treat unverified black-box third-party scores as compliance risk—demand benchmark audits on your population before buying.",
    "hint": "Audit vendor tools identically to internal models.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"vendor_audit\""
  },
  {
    "id": 21,
    "question": "Why track post-deployment Disparate Impact continuously?",
    "shortAnswer": "Population shifts can quietly push initially compliant DI=0.88 down to 0.72 six months later.",
    "explanation": "Population shifts can quietly push initially compliant DI=0.88 down to 0.72 six months later.",
    "hint": "Monitor fairness KPIs monthly beside PSI.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"continuous_fairness\""
  },
  {
    "id": 22,
    "question": "What distinguishes Explainability (`technically showing weights`) from Justification (`morally acceptable reason`)?",
    "shortAnswer": "Showing `'Rejected because Distance_to_City > 15km'` is explainable yet potentially unjust if used to bypass fair service!",
    "explanation": "Showing `'Rejected because Distance_to_City > 15km'` is explainable yet potentially unjust if used to bypass fair service!",
    "hint": "Verify ethical legitimacy of drivers.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"explain_and_justify\""
  },
  {
    "id": 23,
    "question": "How can participatory design improve educational or community ML?",
    "shortAnswer": "Inviting teachers, patients, or borrowers early exposes unintended burdens long before coding completes.",
    "explanation": "Inviting teachers, patients, or borrowers early exposes unintended burdens long before coding completes.",
    "hint": "Co-design with affected stakeholders.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"stakeholder_review\""
  },
  {
    "id": 24,
    "question": "What happens if human reviewers blindly rubber-stamp AI flags (`Automation Bias`)?",
    "shortAnswer": "Humans defer lazily to algorithms even when contradicting obvious bedside/document evidence (`pseudo-oversight`).",
    "explanation": "Humans defer lazily to algorithms even when contradicting obvious bedside/document evidence (`pseudo-oversight`).",
    "hint": "Display uncertainty & calibrate review cadence.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"prevent_automation_bias\""
  },
  {
    "id": 25,
    "question": "Summarize Ethical ML Stewardship:",
    "shortAnswer": "Audit proxies & subgroups directly (`DI, ΔTPR`) + Minimize PII + Publish Model Cards + Protect Human Appeal.",
    "explanation": "Audit proxies & subgroups directly (`DI, ΔTPR`) + Minimize PII + Publish Model Cards + Protect Human Appeal.",
    "hint": "Fairness requires active measurement.",
    "level": "Advanced",
    "codeExample": "# Topic 13: Ethical considerations in Machine Learning\n# Key Takeaway Check\nrule_check = \"measure + explain + appeal\""
  }
];

export default questions;
