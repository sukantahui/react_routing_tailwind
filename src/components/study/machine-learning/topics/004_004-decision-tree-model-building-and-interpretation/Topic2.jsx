import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic2_files/model_fitting_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Model fitting",
  "badgeCategory": "Training API • Parameters, Fit Mechanics & Post-Fit Attributes",
  "heroSummary": "Calling `dt.fit(X_train, y_train)` executes top-down CART induction cleanly using your chosen criterion, seed, class weights, and regularization guards—populating inspectable post-fit attributes (`tree_`, `classes_`, `n_features_in_`, `feature_importances_`, `get_depth()`).",
  "kpis": [
    {
      "label": "Core Call",
      "value": "dt.fit(X_tr, y_tr)",
      "sub": "Mutates & returns fitted self"
    },
    {
      "label": "Complexity Knobs",
      "value": "depth, leaf, alpha",
      "sub": "Pre & Post regularizers"
    },
    {
      "label": "Post-Fit Inspection",
      "value": "tree_ & classes_",
      "sub": "Structural diagnostics"
    },
    {
      "label": "Determinism",
      "value": "random_state=42",
      "sub": "Locks equal-Gain ties"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens Inside `dt.fit(X_train, y_train)`?",
      "body": "Validates inputs (`shape, finite numeric/NaN handling`) -> counts distinct target labels (`dt.classes_`) -> computes sample weights (`if class_weight='balanced'`) -> constructs recursive CART binary `Tree` stored inside Cython structure `dt.tree_` -> normalizes `feature_importances_`!"
    },
    {
      "heading": "Why Does `random_state` Matter Inside `.fit()` Even Though CART Searches Greedily (`splitter='best'`)?",
      "body": "Whenever two candidate splits achieve **identical floating-point impurity reduction** (frequent with correlated twins or clean binary splits!), `sklearn` permutes column search order randomly per node (`using random_state`). Pinning `random_state=42` guarantees exact identical models across machines!"
    },
    {
      "heading": "How Do Fitted Attributes Differ (`Underscore _ Convention` in Sklearn)?",
      "body": "In scikit-learn, hyperparameters passed upfront (`max_depth, criterion, min_samples_leaf`) carry NO trailing underscore; **learned post-fit attributes** (`dt.classes_, dt.tree_, dt.feature_importances_, dt.n_features_in_`) end strictly with a trailing underscore `_`!"
    },
    {
      "heading": "When Should You Tune Fit Parameters Via Cross-Validation Instead of One Guess?",
      "body": "Always wrap `DecisionTreeClassifier(random_state=42)` inside `GridSearchCV` (`sweeping max_depth, min_samples_leaf, ccp_alpha`) on `X_train` before finalizing fit."
    }
  ],
  "metaphors": [
    {
      "icon": "⚙️",
      "title": "Instantiation = Blueprint Specs; `.fit()` = Constructing the Building",
      "text": "`DecisionTreeClassifier(max_depth=3)` merely writes architect constraints on paper; `.fit(X, y)` actually pours the data, runs Gini math, and builds `tree_`!"
    },
    {
      "icon": "🏷️",
      "title": "Sklearn Trailing Underscore Rule (`_`) = `'Learned From Data'`",
      "text": "Before calling `.fit()`, `dt.classes_` doesn't exist yet (`AttributeError: NotFittedError`); post-fit trailing underscores hold learned artifacts cleanly!"
    },
    {
      "icon": "🎲",
      "title": "Breaking TieVotes Cleanly With `random_state`",
      "text": "Even two Olympic runners crossing a digital finish line in exact `10.000s` tie require a coin-flip tie-breaker—`random_state` locks that flip reliably."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Component / Hyperparam",
      "Stage / Type",
      "Key Role During `.fit()`"
    ],
    "rows": [
      [
        "`criterion='gini' | 'entropy'`",
        "Init Hyperparam",
        "Selects purity formula driving split gains inside `.fit()`"
      ],
      [
        "`max_depth`, `min_samples_leaf`",
        "Pre-Prune Init",
        "Halts recursion mid-build before chasing noise"
      ],
      [
        "`ccp_alpha`",
        "Post-Prune Init",
        "Builds full tree first inside `.fit()`, then trims weakest links bottom-up!"
      ],
      [
        "`class_weight='balanced'`",
        "Imbalance Init",
        "Weights rare positive samples inversely to class frequency during impurity sums"
      ],
      [
        "`classes_`, `tree_`, `feature_importances_`",
        "Learned (`_` Suffix)",
        "Populated cleanly exclusively AFTER `.fit()` completes"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Trailing Underscore (`_`) Convention",
      "definition": "Scikit-learn API contract separating fitted learned parameters (`classes_`, `tree_`) from user configuration.",
      "relevance": "Checking hasattr(dt, 'tree_') detects whether model is fitted cleanly."
    },
    {
      "term": "`NotFittedError`",
      "definition": "Exception thrown if `.predict()`, `.score()`, or `.get_depth()` runs before `.fit()`.",
      "relevance": "Immediate diagnostic clue when pipelines forgot fitting."
    },
    {
      "term": "`splitter='best'` vs `'random'`",
      "definition": "`best` tests ALL candidate thresholds per node; `random` tries 1 random threshold per feature (`faster, injects variance diversity`).",
      "relevance": "Use `'best'` for single interpretable trees!"
    },
    {
      "term": "Idempotence of Calling `.fit()` Twice",
      "definition": "Calling `.fit(X_new, y_new)` again cleanly OVERWRITES prior learned `tree_` (`does NOT warm-start append leaves cleanly`).",
      "relevance": "Decision Trees are batch-trained from scratch each `.fit()`."
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Balanced Weight Calculation Inside `.fit()`",
      "equation": "weight_c = N_samples / ( N_classes · Count_c )",
      "notes": "Example (90 Neg, 10 Pos): Neg gets 100/(2*90)=0.56, Pos gets 100/(2*10)=5.00!"
    },
    {
      "name": "Checking Realized Complexity Post-Fit",
      "equation": "dt.get_depth() ≤ max_depth   AND   dt.get_n_leaves() ≤ max_leaf_nodes",
      "notes": "Inspect realized numbers right after calling `.fit()`!"
    },
    {
      "name": "Exact `ccp_alpha` Post-Fit Pass",
      "equation": ".fit() grows full tree FIRST  ⇒  prunes R(T) + α|T| bottom-up before returning!",
      "notes": "Handled seamlessly inside single `.fit()` call when `ccp_alpha > 0`."
    },
    {
      "name": "Fitted Node Array Sizes",
      "equation": "dt.tree_.node_count == dt.get_n_leaves() * 2 − 1   (binary full tree check!)",
      "notes": "Verifies internal structural storage consistency."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Class Lab",
      "title": "Two Identical Laptops Produced Slightly Different Roots!",
      "detail": "Two classmates ran `DecisionTreeClassifier()` WITHOUT `random_state` on tied perfect predictors—pinning `random_state=42` made every student match identically!"
    },
    {
      "location": "Kolkata FinTech Imbalance Fix",
      "title": "Turning `0%` Recall Into `86%` Recall via One Parameter",
      "detail": "Passing `class_weight='balanced'` right inside init let rare default borrowers influence Gini thresholds immediately inside `.fit()`."
    },
    {
      "location": "Memory/Shape Mismatch Bug",
      "title": "Passing 1D `X` (`shape (100,)`) Raised Clear `ValueError`",
      "detail": "Scikit-learn strictly expects 2D matrix `X (N, d)` paired with 1D vector `y (N,)`—fixed via `.values.reshape(-1, 1)` on single-feature stunts!"
    },
    {
      "location": "Calling `.fit()` Inside Wrong Loop",
      "title": "Accidental `.fit(X_test, y_test)` Erased Learned Train Tree!",
      "detail": "Student accidentally re-fitted on test set instead of scoring `dt.predict(X_test)`—always remember `.fit` builds, `.predict` uses!"
    }
  ],
  "pitfalls": [
    "Calling `.fit(X_test, y_test)` accidentally (`destroys & replaces trained model with test-memorized tree!!`).",
    "Passing a 1D list/Series `[75, 80, 60]` as `X` (`must pass 2D (N, 1) array`).",
    "Omitting `random_state` during reproducible tutorials (`causes tied splits to flip unpredictably across runs`).",
    "Expecting `warm_start=True` incremental growth cleanly (`DecisionTreeClassifier` overwrites from zero on new `.fit()`)."
  ],
  "bestPractices": [
    "Always inspect `dt.get_depth()`, `dt.get_n_leaves()`, and `dt.classes_` directly after `.fit(X_train, y_train)`.",
    "Wrap `.fit()` inside `GridSearchCV` or `cross_validate` to tune `max_depth`, `min_samples_leaf`, and `ccp_alpha` systematically.",
    "Verify `X_train` is strictly 2D `(N, d)` (`assert X_train.ndim == 2`) while `y_train` matches length `N`.",
    "Pin `random_state=42` across splitters & models everywhere."
  ],
  "hintPrompt": "Watch what happens in `model_fitting_lab.py` when `class_weight='balanced'` scales minority `DEFAULT` errors up `4.0x` cleanly inside weighted Gini sums during `.fit()`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why MUST you NEVER call `dt.fit(X_test, y_test)` before scoring `dt.score(X_test, y_test)`?",
      "options": [
        {
          "label": "A",
          "text": "`.fit()` completely **erases** the trained tree and builds a brand-new tree memorized on test data (`classic catastrophic leakage` — call `.predict(X_test)` / `.score(X_test, y_test)` only!)"
        },
        {
          "label": "B",
          "text": "`.fit(X_test)` boosts generalization speed cleanly"
        },
        {
          "label": "C",
          "text": "Appends extra leaves onto `X_train` model"
        },
        {
          "label": "D",
          "text": "Scikit-learn ignores 2nd `.fit()` call cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Every `.fit()` call resets `tree_` cleanly from scratch on its passed dataset."
    },
    {
      "id": 2,
      "scenario": "In scikit-learn, why does `dt.classes_` carry a trailing underscore `_` while `dt.max_depth` does NOT?",
      "options": [
        {
          "label": "A",
          "text": "Trailing `_` strictly marks **post-fit attributes learned from training data** (undefined until `.fit()` runs!), whereas `max_depth` is user config!"
        },
        {
          "label": "B",
          "text": "Underscores mark private deprecated variables to avoid"
        },
        {
          "label": "C",
          "text": "Only arrays end in underscore"
        },
        {
          "label": "D",
          "text": "No systematic distinction exists"
        }
      ],
      "correct": "A",
      "explanation": "Core scikit-learn estimator API naming rule."
    }
  ],
  "labFileName": "model_fitting_lab.py"
};

export default function Topic2() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
