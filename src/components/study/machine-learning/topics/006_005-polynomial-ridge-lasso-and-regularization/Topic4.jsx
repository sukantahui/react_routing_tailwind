import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic4_files/polynomial_prediction_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Polynomial prediction",
  "badgeCategory": "Inference • Feature Alignment, Edge Extrapolation Hazards & Uncertainty Intervals",
  "heroSummary": "**Polynomial Prediction** evaluates `y_hat(x_new) = Phi(x_new) @ w_hat` on unseen query inputs. While accurate inside dense training regions (**Interpolation**), evaluating polynomial curves far outside **`[x_min, x_max]` (Extrapolation)** or forgetting exact **training scaler parameters** triggers catastrophic prediction spikes!",
  "kpis": [
    {
      "label": "Prediction Eq",
      "value": "Φ(x_new) · w",
      "sub": "Must reuse train scaler!"
    },
    {
      "label": "Inside [min, max]",
      "value": "Interpolation",
      "sub": "Tight low-error regime"
    },
    {
      "label": "Outside [min, max]",
      "value": "Extrapolation",
      "sub": "Dominated by w_d x^d"
    },
    {
      "label": "Safety Bound",
      "value": "Var(y_hat) ↑",
      "sub": "Prediction bands flare out"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Forward Prediction Flow on New Queries `x_new`",
      "body": "Predicting on unseen point `x_new` MUST mirror **100% of training feature transformations in identical sequence**: (1) expand `x_new -> phi(x_new)` at exact training `degree`; (2) normalize using saved training `(mu_train, std_train)` (**never re-fit scaler on `x_new`!**); (3) dot with learned `(w, b)` (`or call pipeline.predict(X_new)` cleanly!).",
      "bulletPoints": [
        "Calling `.fit_transform(X_test)` instead of `.transform(X_test)` scrambles feature scaling (`major silent bug!`).",
        "Predicting for 1 single sample `x_new = 5` MUST retain exact `[1, x, x^2, ...]` 2D array shape `(1, P)`.",
        "Check `x_new` sits inside `[x_train_min, x_train_max]` before trusting high-degree forecasts."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Polynomial Extrapolation Explodes Violently Outside Observed Range",
      "body": "For `x >> 1`, the highest-power monomial **`w_d x^d`** dwarfs EVERY lower power (`x^4` beats `x` by `1,000x` at `x = 10`!). Even a tiny estimation noise error `Δw_4 = +0.05` inside `[-2, +2]` turns into `+0.05 * 20^4 = +8,000` error at `x = 20`!! Furthermore, **prediction confidence bands widen quadratically/polynomially outside `[min, max]`**.",
      "bulletPoints": [
        "Standard prediction variance `sigma^2 * phi(x_new)^T (Phi^T Phi)^-1 phi(x_new)` flares rapidly near/beyond edges!",
        "Quadratic revenue fits flip downward (`negative predicted revenue!`) past peak vertex.",
        "Natural Cubic Splines force **linear tails (`zero 2nd derivative`)** beyond boundary knots cleanly solving this!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Safeguarding Polynomial Inference in Production Services",
      "body": "Guard live prediction pipelines with **3 concrete shields**: (1) Encapsulate everything cleanly in one `Pipeline`; (2) **Clip or flag out-of-range inputs** (`np.clip(x_new, x_min, x_max)` or log OOD domain alert when outside training percentiles); (3) **Prefer Regularized low-degree (`d <= 3`) or Splines** when future ranges extend outward!",
      "bulletPoints": [
        "OOD Alert checks: `is_ood = (x_new < x_min) | (x_new > x_max)`.",
        "Prediction standard error gives explicit uncertainty warning intervals for edge queries.",
        "Verify unit-test equivalence between manual `np.polyval` & sklearn `pipeline.predict`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Interpolation Safety vs. Extrapolation Abstention",
      "body": "Polynomial prediction excels strictly for **Interpolation inside `[x_min, x_max]`** (`e.g. sensor calibration curves across calibrated bounds 0°C..100°C, dose-response benchmarks`). Refuse raw high-degree extrapolation over multi-year time horizons where linear damping, growth saturation, or splines belong!",
      "bulletPoints": [
        "Calibrated lab instrument interpolation: ideal use case (`R^2 ~ 0.999`).",
        "20-year population/revenue trend forecasting with `d >= 3`: dangerous (`switch to Logistic S-curve / ARIMA / Prophet`).",
        "If extrapolating slightly, Ridge penalty dampens outer slope acceleration."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Suspension Bridge Inside Towers vs. Unanchored Overhang",
      "text": "Inside the two bridge towers (`[x_min, x_max]`), training anchors hold the curved cable rock-steady (`Interpolation`). Walk 100 meters off the unanchored end (`Extrapolation`) and a degree-5 cable whips straight down into the river!"
    },
    {
      "title": "Reusing the Exact Same Measuring Tape (`Train Scaler`)",
      "text": "If you trained weights measuring Height in Meters (`train scaler`) and then switch to measuring test Height in Inches (`re-fitting scaler on test`), predictions break even with perfect weights!"
    }
  ],
  "comparisonTable": {
    "title": "Interpolation vs. Extrapolation & Scaler Bug Matrix",
    "headers": [
      "Query Regime / Practice",
      "Behavior of Degree-4 Polynomial",
      "Recommended Action"
    ],
    "rows": [
      [
        "**Interpolation** (`x in [x_min, x_max]`)",
        "Stable low error, tight prediction band",
        "Predict confidently with CV-verified `d*`"
      ],
      [
        "**Near-Edge Extrapolation** (`10% past`)",
        "Rising prediction uncertainty (`bands widen`)",
        "Prefer **Ridge** penalty or **Natural Splines**"
      ],
      [
        "**Far Extrapolation** (`x = 2*x_max`)",
        "Dominated by `w_4 x^4` — **wildly inaccurate!**",
        "**Abstain / Clamp / Linear-tail Spline**"
      ],
      [
        "**Scaler Bug (`fit_transform` on test)**",
        "Completely corrupt predictions on single rows (`std=0 -> 0!`)",
        "Always call `.transform(X_test)` or single `Pipeline`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Interpolation",
      "definition": "Predicting target `y_hat` inside the convex bounding domain covered by training data.",
      "relevance": "Safe low-error polynomial regime."
    },
    {
      "term": "Extrapolation",
      "definition": "Predicting target `y_hat` outside training bounds (`x < x_min` or `x > x_max`).",
      "relevance": "Explodes like `x^d` for polynomials."
    },
    {
      "term": "OOD (Out-of-Distribution) Alert",
      "definition": "Guardrail detecting query inputs outside training feature bounds.",
      "relevance": "Protects production endpoints."
    },
    {
      "term": "Prediction Standard Error",
      "definition": "`sqrt(s^2 * (1 + phi_new^T (Phi^T Phi)^-1 phi_new))` measuring interval width around `y_hat`.",
      "relevance": "Grows sharply outside training interval."
    },
    {
      "term": "Natural Cubic Spline",
      "definition": "Piecewise cubic enforcing linear extrapolation tails (`zero curvature`) outside boundary knots.",
      "relevance": "Tames polynomial edge explosions."
    },
    {
      "term": "Single-Row Scaling Bug",
      "definition": "Calling `.fit_transform()` on `1` query sample (`mean = x -> z = 0` for every feature!!).",
      "relevance": "Catastrophic silent inference error."
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "Polynomial Inference Prediction Variance",
      "equation": "Var(y_hat(x_new)) = sigma^2 * phi(x_new)^T (Phi^T Phi)^(-1) phi(x_new)",
      "note": "Notice `phi(x_new)` scales as `x_new^d`, so `Var` scales as **`x_new^(2d)`** beyond bounds!"
    },
    {
      "name": "Horner's Rule for Numerically Accurate Evaluation",
      "equation": "w_0 + x*(w_1 + x*(w_2 + x*w_3))   [O(d) ops, avoids forming explicit huge powers!]",
      "note": "Clean O(d) polynomial inference used by `np.polyval` in embedded controllers."
    }
  ],
  "caseStudies": [
    {
      "domain": "True Growth `y = 2*x + 1 + noise` Predicted at `x = 10` After `d = 5` Fit on `[-2, +2]`",
      "title": "Interpolation MSE = `0.04` vs. Extrapolation Error = `> +1,500` at `x = 6`!",
      "detail": "Even though Degree 5 looks near-identical to `2x + 1` inside `[-2, +2]`, tiny `w_5 = +0.18` from sample noise predicts `0.18 * 6^5 = +1,400` instead of `13` at `x = 6`!",
      "outcome": "Proves visually why high-degree curves cannot extrapolate past domain endpoints."
    },
    {
      "domain": "Calling `fit_transform` Instead of `transform` on Batch of 1 Customer",
      "title": "Why `StandardScaler().fit_transform(X_one_row)` Returns All Zeros `0.0`!",
      "detail": "On 1 row, sample mean equals the input itself, so `(x - x) / std` turns every feature into `0.0` (`predicting constant intercept regardless of input!!`).",
      "outcome": "Always save `Pipeline` or use `.transform()` on test/production inputs."
    }
  ],
  "pitfalls": [
    "Calling `.fit_transform()` instead of `.transform()` on validation/test/production query inputs!",
    "Extrapolating a Degree-3/4 time-series curve far into the future without domain clamping or linear tail damping.",
    "Passing a flat 1D vector `[x, x^2]` without reshaping `(1, P)` or consistent polynomial feature column ordering."
  ],
  "bestPractices": [
    "Serialize the full `sklearn Pipeline` (`joblib` / ONNX) so polynomial expansion, scaling, and inference stay locked in sync.",
    "Log OOD alerts whenever query inputs exceed `[x_train_min, x_train_max]` bounds.",
    "Compute **Prediction Intervals** (`or compare d=1 vs d=3 divergence`) outside core domain to flag exploding extrapolation."
  ],
  "hintPrompt": "Notice in **Horner's Rule** vs naive power sums: `Var(y_hat)` grows as `x^(2d)` outside bounds! For `d = 4` evaluated at `x = 3*x_max`, by roughly what factor (`3^8`) can prediction variance grow?!",
  "diagnosticQuestions": [
    {
      "id": "reg4_q1",
      "scenario": "An engineer fits `Degree 6` polynomial on `x in [0, 5]` (`y ~ x`) getting `Test MSE = 0.02` inside `[0, 5]`. Why does predicting at `x = 12` fail violently (`prediction = -9,400` vs true `12`)?",
      "options": [
        {
          "label": "A",
          "text": "Spurious noise estimate in high-degree coefficient `w_6` multiplies `12^6 = 2,985,984` during out-of-range **extrapolation**"
        },
        {
          "label": "B",
          "text": "Because polynomials cannot evaluate positive numbers above `10`"
        },
        {
          "label": "C",
          "text": "Because `StandardScaler` turns `12` negative"
        },
        {
          "label": "D",
          "text": "Because `MSE = 0.02` is too low for interpolation"
        }
      ],
      "correct": "A",
      "explanation": "Outside `[0, 5]`, tiny random noise in `w_6` gets magnified millions of times by `x^6`!"
    },
    {
      "id": "reg4_q2",
      "scenario": "You serialize ONLY `ridge.coef_` and forget to save `StandardScaler()` from training, so you run `StandardScaler().fit_transform(single_test_row)` at inference time. What happens?",
      "options": [
        {
          "label": "A",
          "text": "Every feature scales to `0.0` (`x - mean(x) = 0`), causing the model to predict **constant intercept** for ALL incoming single requests!"
        },
        {
          "label": "B",
          "text": "Predictions match training accuracy identically"
        },
        {
          "label": "C",
          "text": "`StandardScaler` retrieves `X_train` mean automatically from weights"
        },
        {
          "label": "D",
          "text": "Weights double automatically"
        }
      ],
      "correct": "A",
      "explanation": "On a single sample, `(x - x) = 0` zeros out ALL features! Always persist the full Pipeline and call `.transform()` strictly."
    }
  ],
  "labFileName": "polynomial_prediction_lab.py",
  "teacherNote": "Demonstrate BOTH disasters right in NumPy (`fit_transform(X_test)` corruption + `x^6` tail rocket at `x = 4`) so students internalize **Interpolation Safety** and **Pipeline Serialization** permanently!"
};

export default function Topic4() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
