const topic9Questions = [
  {
    "id": "bs9_faq_1_not95",
    "question": "In Worked Example 1, why didn't P(Crack | +) equal 95% sensitivity?",
    "answer": "95% conditions on known cracked blades; Bayes' Rule blends in the 2% rare prior and 8% healthy false alarms.",
    "hint": "Base-rate blend."
  },
  {
    "id": "bs9_faq_2_frac",
    "question": "Write down the exact Bayes fraction yielding 19.51%.",
    "answer": "0.95*0.02 / (0.95*0.02 + 0.08*0.98) = 0.0190 / 0.0974 = 190 / 974 = 19.51%.",
    "hint": "Worked arithmetic."
  },
  {
    "id": "bs9_faq_3_why_shut",
    "question": "Why did Shutdown still win despite P(Safe | +) = 80.49%?",
    "answer": "Multiplying 80.49% by mild $2k check loss ($1.61k) beats 19.51% times $100k failure ($19.51k).",
    "hint": "Expected cost minimization."
  },
  {
    "id": "bs9_faq_4_pstar",
    "question": "What is the exact posterior threshold cutoff p* in Example 1?",
    "answer": "p* = L_FP / (L_FP + L_FN) = 2 / (2 + 100) = 1.961%.",
    "hint": "Threshold cutoff."
  },
  {
    "id": "bs9_faq_5_cost_indep",
    "question": "If inspection cost doubles from $2k to $4k, does P(Crack | +) change?",
    "answer": "No—posterior belief (19.51%) relies strictly on sensor likelihoods and prevalence, independent of financial costs.",
    "hint": "Belief vs cost decoupling."
  },
  {
    "id": "bs9_faq_6_still_shut",
    "question": "With doubled check cost ($4k vs $100k), does Shutdown still beat Keep Running?",
    "answer": "Yes—new cutoff is 4 / 104 = 3.85%, and 19.51% remains well above 3.85% (R_Shut = $3.22k < $19.51k).",
    "hint": "Still optimal."
  },
  {
    "id": "bs9_faq_7_quiet",
    "question": "How low can P(Crack | -) fall when NO alarm sounds?",
    "answer": "0.0010 / 0.9026 = 0.111%, safely below the 1.96% cutoff so the turbine keeps running cleanly.",
    "hint": "Quiet clearance."
  },
  {
    "id": "bs9_faq_8_no_sens",
    "question": "Wait: why would an engineer with NO sensor shut down blindly in this scenario?",
    "answer": "Because prior 2.00% slightly exceeds cutoff 1.961% ($2.00k run risk vs $1.96k check).",
    "hint": "Prior exceeds threshold."
  },
  {
    "id": "bs9_faq_9_roi",
    "question": "How much total risk reduction did installing the acoustic detector unlock?",
    "answer": "Cut mean cost per blade from ~$1.96k (prior blind) and $2.00k (naive run) all the way down to ~$0.257k (~87% savings!).",
    "hint": "Sensor ROI."
  },
  {
    "id": "bs9_faq_10_nat_freq",
    "question": "What is the natural-frequency breakdown of 10,000 turbine checks?",
    "answer": "200 cracked (190 alarming, 10 silent) + 9,800 safe (784 alarming, 9,016 silent).",
    "hint": "Integer ledger."
  },
  {
    "id": "bs9_faq_11_two_scan",
    "question": "How does adding a second independent + scan push confidence from 19.51% up to 73.17%?",
    "answer": "Sequential Bayes feeds 19.51% as Prior_2 against P(+|Crack)=0.90 and P(+|Safe)=0.08.",
    "hint": "Confirmatory cascade."
  },
  {
    "id": "bs9_faq_12_denom_err",
    "question": "What mistake causes someone to compute 0.0190 / 0.08 instead of / 0.0974?",
    "answer": "Omitting the true-positive branch (0.0190) and forgetting P(Safe)=0.98 weight in the denominator P(+).",
    "hint": "Denominator blunder."
  },
  {
    "id": "bs9_faq_13_weight_fp",
    "question": "Why shouldn't false-alarm checks L(Shut, Safe) count twice in R(Shutdown)?",
    "answer": "L(Shut, Crack) = 0; only the P(Safe | +) = 0.8049 fraction suffers the $2k unnecessary inspection fee.",
    "hint": "Conditional weighting."
  },
  {
    "id": "bs9_faq_14_rev_flip",
    "question": "When would Keep Running beat Shutdown EVEN AFTER an alarm?",
    "answer": "Only if inspection teardown cost exceeded ~$24.2k (making p* > 19.51%) OR crack prior fell near 0.15%.",
    "hint": "Reverse flip condition."
  },
  {
    "id": "bs9_faq_15_sum1",
    "question": "Notice how P(Crack | +) + P(Safe | +) sums to what value?",
    "answer": "Exactly 0.19507 + 0.80493 = 1.0000 (exhaustive mutually exclusive states).",
    "hint": "Posterior sum = 1."
  },
  {
    "id": "bs9_faq_16_cont_gen",
    "question": "What if the detector outputs continuous scores instead of discrete +/- rings?",
    "answer": "Plug continuous density ratio p(x | Crack) / p(x | Safe) identically into Bayes' rule and compare against 1.96% cutoff.",
    "hint": "Continuous generalization."
  },
  {
    "id": "bs9_faq_17_smote_trap",
    "question": "Why is it dangerous to train an unbalanced classifier blindly with 50/50 SMOTE and forget to re-adjust priors?",
    "answer": "Oversampling tricks the model into thinking P(Crack) = 0.50 instead of 0.02, firing thousands of false shutdowns!",
    "hint": "SMOTE prior distortion."
  },
  {
    "id": "bs9_faq_18_winter_surge",
    "question": "What changes if blade crack prevalence temporarily surges to 10% during severe winters?",
    "answer": "Updating Prior to 0.10 immediately elevates P(Crack | +) from 19.51% up to 56.89% with zero sensor retraining.",
    "hint": "Modular prior shift."
  },
  {
    "id": "bs9_faq_19_fp_dilute",
    "question": "Does a higher false-positive rate increase or decrease P(Crack | Alarm)?",
    "answer": "Decreases it strongly by flooding the denominator P(Alarm) with healthy false alarms.",
    "hint": "FP dilution."
  },
  {
    "id": "bs9_faq_20_fp0",
    "question": "Does zero false positive rate (FP = 0) guarantee P(Crack | Alarm) = 100% regardless of tiny prior?",
    "answer": "Yes—assuming Prior > 0 and Sens > 0, zero FP forces healthy numerator to 0, making Posterior = 1.0!",
    "hint": "Perfect specificity."
  },
  {
    "id": "bs9_faq_21_zero_p",
    "question": "What happens if a model reports P(Crack | +) = 0.000 despite real evidence?",
    "answer": "Cromwell's rule violation: check whether someone initialized Prior P(Crack) = 0.",
    "hint": "Zero prior lock."
  },
  {
    "id": "bs9_faq_22_odds_fast",
    "question": "How do Bayes Odds make Example 1 mental math faster?",
    "answer": "Prior Odds = 2:98 (~1:49). Likelihood Ratio = 0.95/0.08 = 11.875. Posterior Odds = 11.875 / 49 = 0.2423 -> 0.2423/1.2423 = 19.51%!",
    "hint": "Odds speed trick."
  },
  {
    "id": "bs9_faq_23_odds_th",
    "question": "Compare Cost Odds threshold vs Posterior Odds cleanly.",
    "answer": "Shutdown iff Posterior Odds > L_FP / L_FN = 2 / 100 = 0.02. Here 0.2423 >> 0.02!",
    "hint": "Odds threshold."
  },
  {
    "id": "bs9_faq_24_agility",
    "question": "Why is separating Probability estimation from Loss tables huge in engineering?",
    "answer": "Maintenance managers adjust teardown budgets monthly without begging data scientists to retrain neural networks!",
    "hint": "Operational agility."
  },
  {
    "id": "bs9_faq_25_ex2_prev",
    "question": "Next up is Worked Example 2—what shifts from scalar risk to 2D coordinates?",
    "answer": "Translating discriminant equations directly into slopes, normal vectors, signed margins, and curved ellipses!",
    "hint": "Worked Example 2 preview."
  }
];

export default topic9Questions;
