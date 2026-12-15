import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic9_files/worked_example2_lab.py?raw";
import noteText from "./topic9_files/topic9_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Worked Example 2: Weight update concept",
  "badgeCategory": "Simultaneous Parameter Step • Worked Example 1 + eta=0.1 (-93.75% Loss Drop!) & Stale-Bug Contrast",
  "studioMode": "update",
  "heroSummary": "**Worked Example 2** takes the exact `Worked Example 1` gradients (`dW2=1.0, db2=1.0, dW1=3.0, db1=1.5`) and applies a **simultaneous Gradient Descent step at `eta = 0.1`**—yielding updated weights **`w2=1.40, b2=0.40, w1=0.20, b1=-0.15`** whose new forward pass drops Prediction **`2.00 -> 0.75`** and slashes Loss **`0.5000 -> 0.03125 (-93.75% in 1 step!)`**!",
  "kpis": [
    {
      "label": "Layer 2 Updated",
      "value": "w2=1.40, b2=0.40",
      "sub": "1.5 - 0.1*(1.0) and 0.5 - 0.1*(1.0)"
    },
    {
      "label": "Layer 1 Updated",
      "value": "w1=0.20, b1=-0.15",
      "sub": "0.5 - 0.1*(3.0) and 0.0 - 0.1*(1.5)"
    },
    {
      "label": "New Forward Pred",
      "value": "y_hat: 2.00 -> 0.75",
      "sub": "z1=0.25 -> a1=0.25 -> z2=0.75 vs y=1.0!"
    },
    {
      "label": "One-Step Loss Drop",
      "value": "0.5000 -> 0.03125",
      "sub": "Massive 93.75% loss reduction in 1 step!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Arithmetic of the Simultaneous Weight & Bias Update (`eta = 0.1`)",
      "body": "Using **`eta = 0.1`** and the exact gradients cached from **Worked Example 1**, update ALL 4 parameters simultaneously via **`theta_new = theta_old - eta * grad`**: **`w2_new = 1.5 - 0.1*(1.0) = 1.40`**, **`b2_new = 0.5 - 0.1*(1.0) = 0.40`**, **`w1_new = 0.5 - 0.1*(3.0) = 0.20`**, and **`b1_new = 0.0 - 0.1*(1.5) = -0.15`**! Note every weight decreased because `y_hat = 2.0` started too high above `y = 1.0`.",
      "bulletPoints": [
        "Re-run Forward Pass at **`x = 2.0`** with NEW parameters: **`z1_new = 0.20*(2.0) + (-0.15) = 0.25`** -> **`a1_new = ReLU(0.25) = 0.25`** -> **`y_hat_new = 1.40*(0.25) + 0.40 = 0.35 + 0.40 = 0.75`**!",
        "New Loss: **`L_new = 0.5 * (0.75 - 1.0)^2 = 0.5 * 0.0625 = 0.03125`**—a **93.75% drop (`16x` smaller loss!)** on Step 1!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Simultaneous (`Frozen Snapshot`) Updating Prevents Gradient Corruption & Overshooting",
      "body": "Look what breaks if a student updates **`w2 -> 1.40` FIRST** and then computes Layer 1's backward pass using that brand-new `1.40` instead of old `1.50` (**In-Place / Stale Bug!**): `delta1_buggy` drops from `1.5` to `1.4`, `dW1_buggy` becomes `2.8`, and `w1_buggy` lands wrongly at `0.22` instead of true gradient-descent value `0.20`! Furthermore, examine **Step Size Sensitivity**: had **`eta = 1.0`** been picked instead of `0.1`, `w1_new = -2.5` (`ReLU = 0`), collapsing the hidden neuron **DEAD on Step 1**!",
      "bulletPoints": [
        "**Frozen Snapshot Rule**: compute ALL gradients `(dW2, db2, dW1, db1)` strictly against unchanged weights `theta_t`, THEN apply all subtraction steps together to form `theta_{t+1}`!",
        "Even though first-order Taylor predicts `-eta * ||grad||^2 = -0.1*(1+1+9+2.25) = -1.325`, true non-linear quadratic curved safely from `2.0` to `0.75` (`slight benign undershoot to 0.75 below 1.0!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Executing Step-by-Step Verification + Continuing to Step 2 (`Sign Flip Toward 1.0!`)",
      "body": "Because `y_hat_new = 0.75` slightly crossed below Target `y = 1.0` (`residual = -0.25`), **Step 2 Backward (`from new weights!`)** flips gradient signs **NEGATIVE**: `delta2 = -0.25`, `dW2 = -0.0625`, `db2 = -0.25`, `delta1 = -0.35`, `dW1 = -0.70`, `db1 = -0.35`—which now nudge weights slightly back **UP**, converging `y_hat -> 1.0000` within ~8 iterations!",
      "bulletPoints": [
        "Notice the self-correcting negative-feedback loop: overshooting above `y` lowers weights; dipping below `y` gently lifts weights back up!",
        "Notice **`eta = 0.1`** sits safely below divergence (`even though y_hat dipped from 2.0 -> 0.75, |error| shrank 4x from 1.00 -> 0.25!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Safe `eta` When `||grad||^2` Scales Large (`Overshoot & ReLU-Kill Guard`)",
      "body": "Whenever `||grad L||` is large (`e.g., here ||g||^2 = 13.25`!), pick small initial **`eta <= 0.1`** (`or use Momentum/AdamW normalizing step magnitudes`) so non-linear ReLU boundaries don't slam from positive `z1 = +1.0` straight into negative Dead ReLU `z1 < 0` on the very first step!",
      "bulletPoints": [
        "In this exact problem, **`eta > 1/7.5 = 0.1333`** (`e.g. eta = 0.15`) kills `z1_new < 0` (`dead neuron!`), showing directly why excessive LR breaks ReLU networks on Step 1!",
        "Use **Learning Rate Warmup** on deep architectures so early large initialization gradients don't fracture ReLU routing."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Synchronous Orchestra Cut",
      "text": "All four musicians (`w2, b2, w1, b1`) read the conductor's same downbeat (`theta_t` snapshot) BEFORE moving to the next bar (`theta_{t+1}`). If violins jumped ahead mid-measure, harmony falls apart!"
    },
    {
      "title": "Thermostat Crossing Slightly Below Target (`2.0 -> 0.75` Around `1.0`)",
      "text": "Error fell `4x` (`|1.0| -> |0.25|`) and Loss collapsed **`16x` (`0.50 -> 0.03125`)**—the slight bounce past `1.0` settles smoothly on `1.000` within a handful of steps!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2: Before vs After `eta = 0.1` Update & Loss Impact",
    "headers": [
      "Parameter / Metric",
      "Before (`Step 0`)",
      "Gradient (`Ex 1`)",
      "Update (`- 0.1 * grad`)",
      "After (`Step 1`)",
      "Stale-Bug Error?"
    ],
    "rows": [
      [
        "`w2`",
        "`1.500`",
        "`+1.000`",
        "`-0.100`",
        "`1.4000`",
        "`1.400` (`updated early`)"
      ],
      [
        "`b2`",
        "`0.500`",
        "`+1.000`",
        "`-0.100`",
        "`0.4000`",
        "`0.400`"
      ],
      [
        "`w1`",
        "`0.500`",
        "`+3.000`",
        "`-0.300`",
        "`0.2000`",
        "`0.220` (`WRONG!`)"
      ],
      [
        "`b1`",
        "`0.000`",
        "`+1.500`",
        "`-0.150`",
        "`-0.1500`",
        "`-0.140` (`WRONG!`)"
      ],
      [
        "Forward `y_hat`",
        "`2.0000`",
        "—",
        "—",
        "`0.7500`",
        "`0.8200` (`wrong grad!`)"
      ],
      [
        "Scalar Loss `L`",
        "`0.50000`",
        "—",
        "—",
        "`0.03125` (`-93.75%`)",
        "`0.01620` (`accidental non-GD step`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Simultaneous (`Jacobi-Style`) Update",
      "definition": "Computing every parameter's gradient at frozen point `theta_t` BEFORE mutating any parameter toward `theta_{t+1}`.",
      "relevance": "Guarantees valid descent vector `-eta * grad L(theta_t)`."
    },
    {
      "term": "Relative Loss Drop (`(L0 - L1)/L0`)",
      "definition": "Percentage reduction in training loss after one parameter step: `(0.5 - 0.03125)/0.5 = 93.75%`!",
      "relevance": "Direct empirical proof that gradients pointed downhill."
    },
    {
      "term": "Overshoot Sign-Reversal (`2.0 -> 0.75` vs `1.0`)",
      "definition": "Prediction crossing cleanly past target `1.0` to `0.75` (`residual +1.0 -> -0.25`) while still decreasing error magnitude `4x`.",
      "relevance": "Step 2 reverses direction gently back up toward `1.0`."
    },
    {
      "term": "First-Step ReLU Kill Threshold (`eta > 0.1333`)",
      "definition": "Any learning rate large enough to push `z1_new = w1_new*2 + b1_new < 0` on Step 1, silencing ReLU gradients afterward.",
      "relevance": "Since `z1_new = (0.5 - 3*eta)*2 + (0 - 1.5*eta) = 1.0 - 7.5*eta`, any `eta > 1/7.5 = 0.1333` (`such as eta = 0.15 -> z1 = -0.125`) kills the hidden ReLU!"
    }
  ],
  "formulas": [
    {
      "name": "Worked Ex 2 Updates (eta = 0.1)",
      "equation": "w2=1.5-0.1(1)=1.40, b2=0.5-0.1(1)=0.40, w1=0.5-0.1(3)=0.20, b1=0-0.1(1.5)=-0.15",
      "note": "All 4 updates apply frozen Ex 1 grads!"
    },
    {
      "name": "Worked Ex 2 New Forward Pass",
      "equation": "z1_new = 0.20(2)-0.15 = 0.25 -> a1 = 0.25 -> y_hat_new = 1.40(0.25)+0.40 = 0.75",
      "note": "Residual shrinks from +1.00 to -0.25!"
    },
    {
      "name": "Exact ReLU Survival Bound",
      "equation": "z1_new(eta) = 1.0 - 7.5 * eta > 0   ==>   eta < 1 / 7.5 = 0.1333!",
      "note": "Awesome analytical check (`eta=0.1` keeps `z1=+0.25 > 0` safely alive!`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Analytical Learning Rate Bound (`z1_new = 1 - 7.5*eta`)",
      "title": "Why `eta = 0.10` Converges Smoothly While `eta = 0.15` Instantly Kills ReLU!",
      "detail": "Plugging `eta` symbolically gives `z1_new = (0.5 - 3*eta)*2 + (-1.5*eta) = 1.0 - 7.5*eta`. At **`eta = 0.10`**, `z1_new = +0.25 > 0` (`alive -> converges cleanly to L < 1e-6!`); at **`eta = 0.15`**, `z1_new = -0.125 < 0` (`ReLU = 0 -> Layer 1 permanently dead!`).",
      "outcome": "Crystal-clear exact proof of why safe `eta` preserves hidden ReLU gradient flow!"
    },
    {
      "domain": "10-Step Trajectory Verification",
      "title": "Converging Worked Example 1 -> 0.00000 Loss in `10` Iterations at `eta = 0.1`",
      "detail": "Continuing exact updates past Step 1 (`0.5000 -> 0.03125 -> 0.0029 -> ...`) reaches `< 1e-6` smoothly!",
      "outcome": "Complete numerical verification in pure NumPy."
    }
  ],
  "pitfalls": [
    {
      "title": "Updating Layer 2 BEFORE Backpropagating Into Layer 1",
      "detail": "Using `w2_new = 1.40` inside `delta1` breaks the mathematical chain rule (`w1_new` becomes `0.22` instead of `0.20`)."
    },
    {
      "title": "Forgetting to Subtract (`Adding` `+ eta * grad` Ascends Loss!)",
      "detail": "Adding `+0.1 * grad` moves weights to `w2=1.6, b2=0.6, w1=0.8, b1=0.15`, exploding `y_hat` from `2.0 -> 3.4` (`Loss jumps 11.5x`!)."
    },
    {
      "title": "Assuming `eta = 0.2` Is Small Without Checking Step Magnitude",
      "detail": "Because `dW1 = 3.0` and `x = 2.0`, `eta = 0.15` already jumps `z1` across zero (`1.0 -> -0.125`), killing the hidden ReLU immediately!"
    }
  ],
  "bestPractices": [
    {
      "title": "Always Recompute `L_new` Right After Applying Parameter Updates",
      "detail": "Watching `0.5000 -> 0.03125` confirms both gradient sign and learning-rate scale instantaneously."
    },
    {
      "title": "Compute ALL Grads Into Temp Dicts Before Writing Any Parameter",
      "detail": "`grads = backward(cache); for p, g in grads: p -= eta * g` guarantees atomic Frozen-Snapshot updates cleanly."
    },
    {
      "title": "Remember Why `eta = 0.1` Was Safe Here (`z1 = +0.25 > 0`)",
      "detail": "Verify hidden activations remain inside active regions right after large initial steps."
    }
  ],
  "hintPrompt": "Verify `w2=1.40, b2=0.40, w1=0.20, b1=-0.15`, `y_hat=0.75`, `L=0.03125 (-93.75%)`, AND the `eta = 0.15` Dead-ReLU threshold in `Update` mode above!",
  "diagnosticQuestions": [
    {
      "id": "bp9_dq1",
      "scenario": "Starting from Worked Example 1 gradients (`dW2=1.0, db2=1.0, dW1=3.0, db1=1.5`), after ONE simultaneous Gradient Descent step at `eta = 0.1`, what is the updated hidden weight `w1_new` and new Loss `L_new`?",
      "options": [
        {
          "label": "A",
          "text": "`w1_new = 0.20`, `L_new = 0.03125` (`y_hat = 0.75`, `-93.75%` drop!)"
        },
        {
          "label": "B",
          "text": "`w1_new = 0.22`, `L_new = 0.5000`"
        },
        {
          "label": "C",
          "text": "`w1_new = 0.80`, `L_new = 2.8800`"
        },
        {
          "label": "D",
          "text": "`w1_new = 0.47`, `L_new = 0.4100`"
        }
      ],
      "correct": "A",
      "explanation": "`w1_new = 0.5 - 0.1*(3.0) = 0.20`; new forward pass emits `z1=0.25, a1=0.25, y_hat=0.75`, so `L_new = 0.5*(0.75-1.0)^2 = 0.03125`!"
    },
    {
      "id": "bp9_dq2",
      "scenario": "Why did setting `eta = 0.15` on this exact Worked Example freeze the hidden neuron `a1` permanently at `0.0` right after Step 1?",
      "options": [
        {
          "label": "A",
          "text": "Because Layer 2 output weight `w2` dropped negative"
        },
        {
          "label": "B",
          "text": "Because `z1_new = 1.0 - 7.5*(0.15) = -0.125 < 0`, pushing the unit into ReLU's flat zero dead region (`grad = 0` afterward!)"
        },
        {
          "label": "C",
          "text": "Because Target `y = 1.0` equals zero"
        },
        {
          "label": "D",
          "text": "Because bias `b2` overflowed float64"
        }
      ],
      "correct": "B",
      "explanation": "With `w1_new = 0.05` and `b1_new = -0.225`, `z1_new = 0.05*2 - 0.225 = -0.125 < 0`, locking `ReLU(z1_new) = 0` cleanly!"
    }
  ],
  "teacherNote": "Notice the magic exact bound **`z1_new = 1.0 - 7.5 * eta`**, giving **`eta < 0.1333`**! Show students `eta = 0.10` (`alive + -93.75% loss!`) vs `eta = 0.15` (`z1 = -0.125 -> dead!`) side-by-side—it turns abstract learning-rate tuning into unforgettable concrete arithmetic.",
  "faqs": [
    {
      "id": "bp9_faq_1_updated_4",
      "question": "What are ALL 4 exact updated weights & biases in Worked Example 2 at `eta = 0.1`?",
      "answer": "`w2 = 1.40`, `b2 = 0.40`, `w1 = 0.20`, and `b1 = -0.15`.",
      "hint": "All 4 updates."
    },
    {
      "id": "bp9_faq_2_new_loss",
      "question": "What is the new Forward output `y_hat_new` and new Loss `L_new` after Step 1?",
      "answer": "`z1 = 0.25`, `a1 = 0.25`, `y_hat_new = 0.75`, and `L_new = 0.5*(0.75-1.0)^2 = 0.03125`!",
      "hint": "Exact Step 1."
    },
    {
      "id": "bp9_faq_3_drop_93",
      "question": "By what exact percentage did Loss drop in Step 1 alone?",
      "answer": "`(0.5000 - 0.03125) / 0.5000 = 93.75%` (`16x` loss drop in ONE step!).",
      "hint": "93.75% drop."
    },
    {
      "id": "bp9_faq_4_cross_1",
      "question": "Notice `y_hat` moved from `2.00` to `0.75` vs Target `1.00`. Is moving slightly below `1.00` a bug?",
      "answer": "No! Residual magnitude fell `4x` (`+1.00 -> -0.25`), and Step 2 gently lifts `y_hat` upward toward `1.00` cleanly.",
      "hint": "Healthy cross."
    },
    {
      "id": "bp9_faq_5_step2_sign",
      "question": "What happens on Step 2 (`eta = 0.1`) cleanly?",
      "answer": "Now `delta2 = -0.25` (negative!), flipping ALL gradients negative so weights increase subtly back toward `y_hat -> 1.00`!",
      "hint": "Self-corrects."
    },
    {
      "id": "bp9_faq_6_step_sizes",
      "question": "Why does `w1` change `3x` faster than `w2` (`-0.30` vs `-0.10`)?",
      "answer": "Because `dL/dw1 = +3.0` is `3x` larger than `dL/dw2 = +1.0` (`shared eta = 0.1` multiplies each parameter's own gradient).",
      "hint": "Prop to grad."
    },
    {
      "id": "bp9_faq_7_bug_022",
      "question": "What exact bug makes someone compute `w1_new = 0.22` instead of `0.20`?",
      "answer": "Updating `w2 -> 1.40` IN-PLACE BEFORE computing Layer 1's backward pass (`delta1_buggy = 1.0 * 1.4 = 1.4 -> dW1 = 2.8`!).",
      "hint": "In-place bug."
    },
    {
      "id": "bp9_faq_8_frozen_rule",
      "question": "Why is the In-Place bug (`w1_new = 0.22`) forbidden mathematically?",
      "answer": "Because true Gradient Descent takes one step strictly opposite `grad L(theta_t)` evaluated at ONE consistent parameter point `theta_t`.",
      "hint": "Consistent snapshot."
    },
    {
      "id": "bp9_faq_9_eta_bound",
      "question": "Using algebra, what is the EXACT maximum learning rate `eta` before Step 1 kills `z1 < 0` in this example?",
      "answer": "`z1_new = 1.0 - 7.5 * eta > 0  ==>  eta < 1/7.5 = 0.1333`!",
      "hint": "Exact bound."
    },
    {
      "id": "bp9_faq_10_eta_015",
      "question": "Verify `eta = 0.15` numerically on `z1_new`!",
      "answer": "`w1_new = 0.5 - 0.15*3 = 0.05`; `b1_new = -0.225`; `z1_new = 0.05*2 - 0.225 = -0.125 < 0` -> `ReLU(z1) = 0.0` (Dead!).",
      "hint": "Dead at 0.15."
    },
    {
      "id": "bp9_faq_11_plus_sign",
      "question": "Why did adding `+ eta * grad` instead of `- eta * grad` explode Loss?",
      "answer": "Gradient points steeply UPHILL (`toward higher loss`), so adding steps climbs directly into bigger error (`L -> 2.88` at `eta=0.1`).",
      "hint": "Ascent error."
    },
    {
      "id": "bp9_faq_12_eta_001",
      "question": "If `eta = 0.01` (`10x` smaller), what happens cleanly to Step 1 Loss?",
      "answer": "`y_hat` moves conservatively from `2.00` toward `1.87` without crossing `1.0`, converging slower across more iterations.",
      "hint": "Gentle step."
    },
    {
      "id": "bp9_faq_13_conv_15",
      "question": "Why did `Topic 9 Lab` reach `< 1e-6` loss within 15 iterations at `eta = 0.10`?",
      "answer": "Because `z1` stayed cleanly positive (`> 0`) and quadratic MSE curvature converged exponentially cleanly near `1.0`!",
      "hint": "15-step solve."
    },
    {
      "id": "bp9_faq_14_pytorch_safe",
      "question": "In PyTorch, how does `optimizer.step()` guarantee zero Frozen-Snapshot bugs across 1,000 layers?",
      "answer": "Because `loss.backward()` finishes computing ALL `.grad` buffers BEFORE `optimizer.step()` updates a single tensor!",
      "hint": "Staged separation."
    },
    {
      "id": "bp9_faq_15_l2_step",
      "question": "What would `w1_new` equal if L2 Weight Decay (`lambda = 0.5`) were ALSO added to `W1` (`not b1`)?",
      "answer": "`w1_new = 0.5 - 0.1 * (3.0 + 0.5 * 0.5) = 0.5 - 0.325 = 0.175`, pulling `w1` slightly closer to zero (`while b1 stays -0.15`).",
      "hint": "With L2 decay."
    },
    {
      "id": "bp9_faq_16_batch_step",
      "question": "In a 2-sample batch (`x_1 = 2.0, x_2 = 0.0`), how does `w1_new` change?",
      "answer": "Average gradient over both samples (`(3.0 + 0.0)/2 = +1.5` for `dW1` if `x_2` had error too? Must add `delta1_2 * 0 = 0`), then multiply `- eta`.",
      "hint": "Batch average."
    },
    {
      "id": "bp9_faq_17_momentum",
      "question": "Can Momentum (`beta = 0.9`) overshoot `y = 1.0` even more strongly on Step 2?",
      "answer": "Yes—accumulated velocity carries Step 1's negative velocity forward slightly until Step 2/3 gradients brake it cleanly (`dampened oscillation`).",
      "hint": "Momentum lag."
    },
    {
      "id": "bp9_faq_18_kink_right",
      "question": "What does `b1` turning negative (`0.0 -> -0.15`) physically accomplish?",
      "answer": "Shifts the hidden neuron's ReLU kink RIGHTWARD from `x = 0` toward `x = +0.75` (`0.15 / 0.20`), trimming output gently!",
      "hint": "Shifted kink."
    },
    {
      "id": "bp9_faq_19_y_3",
      "question": "Suppose Target had been `y = 3.0` (`above y_hat = 2.0`). Which direction do all 4 weights move?",
      "answer": "`delta2 = 2 - 3 = -1.0` (`all gradients negative`), so ALL 4 parameters INCREASE cleanly upward!",
      "hint": "Increase when low."
    },
    {
      "id": "bp9_faq_20_loss_down",
      "question": "Why is checking `L_new < L_old` on Step 1 an easy exam sanity check?",
      "answer": "If a hand-calculated update produces `L_new > L_old` at small `eta`, a sign flip or arithmetic slip definitely occurred!",
      "hint": "Sanity invariant."
    },
    {
      "id": "bp9_faq_21_only_b2",
      "question": "Could updating ONLY `b2` (`freezing w1, b1, w2`) reduce Loss cleanly too?",
      "answer": "Partially: `db2 = +1.0 -> b2_new = 0.40 -> y_hat = 1.90 -> L = 0.405` (`only -19%` vs `-93.75%` moving all 4 parameters jointly!).",
      "hint": "Joint > single."
    },
    {
      "id": "bp9_faq_22_coupled_curve",
      "question": "Why wasn't `-93.75%` exact `100%`? Could a linear Taylor step ever hit `0.0000` in 1 step?",
      "answer": "Only in 1-parameter quadratics at `eta = 1/H` (`Newton step`); coupled layers (`w1 * w2`) interact multiplicatively so linear tangent predicts slightly differently than true `w1_new * w2_new`!",
      "hint": "Coupled curvature."
    },
    {
      "id": "bp9_faq_23_w2_wake",
      "question": "If `w2` started at `0.0` (`b2 = 0.5, y = 1.0`), which parameters update in Step 1?",
      "answer": "ONLY `b2` (`0.5 -> 0.55`) and `w2` (`0.0 -> +0.05` if `a1 > 0`!)—`w1, b1` stay unchanged at Step 1 until `w2 != 0` opens Layer 1 credit on Step 2!",
      "hint": "Wakes on Step 2!"
    },
    {
      "id": "bp9_faq_24_grade_key",
      "question": "What is the fastest way to verify a student's hand-solved Worked Example 2 on paper?",
      "answer": "Check ALL 4 parameter values (`1.40, 0.40, 0.20, -0.15`), `y_hat = 0.75`, and confirm `L_new = 0.03125 < 0.5000`!",
      "hint": "Key checkpoints."
    },
    {
      "id": "bp9_faq_25_summary",
      "question": "Summarize Worked Example 2 in one line.",
      "answer": "At `eta = 0.1`, simultaneous updates yield `w2=1.40, b2=0.40, w1=0.20, b1=-0.15`, shifting `y_hat: 2.0->0.75` and slashing Loss `93.75%` (`0.5->0.03125`).",
      "hint": "Concise summary."
    }
  ]
};

export default function Topic9() {
  return (
    <BackpropTopicShell
      topicIndex={9}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
