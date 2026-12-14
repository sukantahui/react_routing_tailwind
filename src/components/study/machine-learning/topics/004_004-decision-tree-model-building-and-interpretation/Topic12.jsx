import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic12_files/coding_exercises_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Coding Exercises",
  "badgeCategory": "Hands-On Mastery • 4 Applied Production Engineering Drills",
  "heroSummary": "Put every concept into executable Python muscle memory with 4 clean coding drills: (1) Writing a zero-leakage stratified Pipeline prep helper, (2) Fitting & auditing `get_depth / get_n_leaves` invariants (`V == 2L - 1`), (3) Exporting tightened rules with Support/Confidence/Lift, and (4) Implementing `X_test` Permutation Importance cleanly from scratch!",
  "kpis": [
    {
      "label": "Drill 1: Safe Prep",
      "value": "Median Impute + LTI",
      "sub": "Strict Train-only statistics!"
    },
    {
      "label": "Drill 2: Tree Audit",
      "value": "V == 2L - 1, E == V - 1",
      "sub": "Verify tree invariants in code"
    },
    {
      "label": "Drill 3: Rule Lift",
      "value": "Support, Conf, Lift",
      "sub": "Exact rule quality reporting"
    },
    {
      "label": "Drill 4: Perm Test",
      "value": "Test-Set Shuffle Loop",
      "sub": "Expose dead columns cleanly!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Drill 1: Implement Train-Only Missing Value Imputation Without Test Leakage",
      "body": "Given `X_train` and `X_test` containing `np.nan`, write `impute_median_leakfree(X_tr, X_te)` computing medians ONLY over `X_tr` (`np.nanmedian`) and applying those exact frozen medians to fill both arrays!"
    },
    {
      "heading": "Drill 2: Write a Recursive Binary Tree Graph Auditor (`count_nodes_and_invariants`)",
      "body": "Traverse any trained `dict` tree and return `(total_nodes V, split_nodes S, leaf_nodes L, max_depth D)`—asserting `L == S + 1`, `V == 2*L - 1`, and `E == V - 1` automatically!"
    },
    {
      "heading": "Drill 3: Compute Per-Leaf Support, Confidence, & Baseline Lift Automatically",
      "body": "Collect training class counts landing inside each terminal leaf, calculate global class base rates, and print cleanly sorted policy rules (`Support %, Conf %, Lift x`)."
    },
    {
      "heading": "Drill 4: Implement Clean From-Scratch Test Permutation Importance Loop",
      "body": "For every column `j` in `X_test`, copy `X_test`, shuffle column `j` across `R=10` random trials, subtract mean shuffled test accuracy from baseline accuracy, and rank features cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧪",
      "title": "Four Unit Tests Every ML Engineer Should Write Once",
      "text": "Coding `impute_leakfree`, `audit_tree_invariants`, `rule_lift`, and `permutation_importance` by hand turns abstract sklearn black-boxes into crystal-clear transparent code!"
    },
    {
      "icon": "🛡️",
      "title": "Assertions Catch Silent Math Bugs Immediately",
      "text": "Asserting `V == 2*L - 1` & `sum(Supports) == 1.0` works like runtime seatbelts across custom ML helpers."
    },
    {
      "icon": "🃏",
      "title": "Zero External Libraries Needed",
      "text": "Notice all 4 production coding drills execute cleanly using pure NumPy + Python—transferable across interview whiteboards and live Jupyter environments alike!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Coding Drill",
      "Input",
      "Expected Return / Assertion",
      "Real Engineering Value"
    ],
    "rows": [
      [
        "Drill 1: Leak-Free Impute",
        "`X_tr (with NaNs), X_te`",
        "Train medians applied cleanly to both (`0 NaNs left!`)",
        "Eliminates train/test preprocessing leakage"
      ],
      [
        "Drill 2: Tree Graph Audit",
        "Fitted tree dictionary",
        "`L == S + 1`, `V == 2*L - 1`, `E == V - 1`",
        "Zero broken branch serialization guarantees"
      ],
      [
        "Drill 3: Rule Metrics",
        "Fitted leaves + `y_train`",
        "Sorted `(Support, Confidence, Lift)`",
        "Prevents deploying noisy `1/1` rules"
      ],
      [
        "Drill 4: Perm Importance",
        "Trained model + `X_te, y_te`",
        "Ranked mean accuracy drops (`R=10` trials)",
        "Separates true test drivers from junk columns!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Structural Assertion Guard (`assert`)",
      "definition": "Programmatic invariant verify checking `V == 2*L - 1` and `abs(sum(support) - 1.0) < 1e-9` right inside tests.",
      "relevance": "Catches subtle edge bugs automatically."
    },
    {
      "term": "Baseline Rate Normalization (`Lift`)",
      "definition": "Dividing rule confidence by `np.mean(y_train == target_cls)` dynamically.",
      "relevance": "Exposes trivial majority rules (`Lift ~ 1.0`)."
    },
    {
      "term": "In-Place Copy Shuffle Trap",
      "definition": "Writing `Xp = X_test` without `.copy()` in Python mutates `X_test` permanently across loops (`MUST call X_test.copy()` inside Permutation loops!!`).",
      "relevance": "Huge Python array reference bug!"
    },
    {
      "term": "NaN-Safe Median (`np.nanmedian`)",
      "definition": "Computes column medians ignoring missing entries cleanly (unlike `np.median` which emits `NaN` immediately if 1 `NaN` exists!).",
      "relevance": "Essential NumPy utility."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Drill 1: NumPy NaN-Safe Median Impute",
      "equation": "med_j = np.nanmedian(X_tr[:, j])   ⇒   fill np.isnan(X_te[:, j]) with med_j",
      "notes": "Watch out: plain `np.median()` returns NaN if ANY NaN sits inside column!"
    },
    {
      "name": "Drill 2: Binary Tree Assertions",
      "equation": "assert (L == S + 1) and (V == 2*L - 1) and (E == V - 1)",
      "notes": "Must hold true for every valid full binary tree!"
    },
    {
      "name": "Drill 3: Support & Lift Assertions",
      "equation": "assert abs(sum(supports) - 1.0) < 1e-9   |   Lift = Conf / Global_Rate",
      "notes": "Guarantees exhaustive coverage across leaves."
    },
    {
      "name": "Drill 4: Permutation Reference Copy Guard",
      "equation": "Xp = X_te.copy(); rng.shuffle(Xp[:, j])   (NEVER mutate original X_te!)",
      "notes": "Ensures columns 0..j-1 stay pristine when testing column j!"
    }
  ],
  "caseStudies": [
    {
      "location": "Interview Whiteboard Bug #1",
      "title": "Forgetting `Xp = X_te.copy()` Scrambled ALL Columns Progressively!",
      "detail": "Candidate shuffled `X_te[:, 0]` directly without `.copy()`; by column `3`, EVERY feature was scrambled so accuracy drops looked nonsensical—`.copy()` fixed it cleanly!"
    },
    {
      "location": "Interview Bug #2",
      "title": "Using `np.median` Instead of `np.nanmedian` Filled NaNs With `NaN`!",
      "detail": "`np.median([10, np.nan, 30])` returns `nan` cleanly; `np.nanmedian` returns `20.0` cleanly!"
    },
    {
      "location": "CI Unit Testing Trees",
      "title": "Running `assert sum(leaf_supports) == N_train` on Every Commit",
      "detail": "Caught boundary `<` vs `>` inequality gaps immediately during code review."
    },
    {
      "location": "Barrackpore Capstone Prep",
      "title": "Translating Pure NumPy Rules Into Micro-Service `if/else`",
      "detail": "Zero heavy ML runtime dependencies cleanly."
    }
  ],
  "pitfalls": [
    "Calling `Xp = X_te` (`alias reference!`) instead of `Xp = X_te.copy()` inside Permutation Importance loops—permanently corrupting `X_te` after feature `0`!",
    "Using `np.median()` instead of `np.nanmedian()` when training columns contain `NaN`s (`returns NaN everywhere!`).",
    "Running `rng.shuffle` on `X_train` instead of `X_test` in Drill 4 (`overfitting mask`).",
    "Skipping exact `1e-9` float tolerance when asserting `sum(supports) == 1.0` (`IEEE float sums like 0.9999999999999999 fail strict == 1.0!`)."
  ],
  "bestPractices": [
    "Always call `X_te.copy()` cleanly inside Permutation Importance shuffle trials.",
    "Always use `np.nanmedian` (`never np.median`) on columns containing missing values.",
    "Assert structural invariants (`L == S + 1`, `V == 2L - 1`, `abs(sum(supports) - 1.0) < 1e-9`) inside test checks.",
    "Execute `coding_exercises_lab.py` end-to-end confirming ALL `assert` guards pass cleanly!"
  ],
  "hintPrompt": "Watch out for the two classic Python coding bugs explicitly caught in Drill 1 & Drill 4: `np.median` returning `NaN` on missing arrays (`use np.nanmedian!`) and `Xp = X_te` mutating `X_te` in-place unless `.copy()` is called!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Inside a custom Permutation Importance loop `for j in range(d):`, a coder writes `Xp = X_test; np.random.shuffle(Xp[:, j])` (`omitting .copy()`). What devastating silent bug ruins features `j = 1..d-1`?",
      "options": [
        {
          "label": "A",
          "text": "`Xp` aliases `X_test` in memory! Shuffling `j=0` corrupts `X_test[:, 0]` permanently for ALL later features `1..d-1` (`always write Xp = X_test.copy()!`)."
        },
        {
          "label": "B",
          "text": "Python throws `ReadOnlyArrayError`"
        },
        {
          "label": "C",
          "text": "`np.random.shuffle` automatically copies NumPy arrays"
        },
        {
          "label": "D",
          "text": "Shuffles row indices instead of column `j`"
        }
      ],
      "correct": "A",
      "explanation": "In-place mutation without `.copy()` destroys cumulative test alignment cleanly!"
    },
    {
      "id": 2,
      "scenario": "Why does `np.median(np.array([10.0, np.nan, 30.0]))` fail to impute missing values whereas `np.nanmedian` works cleanly?",
      "options": [
        {
          "label": "A",
          "text": "`np.median` propagates `NaN` cleanly (`returning nan!`); **`np.nanmedian`** skips `NaN`s to return `20.0` cleanly!"
        },
        {
          "label": "B",
          "text": "`np.median` only accepts integers"
        },
        {
          "label": "C",
          "text": "`np.nanmedian` replaces missing entries directly in-place"
        },
        {
          "label": "D",
          "text": "Both return identical `20.0`"
        }
      ],
      "correct": "A",
      "explanation": "Use NaN-aware reductions (`nanmedian`, `nanmean`) on arrays containing missing entries."
    }
  ],
  "labFileName": "coding_exercises_lab.py"
};

export default function Topic12() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
