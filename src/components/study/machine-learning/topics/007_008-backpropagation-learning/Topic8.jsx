import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic8_files/worked_example1_lab.py?raw";
import noteText from "./topic8_files/topic8_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Worked Example 1: Simple backpropagation calculation",
  "badgeCategory": "Hand-Calculated Walkthrough • Exact 1-1-1 Forward & Backward Derivative Trace",
  "studioMode": "chain",
  "heroSummary": "**Worked Example 1** traces **every single number by hand** on a crisp `1 -> 1 (ReLU) -> 1 (Linear)` network (`x = 2.0, w1 = 0.5, b1 = 0.0, w2 = 1.5, b2 = 0.5, Target y = 1.0, Loss L = 0.5*(y_hat - y)^2`)—producing Forward `(z1=1.0, a1=1.0, y_hat=2.0, L=0.5000)` and exact Reverse Gradients **`(delta2=+1.0, dL/dw2=+1.0, dL/db2=+1.0, dL/da1=+1.5, delta1=+1.5, dL/dw1=+3.0, dL/db1=+1.5)`**!",
  "kpis": [
    {
      "label": "Forward Output",
      "value": "y_hat=2.0, L=0.5",
      "sub": "z1=1.0 -> ReLU(1)=1.0 -> z2=2.0 vs y=1.0"
    },
    {
      "label": "Layer 2 Grads",
      "value": "dW2=+1.0, db2=+1.0",
      "sub": "delta2 = (y_hat - y) = +1.0"
    },
    {
      "label": "Layer 1 Blame",
      "value": "delta1 = +1.5",
      "sub": "Routed back: delta2 * w2 * ReLU'(1) = 1.0*1.5*1"
    },
    {
      "label": "Layer 1 Grads",
      "value": "dW1=+3.0, db1=+1.5",
      "sub": "dW1 = delta1 * x = 1.5 * 2.0 = +3.0!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Setup & Forward Sweep Calculation (`x = 2.0`, Target `y = 1.0`)",
      "body": "Let us define a minimal 2-layer network with scalar parameters so zero matrix notation hides a single multiplication: Input **`x = 2.0`**, Layer 1 weights **`w1 = 0.5, b1 = 0.0`** with **ReLU**, Layer 2 weights **`w2 = 1.5, b2 = 0.5`** with **Linear head**, Target **`y = 1.0`**, and Half-MSE Loss **`L = 0.5 * (y_hat - y)^2`**. Forward pass calculates: **`z1 = 0.5*(2.0) + 0.0 = 1.0`** -> **`a1 = ReLU(1.0) = 1.0`** -> **`z2 = y_hat = 1.5*(1.0) + 0.5 = 2.0`** -> **`L = 0.5 * (2.0 - 1.0)^2 = +0.5000`**!",
      "bulletPoints": [
        "Cache strictly retained after Forward Pass: **`x = 2.0, z1 = 1.0, a1 = 1.0, y_hat = 2.0`** (`every value will appear inside Reverse Backward derivatives!`).",
        "Notice Prediction **`y_hat = 2.0` overshot Target `y = 1.0` by `+1.0`**, meaning **positive gradients will later pull weights DOWN**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Tracing `dL/dw1 = +3.0` (`2x Larger Than dL/dw2 = +1.0`!) Explains Credit Amplification",
      "body": "Look closely at why **`dL/dw1 = +3.0`**, **`3x` stronger** than **`dL/dw2 = +1.0`**: changing `w1` scales through **TWO multipliers downstream**—input **`x = 2.0`** AND output weight **`w2 = 1.5`** (`2.0 * 1.5 = 3.0x leverage!` ). Conversely, had **`z1`** landed negative (`e.g., -0.5`), ReLU slope `0` would have multiplied `+1.5 * 0 = 0`, cutting Layer 1 completely dead! Seeing real scalars proves how weight amplification AND activation gates steer learning cleanly!",
      "bulletPoints": [
        "Every parameter's derivative equals **(Upstream Error `delta`) x (Incoming Signal `input`)**: `dW2 = (+1.0)*(1.0) = +1.0`; `dW1 = (+1.5)*(2.0) = +3.0`!",
        "Notice **`db2 = +1.0`** and **`db1 = +1.5`** omit the input factor (`coefficient = 1.0`)!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Reverse Chain Rule Arithmetic (`Output -> Layer 2 -> Layer 1`)",
      "body": "Walk strictly backward from scalar Loss **`L`**: **(Step 1) Output Delta**: `delta2 = dL/dz2 = d/dy_hat [0.5(y_hat-y)^2] = (y_hat - y) = (2.0 - 1.0) = +1.0`. **(Step 2) Layer 2 Grads**: `dL/dw2 = delta2 * a1 = 1.0 * 1.0 = +1.0`; `dL/db2 = delta2 * 1 = +1.0`. **(Step 3) Route Blame Back Into Hidden Layer 1**: `dL/da1 = delta2 * w2 = 1.0 * 1.5 = +1.5`; since `z1 = +1.0 > 0`, `ReLU'(z1) = 1.0`, so **`delta1 = 1.5 * 1.0 = +1.5`**. **(Step 4) Layer 1 Grads**: `dL/dw1 = delta1 * x = 1.5 * 2.0 = +3.0`; `dL/db1 = delta1 * 1 = +1.5`!",
      "bulletPoints": [
        "Finite-Difference Sanity Check (`eps = 1e-6`): perturbing `w1 = 0.5 +/- 1e-6` gives `(L+ - L-)/(2e-6) = +3.0000000000` **exact match to 10+ decimal places!**",
        "Note carefully: **STOP here before updating**—Worked Example 2 takes these exact 4 gradients `(dW2=1.0, db2=1.0, dW1=3.0, db1=1.5)` into weight updates!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "How This Exact `1-1-1` Pattern Generalizes Directly to Billion-Parameter Matrices",
      "body": "Swap scalar **`x`** -> batch matrix **`X (B, D)`**, scalar **`w2`** -> transposed matrix **`W2.T (H2, H1)`**, and scalar **`ReLU'(1.0)`** -> element-wise mask **`(Z1 > 0)`**, and EVERY single Deep Neural Network follows the **exact same 4 equations** you just computed by hand!",
      "bulletPoints": [
        "Scalar **`delta2 * w2`** becomes Matrix **`delta2 @ W2.T`**.",
        "Scalar **`delta1 * x`** becomes Matrix **`X.T @ delta1`**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two-Gear Bicycle Chain (`x=2.0` Pedal x `w2=1.5` Rear Sprocket)",
      "text": "Because `w1` drives input **`2.0`** into sprocket **`w2 = 1.5`**, nudging `w1` by `+0.001` moves `y_hat` by `+0.003` (`3x leverage!`)—that's literally why **`dL/dw1 = +3.0`**!"
    },
    {
      "title": "Audit Trail With Receipts",
      "text": "Forward sweep writes receipts `(z1=1.0, a1=1.0, y_hat=2.0)` onto every desk; Reverse audit stamps exact liability `(+1.0, +1.5, +3.0)` backward without missing a cent!"
    }
  ],
  "comparisonTable": {
    "title": "Complete Line-by-Line Audit Ledger — Worked Example 1",
    "headers": [
      "Node / Param",
      "Direction",
      "Exact Formula Applied",
      "Plugged Numbers",
      "Computed Value"
    ],
    "rows": [
      [
        "`z1`",
        "Forward",
        "`w1 * x + b1`",
        "`0.5 * 2.0 + 0.0`",
        "`+1.0000`"
      ],
      [
        "`a1`",
        "Forward",
        "`max(0, z1)`",
        "`ReLU(1.0)`",
        "`+1.0000`"
      ],
      [
        "`z2 = y_hat`",
        "Forward",
        "`w2 * a1 + b2`",
        "`1.5 * 1.0 + 0.5`",
        "`+2.0000`"
      ],
      [
        "`Loss L`",
        "Forward",
        "`0.5 * (y_hat - y)^2`",
        "`0.5 * (2.0 - 1.0)^2`",
        "`+0.5000`"
      ],
      [
        "`delta2`",
        "Backward",
        "`(y_hat - y)`",
        "`2.0 - 1.0`",
        "`+1.0000`"
      ],
      [
        "`dL/dw2, dL/db2`",
        "Backward",
        "`delta2 * a1` , `delta2 * 1`",
        "`1.0 * 1.0` , `1.0`",
        "`+1.0000` , `+1.0000`"
      ],
      [
        "`dL/da1 -> delta1`",
        "Backward",
        "`(delta2 * w2) * ReLU'(z1)`",
        "`(1.0 * 1.5) * 1.0`",
        "`+1.5000`"
      ],
      [
        "`dL/dw1, dL/db1`",
        "Backward",
        "`delta1 * x` , `delta1 * 1`",
        "`1.5 * 2.0` , `1.5`",
        "`+3.0000` , `+1.5000`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Local Sensitivity (`delta_l = dL/dz_l`)",
      "definition": "Partial derivative of total Loss `L` with respect to layer `l`'s pre-activation `z_l`, acting as the node's reusable blame currency.",
      "relevance": "Here `delta2 = +1.0` and `delta1 = +1.5`."
    },
    {
      "term": "Half-MSE Factor (`0.5`)",
      "definition": "Scalar `0.5` prefix placed cleanly before `(y_hat - y)^2` so power-rule derivative exponent `2` cancels `0.5 * 2 = 1.0`.",
      "relevance": "Makes `delta2 = y_hat - y` clean by hand!"
    },
    {
      "term": "ReLU Gate Indicator (`1_{z1 > 0}`)",
      "definition": "Derivative of `max(0, z1)`, equaling `1.0` when active (`z1 > 0`) and `0.0` when inactive (`z1 < 0`).",
      "relevance": "Passes `+1.5` unattenuated because `z1 = +1.0 > 0`."
    },
    {
      "term": "Sign-Flip Rule in Descent",
      "definition": "Positive gradient (`dL/dw = +3.0`) tells gradient descent to SUBTRACT (`decrease w`) in order to LOWER Loss!",
      "relevance": "`y_hat = 2.0 > y = 1.0`, so weights decrease!"
    }
  ],
  "formulas": [
    {
      "name": "Worked Ex 1 Forward",
      "equation": "z1 = 0.5(2)+0 = 1 -> a1 = 1 -> y_hat = 1.5(1)+0.5 = 2 -> L = 0.5(2-1)^2 = 0.5",
      "note": "All cached states ready for reverse sweep."
    },
    {
      "name": "Worked Ex 1 Layer 2 Backward",
      "equation": "delta2 = 2 - 1 = +1.0  =>  dL/dw2 = 1.0*1.0 = +1.0,  dL/db2 = +1.0",
      "note": "Direct residual blame."
    },
    {
      "name": "Worked Ex 1 Layer 1 Backward",
      "equation": "delta1 = (1.0 * 1.5) * 1.0 = +1.5  =>  dL/dw1 = 1.5*2.0 = +3.0,  dL/db1 = +1.5",
      "note": "Verified vs Finite Diff to < 1e-10!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Interactive Studio Verification (`Topic 8 Chain Mode`)",
      "title": "Stepping Forward -> Delta2 -> Delta1 -> dW1 Live Above",
      "detail": "Every node value inside our SVG Chain-Rule studio matches this topic's table digit-for-digit (`z1=1, a1=1, y_hat=2, L=0.5, delta2=1.0, delta1=1.5, dW1=3.0`).",
      "outcome": "Zero ambiguity between board exam arithmetic and Tensor NumPy autograd!"
    },
    {
      "domain": "Counterfactual Sensitivity Test (`What if x = -2.0?`)",
      "title": "Watching One Input Sign Flip Kill Layer 1 Completely",
      "detail": "Keeping identical weights (`w1=0.5, w2=1.5`) but flipping `x = -2.0` gives `z1 = -1.0 < 0 -> a1 = 0.0 -> y_hat = 0.5 -> L = 0.125`. Output bias still updates (`delta2 = -0.5, db2 = -0.5`), while `dW2 = 0, delta1 = 0, dW1 = 0, db1 = 0`!",
      "outcome": "Immediate visual demonstration of ReLU gradient gating."
    }
  ],
  "pitfalls": [
    {
      "title": "Using `x = 2.0` Instead of `a1 = 1.0` for `dL/dw2`",
      "detail": "Layer 2 receives `a1`, NOT `x`! `dL/dw2 = delta2 * a1 = 1.0 * 1.0 = +1.0`, NOT `delta2 * x = +2.0`."
    },
    {
      "title": "Forgetting to Multiply `delta2` by `w2` Going Back to Layer 1",
      "detail": "Setting `delta1 = delta2 * ReLU'(z1) = +1.0` drops the edge weight `w2 = 1.5`—wrongly giving `dW1 = +2.0` instead of `+3.0`!"
    },
    {
      "title": "Subtracting Loss Value (`L = 0.5`) Instead of Derivative (`delta2 = 1.0`)",
      "detail": "`delta2 = dL/dz2 = (y_hat - y) = +1.0`, NOT the scalar loss `0.5`!"
    }
  ],
  "bestPractices": [
    {
      "title": "Always Write `Forward Cache Box` Beside `Backward Box`",
      "detail": "Listing `(x, z1, a1, y_hat)` neatly prevents substituting wrong intermediate scalars."
    },
    {
      "title": "Sanity-Check Gradient Signs Intuitively (`y_hat vs y`)",
      "detail": "Here `y_hat (2.0) > y (1.0)` AND all weights/inputs are positive, so ALL 4 gradients MUST be positive (`decreasing them lowers y_hat toward 1.0`!)."
    },
    {
      "title": "Cross-Verify Hand Calculations With 5 Lines of NumPy",
      "detail": "Comparing analytical hand gradients against `(L(w+1e-6) - L(w-1e-6))/(2e-6)` catches 100% of algebra slips."
    }
  ],
  "hintPrompt": "Click Steps 0 -> 1 -> 2 -> 3 in the Chain-Rule Studio above and verify `dW2=+1.0, db2=+1.0, delta1=+1.5, dW1=+3.0, db1=+1.5`!",
  "diagnosticQuestions": [
    {
      "id": "bp8_dq1",
      "scenario": "In Worked Example 1 (`x=2.0, w1=0.5, b1=0.0, ReLU, w2=1.5, b2=0.5, y=1.0`), what is the exact value of `dL / dw1`?",
      "options": [
        {
          "label": "A",
          "text": "`+1.0`"
        },
        {
          "label": "B",
          "text": "`+1.5`"
        },
        {
          "label": "C",
          "text": "`+3.0` (`delta2=1.0 * w2=1.5 * ReLU'=1 * x=2.0`)"
        },
        {
          "label": "D",
          "text": "`+0.5`"
        }
      ],
      "correct": "C",
      "explanation": "`delta2 = 2 - 1 = 1.0`, `delta1 = 1.0 * 1.5 * 1 = 1.5`, and multiplying by Layer 1 input `x = 2.0` gives `dL/dw1 = +3.0`!"
    },
    {
      "id": "bp8_dq2",
      "scenario": "If we kept `Worked Example 1` identical EXCEPT setting `w2 = 0.0`, what happens to `dL/db1` and `dL/db2`?",
      "options": [
        {
          "label": "A",
          "text": "Both equal `0.0`"
        },
        {
          "label": "B",
          "text": "`dL/db2 = -0.5` (`since y_hat=0.5 < y=1.0`), while `dL/db1 = 0.0` (`because delta2 * w2 = 0 cuts Layer 1 off!`)"
        },
        {
          "label": "C",
          "text": "`dL/db1 = +1.5` stays unchanged"
        },
        {
          "label": "D",
          "text": "`Loss` becomes negative"
        }
      ],
      "correct": "B",
      "explanation": "With `w2 = 0`, `y_hat = b2 = 0.5`, so `delta2 = 0.5 - 1.0 = -0.5 = dL/db2`. Meanwhile `delta1 = delta2 * 0 * 1 = 0.0`, blocking credit into `b1`!"
    }
  ],
  "teacherNote": "Have students trace ALL 8 rows of the ledger table on paper first BEFORE scrolling down to run the lab assertion—seeing Python print `EXACT 1e-11 MATCH` on their own hand numbers builds permanent confidence!",
  "faqs": [
    {
      "id": "bp8_faq_1_fwd_state",
      "question": "What are ALL cached Forward states from Worked Example 1?",
      "answer": "`z1 = 1.0`, `a1 = 1.0`, `y_hat = z2 = 2.0`, and `L = 0.5000` (`with input x = 2.0, target y = 1.0`).",
      "hint": "4 scalars."
    },
    {
      "id": "bp8_faq_2_half_mse",
      "question": "Why does `dL/dy_hat` equal `y_hat - y` without a `2 *` factor?",
      "answer": "Because the Loss includes the standard `0.5 *` multiplier (`0.5 * 2 = 1.0`), cancelling the `2` cleanly!",
      "hint": "0.5 cancels 2."
    },
    {
      "id": "bp8_faq_3_delta2",
      "question": "Step by step, how is `delta2 = +1.0` obtained?",
      "answer": "`delta2 = dL/dz2 = dL/dy_hat * (1) = (y_hat - y) = (2.0 - 1.0) = +1.0`.",
      "hint": "Output error."
    },
    {
      "id": "bp8_faq_4_why_3",
      "question": "Why does `dL/dw2 = +1.0` while `dL/dw1 = +3.0`?",
      "answer": "`dL/dw2 = delta2 * a1 = 1.0 * 1.0 = +1.0`; `dL/dw1 = delta1 * x = 1.5 * 2.0 = +3.0` (`extra x=2.0 and w2=1.5 leverage!`).",
      "hint": "Chain leverage."
    },
    {
      "id": "bp8_faq_5_relu_1",
      "question": "Why is `ReLU'(z1)` equal to `1.0` here?",
      "answer": "Because pre-activation `z1 = 1.0` is strictly positive (`> 0`), where `ReLU(z) = z` has slope `1.0`.",
      "hint": "Active gate."
    },
    {
      "id": "bp8_faq_6_da1",
      "question": "How did we calculate `dL/da1 = +1.5`?",
      "answer": "`dL/da1 = (dL/dz2) * (dz2/da1) = delta2 * w2 = (+1.0) * (1.5) = +1.5`.",
      "hint": "Upstream * w2."
    },
    {
      "id": "bp8_faq_7_neg_w2",
      "question": "If `w2 = 1.5` were changed to `-1.5` (`setting b2 = 3.5 so y_hat remains 2.0`), what happens to `delta1`?",
      "answer": "`delta1 = (+1.0) * (-1.5) * 1.0 = -1.5`, flipping ALL Layer 1 gradients negative!",
      "hint": "Weight sign flips blame."
    },
    {
      "id": "bp8_faq_8_db1_15",
      "question": "Why does `dL/db1` equal `+1.5` rather than `+3.0`?",
      "answer": "Bias `b1` does NOT multiply `x = 2.0` (`dz1/db1 = 1.0`), so `dL/db1 = delta1 * 1.0 = +1.5`!",
      "hint": "No x factor."
    },
    {
      "id": "bp8_faq_9_no_upd_yet",
      "question": "Does Worked Example 1 already update any weights (`w1, w2`)?",
      "answer": "NO—Worked Example 1 completes Forward + Backward gradient computation ONLY (`Weight updates follow in Worked Example 2!`).",
      "hint": "Grad calc only."
    },
    {
      "id": "bp8_faq_10_no_half",
      "question": "What if Loss were pure MSE without `0.5` (`L_mse = (y_hat - y)^2`)?",
      "answer": "Every single gradient multiplies by exact factor `2`: `delta2 = +2, dW2 = +2, db2 = +2, delta1 = +3, dW1 = +6, db1 = +3`.",
      "hint": "Scale by 2."
    },
    {
      "id": "bp8_faq_11_fd_chk",
      "question": "How did `Topic 8 Lab` prove all 4 hand-calculated derivatives were bug-free?",
      "answer": "Compared each (`dW1, db1, dW2, db2`) against Centered Finite Differences `(L(p+1e-6) - L(p-1e-6))/(2e-6)` matching within `< 1e-10`!",
      "hint": "FD verification."
    },
    {
      "id": "bp8_faq_12_meaning_3",
      "question": "What physical meaning does `dL/dw1 = +3.0` convey?",
      "answer": "Increasing `w1` slightly by `+eps` (`e.g. +0.01`) INCREASES Loss `L` by roughly `+3.0 * 0.01 = +0.03`—so we must DECREASE `w1`!",
      "hint": "Slope sensitivity."
    },
    {
      "id": "bp8_faq_13_x_zero",
      "question": "Would `dL/dw1` still equal `+3.0` if `x = 0.0` (`keeping a1 unchanged somehow`)?",
      "answer": "No—`dL/dw1 = delta1 * x`, so `x = 0` always zeroes out `dL/dw1` completely (`0` input carries zero weight sensitivity).",
      "hint": "Input zeroing."
    },
    {
      "id": "bp8_faq_14_a1_not_z1",
      "question": "Why is `a1` used for `dW2` instead of `z1`?",
      "answer": "Because Layer 2 multiplies post-activation `a1` (`z2 = w2 * a1 + b2`), NOT pre-activation `z1`!",
      "hint": "Post-act input."
    },
    {
      "id": "bp8_faq_15_tie_note",
      "question": "Notice here `z1 = 1.0` and `a1 = 1.0` happen to share the same value `1.0`—what activation breaks that tie?",
      "answer": "Tanh or Sigmoid (`e.g., Sigmoid(1.0) = 0.7311 != 1.0`), proving cleanly why `dW2` MUST use `a1`, not `z1`!",
      "hint": "Distinct a1 vs z1."
    },
    {
      "id": "bp8_faq_16_target_flow",
      "question": "Why is Target `y = 1.0` absent inside `dW2 = delta2 * a1`?",
      "answer": "Target `y` entered the chain once inside `delta2 = (y_hat - y)` and flows backward cleanly through `delta2`!",
      "hint": "Contained in delta2."
    },
    {
      "id": "bp8_faq_17_batch_ext",
      "question": "In a `B = 10` batch version of this 1-1-1 model, what changes?",
      "answer": "`delta2` divides by `B=10` (`(y_hat - y)/10`), `dW` sums `delta_i * x_i` over `i=1..10`, `db` sums `delta_i`.",
      "hint": "Batch average."
    },
    {
      "id": "bp8_faq_18_zero_err",
      "question": "Suppose Target had been `y = 2.0` (`matching y_hat = 2.0`!). What would all 4 gradients equal?",
      "answer": "Exact `0.0` everywhere! Zero residual means `delta2 = 0`, zero blame propagates backward.",
      "hint": "Zero error = zero grad."
    },
    {
      "id": "bp8_faq_19_b1_dead",
      "question": "Suppose `b1` were `-2.0` (`so z1 = 0.5*2 - 2 = -1.0 < 0`). What becomes `dL/dw1`?",
      "answer": "Exact `0.0`! Because `z1 = -1.0` closes the ReLU gate (`a1 = 0, ReLU' = 0`), blocking all credit to Layer 1.",
      "hint": "Dead gate."
    },
    {
      "id": "bp8_faq_20_exam_design",
      "question": "Why do exams almost always ask a scalar `1-1-1` or `2-2-1` network for Worked Example 1?",
      "answer": "Eliminates matrix indexing tedium while testing every core chain-rule concept (`delta`, `ReLU'`, `W^T`, `input multiplication`).",
      "hint": "Tests pure mastery."
    },
    {
      "id": "bp8_faq_21_da1_role",
      "question": "Which derivative depends ONLY on output error and incoming weight, not `x`?",
      "answer": "`dL/da1 = delta2 * w2 = +1.5` (`upstream signal propagating backward through Layer 2`).",
      "hint": "Hidden activation grad."
    },
    {
      "id": "bp8_faq_22_local_rules",
      "question": "Which 2 numbers from the Forward Pass never appear explicitly inside `dL/dw2`?",
      "answer": "`x` (`used only in Layer 1`) and `b2` (`absorbs constant shift into y_hat`).",
      "hint": "Layer localization."
    },
    {
      "id": "bp8_faq_23_err_15",
      "question": "If someone prints `dw1 = +1.5`, what exact multiplication did they forget?",
      "answer": "They stopped at `delta1 = +1.5` (`db1`) and forgot to multiply by Layer 1 input `x = 2.0`!",
      "hint": "Missed * x."
    },
    {
      "id": "bp8_faq_24_next_ex2",
      "question": "What comes immediately AFTER computing `(dW2=1.0, db2=1.0, dW1=3.0, db1=1.5)`?",
      "answer": "Simultaneous Gradient Descent parameter updates (`Worked Example 2: theta_new = theta_old - eta * grad`)!",
      "hint": "Next step."
    },
    {
      "id": "bp8_faq_25_summary",
      "question": "Summarize Worked Example 1 in one line of numbers.",
      "answer": "Forward `(z1=1, a1=1, y_hat=2, L=0.5)` -> Backward `(delta2=1.0, dW2=1.0, db2=1.0, delta1=1.5, dW1=3.0, db1=1.5)`.",
      "hint": "Summary line."
    }
  ]
};

export default function Topic8() {
  return (
    <BackpropTopicShell
      topicIndex={8}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
