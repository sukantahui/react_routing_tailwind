import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic10_files/batch_optimization_momentum_warmup_cosine_lab.py?raw";
import noteText from "./topic10_files/topic10_notes.txt?raw";
import questions from "./topic10_files/topic10_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Batch optimization",
  "badgeCategory": "Systems & Trajectory Engineering • Scaling Law, LR Warmup & Momentum Smoothing",
  "heroSummary": "**Batch Optimization** goes beyond merely picking one integer `B`—engineering **how batch size governs Critical Noise Scale, Learning-Rate Warmup (`avoiding early shock`), Momentum Averaging (`beta = 0.9`), Adaptive Scaling (`AdamW`), and Epoch Throughput on real hardware (`CPU vs GPU / Multi-Worker DDP`)**!",
  "kpis": [
    {
      "label": "Gradient Noise Scale",
      "value": "B_noise ~ Tr(Sigma)/||g||^2",
      "sub": "Diminishing returns past Critical Batch B*"
    },
    {
      "label": "Warmup Stability",
      "value": "Linear Ramp 0 -> eta",
      "sub": "Saves early divergence on Scaled Large Batches!"
    },
    {
      "label": "Momentum Smoothing",
      "value": "v <- beta*v + g_B",
      "sub": "Cuts zig-zagging + denoises noisy mini-batches"
    },
    {
      "label": "Decaying Schedules",
      "value": "Cosine / OneCycle",
      "sub": "Fast exploration early, precise settling late"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Optimizing Across Batch Sizes: From Sample Noise Regime to Curvature Regime",
      "body": "Look closely at training across `B = 1 -> 10,000`: early in training (`far from w*`), true signal gradient `||grad J||` dwarfs sample noise—so **even small `B = 32` points sharply downhill (`waste to use B = 8192!`)**. Late near convergence, `||grad J||` shrinks so sample noise dominates—requiring EITHER **larger `B`** (`McCandlish Critical Batch Size`) OR **lower `eta_t` + Momentum**!",
      "bulletPoints": [
        "**Early Signal-Dominated Regime**: small batches give maximum accuracy gain per compute FLOP!",
        "**Late Noise-Dominated Regime**: large batches or Cosine LR decay suppress noise floor cleanly."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Large-Batch Scaling Crashes Without Warmup & Adaptive Momentum",
      "body": "If you scale `B = 64 -> 2,048` (`32x`) and blindly raise `eta = 0.01 -> 0.32` cleanly by Linear Scaling, **Step 1 immediately explodes**! Why? Because randomly initialized deep networks sit inside steep erratic curvature cliffs (`L_0` huge!). **Gradual LR Warmup (`ramping 0 -> eta over first 5% steps`)** lets weights glide off steep initialization cliffs BEFORE applying full step speed!",
      "bulletPoints": [
        "**Momentum (`beta = 0.9`, effective `~10`-batch exponential window)** dampens high-frequency perpendicular oscillations while accelerating consistent downhill valleys.",
        "**Adaptive Optimizers (`RMSProp / AdamW`)** divide each parameter's step by running RMS gradient magnitude—auto-rescaling ill-conditioned dimensions!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "System & Algorithmic Checklist for Production Batch Optimization",
      "body": "Combine **(1) Shuffled Mini-Batches (`drop_last=False` or properly sample-weighted loss)**, **(2) Warmup + Cosine Decay Schedule**, **(3) Heavy-Ball / Nesterov Momentum (`beta=0.9`) or AdamW (`beta1=0.9, beta2=0.999`)**, and **(4) Validation-Monitored Gradient Accumulation / Sync-BN** so compute throughput scales cleanly without degrading accuracy.",
      "bulletPoints": [
        "**Nesterov Lookahead Momentum**: computes gradient AT projected future point `w - eta*beta*v`, braking cleanly right before valley walls!",
        "**Batch Normalization Sync (`SyncBN`)**: pools statistics across GPUs when per-GPU `B_local` is small (`<= 8`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Deciding Between Small-Batch SGD+Momentum vs. Large-Batch Warmup+AdamW",
      "body": "Choose **Moderate Batch (`B = 64..128`) + SGD with Momentum (`0.9`) + Cosine Decay** for CNN vision models targeting peak test generalization! Choose **Large Scaled Batch + Linear Warmup + AdamW + Gradient Clipping** across Transformers, tabular attention, and sparse NLP embeddings with wildly varying gradient magnitudes!",
      "bulletPoints": [
        "Never trust default unscaled LR (`e.g. Adam lr=0.1` explodes! Typical sweet spots: `SGD ~ 0.01..0.1`, `AdamW ~ 1e-4..3e-3`).",
        "Increasing batch size past **Critical Batch Size `B_crit`** slows time-to-accuracy per FLOP drastically."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Heavy Bowling Ball Gathering Momentum Down a Winding Ditch (`Momentum`)",
      "text": "A light ping-pong ball (`vanilla GD`) ricochets wildly off canyon walls at every step (`ravine zig-zag`). A heavy bowling ball (`Momentum v <- 0.9*v + g`) cancels opposite wall bounces via opposite signs and rockets smoothly down the valley floor!"
    },
    {
      "title": "Easing Onto the Highway On-Ramp Before Hitting Cruise Speed (`LR Warmup`)",
      "text": "Flooring 120 mph from standstill in a parking garage (`random w^(0)` steep cliffs!) crashes immediately. Merging steadily from `0 -> full eta` over the first 5% of steps (`Warmup`) prevents instant initial explosion!"
    }
  ],
  "comparisonTable": {
    "title": "Batch Optimization Toolkit: Vanilla Mini-Batch vs. Momentum vs. Warmup+AdamW",
    "headers": [
      "Technique",
      "Core Mechanism",
      "What Problem It Cures",
      "Key Hyperparameter"
    ],
    "rows": [
      [
        "**LR Linear Warmup**",
        "Ramp `eta` linearly `0 -> eta_max` early",
        "Initial explosive cliffs under large `B`",
        "`warmup_steps` (~5% total)"
      ],
      [
        "**Momentum (`Heavy-Ball`)**",
        "`v <- beta*v + g; w <- w - eta*v`",
        "Slow crawl + canyon zig-zagging + noise",
        "`beta = 0.9` (~10x speed!)"
      ],
      [
        "**Nesterov Momentum (`NAG`)**",
        "Evaluate `g(w - eta*beta*v)` lookahead",
        "Overshooting fast turns / sharper valleys",
        "`beta = 0.9`, better braking"
      ],
      [
        "**Adaptive Scaling (`AdamW`)**",
        "Track `m` (mean) & `s` (RMS^2) per coord",
        "Extreme per-feature curvature mismatch",
        "`lr=1e-3, wd=0.01`"
      ],
      [
        "**Critical Batch Sizing**",
        "Match `B <= Tr(Sigma)/||grad||^2`",
        "Wasting compute past diminishing returns",
        "Empirically find saturation `B*`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Critical Batch Size (B_crit)",
      "definition": "Threshold batch size above which further doubling B saves almost no training steps while doubling per-step FLOPs.",
      "relevance": "Marks exact efficiency frontier balancing hardware speed vs compute wasted."
    },
    {
      "term": "Learning Rate Warmup",
      "definition": "Gradually ramping learning rate from near-zero up to target eta over initial training iterations.",
      "relevance": "Stabilizes early large-batch steps and Transformer Attention layers."
    },
    {
      "term": "Momentum (Heavy-Ball)",
      "definition": "Accumulating exponential moving velocity of past gradients (v = beta*v + g) to smooth oscillation and accelerate aligned slopes.",
      "relevance": "Speeds ill-conditioned optimization cleanly by 3–10x."
    },
    {
      "term": "Cosine Annealing",
      "definition": "Smoothly decreasing learning rate along half a cosine wave from eta_max down to eta_min.",
      "relevance": "Combines wide early exploration with calm high-precision final settling."
    }
  ],
  "studioMode": "batches",
  "formulas": [
    {
      "name": "Classical Heavy-Ball Momentum vs. Nesterov Accelerated Lookahead",
      "equation": "Momentum: v^(t+1) = beta * v^(t) + grad J(w^(t))   |   w^(t+1) = w^(t) - eta * v^(t+1)",
      "note": "Along steady constant gradient `g`, geometric series amplifies effective terminal speed to **`1 / (1 - beta)`** (`10x` at `beta = 0.9`!) while cancelling +/- canyon bounces!"
    },
    {
      "name": "Linear LR Warmup + Cosine Decay Schedule Across T Steps",
      "equation": "Warmup (t < W): eta_t = eta_max * (t / W)   |   Cosine (t >= W): eta_t = eta_min + 0.5*(eta_max - eta_min)*(1 + cos(pi*(t-W)/(T-W)))",
      "note": "Standard recipe powering modern ResNets, ViTs, and LLM pre-training runs!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Ill-Conditioned Canyon Escape (`Vanilla Mini-Batch vs. Momentum beta=0.9`)",
      "title": "Watching Heavy-Ball Momentum Slash Convergence Steps by `5x+` in Narrow `kappa = 50` Ravines!",
      "detail": "On elongated `J(w0, w1) = 0.5*(0.5*w0^2 + 25.0*w1^2)` (`kappa = 50`), vanilla GD is speed-capped at `eta = 0.038` by steep `w1`, crawling painfully along flat `w0`. Enabling **Momentum `beta = 0.9`** cancels alternating `+w1 / -w1` bounces while compounding `w0` velocity up toward **`10x`**!",
      "outcome": "Quantifies why Momentum transforms sluggish batch optimization."
    }
  ],
  "pitfalls": [
    "Scaling batch size `B` up by `16x` and raising `eta` by `16x` **WITHOUT Warmup (`instant Step-1 divergence!`)**.",
    "Applying `Adam` default LR (`1e-3`) directly onto **Vanilla SGD** (`crawls 100x too slowly!`) or `SGD` LR (`0.1`) directly onto **Adam** (`explodes!`).",
    "Forgetting **`drop_last=False` weighted loss distortion** when tail batch has size `1` (`overweights tail row by B!`)."
  ],
  "bestPractices": [
    "Always pair scaled large mini-batches (`B >= 512`) with **Linear LR Warmup** over the first `3–10%` of training.",
    "Enable **Momentum (`0.9`)** on SGD loops immediately to crush ravine zig-zagging and mini-batch variance.",
    "Track **Samples Processed (`Epochs`) vs. Wall-Clock Time** together so batch increases genuinely speed time-to-target."
  ],
  "hintPrompt": "Inside an elongated valley with curvature `(0.5, 25.0)`, why does adding **Momentum (`beta = 0.9`)** speed forward motion along the flat shallow axis (`0.5`) WITHOUT destabilizing oscillation along the steep canyon walls (`25.0`)?",
  "diagnosticQuestions": [
    {
      "id": "gd10_q1",
      "scenario": "With Heavy-Ball Momentum beta = 0.9 along a persistent steady downhill direction g, what terminal speed multiplier builds up over vanilla GD?",
      "options": [
        {
          "label": "A",
          "text": "1 / (1 - 0.9) = 10x acceleration along consistent slope while opposing wall bounces cancel out!"
        },
        {
          "label": "B",
          "text": "0.9x slower movement"
        },
        {
          "label": "C",
          "text": "100x explosion regardless of direction"
        },
        {
          "label": "D",
          "text": "Zero acceleration"
        }
      ],
      "correct": "A",
      "explanation": "Geometric series 1 + beta + beta^2 + ... sums cleanly to 1/(1 - beta) = 10x along aligned gradients, while +/- alternating signs cancel."
    },
    {
      "id": "gd10_q2",
      "scenario": "Why is Linear Learning Rate Warmup recommended when training Transformers or large mini-batches?",
      "options": [
        {
          "label": "A",
          "text": "To intentionally underfit epoch 1 forever"
        },
        {
          "label": "B",
          "text": "To smoothly navigate steep erratic initial curvature cliffs before ramping up to full step size eta_max"
        },
        {
          "label": "C",
          "text": "Because GPUs freeze cold without warmup math"
        },
        {
          "label": "D",
          "text": "To zero out biases automatically"
        }
      ],
      "correct": "B",
      "explanation": "Random initializations often exhibit extreme local curvature; ramping eta gently prevents immediate large-step explosion."
    }
  ],
  "teacherNote": "Compare **Vanilla GD vs Momentum (`beta = 0.9`) on `kappa = 50` Ill-Conditioned Ravine** AND verify exact **Linear Warmup + Cosine Schedule Values** inside `Topic 10 Lab`!"
};

export default function Topic10() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="batch_optimization_momentum_warmup_cosine_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
