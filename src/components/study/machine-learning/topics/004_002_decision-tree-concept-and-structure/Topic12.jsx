import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic12_files/basic_pruning_concept_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Basic pruning concept",
  "badgeCategory": "Regularization • Pre-Pruning vs Cost-Complexity Post-Pruning",
  "heroSummary": "Pruning simplifies a Decision Tree by halting useless splits early (`Pre-Pruning`) OR trimming weak bottom sub-branches back into clean parent Leaves AFTER full growth (`Post-Pruning / ccp_alpha`), lifting unseen test accuracy while restoring concise rules.",
  "kpis": [
    {
      "label": "Goal",
      "value": "Cut Noise Branches",
      "sub": "Lower variance, sharper rules"
    },
    {
      "label": "Pre-Pruning",
      "value": "Stop During Growth",
      "sub": "max_depth, min_samples_leaf"
    },
    {
      "label": "Post-Pruning",
      "value": "Trim After Growth",
      "sub": "Cost-Complexity ccp_alpha"
    },
    {
      "label": "Cost Tradeoff",
      "value": "R(T) + α · |Leaves|",
      "sub": "Minimal Weakest-Link alpha"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Decision Tree Pruning?",
      "body": "Deliberately removing noisy bottom branches (turning an Internal Node + its redundant descendant leaves back into a single unified Leaf) so the model stops chasing rare exceptions."
    },
    {
      "heading": "Why Can Post-Pruning Outperform Pre-Pruning (`Horizon Effect Fix`)?",
      "body": "Strict early stopping (`Pre-Pruning`) can abort a subtle Depth-1 split prematurely (`Horizon Effect`), missing a crystal-clear Depth-2 `AND` rule underneath! Post-pruning grows full structure FIRST, then evaluates bottom-up whether each subtree genuinely pays for its leaf cost."
    },
    {
      "heading": "How Does Cost-Complexity Pruning (`ccp_alpha`) Decide What to Cut?",
      "body": "Minimizes penalized score `R_alpha(T) = R(T) + alpha * |T|` (`error + complexity penalty * leaf count`). As `alpha` rises from `0`, `Weakest-Link` subtrees yielding tiny impurity/error reduction per added leaf drop off cleanly one by one!"
    },
    {
      "heading": "When Should You Apply Pruning?",
      "body": "ALWAYS on standalone single Decision Trees before deployment—sweeping `ccp_alpha` (`cost_complexity_pruning_path`) against Cross-Validation to maximize unseen accuracy!"
    }
  ],
  "metaphors": [
    {
      "icon": "🌳",
      "title": "Gardeners Pruning Dead Twigs",
      "text": "Letting a mango tree sprout freely first shows which weak outer twigs bear no fruit—pruning dead twigs strengthens the main canopy (`higher unseen accuracy!`)."
    },
    {
      "icon": "💰",
      "title": "Renting Store Shelf Space (`alpha` Tax)",
      "text": "Think of `ccp_alpha` as a `'Complexity Tax'` charged per extra Leaf! If adding 3 extra leaves only saves 1 rare noisy error (`< alpha`), pay-to-stay fails and the branch prunes away!"
    },
    {
      "icon": "🔍",
      "title": "Bottom-Up Inspection Ladder",
      "text": "Pre-pruning closes doors blindly without looking inside; Post-pruning peeks inside every room, keeps the clean winners, and boards up only empty noise!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Pruning Strategy",
      "Mechanism",
      "Key Knobs (`sklearn`)",
      "Pros & Cons"
    ],
    "rows": [
      [
        "**Pre-Pruning** (`Early Stop`)",
        "Halt splits BEFORE growing children",
        "`max_depth`, `min_samples_leaf`, `min_impurity_decrease`",
        "Fastest training (`big datasets!`); subtle Horizon Effect risk"
      ],
      [
        "**Reduced-Error Post-Pruning**",
        "Collapse internal subtree if Val Error improves or ties",
        "Held-out pruning validation split",
        "Simple greedy backward pass; consumes extra holdout slice"
      ],
      [
        "**Cost-Complexity Post-Pruning (`CART ccp_alpha`)**",
        "Minimize `R(T) + alpha · |Leaves|` cleanly along weakest links",
        "`ccp_alpha` via `cost_complexity_pruning_path`",
        "Gold-standard single-tree method avoiding Horizon blindness!"
      ],
      [
        "Zero Pruning (`Baseline Default`)",
        "Grow cleanly down to `n=1` leaves",
        "`ccp_alpha=0.0, max_depth=None`",
        "Severe variance & memorization on noisy tabular cohorts!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cost-Complexity Penalty (`R_α(T)`)",
      "definition": "`R(T) + α · |T|` balancing training impurity/misclassification error `R(T)` against number of leaves `|T|`.",
      "relevance": "Larger `alpha` produces progressively smaller pruned trees!"
    },
    {
      "term": "Effective Alpha (`α_eff`, Weakest Link)",
      "definition": "Exact threshold `α_eff = (R(node) - R(subtree)) / (|subtree_leaves| - 1)` where pruning that subtree breaks even!",
      "relevance": "Sorted sequence returned directly by `dt.cost_complexity_pruning_path(X, y)`!"
    },
    {
      "term": "Weakest-Link Chain",
      "definition": "Nested sequence of optimally pruned sub-trees generated cleanly as `alpha` sweeps from `0 -> infinity`.",
      "relevance": "Guarantees testing only meaningful candidate trees via CV!"
    },
    {
      "term": "Reduced-Error Pruning",
      "definition": "Simplest post-pruning method checking a held-out pruning set bottom-up and collapsing any split that doesn't improve validation accuracy.",
      "relevance": "Easy conceptual baseline for exams."
    }
  ],
  "studioMode": "overfit",
  "formulas": [
    {
      "name": "Penalized Cost-Complexity Objective",
      "equation": "R_α(T) = R(T) + α · |T|   (|T| = total terminal leaves)",
      "notes": "α = 0 allows maximum unpruned tree; large α collapses down to Root!"
    },
    {
      "name": "Critical Break-Even Pruning Alpha (Node t)",
      "equation": "α_eff(t) = [ R(t) − R(T_t) ] / ( |T_t| − 1 )",
      "notes": "R(t) = single leaf weighted error/impurity at t; R(T_t) = sum across subtree's |T_t| leaves."
    },
    {
      "name": "Pruning Decision Criterion",
      "equation": "Prune Subtree T_t cleanly  iff  α ≥ α_eff(t)",
      "notes": "Smallest α_eff breaks first (`Weakest Link`) as penalty rises!"
    },
    {
      "name": "Weighted Node Impurity Contribution",
      "equation": "R(t) = (N_t / N_total) · I(t)",
      "notes": "Remember node error is weighted by training population share `(N_t / N)`!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "Sweeping `cost_complexity_pruning_path` Over 150 Students",
      "detail": "Unpruned `alpha=0` hit `99%` Train / `71%` Val (`31 leaves`). Sweeping 12 weakest-link alphas via 5-fold CV selected `alpha=0.018` (`6 clean leaves`, `88.5% Val Acc!`)."
    },
    {
      "location": "Kolkata FinTech Loan Desk",
      "title": "Recovering Interaction Rule Killed by `min_impurity_decrease`",
      "detail": "Strict pre-pruning missed a joint `Debt + Guarantors` check at Depth 2; post-pruning `ccp_alpha` preserved that exact clean branch while removing 14 noisy outlier tails!"
    },
    {
      "location": "Shyamnagar Retail Pricing",
      "title": "Picking `1-Standard-Error` Simpler Tree (`1-SE Rule`)",
      "detail": "When `6-leaf (88.4%)` tied `11-leaf (88.7%)` within CV standard error, Breiman's `1-SE rule` chose the smaller `6-leaf` policy handbook!"
    },
    {
      "location": "Diagnostic Telemetry",
      "title": "Checking Why Maximum `ccp_alpha` Collapses to Stump/Root",
      "detail": "Final element of `pruning_path` sets `alpha` high enough to turn Root itself into a single Leaf (`trivial majority`)."
    }
  ],
  "pitfalls": [
    "Thinking `ccp_alpha` automatically stops when Validation accuracy drops (`wrong—YOU must sweep candidate alphas on Cross-Validation to pick optimal ccp_alpha!`).",
    "Forgetting `(N_t / N)` population share inside `R(t)` when computing manual `alpha_eff` (`using raw unweighted node Gini breaks pruning math!`).",
    "Using the EXACT `X_test` holdout split inside `cost_complexity_pruning_path` tuning (`use K-Fold CV on X_train only!`).",
    "Assuming `alpha=0.1` means `'drop 10% of leaves'`—scale depends on tree error/impurity range (`0.005 .. 0.05` often flips everything!)."
  ],
  "bestPractices": [
    "Compute `path = dt.cost_complexity_pruning_path(X_train, y_train)` to extract ONLY the exact finite `ccp_alphas` transition steps (`skip guessing random decimals!`).",
    "Always drop the final trivial `ccp_alphas[-1]` (Root-only degenerate 1-node tree) or inspect full curve cleanly via CV.",
    "Apply Breiman's `1-SE Rule` when choosing between near-tied CV validation scores (`pick smallest/simplest tree cleanly!`).",
    "Plot `Num_Leaves` & `CV_Accuracy` vs `ccp_alpha` to confirm crisp interpretability."
  ],
  "hintPrompt": "Check our formula `α_eff = (R(t) - R(T_t)) / (|T_t| - 1)`: notice if a parent has error `0.15` and splits into `4` leaves totaling `0.06` error, extra accuracy gain per added leaf (`4 - 1 = 3`) equals `(0.15 - 0.06) / 3 = 0.030`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "An Internal Node `t` holds weighted impurity `R(t) = 0.15`. Its subtree `T_t` contains `4` leaves whose total weighted impurity is `R(T_t) = 0.06`. Compute exact critical `α_eff` cleanly:",
      "options": [
        {
          "label": "A",
          "text": "`0.030` (`(0.15 - 0.06) / (4 - 1) = 0.09 / 3 = 0.030`) — prune cleanly whenever `ccp_alpha >= 0.030`!"
        },
        {
          "label": "B",
          "text": "`0.0225` (dividing by `4`)"
        },
        {
          "label": "C",
          "text": "`0.090`"
        },
        {
          "label": "D",
          "text": "`0.210`"
        }
      ],
      "correct": "A",
      "explanation": "Divides error reduction by `(|Leaves| - 1)` extra splits (`4 -> 1` drops 3 net leaves)."
    },
    {
      "id": 2,
      "scenario": "Why can **Post-Pruning** (`grow deep -> prune back`) discover accurate rules that strict **Pre-Pruning** misses?",
      "options": [
        {
          "label": "A",
          "text": "Pre-pruning stops early on weak Level-1 splits (`Horizon Effect`), whereas post-pruning inspects deeper interactions FIRST before trimming redundant parts!"
        },
        {
          "label": "B",
          "text": "Post-pruning applies StandardScaler cleanly"
        },
        {
          "label": "C",
          "text": "Pre-pruning disables Gini"
        },
        {
          "label": "D",
          "text": "Post-pruning runs infinitely deep without stopping"
        }
      ],
      "correct": "A",
      "explanation": "Full visibility bottom-up beats short-sighted greedy halts."
    }
  ],
  "labFileName": "basic_pruning_concept_lab.py",
  "teacherNote": "Focus carefully on Basic pruning concept (Regularization • Pre-Pruning vs Cost-Complexity Post-Pruning). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic12 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic12;
