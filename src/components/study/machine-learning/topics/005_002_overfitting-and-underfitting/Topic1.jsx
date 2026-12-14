import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic1_files/overfitting_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Overfitting",
  "badgeCategory": "High Variance Failure • Memorizing Noise Instead of Signal",
  "heroSummary": "Overfitting occurs when a model's excess flexibility learns accidental random noise, outliers, and coincidental training artifacts in X_train—achieving sparkling near-100% Training Accuracy while failing sharply on unseen Test inputs.",
  "kpis": [
    {
      "label": "Symptom",
      "value": "Train >> Test",
      "sub": "99% Train vs 70% Test"
    },
    {
      "label": "Error Profile",
      "value": "High Variance",
      "sub": "Wild model swings per seed"
    },
    {
      "label": "Mechanism",
      "value": "Fits Sample Noise",
      "sub": "Interpolates random jitter"
    },
    {
      "label": "Fix Direction",
      "value": "Constrain & Regularize",
      "sub": "Prune, shrink, add rows"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Overfitting Technically?",
      "body": "An estimator `f_hat` overfits when alternative simpler hypothesis `f*` achieves **higher Training Error** yet **lower Unseen Expected Test Error**—meaning `f_hat` sacrificed true population signal chasing training sample noise."
    },
    {
      "heading": "Why Does Overfitting Happen So Easily in Modern Algorithms?",
      "body": "Decision Trees (`max_depth=None`), RBF SVMs (`high gamma`), `k=1` KNN, deep MLPs, and wide feature tables have vast parameter budgets capable of memorizing literally any random dataset (`even pure gibberish labels!`) right to 0 training error."
    },
    {
      "heading": "How Do We Spot Overfitting Immediately?",
      "body": "Compare `Score_train` side-by-side against `CV_val` / `X_test`: wide positive gap (`e.g. Train 99% vs CV 71%`), exploding L2 weight norms (`||w||` in polynomials), huge tree leaf count (`N_train / leaves < 5`), and erratic `± Std` across CV folds!"
    },
    {
      "heading": "When Is Overfitting Subtle Enough to Fool Engineers?",
      "body": "When Data Leakage (`global scaling/SMOTE/target proxy`) or repeated `X_test` peeking hides true test drop inside validation runs (`appearing healthy until live Monday launch!`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🦜",
      "title": "Memorizing Question Numbers Instead of Algebra",
      "text": "A student who memorizes 'Q1 answer is B, Q2 answer is C' gets 100% on homework (`Train`) yet fails completely when questions shuffle or numbers change on exam day (`Test`)!"
    },
    {
      "icon": "🌊",
      "title": "Chasing Every Wave Ripple vs Reading Tide",
      "text": "Drawing a zig-zag connecting every single raindrop splash ignores the smooth ocean tide underneath."
    },
    {
      "icon": "🧩",
      "title": "Custom Lock-Key Cut for One House Only",
      "text": "Overfitting files notches matching accidental rust dust inside yesterday's dataset—blocking clean new unseen keys tomorrow!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Signal",
      "Mild Healthy Fit",
      "Overfitted Model",
      "How to Verify Cleanly"
    ],
    "rows": [
      [
        "Train vs Val Accuracy",
        "Train 90% / Val 88% (Gap 2%)",
        "Train 99.8% / Val 71% (Gap 29%)",
        "Use `cross_validate(..., return_train_score=True)`"
      ],
      [
        "Coefficient Norm `||w||`",
        "Moderate bounded weights (`~2.5`)",
        "Huge offsetting `+/-` spikes (`~4,800`)",
        "Inspect `np.linalg.norm(model.coef_)`"
      ],
      [
        "Decision Tree Size",
        "Compact `depth=4, leaves=11`",
        "Bloated `depth=16, leaves=140`",
        "Check `N_train / dt.get_n_leaves()`"
      ],
      [
        "Boundary Geometry",
        "Smooth gentle regions",
        "Skinny needle stripes trapping singletons",
        "Inspect 2D mesh decision contours"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Noise Interpolation",
      "definition": "Forcing prediction curve/leaves cleanly through every training point including label errors and sensor static.",
      "relevance": "Core visual definition of extreme overfitting."
    },
    {
      "term": "Generalization Failure Gap",
      "definition": "Excess `(Train Accuracy - Test Accuracy)` caused by modeling random errors.",
      "relevance": "Directly quantifies how much fitted confidence is fake."
    },
    {
      "term": "Model Instability (High Variance)",
      "definition": "Swapping 10% of training rows flips overfit tree splits or spline wiggles drastically.",
      "relevance": "Measured clearly via high fold-to-fold CV `± Std`."
    },
    {
      "term": "Hyperparameter / Search Overfitting",
      "definition": "Over-tuning grids hundreds of times against one fixed small Validation slice.",
      "relevance": "Proves overfitting occurs at model-selection level too!"
    }
  ],
  "studioMode": "complexity",
  "formulas": [
    {
      "name": "Formal Statistical Definition (`Mitchell`)",
      "equation": "Exists f_simple ∈ H :  Error_train(f_over) < Error_train(f_simple)   YET   Error_true(f_over) > Error_true(f_simple)",
      "notes": "Overfitting specifically implies another valid simpler hypothesis outperforms on true unseen data!"
    },
    {
      "name": "Generalization Optimism Ratio (`RMSE`)",
      "equation": "Ratio = RMSE_test / RMSE_train   (Ratio >> 1.4 signals overfitting)",
      "notes": "At healthy calibration, `RMSE_test` exceeds `RMSE_train` modestly (~1.05x–1.15x)."
    },
    {
      "name": "Coefficient Blowup Warning",
      "equation": "||w||_2 >> 10^2   (under standardized features)",
      "notes": "Exploding weights mean collinear or high-degree features are fighting each other fitting noise."
    },
    {
      "name": "Rademacher Complexity Intuition",
      "equation": "Expected Correlation Fit to Random +/-1 Noise Signs",
      "notes": "An overfit class fits randomized coin-flip targets almost as well as real data!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Dynamic Pricing",
      "title": "Degree-8 Spline Exploded +/-300% Outside Weekday Hours",
      "detail": "Trained strictly on normal weekday traffic, Deg 8 curve memorized 2 noisy holiday orders and predicted negative prices on Sunday morning until capped to penalized Deg 2."
    },
    {
      "location": "Siliguri Medical Lab Classifier",
      "title": "Decision Tree `depth=None` Created 1-Patient ID Rules",
      "detail": "Leaving Patient Admission Minute untouched allowed unconstrained CART to memorize `AdmissionMinute == 42` for 100% Train / 63% Test; pruning to `depth=3` jumped Test to 86%!"
    },
    {
      "location": "Quantitative Algo-Trading Illusion",
      "title": "Backtest Overfit Across 50 Indicators",
      "detail": "Adding 50 technical indicators over 120 monthly trading days hit 96% in-sample Sharpe yet lost money live because 50 weights easily fit 120 noisy months!"
    },
    {
      "location": "Deep Net Memorization Proof (`Zhang et al.`)",
      "title": "Modern Nets Fit Completely Random Labels to 100%",
      "detail": "Even random scrambled image labels trained to exact 100% Train Accuracy (`0% generalization above chance`)—proving training loss alone NEVER validates deep networks!"
    }
  ],
  "pitfalls": [
    "Stopping debugging strictly because Training Accuracy crossed 99%.",
    "Evaluating overfitting WITHOUT keeping `X_test` genuinely isolated (`masking true overfit gap`).",
    "Adding MORE features or increasing `max_depth` when the model already shows `98% Train vs 72% Val` (`pushes variance even higher!`).",
    "Mistaking extreme coefficient spikes (`w = +8400, -8390`) for strong feature importance!"
  ],
  "bestPractices": [
    "Track BOTH Train and Validation/CV scores simultaneously every single run (`return_train_score=True`).",
    "Enforce structural complexity caps upfront (`max_depth=4`, `min_samples_leaf=10`, `alpha > 0`).",
    "Inspect model weights (`coef_`), tree leaves (`get_n_leaves()`), and CV `± Std`.",
    "Use Early Stopping + Dropout + L2 weight decay cleanly in gradient/neural training loops."
  ],
  "hintPrompt": "Inside the interactive studio below, compare `Deg 3 (True Signal)` vs `Deg 9 (Interpolator)`: notice how `Deg 9` scores 100% Training Accuracy while crashing to `68%` Unseen Test (`32% Overfit Gap!`).",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "By Tom Mitchell's classic formal definition, when does hypothesis `h` strictly **overfit** vs simply underperforming?",
      "options": [
        {
          "label": "A",
          "text": "When there exists another hypothesis `h'` whose **training error is higher** than `h`, yet `h'` achieves **lower true generalization error** over the full distribution!"
        },
        {
          "label": "B",
          "text": "Whenever training accuracy fails to reach 90%."
        },
        {
          "label": "C",
          "text": "Whenever test accuracy exceeds training accuracy slightly."
        },
        {
          "label": "D",
          "text": "Only when neural networks take > 100 epochs."
        }
      ],
      "correct": "A",
      "explanation": "Overfitting specifically identifies chasing extra training improvement at the expense of real out-of-sample error."
    },
    {
      "id": 2,
      "scenario": "Which concrete combination of evidence proves an unpruned Decision Tree is actively overfitting?",
      "options": [
        {
          "label": "A",
          "text": "`Train Acc = 99.8%`, `CV Val Acc = 71.5% ± 6.2%`, `N_train / n_leaves = 2.4`"
        },
        {
          "label": "B",
          "text": "`Train Acc = 64.0%`, `CV Val Acc = 63.2% ± 1.1%`, `n_leaves = 2`"
        },
        {
          "label": "C",
          "text": "`Train Acc = 89.2%`, `CV Val Acc = 88.4% ± 1.3%`, `n_leaves = 9`"
        },
        {
          "label": "D",
          "text": "`Train Acc = 51%`, `CV Val Acc = 50%`"
        }
      ],
      "correct": "A",
      "explanation": "Near-perfect training fit paired with weak unstable validation and tiny ~2-row leaves is textbook CART overfitting."
    }
  ],
  "labFileName": "overfitting_lab.py",
  "teacherNote": "Overfitting is silent seduction—your terminal flashes 99.8% accuracy and makes you feel like a genius right up until a real customer walks in! Always compare Train vs Unseen Validation immediately."
};

export default function Topic1() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
