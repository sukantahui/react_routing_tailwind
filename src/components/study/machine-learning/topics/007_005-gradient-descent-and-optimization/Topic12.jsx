import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic12_files/learning_rate_four_regimes_sweep_lab.py?raw";
import noteText from "./topic12_files/topic12_notes.txt?raw";
import questions from "./topic12_files/topic12_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Effect of learning rate",
  "badgeCategory": "Hyperparameter Sensitivity • Crawl vs Clean Convergence vs Damped Ringing vs Explosion",
  "heroSummary": "Nothing breaks or rescues ML optimization faster than **Learning Rate `eta`**: sweeping `eta` across `4` distinct regimes cleanly exposes **(1) Glacial Crawl (`0 < eta << 1/L`)**, **(2) Sweet-Spot Fast Monotonic Descent (`eta ~ 1/L`)**, **(3) Damped Overshoot Oscillation (`1/L < eta < 2/L`)**, and **(4) Catastrophic Divergent Explosion (`eta > 2/L`)**!",
  "kpis": [
    {
      "label": "Regime 1 (Too Tiny)",
      "value": "eta << 1/L (Crawl)",
      "sub": "Monotonic yet stalls far from w* within budget"
    },
    {
      "label": "Regime 2 (Sweet Spot)",
      "value": "eta ~ 0.8..1.0 / L",
      "sub": "Clean fast direct step straight into basin!"
    },
    {
      "label": "Regime 3 (Overshoot Ringing)",
      "value": "1/L < eta < 2/L",
      "sub": "Sign-flipping bounces across walls, slowly decaying"
    },
    {
      "label": "Regime 4 (Divergence!)",
      "value": "eta > 2 / L (NaN!)",
      "sub": "Exponential amplification doubling error -> Inf!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mapping All 4 Loss Curve Signatures Produced by Varying `eta` Alone",
      "body": "Fix the exact same architecture, data, and initial `w^(0)`, varying ONLY learning rate `eta` across logarithmic orders (`1e-4 -> 1e-3 -> 1e-2 -> 1e-1 -> 1.0`). Every ML engineer reads `eta` directly off training loss shape: **flat/tiny linear drift (`way too cold`)**, **steep hockey-stick drop leveling smoothly (`just right!`)**, **high sawtooth bounce hovering high (`slightly too hot`)**, or **exponential skyrocket into `NaN` (`past 2/L cliff!`)**.",
      "bulletPoints": [
        "On strictly quadratic `J(w) = 0.5 * L * w^2`, **`w^(t) = (1 - eta*L)^t * w^(0)`** reveals EVERY regime cleanly in one closed formula!",
        "Watch multiplier **`gamma = 1 - eta*L`**: `gamma in (0, 1)` smoothly slides; `gamma = 0` wins in `1` jump; `gamma in (-1, 0)` zig-zags; `|gamma| > 1` explodes!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Deep Neural Networks Tolerate Far Narrower `eta` Ranges Than Convex Bowls",
      "body": "In deep networks (`Layer 1 .. Layer 20`), gradients vanish or spike multiplicatively across layers, AND curvature varies wildly between **Embedding Matrices (`tiny slope`)** and **Residual Projections (`sharp cliffs`)**. Without **BatchNorm/LayerNorm**, raising `eta` enough to wake slow layers detonates sharp layers into `NaN` immediately!",
      "bulletPoints": [
        "**LR Range Test (`Leslie Smith`)**: run 1 epoch exponentially ramping `eta: 1e-6 -> 1.0`, picking `eta_max` just BEFORE loss curve bends violently upward!",
        "Notice: too-tiny `eta` doesn't merely run slowly—on non-convex terrain it **freezes trapped inside the nearest tiny noisy dimple** instead of jumping across to broad flat valleys!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic Recipe for Finding & Scheduling Optimal `eta` Without Blind Guessing",
      "body": "Never sweep arbitrary linear guesses `[0.01, 0.02, 0.03]`. Sweep on a **Logarithmic Grid (`..., 1e-4, 3e-4, 1e-3, 3e-3, 1e-2, 3e-2, 1e-1`)**! Identify the sharpest stable drop cleanly, then combine **Warmup + Cosine Decay** (or **`ReduceLROnPlateau` halving `eta` by `0.5x` on validation stall**) so early epochs sprint and final epochs settle sharply.",
      "bulletPoints": [
        "Logarithmic ratio `3x` (`1e-3, 3e-3, 1e-2`) spans 3 orders of magnitude cleanly in just 6 quick runs!",
        "Remember optimizer defaults differ violently: **`AdamW ~ 3e-4..1e-3`**, **`SGD+Momentum ~ 1e-2..1e-1`**!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Instant Diagnostic Action Table When Training Loss Behaves Strangely",
      "body": "See **`NaN` by Step 5**? Cut `eta` cleanly by **`10x`**, check feature standardization, and add Gradient Clipping! See **Loss bouncing noisily at high plateu** after Epoch 10? Halve `eta` cleanly (`ReduceLROnPlateau`)! See **Loss barely nudging `1.412 -> 1.409` after 500 steps**? Multiply `eta` by **`3x–10x`**!",
      "bulletPoints": [
        "Always double-check **`mean` loss normalization** (`summing loss over batch instead of dividing by B scales effective LR by B!` ).",
        "Re-verify normalization (`StandardScaler` on numeric features) before blaming `eta`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Four Golf Putters Aiming Toward One Cup (`Under-Hit vs Hole-in-One vs Ricochet vs Orbit`)",
      "text": "Too soft (`tiny eta`): ball stops 20 feet short (`crawl`). Just right (`1/L`): rolls clean inside cup (`instant drop!`). Hard (`1.6/L`): overshoots back wall `6` times (`damped ringing`). Nuclear swing (`> 2/L`): rockets further away every stroke until lost off course (`NaN`)!"
    },
    {
      "title": "Multiplier `gamma = 1 - eta*L` as the Universal Volume Knob of Convergence",
      "text": "Every single effect of learning rate reduces cleanly to sign and magnitude of `(1 - eta*L)` raised to the `t`-th power: `|1 - eta*L| < 1` decays; `< 0` flips signs; `>= 1` blows up!"
    }
  ],
  "comparisonTable": {
    "title": "Exact Four-Regime Behavior on `J(w) = 0.5 * L * w^2` (with `L = 1.0`, `eta* = 1.0`, `critical = 2.0`)",
    "headers": [
      "`eta` Choice",
      "Exact Multiplier `gamma = 1 - eta`",
      "Loss Trajectory",
      "Diagnosis & Fix"
    ],
    "rows": [
      [
        "**`eta = 0.08` (Crawl)**",
        "`+0.92` (`positive, near 1`)",
        "Smooth tiny steps (`0.92^t`), wastes budget",
        "Multiply `eta` by `5x–10x`!"
      ],
      [
        "**`eta = 0.70..1.00` (Optimal)**",
        "`+0.30..0.00`",
        "Sharp rapid monotonic plunge directly onto `0`!",
        "Ideal; pair later with gentle decay"
      ],
      [
        "**`eta = 1.65` (Overshoot Ringing)**",
        "`-0.65` (**negative `< 1`!**)",
        "Alternates **`+w -> -0.65w -> +0.42w`** zig-zag!",
        "Cut `eta` by `2x` (`<= 1/L`)!"
      ],
      [
        "**`eta = 2.20` (Divergent!)**",
        "`-1.20` (**`|gamma| > 1`!**)",
        "Explodes **`+1 -> -1.2 -> +1.44 -> Inf`**!",
        "**CRITICAL!** Shrink `eta` immediately (`< 2/L`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Divergence (Exploding Loss)",
      "definition": "Exponential growth of loss J and weights ||w|| when eta exceeds critical stability bound 2/L.",
      "relevance": "Primary cause of sudden NaN / Inf crashes early in training."
    },
    {
      "term": "Overshoot Oscillation",
      "definition": "Damped back-and-forth jumping across valley bottom occurring in regime 1/L < eta < 2/L.",
      "relevance": "Wastes half of every step undoing excess jump; fixed by halving eta."
    },
    {
      "term": "LR Range Test (Finder)",
      "definition": "Diagnostic sweep scaling eta exponentially across 1 batch-sweep to plot loss vs log(eta) and pinpoint steepest descent.",
      "relevance": "Replaces blind grid guessing with principled visual peak tuning."
    },
    {
      "term": "ReduceLROnPlateau",
      "definition": "Dynamic scheduler multiplying eta by decay factor (e.g. 0.5 or 0.1) whenever validation loss stagnates.",
      "relevance": "Allows fast bold early progress followed by calm precision settling."
    }
  ],
  "studioMode": "lr_sweep",
  "formulas": [
    {
      "name": "Closed-Form Exact Step Evolution Across Any Learning Rate on `J(w) = 0.5 * a * w^2`",
      "equation": "w^(t) = (1 - eta * a)^t * w^(0)     |     J(w^(t)) = (1 - eta * a)^(2t) * J(w^(0))",
      "note": "Proves why **Loss explodes strictly iff `|1 - eta * a| > 1` (`eta > 2/a`)**, rings smoothly iff **`-1 < 1 - eta*a < 0` (`1/a < eta < 2/a`)**, and drops cleanest at **`eta = 1/a`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Controlled `eta` Regime Sweep (`0.05, 0.70, 1.70, 2.15` on `J(w) = 0.5 * w^2`)",
      "title": "Tracking Every Single Parameter Sign & Multiplier Across `t = 1..10` Iterations!",
      "detail": "Starting from `w^(0) = 10.0` on `J(w) = 0.5 * w^2` (`a = L = 1.0`): at `eta = 0.05`, `w^(10) = 5.987` (`crawl!`); at `eta = 0.70`, `w^(10) = 0.000059` (`solved!`); at `eta = 1.70`, signs bounce `+10 -> -7.0 -> +4.9 -> -3.43 -> +0.282` (`damped ringing!`); at `eta = 2.15`, weights rock upward `+10 -> -11.5 -> +13.2 -> ... -> +34.8` (`diverged!`).",
      "outcome": "Makes abstract LR regimes crystal-clear and completely predictable."
    }
  ],
  "pitfalls": [
    "Testing only **`[0.01, 0.02, 0.05]`** when true optimal order sits at **`1e-4` or `1.0`** (`always sweep on log multiples 3x / 10x!` ).",
    "Assuming **non-monotonic bouncing training loss ALWAYS diverges** (`1/L < eta < 2/L` oscillates across coordinates yet STILL converges if `|1 - eta*L| < 1`!).",
    "Comparing **Adam and SGD at the exact same `eta`** (`Adam scales by 1/sqrt(v) and needs ~30–100x smaller eta than raw SGD!` )."
  ],
  "bestPractices": [
    "Run a quick **logarithmic sweep / LR Range Test (`1e-5` up to `1.0`)** before committing to long runs.",
    "Maintain clean **Learning Rate Schedule (`Warmup -> Cosine` or `Step / Plateau Decay`)** rather than static high `eta`.",
    "Normalize loss cleanly by **batch size (`reduction='mean'`)** so changing `B` doesn't secretly multiply `eta`."
  ],
  "hintPrompt": "On `J(w) = 2 * w^2` (`note factor 2!`), compute curvature derivative `a = d^2J / dw^2`. Across what exact `eta` range does GD **(a) decrease monotonically**, **(b) oscillate yet still converge**, and **(c) diverge forever**?",
  "diagnosticQuestions": [
    {
      "id": "gd12_q1",
      "scenario": "You watch training loss jump from 2.4 -> 18.7 -> 450.2 -> NaN within 4 steps! Which single immediate change fixes it cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Increase learning rate eta by 10x"
        },
        {
          "label": "B",
          "text": "Decrease learning rate eta sharply (e.g. by 10x), verify feature scaling, and add norm gradient clipping!"
        },
        {
          "label": "C",
          "text": "Set epochs = 10,000"
        },
        {
          "label": "D",
          "text": "Remove bias parameter"
        }
      ],
      "correct": "B",
      "explanation": "Exponential growth -> NaN is classic eta > 2/L divergence; lowering eta below stability boundary stops overshoot immediately."
    },
    {
      "id": "gd12_q2",
      "scenario": "When tuning eta cleanly from scratch on an unfamiliar model, how should candidate learning rates be spaced?",
      "options": [
        {
          "label": "A",
          "text": "Linear steps like 0.010, 0.011, 0.012"
        },
        {
          "label": "B",
          "text": "Logarithmic multiples (e.g. 1e-4, 3e-4, 1e-3, 3e-3, 1e-2, 3e-2, 1e-1)"
        },
        {
          "label": "C",
          "text": "Negative values only"
        },
        {
          "label": "D",
          "text": "Always fixed at eta = 1.0"
        }
      ],
      "correct": "B",
      "explanation": "Optimization spans orders of magnitude; logarithmic sweeps quickly locate the right scale before fine schedule tuning."
    }
  ],
  "teacherNote": "Verify ALL FOUR exact closed-form `eta` regimes (`Crawl 0.05`, `Clean Optimal 0.70`, `Damped Alternating Ringing 1.70`, `Explosive Divergence 2.15`) side-by-side to `1e-12` in `Topic 12 Lab`!"
};

export default function Topic12() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="learning_rate_four_regimes_sweep_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
