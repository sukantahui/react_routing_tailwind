import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic9_files/activation_relu_sigmoid_vanish_dead_lab.py?raw";
import noteText from "./topic9_files/topic9_notes.txt?raw";
import questions from "./topic9_files/topic9_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Activation",
  "badgeCategory": "Non-Linear Bending Gate • Why f(z) Prevents Collapse, Saturation vs ReLU Sparsity",
  "heroSummary": "**Activation (`a = f(z)`)** applies a smooth **element-wise nonlinear transformation** right after each neuron's weighted sum—**breaking linear collapse**, enabling deep networks to carve arbitrary curved boundaries, regulating **sparsity (`ReLU`) vs smoothness (`GELU / SiLU`)**, and guarding gradient flow against **saturation vs dead ReLU**!",
  "kpis": [
    {
      "label": "Core Purpose",
      "value": "Break Linearity!",
      "sub": "Prevents W_L...W_1 collapsing into 1 matrix"
    },
    {
      "label": "Hidden Default",
      "value": "ReLU: max(0, z)",
      "sub": "Fast compute, gradient = 1 for z > 0!"
    },
    {
      "label": "Modern LLM Picks",
      "value": "GELU / SiLU (Swish)",
      "sub": "Smooth negative curve eliminates zero-kinks"
    },
    {
      "label": "Major Failure Traps",
      "value": "Saturate vs Dead ReLU",
      "sub": "Sigmoid tails ~0; large neg bias kills ReLU!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Element-Wise Scalar Gate Transforming Every Weighted Sum `z` Into Active Signal `a = f(z)`",
      "body": "Look at what happens between `Z^(l)` (`linear affine logit`) and downstream layer `l+1`: **Activation `f(z)` runs independently element-by-element (`A_{ij} = f(Z_{ij})` — preserving exact tensor shape `(B, H) -> (B, H)`!)** (`only Softmax couples coordinates across a row at the output!`). Every hidden activation bends linear planes into curved/piecewise-linear hinges (`Universal Approximation`).",
      "bulletPoints": [
        "**ReLU (`max(0, z)`)**: passes positives linearly with clean derivative `1` (`zero vanishing gradient on active units!`), clamping negatives cleanly to sparse `0`.",
        "**Sigmoid (`1/(1+e^-z)`) & Tanh**: squash inputs into bounded `(0, 1)` or `(-1, +1)`—valuable at Output/Gates (`LSTM`), dangerous in deep stacks due to flat derivative saturation!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Comparing Three Failure Modes: Linear Collapse, Tail Saturation & Dead ReLUs",
      "body": "Choosing or tuning Activation poorly triggers 3 classic failures: **(1) No Nonlinearity (`f(z) = z`)** collapses 50 layers down to 1 linear matrix; **(2) Sigmoid/Tanh Saturation (`|z| > 5`)** shrinks local slope `f'(z) -> 0.006`, multiplying across 10 layers cleanly down to `10^-22` (`Vanishing Gradients`); **(3) Dead ReLU (`z <= 0` always)** drops derivative to exact **`0.0`**, locking neuron weights permanently frozen!",
      "bulletPoints": [
        "**Sigmoid max derivative** equals strictly **`0.25`** (`at z=0`)—meaning EVERY Sigmoid hidden layer shrinks gradient norms at least `4x` per layer (`0.25^10 < 10^-6`)!",
        "**Leaky ReLU (`max(0.01*z, z)`), GELU, and SiLU (`z*sigma(z)`)** maintain smooth tiny gradients for `z < 0`, eliminating dead neurons!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Practical Activation Selection Playbook Across Architectures",
      "body": "Match activation cleanly to layer position and model family: **(A) Standard Hidden MLP/CNN**: **`ReLU`** (`with He init`—simple, ultra-fast, sparse ~50% zeros!); **(B) Transformer / Modern LLM FFN**: **`GELU` / `SwiGLU` (`SiLU`)** (`smooth around zero, slight negative bump boosts accuracy cleanly!`); **(C) Dead ReLU symptoms**: switch **`LeakyReLU(0.01)`** or **lower Learning Rate**; **(D) Final Output**: STRICTLY **Identity / Sigmoid / Softmax** matching task!",
      "bulletPoints": [
        "Remember **ReLU runs ~4–6x faster on hardware** than `exp()`-heavy Sigmoid/Tanh (`1 comparison max(0, z)` vs floating exponentials!).",
        "Always verify activation derivatives exist (`differentiable almost everywhere`)—Step thresholds fail gradient descent completely!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Monitoring Healthy Hidden Activations During Training",
      "body": "Audit hidden layers quickly via 2 live numbers: **(1) Dead-Unit Fraction (`% of neurons where A == 0 across ALL validation rows`)**—healthy ReLU sits around `30–65%` sparse *per sample* (`0%` totally dead across whole dataset; `> 30%` dead means LR too high -> weights pushed cleanly negative!`); **(2) Pre-Activation Saturation (`|z| > 4` on Sigmoid/Tanh)**!",
      "bulletPoints": [
        "Pair **`Tanh` (`zero-centered [-1, +1]`)** with Xavier init whenever bounded hidden range is explicitly required (`RNNs/Controls`).",
        "ReLU positive outputs are unbounded (`[0, +Inf)`), so pair with Weight Decay or Layer/BatchNorm so magnitudes don't drift upward indefinitely!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Smart Valve Gate (`Diode ReLU Passes Positive Only vs Soft Dimmer Sigmoid`)",
      "text": "Linear wiring passes everything unchanged (`layers collapse together`). A **ReLU Diode Valve** snaps shut cleanly on negative noise (`0`) while letting positive signal pass undistorted (`slope = 1`), creating crisp piecewise-linear hinges everywhere!"
    },
    {
      "title": "Flat Ice Cliffs at Both Ends of Sigmoid (`Why Gradients Freeze Outside [-4, +4]`)",
      "text": "Picture Sigmoid as a steep ramp between `z = -3` and `+3`, turning completely flat horizontal (`slope ~ 0`) past `+/-6`. If a deep hidden neuron starts at `z = +10`, gradient updates freeze completely because local terrain sits flat!"
    }
  ],
  "comparisonTable": {
    "title": "Activation Function Engineering Reference",
    "headers": [
      "Activation",
      "Formula & Output Range",
      "Derivative Slope Profile",
      "Sweet Spot & Key Caveat"
    ],
    "rows": [
      [
        "**ReLU**",
        "`max(0, z)` in `[0, +Inf)`",
        "`1` (`z>0`), `0` (`z<=0`)",
        "**Default MLP/CNN!** Fast, zero vanish >0; watch Dead ReLU"
      ],
      [
        "**Leaky ReLU**",
        "`max(a*z, z)` (`a=0.01`) in `(-Inf, +Inf)`",
        "`1` (`z>0`), `a` (`z<0`)",
        "Fixes Dead ReLU cleanly via non-zero negative leak"
      ],
      [
        "**GELU / SiLU**",
        "`z*Phi(z)` / `z*sigma(z)` in `[-0.28, +Inf)`",
        "Smooth continuous everywhere!",
        "**Transformers / Modern ViT / LLMs** (`smooth gradients`!)"
      ],
      [
        "**Tanh**",
        "`(e^z - e^-z)/(e^z + e^-z)` in `(-1, +1)`",
        "Max `1.0` at `z=0`; `->0` tails",
        "Zero-centered; better than Sigmoid hidden, still saturates deep"
      ],
      [
        "**Sigmoid**",
        "`1 / (1 + e^-z)` in `(0, 1)`",
        "Max **`0.25`** at `z=0`; `->0` tails",
        "**Binary Output / Gate probabilities ONLY!** Vanishes deeply"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Activation Function",
      "definition": "Element-wise nonlinear transformation applied after affine weighted sums enabling networks to model complex curved mappings.",
      "relevance": "Without nonlinearity, deep stacks mathematically collapse to linear models."
    },
    {
      "term": "Vanishing Gradient (Saturation)",
      "definition": "Exponential decay of backprop derivatives toward 0 when bounded activations (Sigmoid/Tanh) operate in flat tail regimes |z| >> 3.",
      "relevance": "Blocked training of deep nets until ReLU, BatchNorm, and Residual skips."
    },
    {
      "term": "Dead ReLU Problem",
      "definition": "Failure state where oversized LR kicks bias/weights negative so z <= 0 for every input, freezing output and gradient strictly at 0.",
      "relevance": "Mitigated via careful LR, positive bias init, or LeakyReLU/GELU."
    },
    {
      "term": "Activation Sparsity",
      "definition": "Fraction of hidden units outputting exact 0.0 on a sample under ReLU.",
      "relevance": "Provides clean disentangled sparse feature codes (~50% active)."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "Core Derivatives Governing Gradient Propagation (`Sigmoid Peak 0.25 vs ReLU 1.0`)",
      "equation": "d/dz ReLU(z) = 1 (z>0), 0 (z<0)   |   d/dz Tanh(z) = 1 - tanh^2(z) <= 1.0   |   d/dz sigma(z) = sigma(z)(1-sigma(z)) <= 0.25",
      "note": "Multiplying `0.25` across **10 Sigmoid hidden layers** drops signal by **`0.25^10 = 9.5e-7` (`million-fold shrink!`)**, whereas active ReLUs multiply cleanly by **`1.0^10 = 1.0`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "10-Layer Hidden Gradient Survival (`Sigmoid Peak 0.25` vs `ReLU` vs `Dead ReLU`) Audit",
      "title": "Measuring `10^6x` Layer-1 Gradient Collapse Under Sigmoid While Active ReLU Preserves Full Signal!",
      "detail": "Propagating unit error cleanly backwards through 10 hidden layers confirms Sigmoid derivative caps (`<= 0.25` per layer) crush Layer-1 signal by **`< 1e-6` (`paralyzed early layers!` )**, whereas active ReLU (`slope = 1`) preserves healthy `~1.0` gradient magnitude—AND demonstrates exact Dead ReLU collapse when `b1 = -50` pushes `z < 0` everywhere!",
      "outcome": "Replicates empirically why ReLU & smooth GELU displaced hidden Sigmoid."
    }
  ],
  "pitfalls": [
    "Placing **Sigmoid activations inside 5–10 deep hidden layers** (`0.25^L` derivative attenuation stalls learning!).",
    "Forgetting to switch **Activation OFF / Identity on Continuous Regression Outputs** (`clamping prices inside [0, 1] or >= 0!`).",
    "Using **non-differentiable Step threshold (`1 if z >= 0`)** inside gradient-based neural layers (`0` slope everywhere!)."
  ],
  "bestPractices": [
    "Default hidden layers cleanly to **ReLU (`with He init`)** or **GELU/SiLU** on modern Transformer-style blocks.",
    "Switch to **LeakyReLU / lower LR** immediately if dead-neuron checks show high permanent-zero counts.",
    "Always pair **Output activations strictly to target math** (`Identity`, `Sigmoid`, or `Softmax`)."
  ],
  "hintPrompt": "At `z = 0`, what is the maximum exact derivative `sigma'(0) = sigma(0)*(1 - sigma(0))` of the Logistic Sigmoid function? Now multiply that peak derivative **`8` times** across an 8-layer deep Sigmoid hidden network—how much gradient survives to Layer 1 (`even under best-case z=0!` )?",
  "diagnosticQuestions": [
    {
      "id": "nn9_q1",
      "scenario": "Why did ReLU replace Sigmoid across Hidden Layers of modern Deep Neural Networks?",
      "options": [
        {
          "label": "A",
          "text": "ReLU prevents vanishing gradients for z > 0 (clean slope = 1.0 instead of Sigmoid's <= 0.25 cap!), avoids costly exp(), and creates clean sparse zeros!"
        },
        {
          "label": "B",
          "text": "Because ReLU outputs calibrated probabilities in (0, 1)"
        },
        {
          "label": "C",
          "text": "Because Sigmoid is strictly linear"
        },
        {
          "label": "D",
          "text": "Because ReLU eliminates all weights"
        }
      ],
      "correct": "A",
      "explanation": "Active derivative 1.0 avoids the compounding 0.25^L decay intrinsic to hidden Sigmoid chains."
    },
    {
      "id": "nn9_q2",
      "scenario": "What causes the 'Dead ReLU' problem during training, and which simple change rescues it cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Weights stay positive forever; switch to Sigmoid"
        },
        {
          "label": "B",
          "text": "An aggressive update pushes z <= 0 for ALL inputs so ReLU outputs 0 and derivative stays 0 permanently; fix via lower LR or LeakyReLU / GELU!"
        },
        {
          "label": "C",
          "text": "Input features are binary"
        },
        {
          "label": "D",
          "text": "Batch size exceeds 32"
        }
      ],
      "correct": "B",
      "explanation": "Non-zero negative slope (e.g. LeakyReLU a=0.01 or smooth GELU) ensures weights can always recover uphill even when z < 0."
    }
  ],
  "teacherNote": "Prove ALL THREE activation diagnostics inside `Topic 9 Lab`: **(1) Sigmoid 10-Layer Gradient Collapse (`0.25^10 < 1e-6`) vs ReLU Preservation**, **(2) Exact Sigmoid Peak `0.25` & GELU smoothness**, AND **(3) Dead ReLU vs LeakyReLU Gradient Recovery!**"
};

export default function Topic9() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="activation_relu_sigmoid_vanish_dead_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
