import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic1_files/training_error_bce_vs_mse_huber_lab.py?raw";
import noteText from "./topic1_files/topic1_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Training error",
  "badgeCategory": "Terminal Blame Signal • Residual Delta (y_hat - y), Loss Derivatives & Outlier Clipping",
  "studioMode": "flow",
  "heroSummary": "**Training Error (`Terminal Residual / Output Error Delta dL/dZ^(L)`)** sits at the **starting edge (`t = L`) of every backward pass**—measuring exact discrepancy between network output `y_hat` and ground truth `y`, simplifying universally across canonical heads to **`delta^(L) = (y_hat - y) / B`**, and demanding **Huber / Logit Clamping** when outliers or label noise spike!",
  "kpis": [
    {
      "label": "MSE Terminal Delta",
      "value": "dL/dy_hat = (y_hat - y)/B",
      "sub": "Linear proportional pull toward true target"
    },
    {
      "label": "Sigmoid + BCE Delta",
      "value": "dL/dz = (p_hat - y)/B",
      "sub": "Sigmoid deriv p(1-p) cancels out cleanly!"
    },
    {
      "label": "Softmax + CE Delta",
      "value": "dL/dz = (p - y_onehot)/B",
      "sub": "Vector residual sums cleanly to exact 0.0!"
    },
    {
      "label": "Outlier Protection",
      "value": "Huber Bounds |delta|<=d",
      "sub": "Stops corrupted targets hijacking backprop!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Mathematical Distinction Between Scalar Training Loss `L` and Error Delta `delta^(L)`",
      "body": "Notice the crisp difference: **Scalar Training Loss `L`** (`e.g. 0.432`) tells you *how badly* the network currently misses truth overall (`1 single non-negative number`), whereas **Training Error Signal (`Terminal Delta` `delta^(L) = dL / dZ^(L)`)** is the **signed directional vector (`shape (B, K)`)** injected into the back of the network! `y_hat > y` generates positive `delta > 0` (`telling upstream weights to push outputs DOWN`); `y_hat < y` sends negative `delta < 0` (`pulling outputs UP`)!",
      "bulletPoints": [
        "Always notice division by batch size **`/ B`**: mean-loss normalization attaches `1 / B` strictly once right at `delta^(L)`!",
        "**Zero Residual -> Zero Gradient**: exact match `y_hat == y` sends `delta^(L) = 0`, halting parameter motion naturally."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Canonical Output Derivatives Cancel Non-Linear Bottlenecks (`BCE vs Sigmoid-MSE Stall`)",
      "body": "Watch what happens when confident output says `p_hat = 0.001` (`z = -6.9`, terribly wrong!) when true target `y = 1.0`: under broken **Sigmoid + MSE**, chain rule multiplies `(p_hat - y)` by tiny **`p_hat*(1 - p_hat) = 0.00099`**, leaving gradient **`~ -0.001` (`1,000x` stunted crawl!!)**. Under canonical **Sigmoid + Binary Cross-Entropy**, `-y / p` cancels `p(1-p)` identically, outputting crisp full error signal **`delta = 0.001 - 1.0 = -0.999` (`1,000x` stronger corrective pull!!)**!",
      "bulletPoints": [
        "Same magical cancellation applies across **Identity + MSE (`z - y`)** and **Softmax + CE (`p - y_onehot`)**!",
        "Watch **Training Error Noise Floor**: contaminated labels (`e.g. 10% mislabeled targets`) send erratic backward errors unless smoothed (`Label Smoothing`) or Early Stopped!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Handling Extreme Outlier Residuals via Huber / Smooth-L1 Derivatives",
      "body": "Suppose 99% of regression errors sit near `|e| ~ 0.5`, and `1` dirty sensor spike injects `y_hat - y = -500.0`! Under squared **MSE**, `delta = -500.0` blasts weights wildly across layers! Under **Huber Loss (`delta_thresh = 1.0`)**, terminal error switches cleanly to bounded constant **`sign(e) * 1.0`** past `|e| > 1.0`—limiting backward shock cleanly without dropping outlier learning altogether!",
      "bulletPoints": [
        "Huber derivative: `e` (`if |e| <= d`), else `d * sign(e)` — smooth everywhere (`continuous at +/-d`)!",
        "Verify terminal delta manually on sample 0 before debugging deeper backprop layers (`buggy sign y - y_hat flips ALL weights uphill!` )."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnosing Training Error vs. Generalization Error Behavior Over Epochs",
      "body": "Expect **Training Error** to drop reliably cleanly during early optimization (`if Training Error stays flat high on 10 rows -> check delta^(L) sign, learning rate, or scaling!`). Never confuse hitting near-zero Training Error with job completion—always track Validation Error alongside Training Error to catch memorization overfitting cleanly!",
      "bulletPoints": [
        "Flipped sign bug (`y - y_hat` instead of `y_hat - y`) immediately makes Training Loss climb UPWARD steadily from Step 1!",
        "Inspect per-class breakdown of terminal errors when imbalanced minority categories fail."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Thermostat Error Signal Driving Correction Speed (`Signed Gap vs Unclipped Shock`)",
      "text": "When room temp (`y_hat = 78F`) exceeds target (`y = 70F`), the signed terminal error `+8F` flows down telling burners to dial back; Huber clamping acts like a circuit breaker capping a broken sensor reading (`+5000F`) to max safe signal (`+1F`) so the furnace doesn't freeze the house!"
    }
  ],
  "comparisonTable": {
    "title": "Terminal Error Derivative `dL / dZ^(L)` Comparison Across Losses",
    "headers": [
      "Output + Loss Pairing",
      "Scalar Loss (Per Sample)",
      "Exact Terminal Error `dL / dZ`",
      "Behavior on Huge / Confident Mistakes"
    ],
    "rows": [
      [
        "**Identity + Half-MSE**",
        "`0.5 * (z - y)^2`",
        "`z - y` (`unbounded linear`)",
        "Grows without bound (`sensitive to wild outliers!` )"
      ],
      [
        "**Identity + Huber (`d`)**",
        "`0.5 e^2` or `d(|e|-0.5d)`",
        "`e` (`|e|<=d`), **`d * sign(e)` (`>d`)**",
        "**Clamps wild outlier errors cleanly!**"
      ],
      [
        "**Sigmoid + MSE (`Avoid!`)**",
        "`0.5 * (p - y)^2`",
        "`(p - y) * p*(1 - p)`",
        "**Vanishes ~0 (`stalls confidently wrong outputs!`)**"
      ],
      [
        "**Sigmoid + BCE (`Best Bin`)**",
        "`-[y ln p + (1-y) ln(1-p)]`",
        "**`p - y`** (divided by `B`)",
        "**Strong ~+/-1 correction even when wrong at 99.9%!**"
      ],
      [
        "**Softmax + CE (`Best K`)**",
        "`-ln(p_true)`",
        "**`p - y_onehot`** (sums to `0`)",
        "**Strong clean proportional error conserving total push!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Terminal Training Error (delta^(L))",
      "definition": "Partial derivative dL/dZ^(L) of scalar loss wrt final Output pre-activation logits initiating reverse propagation.",
      "relevance": "Sets exact sign, magnitude, and per-sample 1/B scale for all upstream parameter updates."
    },
    {
      "term": "Confident-Error Gradient Stall",
      "definition": "Near-zero gradient (p - y)*p*(1-p) ~ 0 occurring when MSE combines wrongly with Sigmoid outputs.",
      "relevance": "Proves why Binary Cross-Entropy is mathematically mandatory with Sigmoid outputs."
    },
    {
      "term": "Huber Derivative Clipping",
      "definition": "Bounding loss derivative magnitude cleanly to +/-delta past threshold residual |y_hat - y| > delta.",
      "relevance": "Protects deep MLP gradients from exploding on dirty outlier targets."
    },
    {
      "term": "Sign Reversal Bug (y - y_hat)",
      "definition": "Writing truth minus prediction without adjusting GD update sign, turning descent into uphill gradient ascent.",
      "relevance": "Classic starter bug pushing training error steadily upward."
    }
  ],
  "formulas": [
    {
      "name": "Canonical Terminal Error Deltas (`Mean Batch B`)",
      "equation": "MSE / BCE / Softmax-CE:   delta^(L) = (y_hat - y) / B     |     Huber(d=1):   clip((y_hat - y), -1, +1) / B",
      "note": "Notice dividing by `B` happens ONCE cleanly right here at `delta^(L)`—never re-divide upstream layers `L-1..1`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Confident Error Rescue (`Sigmoid + MSE` Stall vs `Sigmoid + BCE` Recovery From `z = -6.0, y = 1.0`)",
      "title": "Watching `Sigmoid + BCE` (`1.000` delta) Recover in ~10 Steps Where `Sigmoid + MSE` (`0.0025` delta) Crawls!",
      "detail": "Initializing an output neuron confidently dead wrong at **`z = -6.0` (`p_hat = 0.00247`)** when target `y = 1.0`: **Sigmoid + MSE** generates `p*(1-p) = 0.00247`, giving pathetic terminal gradient **`-0.00246`** (`requiring thousands of updates just to escape flat tail!` ). **Sigmoid + BCE** emits clean strong **`-0.9975` (`405x` stronger error signal!)**, crossing `0.90+` in mere dozens of steps!",
      "outcome": "Quantifies why proper loss pairing prevents terminal backprop starvation."
    }
  ],
  "pitfalls": [
    "Reversing residual order `(y - y_hat)` with standard `w -= eta * g` (`executes Gradient Ascent pushing error to NaN!`).",
    "Pairing **`Sigmoid` output with `MSE Loss`** (`400x` slower recovery from confident mistakes!).",
    "Forgetting **`1 / B`** on `delta^(L)` OR dividing by **`B` TWICE** inside upstream weight updates (`shrinks Layer 1 LR by B!` )."
  ],
  "bestPractices": [
    "Always pair Identity+MSE/Huber, Sigmoid+BCE, and Softmax+CE cleanly so `delta^(L) = (y_hat - y) / B` holds.",
    "Apply `1 / B` batch normalization ONCE at `delta^(L)`.",
    "Test custom terminal error formulas using Finite Differences cleanly (`abs(dL/dz - fd) < 1e-8`)."
  ],
  "hintPrompt": "Suppose an output unit predicts **`p_hat = 0.002` (`logit z = -6.2`)** while true binary label sits at **`y = 1.0`**. Compute exact terminal logit error **`delta = dL/dz`** under **(a) Sigmoid + Binary Cross-Entropy** vs **(b) Sigmoid + Half-MSE (`0.5*(p-y)^2`)**—which one delivers a `~500x` stronger escape signal?",
  "diagnosticQuestions": [
    {
      "id": "bp1_q1",
      "scenario": "If a Sigmoid neuron outputs p_hat = 0.002 (z = -6.2) when truth y = 1.0, why does Binary Cross-Entropy recover ~500x faster than MSE Loss?",
      "options": [
        {
          "label": "A",
          "text": "Because BCE ignores p_hat completely"
        },
        {
          "label": "B",
          "text": "Because BCE cancels Sigmoid's flat tail derivative p*(1-p), yielding full delta = -0.998 instead of MSE's stunted (p-y)*p*(1-p) = -0.002!"
        },
        {
          "label": "C",
          "text": "Because MSE outputs negative loss"
        },
        {
          "label": "D",
          "text": "Because BCE sets learning rate 500x higher"
        }
      ],
      "correct": "B",
      "explanation": "Cancelling activation derivative shrinkage preserves urgent gradients on confidently wrong predictions."
    },
    {
      "id": "bp1_q2",
      "scenario": "When training a 4-layer MLP on mini-batch B = 64, where should division by `1 / 64` apply cleanly?",
      "options": [
        {
          "label": "A",
          "text": "At EVERY layer `L, L-1, L-2, L-3` (dividing by 64^4!)"
        },
        {
          "label": "B",
          "text": "Strictly ONCE at Terminal Error delta^(L) = (y_hat - y) / 64 — chain rule propagates factor 1/64 upstream automatically!"
        },
        {
          "label": "C",
          "text": "Never divide gradients by B"
        },
        {
          "label": "D",
          "text": "Only on biases"
        }
      ],
      "correct": "B",
      "explanation": "Linear backpropagation multiplies by weight matrices cleanly without re-dividing sample counts per layer."
    }
  ],
  "teacherNote": "Prove ALL THREE Terminal Training Error phenomena inside `Topic 1 Lab`: **(1) `Sigmoid+BCE` (`405x` stronger delta & rapid escape from `z = -6.0`) vs `Sigmoid+MSE` Stall**, **(2) Huber Bounded Gradient `+/-delta` vs MSE Outlier Shock (`-200`)**, AND **(3) Sign Reversal Ascent Bug Check!**",
  "faqs": [
    {
      "id": "bp1_faq_1_diff",
      "question": "Distinguish Scalar Training Loss from Terminal Training Error (`delta^(L)`).",
      "answer": "Scalar Loss is a single non-negative quality summary; delta^(L) = dL/dZ^(L) is the signed vector error initiating reverse differentiation.",
      "hint": "Loss vs delta."
    },
    {
      "id": "bp1_faq_2_bce_mse",
      "question": "Why must Sigmoid output ALWAYS pair with Binary Cross-Entropy instead of MSE during training?",
      "answer": "MSE multiplies error by Sigmoid slope p(1-p), shrinking gradients ~400x on confidently wrong tail logits (`p~0.002 when y=1`), whereas BCE cancels it to clean p - y!",
      "hint": "400x escape."
    },
    {
      "id": "bp1_faq_3_sm_delta",
      "question": "Write exact terminal error `delta^(L)` for Softmax + Cross-Entropy over batch size B.",
      "answer": "(P - Y_onehot) / B — each sample's residual vector sums cleanly to exact 0.0!",
      "hint": "Softmax delta."
    },
    {
      "id": "bp1_faq_4_sign",
      "question": "Verify sign rule: if predicted `y_hat = 12.0` exceeds truth `y = 8.0`, what sign is `delta^(L)` and which way should `y_hat` shift?",
      "answer": "`delta = +4.0` (`positive`), telling GD update `- eta * grad` to decrease weights and pull `y_hat` DOWN toward 8.0!",
      "hint": "Sign sanity."
    },
    {
      "id": "bp1_faq_5_ascent_bug",
      "question": "What deadly bug happens if someone codes residual `y - y_hat` instead of `y_hat - y` inside `w -= eta * g`?",
      "answer": "Double negative flips descent into Gradient Ascent, exploding Training Loss monotonically upward!",
      "hint": "Ascent sign."
    },
    {
      "id": "bp1_faq_6_huber_clip",
      "question": "How does Huber Loss protect deep backprop against corrupted label/sensor outliers?",
      "answer": "Past `|e| > d`, Huber clamps error derivative strictly to +/-d rather than growing unbounded quadratically!",
      "hint": "Bounded +/-d."
    },
    {
      "id": "bp1_faq_7_one_div_b",
      "question": "Why divide `delta^(L)` by batch size `B` ONCE cleanly at the Output Layer?",
      "answer": "Linear matrix multiplies carry exact `1/B` scale cleanly backward through ALL earlier layers without re-dividing!",
      "hint": "Single 1/B."
    },
    {
      "id": "bp1_faq_8_dbl_b",
      "question": "What happens if a developer divides gradients by `B` at terminal `delta^(L)` AND divides by `B` again inside `dW1`?",
      "answer": "Shrinks Layer 1 effective learning rate by `1 / B^2`, freezing early hidden layers practically solid!",
      "hint": "Double 1/B bug!"
    },
    {
      "id": "bp1_faq_9_exact_match",
      "question": "What happens inside Loss Calculation if true target `y` matches prediction `y_hat == y` exactly?",
      "answer": "Terminal error `delta^(L) == 0.0`, sending zero parameter change backward cleanly.",
      "hint": "Zero delta."
    },
    {
      "id": "bp1_faq_10_multi_reg",
      "question": "In Regression with multiple targets (`[x_pos, y_pos]`), what shape holds `delta^(L)` for batch size `B`?",
      "answer": "`(B, 2)` — independent error signal per sample and per target dimension.",
      "hint": "Multi-output delta."
    },
    {
      "id": "bp1_faq_11_lbl_sm",
      "question": "If `Label Smoothing (eps = 0.1)` turns binary target `1.0 -> 0.95`, how does `delta^(L)` behave near perfection?",
      "answer": "Passes zero once predicted `p_hat` hits `0.95`, halting weight explosion cleanly (`stops pushing logits to +Inf!`).",
      "hint": "Calibration stop."
    },
    {
      "id": "bp1_faq_12_cls_wt",
      "question": "When training on noisy imbalanced labels (`95% Class 0, 5% Class 1`), how does Class Weight `w_1 = 19` modify terminal `delta^(L)`?",
      "answer": "Multiplies positive sample error deltas by 19x so rare positives drive balanced weight updates backward!",
      "hint": "Weighted delta."
    },
    {
      "id": "bp1_faq_13_fd_chk",
      "question": "Check finite-difference test on `delta^(L)`: `(Loss(z + eps) - Loss(z - eps)) / (2 * eps)` MUST equal?",
      "answer": "Exact numerical match `< 1e-8` against hand-coded `delta^(L)`!",
      "hint": "Gradcheck delta."
    },
    {
      "id": "bp1_faq_14_train_vs_val",
      "question": "Why shouldn't Training Error alone decide when to stop MLP optimization?",
      "answer": "Training Error can continue sinking smoothly toward 0 by memorizing noise while Validation Error climbs (`overfitting`!).",
      "hint": "Watch Val too."
    },
    {
      "id": "bp1_faq_15_half_mse",
      "question": "For a linear unit with Half-MSE `0.5*(y_hat - y)^2`, check why factor `0.5` is so common.",
      "answer": "Cancels the exponent `2` cleanly so `dL/dy_hat == (y_hat - y)` without extra `2` factors.",
      "hint": "Clean derivative."
    },
    {
      "id": "bp1_faq_16_custom_ad",
      "question": "What if a custom loss lacks exact closed-form derivative easily? Can PyTorch Autograd differentiate it?",
      "answer": "Yes—as long as all forward tensor operations forming scalar `Loss` stay differentiable (`no numpy/argmax detach breaks!`).",
      "hint": "Autograd loss."
    },
    {
      "id": "bp1_faq_17_hinge_0",
      "question": "In Hinge Loss (`SVM max(0, 1 - y*z)` with `y in {-1, +1}`), what terminal delta passes back when margin `y*z >= 1`?",
      "answer": "Zero (`0.0`)! Correctly confident points past margin send zero error backward.",
      "hint": "Hinge margin."
    },
    {
      "id": "bp1_faq_18_lab_exp",
      "question": "In `Topic 1 Lab`, why did `Sigmoid + MSE` end at `p = 0.0025 -> ~0.003` after 40 steps while `BCE` hit `> 0.90`?",
      "answer": "Derivative multiplier `0.0025 * 0.9975` starved gradient steps near flat tail `z = -6.0`!",
      "hint": "Flat tail stall."
    },
    {
      "id": "bp1_faq_19_mean_inv",
      "question": "What occurs if Batch Size changes cleanly `32 -> 256` with `mean` normalized `delta^(L)`?",
      "answer": "Individual sample gradients still average cleanly to identical expected scale (~`1.0`), avoiding re-tuning LR for loss scale!",
      "hint": "Mean invariant."
    },
    {
      "id": "bp1_faq_20_nan_dbg",
      "question": "Suppose `delta^(L)` prints `[NaN, NaN, ...]` on Iteration 1. First two suspects?",
      "answer": "Dividing by `0` / taking `log(0)` inside naive Cross-Entropy, OR raw `NaN` inside `y` targets / `X` inputs!",
      "hint": "NaN debug."
    },
    {
      "id": "bp1_faq_21_mae_sign",
      "question": "Can you mix `L1 Loss (MAE)` with `Huber Loss`? What is MAE's derivative at `e != 0`?",
      "answer": "Sign(`y_hat - y`) (`+/-1` constant step everywhere, though kinked at `e=0`, whereas Huber smooths nicely across `|e| <= d`!).",
      "hint": "MAE sign."
    },
    {
      "id": "bp1_faq_22_huber_vs_clip",
      "question": "How does Gradient Clipping differ from Huber Loss?",
      "answer": "Huber clips error at the terminal Loss function based on sample residual size `|y_hat - y|`; Global Norm Gradient Clipping caps total gradient vector norm across ALL weights!",
      "hint": "Loss vs Global Norm."
    },
    {
      "id": "bp1_faq_23_outlier_b",
      "question": "If 1 sample in batch B=32 has huge target error while other 31 are clean under MSE, what happens cleanly?",
      "answer": "Mean delta divides sum by 32 (`yet outlier still dominates 31x unless Huber clips per-sample residuals!` ).",
      "hint": "Outlier dilution."
    },
    {
      "id": "bp1_faq_24_multi_delta",
      "question": "How do multi-task heads (`Loss = w1*CE + w2*MSE`) combine terminal deltas backward?",
      "answer": "Each Output head originates its own scaled terminal delta (`w1 * delta_ce`, `w2 * delta_mse`), summing smoothly where shared backbone merges!",
      "hint": "Task sum."
    },
    {
      "id": "bp1_faq_25_recap",
      "question": "Summarize Terminal Training Error cleanly in 1 line.",
      "answer": "Signed directional residual `(y_hat - y)/B` paired canonically with output heads (Huber-bounded if noisy) that ignites reverse propagation.",
      "hint": "Recap."
    }
  ]
};

export default function Topic1() {
  return (
    <BackpropTopicShell
      topicIndex={1}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
