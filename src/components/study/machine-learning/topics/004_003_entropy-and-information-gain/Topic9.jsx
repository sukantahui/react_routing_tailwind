import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic9_files/worked_example_2_information_gain_for_a_feature_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 2: Information gain for a feature",
  "badgeCategory": "Worked Case Study 2 • Computing Feature IG Step-by-Step",
  "heroSummary": "Taking our exact `N=10 [6 PASS, 4 FAIL]` (`H = 0.9710`) cohort from Worked Ex 1, trace Information Gain completely on two candidate features: perfect threshold `Attendance >= 75%` (`+0.9710` max Gain) vs partial predictor `StudyHours >= 4.0` (`+0.4200` Gain)!",
  "kpis": [
    {
      "label": "Parent H(S)",
      "value": "0.9710 bits",
      "sub": "From Ex 1: [6P, 4F]"
    },
    {
      "label": "StudyHrs Split",
      "value": "[2P,4F] & [4P,0F]",
      "sub": "Weights: 6/10 & 4/10"
    },
    {
      "label": "StudyHrs Weighted",
      "value": "0.5510 bits",
      "sub": "0.6*(0.9183) + 0.4*(0)"
    },
    {
      "label": "StudyHrs Info Gain",
      "value": "+0.4200 bits",
      "sub": "0.9710 − 0.5510"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Step 1: Compute Parent Entropy `H(S)` First (`Once!`).",
      "body": "`[6 PASS, 4 FAIL]` yields `H(S) = 0.9710 bits` (`computed once for all candidate features sharing this Parent`)."
    },
    {
      "heading": "Step 2: Partition Data Cleanly by Candidate Feature (`StudyHours >= 4.0` vs `Attendance >= 75%`).",
      "body": "Under `StudyHours < 4.0`, 6 students sit (`2 PASS, 4 FAIL` -> `[2, 4]` ratio `[1, 2]`). Under `StudyHours >= 4.0`, 4 students sit (`4 PASS, 0 FAIL` -> **100% pure**!)."
    },
    {
      "heading": "Step 3: Compute Child Entropies, Weight by `(n_v / 10)`, Subtract From `0.9710`!",
      "body": "`H([2, 4]) = H([1, 2]) = -(1/3)log₂(1/3) - (2/3)log₂(2/3) = 0.9183 bits`; `H([4, 0]) = 0.000`. Weighted = `(6/10)*(0.9183) + (4/10)*(0) = 0.5510 bits`. Exact Gain = `0.9710 - 0.5510 = +0.4200 bits`!"
    },
    {
      "heading": "Step 4: Compare Partial Gain (`+0.4200`) Against Ideal Split (`+0.9710`).",
      "body": "Since `Attendance >= 75%` divides the SAME 10 students purely into `[0P, 4F]` (`0.0`) & `[6P, 0F]` (`0.0`), `IG(Attendance) = +0.9710` (`removes 100% of disorder`) easily beats `StudyHours (+0.4200)`!"
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Paying Down an Entropy Debt (`0.9710` Bits)",
      "text": "Start owing `0.9710` uncertainty bits! `StudyHours` pays off `+0.4200` bits (`leaving 0.5510 left to split underneath`); `Attendance` pays off ALL `0.9710` (`paid in full!`)."
    },
    {
      "icon": "⚖️",
      "title": "Half-Pure Half-Mixed Partition",
      "text": "`StudyHours >= 4` completely solved the top 4 workers (`0.000`), leaving only 6 lower-hour learners `[2P, 4F]` needing Depth 2 sorting."
    },
    {
      "icon": "🔎",
      "title": "Ratio Shortcut on `[2 PASS, 4 FAIL]`",
      "text": "Spotting `[2, 4] ÷ 2 = [1, 2]` gives exact `0.9183 bits` straight off standard `1/3` vs `2/3` logs!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Candidate Feature Split",
      "Left Child `[P, F]` (`n`)",
      "Right Child `[P, F]` (`n`)",
      "Weighted Child `H`",
      "Information Gain `IG`"
    ],
    "rows": [
      [
        "**Attendance >= 75%**",
        "`[0P, 4F]` (`n=4, H=0.000`)",
        "`[6P, 0F]` (`n=6, H=0.000`)",
        "`0.0000 bits`",
        "**`+0.9710 bits` (MAX!)**"
      ],
      [
        "**StudyHours >= 4.0**",
        "`[2P, 4F]` (`n=6, H=0.9183`)",
        "`[4P, 0F]` (`n=4, H=0.000`)",
        "`0.5510 bits`",
        "`+0.4200 bits` (`43%` cleared)"
      ],
      [
        "Noise Feature (`BirthDay`)",
        "`[3P, 2F]` (`n=5, H=0.9710`)",
        "`[3P, 2F]` (`n=5, H=0.9710`)",
        "`0.9710 bits`",
        "`0.0000 bits` (Useless!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Relative Entropy Reduction (`IG / H(S)`)",
      "definition": "`0.4200 / 0.9710 = 43.3%` ambiguity cleared by `StudyHours` vs `100%` cleared by `Attendance`.",
      "relevance": "Intuitive `% uncertainty solved` KPI for reports!"
    },
    {
      "term": "GCD `[2, 4] -> [1, 2]` Anchor",
      "definition": "Two-to-one ratio ALWAYS yields `0.9183 bits` (`-(1/3)log2(1/3) - (2/3)log2(2/3)`).",
      "relevance": "Quick exam memory value alongside `3:1 (0.811)` & `3:2 (0.971)`."
    },
    {
      "term": "Remaining Residual Branch",
      "definition": "Under `StudyHours < 4.0`, the `[2P, 4F]` branch still carries `0.9183` bits needing Depth-1 internal refinement (`Attendance` clears remaining gap!).",
      "relevance": "Shows how multi-level trees work sequentially!"
    },
    {
      "term": "Gain Conservation Check",
      "definition": "`IG + Weighted_Child_H == Parent_H` ALWAYS holds identically (`0.4200 + 0.5510 = 0.9710`)!",
      "relevance": "Instant subtraction accuracy verification."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Child Entropy [2, 4] -> [1, 2]",
      "equation": "H([2, 4]) = −(1/3)log₂(1/3) − (2/3)log₂(2/3) = 0.5283 + 0.3900 = 0.9183 bits",
      "notes": "GCD=2 reduces `[2,4]` to `[1,2]` cleanly!"
    },
    {
      "name": "Weighted Child Entropy (StudyHours)",
      "equation": "H(S | StudyHrs) = (6/10)·(0.9183) + (4/10)·(0.0000) = 0.5510 bits",
      "notes": "Pure right child drops away (`0 * 0.4 = 0`)."
    },
    {
      "name": "Exact Feature Information Gain",
      "equation": "IG(S, StudyHrs) = H(S) − H(S | StudyHrs) = 0.9710 − 0.5510 = +0.4200 bits",
      "notes": "Resolves 43.3% of total initial uncertainty!"
    },
    {
      "name": "Exact Accounting Balance",
      "equation": "Removed Gain (0.4200) + Remaining Conditional H (0.5510) = Parent H (0.9710)",
      "notes": "Check sum equals 0.9710 before moving on!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Study-Hours Audit",
      "title": "Comparing Strong vs Partial Predictors side-by-side",
      "detail": "While `StudyHours >= 4` guaranteed PASS cleanly (`4/4` pure), students studying `< 4 hrs` (`smart quick learners?`) mixed `2P / 4F`, leaving `+0.4200` vs Attendance's clean `+0.9710`!"
    },
    {
      "location": "Shyamnagar Store Promo Split",
      "title": "Why Zero-Entropy Children Make Gain Shoot Upward",
      "detail": "Every time one branch hits `100%` pure (`0.000`), it drops weight out of remaining chaos completely!"
    },
    {
      "location": "Kolkata FinTech Diagnostic",
      "title": "Diagnosing Independent Noise (`BirthEven` `IG = 0.000`)",
      "detail": "When splitting evenly `[3P, 2F]` + `[3P, 2F]`, `H(child)` stays fixed at `0.9710` yielding clean `0.000` Gain!"
    },
    {
      "location": "Arithmetic Precision Check",
      "title": "Ensuring `[4*0.9183]` Doesn't Invert Child Weights!",
      "detail": "Wait: `[2P, 4F]` holds `6` students (`6/10 = 0.60`), NOT `4/10` (`4/10` goes to `[4P, 0F]`)! Always double check sample count sums `n = P + F`!"
    }
  ],
  "pitfalls": [
    "Mixing up child sizes (`using 4/10 instead of 6/10 for [2P, 4F]!! Always sum 2+4=6` before weighting!).",
    "Forgetting `StudyHours` Left branch `[2, 4]` has `H = 0.9183` (`NOT 0.6/0.4 = 0.9710` — `2/6 = 1/3`, NOT `2/5`!).",
    "Stopping after finding Weighted Entropy (`0.5510`) and reporting THAT as Information Gain instead of subtracting `0.9710 - 0.5510 = +0.4200`!!",
    "Taking unweighted `(0.9183 + 0) / 2 = 0.4591` instead of `(6/10)*0.9183 = 0.5510`!"
  ],
  "bestPractices": [
    "Write exact `(P + F = N_v)` beside EVERY child box before calculating fractions (`[2P, 4F] -> n=6`, NOT `n=5` or `n=4`!).",
    "Verify `IG + Weighted_Child_H == Parent_H` at the very bottom line (`0.4200 + 0.5510 = 0.9710`).",
    "Check both Gain (`bits`) AND percentage resolved (`420 / 971 ≈ 43.3%`).",
    "Run `worked_example_2_information_gain_for_a_feature_lab.py` to trace every step in code!"
  ],
  "hintPrompt": "Super common trap alert: in `StudyHours < 4.0`, the child holds `[2 PASS, 4 FAIL]`. What is the denominator inside `H([2, 4])` and its weight `(n / 10)`? Sum `2 + 4 = 6` -> `H([2/6, 4/6]) = 0.9183` weighted by **`6/10`**, yielding `0.5510` -> `IG = +0.4200`!!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Parent `[6P, 4F]` (`H = 0.9710`) splits via `StudyHours >= 4` into `Left = [2P, 4F]` (`H = 0.9183`) and `Right = [4P, 0F]` (`H = 0.000`). What is exact **Information Gain**?",
      "options": [
        {
          "label": "A",
          "text": "`+0.4200 bits` (`0.9710 - [0.6*(0.9183) + 0.4*(0)] = 0.9710 - 0.5510`)"
        },
        {
          "label": "B",
          "text": "`+0.5510 bits` (`forgot to subtract from parent!`)"
        },
        {
          "label": "C",
          "text": "`+0.5119 bits` (`unweighted average mistake!`)"
        },
        {
          "label": "D",
          "text": "`+0.9710 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Beware trap B (`reporting remaining child entropy`) and trap C (`forgetting 6/10 vs 4/10 weights`)."
    },
    {
      "id": 2,
      "scenario": "When can Information Gain of feature `A` on `[6P, 4F]` hit its theoretical ceiling of exact `+0.9710 bits`?",
      "options": [
        {
          "label": "A",
          "text": "Whenever EVERY child spawned by `A` becomes `100%` pure (`0.000 bits`, like `Attendance >= 75% -> [0,4] & [6,0]`)!"
        },
        {
          "label": "B",
          "text": "Whenever `A` leaves `[3P, 2F]` & `[3P, 2F]`"
        },
        {
          "label": "C",
          "text": "Whenever `N = 100`"
        },
        {
          "label": "D",
          "text": "Never possible for numeric features"
        }
      ],
      "correct": "A",
      "explanation": "All bits cleared means zero remaining conditional uncertainty (`H(S | A) == 0`)."
    }
  ],
  "labFileName": "worked_example_2_information_gain_for_a_feature_lab.py",
  "teacherNote": "Master Worked Example 2: Information gain for a feature (Worked Case Study 2 • Computing Feature IG Step-by-Step) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic9 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic9;
