import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic11_files/numerical_exercises_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Numerical Exercises",
  "badgeCategory": "Assessment Drills • 4 Complete Information Theory Calculations",
  "heroSummary": "Lock in speed and 4-decimal accuracy across every standard Information Theory numerical exam problem: dyadic `[1/2, 1/4, 1/8, 1/8]` coding bits, `[10+, 6-] -> [8+, 2-] & [2+, 4-]` full weighted Information Gain, Gain Ratio `SplitInfo` tax, and base `ln`-to-`log2` conversions.",
  "kpis": [
    {
      "label": "Drill 1: Dyadic",
      "value": "[8,4,2,2]/16 -> 1.75",
      "sub": "Exact rational bits (no calc!)"
    },
    {
      "label": "Drill 2: Weighted IG",
      "value": "[10,6] -> +0.1589",
      "sub": "0.9544 − 0.7956 exact"
    },
    {
      "label": "Drill 3: Gain Ratio",
      "value": "IG / SplitInfo = 0.166",
      "sub": "Penalized branch scatter"
    },
    {
      "label": "Drill 4: Info Content",
      "value": "P=1/64 -> 6.0 bits",
      "sub": "Additive bit arithmetic"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Drill 1: Why Do Dyadic Powers `[1/2, 1/4, 1/8, 1/8]` Evaluate Without ANY Calculator?",
      "body": "Because `-log₂(1/2) = 1`, `-log₂(1/4) = 2`, `-log₂(1/8) = 3` cleanly! Multiply directly: `(1/2)(1) + (1/4)(2) + (1/8)(3) + (1/8)(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.7500 bits` exact!"
    },
    {
      "heading": "Drill 2: Step-by-Step Weighted Split Gain on `Parent = [10+, 6-]` (`N = 16`)?",
      "body": "Parent `[10/16, 6/16]` (`= [5/8, 3/8]`): `H(Parent) = 0.9544 bits`. Split into `Left = [8+, 2-]` (`n=10, [4/5, 1/5] -> H = 0.7219`) and `Right = [2+, 4-]` (`n=6, [1/3, 2/3] -> H = 0.9183`). Weighted = `(10/16)(0.7219) + (6/16)(0.9183) = 0.4512 + 0.3444 = 0.7956 bits` -> **`IG = +0.1589 bits`**!"
    },
    {
      "heading": "Drill 3: Compute `Gain Ratio` Directly on That Exact `Left(10), Right(6)` Partition!",
      "body": "SplitInfo uses sizes `[10, 6]` out of `16`: `SplitInfo = H([10, 6]) = 0.9544 bits` -> `GainRatio = 0.1589 / 0.9544 = 0.1665`!"
    },
    {
      "heading": "Drill 4: Self-Information & Natural-Log (`nats -> bits`) Conversion Check!",
      "body": "Event `P = 1/64` carries `6.000 bits` (`log2 64`); independent pair `P_A=1/4, P_B=1/16` adds `2 + 4 = 6.0 bits`. And converting `0.6616 nats` (`ln` base on `[5/8, 3/8]`): `0.6616 / 0.69315 = 0.9544 bits` exact!"
    }
  ],
  "metaphors": [
    {
      "icon": "🪜",
      "title": "Dyadic Ladder Powers (`1, 2, 3, 4...` Bits)",
      "text": "Powers of `1/2` turn terrifying logs into middle-school multiplication (`0.5×1 + 0.25×2 + 0.125×3...`) cleanly!"
    },
    {
      "icon": "🧾",
      "title": "Always Check Ratio Sums Before Logs",
      "text": "`[10, 6] ÷ 2 = [5, 3]`, `[8, 2] ÷ 2 = [4, 1]`, `[2, 4] ÷ 2 = [1, 2]` — EVERY single vector reduced effortlessly by `2`!"
    },
    {
      "icon": "🔄",
      "title": "Double-Check Accounting (`IG + W_H = P_H`)",
      "text": "`0.1589 + 0.7956 = 0.9545` matches `0.9544` within 4th-decimal rounding—zero arithmetic slips!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exercise",
      "Inputs",
      "Key Trick",
      "Exact Verified Output"
    ],
    "rows": [
      [
        "Drill 1: Dyadic Coding",
        "`[8, 4, 2, 2]` (`N=16`)",
        "Exact `1/2, 1/4, 1/8, 1/8` powers of 2",
        "`1.7500 bits` exact!"
      ],
      [
        "Drill 2: Weighted IG",
        "`[10,6] -> [8,2] & [2,4]`",
        "GCD ÷2 (`[5,3], [4,1], [1,2]`)",
        "`0.9544 - 0.7956 = +0.1589 bits`"
      ],
      [
        "Drill 3: Gain Ratio",
        "Split sizes `n_L=10, n_R=6`",
        "Divide `IG` by `H([10, 6])` (`0.9544`)",
        "`GR = 0.1665`"
      ],
      [
        "Drill 4: Base & Info",
        "`P = 1/64`, `H_nats = 0.6616`",
        "`-log2(1/64)=6`, `nats / ln(2)`",
        "`6.000 bits` & `0.9544 bits`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dyadic Probability Distribution",
      "definition": "All probabilities equal exact negative integer powers of 2 (`1/2^k`), making `-log₂(p_i) == k_i` exact integers.",
      "relevance": "Favorite quick mental & GATE exam drill!"
    },
    {
      "term": "Nats (`ln`) to Bits (`log₂`)",
      "definition": "Multiply bits by `0.69315` for nats; divide nats by `0.69315` (`ln 2`) for bits.",
      "relevance": "Converts SciPy/Sklearn `mutual_info_score` (`nats`) straight into textbook bits!"
    },
    {
      "term": "Precision Carry Rule",
      "definition": "Retain >= 5 digits in intermediate steps before rounding final answer to 4 decimals (`avoid 0.1588 vs 0.1589 drift`).",
      "relevance": "Strict exactness in code & exams."
    },
    {
      "term": "Relative Mutual Share",
      "definition": "`IG / H(Y)` expresses fraction of target entropy unlocked (`e.g. 0.1589 / 0.9544 = 16.6%`).",
      "relevance": "Bounded `[0, 1]` goodness-of-split percentage."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Drill 1 Exact Dyadic Arithmetic",
      "equation": "H([1/2, 1/4, 1/8, 1/8]) = (1/2)(1) + (1/4)(2) + (1/8)(3) + (1/8)(3) = 1.7500 bits",
      "notes": "Max possible for 4 symbols = `log2(4) = 2.000` (`so 1.75 is high!`)."
    },
    {
      "name": "Drill 2 Sub-Entropies & Weights",
      "equation": "H([5,3]) = 0.9544   |   H([4,1]) = 0.7219   |   H([1,2]) = 0.9183   ⇒   W_H = (10/16)(0.7219) + (6/16)(0.9183) = 0.7956",
      "notes": "Exact subtraction `0.954434 - 0.795575 = 0.158859 ≈ +0.1589 bits`!"
    },
    {
      "name": "Drill 3 SplitInfo & Gain Ratio",
      "equation": "SplitInfo = H([10, 6]) = 0.9544 bits   ⇒   GR = 0.15886 / 0.95443 = 0.16644",
      "notes": "Note SplitInfo depends strictly on branch headcounts `10` and `6`."
    },
    {
      "name": "Drill 4 Nats Conversion Formula",
      "equation": "H_bits = H_nats / ln(2)   [e.g. 0.66156 / 0.693147 = 0.9544 bits]",
      "notes": "Exact agreement with direct log2!"
    }
  ],
  "caseStudies": [
    {
      "location": "GATE CS/DA Preparation",
      "title": "Dyadic Power Splits Finished in 15 Seconds Without Calculators",
      "detail": "Recognizing `[8, 4, 2, 2]` out of `16` = `[1/2, 1/4, 1/8, 1/8]` let students write `0.5 + 0.5 + 0.75 = 1.75` straight down on paper!"
    },
    {
      "location": "Barrackpore Exam Workshop",
      "title": "Avoiding 4th-Decimal Subtraction Drift (`0.1589` vs `0.1588`)",
      "detail": "Carrying 5 decimals (`0.95443 - 0.79558 = 0.15885 -> 0.1589`) kept student hand math aligned with exact Python IEEE floats!"
    },
    {
      "location": "SciPy `mutual_info_score` Debugging",
      "title": "Converting Sklearn/SciPy `nats` Outputs Straight to Assignment Bits",
      "detail": "Dividing `mutual_info_score` (`0.1101 nats`) by `ln(2)` yielded `0.1589` bits cleanly!"
    },
    {
      "location": "Independent Bit Addition",
      "title": "Solving Combined Anomaly Odds `[1/4 AND 1/16]` Quickly",
      "detail": "`2 + 4 = 6.0` bits without computing `1/64` logs."
    }
  ],
  "pitfalls": [
    "Using `base 10` (`log`) button blindly on calculators without dividing by `log10(2) = 0.30103` (`underestimates bits by factor 3.32x!!`).",
    "Forgetting `SplitInfo` in Drill 3 checks branch sample counts `[10, 6]` rather than `[8, 2]`/`[2, 4]` target labels!",
    "Multiplying dyadic fractions wrongly (`1/8 * 3 = 0.375`, NOT `0.125`!).",
    "Rounding `0.95443` early to `0.95` before subtracting!"
  ],
  "bestPractices": [
    "Check GCD simplification across every count vector (`[10,6]->[5,3]`, `[8,2]->[4,1]`).",
    "Retain 5 digits inside intermediate steps (`round final readout cleanly to 4`).",
    "Convert `nats` or `log10` outputs cleanly at the end via single division (`ln 2` or `log10 2`).",
    "Run `numerical_exercises_lab.py` right alongside scratch work to validate every sub-term!"
  ],
  "hintPrompt": "Check Drill 1 `[8, 4, 2, 2]` mentally right now: total `16`, so probabilities are `1/2, 1/4, 1/8, 1/8` (`1, 2, 3, 3` bits!) -> average = `(1/2)(1) + (1/4)(2) + (1/8)(3) + (1/8)(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.75` exact!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Compute exact Shannon Entropy of `[8 Class A, 4 Class B, 2 Class C, 2 Class D]` (`N = 16`) WITHOUT a calculator:",
      "options": [
        {
          "label": "A",
          "text": "`1.7500 bits` (`0.5*(1) + 0.25*(2) + 0.125*(3) + 0.125*(3)`)"
        },
        {
          "label": "B",
          "text": "`2.0000 bits`"
        },
        {
          "label": "C",
          "text": "`1.5000 bits`"
        },
        {
          "label": "D",
          "text": "`0.8750 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Exact dyadic powers give terminating clean `1.75` bits (`just under 4-class max 2.0`!)."
    },
    {
      "id": 2,
      "scenario": "A student runs `scipy.stats.entropy([5, 3])` and gets `0.6616` (`instead of expected 0.9544 bits`). Why?",
      "options": [
        {
          "label": "A",
          "text": "Forgot `base=2`—SciPy defaults to natural log (`nats`); dividing `0.6616 / ln(2) = 0.9544 bits`!"
        },
        {
          "label": "B",
          "text": "SciPy rounds fractions automatically"
        },
        {
          "label": "C",
          "text": "`scipy.stats.entropy` returns Gini"
        },
        {
          "label": "D",
          "text": "Needs sorted input `[3, 5]`"
        }
      ],
      "correct": "A",
      "explanation": "Passing `base=2` yields exact textbook bits cleanly."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Master Numerical Exercises (Assessment Drills • 4 Complete Information Theory Calculations) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic11 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic11;
