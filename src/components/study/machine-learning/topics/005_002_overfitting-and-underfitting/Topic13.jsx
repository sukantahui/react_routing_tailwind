import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic13_files/worked_example_2_comparing_training_and_testing_accuracy_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import { questions } from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 2: Comparing training and testing accuracy",
  "badgeCategory": "Multi-Model Audit • Benchmarking 5 Candidate Models Side-by-Side",
  "heroSummary": "Worked Example 2 places five distinct model configurations side-by-side (`Dummy Majority`, `Underfit Stump`, `Sweet-Spot Constrained Tree`, `Overfit Unpruned Tree`, and `Leaky Pipeline Trap`) across Training Accuracy, 5-Fold CV Accuracy (`± Std`), and Sealed Test Accuracy—training sharp judgment in reading evaluation scoreboards!",
  "kpis": [
    {
      "label": "Model A (Dummy)",
      "value": "58% / 58%",
      "sub": "Baseline floor only"
    },
    {
      "label": "Model B (Stump)",
      "value": "68% / 67%",
      "sub": "High Bias Underfit"
    },
    {
      "label": "Model C (Tuned)",
      "value": "89% / 87%",
      "sub": "Winner: Clean Generalizer!"
    },
    {
      "label": "Model D (Unpruned)",
      "value": "100% / 72%",
      "sub": "High Variance Overfit!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does a Multi-Model Comparison Leaderboard Expose Instantly?",
      "body": "Putting all candidates onto ONE shared table (`Train Acc`, `CV Mean ± Std`, `Train-CV Gap`, `Complexity/Leaves`, `Sealed Test`) eliminates guesswork! You immediately see baseline lift (`C beats Dummy by +29%`), underfit stiffness (`B stalls low`), overfit mirage (`D hits 100% Train & crashes -28%`), and crisp stability (`C tightest Std`)."
    },
    {
      "heading": "Why Include BOTH `Dummy` Baseline AND Unpruned `Overfit` Probe on Every Real Benchmark Table?",
      "body": "Dummy tells you minimum trivial chance accuracy (`58%` if skewed!). Unpruned flexible probe previews whether deeper signal exists inside features—while your **Tuned Model** cleanly wins the highest **Validation / Test score**!"
    },
    {
      "heading": "How Do You Break Ties When Two Tuned Models Score Within 0.5% Test Accuracy?",
      "body": "Compare 1) **5-Fold CV `± Std`** (tighter variance wins!); 2) **Generalization Gap** (`smaller gap = cleaner generalization`); 3) **Complexity / Latency / Interpretability** (`6 leaves` wins over `90 leaves` at equal unseen accuracy!)."
    },
    {
      "heading": "When Must Every Algorithm Face Identical Random Partitions?",
      "body": "ALWAYS! Comparing `Model A` on split seed `1` against `Model B` on split seed `9` confounds model skill with split luck—lock shared CV folds & locked Test indices across the entire leaderboard cleanly."
    }
  ],
  "metaphors": [
    {
      "icon": "🏁",
      "title": "Five Cars Tested on One Identical Track",
      "text": "Testing 5 vehicles across identical practice laps (`Train`), cross-terrain folds (`CV Mean ± Std`), and final speed track (`Sealed Test`) exposes who cheats on smooth tarmac (`100% Train`) vs winning the real race (`87% Test`)!"
    },
    {
      "icon": "📋",
      "title": "Doctor's Triage Dashboard",
      "text": "Reading one number lies; reading `[Dummy, Train, CV ± Std, Gap, Leaves, Sealed Test]` diagnoses Underfit, Overfit, Healthy, or Leaky in one 3-second glance!"
    },
    {
      "icon": "🥇",
      "title": "Winning Criterion Is Unseen Validation/Test, NEVER Train",
      "text": "On the scoreboard, `Model D` holds the top *Training* trophy (`100%`), yet **loses badly** (`72% Test`)—`Model C` (`89% Train / 87% Test`) takes home the real trophy!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Candidate Model",
      "Train Acc",
      "5-Fold CV Mean ± Std",
      "Train–CV Gap",
      "Diagnosis / Rank"
    ],
    "rows": [
      [
        "Model A: Dummy Majority",
        "`~58%`",
        "`~58% ± 1.5%`",
        "`~0%`",
        "Sanity floor (Zero learning)"
      ],
      [
        "Model B: Depth-1 Stump",
        "`~68%`",
        "`~67% ± 2.1%`",
        "`~1%`",
        "Underfit (`+9% above Dummy, misses multi-rules`)"
      ],
      [
        "Model C: Tuned Depth-3 (`min_leaf=10`)",
        "`~89%`",
        "**`~87% ± 1.8%`**",
        "`~2%`",
        "**WINNER! Strong Generalization & Tight Parity**"
      ],
      [
        "Model D: Unpruned Depth-None",
        "`100%`",
        "`~73% ± 5.2%`",
        "`+27%`",
        "Overfit (`High variance + erratic Std`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Baseline Lift (`Score - Dummy`)",
      "definition": "Margin above trivial majority prediction on identical folds.",
      "relevance": "Proves non-trivial real statistical structure was learned."
    },
    {
      "term": "Multi-Model Leaderboard Discipline",
      "definition": "Evaluating baselines, linear, pruned tree, and ensemble variants over exact identical splits using uniform metrics.",
      "relevance": "Eliminates misleading selective cherry-picking."
    },
    {
      "term": "Variance Penalty Awareness",
      "definition": "Down-ranking models showing suspiciously massive Train–CV gaps (`>10%`) or erratic fold `± Std` during ties.",
      "relevance": "Prevents fragile deployment surprises."
    },
    {
      "term": "Paired Fold Ranking",
      "definition": "Checking how many of K folds `Model C` actually beat `Model D` (`e.g. 5/5 folds!`).",
      "relevance": "Far stronger proof than comparing single holdout points."
    }
  ],
  "studioMode": "treeDepth",
  "formulas": [
    {
      "name": "Triage Classification Rules (`Summary Table`)",
      "equation": "If Train - CV > 10% -> OVERFIT  |  If CV <= Baseline+10% & Gap <= 3% -> UNDERFIT  |  If CV High & Gap <= 5% -> WINNER!",
      "notes": "Rapid rule-of-thumb reading multi-model validation tables."
    },
    {
      "name": "Relative Error Reduction vs Baseline",
      "equation": "RER = (Err_Dummy - Err_Model) / Err_Dummy   (e.g. (42% - 13%) / 42% = 69% error cut!)",
      "notes": "Better intuition than raw `%` when baseline sits near `90%` (`90% -> 95%` cuts error in HALF = `50%` RER!)."
    },
    {
      "name": "Tie-Breaker Utility Score",
      "equation": "Select simplest candidate inside: [ Best_CV_Mean - Best_CV_SE ]",
      "notes": "Protects parsimony consistently across algorithms."
    },
    {
      "name": "Shared Split Seed Parity",
      "equation": "Folds(Model A) == Folds(Model B) == Folds(Model C) == Folds(Model D)",
      "notes": "Mandatory invariant for valid multi-model tables."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Loan Screening Sprint",
      "title": "Side-by-Side Table Revealed `5/5` Fold Wins Over Unpruned Tree",
      "detail": "Comparing 4 models on identical folds confirmed Tuned Depth-3 beat Unpruned CART on ALL 5 folds (`+14%` mean advantage, `3x` tighter std), winning instant stakeholder approval."
    },
    {
      "location": "Siliguri Energy Utility Benchmark",
      "title": "Relative Error Reduction (`90% -> 95% = 50% Fewer Outages Missed!`) Clarified Gains",
      "detail": "Framing improvement in RER rather than '+5%' showed executives cleanly that outages cut literally in half."
    },
    {
      "location": "Chennai Medical App Review",
      "title": "Unpruned `Train 100%` Candidate Blocked Despite Intern Hype",
      "detail": "Side-by-side table printed `+28%` gap alongside `±6%` CV std (`immediately blocking deployment over Tuned 88% candidate`)."
    },
    {
      "location": "Automated Leaderboard Script",
      "title": "Locked Shared `StratifiedKFold(5, seed=42)` Across 6 Estimators",
      "detail": "Prevented split noise from crowning wrong model on borderline datasets."
    }
  ],
  "pitfalls": [
    "Comparing Train Accuracy of `Model D` against Test Accuracy of `Model C` accidentally.",
    "Benchmarking `Dummy`, `Stump`, and `Tuned Tree` using *different* random train-test splits (`apples vs oranges`).",
    "Forgetting to unlock `X_test` strictly for the **final winning model** (`scoring all 20 candidates directly on X_test leaks model selection!`).",
    "Ignoring `Dummy` majority score (`e.g. bragging 91% Test accuracy when predicting all zeros already scores 90%!`)."
  ],
  "bestPractices": [
    "Always place `DummyClassifier` as Row 1 of every benchmark table.",
    "Include BOTH `Train Acc` AND `5-Fold CV Mean ± Std` (`plus Gap`) across identically fixed folds.",
    "Compute **Relative Error Reduction (`RER`)** alongside raw accuracy (`especially on skewed 90%+ targets`).",
    "Touch `Sealed X_test` **strictly ONCE** on your CV-selected champion (`printing Confusion Matrix cleanly too`)."
  ],
  "hintPrompt": "Inside the Depth Inspector below, compare all 4 rows side-by-side: `depth=1 (66% / 64.5%)` vs `depth=3 (88.5% / 87.0%)` vs `depth=None (100% / 71.5%)`—matching Worked Example 2's live Python leaderboard!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A leaderboard on an imbalanced (`88% Pass / 12% Fail`) dataset shows: `Dummy (Train 88%, CV 88%)`, `LogReg (Train 89%, CV 88.2%)`, `Tuned GBDT (Train 95%, CV 94.1% ± 0.8%)`. Calculate `LogReg` vs `GBDT` Relative Error Reduction (`RER`) vs `Dummy` (`12%` error rate):",
      "options": [
        {
          "label": "A",
          "text": "`LogReg` reduces error barely `~1.7%`; `Tuned GBDT` slashes error from `12% -> 5.9%` (**`~50.8%` Relative Error Reduction!**)"
        },
        {
          "label": "B",
          "text": "`LogReg` already achieves 89% proving strong generalization cleanly."
        },
        {
          "label": "C",
          "text": "`GBDT` is clearly overfitting because `95% > 94.1%`."
        },
        {
          "label": "D",
          "text": "`Dummy` should be deployed instead because its gap is `0%`."
        }
      ],
      "correct": "A",
      "explanation": "Relative Error Reduction exposes cleanly that `+6%` raw lift on an 88% baseline actually eliminates half of all mistakes!"
    },
    {
      "id": 2,
      "scenario": "Why MUST `Dummy`, `Stump`, `Tuned CART`, and `Unpruned CART` use the exact same fixed `StratifiedKFold(5, seed=42)` indices when generating comparison tables?",
      "options": [
        {
          "label": "A",
          "text": "So every model faces identical validation fold difficulties (`true apples-to-apples paired comparison without random split noise`)."
        },
        {
          "label": "B",
          "text": "Because NumPy forbids changing `random_state` across Python loops."
        },
        {
          "label": "C",
          "text": "To ensure `Dummy` scores 100% on Fold 1."
        },
        {
          "label": "D",
          "text": "Because identical folds allow `Model B` to inherit `Model A` weights cleanly."
        }
      ],
      "correct": "A",
      "explanation": "Shared fold partitions cancel dataset-draw difficulty differences cleanly across competing algorithms."
    }
  ],
  "labFileName": "worked_example_2_comparing_training_and_testing_accuracy_lab.py",
  "teacherNote": "Build this exact 4-row Leaderboard (`Dummy -> Rigid Simple -> Sweet-Spot Tuned -> Unconstrained Probe`) in every single notebook you ever write! Nothing exposes truth faster than seeing Train, CV Mean ± Std, Gap, and Dummy baseline lined up cleanly together."
};

export default function Topic13() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
