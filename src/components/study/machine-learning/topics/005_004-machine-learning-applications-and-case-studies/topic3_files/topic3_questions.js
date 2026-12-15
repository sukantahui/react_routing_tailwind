/**
 * Topic 3: ML applications in healthcare
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is Treatment Leakage dangerous in hospital AI?",
    "shortAnswer": "Using doctor orders (`cultures ordered`) predicts suspicion after diagnosis rather than early hidden onset.",
    "explanation": "Using doctor orders (`cultures ordered`) predicts suspicion after diagnosis rather than early hidden onset.",
    "hint": "Strip post-decision orders.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"vitals_pre_order_only\""
  },
  {
    "id": 2,
    "question": "What causes Alert Fatigue in ICU dashboards?",
    "shortAnswer": "High False Positive alert volume makes clinical staff distrust and mute alerts.",
    "explanation": "High False Positive alert volume makes clinical staff distrust and mute alerts.",
    "hint": "Require adequate Precision@Sensitivity.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"ppv >= min_alarm_floor\""
  },
  {
    "id": 3,
    "question": "Why split clinical rows by Patient_ID rather than visit timestamp alone?",
    "shortAnswer": "Same patient's baseline vitals across visits leak identity into training.",
    "explanation": "Same patient's baseline vitals across visits leak identity into training.",
    "hint": "Use GroupKFold(Patient_ID).",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"unique_patients_split\""
  },
  {
    "id": 4,
    "question": "What does Clinical Net Benefit measure?",
    "shortAnswer": "True Positive clinical utility minus weighted False Positive intervention cost at threshold pt.",
    "explanation": "True Positive clinical utility minus weighted False Positive intervention cost at threshold pt.",
    "hint": "Beats abstract ROC curves for doctors.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"TP/N - (FP/N)*(pt/(1-pt))\""
  },
  {
    "id": 5,
    "question": "Why must radiology models pass External Hospital Validation?",
    "shortAnswer": "Models memorize hospital-specific portable scanner artifacts or font watermarks instead of anatomy.",
    "explanation": "Models memorize hospital-specific portable scanner artifacts or font watermarks instead of anatomy.",
    "hint": "Certify across unseen institutions.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"hosp_B_auc\""
  },
  {
    "id": 6,
    "question": "Why use F2 over F1 in screening triage?",
    "shortAnswer": "Missed critical condition (FN) usually carries far heavier harm than follow-up lab confirmation (FP).",
    "explanation": "Missed critical condition (FN) usually carries far heavier harm than follow-up lab confirmation (FP).",
    "hint": "Squares beta=2 sensitivity emphasis.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"5*P*R/(4*P+R)\""
  },
  {
    "id": 7,
    "question": "Why keep clinicians strictly in the loop (`Human-in-the-Loop`)?",
    "shortAnswer": "Algorithms miss rare atypical bedside context (`allergies, verbal symptoms, preferences`).",
    "explanation": "Algorithms miss rare atypical bedside context (`allergies, verbal symptoms, preferences`).",
    "hint": "ML advises; doctors decide.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"advisory_triage\""
  },
  {
    "id": 8,
    "question": "What happens when pulse-oximeter or demographic training data skews?",
    "shortAnswer": "Model under-estimates disease severity on under-represented patient subgroups.",
    "explanation": "Model under-estimates disease severity on under-represented patient subgroups.",
    "hint": "Audit calibration & TPR per subgroup.",
    "level": "Basic",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"subgroup_tpr_parity\""
  },
  {
    "id": 9,
    "question": "What is 'Treat-All' baseline on Decision Curves?",
    "shortAnswer": "Clinical policy intervening on every patient unconditionally—any ML model must score strictly higher Net Benefit.",
    "explanation": "Clinical policy intervening on every patient unconditionally—any ML model must score strictly higher Net Benefit.",
    "hint": "Minimum utility comparison.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"NB_ml > NB_treat_all\""
  },
  {
    "id": 10,
    "question": "Why inspect missingness patterns carefully (`Informative Missingness`)?",
    "shortAnswer": "Doctors rarely measure arterial lactate unless patient ALREADY looks sick (`test ordered = signal!`).",
    "explanation": "Doctors rarely measure arterial lactate unless patient ALREADY looks sick (`test ordered = signal!`).",
    "hint": "Audit whether missing labs encode suspicion.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"audit_missing_indicator\""
  },
  {
    "id": 11,
    "question": "How do temporal disease trends challenge static models?",
    "shortAnswer": "New viral variants or clinical protocol updates shift symptom distributions (`concept drift`).",
    "explanation": "New viral variants or clinical protocol updates shift symptom distributions (`concept drift`).",
    "hint": "Monitor rolling ward calibration.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"brier_monthly\""
  },
  {
    "id": 12,
    "question": "Why does Accuracy mislead on rare 2% screening?",
    "shortAnswer": "Predicting healthy for everyone achieves 98% accuracy while missing 100% of illness.",
    "explanation": "Predicting healthy for everyone achieves 98% accuracy while missing 100% of illness.",
    "hint": "Report Sensitivity, Specificity, PR-AUC.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"pr_auc\""
  },
  {
    "id": 13,
    "question": "Why verify Probability Calibration before bedside use?",
    "shortAnswer": "'30% risk' must reflect ~30 out of 100 empirical cases so patients give informed consent.",
    "explanation": "'30% risk' must reflect ~30 out of 100 empirical cases so patients give informed consent.",
    "hint": "Use Platt / Isotonic on validation.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"calibration_curve\""
  },
  {
    "id": 14,
    "question": "What makes interpretable models critical in emergency wards?",
    "shortAnswer": "Clinicians must verify top abnormal drivers (`BUN, Lactate`) in seconds.",
    "explanation": "Clinicians must verify top abnormal drivers (`BUN, Lactate`) in seconds.",
    "hint": "Expose SHAP or linear log-odds contributions.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"top_vital_drivers\""
  },
  {
    "id": 15,
    "question": "What regulatory standards apply to clinical software (`SaMD`)?",
    "shortAnswer": "Locked change controls, prospective trials, adverse-event logging, & HIPAA/DPDP privacy.",
    "explanation": "Locked change controls, prospective trials, adverse-event logging, & HIPAA/DPDP privacy.",
    "hint": "Audit trail mandatory.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"clinical_validation\""
  },
  {
    "id": 16,
    "question": "Why keep physiological sanity checks on feature inputs?",
    "shortAnswer": "Sensor glitches (`HR = 999` or negative BP) crash linear/KNN predictors without range clamps.",
    "explanation": "Sensor glitches (`HR = 999` or negative BP) crash linear/KNN predictors without range clamps.",
    "hint": "Clip & validate sensor domains.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"clip(hr, 20, 260)\""
  },
  {
    "id": 17,
    "question": "What is Silent / Shadow Ward Evaluation?",
    "shortAnswer": "Running inference quietly in EHR background for 3 months to confirm prospective accuracy before alerts fire.",
    "explanation": "Running inference quietly in EHR background for 3 months to confirm prospective accuracy before alerts fire.",
    "hint": "Verifies workflow without disrupting nurses.",
    "level": "Intermediate",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"shadow_prospective_trial\""
  },
  {
    "id": 18,
    "question": "How do Survival / Time-to-Event models improve readmission prediction?",
    "shortAnswer": "Handle censored patients (`lost follow-up`) cleanly rather than forcing arbitrary binary day cutoffs.",
    "explanation": "Handle censored patients (`lost follow-up`) cleanly rather than forcing arbitrary binary day cutoffs.",
    "hint": "Consider time horizon carefully.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"hazard_over_time\""
  },
  {
    "id": 19,
    "question": "Why should hospital capacity enter threshold selection?",
    "shortAnswer": "If only 5 isolation beds exist, threshold prioritizes the top 5 highest Net-Benefit cases.",
    "explanation": "If only 5 isolation beds exist, threshold prioritizes the top 5 highest Net-Benefit cases.",
    "hint": "Combine score with bed constraints.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"top_k_beds\""
  },
  {
    "id": 20,
    "question": "Why avoid Race/Caste adjustments in biological calculators?",
    "shortAnswer": "Unscientific historical shortcuts embed disparities instead of measuring direct clinical physiology.",
    "explanation": "Unscientific historical shortcuts embed disparities instead of measuring direct clinical physiology.",
    "hint": "Audit & remove biased demographic offsets.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"clinical_biomarkers_only\""
  },
  {
    "id": 21,
    "question": "What fails if ICU data is forward-filled carelessly across admission gaps?",
    "shortAnswer": "Leaks discharge vitals or stale values across separate hospitalizations.",
    "explanation": "Leaks discharge vitals or stale values across separate hospitalizations.",
    "hint": "Reset forward-fill per Visit_ID.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"groupby('visit_id').ffill()\""
  },
  {
    "id": 22,
    "question": "Why test Specificity alongside Sensitivity?",
    "shortAnswer": "100% sensitivity is trivial if threshold = 0.0 (`triggers Treat All alarms`).",
    "explanation": "100% sensitivity is trivial if threshold = 0.0 (`triggers Treat All alarms`).",
    "hint": "Compare full precision-recall / ROC pairs.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"sens_at_spec_80\""
  },
  {
    "id": 23,
    "question": "How can federated or de-identified cohorts fix rural bias?",
    "shortAnswer": "Include multi-district hospital samples without centralizing raw patient identities.",
    "explanation": "Include multi-district hospital samples without centralizing raw patient identities.",
    "hint": "Broaden training diversity safely.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"multi_center_data\""
  },
  {
    "id": 24,
    "question": "Why publish intended clinical population limits cleanly?",
    "shortAnswer": "Pediatric ICU models must NEVER score adult geriatric wards silently.",
    "explanation": "Pediatric ICU models must NEVER score adult geriatric wards silently.",
    "hint": "Enforce age/cohort domain gates.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"check_eligibility(age)\""
  },
  {
    "id": 25,
    "question": "Summarize safe Medical ML design:",
    "shortAnswer": "Zero treatment leakage + Patient/Hospital holdouts + Calibrated Net Benefit + Clinician oversight.",
    "explanation": "Zero treatment leakage + Patient/Hospital holdouts + Calibrated Net Benefit + Clinician oversight.",
    "hint": "Patient safety first.",
    "level": "Advanced",
    "codeExample": "# Topic 3: ML applications in healthcare\n# Key Takeaway Check\nrule_check = \"patient_safety_loop\""
  }
];

export default questions;
