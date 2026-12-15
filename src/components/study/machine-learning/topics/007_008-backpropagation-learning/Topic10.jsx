import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic10_files/numerical_exercises_lab.py?raw";
import noteText from "./topic10_files/topic10_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Numerical Exercises",
  "badgeCategory": "Quantitative Problem Set • Sigmoid+BCE, Dead ReLU Gating & Matrix Batch Calculus",
  "studioMode": "chain",
  "heroSummary": "**Numerical Exercises** master **3 exam-tested Backpropagation variations** beyond basic ReLU+MSE: **(A) Sigmoid + Binary Cross-Entropy (`a1=0.5, y_hat=0.5, y=1.0 -> delta2=-0.5, dW2=-0.25, delta1=-0.25`)**, **(B) Dead ReLU Blocking (`z1=-1.5 < 0 -> dW2=delta1=dW1=db1=0, ONLY b2 moves!`)**, and **(C) Multi-Sample Matrix Backprop (`B=2, 2-2-1`)**—every digit checked identically in NumPy!",
  "kpis": [
    {
      "label": "Ex A: Sigmoid+BCE",
      "value": "delta2=-0.5, delta1=-0.25",
      "sub": "Sigmoid deriv 0.5*(1-0.5)=0.25 attenuates by 4x!"
    },
    {
      "label": "Ex B: Dead ReLU Gate",
      "value": "dW1=0, db1=0, dW2=0",
      "sub": "z1=-1.5 -> a1=0 freezes hidden layer, only b2 moves!"
    },
    {
      "label": "Ex C: Matrix Batch",
      "value": "dW = A.T @ delta / B",
      "sub": "Exact 2-sample batch sum + transpose shapes!"
    },
    {
      "label": "NumPy Verification",
      "value": "All < 1e-10 vs FD",
      "sub": "Zero approximation errors across all 3!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Canonical Numerical Exercises With Complete Worked Derivations",
      "body": "**Exercise A (`Sigmoid Hidden + Sigmoid BCE Output`)**: `x = 1.0, w1 = 0.0, b1 = 0.0 -> z1 = 0.0 -> a1 = sig(0) = 0.50` (`sig'(0) = 0.5*0.5 = 0.25`); `w2 = 2.0, b2 = -1.0 -> z2 = 2.0*0.5 - 1.0 = 0.0 -> y_hat = sig(0) = 0.50`, Target `y = 1.0`, `L_BCE = -ln(0.5) = 0.69315`. Reverse: **`delta2 = y_hat - y = -0.50`** (`clean BCE+Sigmoid cancellation!`), **`dW2 = -0.5*0.5 = -0.25`**, **`db2 = -0.50`**, **`delta1 = (-0.5 * 2.0) * 0.25 = -0.25`**, **`dW1 = -0.25, db1 = -0.25`**! **Exercise B (`Dead ReLU Gate`)**: `x = 2.0, w1 = -1.0, b1 = 0.5 -> z1 = -1.5 -> a1 = 0.0`, `w2 = 3.0, b2 = 1.0 -> y_hat = 1.0`, Target `y = 2.0` -> **`delta2 = -1.0, db2 = -1.0`, while `dW2 = delta1 = dW1 = db1 = 0.0`!**",
      "bulletPoints": [
        "**Exercise C (`Batch Matrix 2-2-1`)**: Given `X (2x2) = Identity`, `W1 = [[1, 0], [0, -1]]` (`ReLU`), `W2 = [[2], [1]]`, `y = [[1], [1]]`, trace `Z1, A1, dZ2, dW2, dZ1, dW1` (`remembering division by B=2!`).",
        "Notice how Sigmoid's **`0.25`** max slope shrinks `delta1` by **`4x`** right across 1 layer (`whereas ReLU passed 1.0x unattenuated!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Practicing Non-ReLU, Dead-Gate & Matrix Variations Prevents Exam Mistakes",
      "body": "Almost every subtle Backpropagation exam or interview trap modifies **ONE component** cleanly: swapping MSE -> **Binary Cross-Entropy**, flipping a sign so **`z1 < 0`**, or expanding scalars -> **2D batch matrices `(B, D)`**! Students who memorize ONLY ReLU+MSE get tripped up on Sigmoid `a*(1-a)` derivatives, forget `1/B` batch normalization, or miscalculate `A1 = 0` masking `dW2` cleanly!",
      "bulletPoints": [
        "Dead ReLU kills **BOTH `dW1/db1` (`via ReLU'=0`) AND `dW2` (`via a1=0`)**—leaving ONLY `db2` active!",
        "In Sigmoid + BCE output, students often multiply `(p - y)` by `p(1-p)` AGAIN by mistake (`double-counting cancelled sigmoid derivative!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic Checklist for Solving Any Unseen Numerical Backprop Problem",
      "body": "Follow this 4-step drill cleanly on every exam exercise: **(1) Forward Pass Box (`write z_l, a_l, L cleanly`)**, **(2) Identify Output Delta Law (`MSE -> (yh-y)/B` vs `Sigmoid+BCE -> (p-y)/B`)**, **(3) Apply Layer-by-Layer Matrix/Scalar Chain (`upstream * W^T * phi'(z)`)**, **(4) Sanity Check Sign, Dimensions & Zero-Gates (`z<0 => grad=0`)**!",
      "bulletPoints": [
        "For Sigmoid output with **MSE** instead of **BCE**, DO NOT cancel `p(1-p)`: `delta2 = (p - y) * p * (1 - p)` (`vanishing near saturated p=0 or 1!`).",
        "For **Tanh**, remember `tanh'(z) = 1 - a^2` (`e.g., at a=0, slope=1.0; at a=0.8, slope=0.36`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Updating Exercise A at `eta = 0.5` (`Observing Loss Drop`)",
      "body": "At `eta = 0.5`, Exercise A updates: `w2_new = 2.0 - 0.5(-0.25) = 2.125`, `b2_new = -1.0 - 0.5(-0.50) = -0.75`, `w1_new = 0.125`, `b1_new = 0.125`! New forward pass emits `z1_new = 0.25 -> a1_new = sig(0.25) = 0.56218 -> z2_new = 0.4446 -> y_hat_new = 0.60936`, slashing BCE Loss cleanly from `0.69315 -> 0.49535` (`-28.5%` in 1 step!).",
      "bulletPoints": [
        "Check every decimal precision (`0.5621765 -> 0.60936`) in our Python lab below!",
        "Always state exact Loss formulation (`with or without 0.5 factor, mean vs sum over B`) before deriving `delta^(L)`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Three Locksmith Keys for Every Backprop Door",
      "text": "**Key 1** (`Sigmoid+BCE`): output gate cancels `p(1-p)`, hidden gate shrinks by `a(1-a)`. **Key 2** (`Dead ReLU`): closed door stops BOTH upstream `dW1` AND outgoing `dW2`. **Key 3** (`Matrix Batch`): check `(B, D).T @ (B, H) -> (D, H)`!"
    },
    {
      "title": "Toll Booth Attenuation (`0.25x` Per Sigmoid Layer)",
      "text": "Unlike ReLU's open highway (`1.0x`), Sigmoid charges a `75%` derivative toll EVEN at its maximum slope `z=0`—so 4 hidden Sigmoid layers shrink gradients by `0.25^4 = 1/256`!"
    }
  ],
  "comparisonTable": {
    "title": "Summary Answer Key — Exercises A, B, and C",
    "headers": [
      "Exercise",
      "Setup Summary",
      "Key Forward Numbers",
      "Exact Gradients (`Verified in Lab`)",
      "Core Exam Trap"
    ],
    "rows": [
      [
        "**Ex A**",
        "1-1-1 Sigmoid+BCE (`x=1, w1=0, b1=0, w2=2, b2=-1, y=1`)",
        "`a1=0.5, y_hat=0.5, L=0.6931`",
        "`d2=-0.5, dW2=-0.25, db2=-0.5, d1=-0.25, dW1=-0.25, db1=-0.25`",
        "Don't multiply `d2` by `0.25` at output!"
      ],
      [
        "**Ex B**",
        "1-1-1 Dead ReLU (`x=2, w1=-1, b1=0.5, w2=3, b2=1, y=2`)",
        "`z1=-1.5, a1=0, y_hat=1, L=0.5`",
        "`d2=-1.0, db2=-1.0`, **`dW2=d1=dW1=db1=0.0`**",
        "Dead `a1=0` zeroes `dW2` TOO!"
      ],
      [
        "**Ex C**",
        "2-2-1 Batch `B=2`, `X=I`, `W1=diag(1,-1)`, `W2=[2,1]^T`, `y=[1,1]`",
        "`Z1=diag(1,-1), A1=[[1,0],[0,0]], yh=[2,0]`",
        "`dZ2=[[0.5],[-0.5]], dW2=[[0.5],[0]], db2=0, dW1=[[1,0],[0,0]]`",
        "Divide MSE by `B=2`; col-2 dead!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "BCE + Sigmoid Cancellation",
      "definition": "Multiplying BCE derivative `(-y/p + (1-y)/(1-p))` by Sigmoid derivative `p(1-p)` algebraically cancels denominators cleanly into `(p - y)`.",
      "relevance": "Applies strictly at Output `Z^(L)`, NOT hidden Sigmoids!"
    },
    {
      "term": "Double-Zero ReLU Shutdown",
      "definition": "When `z1 < 0`, BOTH forward output `a1 = 0` (killing `dW2`) AND derivative `ReLU'(z1) = 0` (killing `delta1, dW1, db1`) vanish together.",
      "relevance": "Only `db2` escapes cleanly!"
    },
    {
      "term": "Half-MSE Batch Factor (`1/(2B)`)",
      "definition": "Writing `L = (1/(2B)) * sum(y_hat - y)^2` yields exact batch-averaged residual `dL/dy_hat = (y_hat - y)/B`.",
      "relevance": "Tested in Exercise C (`B = 2`)."
    },
    {
      "term": "Dimension-Matching Rule",
      "definition": "Checking that `dW^(l) = A^(l-1).T @ delta^(l)` produces `(D_in, B) @ (B, D_out) = (D_in, D_out)` matching `W^(l)`.",
      "relevance": "Prevents transpose swaps instantly."
    }
  ],
  "formulas": [
    {
      "name": "Ex A (Sigmoid Hidden + BCE Out)",
      "equation": "delta2 = p - y = -0.5;   delta1 = (delta2 * w2) * a1*(1-a1) = (-1.0)*(0.25) = -0.25",
      "note": "Hidden shrinks 4x at z1=0!"
    },
    {
      "name": "Ex B (Dead ReLU Gate)",
      "equation": "z1 = -1.5 < 0  =>  a1 = 0, ReLU'=0  =>  dW2 = 0, delta1 = 0, dW1 = 0, db1 = 0 (only db2 = -1)",
      "note": "Watch `a1=0` killing `dW2` too!"
    },
    {
      "name": "Ex C (Batch B=2 Matrix Step)",
      "equation": "dZ2 = (y_hat - y) / 2 = [[0.5], [-0.5]];   dW2 = A1.T @ dZ2 = [[0.5], [0.0]]",
      "note": "Second sample ReLU `z=-1` killed neuron 2!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exercise C Deep Dive (`Batch Matrix Shape Discipline`)",
      "title": "Row-0 Alive, Row-1 Dead Inside the Same Mini-Batch!",
      "detail": "Sample `0` activates Neuron `1` (`z=[1, 0] -> a=[1, 0], yh=2, dZ2=+0.5`), pushing `W1[0,0]` down (`dW1[0,0] = +1.0`). Sample `1` hits Neuron `2` negative (`z=[0, -1] -> a=[0, 0], yh=0, dZ2=-0.5`), updating `db2` (`+0.5 - 0.5 = 0` net cancel!) while leaving `W1[:,1]` untouched at `0`!",
      "outcome": "Shows realistic per-sample selective routing inside batch matrix math."
    },
    {
      "domain": "Sigmoid + MSE Comparison Counter-Check",
      "title": "Contrast `Sigmoid + MSE` vs `Sigmoid + BCE` on Ex A (`p=0.5, y=1.0`)",
      "detail": "Switching Loss from BCE to Half-MSE (`0.5*(p-y)^2`) restores the output derivative `p(1-p) = 0.25`, cutting **`delta2` down `4x` (`-0.5 -> -0.125`)** and **`delta1` down `4x` (`-0.25 -> -0.0625`)**!",
      "outcome": "Proves why Classification pairs Sigmoid with BCE, NEVER MSE!"
    }
  ],
  "pitfalls": [
    {
      "title": "Multiplying `delta2 = (y_hat - y)` by `y_hat*(1-y_hat)` Under BCE Loss",
      "detail": "Already cancelled by `-y/p + (1-y)/(1-p)`! Doing it twice shrinks output gradients `4x` (`even worse near p->0/1!`)."
    },
    {
      "title": "Thinking `dW2 != 0` When `a1 = 0` in Exercise B",
      "detail": "`dW2 = delta2 * a1 = (-1.0) * (0.0) = 0.0`! Zero hidden output gives zero gradient to `w2` too."
    },
    {
      "title": "Dropping `1/B` Factor on Mean Batch Loss",
      "detail": "Without `/ B`, batch gradients scale linearly with batch size `B`, forcing unstable LR retuning whenever `B` changes."
    }
  ],
  "bestPractices": [
    {
      "title": "Write Down Explicit Loss Prefix First (`Mean vs Sum, 0.5 vs 1.0`)",
      "detail": "90% of factor-of-2 disagreements come from mismatched loss normalization constants."
    },
    {
      "title": "Compute Matrix Transpose Shapes Before Multiplying Numbers",
      "detail": "Confirming `(2, 2).T @ (2, 1) -> (2, 1)` stops dimension errors before arithmetic begins."
    },
    {
      "title": "Verify Hidden ReLU Gates Element-Wise (`mask = Z1 > 0`)",
      "detail": "Write `0/1` mask matrix explicitly next to `A1` before backward multiplication."
    }
  ],
  "hintPrompt": "Check EVERY single digit across Exercises A (`Sigmoid+BCE`), B (`Dead ReLU`), and C (`Batch 2-2-1`) against Centered Finite Differences in `Topic 10 Lab`!",
  "diagnosticQuestions": [
    {
      "id": "bp10_dq1",
      "scenario": "In Exercise A (`x=1, w1=0, b1=0, Sigmoid -> w2=2, b2=-1, Sigmoid+BCE, y=1`), we found `a1=0.5` and `y_hat=0.5`. What is the exact value of `delta1 = dL/dz1`?",
      "options": [
        {
          "label": "A",
          "text": "`-1.00`"
        },
        {
          "label": "B",
          "text": "`-0.50`"
        },
        {
          "label": "C",
          "text": "`-0.25` (`delta2=-0.5 * w2=2.0 * a1(1-a1)=0.25`)"
        },
        {
          "label": "D",
          "text": "`+0.25`"
        }
      ],
      "correct": "C",
      "explanation": "`delta2 = y_hat - y = -0.5`. Multiplying by `w2 = 2.0` gives `dL/da1 = -1.0`, and Sigmoid slope `0.5*(1-0.5) = 0.25` yields `delta1 = -0.25`!"
    },
    {
      "id": "bp10_dq2",
      "scenario": "In Exercise B (`x=2, w1=-1, b1=0.5 -> z1=-1.5 < 0`, `ReLU`, `w2=3, b2=1 -> y_hat=1, y=2, Half-MSE`), which parameter(s) receive a NON-ZERO gradient?",
      "options": [
        {
          "label": "A",
          "text": "All four parameters (`w1, b1, w2, b2`)"
        },
        {
          "label": "B",
          "text": "ONLY `b2` (`db2 = -1.0`); `w2`, `w1`, and `b1` all have exact gradient `0.0`!"
        },
        {
          "label": "C",
          "text": "`w2` and `b2` (`since Layer 2 output has error`)"
        },
        {
          "label": "D",
          "text": "None (`loss gradient vanishes everywhere`)"
        }
      ],
      "correct": "B",
      "explanation": "Because `a1 = ReLU(-1.5) = 0.0`, `dW2 = delta2 * 0 = 0`, AND `ReLU' = 0` cuts `delta1 = dW1 = db1 = 0`—leaving ONLY `db2 = y_hat - y = -1.0`!"
    }
  ],
  "teacherNote": "Give students 8 minutes to solve Exercise A (`Sigmoid+BCE`) and Exercise B (`Dead ReLU`) by hand, then run `numerical_exercises_lab.py` live—catching the subtle `dW2 = 0` in Exercise B (`because a1=0!`) and `delta2 = -0.5` (`no extra 0.25!`) in Exercise A makes this lesson unforgettable.",
  "faqs": [
    {
      "id": "bp10_faq_1_exA_bce",
      "question": "In Exercise A, why did output `delta2` equal `-0.5` instead of `-0.5 * 0.25 = -0.125`?",
      "answer": "Because BCE loss derivative `-1/p` cancels Sigmoid's `p(1-p)` algebraically at the output layer (`leaving clean p - y`), UNLIKE MSE!",
      "hint": "BCE cancels at out."
    },
    {
      "id": "bp10_faq_2_exA_hid",
      "question": "Why DID hidden `delta1` multiply by `0.25` in Exercise A?",
      "answer": "Hidden layers receive upstream error from weights `w2`, NOT directly from BCE log-loss—so Sigmoid's `a1*(1-a1) = 0.25` STILL applies there!",
      "hint": "Hidden still scales."
    },
    {
      "id": "bp10_faq_3_exA_mse",
      "question": "If Exercise A used **MSE** loss (`0.5*(y_hat-1)^2`) instead of BCE, what becomes `delta2` and `delta1`?",
      "answer": "`delta2` shrinks `4x` to `-0.125`, and `delta1` shrinks `4x` to `-0.0625`!",
      "hint": "4x smaller MSE."
    },
    {
      "id": "bp10_faq_4_exA_drop",
      "question": "What is the BCE loss drop in Exercise A after 1 step at `eta = 0.5`?",
      "answer": "Drops `28.5%` from `ln(2) = 0.6931` cleanly down to `0.4953`!",
      "hint": "Verified drop."
    },
    {
      "id": "bp10_faq_5_exB_dw2",
      "question": "In Exercise B (`z1 = -1.5`), why is `dL/dw2 = 0.0` even though `y_hat (1.0) != y (2.0)`?",
      "answer": "`dL/dw2 = delta2 * a1`. Since `ReLU(-1.5) = 0.0`, Layer 2 sees ZERO signal from `w2`, making `w2` irrelevant to current output!",
      "hint": "a1=0 kills dW2."
    },
    {
      "id": "bp10_faq_6_exB_db2",
      "question": "In Exercise B, why can `b2` STILL learn (`db2 = -1.0`)?",
      "answer": "Because `y_hat = w2*a1 + b2` gives `dy_hat/db2 = 1.0` regardless of `a1 = 0`!",
      "hint": "Bias escapes."
    },
    {
      "id": "bp10_faq_7_exC_db2",
      "question": "In Exercise C (`B = 2`), why is `db2 = 0.0` even though BOTH samples had huge errors (`+1.0` and `-1.0`)?",
      "answer": "Sample 0 pushed `+0.5` while Sample 1 pulled `-0.5` equally (`+0.5 - 0.5 = 0.0` net bias cancel!).",
      "hint": "Opposing errors."
    },
    {
      "id": "bp10_faq_8_exC_dead",
      "question": "In Exercise C, why is `dW1[1, 1] = 0.0`?",
      "answer": "Sample 1 produced `z_{1,1} = -1 < 0` on Hidden Neuron 2 (`dead gate`), masking its row in `(Z1 > 0)` to exact `0`!",
      "hint": "Neuron 2 dead."
    },
    {
      "id": "bp10_faq_9_sum_vs_mean",
      "question": "Suppose Loss uses `.sum()` instead of `.mean()` across batch `B = 2` in Exercise C. How do ALL gradients change?",
      "answer": "Every gradient doubles (`2x` larger because no `/ 2.0` average)! Notice FD verify stays exact only if BOTH analytic & FD use identical loss formula.",
      "hint": "2x scaling."
    },
    {
      "id": "bp10_faq_10_exA_sign",
      "question": "How do you quickly verify signs in Exercise A (`p = 0.5, y = 1.0`)?",
      "answer": "Prediction `0.5 < Target 1.0` means network output is TOO LOW—since `w2 = +2.0 > 0` and `a1 > 0`, increasing parameters raises output, so ALL 4 gradients MUST be NEGATIVE!",
      "hint": "Sign audit."
    },
    {
      "id": "bp10_faq_11_tanh_ex",
      "question": "What if Exercise A used **Tanh** (`tanh(0) = 0`) instead of **Sigmoid** at Layer 1?",
      "answer": "`a1 = 0.0`, `tanh'(0) = 1.0`, `y_hat = sig(-1) = 0.2689 -> delta2 = -0.7311 -> dW2 = 0.0`, `delta1 = -1.4622` (`since tanh'(0)=1!`).",
      "hint": "Tanh contrast."
    },
    {
      "id": "bp10_faq_12_x_one",
      "question": "Can two parameters have equal numerical gradient magnitude (`dW1 = db1 = -0.25`) cleanly?",
      "answer": "Yes—whenever incoming scalar input `x = 1.0`, `delta1 * x == delta1 * 1.0` identically!",
      "hint": "When x=1."
    },
    {
      "id": "bp10_faq_13_exC_mod",
      "question": "What happens in Exercise C if we replace `W1[1,1] = -1.0` with `+1.0`?",
      "answer": "Sample 1's Hidden Neuron 2 turns active (`z = +1`), `y_hat[1] = 1.0` matching `y[1] = 1.0`, giving zero error on Sample 1!",
      "hint": "Sample 1 exact."
    },
    {
      "id": "bp10_faq_14_ln2",
      "question": "Why is `L = -ln(0.5) = 0.6931` a famous benchmark baseline in binary classification?",
      "answer": "Every untrained coin-flip model predicting `p = 0.5` starts right at `ln(2) = 0.6931`—if your initial loss is much higher, check class init bias!",
      "hint": "Coin-flip loss."
    },
    {
      "id": "bp10_faq_15_div_once",
      "question": "When doing manual matrix backprop (`Ex C`), should you divide by `B` inside `dZ2`, inside `dW`, or BOTH?",
      "answer": "ONLY ONCE—putting `/ B` inside terminal `dZ^(L)` flows automatically into every `dW` and `db` cleanly (`doing both would divide by B^2!` ).",
      "hint": "Divide once!"
    },
    {
      "id": "bp10_faq_16_lab_tol",
      "question": "In `Topic 10 Lab`, what tolerance checked Exercise A against Centered Finite Differences?",
      "answer": "`atol = 1e-9` (`exact analytical match!`).",
      "hint": "1e-9 match."
    },
    {
      "id": "bp10_faq_17_neg_w2_exA",
      "question": "If `w2` were `-2.0` (`keeping y_hat=0.5`? wait `b2=+1.0`) in Exercise A, what flips sign?",
      "answer": "`dW1` and `db1` flip from `-0.25` to **`+0.25`** because blame routes through `-2.0`!",
      "hint": "Weight flips L1."
    },
    {
      "id": "bp10_faq_18_relu_no_van",
      "question": "Why doesn't ReLU have `max slope = 0.25` saturation?",
      "answer": "Linear positive ray maintains slope `1.0` all the way to `+infinity`, preventing vanishing attenuation on active neurons.",
      "hint": "Linear slope 1."
    },
    {
      "id": "bp10_faq_19_sat_check",
      "question": "What is the fastest way to catch a forgotten activation derivative `phi'(z)` in numerical problems?",
      "answer": "Test `z` values far in saturation (`e.g., z = 5` for Sigmoid): finite-diff gradient drops near `0`, immediately catching unmasked steps!",
      "hint": "Saturated check."
    },
    {
      "id": "bp10_faq_20_exC_shapes",
      "question": "In Exercise C, what shape are `A1`, `dZ2`, and `dW2`?",
      "answer": "`A1: (2, 2)`, `dZ2: (2, 1)`, so `dW2 = A1.T @ dZ2` has shape `(2, 2) @ (2, 1) = (2, 1)` matching `W2`!",
      "hint": "Shape consistency."
    },
    {
      "id": "bp10_faq_21_exB_loss",
      "question": "Why did Exercise B still yield `Loss = 0.5` despite Layer 1 being dead?",
      "answer": "Because output bias `b2 = 1.0` gave `y_hat = 1.0` vs target `2.0`, generating residual `-1.0` (`Loss = 0.5`).",
      "hint": "Bias baseline."
    },
    {
      "id": "bp10_faq_22_no_wake",
      "question": "After `db2 = -1.0` updates `b2` in Exercise B (`eta = 0.1 -> b2 = 1.1`), does `a1` wake back up?",
      "answer": "No—`b2` only adjusts Layer 2 bias; until inputs `x` push `w1*x + b1 > 0` (`e.g. negative x` if `w1 < 0`), hidden neuron stays dead for positive `x`!",
      "hint": "b2 won't wake L1."
    },
    {
      "id": "bp10_faq_23_leaky_exB",
      "question": "If someone uses `LeakyReLU(alpha = 0.1)` in Exercise B (`z1 = -1.5`), what changes?",
      "answer": "`a1 = -0.15` (`non-zero!`), `LeakyReLU' = 0.1` (`non-zero!`), so ALL 4 weights receive real gradients (`no dead neurons!` ).",
      "hint": "Leaky fixes B."
    },
    {
      "id": "bp10_faq_24_univ_eq",
      "question": "What single equation governs `delta^(l)` across ALL 3 exercises (`A, B, C`)?",
      "answer": "`delta^(l) = (delta^(l+1) @ W^(l+1).T) * phi'(Z^(l))`!",
      "hint": "Universal core."
    },
    {
      "id": "bp10_faq_25_summary",
      "question": "Summarize what Topic 10's 3 numerical drills solidify.",
      "answer": "Exact Sigmoid+BCE cancellation vs hidden attenuation, ReLU double-zero gating, and batch matrix shapes (`/B` once).",
      "hint": "Concise summary."
    }
  ]
};

export default function Topic10() {
  return (
    <BackpropTopicShell
      topicIndex={10}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
