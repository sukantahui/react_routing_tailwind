import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic8_files/activation_comparison_depth_benchmark_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Comparison of activation functions",
  "badgeCategory": "Unified Trade-Off Matrix • Gradients, Symmetry, Speed & Vanishing vs Dying",
  "heroSummary": "Compare **Step, Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, and Softmax** side-by-side along every engineering axis—**Gradient Survival Across Depth**, **Zero-Centering**, **Computational Latency**, **Dying vs Vanishing Pathology**, and **Exact Empirical Depth Decay (`0.25^10` vs `1.0^10`)**!",
  "kpis": [
    {
      "label": "Deep Gradient King",
      "value": "ReLU / Leaky / GELU",
      "sub": "Unit positive slope -> zero upper vanish"
    },
    {
      "label": "Fastest Compute",
      "value": "ReLU (max(0, z))",
      "sub": "Zero exp() overhead (~5-10x faster)"
    },
    {
      "label": "Zero-Centered Tie",
      "value": "Tanh (-1,+1) & GELU*",
      "sub": "Eliminates positive-only zig-zag steps"
    },
    {
      "label": "Probability Heads",
      "value": "Sigmoid & Softmax",
      "sub": "Binary vs K-Exclusive simplex"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Side-by-Side Anatomy Across All Core Neural Activation Families",
      "body": "No single activation beats all others everywhere—each encodes a distinct tradeoff between **Non-Saturation**, **Boundedness**, **Zero-Centering**, and **Probabilistic Normalization**. Viewing **Step -> Sigmoid -> Tanh -> ReLU -> Leaky/GELU** chronologically reveals Machine Learning directly fixing one gradient flaw per decade (`1957 -> 1986 -> 1998 -> 2011 -> 2016`)!",
      "bulletPoints": [
        "**Step (`1957`)**: non-differentiable -> killed hidden backprop.",
        "**Sigmoid (`1986`)**: smooth `(0,1)` -> suffered `0.25` vanishing + non-zero center.",
        "**Tanh (`1998`)**: cured zig-zag (`(-1,+1)`) + `4x` peak slope `1.0` -> still vanished at tails `|z|>4`.",
        "**ReLU (`2011`) -> Leaky/GELU (`2015–16`)**: cured upper saturation completely (`slope = 1.0`), adding leaky/smooth tails to prevent dying!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Comparing Exact Chain-Rule Gradient Ratios Across a `10`-Layer Stack",
      "body": "Why does **Sigmoid stall while ReLU flies** in `10+`-layer networks? Compute the worst/typical cumulative derivative product **`prod_{l=1}^{10} f'(z_l)`**: for **Sigmoid (`peak 0.25`)**, even optimal `z=0` shrinks gradients at least **`0.25^10 = 9.54e-7`** (`nearly one millionth!`); **Tanh** survives near origin (`1.0`) yet plunges whenever moderate `|z| ~ 2.5` (`tanh'(2.5) = 0.026 -> 0.026^10 = 1.4e-16`!); **ReLU / GELU** carries **`~1.0` cleanly all the way back to Layer 1**!",
      "bulletPoints": [
        "Every deep hidden bottleneck reduces straight down to **whether `f'(z)` stays near `1.0`** along active paths!",
        "Remember **Softmax** sits **exclusively at vector outputs** (`or attention rows`), never competing as a scalar hidden ReLU replacement."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Benchmarking Activation Wall-Clock Cost & Expressive Curvature",
      "body": "Look closely at micro-benchmark compute and curve smoothness: **`ReLU` executes one fast integer/float sign comparison (`sub-nanosecond`)**, whereas **`Sigmoid/Tanh/Softmax` invoke transcendental `exp()` operations** (`significantly slower in scalar/embedded loops without SIMD vector tables`). Meanwhile **smooth activations (`Tanh, GELU, SiLU`) offer infinitely continuous second derivatives (`C^infinity`)**, easing Hessian / Physics-Informed NN (`PINN`) smoothness cleanly over ReLU's flat zero-2nd-derivative pieces!",
      "bulletPoints": [
        "**Physics-Informed Neural Nets (`PINNs`) solving PDEs (`d^2 u / dx^2`)**: **`ReLU'' = 0` breaks cleanly!** Must use smooth **`Tanh / GELU / Sin`**!",
        "**Embedded TinyML / Real-Time Vision**: **`ReLU / ReLU6 / HardSwish`** maximize battery & FPS!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Executive Trade-Off Summary: Choosing Fast Under Constraints",
      "body": "Summarized cleanly: pick **ReLU** for fast CV/tabular baselines; upgrade to **Leaky ReLU** if dying units spike or training GAN critics; pick **GELU / SiLU** in Transformers or smooth modern MLPs; stick to **Tanh + Sigmoid** in RNN/LSTM gates and RL control; and pair **Sigmoid / Softmax** strictly at calibrated classification output heads!",
      "bulletPoints": [
        "Check **Vanishing (`Sigmoid/Tanh`)** vs **Dying (`ReLU`)** vs **Explosion (`un-normalized ReLU/Linear`)**.",
        "Match **Xavier vs He** init before judging fair benchmarks between Tanh and ReLU!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Five Generations of Cars Engineered Specifically to Fix the Previous Flaw",
      "text": "**Step** had zero steering wheel (`can't use backprop`). **Sigmoid** added smooth steering with `25%` speed limit & pulled always right (`zig-zag`). **Tanh** unlocked full center steering at `100%` speed—yet stalled out past mile 4 (`tail saturation`). **ReLU** removed the upper governor cleanly (`unlimited speed`), while **Leaky / GELU** kept reverse gear unlocked so cars never stall dead in snow (`Dying ReLU`)!"
    }
  ],
  "comparisonTable": {
    "title": "Comprehensive Engineering Comparison Across All 7 Activation Functions",
    "headers": [
      "Activation",
      "Range",
      "Max Derivative",
      "Zero-Centered?",
      "Compute",
      "Key Hazard / Niche"
    ],
    "rows": [
      [
        "**Step**",
        "`{0, 1}`",
        "`0` a.e.",
        "No",
        "Fastest",
        "Freezes backprop; thresholding / STE only"
      ],
      [
        "**Sigmoid**",
        "`(0, 1)`",
        "`0.25` (`z=0`)",
        "No (`> 0`)",
        "Medium (`exp`)",
        "Deep vanish (`0.25^L`); Binary/Gate head"
      ],
      [
        "**Tanh**",
        "`(-1, +1)`",
        "`1.00` (`z=0`)",
        "**Yes**",
        "Medium (`exp`)",
        "Tail saturation (`|z|>4`); RNN/RL/PINN"
      ],
      [
        "**ReLU**",
        "`[0, +inf)`",
        "`1.00` (`z>0`)",
        "No (`>= 0`)",
        "**Fastest**",
        "**Dying ReLU (`z<=0`)**; CNN/MLP workhorse"
      ],
      [
        "**Leaky ReLU**",
        "`(-inf, +inf)`",
        "`1.0` / `alpha`",
        "Nearly",
        "**Fast**",
        "Zero dead units; GAN critic / deep MLP"
      ],
      [
        "**GELU**",
        "`[-0.17, +inf)`",
        "`~1.08`",
        "Nearly",
        "Slow (`erf/tanh`)",
        "Smooth curvature; **LLMs & Transformers**"
      ],
      [
        "**Softmax**",
        "`(0,1)^K, sum=1`",
        "Coupled `<= 0.25`",
        "Simplex",
        "Exp+Sum",
        "Shift with `max(z)`; **Exclusive `K`-class head**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Vanishing vs Dying Gradient",
      "definition": "Vanishing shrinks tiny smooth tails (Sigmoid/Tanh 0.001) across depth; Dying pins piecewise-linear units at exact 0.0 forever (ReLU z<=0).",
      "relevance": "Opposite failure signatures solved differently."
    },
    {
      "term": "C-Infinity Smoothness",
      "definition": "Infinitely differentiable curve without sharp kinks, possessing non-trivial second derivatives f''(z).",
      "relevance": "Crucial for Physics-Informed Neural Nets (PINNs) & Hamiltonian ODE nets."
    },
    {
      "term": "Idempotence",
      "definition": "Applying function twice yields exact same output (ReLU(ReLU(z)) == ReLU(z)).",
      "relevance": "Highlights why repeated redundant calls add nothing."
    },
    {
      "term": "Saturation vs Unboundedness",
      "definition": "Flattening asymptotes preventing forward overflow vs non-flattening positive rays preventing gradient decay.",
      "relevance": "Core mathematical dilemma driving modern residual + LayerNorm designs."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "10-Layer Backprop Gradient Decay Benchmark (`Sigmoid vs Tanh(z=2) vs ReLU`)",
      "equation": "Sigmoid Max:  0.25^10 = 9.54e-7   |   Tanh(z=2): 0.0707^10 = 3.1e-12   |   ReLU (Active): 1.0^10 = 1.000",
      "note": "Proves numerically why **10-layer Sigmoid/Tanh gradients vanish below float precision** while **ReLU delivers clean `1.0` flow**!"
    },
    {
      "name": "Second Derivative PINN Failure Audit (`ReLU vs Tanh`)",
      "equation": "d^2 / dz^2 ReLU(z) == 0  (a.e.)     vs     d^2 / dz^2 tanh(z) = -2 tanh(z) (1 - tanh^2(z)) != 0",
      "note": "Solving differential equations with `u_xx` inside the loss breaks ReLU completely (`must use Tanh/GELU/Sin`)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Historical Benchmark Evolution (`MNIST/CIFAR 10-Layer Network Gradient Flow`)",
      "title": "Measuring Layer-1 Gradient Norm Across `10` Layers: Sigmoid (`1e-7`) vs Tanh vs ReLU (`~1.0`)",
      "detail": "Build identical `10`-layer MLPs (`width 64`) comparing **Sigmoid**, **Tanh**, and **ReLU (with He init)** after 1 single backward pass from BCE loss: Layer 1 gradient norm under **Sigmoid reads `< 1e-6`** (`completely paralyzed!`); **Tanh** (`Xavier`) holds near `~1e-2` if centered cleanly yet drops fast if shifted; **ReLU (`He Init`) maintains `O(1e-1..1e0)` strong clean updates cleanly from Layer 10 straight to Layer 1**!",
      "outcome": "Quantifies the exact empirical victory uniting Topics 2, 3, 4, and 8 cleanly."
    }
  ],
  "pitfalls": [
    "Concluding **ReLU has ZERO flaws** (`forgetting Dying ReLU, unbounded activation drift, non-zero mean, and zero 2nd derivative for PINNs!` ).",
    "Comparing **Tanh (`Xavier`) vs ReLU (`Xavier`) unfairly** without upgrading ReLU onto proper **He `2/n_in`** init.",
    "Deploying **`Softmax`** into comparison charts as if it were an interchangeable hidden layer alternative alongside **`ReLU`** (`Softmax is coupled simplex output!`)."
  ],
  "bestPractices": [
    "Always benchmark using matched initialization (`He` for ReLU/Leaky, `Xavier` for Tanh/Sigmoid) + inspect **Layer 1 gradient magnitude**.",
    "Pick **ReLU/GELU** for deep gradients, **Tanh** for bounded smooth dynamics/PINNs/RNNs, and **Sigmoid/Softmax** for calibrated probabilities.",
    "Profile wall-clock inference on edge hardware—replacing `exp()` heavy activations with `ReLU/HardSwish` cuts mobile latency steeply."
  ],
  "hintPrompt": "A student claims *'Since ReLU is better than Tanh everywhere, let's build our Physics-Informed Neural Net solving `u''(x) = -sin(x)` purely with `ReLU` layers!'* Why does automatic differentiation return **`u''(x) == 0.000` everywhere (`zero physics learning!`)** on `ReLU`?",
  "diagnosticQuestions": [
    {
      "id": "ac8_q1",
      "scenario": "Across a 10-layer hidden network initialized near z=0, what is the maximum theoretical gradient scaling factor of Sigmoid vs active ReLU?",
      "options": [
        {
          "label": "A",
          "text": "Sigmoid: 0.25^10 (~9.5e-7 vanishing) vs Active ReLU: 1.0^10 = 1.000 preserved cleanly"
        },
        {
          "label": "B",
          "text": "Both equal 1.000"
        },
        {
          "label": "C",
          "text": "Sigmoid is 10x larger than ReLU"
        },
        {
          "label": "D",
          "text": "ReLU vanishes identically at z = +5"
        }
      ],
      "correct": "A",
      "explanation": "Each Sigmoid factor cannot exceed 0.25, decimating deep chain products exponentially compared to unit active ReLU slope."
    },
    {
      "id": "ac8_q2",
      "scenario": "Why do Physics-Informed Neural Networks (PINNs) needing 2nd spatial derivatives d2y/dx2 avoid standard ReLU layers?",
      "options": [
        {
          "label": "A",
          "text": "ReLU computes slow exp() roots"
        },
        {
          "label": "B",
          "text": "ReLU is piecewise linear so its 2nd derivative equals exact 0 almost everywhere, destroying PDE Laplacians!"
        },
        {
          "label": "C",
          "text": "ReLU outputs negative predictions"
        },
        {
          "label": "D",
          "text": "Tanh has 0 derivative everywhere"
        }
      ],
      "correct": "B",
      "explanation": "Double differentiation of affine pieces max(0, wx+b) vanishes to 0 cleanly; smooth C-inf activations like Tanh or GELU are required."
    }
  ],
  "teacherNote": "Run `Topic 8 Lab` cleanly comparing **`10`-layer Layer-1 Backprop Gradient Magnitude (`Sigmoid << Tanh << ReLU`)** AND **Vectorized Speed (`ReLU` vs `exp`-based `Tanh/Sigmoid`)** AND **`ReLU'' == 0` vs `Tanh'' != 0`** side by side!"
};

export default function Topic8() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="activation_comparison_depth_benchmark_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
