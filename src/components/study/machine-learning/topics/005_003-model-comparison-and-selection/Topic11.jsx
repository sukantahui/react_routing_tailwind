import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic11_files/worked_example_3_selecting_the_best_model_using_cross_validation_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 3: Selecting the best model using cross-validation",
  "badgeCategory": "Full Selection Engine • Nested Multi-Family Tuning, SLA Gate & Final Refit",
  "heroSummary": "Execute an end-to-end **Multi-Family Cross-Validation Selection Pipeline**: reserve a sealed 20% Test set, jointly tune hyperparameters inside 5-Fold Stratified CV across 3 distinct algorithm families (`Logistic C`, `KNN k`, `Decision Tree depth + min_leaf`), apply the **1-SE / Latency-Aware Selection Rule**, refit the winning recipe across 100% of `Train_Pool`, and certify ONCE on `X_test`!",
  "kpis": [
    {
      "label": "Stage 1",
      "value": "Tune Each Family",
      "sub": "Fair CVs per architecture"
    },
    {
      "label": "Stage 2",
      "value": "Multi-Metric Table",
      "sub": "CV ± Std, LogLoss, Latency"
    },
    {
      "label": "Stage 3",
      "value": "1-SE + SLA Decision",
      "sub": "Pick clean steady winner"
    },
    {
      "label": "Stage 4",
      "value": "Refit & Certify 1x",
      "sub": "Touch X_test once at end"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Selecting Across Tuned Families Harder Than Comparing Fixed Untuned Defaults?",
      "body": "Comparing *default* SVM vs *default* Random Forest vs *default* Logistic misleads badly whenever one default (`CART max_depth=None` or `KNN k=5`) mismatches dataset noise! Worked Example 3 first **optimizes each family fairly inside inner/shared CV**, then places each family's **best tuned representative** onto the championship comparison table!"
    },
    {
      "heading": "Why Apply the **1-Standard-Error Rule + Operational SLA Filter** Before Crowning the Winner?",
      "body": "Often two top families (`e.g. Tuned Random Forest / KNN 88.6%` vs `Tuned Logistic 88.1%`) tie well within `1 Standard Error` (`SE ≈ 1.4%`) across folds! Checking latency, fold `± Std`, and interpretability picks the simplest durable winner (`zero overfitting tax for a 0.5% CV coin flip!`)."
    },
    {
      "heading": "How Does Final Model Refit & Production Handoff Work Cleanly After Selection?",
      "body": "Once selection commits cleanly to `(Winning Family + Winning Hyperparameters)`, fit ONE fresh `Pipeline` across **100% of `X_train_pool`** (`zero Test data inside!`), evaluate **strictly once** on sealed `X_test` reporting exact `Accuracy, F1, Confusion Matrix, & Calibration`—ready to serialize cleanly via `joblib`!"
    },
    {
      "heading": "When Do You Upgrade This Worked Example Pattern Directly to `Nested CV`?",
      "body": "Keep Worked Example 3's **80% Inner CV Tuning + 20% Sealed `X_test`** whenever `N >= 400–500` (`fast, clear confusion matrix!`); switch to **5×4 Nested CV** whenever total rows shrink below `N < 200` where a 20% `X_test` (`40 rows`) is too tiny to trust alone."
    }
  ],
  "metaphors": [
    {
      "icon": "🏟️",
      "title": "Conference Playoffs -> Championship -> Official Trophy Exam",
      "text": "First each team (`Logistic, KNN, CART`) holds internal training-camp trials tuning its own best lineup (`inner CV search`) -> best lineups face off across shared CV criteria (`1-SE + SLA`) -> Champion steps onto sealed `X_test` Championship field once!"
    },
    {
      "icon": "⚖️",
      "title": "Don't Pay 10x Latency for a Tie Inside `1 Standard Error`",
      "text": "If `Model B (88.4%)` beats `Model A (88.0%)` inside `±1.5%` fold noise while running `50x slower`, Occam's `1-SE rule` awards the tie smoothly to clean steady `Model A`!"
    },
    {
      "icon": "📦",
      "title": "Freezing Recipe -> Full-Pool Refit -> Atomic Export",
      "text": "CV judges the recipe; after crowning recipe `(Tree depth=3, min_leaf=8)`, cook one fresh full batch over `100%` of `Train_Pool` before verifying sealed `X_test`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Stage in Selection Engine",
      "Key Action",
      "Leakage Guard",
      "Outcome"
    ],
    "rows": [
      [
        "1. Outer Lock",
        "Reserve 20% Stratified `X_test` upfront",
        "Zero reads of `X_test` inside Stages 2–3",
        "Pristine certification dataset"
      ],
      [
        "2. Per-Family CV Tuning",
        "Tune Logistic (`C`), KNN (`k`), CART (`depth, leaf`) on shared `5-Fold CV`",
        "Scalers fit per fold inside each candidate",
        "Fairly tuned top representative per family"
      ],
      [
        "3. Multi-Criteria Selection",
        "Evaluate `CV Mean ± Std`, `SE`, `Log-Loss`, & `Latency`; apply `1-SE rule`",
        "No Test peeking during tie-breaks",
        "Balanced principled Champion choice"
      ],
      [
        "4. Final Refit & Audit",
        "Refit Champion on 100% `Train_Pool` -> Score `X_test` **ONCE**",
        "Zero post-Test backtracking!",
        "Production-ready Pipeline + verified Confusion Matrix"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Per-Family Fairness Tuning",
      "definition": "Tuning key complexity parameters (`C`, `k`, `max_depth`) of EVERY algorithm family equally via CV before crowning any winner.",
      "relevance": "Eliminates comparing tuned RF against poorly configured Logistic/SVM."
    },
    {
      "term": "1-Standard-Error Parsimony Rule",
      "definition": "Let `best_score` have CV fold standard error `SE = Std / sqrt(K)`. Choose the simplest/fastest family achieving `score >= best_score - SE`.",
      "relevance": "Balances Occam's Razor systematically across families."
    },
    {
      "term": "Deployment Artifact Refit",
      "definition": "Retraining strictly the winning Pipeline recipe across ALL non-test rows (`Train_Pool`) prior to Test audit & saving.",
      "relevance": "Recovers the final `1/K` fold slice into final learned weights cleanly."
    },
    {
      "term": "Zero-Backtracking Certification",
      "definition": "Contract guaranteeing sealed `X_test` is unlocked strictly ONCE after winning model + params are finalized.",
      "relevance": "Eliminates test-set selection bias permanently."
    }
  ],
  "studioMode": "decision",
  "formulas": [
    {
      "name": "Cross-Validation Standard Error (`SE`)",
      "equation": "SE_best = Std_CV(best) / sqrt(K)    |    Tie-Zone = [ Mean_CV(best) - SE_best ,  Mean_CV(best) ]",
      "notes": "Any simpler/faster family inside `[best - SE, best]` ties statistically!"
    },
    {
      "name": "Multi-Family Fit Budget Accounting",
      "equation": "Total_CV_Fits = K * (|Grid_LR| + |Grid_KNN| + |Grid_CART|) + 1_final_refit",
      "notes": "Keeps full end-to-end tuning runtime bounded and transparent."
    },
    {
      "name": "Paired Statistical Check (`Winner vs #2`)",
      "equation": "Count Fold Wins (k/5) + Nadeau-Bengio t_corr across shared 5 folds",
      "notes": "Confirms consistent fold advantage rather than one outlier fold boost."
    },
    {
      "name": "Final Refit Consistency Check",
      "equation": "| Score_test(Champion) - Mean_CV(Champion) | <= 2 * SE_test   (Confirms clean transfer!)",
      "notes": "Sharp discrepancy triggers schema/drift audit immediately."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Origination Pipeline (`Worked Ex 3`)",
      "title": "1-SE Rule Chose Transparent `CART(D=3, L=10)` Inside Tie Noise Over Slow KNN",
      "detail": "Scaled KNN (`k=11`) scored `87.2% ± 1.9%` (`SE = 0.85%`), while Tuned CART (`D=3, L=10`) scored `86.9% ± 1.6%` (`within 0.3% < 0.85% SE!`)—1-SE selected auditable 6-rule CART (`and Test confirmed 87.5%!`)."
    },
    {
      "location": "Chennai Manufacturing Defect System",
      "title": "Per-Family Tuning Exposed Untuned `SVC` (`71% -> 91%`) Jumping to #1",
      "detail": "Out-of-the-box defaults had penalized SVC; tuning `(C, gamma)` symmetrically across all 3 families revealed SVC cleanly outperformed both Logistic & CART (`+5% F1` cleanly)."
    },
    {
      "location": "Bengaluru Credit Batch Engine",
      "title": "Nested Verification Confirmed Minimal Search Overfitting (`<0.4%`)",
      "detail": "Modest 5-candidate per-family grids paired with locked 20% Test kept Test parity within `0.3%` of inner CV."
    },
    {
      "location": "Automated `joblib` Serialization Gate",
      "title": "Refit on 100% `Train_Pool` Prior to `joblib.dump`",
      "detail": "Packaged final `StandardScaler + Winning Estimator` cleanly after logging sealed Test metrics once."
    }
  ],
  "pitfalls": [
    "Comparing **untuned default Logistic/KNN/CART** cleanly (`defaults favor whichever library default happens to match data scale!`).",
    "Picking a massive slow model purely over `+0.2%` noisy gain (`ignoring 1-SE standard error rule`).",
    "Forgetting to refit winning configuration across `100%` of `Train_Pool` (`shipping strictly Fold 4's 80%-trained model accidentally!`).",
    "Evaluating ALL 3 tuned champions directly on `X_test` to pick which one wins (`picks winner off Test, leaking selection!`)."
  ],
  "bestPractices": [
    "Always lock **20% Sealed `X_test`** FIRST before tuning any family.",
    "Tune every competing family symmetrically inside **shared identical `StratifiedKFold(5)` splits** wrapping per-family preprocessing Pipelines cleanly.",
    "Apply the **1-SE + Operational SLA Rule** across tuned family champions before touching `X_test`.",
    "Refit ONLY the final selected winner across **100% of `Train_Pool`**, then verify strictly ONCE on sealed `X_test`!"
  ],
  "hintPrompt": "Inside Topic 11's Production Decision Matrix below (`and Worked Ex 3's Python script`), watch how Per-Family CV Tuning + 1-SE Tie-Break + Operational SLA systematically crowns ONE verified winner without touching `X_test` prematurely!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Across `5-Fold CV`, `Tuned KNN (k=11)` scores `88.4% ± 2.0%` (`SE = 2.0 / sqrt(5) = 0.89%`, `14ms infer`), while `Tuned Logistic (C=1.0)` scores `87.9% ± 1.3%` (`0.02ms infer`, crisp linear odds). What does the **1-SE Rule** recommend?",
      "options": [
        {
          "label": "A",
          "text": "**Select `Tuned Logistic (C=1.0)`!** Because `88.4% - 87.9% = 0.5% < 0.89% SE` sits strictly inside statistical tie noise, `Logistic` gives faster `O(d)` inference, tighter fold std (`1.3%`), and transparent weights!"
        },
        {
          "label": "B",
          "text": "Always pick `KNN` strictly because `88.4 > 87.9` regardless of SE or latency."
        },
        {
          "label": "C",
          "text": "Evaluate both on `X_test` to break the `0.5%` tie cleanly."
        },
        {
          "label": "D",
          "text": "Pick `Dummy Majority` instead."
        }
      ],
      "correct": "A",
      "explanation": "The 1-Standard-Error rule systematically protects parsimony, latency, and variance against fold noise."
    },
    {
      "id": 2,
      "scenario": "Look at Stages 2–4 of Worked Example 3: why shouldn't you evaluate `Best_Logistic`, `Best_KNN`, and `Best_CART` **all three** on `X_test` before deciding which one to deploy?",
      "options": [
        {
          "label": "A",
          "text": "Because picking the winner directly using `X_test` transfers selection leakage onto `X_test` (`making Test accuracy optimistically biased!`). Final selection must rely strictly on CV / Val, touching `X_test` ONCE for certification!"
        },
        {
          "label": "B",
          "text": "Because `scikit-learn` wipes `X_test` after 1 `.score()` call."
        },
        {
          "label": "C",
          "text": "Because `X_test` lacks target labels `y_test`."
        },
        {
          "label": "D",
          "text": "Strictly to save 2 milliseconds of CPU runtime."
        }
      ],
      "correct": "A",
      "explanation": "One-shot certification keeps `X_test` purely independent of every selection choice."
    }
  ],
  "labFileName": "worked_example_3_selecting_the_best_model_using_cross_validation_lab.py",
  "teacherNote": "Worked Example 3 unites EVERYTHING in Segment 5 (`Validation + Bias-Variance Control + Multi-Family Tuning + 1-SE Selection + Sealed Single-Shot Certification`)! Follow these 4 exact phases on every real ML project and thesis."
};

export default function Topic11() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
