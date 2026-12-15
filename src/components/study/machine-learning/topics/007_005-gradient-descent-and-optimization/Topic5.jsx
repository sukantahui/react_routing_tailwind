import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic5_files/learning_rate_regimes_and_cosine_lab.py?raw";
import noteText from "./topic5_files/topic5_notes.txt?raw";
import questions from "./topic5_files/topic5_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Learning rate",
  "badgeCategory": "Step Size Control • Crawl vs Stability Bound, Warmup, Decay & LR Finder",
  "heroSummary": "The **Learning Rate `eta`** is the **single highest-impact hyperparameter in Gradient Optimization**: dictating directly whether parameters **crawl painfully slowly (`eta << 1/L`)**, **converge briskly along smooth valleys (`eta ≈ 1/L`)**, **oscillate back-and-forth (`1/L < eta < 2/L`)**, or **explode violently to `NaN` (`eta >= 2/L`)**—refined dynamically via **Warmup + Cosine / Step Decay Schedules**!",
  "kpis": [
    {
      "label": "Crawl Regime",
      "value": "eta << 1 / L",
      "sub": "Needs thousands of extra steps"
    },
    {
      "label": "Goldilocks Zone",
      "value": "eta <= 1 / L",
      "sub": "Fast crisp drop without overshooting"
    },
    {
      "label": "Explosion Ceiling",
      "value": "eta >= 2 / L",
      "sub": "Oscillation amplifies toward NaN!"
    },
    {
      "label": "Modern Schedule",
      "value": "Warmup + Cosine Decay",
      "sub": "Big exploration -> fine precision end"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Scaling Step Length Along Opposite Gradient Direction (`Delta w = -eta * grad J`)",
      "body": "Because **`-grad J`** tells ONLY the **unit compass angle** plus raw local steepness—NEVER how far the minimum actually sits—the scalar hyperparameter **`eta > 0` (`Learning Rate` / Step Size)** scales step displacement directly! Too tiny misses deadline budgets completely; slightly too large bounces erratically off opposing canyon cliffs (`converging slowly in zig-zags` or blowing cleanly past `2/L`!).",
      "bulletPoints": [
        "**Too Small (`e.g. 1e-6`)**: tiny linear creep; can even get stuck earlier on shallow noisy non-convex plateaus!",
        "**Optimal Fixed Zone**: lands smoothly into minimum neighborhood rapidly without giant swings.",
        "**Critical Oscillation (`1/L < eta < 2/L`)**: hops back and forth across valley floor (`(-1)^t`), shrinking slowly.",
        "**Divergent (`eta >= 2/L`)**: error multiplies wider every iteration (`-> inf / NaN` in seconds!)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Fixed Constant Learning Rates Always Compromise Speed vs. Final Precision",
      "body": "Look at SGD's exact two-phase demand: **(Phase 1 Early Exploration)** far up steep mountains (`Epoch 1..20`), you WANT a **fairly large `eta`** (`leaping fast across wide valleys & escaping sharp local bumps!`). **(Phase 2 Final Settling)** near noisy SGD basin (`Epoch 80..100`), a large `eta` keeps parameters jittering within a noisy ball `O(eta * sigma^2)`! **Learning Rate Decay** (`Cosine / Step / 1/t`) starts energetic AND cools smoothly to zero variance!",
      "bulletPoints": [
        "**Linear Warmup (First `5%` of steps)**: ramps `eta: 0 -> eta_max` gradually so erratic random gradients at Epoch 0 (`before Adam/LayerNorm stats stabilize!` ) don't blow up Transformers!",
        "**Cosine Annealing**: cools smoothly along `0.5 * (1 + cos(pi * t / T))` down toward `~0`."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Finding Optimal `eta` Fast: Smith's `LR Range Test` & Scaling With Batch Size",
      "body": "Never guess `eta` out of thin air (`0.1 vs 1e-4`)! Run Leslie Smith's **20-Second LR Finder**: sweep `eta` exponentially from `1e-7 -> 10.0` over ONE short epoch while logging smoothed loss—pick `eta_max` roughly **`3–10x` below the exact cliff where loss starts spiking upward** (`steepest downward drop point`!). Also remember **Batch-Size Scaling**: doubling Mini-Batch size (`32 -> 64`) cuts gradient noise in half—allowing **`lr` scaling (`linear * 2` for SGD or `* sqrt(2)` for Adam)**!",
      "bulletPoints": [
        "**Standard AdamW Defaults**: Transformers `1e-4 .. 5e-4`; ConvNets / MLPs `1e-3 .. 3e-3`.",
        "**Standard SGD + Momentum Defaults**: `0.01 .. 0.1` (`notice SGD takes 10–100x larger lr than Adam!` )."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnosing Learning Rate Failures Directly From Live Training Loss Curves",
      "body": "Read Loss curves like an ECG monitor: **(1) Straight flat line barely dropping?** Raise `eta` `3–10x` (`too tiny!`). **(2) Loss jumps wildly or hits `NaN` in 5 batches?** Cut `eta` `3–10x` AND add **Warmup + Grad Clip**. **(3) Loss drops fast initially then stalls buzzing noisily at a high floor (`say 0.45`)?** Turn ON **Cosine Decay / ReduceLROnPlateau** so weights settle deep inside the basin floor!",
      "bulletPoints": [
        "**ReduceLROnPlateau**: drops `eta *= 0.2..0.5` automatically whenever Validation Loss stalls for `k` epochs.",
        "**Per-Parameter Adaptive Learning Rates (`Topic 10 / Adam`)**: rescale step sizes per dimension automatically!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Crossing a Valley on Giant Springs (`Goldilocks Stride Length`)",
      "text": "Baby steps (`eta = 0.001`) take 10 hours to walk across the street. Normal strides (`eta = 1/L`) hit the curb neatly in seconds. Giant rocket-boots (`eta = 2.2/L`) launch straight OVER the street up the opposite mountain higher than where you jumped (`exploding exponentially into orbit!` )."
    }
  ],
  "comparisonTable": {
    "title": "Four Learning Rate Regimes & Production Schedule Blueprint",
    "headers": [
      "LR Regime / Schedule",
      "Condition (`L` Smoothness)",
      "Trajectory Pattern",
      "Action / Verdict"
    ],
    "rows": [
      [
        "**Crawl (`eta << 1/L`)**",
        "Tiny `0.01 / L`",
        "Smooth tiny monotonic creep",
        "**Increase `3–10x`** (wastes compute!)"
      ],
      [
        "**Sweet Spot (`eta <= 1/L`)**",
        "Smooth `0.5/L .. 1/L`",
        "Crisp exponential plunge",
        "**Ideal fixed baseline**"
      ],
      [
        "**Oscillating (`1/L < eta < 2/L`)**",
        "Mid-high `1.6 / L`",
        "Alternating zig-zag overshoots",
        "**Halve `eta` or apply Decay**"
      ],
      [
        "**Exploding (`eta >= 2/L`)**",
        "Exceeds critical `2 / L`",
        "Exponential upward `NaN` blowup",
        "**Cut `10x` + Warmup immediately!**"
      ],
      [
        "**Warmup + Cosine Decay**",
        "Ramp `0 -> max -> ~0`",
        "Fast explore -> razor settle",
        "**Modern Deep Learning standard**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Learning Rate (eta)",
      "definition": "Positive scalar multiplier governing weight displacement magnitude along -grad J per optimization update.",
      "relevance": "Most critical optimizer hyperparameter governing speed vs stability."
    },
    {
      "term": "Critical Step Threshold (2 / L)",
      "definition": "Sharp upper limit inverse to max Hessian curvature L above which gradient descent diverges explosively.",
      "relevance": "Exact boundary separating damped oscillation from NaN explosion."
    },
    {
      "term": "Learning Rate Warmup",
      "definition": "Linearly ramping eta from ~0 up to target lr across initial steps so unstable random early gradients don't diverge.",
      "relevance": "Essential stability guard in Transformers and large-batch training."
    },
    {
      "term": "Cosine Annealing Decay",
      "definition": "Smooth half-cosine cooling curve lowering eta gradually down to near zero at final epoch.",
      "relevance": "Eliminates end-of-training mini-batch jitter without manual cliff drops."
    }
  ],
  "studioMode": "lr_sweep",
  "formulas": [
    {
      "name": "Cosine Annealing Learning Rate Schedule (`Warmup + Cosine Cool`)",
      "equation": "eta_t = eta_min + 0.5 * (eta_max - eta_min) * [ 1 + cos( pi * (t - T_warm) / (T_total - T_warm) ) ]",
      "note": "Ramps briskly through `T_warm`, cruises strong through mid-training, then eases smoothly into the minimum floor!"
    },
    {
      "name": "SGD Noise Ball Radius Dependence on Fixed Learning Rate `eta`",
      "equation": "E[ J(w_t) - J(w*) ]  ~  O( eta * sigma_grad^2 / B )",
      "note": "Wait—why does noisy SGD settle LOWER when `eta` shrinks or Batch Size `B` grows? Because asymptotic noise floor scales directly with **`eta * sigma^2 / B`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing `Warmup + Cosine Decay` vs. `Fixed High/Low LR` on Noisy Mini-Batches",
      "title": "Beating Both Fast-Noisy & Slow-Fixed Schedules Cleanly in 100 Steps",
      "detail": "Test noisy quadratic SGD (`gradient noise SD = 1.5`): **(A) Fixed Tiny `eta = 0.01`**: finishes slow (`error still 0.85` at step 100); **(B) Fixed Large `eta = 0.25`**: rockets down by step 15 yet stays stuck buzzing at high **`0.42` error variance floor**!; **(C) Cosine Decay (`0.25 -> 0.005`)**: catches BOTH fast initial speed AND settles cleanly down to **`0.03` error**!",
      "outcome": "Empirically proves why decaying schedules beat fixed constants cleanly on noisy SGD."
    }
  ],
  "pitfalls": [
    "Reusing **SGD learning rates (`0.1`) directly inside Adam (`1e-3`)** (`Adam normalizes slopes by gradient std, so 0.1 explodes Transformers violently!` ).",
    "Using **one giant fixed constant `eta`** across all `200` SGD epochs (`trapping final accuracy inside a wide jittering noise ball` ).",
    "Forgetting **`optimizer.step()` vs `scheduler.step()` order** (`step optimizer first per epoch/step before stepping LR scheduler!` )."
  ],
  "bestPractices": [
    "Always log and inspect **Loss vs `LR` Range Finder** sweeps before running multi-hour jobs.",
    "Default to **Linear Warmup (`5%` steps) + Cosine Annealing (`eta_max -> 1e-6`)** for deep models (`or ReduceLROnPlateau` on medium tabular runs).",
    "Adjust `lr` thoughtfully whenever changing Mini-Batch size (`larger batch tolerates larger lr`)."
  ],
  "hintPrompt": "You switch from **Full-Batch GD (`exact deterministic gradient`)** over to **Noisy Mini-Batch SGD (`eta = 0.25`)**. Why did `eta = 0.25` hit exact `0.000` on Full-Batch GD yet leave Mini-Batch SGD hovering indefinitely at **`Loss ≈ 0.40`** until you turned on **Cosine Decay**?",
  "diagnosticQuestions": [
    {
      "id": "gd5_q1",
      "scenario": "Why does Transformer training routinely use a short Learning Rate Warmup (`0 -> eta_max` over first ~5% steps)?",
      "options": [
        {
          "label": "A",
          "text": "Early untrained attention weights & un-initialized Adam second-moment buffers can spike giant initial updates, which Warmup damps cleanly until estimates stabilize!"
        },
        {
          "label": "B",
          "text": "Because warmup converts SGD into L-BFGS"
        },
        {
          "label": "C",
          "text": "Because warmup sets all initial weights to exact 0"
        },
        {
          "label": "D",
          "text": "Because GPUs need physical thermal warming"
        }
      ],
      "correct": "A",
      "explanation": "Gradual ramping tames high-variance early gradients right after random initialization."
    },
    {
      "id": "gd5_q2",
      "scenario": "If you see training loss shoot from 0.85 directly up to `nan` within the first 5 batches of SGD, what is the FIRST fix to try?",
      "options": [
        {
          "label": "A",
          "text": "Increase learning rate 10x"
        },
        {
          "label": "B",
          "text": "Cut learning rate sharply (3–10x), inspect scaling/NaNs, and add Gradient Norm Clipping + Warmup!"
        },
        {
          "label": "C",
          "text": "Remove activation functions"
        },
        {
          "label": "D",
          "text": "Switch MSE to MAE with bigger step"
        }
      ],
      "correct": "B",
      "explanation": "Immediate loss explosion signals eta exceeds local 2/L stability bound cleanly."
    }
  ],
  "teacherNote": "Execute `Topic 5 Lab` proving ALL THREE learning-rate insights cleanly: **(1) Exact 4-Regime Comparison (`0.02` Crawl vs `0.50` Fast vs `1.65` Damped Bounce vs `2.20` Explosion)**, AND **(2) Noisy SGD Final Error (`Fixed High 0.25` stuck noisy vs `Fixed Tiny 0.01` slow vs `Cosine Decay 0.25->0.005` hitting lowest exact valley!)**!"
};

export default function Topic5() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="learning_rate_regimes_and_cosine_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
