export const questions = [
  {
    "id": "dtp-t5-q1",
    "question": "What three numbers should accompany EVERY interpreted business rule?",
    "shortAnswer": "**Support** (`n_L / N`), **Confidence** (`hits / n_L` with raw counts), and **Lift** (`Confidence / Global_Base_Rate`).",
    "explanation": "Prevents tiny-leaf overconfidence traps.",
    "hint": "Volume + Accuracy + Multiplier.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q2",
    "question": "Define **Rule Lift** and verify what `Lift = 1.00x` signifies.",
    "shortAnswer": "`Rule Confidence / Global Base Rate`—`1.0x` means the rule predicts NO better than blind random average!",
    "explanation": "Strong rules target high lift (`>1.5x+`).",
    "hint": "Multiplier vs overall baseline.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q3",
    "question": "Simplify `MockScore > 49.5 AND MockScore > 62.0 AND Attendance <= 95.0`.",
    "shortAnswer": "`MockScore > 62.0 AND Attendance <= 95.0`.",
    "explanation": "Tighter lower bound dominates looser bound cleanly.",
    "hint": "Take strictest bound.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q4",
    "question": "Translate scikit-learn One-Hot branch `Job_Salaried <= 0.5` into clear HR English.",
    "shortAnswer": "`Employment is NOT Salaried` (`whereas > 0.5 translates to Employment IS Salaried`).",
    "explanation": "Makes binary dummy rules natural.",
    "hint": "`<= 0.5` means False/Absent.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q5",
    "question": "How should you justify a single declined applicant in compliance notices?",
    "shortAnswer": "Print strictly the active Root-to-Leaf conditions violated by that specific applicant (`Local Explanation`), NOT the whole multi-page policy book!",
    "explanation": "Targeted clarity for individuals.",
    "hint": "Active branch path only.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q6",
    "question": "Why is Rule `100% [2/2]` vastly riskier operationally than Rule `91% [91/100]`?",
    "shortAnswer": "`n = 2` support offers zero statistical robustness (`binomial margin huge!`), whereas `n = 100` provides dependable empirical power.",
    "explanation": "Support governs reliability.",
    "hint": "Tiny denominator fallacy.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q7",
    "question": "How does inspecting interpreted rules uncover ETL / data corruption bugs cleanly?",
    "shortAnswer": "Domain experts spot counter-intuitive rules immediately (`e.g. Higher Credit Score predicting Higher Default` signals flipped target or swapped columns!).",
    "explanation": "White-box sanity audit.",
    "hint": "Domain physics check.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q8",
    "question": "Compute Default Lift if global Default rate is `4%` and Leaf 5 (`n=100`) catches `32` Defaults.",
    "shortAnswer": "Leaf Confidence = `32%` (`32/100`) -> **`Lift = 32% / 4% = 8.0x`**!",
    "explanation": "8x concentration of default risk.",
    "hint": "`32 / 4`.",
    "level": "Basic",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q9",
    "question": "Can ONE rule hold `Support = 100%` AND `Lift = 3.0x` simultaneously?",
    "shortAnswer": "Impossible (`if Support covers 100% of data, Confidence MUST equal Baseline Rate -> Lift = 1.0x!`).",
    "explanation": "High Lift strictly concentrates subsets (`smaller Support < 100%`).",
    "hint": "Total population has Lift 1.0.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q10",
    "question": "Simplify bounded bracket `Income > 25,000 AND Income <= 60,000` cleanly.",
    "shortAnswer": "`₹25,000 < Income <= ₹60,000` (`Income ∈ (₹25k, ₹60k]`).",
    "explanation": "Natural bracket notation.",
    "hint": "Lower & Upper closed range.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q11",
    "question": "Compare **Global** vs **Local** Rule Interpretation.",
    "shortAnswer": "Global analyzes all rules (`strategic overview`); Local traces 1 customer's single path (`individual explanation`).",
    "explanation": "Serves different audiences cleanly.",
    "hint": "Whole model vs 1 customer.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q12",
    "question": "If two leaves predict `PASS` (`Rule A: Support 45%, Lift 1.8x` and `Rule B: Support 5%, Lift 1.9x`), which deserves primary product focus?",
    "shortAnswer": "**Rule A** covers `9x` more traffic (`45%`) while maintaining strong lift (`1.8x`), delivering far larger business impact!",
    "explanation": "Jointly weigh Lift AND Support.",
    "hint": "Impact = Support * Lift gain.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q13",
    "question": "In `Topic 5` Python lab, check Rule 2 (`FAIL`, base rate `35%`, hits `9/10 = 90%`): verify exact Lift.",
    "shortAnswer": "`0.90 / 0.35 = 2.57x` (Wait—in our lab base `FAIL` across `[2+9+10 = 21]` out of `60` = `35%`, so `90% / 35% = 2.57x`!).",
    "explanation": "Strong concentration cleanly above base FAIL rate.",
    "hint": "`0.90 / 0.35`.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q14",
    "question": "Why beware reporting `Rule Accuracy = 95%` if global negative class already stands at `95%` (`zero Lift`!)?",
    "shortAnswer": "Lift is literally **`1.00x`**—predicting `'Safe'` at 95% when everyone is 95% Safe adds zero predictive skill!",
    "explanation": "Lift catches majority-baseline illusions automatically.",
    "hint": "95% / 95% = 1.00x.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q15",
    "question": "How do practitioners turn deep unreadable 40-leaf trees into digestible rules for executives?",
    "shortAnswer": "Prune to `max_leaf_nodes = 6..10` (`or summarize top 5 highest-support leaves first`).",
    "explanation": "Human attention budgets cap around ~7 rules cleanly.",
    "hint": "Limit visual rule count.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q16",
    "question": "What happens if an extracted tree rule contradicts domain regulation (`e.g. rejects based on ZipCode`)?",
    "shortAnswer": "Strip disallowed proxy columns from training `X` and refit—interpretability allows catching illegal biases pre-launch!",
    "explanation": "Responsible AI auditing.",
    "hint": "Remove proxy, refit.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q17",
    "question": "Does swapping tree orientation (`x <= 75 -> Left` vs `x > 75 -> Left`) change Rule Support, Confidence, or Lift?",
    "shortAnswer": "Zero change—metrics depend strictly on which samples land inside that leaf.",
    "explanation": "Orientation invariant.",
    "hint": "Leaf membership unchanged.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q18",
    "question": "Can rule extraction run cleanly on `DecisionTreeRegressor` (`e.g. HousePrice ₹`)?",
    "shortAnswer": "Yes—consequent becomes `THEN Est_Price = ₹54.2 Lakhs (Support = 18%, StdDev = ₹3.1L)`!",
    "explanation": "Include leaf spread/std beside mean INR!",
    "hint": "Report leaf mean + SD.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q19",
    "question": "Why add Leaf Standard Deviation (`± ₹3.1L`) alongside predicted Regression Mean inside rule sheets?",
    "shortAnswer": "Reveals tight reliable brackets vs wide noisy variance leaves cleanly.",
    "explanation": "Error transparency in regression leaves.",
    "hint": "Mean alone hides spread.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q20",
    "question": "When generating automated customer explanations (`e.g. 'Your MockScore was 44 < 50'`), should you display raw midpoint `49.5` or clean policy cutoff?",
    "shortAnswer": "Keep exact `49.5` (`honest model fidelity`) OR calibrate business cutoffs slightly cleanly if intentional rounding doesn't flip test metrics.",
    "explanation": "Maintain exact model faithfulness in audits.",
    "hint": "Avoid distorting actual cutoff.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q21",
    "question": "Verify rule coverage law: summing ALL `Support` values across all leaves of a Decision Tree MUST equal?",
    "shortAnswer": "`100.0%` (`1.000`, every training row lands inside strictly 1 leaf rule!).",
    "explanation": "Exhaustive disjoint rule cover.",
    "hint": "Sums strictly to 100%.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q22",
    "question": "What if ONE rule in a table handles `2` features, and another deeper leaf adds `5` features?",
    "shortAnswer": "Completely normal asymmetric depth—keep deeper paths audited carefully via `Support` counts!",
    "explanation": "Deep paths risk tiny support.",
    "hint": "Verify deeper leaf counts.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q23",
    "question": "Why keep `export_text` feature names crystal clear (`MonthlyIncome_INR` vs `col_4`)?",
    "shortAnswer": "Saves downstream business analysts decoding data dictionaries while reading exported rules.",
    "explanation": "Self-documenting features.",
    "hint": "Readable naming.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q24",
    "question": "Can a human write cleaner rules by editing a Decision Tree threshold manually?",
    "shortAnswer": "Occasionally slight policy rounding (`695 -> 700` CIBIL) gets validated carefully on `X_test` to keep business policies crisp!",
    "explanation": "Validate manual rounding post-edit.",
    "hint": "Re-test after manual tweaks.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  },
  {
    "id": "dtp-t5-q25",
    "question": "One-line golden habit of Interpreting Decision Rules?",
    "shortAnswer": "Tighten nested thresholds, translate One-Hot flags, and verify Support + Confidence + Lift on every rule before trusting!",
    "explanation": "Responsible rule governance.",
    "hint": "Tighten + Translate + Audit Lift.",
    "level": "Advanced",
    "codeExample": "# Interpreting Decision Rules"
  }
];
