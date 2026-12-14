import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic3_files/entropy_formula_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Entropy formula",
  "badgeCategory": "Formal Equation • General C-Class Formula & Edge Mechanics",
  "heroSummary": "Mastering the formal Shannon Entropy equation `H(S) = −Σ_{c=1..C} p_c · log₂(p_c)` cleanly for both `C=2` binary and `C >= 3` multi-class subsets—unpacking every symbol, exact `0·log₂(0) = 0` convention, base-conversion tricks (`ln` -> `log₂`), and exact boundary verification.",
  "kpis": [
    {
      "label": "Master Formula",
      "value": "-Σ p_c log₂(p_c)",
      "sub": "Exact weighted log sum"
    },
    {
      "label": "Binary Form",
      "value": "-(p log₂p + q log₂q)",
      "sub": "Where q = 1 - p"
    },
    {
      "label": "Zero Guard",
      "value": "0 · log₂(0) = 0",
      "sub": "Filter p > 0 before log!"
    },
    {
      "label": "Calc Shortcut",
      "value": "log₂(p) = ln(p)/ln(2)",
      "sub": "ln(2) ≈ 0.69315"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Every Symbol in `H(S) = −Σ p_c log₂(p_c)` Stand For?",
      "body": "`S` is the dataset/node holding `N` rows across `C` classes; `p_c = N_c / N` (`sum(p_c) = 1.0`) is class `c`'s relative fraction; `-log₂(p_c)` converts that fraction into surprise bits; `Σ` weights and adds every present class!"
    },
    {
      "heading": "Why Is the Outer Minus Sign Mandatory?",
      "body": "Because every class probability `p_c` satisfies `0 < p_c <= 1`, `log₂(p_c)` is **negative or zero**! Multiplying the negative sum by `-1` flips result back to positive uncertainty bits (`H >= 0`)!"
    },
    {
      "heading": "How Do We Evaluate `log₂(p)` on Any Pocket Scientific Calculator Missing `log₂`?",
      "body": "Simply use **Change of Base**: `log₂(p) = ln(p) / ln(2)` or `log₁₀(p) / log₁₀(2)` (`ln(2) = 0.6931`, `log₁₀(2) = 0.3010`)! Even faster: pull `N` fractions cleanly first (`log₂(a/b) = log₂(a) - log₂(b)`)!"
    },
    {
      "heading": "When Must Code Explicitly Enforce `p_c > 0` Filtering?",
      "body": "Whenever ANY target class has count `0` inside a child node (`[11 FAIL, 0 PASS]`)! Calling `math.log2(0)` in Python throws `ValueError: math domain error` unless zero counts are skipped cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧾",
      "title": "Step-by-Step Bank Ledger Sum",
      "text": "List each non-zero class fraction `p_c`, compute its `-p_c log₂(p_c)` positive line item, and total all line items—zero errors guaranteed!"
    },
    {
      "icon": "🔄",
      "title": "Fraction Flip Trick (`-log₂(3/10) = log₂(10/3)`)",
      "text": "Flipping the numerator & denominator kills the minus sign right inside your logarithm (`-log2(1/4) = +log2(4) = +2.0`)!"
    },
    {
      "icon": "🛡️",
      "title": "Skip Empty Zero Bins (`p = 0`)",
      "text": "An absent category contributes ZERO observations (`0 * infinity = 0` limit), so simply drop empty classes before multiplying!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Formula Form",
      "Expression",
      "When Used / Notes"
    ],
    "rows": [
      [
        "Standard Multi-Class Form",
        "`H(S) = -Σ_{c=1..C} (N_c / N) log₂(N_c / N)`",
        "General formula for `C = 2, 3, 4, ...` classes"
      ],
      [
        "Flip-Fraction Positive Form",
        "`H(S) = Σ_{c: N_c > 0} (N_c / N) log₂(N / N_c)`",
        "Super clean for hand calculation! Zero minus signs needed!"
      ],
      [
        "Binary Split Shortcut (`q = 1 - p`)",
        "`H(p) = -p log₂(p) - (1-p) log₂(1-p)`",
        "2-class nodes cleanly (`note: undefined for C >= 3`)"
      ],
      [
        "Change-of-Base Calculator Form",
        "`H(S) = ( -Σ p_c · ln(p_c) ) / ln(2)`",
        "Divide natural log result once by `0.693147` at the very end!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Flip-Fraction Identity (`log2(N / N_c)`)",
      "definition": "Replaces `-p log2(p)` cleanly with `+(N_c/N) * log2(N / N_c)` (`no negative logs!`).",
      "relevance": "Cuts hand-calculation sign bugs in half!"
    },
    {
      "term": "Support Set (`p_c > 0`)",
      "definition": "Subset of classes actually appearing at least once (`N_c >= 1`) in node `S`.",
      "relevance": "Sum ONLY over positive support to prevent `log2(0)` crash."
    },
    {
      "term": "Simplex Normalization (`Σ p_c = 1`)",
      "definition": "Guarantee that class proportions inside a node strictly sum to exact `1.000`.",
      "relevance": "Quick pre-check preventing wrong `N` denominators."
    },
    {
      "term": "Change-of-Base Divisor (`ln 2` / `log10 2`)",
      "definition": "Dividing base-`e` or base-`10` entropy sum once at the end converts straight to base-`2` bits.",
      "relevance": "Saves dividing every individual class term separately!"
    }
  ],
  "studioMode": "entropyCurve",
  "formulas": [
    {
      "name": "Positive No-Minus Identity",
      "equation": "H(S) = Σ_{c: N_c > 0}  (N_c / N) · log₂( N / N_c )",
      "notes": "Example [3+, 1-]: (3/4)·log₂(4/3) + (1/4)·log₂(4/1) = 0.75(0.4150) + 0.25(2.0) = 0.8113!"
    },
    {
      "name": "Factor-Out Total `N` Formula",
      "equation": "H(S) = log₂(N) − (1 / N) · Σ_{c: N_c > 0} N_c · log₂(N_c)",
      "notes": "Evaluates ONLY integer logs `log₂(N), log₂(N_c)`—cleanest fast formula for exact exam integers!"
    },
    {
      "name": "Single Final Base Conversion",
      "equation": "H_bits(S) = [ −Σ p_c · ln(p_c) ] / 0.693147",
      "notes": "Compute with standard `ln()` button, divide ONCE at the end!"
    },
    {
      "name": "Exact Bounds Verification",
      "equation": "p_c = N_c / N,   Σ p_c = 1   ⇒   0 ≤ H(S) ≤ log₂(C)",
      "notes": "Instant sanity guardrail on every exam solution!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Exam Workshop",
      "title": "Factor-Out `log₂(N)` Trick Saved 4 Minutes Per Table",
      "detail": "Instead of computing decimals `(7/12)` & `(5/12)` inside logs, computing `log₂(12) - (7 log₂(7) + 5 log₂(5))/12 = 3.5850 - 31.425/12 = 0.9799` halved calculator keystrokes cleanly!"
    },
    {
      "location": "Python Engineering Bug Audit",
      "title": "Fixing `ValueError: math domain error` in `math.log2(0)`",
      "detail": "Student forgot `if count > 0` check on a pure child `[4, 0]`; skipping `0`-count entries prevented crash immediately."
    },
    {
      "location": "Kolkata FinTech Risk Modeling",
      "title": "Using `np.where(p > 0, p * np.log2(p), 0)` in Vectorized NumPy",
      "detail": "Notice beware `np.where(p > 0, ..., 0)`! In NumPy eager evaluation evaluates BOTH branches FIRST (`raising RuntimeWarning: divide by zero encountered in log2` even inside ignored slots!)—filter `p = p[p > 0]` BEFORE passing into `np.log2`!"
    },
    {
      "location": "Calculator Survival Trick",
      "title": "Recovering Bits From Natural Log (`ln`) Output `0.673`",
      "detail": "`0.673 / 0.6931 = 0.971 bits` matches exact `log₂` formula to 3 decimals!"
    }
  ],
  "pitfalls": [
    "Using `np.where(p > 0, p * np.log2(p), 0)` without masking—NumPy STILL computes `np.log2(0)` eagerly (`-inf`) before masking (`emitting RuntimeWarning` or `NaN` inside `0 * -inf`)! Always slice `p = p[p > 0]` cleanly first!",
    "Forgetting the negative sign in `-Σ p log2(p)` and reporting negative entropy like `-0.971`!",
    "Mixing `ln` and `log2` mid-formula without dividing by `ln(2)` at the end!",
    "Using binary `-p log p - (1-p) log(1-p)` on 3+ classes (`misses 3rd class completely!`)."
  ],
  "bestPractices": [
    "Always slice `p = p[p > 0]` (`positive mask`) BEFORE calling `np.log2(p)`!",
    "Learn the super-clean positive integer formula `H = log2(N) - (1/N) * sum(n_c * log2(n_c))` for exams.",
    "Double check `sum(p_c) == 1.0` before computing logarithms.",
    "Verify `0 <= H <= log2(C)` at the bottom line of every hand calculation."
  ],
  "hintPrompt": "Check our `log₂(N) − (1/N)·Σ N_c log₂(N_c)` identity on `[6+, 4-]` (`N=10`): `log2(10) = 3.32193`, `6*log2(6) + 4*log2(4) = 15.5098 + 8.0000 = 23.5098`, `3.32193 - 2.35098 = 0.9710` bits exact!!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why does writing `np.sum(np.where(p > 0, -p * np.log2(p), 0))` STILL trigger a NumPy `RuntimeWarning` or `NaN` when `p = [1.0, 0.0]`?",
      "options": [
        {
          "label": "A",
          "text": "NumPy evaluates `-p * np.log2(p)` eagerly on ALL elements FIRST (`0.0 * -inf = NaN`) before `np.where` selects; filter `p = p[p > 0]` BEFORE `np.log2`!"
        },
        {
          "label": "B",
          "text": "`np.where` doesn't accept float arrays"
        },
        {
          "label": "C",
          "text": "`log2(1.0)` throws division error"
        },
        {
          "label": "D",
          "text": "Entropy requires base `e` in NumPy"
        }
      ],
      "correct": "A",
      "explanation": "Classic NumPy trap: slice non-zero probabilities `p = p[p > 0]` cleanly before computing logs!"
    },
    {
      "id": 2,
      "scenario": "Your scientific calculator lacks a `log₂` key (`only ln`), and `-Σ p_c · ln(p_c)` evaluates to `0.5623` nats. Convert that cleanly into **bits**!",
      "options": [
        {
          "label": "A",
          "text": "Divide by `ln(2) ≈ 0.69315`: `0.5623 / 0.69315 = 0.8113 bits`!"
        },
        {
          "label": "B",
          "text": "Multiply by `0.69315` (`0.3898 bits`)"
        },
        {
          "label": "C",
          "text": "Multiply by `2` (`1.1246 bits`)"
        },
        {
          "label": "D",
          "text": "Take `exp(0.5623)`"
        }
      ],
      "correct": "A",
      "explanation": "Change of base `log₂(x) = ln(x) / ln(2)` converts nats cleanly to bits."
    }
  ],
  "labFileName": "entropy_formula_lab.py",
  "teacherNote": "Master Entropy formula (Formal Equation • General C-Class Formula & Edge Mechanics) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic3 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic3;
