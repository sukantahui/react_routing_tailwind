import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic5_files/bias_and_variance_basic_idea_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Bias and variance (basic idea)",
  "badgeCategory": "Theoretical Pillar • Expected Error = Bias² + Variance + Noise",
  "heroSummary": "Every supervised estimator's unseen prediction error decomposes neatly into three pieces: Bias² (how far the *average* model misses true reality due to rigid assumptions), Variance (how wildly the model wobbles across different random training samples), and Irreducible Noise σ².",
  "kpis": [
    {
      "label": "Total Risk Formula",
      "value": "Bias² + Var + σ²",
      "sub": "Exact MSE decomposition"
    },
    {
      "label": "High Bias",
      "value": "Rigid & Off-Target",
      "sub": "Consistently misses curve"
    },
    {
      "label": "High Variance",
      "value": "Twitchy & Scattered",
      "sub": "Changes wildly per seed"
    },
    {
      "label": "Irreducible σ²",
      "value": "Natural Sensor Noise",
      "sub": "No ML algorithm clears it"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Do Bias and Variance Mean Intuitively Across Repeated Datasets?",
      "body": "Imagine drawing 50 independent random training samples D_1..D_50 from reality and training 50 clones f_1..f_50. **Bias** is how far their *ensemble average* prediction sits from true target `y_true(x)`. **Variance** measures how widely individual predictions f_1(x)..f_50(x) scatter around that average!"
    },
    {
      "heading": "Why Is There a Fundamental Tradeoff Between Bias and Variance?",
      "body": "Simple rigid hypotheses (`straight lines`, `high alpha`, `depth=1`) change very little across different datasets (`Low Variance`) yet systematically miss curves (`High Bias`). Flexible hypotheses (`Deg 9`, `deep trees`) track curves cleanly on average (`Low Bias`) yet bounce violently chasing each dataset's noise (`High Variance`)."
    },
    {
      "heading": "How Do Ensembles Break the Strict Single-Model Tradeoff?",
      "body": "**Bagging / Random Forests** train many low-bias deep trees across bootstrap resamples and AVERAGE them—preserving Low Bias while cutting Variance proportionally! **Boosting** starts from low-variance weak stumps (`high bias`) and adds targeted correction steps cutting Bias progressively."
    },
    {
      "heading": "When Must Engineers Measure Bias vs Variance Directly?",
      "body": "Every single time an error metric stalls short of your SLA—telling you immediately whether to **simplify/regularize (`cut Variance`)** OR **unlock richness/features (`cut Bias`)**!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Four Target-Board Dart Patterns",
      "text": "Low Bias + Low Var = dead-center tight cluster! High Bias + Low Var = tight group stamped off-center top-right! Low Bias + High Var = darts sprayed widely around bullseye!"
    },
    {
      "icon": "🛶",
      "title": "Cargo Ship vs Speedboat",
      "text": "Cargo ship barely turns on short waves (`Low Variance, misses rapid bends = High Bias`); nimble jet-ski turns sharply yet gets tossed by every splash (`Low Bias, High Variance`)."
    },
    {
      "icon": "🤝",
      "title": "Wisdom of 100 Independent Voters (`Bagging`)",
      "text": "Asking 100 slightly noisy experts and averaging their numeric guesses cancels personal quirks (`cuts Variance`) without dulling signal (`keeps Bias low`)!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Bias (`Underfit Driver`)",
      "Variance (`Overfit Driver`)",
      "Irreducible Noise (`σ²`)"
    ],
    "rows": [
      [
        "Core Question",
        "Does the *average* model hit true function `f(x)`?",
        "Do different training draws shift predictions wildly?",
        "How noisy is reality itself at fixed features `x`?"
      ],
      [
        "Effect of Complexity (+)",
        "Decreases cleanly (`flexible`)",
        "Increases rapidly (`chases jitter`)",
        "Unchanged completely (`constant floor`)"
      ],
      [
        "Effect of More Clean Data (+N)",
        "Unchanged (`same wrong shape`)",
        "Decreases cleanly (`1/N` smoothing)",
        "Unchanged completely (`constant floor`)"
      ],
      [
        "Ensemble Cure",
        "**Boosting** (`Gradient Boosting`)",
        "**Bagging** (`Random Forest`)",
        "Only better sensors / new features can lower!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Squared Bias (`[E[f_hat(x)] - f(x)]^2`)",
      "definition": "Squared discrepancy between expected model prediction over random training sets and the noiseless truth `f(x)`.",
      "relevance": "Measures structural inadequacy (how rigid/blind assumptions hurt fit)."
    },
    {
      "term": "Estimator Variance (`E[(f_hat(x) - E[f_hat(x)])^2]`)",
      "definition": "Expected squared fluctuation of predictions across distinct random training samples of fixed size `N`.",
      "relevance": "Measures hypersensitivity to noise & sample membership."
    },
    {
      "term": "Bagging vs Boosting Split",
      "definition": "Bagging averages independent high-capacity clones (`attacks Variance`); Boosting fits sequential small trees to residuals (`attacks Bias`).",
      "relevance": "Explains the two foundational pillars of tabular ensemble learning!"
    },
    {
      "term": "Irreducible Variance (`sigma^2`)",
      "definition": "Random variation inherent in observed `y = f(x) + eps` due to latent unobserved factors.",
      "relevance": "Prevents pointless tuning once test error matches Bayes floor."
    }
  ],
  "studioMode": "biasvar",
  "formulas": [
    {
      "name": "Exact Squared-Error Decomposition",
      "equation": "E_D[ (y - f_hat(x))^2 ] = ( E[f_hat(x)] - f(x) )^2 + E[ (f_hat(x) - E[f_hat(x)])^2 ] + sigma^2",
      "notes": "Algebraic identity expanding `(y - f + f - E[f_hat] + E[f_hat] - f_hat)^2` cleanly!"
    },
    {
      "name": "Shrinkage-Induced Bias vs Variance",
      "equation": "Mean_Estimator = (1 / K) * Sum f_hat_k  =>  Var(Mean) = (rho * sigma^2) + ((1 - rho)/K) * sigma^2",
      "notes": "Lowering correlation `rho` between bagged trees (`max_features='sqrt'`) slashes ensemble variance!"
    },
    {
      "name": "1-NN Expected Risk Formula",
      "equation": "E[Error_1NN] <= 2 * Error_Bayes   (even as N -> infinity!)",
      "notes": "Classic asymptotic Cover-Hart bound illustrating permanent Variance surcharge in `k=1`!"
    },
    {
      "name": "Complexity Sweep Identity",
      "equation": "As Complexity ↑ :   Bias² ↓   AND   Variance ↑   (until Balance Valley)",
      "notes": "Always verify BOTH directions around minimum test MSE!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Meteorological Forecast",
      "title": "50-Bootstrap Polynomial Simulation Exposed Deg 1 Bias vs Deg 7 Variance",
      "detail": "Across 50 fresh weather sample draws, Degree 1 clustered tightly yet missed afternoon storm curves (`Bias^2 = 0.42, Var = 0.02`); Degree 7 averaged dead-on truth (`Bias^2 = 0.01`) yet scattered `Var = 0.58`!"
    },
    {
      "location": "Bengaluru Fintech Credit Ensembles",
      "title": "Why Random Forest `n_estimators=200` Beat Single Depth-12 Tree",
      "detail": "Averaging 200 decorrelated deep trees dropped Variance by 72% while retaining deep interaction richness (`Bias^2` tiny!)."
    },
    {
      "location": "Gradient Boosting Early Stop Fix",
      "title": "Controlling Bias Reduction Without Variance Drift",
      "detail": "First 80 small trees drove Bias down nicely (`AUC 0.72 -> 0.89`); halting via Validation Early Stopping at tree #140 avoided late Variance rebound."
    },
    {
      "location": "Sensor Floor Calibration Study",
      "title": "Proving Residual `±0.5°C` Was Irreducible Sensor Noise",
      "detail": "Replicate identical thermometer calibrations bounced `±0.5°C`; team stopped tuning past `RMSE=0.51°C`, saving weeks of fruitless overfitting!"
    }
  ],
  "pitfalls": [
    "Thinking 'Bias' in Bias-Variance math refers exclusively to social/fairness bias (`distinct statistical meaning!`).",
    "Trying to reduce High Bias using Random Forest (`Bagging`) instead of richer depth/features or Boosting.",
    "Thinking Variance measures spread of the dataset `Var(y)` instead of spread of the **model's predictions `f_hat(x)` across training subsets**!",
    "Forgetting `Bias` is squared (`Bias^2`) inside MSE error sums—never add un-squared negative Bias directly to Variance!"
  ],
  "bestPractices": [
    "Run bootstrap/subsampling empirical experiments (`topic 5 lab!`) to directly *measure* `Bias²` vs `Variance` cleanly on synthetic or complex baselines.",
    "Attack High Variance using Regularization (`L2/alpha`), Bagging (`RandomForest`), Dropout, and larger `N`.",
    "Attack High Bias using Feature Engineering, Nonlinear bases/trees (`Boosting`), lower regularization, and full convergence.",
    "Keep `max_features='sqrt'` in Random Forests to decorrelate trees cleanly (`lowering rho` in variance equation!)."
  ],
  "hintPrompt": "Inside the interactive Bullseye Target Studio below, toggle all 4 quadrants (`Low Bias+Low Var`, `High Bias`, `High Variance`, `Worst`) and watch exact Bias², Variance, and Total Error bars update cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit 30 independent unpruned Decision Trees (`depth=None`) on 30 random 80% subsamples of training data, and examine their predictions for one test applicant: `[0.95, 0.10, 0.88, 0.15, 0.92, ...]`. Which error dominates?",
      "options": [
        {
          "label": "A",
          "text": "**High Variance**—individual predictions fluctuate wildly across slight training subset shifts (`ideal cure: Random Forest bagging or depth pruning!`)."
        },
        {
          "label": "B",
          "text": "**High Bias**—every tree emits identical stiff constant `0.40`."
        },
        {
          "label": "C",
          "text": "**Zero Irreducible Error** across the applicant pool."
        },
        {
          "label": "D",
          "text": "**Underfitting Stump** limiting complexity."
        }
      ],
      "correct": "A",
      "explanation": "Wild sensitivity of predictions to training sample membership directly defines High Variance."
    },
    {
      "id": 2,
      "scenario": "Which ensemble strategy primarily reduces **Bias** vs primarily reducing **Variance**?",
      "options": [
        {
          "label": "A",
          "text": "**Gradient Boosting** sequentially fits weak stumps primarily attacking **Bias**; **Bagging / Random Forest** averages deep trees primarily attacking **Variance**."
        },
        {
          "label": "B",
          "text": "Bagging attacks Bias while Boosting solely lowers Irreducible Noise `sigma^2`."
        },
        {
          "label": "C",
          "text": "Both strictly increase Bias and Variance simultaneously."
        },
        {
          "label": "D",
          "text": "Neither affects Bias or Variance."
        }
      ],
      "correct": "A",
      "explanation": "Sequential additive residual fitting reduces structural bias cleanly; parallel bootstrap averaging reduces estimator variance."
    }
  ],
  "labFileName": "bias_and_variance_basic_idea_lab.py",
  "teacherNote": "The target board (`Bias² = aim offset`, `Variance = scatter width`) is the clearest mental picture in all of Machine Learning! Whenever a model underperforms, draw the bullseye first and identify whether your shots are off-center (`Bias`) or wildly sprayed (`Variance`)."
};

export default function Topic5() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
