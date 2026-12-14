import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic7_files/comparing_tree_depth_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Comparing tree depth",
  "badgeCategory": "Hyperparameter Tuning • Bias-Variance Sweep Across max_depth",
  "heroSummary": "Comparing `max_depth = 1..12` systematically via Validation Curves exposes exact transitions from **Underfitting (High Bias, flat low train & test)** through the **Sweet Spot (`depth 3–5`, max unseen accuracy & tight gap)** into **Overfitting (`train 99.8%` crashing test accuracy)**.",
  "kpis": [
    {
      "label": "Depth = 1 (Stump)",
      "value": "Underfit Bias",
      "sub": "Misses 2+ feature rules"
    },
    {
      "label": "Depth = 3..5",
      "value": "Sweet Spot Zone",
      "sub": "Peak unseen accuracy!"
    },
    {
      "label": "Depth = 10+",
      "value": "Overfit Variance",
      "sub": "Train 100%, Test collapses"
    },
    {
      "label": "Health Gap",
      "value": "|Train − Test| < 5%",
      "sub": "Monitor gap across folds"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Run a Controlled Depth Sweep Before Choosing a Final Tree?",
      "body": "Blindly picking `max_depth=3` or `None` ignores dataset geometry: clean 2D XOR needs `depth=2`, student cohorts peak around `depth=3–4`, while rich 25-feature medical cohorts may peak at `depth=5–6`. Validation Curves reveal exact dataset sweet spots objectively!"
    },
    {
      "heading": "How Do Train Accuracy, Validation Accuracy, and Leaf Count Move Across Depth?",
      "body": "As depth increases (`1 -> 12`), Training Accuracy climbs monotonically toward `100%`, Leaf count explodes exponentially (`2^D`), while Validation Accuracy traces an inverted **`U`/hill curve**—rising first as bias drops, peaking at sweet spot `D*`, then sinking as noise variance dominates!"
    },
    {
      "heading": "How Do You Break Ties When `depth=3` (`88.1%`) and `depth=4` (`88.3%`) Score Nearly Identically?",
      "body": "Compare `dt.get_n_leaves()` & `1-SE` CV spread! Picking shallow `depth=3` halves rule complexity and lowers deployment variance for practically zero accuracy difference."
    },
    {
      "heading": "When Is a Deep Tree (`depth >= 12`) Actually Acceptable?",
      "body": "Almost NEVER standalone on noisy data—strictly inside bagged **Random Forests** (`where 100+ bootstrapped trees average out jagged depth variance cleanly`) OR virtually noiseless exact lookup domains!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Inverted-U Sweet Spot Hill",
      "text": "Climb upward cleanly out of shallow Underfit valley (`d=1 -> d=3` gains real rules), pause cleanly right at the peak (`d=3`), and stop BEFORE sliding down Overfit cliff (`d=6 -> d=12`)!"
    },
    {
      "icon": "📊",
      "title": "Checking BOTH Train AND Test Bars Side-by-Side",
      "text": "Looking strictly at Training score is like grading a student only on yesterday's solved mock sheet (`always rises monotonically with depth`); pairing Train + Validation tells the real mastery story!"
    },
    {
      "icon": "📏",
      "title": "Rule Budget Doubling Tax",
      "text": "Going `d=3 -> d=8` expands max possible rules from `8` all the way to **`256`**—ask whether your domain genuinely holds `256` distinct behaviors!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Depth Setting",
      "Capacity (`2^D`)",
      "Train vs Test Pattern",
      "Avg Rows / Leaf",
      "Actionable Verdict"
    ],
    "rows": [
      [
        "`max_depth = 1` (Stump)",
        "2 leaves",
        "`73%` Train / `71%` Test",
        "`120+`",
        "Underfit! Cannot express `AND` combos -> increase depth"
      ],
      [
        "`max_depth = 3` (Tuned)",
        "8 leaves",
        "`89%` Train / `88%` Test",
        "`~34`",
        "**Sweet Spot!** Strong rules, minimal gap (`1%`)"
      ],
      [
        "`max_depth = 6`",
        "64 leaves",
        "`95%` Train / `82%` Test",
        "`~10`",
        "Diverging gap (`13%`): minor noise splits starting"
      ],
      [
        "`max_depth = 12 / None`",
        "4,096 leaves",
        "`99.8%` Train / `69%` Test",
        "`~3`",
        "Severe Overfit! Prune depth back down immediately!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Validation Curve",
      "definition": "Plot comparing Train Score vs Cross-Validated Score across increasing values of a complexity knob (`max_depth`).",
      "relevance": "Visual diagnosis distinguishing Bias from Variance."
    },
    {
      "term": "Generalization Gap (`Train - Val`)",
      "definition": "Excess optimism inside training accuracy caused by memorizing fold-specific patterns.",
      "relevance": "Widening gap cleanly alerts you past Sweet Spot."
    },
    {
      "term": "Inverted-U Peak (`D*`)",
      "definition": "Exact complexity point maximizing out-of-sample generalization.",
      "relevance": "Objective target when picking tree depth."
    },
    {
      "term": "Occam's Razor Depth Preference",
      "definition": "Selecting the shallowest depth achieving statistical equivalence to top CV accuracy.",
      "relevance": "Shorter rules generalize cleaner under production shift."
    }
  ],
  "studioMode": "depthCompare",
  "formulas": [
    {
      "name": "Balanced Leaf Capacity Scaling",
      "equation": "Max_Leaves(D) = 2^D   (D=3 → 8 leaves;  D=6 → 64;  D=10 → 1,024)",
      "notes": "Capacity doubles cleanly at every added layer!"
    },
    {
      "name": "Empirical Leaf Support Check",
      "equation": "Avg_Leaf_Support = N_train / dt.get_n_leaves()",
      "notes": "Watch drop sharply as depth grows (`> 20` healthy -> `< 5` risky!)."
    },
    {
      "name": "Depth Selection Criterion (`K-Fold CV`)",
      "equation": "D* = min { D : CV_Mean(D) ≥ max_k CV_Mean(k) − 1·SE }",
      "notes": "Breiman's 1-Standard-Error parsimony selection!"
    },
    {
      "name": "Gap Diagnostic Index",
      "equation": "Gap(D) = Acc_train(D) − Acc_val(D)",
      "notes": "Small constant gap (~1–3%) confirms healthy fit; >10–15% signals strong overfit."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Mock Predictor",
      "title": "Sweeping `max_depth = 1..10` Caught Stump & Deep Failures",
      "detail": "`d=1` (`72% val`) missed practical lab recovery completely; `d=3` peaked cleanly at **`88.5%`** with `6 leaves`; `d=9` hit `100%` train and crashed down to `70%` val!"
    },
    {
      "location": "Kolkata FinTech Credit Audit",
      "title": "Choosing `d=3` Over `d=5` Under 1-SE Parsimony",
      "detail": "Although `d=5` scored `0.15%` higher mean CV AUC (`89.25%` vs `89.10%`), `d=3` cut leaves `21 -> 7` cleanly inside `1 SE` noise band!"
    },
    {
      "location": "Shyamnagar Retail Inventory",
      "title": "Why `d=1` Won On Clean Single-Threshold Problem",
      "detail": "When only `Price <= ₹850` separated clearance goods from core, `d=1` tied `d=4` cleanly—confirming depth sweeps prevent unnecessary complexity!"
    },
    {
      "location": "Regression Depth Comparison",
      "title": "Comparing Step Smoothness vs Sawtooth Spikes",
      "detail": "Regression `R^2` on test dropped from `0.86` (`d=3`) down to `0.54` (`d=14`) due to extreme 1-house outlier spikes!"
    }
  ],
  "pitfalls": [
    "Tuning `max_depth` directly against final **`X_test`** repeated 15 times (`leaks X_test cleanly! Use K-Fold CV on X_train only!`).",
    "Assuming deeper trees ALWAYS have lower training error (`Wait: actually Train Accuracy is guaranteed monotonically non-decreasing wrt max_depth, ONLY Test drops!`).",
    "Comparing `d=1` vs `d=10` ONLY via overall Accuracy on imbalanced data (`compare ROC-AUC / F1 instead!`).",
    "Thinking `max_depth=None` is safe just because `N = 50,000` (`big datasets still grow huge overfit trees cleanly!`)."
  ],
  "bestPractices": [
    "Plot Train vs K-Fold Validation curves across `max_depth = 1..10` alongside `dt.get_n_leaves()`!",
    "Apply `1-SE Rule` when choosing between shallow simpler trees vs slightly noisier deeper peaks.",
    "Log both `Train - Val Gap` and `avg samples per leaf` in comparison tables cleanly.",
    "Keep final `X_test` untouched strictly for a single clean final benchmark after CV selects depth!"
  ],
  "hintPrompt": "Toggle between **`Shallow (d = 1)`**, **`Balanced Sweet Spot (d = 3)`**, and **`Unpruned Deep (d = 12)`** in the studio above—watch `Avg Rows / Leaf` crash from `120 -> 34 -> 3.2` while Unseen Test Accuracy peaks sharply at `d = 3`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Across `max_depth = [1, 2, 3, 5, 9]`, Validation Accuracy traces `[71%, 82%, 89%, 86%, 73%]` while Training Accuracy goes `[73%, 84%, 90%, 96%, 100%]`. Which depth generalizes best and WHY?",
      "options": [
        {
          "label": "A",
          "text": "**`max_depth = 3`** (`peaks Validation at 89% with tight 1% gap before deeper noise splits drag Val down!`)."
        },
        {
          "label": "B",
          "text": "`max_depth = 9` (`highest Train 100%!`)"
        },
        {
          "label": "C",
          "text": "`max_depth = 1` (`tightest 2% gap`)"
        },
        {
          "label": "D",
          "text": "`max_depth = 5`"
        }
      ],
      "correct": "A",
      "explanation": "Maximize held-out Validation generalization peak, balancing Bias (`d=1`) against Variance (`d=9`)."
    },
    {
      "id": 2,
      "scenario": "Why should depth sweeps (`max_depth = 1..10`) execute using **`K-Fold Cross-Validation on X_train`** rather than tweaking against final `X_test`?",
      "options": [
        {
          "label": "A",
          "text": "Repeatedly selecting hyperparameters on `X_test` leaks test information (`overfitting the test split cleanly!`); hold `X_test` untouched for honest final grading!"
        },
        {
          "label": "B",
          "text": "`X_test` doesn't accept `max_depth` loops"
        },
        {
          "label": "C",
          "text": "Cross-validation raises training error automatically"
        },
        {
          "label": "D",
          "text": "`K-Fold` scales features with StandardScaler"
        }
      ],
      "correct": "A",
      "explanation": "Clean ML separation: CV selects hyperparameters; `X_test` provides one unbiased final exam score."
    }
  ],
  "labFileName": "comparing_tree_depth_lab.py"
};

export default function Topic7() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
