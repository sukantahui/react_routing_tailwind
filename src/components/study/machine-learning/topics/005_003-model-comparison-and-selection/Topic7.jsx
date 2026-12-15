import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic7_files/basic_hyperparameter_tuning_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Basic hyperparameter tuning",
  "badgeCategory": "Systematic Search • Grid Search, Random Search, Log-Scales & Successive Halving",
  "heroSummary": "Effective hyperparameter tuning navigates parameter spaces smartly via Validation / Cross-Validation without wasting days on dead grids: **Grid Search** checks small discrete combos cleanly, **Random Search** discovers critical dimensions vastly faster on wider spaces (`Bergstra & Bengio`), **Logarithmic Grids** (`10^-3..10^+2`) explore multiplicative scales evenly, and **Halving Search** eliminates early losers rapidly!",
  "kpis": [
    {
      "label": "Grid Search",
      "value": "Exhaustive Cartesian",
      "sub": "Best for <= 2–3 tight knobs"
    },
    {
      "label": "Random Search",
      "value": "9x Better Coverage",
      "sub": "Explores every axis densely!"
    },
    {
      "label": "Scale Trick",
      "value": "Log-Uniform Grid",
      "sub": "For alpha, C, gamma, lr!"
    },
    {
      "label": "Speedup Tool",
      "value": "Halving Search",
      "sub": "Cuts runtime 5x–10x"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Does **Random Search** Outperform **Grid Search** on Most Multi-Parameter Tuning Budgets?",
      "body": "Usually only 1 or 2 hyperparameters (`e.g. learning_rate, alpha`) truly dominate validation accuracy while others barely budge scores (`Bergstra & Bengio 2012`)! In a `3×3 = 9` Grid, you waste all 9 fits testing only **3 distinct values** of the critical parameter; **9 Random draws** test **9 distinct values** of every parameter simultaneously (`dramatically higher chance of landing inside the sweet corridor!`)."
    },
    {
      "heading": "Why Must Knobs Like `alpha`, `C`, `gamma`, and `learning_rate` Be Searched on **Logarithmic** Scales?",
      "body": "Linear grids `[0.0, 1.0, 2.0, ..., 10.0]` ignore the entire active zone `[0.001, 0.01, 0.1, 1.0]`! Regularization & learning rates act multiplicatively—sample cleanly via powers of 10 (`logspace(-3, 2, 6)` -> `[0.001, 0.01, 0.1, 1.0, 10, 100]` or `loguniform(1e-4, 1e2)`)."
    },
    {
      "heading": "How Do Coarse-to-Fine Search & Successive Halving (`HalvingGridSearchCV`) Save Hours?",
      "body": "Instead of running 100 candidates across 100% of rows (`100 * 5 = 500` expensive fits), **Successive Halving** evaluates ALL candidates quickly on a cheap slice (`e.g. 15% rows or 20 trees`), drops the bottom 67%, doubles budget for survivors, and finishes top finalists across full 100% data!"
    },
    {
      "heading": "When Should You Still Use Grid Search Over Random Search (`or Optuna Bayesian`)?",
      "body": "Use **Grid Search** when tuning just **1–2 small discrete parameters** (`max_depth: [2,3,4,5,6]`, `k: [3,5,7,11,15]`); use **Random Search / Halving** for `3+` wide continuous knobs (`C, gamma, subsample, lr`); upgrade to **Bayesian (`Optuna / TPE`)** when every single evaluation costs minutes (`deep nets / huge GBDT`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🗺️",
      "title": "Stiff Chessboard (`Grid`) vs Staggered Exploration (`Random`)",
      "text": "Dropping 9 weather buoys strictly aligned along 3×3 rows only catches 3 longitudes; staggering 9 random buoys explores 9 distinct longitudes simultaneously (`missing zero narrow sweet spots!`)."
    },
    {
      "icon": "🔭",
      "title": "Wide Zoom -> Precision Zoom (`Coarse-to-Fine`)",
      "text": "First scan powers of 10 cleanly (`0.001, 0.01, 0.1, 1, 10, 100`); once `0.1` wins cleanly, zoom tightly around `[0.03, 0.06, 0.1, 0.2, 0.3]` (`never start fine-tuning 0.09 vs 0.10 before checking 100 vs 0.01!`)."
    },
    {
      "icon": "🏆",
      "title": "Tournament Elimination Bracket (`Successive Halving`)",
      "text": "Why force hopeless slow contenders (`alpha=1000`) through full 100%-data runs when 10% quick heats eliminate losers cleanly early?"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Tuning Method",
      "Compute Efficiency (`3+ Knobs`)",
      "Handles Mixed Continuous + Discrete?",
      "Ideal Use Case"
    ],
    "rows": [
      [
        "Manual Guess & Check",
        "Poor (Slow, unsystematic)",
        "Poor",
        "Quick Day-1 smoke intuition only (`3 tries max!`)"
      ],
      [
        "Grid Search (`GridSearchCV`)",
        "Exhaustive `N1 * N2 * N3 * K` (`scales poorly!`)",
        "Discrete lists only",
        "1–2 small discrete knobs (`max_depth, alpha log-grid`)"
      ],
      [
        "Random Search (`RandomizedSearchCV`)",
        "**High** (Fixed exact `n_iter * K` budget!)",
        "**Yes!** (`loguniform, randint`)",
        "3–6+ continuous/discrete knobs (`GBM, SVM, MLP`)"
      ],
      [
        "Halving / Bayesian (`Optuna / Halving`)",
        "**Highest** (Prunes weak trails / adapts via past runs)",
        "**Yes!**",
        "Heavy models where every fit takes seconds–minutes"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Log-Uniform / Geometric Grid",
      "definition": "Sampling across orders of magnitude cleanly (`[0.001, 0.01, 0.1, 1, 10]`) so every exponent decade earns equal attention.",
      "relevance": "Essential for `alpha`, `C`, `gamma`, `learning_rate`, `ccp_alpha`."
    },
    {
      "term": "Coarse-to-Fine Refinement",
      "definition": "Two-stage search sweeping wide log intervals first before focusing linear neighborhood refinements around best candidate.",
      "relevance": "Prevents landing at edge boundary caps silently (`e.g. C=10 highest tested!`)."
    },
    {
      "term": "Boundary-Hit Red Flag",
      "definition": "When winning `best_params_` lands squarely at the **highest or lowest edge** of your tested grid (`e.g. max_depth=6 in [2,4,6]`).",
      "relevance": "Always expand range cleanly past winning boundaries until optimum sits comfortably inside interior!"
    },
    {
      "term": "Total Fit Budget (`n_iter * K + 1`)",
      "definition": "Deterministic control over tuning wall-clock duration via `RandomizedSearchCV(n_iter=30, cv=5)` (`exact 151 fits!`).",
      "relevance": "Unlike Grid Search, adding extra parameters never explodes compute combinatorially!"
    }
  ],
  "studioMode": "tuning",
  "formulas": [
    {
      "name": "Grid Search Combinatorial Explosion",
      "equation": "Grid_Fits = K_folds * Prod_{j=1..m} |Grid_j|   (e.g. 5 params × 5 pts each = 3,125 × 5 = 15,625 fits!)",
      "notes": "Even 5 parameters at 5 ticks apiece hits 15,625 fits cleanly motivating Random Search!"
    },
    {
      "name": "Random Search Hit Probability Guarantee",
      "equation": "P(hitting top 5% zone in n draws) = 1 - (1 - 0.05)^n   (n=60 -> 95.4% guaranteed!)",
      "notes": "**Independent of total number of dimensions `m`!** Just `60` random samples finds top-5% performance with >95% probability!"
    },
    {
      "name": "Grid Parameter Routing Syntax (`Pipeline`)",
      "equation": "param_grid = { 'prep__num__imputer__strategy': [...], 'clf__max_depth': [3, 4, 5] }",
      "notes": "Arbitrarily deep nested Pipelines use `__` double underscores cleanly."
    },
    {
      "name": "Log-Space Grid Generator (`NumPy`)",
      "equation": "grid = np.logspace(-3, 2, 6)   ->   [ 0.001, 0.01, 0.1, 1.0, 10.0, 100.0 ]",
      "notes": "Always pair multiplicative scaling knobs cleanly with `logspace`."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Churn GBDT Tuning",
      "title": "60 Random Fits Beat a 1,000-Fit Grid in Half an Hour",
      "detail": "`learning_rate` + `max_depth` dominated validation; 60 randomized draws checked 60 unique learning rates (`hitting AUC 0.914 vs 0.903 on a sluggish 4×4×4×4 grid!`)."
    },
    {
      "location": "Pune Credit SVM Boundary Hit Fix",
      "title": "Expanding Edge Winner `C = 10` Unlocked True Peak at `C = 80`",
      "detail": "First grid checked `[0.1, 1, 10]`, landing right on boundary `10`; expanding `[10, 50, 100, 200]` found clean interior peak at `C = 80` (+3.5% Test F1)."
    },
    {
      "location": "Siliguri Linear Tuning Error",
      "title": "Linear `linspace(0.001, 100, 5)` Completely Skipped `[0.01, 0.1, 1.0]`!",
      "detail": "`[0.001, 25, 50, 75, 100]` skipped four orders of magnitude (`0.01..10`)—switching to `logspace(-3, 2, 6)` fixed accuracy instantly!"
    },
    {
      "location": "Bengaluru Hyper-Tuning Time Saver",
      "title": "`HalvingRandomSearchCV` Cut 4-Hour Search Down to 24 Minutes",
      "detail": "Eliminating weak configs at 20% sample budgets accelerated multi-model comparison across 5 algorithm families seamlessly."
    }
  ],
  "pitfalls": [
    "Using linear evenly spaced steps `[0, 25, 50, 75, 100]` instead of **`logspace` / `loguniform`** for `alpha, C, gamma, lr`!",
    "Leaving **`best_params_`** pinned right against an arbitrary edge of your search grid (`always expand beyond edge winners!`).",
    "Forgetting `random_state=42` inside `RandomizedSearchCV` (`making random draws non-reproducible`).",
    "Tuning a huge `1,000`-combination grid cleanly on flat CV WITHOUT verifying final winner strictly once on locked `X_test` (`risks grid overfit!`)."
  ],
  "bestPractices": [
    "Start with **wide log-scale sweeps (`logspace`)**, spot best region, then refine cleanly around that center (`Coarse-to-Fine`).",
    "Default to **`RandomizedSearchCV(n_iter=40..60)`** (`60` draws hits top 5% zone >95% regardless of parameter dimensions!) whenever `>= 3` parameters interact.",
    "Always inspect whether `best_params_` hit upper/lower grid boundaries—if yes, expand range cleanly!",
    "Check **2nd and 3rd best** CV candidates alongside `#1`: if #2 is noticeably simpler/less overfit within `1 SE`, pick #2!"
  ],
  "hintPrompt": "Inside the Search Efficiency Studio below, compare `Grid Search (3 × 3)` (`only 3 critical X values tested -> 0 hits!`) directly against `Random Search (9 Distinct Trials)` (`9 unique X tests -> hits optimal zone cleanly!`).",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "By Bergstra & Bengio's random-search theorem, if an unknown good configuration occupies `5%` volume along important hyperparameters, roughly how many **Random Search** draws guarantee **`>= 95%`** probability of landing inside that top `5%` region (`independent of total grid dimensionality!`)?",
      "options": [
        {
          "label": "A",
          "text": "**`60` random evaluations** (`since 1 - 0.95^60 ≈ 95.4%`—completely unaffected by irrelevant extra dimensions!)"
        },
        {
          "label": "B",
          "text": "`5,000` random evaluations minimum across 4 dimensions"
        },
        {
          "label": "C",
          "text": "`9` random evaluations always hit `95%`"
        },
        {
          "label": "D",
          "text": "Impossible without trying `10^4` Cartesian points"
        }
      ],
      "correct": "A",
      "explanation": "`1 - (1 - 0.05)^60 = 0.954` holds cleanly regardless of how many extra unimportant knobs sit beside key dimensions!"
    },
    {
      "id": 2,
      "scenario": "Why is `np.linspace(0.001, 100.0, 5)` a terrible search list for `LogisticRegression(C=...)` compared to `np.logspace(-3, 2, 6)`?",
      "options": [
        {
          "label": "A",
          "text": "`linspace` yields `[0.001, 25.0, 50.0, 75.0, 100.0]`, skipping `[0.01, 0.1, 1.0, 10.0]` completely—whereas `logspace` tests `[0.001, 0.01, 0.1, 1.0, 10.0, 100.0]` cleanly across every multiplicative decade!"
        },
        {
          "label": "B",
          "text": "Because `linspace` triggers floating-point zero crashes."
        },
        {
          "label": "C",
          "text": "Because `logspace` shrinks `X_train` logarithmically."
        },
        {
          "label": "D",
          "text": "Because `C` can only take powers of 10 in scikit-learn."
        }
      ],
      "correct": "A",
      "explanation": "Regularization & step-size hyperparameters operate across multiplicative orders of magnitude (`log-scale`)."
    }
  ],
  "labFileName": "basic_hyperparameter_tuning_lab.py",
  "teacherNote": "Never waste a whole afternoon staring at a 4,000-fit Cartesian grid! Scan wide **log-scales** first (`logspace`), deploy **60 Random draws** on `3+` interacting hyperparameters, expand if any winner hits a grid boundary edge, and audit your champion ONCE on locked `X_test`!"
};

export default function Topic7() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
