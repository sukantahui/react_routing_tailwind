import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic8_files/worked_example_1_entropy_of_a_binary_dataset_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Worked Example 1: Entropy of a binary dataset",
  "badgeCategory": "Worked Case Study 1 • Binary & Skewed Proportion Tracing",
  "heroSummary": "Complete step-by-step arithmetic computation of Shannon Entropy on a real binary dataset (`N=10: 6 PASS, 4 FAIL` -> `0.9710 bits`), comparing step-by-step log fractions against extreme pure (`[10, 0] -> 0`), skewed (`[9, 1] -> 0.4690`), and balanced (`[5, 5] -> 1.0000`) configurations cleanly.",
  "kpis": [
    {
      "label": "Sample Cohort",
      "value": "N = 10 [6P, 4F]",
      "sub": "Proportions 0.60 & 0.40"
    },
    {
      "label": "PASS Term",
      "value": "0.4422 bits",
      "sub": "−0.6 · log₂(0.6)"
    },
    {
      "label": "FAIL Term",
      "value": "0.5288 bits",
      "sub": "−0.4 · log₂(0.4)"
    },
    {
      "label": "Exact Total H",
      "value": "0.9710 bits",
      "sub": "0.4422 + 0.5288"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Exact Numbers Compose `[6 PASS, 4 FAIL]` Entropy?",
      "body": "`p_PASS = 6/10 = 0.6`, `p_FAIL = 4/10 = 0.4`. Since `log₂(0.6) ≈ -0.7370` and `log₂(0.4) ≈ -1.3219`: PASS contributes `-(0.6)(-0.7370) = +0.4422 bits` and FAIL contributes `-(0.4)(-1.3219) = +0.5288 bits` -> Total `= 0.9710 bits`!"
    },
    {
      "heading": "Why Did the Smaller `4 FAIL` Minority Contribute MORE (`0.5288 > 0.4422`) Bits Than `6 PASS`?",
      "body": "Because individual curve contribution `p * (-log₂ p)` reaches peak height right around `p = 1/e ≈ 0.368`! Notice `0.40` sits almost directly atop that peak (`higher per-sample surprise 1.32 bits * 0.40 weight`), whereas common `0.60` stays flatter (`0.737 bits * 0.60`)!"
    },
    {
      "heading": "How Does Scaling `[6, 4]` Up Cleanly (`[60, 40]` or `[6000, 4000]`) Affect Entropy?",
      "body": "Changes ZERO bits (`stays exact 0.9710 bits everywhere`) because Shannon Entropy measures class **ratio uncertainty**, independent of absolute cohort count!"
    },
    {
      "heading": "When Should You Recompute Exact Dataset Entropy?",
      "body": "At Root (`before Split #1`) AND inside EVERY child node spawned afterward until pure (`0.000`) or stopping limits halt further cuts."
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Weighted Uncertainty Contribution Bars",
      "text": "Bar 1 (`60% PASS`) adds `0.4422` bits; Bar 2 (`40% FAIL`) adds `0.5288` bits -> stacked bar height hits `0.9710`—almost up to `1.000` full coin chaos!"
    },
    {
      "icon": "🔍",
      "title": "Why 60/40 Still Looks Almost As Chaotic As 50/50",
      "text": "`0.9710 vs 1.000` shows the wide flat plateau at the summit of Shannon's curve—60/40 guessing still leaves nearly 1 full bit of coin ambiguity!"
    },
    {
      "icon": "🔬",
      "title": "Ratio Invariance Lens",
      "text": "Zooming `[3, 2]` -> `[6, 4]` -> `[300, 200]` keeps identical relative density (`60% vs 40%`), yielding identical `0.9710`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dataset Slice (`N=10`)",
      "Counts `[P, F]`",
      "`-p log2 p`",
      "`-(1-p) log2(1-p)`",
      "Total Entropy `H` (bits)"
    ],
    "rows": [
      [
        "Pure Pass",
        "`[10, 0]`",
        "`0.0000`",
        "`0.0000` (`0*log0=0`)",
        "`0.0000` (Zero uncertainty)"
      ],
      [
        "Highly Skewed",
        "`[9, 1]`",
        "`0.1368`",
        "`0.3322` (`0.1 * 3.3219`)",
        "`0.4690` (Low chaos)"
      ],
      [
        "Worked Ex 1 Target",
        "`[6, 4]`",
        "`0.4422`",
        "`0.5288` (`0.4 * 1.3219`)",
        "`0.9710` (High uncertainty)"
      ],
      [
        "Balanced Tie",
        "`[5, 5]`",
        "`0.5000`",
        "`0.5000` (`0.5 * 1.0000`)",
        "`1.0000` (Max binary chaos!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Binary Entropy Function `H_2(p)`",
      "definition": "Special two-class curve `-p log2(p) - (1-p) log2(1-p)` parameterized purely by `p ∈ [0, 1]`.",
      "relevance": "Symmetric around `p=0.5`, peaking cleanly at `1.0` bit."
    },
    {
      "term": "Single-Term Contribution Peak (`1/e`)",
      "definition": "`f(p) = -p log₂(p)` peaks at `p = 1/e ≈ 0.3679` (`= 0.5307 bits`), NOT at `0.50`!",
      "relevance": "Explains why `40% FAIL` adds slightly more bits (`0.529`) than `60% PASS` (`0.442`)."
    },
    {
      "term": "Proportion Stability (`GCD Invariance`)",
      "definition": "`H([6, 4]) == H([3, 2]) == H([600, 400]) = 0.9710 bits` cleanly.",
      "relevance": "Speeds up mental benchmarks."
    },
    {
      "term": "Gini Side-by-Side Comparison",
      "definition": "For `[6, 4]`, `Gini = 1 - (0.36 + 0.16) = 0.4800` vs `Entropy = 0.9710` (`both ~96–97% of respective binary ceilings 0.50 & 1.00!`).",
      "relevance": "Highlights matching closeness to maximum chaos!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Exact Worked Ex 1 Substitution",
      "equation": "H([6, 4]) = −(0.6)·log₂(0.6) − (0.4)·log₂(0.4) = 0.4422 + 0.5288 = 0.9710 bits",
      "notes": "Keep 4 decimal places cleanly."
    },
    {
      "name": "Using Natural Logs (ln Calculator Check)",
      "equation": "[ −0.6·ln(0.6) − 0.4·ln(0.4) ] / ln(2) = [ 0.3065 + 0.3665 ] / 0.69315 = 0.6730 / 0.69315 = 0.9710 bits",
      "notes": "Matches identically cleanly!"
    },
    {
      "name": "Normalized Gini Comparison (`Ratio to Ceiling`)",
      "equation": "Gini([6,4]) / 0.50 = 0.480 / 0.50 = 96.0% of max   |   H([6,4]) / 1.00 = 97.1% of max",
      "notes": "Both rate `[6, 4]` identically at ~96–97% peak binary chaos!"
    },
    {
      "name": "Symmetry Swapped Check",
      "equation": "H([4, 6]) = H([6, 4]) = 0.9710 bits",
      "notes": "Flipping PASS vs FAIL counts leaves total unchanged."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Assessment",
      "title": "Interpreting `0.9710 bits` Before First Mock Split",
      "detail": "Seeing `H = 0.9710` told instructors the `6-pass / 4-fail` group hovered almost at blind coin-flip uncertainty (`97%` of max!)—urgently needing Attendance/Mock splits!"
    },
    {
      "location": "Kolkata FinTech Skew Comparison (`[9, 1]`) ",
      "title": "Watching `1/e = 0.368` Skew Weighting in Action",
      "detail": "Notice `[9, 1]`'s `10%` minority generated **`71%`** (`0.3322 / 0.4690`) of total node Entropy cleanly because rare events hold sharp surprisal (`3.32` bits each!)."
    },
    {
      "location": "Hand-Calculation Precision Audit",
      "title": "Avoiding `-0.6*0.73` Two-Decimal Truncation Error",
      "detail": "Printing 4 digits (`0.4422 + 0.5288 = 0.9710`) guarantees exact textbook match."
    },
    {
      "location": "Dataset Scale Check (`10 vs 10,000`)",
      "title": "Proving Scale Invariance Live",
      "detail": "`[6000, 4000]` yielded exact `0.9710` bits cleanly."
    }
  ],
  "pitfalls": [
    "Thinking `60% vs 40%` should have Entropy `0.60` (`wrong—flat dome summit keeps it high at 0.9710 bits!`).",
    "Adding raw log terms without minus sign (`-0.9710`).",
    "Forgetting `log2(0.4) = -1.3219` (many students try base 10 `log10(0.4) = -0.3979` accidentally!).",
    "Thinking larger sample count `[6000, 4000]` lowers or increases Entropy (`unchanged!`)."
  ],
  "bestPractices": [
    "Always label base explicitly (`log₂` -> bits) and verify `H([6,4]) = 0.9710` near `1.00` ceiling.",
    "Double-check individual term sums (`0.4422 + 0.5288`) before concluding.",
    "Compare `Gini` alongside `Entropy` cleanly using ceiling percentages (`96% vs 97.1%`).",
    "Run `worked_example_1_entropy_of_a_binary_dataset_lab.py` cleanly to trace every decimal digit!"
  ],
  "hintPrompt": "Check why `[6, 4]` sits way up at `0.9710` bits despite a 20% edge (`60% vs 40%`): click `Max Chaos 0.50` vs slide to `0.60` in our Binary Entropy Curve—the dome top is almost horizontally flat across `[0.40, 0.60]`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For `[6 PASS, 4 FAIL]` (`N=10`), compute exact Shannon Entropy in bits (`given log₂(0.6) ≈ -0.7370, log₂(0.4) ≈ -1.3219`):",
      "options": [
        {
          "label": "A",
          "text": "`0.9710 bits` (`0.4422 + 0.5288`)"
        },
        {
          "label": "B",
          "text": "`0.4800 bits` (`Gini!`)"
        },
        {
          "label": "C",
          "text": "`0.6730 bits` (`natural log nats!`)"
        },
        {
          "label": "D",
          "text": "`0.2000 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Look out cleanly for traps B (Gini) and C (`ln` nats before dividing by `ln 2 = 0.69315`)!"
    },
    {
      "id": 2,
      "scenario": "If you scale `[6 PASS, 4 FAIL]` identically by 500x up to `[3000 PASS, 2000 FAIL]`, what becomes of total binary Entropy?",
      "options": [
        {
          "label": "A",
          "text": "Remains strictly **`0.9710 bits`** (`probabilities stay exact 0.60 and 0.40`!)"
        },
        {
          "label": "B",
          "text": "Multiplies by `500`"
        },
        {
          "label": "C",
          "text": "Drops down toward `0.002` bits"
        },
        {
          "label": "D",
          "text": "Exceeds `1.000` bit"
        }
      ],
      "correct": "A",
      "explanation": "Entropy is strictly a scale-invariant function of proportions `p_c = N_c / N`."
    }
  ],
  "labFileName": "worked_example_1_entropy_of_a_binary_dataset_lab.py",
  "teacherNote": "Master Worked Example 1: Entropy of a binary dataset (Worked Case Study 1 • Binary & Skewed Proportion Tracing) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic8 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic8;
