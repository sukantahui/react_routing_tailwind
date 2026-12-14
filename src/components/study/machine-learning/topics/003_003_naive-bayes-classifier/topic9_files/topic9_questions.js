/**
 * Topic 9: Worked Example 1: Simple categorical Naive Bayes
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t9-q1",
    "question": "In the 14-day Weather dataset, state the priors P(Play=Yes) and P(Play=No).",
    "shortAnswer": "P(Yes) = 9/14 ≈ 0.6429, P(No) = 5/14 ≈ 0.3571.",
    "explanation": "9 Yes days and 5 No days total 14.",
    "hint": "9 + 5 = 14.",
    "level": "Basic",
    "codeExample": "9/14, 5/14"
  },
  {
    "id": "nb-t9-q2",
    "question": "Verify P(Humidity=High | Yes) vs P(Humidity=High | No) in the 14-day table.",
    "shortAnswer": "P(High|Yes) = 3/9 = 0.333; P(High|No) = 4/5 = 0.800.",
    "explanation": "High humidity heavily tilts likelihood toward No.",
    "hint": "Check rows where Play=Yes vs No.",
    "level": "Basic",
    "codeExample": "3/9 vs 4/5"
  },
  {
    "id": "nb-t9-q3",
    "question": "Compute exact unnormalized score U(Yes) for X = (Sunny, Cool, High, Strong).",
    "shortAnswer": "(9/14) × (2/9) × (3/9) × (3/9) × (3/9) = (1/7) × (1/27) = 1/189 ≈ 0.005291.",
    "explanation": "Cancellation makes mental arithmetic exact.",
    "hint": "9 cancels 9; three (3/9) become (1/3)^3 = 1/27!",
    "level": "Intermediate",
    "codeExample": "1 / 189 # 0.005291"
  },
  {
    "id": "nb-t9-q4",
    "question": "Compute exact unnormalized score U(No) for X = (Sunny, Cool, High, Strong).",
    "shortAnswer": "(5/14) × (3/5) × (1/5) × (4/5) × (3/5) = 36 / 1750 ≈ 0.020571.",
    "explanation": "5 cancels 5, leaving (3×1×4×3)/(14×125).",
    "hint": "14 × 125 = 1750.",
    "level": "Intermediate",
    "codeExample": "36 / 1750 # 0.020571"
  },
  {
    "id": "nb-t9-q5",
    "question": "Normalize U(Yes)=0.005291 and U(No)=0.020571 into exact percentages.",
    "shortAnswer": "Sum = 0.025862 -> P(Yes|X) = 20.46%, P(No|X) = 79.54% (Prediction: No).",
    "explanation": "Nearly 4:1 odds in favor of Play=No.",
    "hint": "Divide each by sum 0.025862.",
    "level": "Intermediate",
    "codeExample": "0.020571 / (0.005291 + 0.020571)"
  },
  {
    "id": "nb-t9-q6",
    "question": "What happens without smoothing if test query begins with `Outlook = Overcast`?",
    "shortAnswer": "Since all 4 Overcast days are Play=Yes, `P(Overcast | No) = 0/5 = 0`, collapsing U(No) straight to 0.000.",
    "explanation": "Classic categorical zero-frequency demonstration.",
    "hint": "0/5 = 0 wipes out entire product!",
    "level": "Basic",
    "codeExample": "0/5 == 0.0"
  },
  {
    "id": "nb-t9-q7",
    "question": "Compute smoothed `P(Overcast | No)` with α=1.",
    "shortAnswer": "(0 + 1) / (5 + 3) = 1/8 = 0.125 (because K_Outlook = 3).",
    "explanation": "3 distinct Outlook categories add 3 to No's denominator.",
    "hint": "K_Outlook = {Sunny, Overcast, Rain} -> 3!",
    "level": "Intermediate",
    "codeExample": "(0 + 1) / (5 + 3)"
  },
  {
    "id": "nb-t9-q8",
    "question": "With α=1 smoothing on Humidity (K_Humidity=2), compute smoothed `P(Normal | No)` given raw count 1/5.",
    "shortAnswer": "(1 + 1) / (5 + 2) = 2/7 ≈ 0.2857.",
    "explanation": "Sum check: P(High|No)=(4+1)/7 = 5/7; 5/7 + 2/7 = 1.000!",
    "hint": "K_Humidity = 2 ({High, Normal})!",
    "level": "Intermediate",
    "codeExample": "(1 + 1) / (5 + 2)"
  },
  {
    "id": "nb-t9-q9",
    "question": "Why shouldn't you divide `count(Sunny, Yes)` by 14 in Worked Example 1?",
    "shortAnswer": "Conditional P(Sunny|Yes) restricts denominator exclusively to the 9 Play=Yes days.",
    "explanation": "Dividing by 14 computes Joint P(Sunny ∩ Yes), NOT Conditional!",
    "hint": "Read what sits after `|`!",
    "level": "Basic",
    "codeExample": "2/9 != 2/14"
  },
  {
    "id": "nb-t9-q10",
    "question": "Compare predictions if Query changes only Wind from Strong to Weak: `(Sunny, Cool, High, Weak)`.",
    "shortAnswer": "P(Weak|Yes)=6/9 (doubles Yes!), P(Weak|No)=2/5 (cuts No by a third!): U(Yes)=0.01058 vs U(No)=0.01371 -> still No (56.4%) but much closer!",
    "explanation": "Weak wind lifts Yes nearly to tie.",
    "hint": "6/9 replaces 3/9; 2/5 replaces 3/5.",
    "level": "Intermediate",
    "codeExample": "# Weak wind shifts Yes from 20.5% up to 43.6%!"
  },
  {
    "id": "nb-t9-q11",
    "question": "If an exam omits Temp from the query (only Outlook=Sunny, Humidity=High given), how does Naive Bayes adapt?",
    "shortAnswer": "Simply multiply only the provided features: P(C) · P(Sunny|C) · P(High|C) — missing features drop out natively!",
    "explanation": "Clean marginalization over missing variables.",
    "hint": "No imputation needed!",
    "level": "Intermediate",
    "codeExample": "(9/14)*(2/9)*(3/9) vs (5/14)*(3/5)*(4/5)"
  },
  {
    "id": "nb-t9-q12",
    "question": "Does changing the column order in the table change final Naive Bayes scores?",
    "shortAnswer": "No — multiplication is commutative: `a × b × c = c × b × a`.",
    "explanation": "Feature permutation leaves probabilities identical.",
    "hint": "Product commutativity!",
    "level": "Basic",
    "codeExample": "# Order invariant!"
  },
  {
    "id": "nb-t9-q13",
    "question": "What sklearn class matches Worked Example 1 cleanly after `OrdinalEncoder`?",
    "shortAnswer": "`CategoricalNB(alpha=1.0)` (or `alpha=1e-10` to mimic unsmoothed textbook counts).",
    "explanation": "Built explicitly for multi-category nominal columns.",
    "hint": "`CategoricalNB`!",
    "level": "Intermediate",
    "codeExample": "make_pipeline(OrdinalEncoder(), CategoricalNB())"
  },
  {
    "id": "nb-t9-q14",
    "question": "If `Wind = Weak` occurs 6 times in Yes and 2 times in No, calculate Wind's Likelihood Ratio `P(Weak|Yes)/P(Weak|No)`.",
    "shortAnswer": "(6/9) / (2/5) = (2/3) / (2/5) = 5/3 ≈ 1.667× in favor of Yes.",
    "explanation": "LR > 1 confirms Weak wind supports Play=Yes.",
    "hint": "(6/9)/(2/5) = 5/3.",
    "level": "Intermediate",
    "codeExample": "(6/9) / (2/5)"
  },
  {
    "id": "nb-t9-q15",
    "question": "How many distinct likelihood parameters does Worked Example 1 learn across all 4 attributes and 2 classes?",
    "shortAnswer": "Each class learns (3 + 3 + 2 + 2) = 10 category probabilities, totaling 20 table entries (plus 2 priors).",
    "explanation": "Subtracting 1 redundancy per column gives (2+2+1+1)×2 = 12 free feature parameters.",
    "hint": "3 Outlook + 3 Temp + 2 Hum + 2 Wind = 10 per class!",
    "level": "Advanced",
    "codeExample": "# 10 counts per class vs 3*3*2*2 = 36 joint cells"
  },
  {
    "id": "nb-t9-q16",
    "question": "Why would Full Joint Bayes fail completely on just this 14-day Weather table?",
    "shortAnswer": "3 × 3 × 2 × 2 = 36 attribute combinations per class (>14 rows!)—most combinations NEVER appear even once!",
    "explanation": "Demonstrates vividly why Naive Bayes was invented!",
    "hint": "36 cells > 14 samples!",
    "level": "Basic",
    "codeExample": "3 * 3 * 2 * 2 == 36 > 14"
  },
  {
    "id": "nb-t9-q17",
    "question": "Check what `(Temp=Hot, Humidity=Normal)` probabilities are in Yes vs No.",
    "shortAnswer": "Hot: 2/9 (Yes) vs 2/5 (No); Normal: 6/9 (Yes) vs 1/5 (No).",
    "explanation": "Normal humidity heavily favors Play=Yes (6/9 vs 1/5).",
    "hint": "Sum Normal + High = class count.",
    "level": "Basic",
    "codeExample": "2/9 + 4/9 + 3/9 == 1.0"
  },
  {
    "id": "nb-t9-q18",
    "question": "What happens if someone mistakenly puts Gaussian bell curve on Outlook={0, 1, 2}?",
    "shortAnswer": "Assigning Overcast=1 falsely places Overcast halfway between Sunny=0 and Rain=2!",
    "explanation": "Categorical columns need frequency tables, not bell curves.",
    "hint": "Nominal labels lack numerical ordering.",
    "level": "Basic",
    "codeExample": "# Use CategoricalNB, not GaussianNB!"
  },
  {
    "id": "nb-t9-q19",
    "question": "Verify why P(Yes|Sunny) from single-feature Bayes equals exact proportion of Sunny rows that are Yes.",
    "shortAnswer": "P(Sunny|Yes)P(Yes) / [P(Sunny|Yes)P(Yes)+P(Sunny|No)P(No)] = 2 / (2+3) = 2/5 = 40%!",
    "explanation": "When only 1 feature is conditioned, Naive Bayes has zero independence approximation—it is 100% exact!",
    "hint": "1-feature Bayes = exact table proportion!",
    "level": "Intermediate",
    "codeExample": "2 / (2 + 3) == 0.40"
  },
  {
    "id": "nb-t9-q20",
    "question": "Compute exact U(Yes) and U(No) on `(Rain, Mild, Normal, Weak)`.",
    "shortAnswer": "U(Yes)=(9/14)(3/9)(4/9)(6/9)(6/9)=4/63≈0.0635 vs U(No)=(5/14)(2/5)(2/5)(1/5)(2/5)=8/1750≈0.00457 -> Play=Yes (93.3%)!",
    "explanation": "Four favorable cues drive >93% Play=Yes.",
    "hint": "All 4 values favor Yes strongly.",
    "level": "Intermediate",
    "codeExample": "0.0635 / (0.0635 + 0.00457)"
  },
  {
    "id": "nb-t9-q21",
    "question": "Does Naive Bayes achieve 100% training accuracy on the 14 training rows themselves?",
    "shortAnswer": "Typically around 13/14 (92.9%), because independent smoothing prevents memorizing rare noisy conflicts.",
    "explanation": "Slight underfitting regularization helps generalization!",
    "hint": "Parametric table != 1-NN lookup.",
    "level": "Intermediate",
    "codeExample": "# ~93% training fit without overfitting"
  },
  {
    "id": "nb-t9-q22",
    "question": "Why must sum across attributes inside Yes equal 1.000 FOR EACH FEATURE individually?",
    "shortAnswer": "Every row takes exactly ONE value from Outlook {Sunny,Overcast,Rain}, so counts in Yes sum cleanly to 9/9 = 1.",
    "explanation": "Great exam checksum after counting tables!",
    "hint": "Always verify column checksums!",
    "level": "Basic",
    "codeExample": "# 2/9 + 4/9 + 3/9 == 9/9"
  },
  {
    "id": "nb-t9-q23",
    "question": "Suppose we predict using log-base-2 instead of natural log ln. Does winner change?",
    "shortAnswer": "Never — log_2(x) = ln(x) / ln(2) only rescales log scores by positive constant 1/ln(2).",
    "explanation": "Argmax ranking stays invariant across all log bases (>1).",
    "hint": "Common positive factor!",
    "level": "Intermediate",
    "codeExample": "# log2 and ln give identical argmax"
  },
  {
    "id": "nb-t9-q24",
    "question": "What happens if Humidity=High and Humidity=Normal have equal conditional counts inside both Yes and No?",
    "shortAnswer": "Humidity adds equal factor across both classes, effectively acting as neutral non-informative evidence.",
    "explanation": "Ratio cancels out cleanly.",
    "hint": "Likelihood Ratio = 1 -> zero signal.",
    "level": "Basic",
    "codeExample": "# Same ratio in both classes cancels out"
  },
  {
    "id": "nb-t9-q25",
    "question": "State the single biggest difference between Worked Example 1 (Categorical) and Worked Example 2 (Text Email Spam).",
    "shortAnswer": "Categorical NB uses fixed separate columns each with cardinality K_i; Text Spam NB shares one global vocabulary V across word positions with total word tokens in the denominator.",
    "explanation": "Master both denominators (`count_C + K_i` vs `total_words_C + V`) for top marks!",
    "hint": "Per-column K_i vs shared Vocabulary V!",
    "level": "Basic",
    "codeExample": "# Topic 9: K_i per col; Topic 10: V shared across tokens"
  }
];

export default questions;
