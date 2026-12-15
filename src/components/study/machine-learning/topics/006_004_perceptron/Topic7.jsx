import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic7_files/perceptron_learning_rule_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Perceptron learning rule",
  "badgeCategory": "Optimization • Error-Driven Update Δw = η(y - ŷ)x, Zero-Cost Correct Pass & Margin Proof",
  "heroSummary": "Rosenblatt's **Perceptron Learning Rule (`w <- w + η (y - ŷ) x`, `b <- b + η (y - ŷ)`)** is elegantly mistake-driven: whenever a sample classifies **correctly (`e = 0`)**, weights stay untouched; whenever it **misclassifies**, weights step proportionally to `η · x` directly toward fixing that specific error!",
  "kpis": [
    {
      "label": "Weight Update",
      "value": "Δw = η(y - ŷ)x",
      "sub": "Error-scaled input nudge"
    },
    {
      "label": "Bias Update",
      "value": "Δb = η(y - ŷ)",
      "sub": "Shifted by constant x₀ = 1"
    },
    {
      "label": "Correct Point",
      "value": "Δw = 0, Δb = 0",
      "sub": "No change when y == ŷ"
    },
    {
      "label": "Bipolar Form",
      "value": "w += η · y · x",
      "sub": "Triggered iff y·(w·x+b) <= 0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Algebraic Cases of the Perceptron Update Rule",
      "body": "Define prediction error `e = (y - ŷ)` for binary targets `{0, 1}`. Exactly **three outcomes** occur on every sample: **(1) Correct (`e = 0`) -> `Δw = 0, Δb = 0`**; **(2) False Negative (`y=1, ŷ=0 -> e=+1`) -> ADD `η x` (`pulls normal w toward x`)**; **(3) False Positive (`y=0, ŷ=1 -> e=-1`) -> SUBTRACT `η x` (`pushes w away from x`)**!",
      "bulletPoints": [
        "Correct classifications never disrupt already-working separations.",
        "False Negative (`e = +1`) boosts net score by `+η (||x||² + 1)` strictly upward!",
        "False Positive (`e = -1`) drops net score by `-η (||x||² + 1)` strictly downward!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Updating by `η · e · x` Guarantees Movement in the Right Direction",
      "body": "Plug updated weights **`w_new = w + η e x`** and **`b_new = b + η e`** right back into point `x`'s net input: **`z_new = (w + η e x)·x + (b + η e) = z_old + η e (||x||² + 1)`**! Because `(||x||² + 1) >= 1 > 0` ALWAYS, `z` strictly increases when `y = 1` (`e = +1`) and strictly decreases when `y = 0` (`e = -1`)!",
      "bulletPoints": [
        "Every mistake provably corrects `x` along the orthogonal gradient of Perceptron loss `max(0, -y z)`!",
        "Even if `x = 0`, `||0||^2 + 1 = 1 > 0` (`bias alone moves z monotonically cleanly!`).",
        "Foundation of **Novikoff's Finite-Mistake Proof**: inner product `w · w*` grows faster than `||w||^2`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Equivalent Binary `{0, 1}` vs. Bipolar `{-1, +1}` Rule Formulas",
      "body": "In `{0, 1}` code: `e = y - y_hat`, `w += eta * e * x`, `b += eta * e`. In `{-1, +1}` textbooks (`Rosenblatt / Novikoff`), a mistake means `y * (w·x + b) <= 0`, and updating uses **`w += eta * y * x`**, **`b += eta * y`**. Note `e = (+1 - (-1)) = +2` doubles step magnitude unless halved into `y` (`identical geometric update up to scale 2!`).",
      "bulletPoints": [
        "Note `||w||` scales proportionally with `η` when starting from `w = 0, b = 0`!",
        "Wait: **Surprise Theorem!** Starting from `w = 0, b = 0`, changing learning rate `η` (`0.01 vs 1.0`) scales `(w, b)` identically without changing mistake sequence or step decisions AT ALL!!",
        "`η` ONLY matters relative to nonzero initial weights or regularized/decay variants."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Standard Perceptron Learning Rule Stops vs. Fails",
      "body": "Whenever training classes are **linearly separable**, the Perceptron learning rule is **mathematically guaranteed to converge to 0 errors** in finite updates. Whenever classes **overlap or follow non-linear XOR**, updates oscillate perpetually unless stopped via `max_iter` / Averaged Perceptron!",
      "bulletPoints": [
        "Always cap epochs (`max_iter`) on noisy real-world tabular datasets.",
        "Pocket Algorithm / Averaged Perceptron remembers the lowest-error weights seen so far.",
        "Switch to Hinge (`LinearSVC`) or Log-Loss (`LogisticRegression`) for soft overlapping noise."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Hinge Pivoting Away from Bumped Obstacles",
      "text": "Think of vector `w` as a weathervane arrow: if a red dot (`0`) gets bumped onto the `1` side (`e = -1`), you push the vane slightly away from that red dot (`-η x`); if a green dot (`1`) misses (`e = +1`), you pull the vane toward it (`+η x`)!"
    },
    {
      "title": "Zero-Friction Silence When Satisfied",
      "text": "Unlike Logistic Regression (`which keeps nudging points slightly forever to push sigmoid closer to 1.000`), Perceptron sleeps peacefully once `e = 0`—zero extra work on safe points!"
    }
  ],
  "comparisonTable": {
    "title": "Perceptron Update Cases & Score Impact (`z_new = z_old + η·e·(||x||² + 1)`)",
    "headers": [
      "True Label `y`",
      "Pred `ŷ`",
      "Error `e = y - ŷ`",
      "Weight Delta `Δw`",
      "Score Change `Δz` on Same Point"
    ],
    "rows": [
      [
        "`1`",
        "`1`",
        "`0` (Correct)",
        "`0`",
        "`0` (Untouched)"
      ],
      [
        "`0`",
        "`0`",
        "`0` (Correct)",
        "`0`",
        "`0` (Untouched)"
      ],
      [
        "`1`",
        "`0`",
        "`+1` (False Neg)",
        "`+η · x` (`pulls w toward x`)",
        "`+η (||x||² + 1) > 0` (`pushes score UP`)"
      ],
      [
        "`0`",
        "`1`",
        "`-1` (False Pos)",
        "`-η · x` (`pushes w away`)",
        "`-η (||x||² + 1) < 0` (`pushes score DOWN`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Perceptron Learning Rule",
      "definition": "Online mistake rule `w <- w + η(y - ŷ)x, b <- b + η(y - ŷ)`.",
      "relevance": "Core iterative weight solver."
    },
    {
      "term": "Learning Rate (`η`)",
      "definition": "Positive scalar multiplier controlling update step magnitude.",
      "relevance": "Scales perturbation strength."
    },
    {
      "term": "Mistake Bound",
      "definition": "Maximum errors `(R / γ)^2` guaranteed under linear separability (`Novikoff`).",
      "relevance": "Proves finite convergence speed."
    },
    {
      "term": "Pocket Algorithm",
      "definition": "Variant storing the best (`lowest error`) weights seen so far when data overlaps noisily.",
      "relevance": "Tames non-separable oscillation."
    },
    {
      "term": "Widrow-Hoff Delta Rule",
      "definition": "Pre-step MSE gradient update `η(y - z)x` (`continuous Adaline update even when y == ŷ`).",
      "relevance": "Contrast with hard-step Perceptron."
    },
    {
      "term": "Scale Invariance of η",
      "definition": "Starting from `w=0, b=0`, any `η > 0` traces identical predicted paths up to constant scale.",
      "relevance": "Fascinating zero-init theorem!"
    }
  ],
  "studioMode": "update",
  "formulas": [
    {
      "name": "Exact Net Score Improvement Theorem",
      "equation": "z_new(x) - z_old(x) = (w + eta*e*x)^T x + (b + eta*e) - (w^T x + b) = eta * e * (||x||^2 + 1)",
      "note": "Sign of `Δz` ALWAYS equals sign of error `e` strictly because `||x||^2 + 1 >= 1`!"
    },
    {
      "name": "Perceptron Criterion Subgradient Form",
      "equation": "L_perc(w, b) = sum_{mistake i} -y_i (w^T x_i + b)   ==>   -grad_w L_i = y_i x_i  (y_i in {-1, +1})",
      "note": "Stochastic subgradient descent on piecewise linear Perceptron loss yields Rosenblatt's exact rule!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Surprising Zero-Init Learning Rate Proof (`η = 0.01 vs 5.0`)",
      "title": "Why `η` Often Makes Zero Accuracy Difference When Starting from Zero!",
      "detail": "Starting at `w = 0, b = 0`, every weight after `k` updates equals `η * sum(e_t x_t)`. Because decision sign `(z >= 0)` ignores positive scalar multiplier `η`, both runs make identical mistakes on identical indices!",
      "outcome": "Only nonzero initial weights or shuffled epochs alter trajectory under `η` swaps."
    },
    {
      "domain": "Comparing Delta Rule vs. Perceptron Rule",
      "title": "Continuous Error `(y - z)` vs. Hard Discrete `(y - ŷ)`",
      "detail": "Even when `z = +0.1` already predicts `ŷ = 1` correctly (`y = 1`), Widrow-Hoff continues nudging `z` closer to `1.0`, whereas Rosenblatt stays idle at `Δw = 0`.",
      "outcome": "Adaline achieves smoother least-squares regression positioning inside dense noise."
    }
  ],
  "pitfalls": [
    "Updating weights on **every sample** instead of only mistakes (`accidentally writing Δw = η * y * x without checking e != 0` pushes correctly classified points wildly off-margin!).",
    "Flipping `(y - ŷ)` backward into `(ŷ - y)`—reversing signs causes errors to **explode directly away** from convergence!",
    "Omitting bias update `b += η * e` while updating `w += η * e * x`."
  ],
  "bestPractices": [
    "Double-check error order strictly: **`Target MINUS Prediction (y - ŷ)`** (`so y=1, ŷ=0 yields POSITIVE +1 pushing score UP!`).",
    "Inspect mistake count at end of every epoch; exit immediately once `epoch_errors == 0` (`early clean convergence`).",
    "Use **Pocket Algorithm** (`best_w, best_b` tracking minimum epoch mistakes) if dataset noise breaks exact separability."
  ],
  "hintPrompt": "Notice in the interactive **Weight Update Studio** above: when `x = (0, 0)` predicted `1` (`should be 0`), why did `b` drop `-0.2` while `w` stayed `[0.0, 0.0]`?",
  "diagnosticQuestions": [
    {
      "id": "perc7_q1",
      "scenario": "Suppose a Perceptron currently sits at `w = [1.0, 2.0], b = -1.0`. Point `x = [2.0, -1.0]` with true label `y = 1` evaluates to `z = 2 - 2 - 1 = -1.0` (`ŷ = 0`). With `η = 0.5`, what are `[w_new, b_new]`?",
      "options": [
        {
          "label": "A",
          "text": "`w_new = [2.0, 1.5], b_new = -0.5` (`e = +1`, added `0.5 * [2, -1]` & `+0.5`)"
        },
        {
          "label": "B",
          "text": "`w_new = [0.0, 2.5], b_new = -1.5` (subtracted gradient)"
        },
        {
          "label": "C",
          "text": "`w_new = [1.0, 2.0], b_new = -1.0` (no change)"
        },
        {
          "label": "D",
          "text": "`w_new = [1.5, 1.5], b_new = -1.0`"
        }
      ],
      "correct": "A",
      "explanation": "`e = 1 - 0 = +1`. `Δw = 0.5 * 1 * [2, -1] = [1.0, -0.5] -> w_new = [2.0, 1.5]`; `b_new = -1.0 + 0.5 = -0.5`."
    },
    {
      "id": "perc7_q2",
      "scenario": "If you accidentally swap `(y - ŷ)` into `(ŷ - y)`, what happens to `z_new(x)` after updating on a misclassified `y = 1` sample?",
      "options": [
        {
          "label": "A",
          "text": "`z_new(x)` moves FURTHER NEGATIVE (`-η(||x||² + 1)`), actively making the error WORSE"
        },
        {
          "label": "B",
          "text": "Convergence runs twice as fast"
        },
        {
          "label": "C",
          "text": "Weights freeze at zero"
        },
        {
          "label": "D",
          "text": "Only bias swaps sign cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Reversing sign runs gradient ASCENT on error instead of descent, pushing misclassified points deeper into wrong predictions."
    }
  ],
  "labFileName": "perceptron_learning_rule_lab.py",
  "teacherNote": "Have every student derive **`z_new - z_old = η e (||x||² + 1)`** once by hand! That two-line proof reveals immediately why **`(y - ŷ)`** works, why **`x_0 = 1`** helps, and why reversing error sign ruins everything."
};

export default function Topic7() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
