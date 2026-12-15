import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic11_files/practice_problems_lab.py?raw";
import noteText from "./topic11_files/topic11_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Practice Problems",
  "badgeCategory": "Diagnostic Case Challenges • Bug Hunts, ResNet Fan-Out, Vanishing Depth & Non-Linear Convergence",
  "studioMode": "cycle",
  "heroSummary": "**Practice Problems** put your Backpropagation intuition under **real engineering stress-tests** across 5 realistic diagnostic challenges: **(1) Spotting Broken Gradient Implementations via Finite Diff (`missing 1-A^2 or missing /B`)**, **(2) ResNet Skip Fan-Out Gradient Proof**, **(3) Accumulating `.grad` Bugs**, **(4) Sigmoid vs ReLU 8-Layer Vanishing Audit**, and **(5) Solving Non-Linear Concentric Rings cleanly in pure NumPy**!",
  "kpis": [
    {
      "label": "Bug Hunt Skill",
      "value": "RelErr > 1e-3 Alert",
      "sub": "FD check catches missing /B & phi' instantly!"
    },
    {
      "label": "ResNet Skip Math",
      "value": "W_eff = W^T + I",
      "sub": "Identity branch guarantees +1.0 gradient floor!"
    },
    {
      "label": "8-Layer Gradient",
      "value": "Sig ~1e-5 vs ReLU ~1",
      "sub": "Measured exact L1 norm ratio in Topic 11 Lab!"
    },
    {
      "label": "Capstone Task",
      "value": "Concentric Rings >=98%",
      "sub": "Full 2-16-16-1 ReLU MLP trained from scratch!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Five Real-World Backpropagation Practice Problems & Code-Review Challenges",
      "body": "**Problem 1 (`Broken Custom Layer`)**: A teammate's MLP backward function emits `dW1` matching `1/B`-scaled FD **ONLY AT `B = 1`**, failing `8x` off at `B = 8`, OR fails on `Tanh` (`dropping 1 - A^2`!). **Problem 2 (`ResNet Skip Block`)**: Derive backward pass through `y = ReLU(W1 x + b1) + x`. **Problem 3 (`Training Divergence`)**: Loss drops for 2 steps then spikes to `NaN` (`missing zero_grad()`!). **Problem 4 (`8-Layer Depth Collapse`)**: Layer 1 stops updating in an 8-layer Sigmoid stack while ReLU/Skip thrives! **Problem 5 (`Concentric Circles`)**: Solve non-linear nested rings cleanly!",
      "bulletPoints": [
        "Every problem forces **first-principles reasoning** (`shape checks, finite-diff ratios, chain-rule fan-out, and loss telemetry`) rather than black-box API calls.",
        "All 5 scenarios execute and assert automatically in `practice_problems_lab.py`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Debugging Backprop Failures Beats Blind Hyperparameter Guessing",
      "body": "Engineers commonly waste days tweaking learning rates from `0.001` to `0.0001` when the actual root cause is a **silent `dW` bug**: missing `1/B`, transposed mask, stale `zero_grad`, saturated Sigmoid vanishing (`grad = 1e-6`), or broken skip accumulation! A single 10-line diagnostic (`Gradcheck + Per-Layer Grad Norm Histogram`) exposes the exact failing line within **15 seconds**!",
      "bulletPoints": [
        "Rule of thumb: **Ratio Test (`grad_analytic / grad_fd == 4.0` -> missing `/B` when `B=4`, `== 2.0` -> forgot `0.5` factor, arbitrary mismatch -> broken `phi'` or transpose!)**.",
        "Skip connections `F(x) + x` inject `+I` directly into every layer's backward Jacobian—mathematically guaranteeing gradients bypass dead/saturating blocks!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Solving Each of the 5 Practice Problems Step by Step",
      "body": "For **Problem 1**, compare `(L(w+eps)-L(w-eps))/(2*eps)` against your backward code: factor-of-B error proves un-normalized `dZ^(L)`. For **Problem 2**, fan-out sums BOTH reverse paths cleanly: **`dx = dF_dx + dy`** (`i.e. dZ @ W.T + dy`!). For **Problem 4**, compute `||dW1|| / ||dW8||` after 1 backward pass: **8-layer Sigmoid collapses by ~`10^5`x**, whereas **He-initialized ReLU + Skip stays `O(1)`**!",
      "bulletPoints": [
        "**Problem 5 Solution**: Two concentric circular classes (`radius < 0.6` vs `> 0.9`) have zero linear separation—a **2-16-16-1 ReLU MLP** achieves **`>= 98%` validation accuracy** within 300 Momentum+Backprop cycles!",
        "Always log **per-layer gradient norms (`Layer 1` through `Layer L`)** side-by-side when debugging deep networks."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Graduation Checklist Before Tackling CNNs, RNNs (`BPTT`), and Transformers",
      "body": "Once you pass all 5 Backpropagation Practice Problems (`gradcheck < 1e-8`, fan-out skip proof, `zero_grad` control, depth gradient audit, and non-linear MLP convergence), you possess **100% of the mathematical machinery** behind **Conv2D Backprop (`transposed convolution`)**, **RNN BPTT (`summing shared step grads`)**, and **Transformer Attention Backprop (`Softmax + QKV` Jacobian)**!",
      "bulletPoints": [
        "Convolutions simply reuse local patch weight-sharing sums; Attention simply chains Softmax Jacobian back to `Q, K, V`!",
        "Next up: test complete mastery on the **Topic 12 Master Assessment (`50-Question Exam from 130 Curated MCQs`)**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Medical Triage Using Gradient Vital Signs",
      "text": "Instead of blindly changing medicine doses (`tuning eta`), a doctor checks **blood pressure per layer (`grad norm histogram`)** and runs a **truth calibration (`finite-diff gradcheck`)** to pinpoint the exact blocked artery!"
    },
    {
      "title": "Emergency Bypass Bridge (`Skip Connection + x`)",
      "text": "When traffic jams on Main Street (`F(x)` saturates to `0.01`), the **Identity Bypass Overpass (`+ x`)** still funnels `100%` (`1.0x`) of emergency gradient traffic directly upstream!"
    }
  ],
  "comparisonTable": {
    "title": "Diagnostic Playbook for the 5 Practice Problems",
    "headers": [
      "Symptom Observed",
      "Exact Root Cause",
      "Diagnostic Ratio / Signal",
      "1-Line Fix"
    ],
    "rows": [
      [
        "Pass at `B=1`, fail `B=16` (`16x off!`)",
        "Forgot `/ B` in terminal `dZ^(L)`",
        "`analytic / finite_diff == 16.0`",
        "Divide `dZ^(L)` by `len(X)`!"
      ],
      [
        "RelErr ~0.4 on `Tanh` custom layer",
        "Forgot `* (1 - A^2)` chain factor",
        "Matches ONLY near `A = 0`",
        "Multiply incoming delta by `1 - A**2`"
      ],
      [
        "Loss explodes `Step 1->3` then `NaN`",
        "Forgot `zero_grad()` between steps",
        "`grad_norm` grows linearly each step",
        "Reset `dW=0, db=0` every cycle"
      ],
      [
        "`||dW1||` is `1e-5 * ||dW8||` in 8-layer net",
        "Sigmoid depth vanishing (`0.25^7`)",
        "Exponential decay Layer `8 -> 1`",
        "Switch to **He ReLU + Skip `+ x`**"
      ],
      [
        "Skip block `y = F(x) + x` misses `+dy`",
        "Dropped fan-out identity branch",
        "`dx` matches `F` only (`misses +1.0`)",
        "Add `dx = dx_F + dy`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Finite-Difference Diagnostic Ratio (`g_ana / g_num`)",
      "definition": "Ratio between analytical backward output and centered numerical difference; exact multipliers (`B`, `2.0`) instantly pinpoint missing constants.",
      "relevance": "Fastest backprop bug detector."
    },
    {
      "term": "Residual Identity Bridge (`y = F(x) + x`)",
      "definition": "Adding block input directly to output (`dy/dx = dF/dx + I`), ensuring gradients propagate unattenuated even if `dF/dx -> 0`.",
      "relevance": "Enables 100+ layer networks cleanly."
    },
    {
      "term": "Layer-Wise Gradient Norm Histogram",
      "definition": "Tracking `||dW^(l)||_2` across `l = 1..L` simultaneously to spot vanishing bottlenecks (`L1 << L_out`) vs exploding blowups (`L1 >> L_out`).",
      "relevance": "Solved Problem 4 cleanly."
    },
    {
      "term": "Concentric Rings Separability Test",
      "definition": "Non-linear binary rings (`inner disk vs outer annulus`) unsolvable by single hyperplanes, requiring >=2 hidden layers trained by Backprop.",
      "relevance": "Problem 5 capstone check."
    }
  ],
  "formulas": [
    {
      "name": "Residual Skip Backward Law",
      "equation": "y = F(x) + x   ==>   dL/dx = (dL/dy) * dF/dx + (dL/dy) * I",
      "note": "Both paths SUM at the input fan-out!"
    },
    {
      "name": "8-Layer Sigmoid Gradient Floor",
      "equation": "||dW^(1)|| / ||dW^(8)|| <= (0.25 * ||W||)^7  (vanishes rapidly!)",
      "note": "Measured ~10^4x stronger in ReLU+Skip!"
    },
    {
      "name": "Exact RelErr Check Threshold",
      "equation": "RelErr = |g_ana - g_num| / max(1e-12, |g_ana| + |g_num|) < 1e-7",
      "note": "Anything > 1e-3 signals a real Backprop bug!"
    }
  ],
  "caseStudies": [
    {
      "domain": "8-Layer Depth Benchmark (`Practice Problem 4`)",
      "title": "Measuring Exact Layer 1 Gradient Magnitude: Sigmoid vs ReLU vs Skip-ResNet",
      "detail": "On identical `B=16, D=8` stacks initialized cleanly (`Xavier/He`), 8-layer Sigmoid Layer-1 gradient norm crashes to `~1e-5`, while 8-layer He-ReLU preserves `~1e-2` and Skip-ReLU retains strong `O(1)` signal!",
      "outcome": "Quantitative proof directly inside `practice_problems_lab.py`."
    },
    {
      "domain": "Non-Linear Classification (`Practice Problem 5`)",
      "title": "Training `2-16-16-1` ReLU MLP to >=98% Accuracy on Concentric Rings",
      "detail": "Generated `120` 2D concentric circle points (`inner r < 0.55`, `outer r > 0.85`). Pure-NumPy Momentum Backprop trains a 2-hidden-layer ReLU network smoothly to `>= 98%` accuracy!",
      "outcome": "Loss drops cleanly `0.69 -> < 0.04`!"
    }
  ],
  "pitfalls": [
    {
      "title": "Testing Custom Backward ONLY With Input `X = Zeros` or `B = 1`",
      "detail": "Hides missing `/ B` factors (`at B=1, B=1!`) AND hides `Tanh` `(1-A^2)` bugs (`at z=0, A=0 -> 1-A^2=1!`). Always test random non-zero floats at `B >= 4`!"
    },
    {
      "title": "Treating Skip Connections Like Sequential Nodes (`Ignoring +dy`)",
      "detail": "Forgetting `+ dy` cuts out the entire highway advantage of Residual blocks cleanly."
    },
    {
      "title": "Checking ReLU Finite Differences Exact at `z = 0.0`",
      "detail": "Perturbing across the ReLU corner `0.0 +/- eps` mixes slopes `0` and `1`, giving `0.5` numerically (`test away from exact zero, or test smooth Tanh`!)."
    }
  ],
  "bestPractices": [
    {
      "title": "Run Gradcheck on Random Non-Zero Float Inputs With `B >= 5`",
      "detail": "Catches batch-division errors, wrong axis sums, AND missing `phi'(z)` factors simultaneously."
    },
    {
      "title": "Monitor `||grad_L1|| / ||grad_L_last||` On Any New Architecture > 4 Layers",
      "detail": "Keeps depth scaling balanced (`close to 0.1–10x`, never `1e-6x` or `1e+6x`)."
    },
    {
      "title": "Pair Momentum + He Init on Deep ReLU MLPs",
      "detail": "Smooths sharp ReLU corners and locks fast stable descent on curved boundaries like Concentric Rings."
    }
  ],
  "hintPrompt": "Run `practice_problems_lab.py` to watch FD catch two deliberate bugs, verify Skip `+ dy`, compare 8-layer Sigmoid vs Skip depth norms, AND solve Concentric Rings >=98%!",
  "diagnosticQuestions": [
    {
      "id": "bp11_dq1",
      "scenario": "Your colleague writes a custom Tanh MLP backward pass. On random inputs (`B = 8`), `analytical_dW1 / finite_diff_dW1` equals exact `8.0000` on Layer 2 (`no activation`) and fluctuates around `~10–14` on Layer 1. Which TWO bugs exist?",
      "options": [
        {
          "label": "A",
          "text": "Learning rate too high AND wrong weight init"
        },
        {
          "label": "B",
          "text": "1. Missing `/ B` (`1/8`) in terminal `dZ2`; AND 2. Missing `* (1 - A1^2)` Tanh derivative on Layer 1 (`so Layer 1 is ALSO larger than true finite diff!`)"
        },
        {
          "label": "C",
          "text": "Bias needs L2 decay AND batch needs shuffling"
        },
        {
          "label": "D",
          "text": "Autograd tape freed twice"
        }
      ],
      "correct": "B",
      "explanation": "Layer 2's exact `8.0x` ratio proves a missing `/ 8` division; Layer 1's extra inflation (`since 1 - A^2 < 1`, omitting it inflates `dW1` further!) catches the missing Tanh derivative simultaneously!"
    },
    {
      "id": "bp11_dq2",
      "scenario": "In a residual block `y = F(x) + x`, during reverse backpropagation we know upstream error `dL/dy`. How does `dL/dx` combine the two branches?",
      "options": [
        {
          "label": "A",
          "text": "`dL/dx = dL/dy * dF/dx` (`only through F(x)`)"
        },
        {
          "label": "B",
          "text": "`dL/dx = (dL/dy * dF/dx) + (dL/dy)` (`SUMS both branches: F's gradient PLUS unattenuated identity highway!`)"
        },
        {
          "label": "C",
          "text": "`dL/dx = (dL/dy) / 2`"
        },
        {
          "label": "D",
          "text": "`dL/dx = (dL/dy * dF/dx) * (dL/dy)`"
        }
      ],
      "correct": "B",
      "explanation": "Because `x` fans out into BOTH `F(x)` and `+ x`, reverse autograd sums incoming sensitivities cleanly (`dL/dx = dL/dF * dF/dx + dL/dy`), protecting gradient magnitude across arbitrary depth!"
    }
  ],
  "teacherNote": "Encourage students to inspect the bug-injection block inside `practice_problems_lab.py` carefully—seeing `Ratio = 8.0000` when `/ B` is omitted is an 'aha!' moment they'll use throughout every custom layer they ever write.",
  "faqs": [
    {
      "id": "bp11_faq_1_ratio_16",
      "question": "If `analytic_dW2 / finite_diff_dW2 == 16.0` cleanly when `B = 16`, what exact bug occurred?",
      "answer": "You forgot to divide terminal `dZ^(L)` (or `dW`) by batch size `B = 16` (`sum vs mean mismatch!`).",
      "hint": "Missing /B."
    },
    {
      "id": "bp11_faq_2_why_b4",
      "question": "Why must finite-difference gradcheck tests ALWAYS run at `B >= 4` with non-zero inputs?",
      "answer": "`B = 1` hides missing `/ B` divisions (`divided by 1 equals unchanged`), and `0` inputs hide broken activation derivatives (`tanh'(0)=1`)!",
      "hint": "Avoid edge traps."
    },
    {
      "id": "bp11_faq_3_skip_grad",
      "question": "In ResNet `y = F(x) + x`, what happens mathematically to `dL/dx`?",
      "answer": "Reverse autograd sums both fan-out branches: `dL/dx = dL/dF * dF/dx + dL/dy` (`+1.0` identity path stays open cleanly!).",
      "hint": "Fan-out sum."
    },
    {
      "id": "bp11_faq_4_depth_diff",
      "question": "In `Practice Problem 4`, why did 8-layer Sigmoid Layer 1 gradients fall `>100x` below Skip-ReLU?",
      "answer": "Repeated multiplication by Sigmoid's `<= 0.25` derivative shrunk `dW1` by `0.25^7 ~ 6e-5`, while Skip preserved `O(1)` flow!",
      "hint": "Depth collapse."
    },
    {
      "id": "bp11_faq_5_relu_kink",
      "question": "Why should you NEVER finite-diff check a ReLU layer right at pre-activation `z = 0.0`?",
      "answer": "The ReLU kink at `0` has undefined derivative (`left slope 0, right slope 1`), making `(L(+eps)-L(-eps))/(2*eps)` emit `0.5` mismatch.",
      "hint": "Avoid ReLU kink."
    },
    {
      "id": "bp11_faq_6_rings_why",
      "question": "Why did the 2-16-16-1 ReLU MLP score `>= 98%` on Concentric Rings (`Problem 5`) while Logistic Regression stalls at `~50%`?",
      "answer": "Hidden ReLU folds bend 2D coordinates radially into separable convex polytopes; linear classifiers draw only 1 flat cut.",
      "hint": "Non-linear fold."
    },
    {
      "id": "bp11_faq_7_no_drop",
      "question": "If Layer 1's gradient norm stays healthy (`~0.1`) while Training Loss STILL refuses to drop over 500 steps, what should you inspect?",
      "answer": "Learning rate too high (`bouncing`), wrong target/loss sign (`- vs +`), or un-shuffled / mis-indexed labels!",
      "hint": "Diagnostic triage."
    },
    {
      "id": "bp11_faq_8_step3_nan",
      "question": "Suppose `model(X)` prints `NaN` immediately on Iteration 3, after Iteration 1 and 2 printed small losses. What caused it?",
      "answer": "Typically missing `zero_grad()` (`gradients explode quadratically`), OR excessive LR causing `exp(z)` overflow (`missing logit clamp!`).",
      "hint": "Step 3 NaN."
    },
    {
      "id": "bp11_faq_9_square_trap",
      "question": "How do you check whether `dW1` has a subtle transpose bug (`delta1 @ X` vs `X.T @ delta1`)?",
      "answer": "If `D != H`, shape mismatch throws a `ValueError` immediately; if `D == H` (`square matrix!`), only **Gradcheck** catches the silent transpose bug cleanly!",
      "hint": "Square matrix trap!"
    },
    {
      "id": "bp11_faq_10_skip_w0",
      "question": "In Problem 2 (`y = tanh(xW) + x`), what happens if `W = 0` everywhere?",
      "answer": "Even with `dF/dx = 0`, `dx` still equals exact `dy != 0` via the `+ x` identity branch!",
      "hint": "Non-zero at W=0."
    },
    {
      "id": "bp11_faq_11_half_ratio",
      "question": "What diagnostic ratio appears if `MSE` loss dropped `0.5` (`L = sum(y_hat-y)^2`) while backward kept `delta = y_hat - y`?",
      "answer": "`analytic / finite_diff == 0.5` everywhere uniformly across all parameters!",
      "hint": "Factor of 0.5."
    },
    {
      "id": "bp11_faq_12_a_vs_z_mask",
      "question": "If a student computes `dZ1 = (dZ2 @ W2.T) * (A1 > 0)` vs `(Z1 > 0)` for ReLU, do they behave identically?",
      "answer": "For standard ReLU (`max(0, z)`), `Z > 0` matches `A > 0` everywhere! Warning: for **Sigmoid/Tanh**, NEVER substitute `(A > 0)`—use `A*(1-A)` or `1-A^2`!",
      "hint": "ReLU mask note."
    },
    {
      "id": "bp11_faq_13_mom_rings",
      "question": "Why does adding Momentum (`0.9`) accelerate Concentric Rings convergence (`Problem 5`)?",
      "answer": "Dampens zig-zagging across steep narrow radial canyons while compounding steady radial updates across iterations.",
      "hint": "Smooth canyon."
    },
    {
      "id": "bp11_faq_14_upd_ratio",
      "question": "How do you measure whether weights are stuck (`LR too small`) vs exploding (`LR too big`)?",
      "answer": "Check **Update Ratio `||eta * dW|| / ||W||`** (`Karpathy heuristic: target ~1e-3 per step`!).",
      "hint": "Update ratio ~1e-3."
    },
    {
      "id": "bp11_faq_15_ratio_08",
      "question": "If `||eta * dW|| / ||W|| == 0.8` (`80% parameter jump in ONE step!`), what is wrong?",
      "answer": "Learning rate `eta` is way too huge or gradients aren't clipped/averaged properly!",
      "hint": "Too violent."
    },
    {
      "id": "bp11_faq_16_ratio_1e8",
      "question": "If `||eta * dW|| / ||W|| == 1e-8`, what is wrong?",
      "answer": "Either `eta` is tiny, weights saturated (`Sigmoid/Tanh`), or ReLUs mostly died (`check dead-neuron %`).",
      "hint": "Too frozen."
    },
    {
      "id": "bp11_faq_17_bptt_rule",
      "question": "In an RNN (`y_t = tanh(W h_{t-1} + U x_t)`), how does Backpropagation compute `dL / dW`?",
      "answer": "Unrolls across time `T -> 1` and **SUMS** per-step contributions `sum_{t=1..T} h_{t-1}.T @ delta_t` (`fan-out rule for shared weights`!).",
      "hint": "BPTT fan-out."
    },
    {
      "id": "bp11_faq_18_bptt_exp",
      "question": "What triggers gradient explosion inside `BPTT` over 50 time steps?",
      "answer": "Largest singular value `sigma_max(W) > 1.0` multiplies repeatedly (`W^50`), requiring `clip_grad_norm_` cleanly!",
      "hint": "BPTT explode."
    },
    {
      "id": "bp11_faq_19_gc_skip",
      "question": "Can you combine Gradient Check (`Gradcheck`) directly on a multi-layer Residual Network?",
      "answer": "Yes! Smooth `Tanh` skip blocks verify down to `1e-9`; replace ReLU briefly with Softplus/Tanh during unit tests if worried about `z=0` kinks.",
      "hint": "Gradcheck skip."
    },
    {
      "id": "bp11_faq_20_max_bug",
      "question": "What happens if someone accidentally calls `np.maximum(0, dZ1)` during Backward instead of `dZ1 * (Z1 > 0)`?",
      "answer": "`np.maximum` discards ALL NEGATIVE error gradients—only letting weights shrink, completely blinding upward corrections!",
      "hint": "Clips grad sign!"
    },
    {
      "id": "bp11_faq_21_skip_100x",
      "question": "In `Topic 11 Lab`, how did `r_skip > r_sig * 100.0` hold cleanly without manual tuning?",
      "answer": "Because 7 layers of Sigmoid decay `~0.25^7` cannot compete with Skip's direct `I` gradient bridge!",
      "hint": "Structural win."
    },
    {
      "id": "bp11_faq_22_clip_exp",
      "question": "Why did we clip `Z3` in `[-30, 30]` inside Concentric Rings' Sigmoid BCE?",
      "answer": "Prevents `np.exp(1000)` numeric `inf / NaN` overflow if any confidence approaches `0.999999999999` late in training!",
      "hint": "Numeric stability."
    },
    {
      "id": "bp11_faq_23_top_bug",
      "question": "After solving Problems 1–5, what single mistake accounts for most real-world custom backprop bugs?",
      "answer": "Subtle shape/axis broadcasting or missing scale factors (`/ B`), caught immediately by a tiny `B >= 4` random-float Finite-Diff unit test.",
      "hint": "Core takeaway."
    },
    {
      "id": "bp11_faq_24_prep_q12",
      "question": "How should you prepare right before taking the Topic 12 Master Quiz?",
      "answer": "Review terminal deltas (`MSE, Sigmoid+BCE, Softmax+CE`), exact `Worked Ex 1 & 2` numbers (`dW1=+3.0, L=0.03125`), and fan-out/skip rules!",
      "hint": "Quiz prep."
    },
    {
      "id": "bp11_faq_25_summary",
      "question": "Summarize Topic 11 Practice Problems in one sentence.",
      "answer": "Combine finite-diff diagnostic ratios, skip fan-out summing, depth norm audits, and Momentum ReLU convergence to diagnose and master any Backprop pipeline.",
      "hint": "Concise summary."
    }
  ]
};

export default function Topic11() {
  return (
    <BackpropTopicShell
      topicIndex={11}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
