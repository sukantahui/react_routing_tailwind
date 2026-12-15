import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic4_files/mlp_activations_5layer_race_pinn_lab.py?raw";
import noteText from "./topic4_files/topic4_notes.txt?raw";
import questions from "./topic4_files/topic4_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Activation functions in MLP",
  "badgeCategory": "Layer-Specific Non-Linearities • ReLU vs GELU vs Tanh vs Sigmoid/Softmax Roles",
  "heroSummary": "Inside a multi-layer MLP, **Hidden Activations** and **Output Activations** perform starkly opposite engineering missions: **Hidden Layers rely on non-saturating `ReLU / LeakyReLU / GELU`** to break linear collapse without vanishing gradients across depth, whereas **Output Heads pick `Identity / Sigmoid / Softmax`** strictly aligned with task target math!",
  "kpis": [
    {
      "label": "Hidden Champion",
      "value": "ReLU / GELU / SiLU",
      "sub": "Un-saturated >0 slope avoids 0.25^L vanishing!"
    },
    {
      "label": "Hidden Anti-Pattern",
      "value": "Sigmoid Deep Chains",
      "sub": "0.25 max slope starves Layer 1 across >=4 layers"
    },
    {
      "label": "Output Rule",
      "value": "Identity | Sig | Softmax",
      "sub": "Strict 1-to-1 match with MSE / BCE / CE Loss"
    },
    {
      "label": "Dead ReLU Guard",
      "value": "Leaky(0.01) / GELU",
      "sub": "Smooth negative gradient stops permanent zeros"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mapping Which Activation Belongs Inside Hidden vs. Output Layers of an MLP",
      "body": "Never treat `'Activation Function'` as a single uniform knob across the entire MLP! Separate cleanly: **(1) Hidden Layers `1..L-1`**: require unbounded-positive, non-saturating nonlinearities (`ReLU`, `LeakyReLU`, `GELU`, `SiLU/Swish`, or `Tanh` on shallow/bounded nets) paired strictly with matching initialization (`He` for ReLU; `Xavier` for Tanh); **(2) Output Layer `L`**: switches cleanly between `Identity` (Regression), `Sigmoid` (Binary), and `Softmax` (Multi-Class)!",
      "bulletPoints": [
        "Omitting hidden activation (`Linear`) causes instant **depth collapse**.",
        "Misplacing `ReLU` onto regression output risks zero-clamping negative targets!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Side-by-Side Deep Training Proof: Why `5`-Layer Sigmoid MLPs Stall While `5`-Layer ReLU Trains Fast!",
      "body": "Train identical **5-Layer MLPs (`2 -> 32 -> 32 -> 32 -> 32 -> 1`)** on identical synthetic nonlinear data: changing strictly the hidden activation between **`Sigmoid`** (`with naive/Xavier init`) and **`ReLU`** (`with He init`) reveals why early deep MLPs failed for decades! Because `Sigmoid'(z) <= 0.25`, **`0.25^4 = 0.0039`** shrinks early Layer-1 updates `250x` weaker than Output layers (`stalling deep nets!`), whereas ReLU's clean `1.0` slope trains all `5` layers simultaneously!",
      "bulletPoints": [
        "Notice **`GELU = x * Phi(x)`** and **`SiLU = x * sigma(x)`** smooth out ReLU's sharp corner at `0` while keeping active `~1.0` positive slopes!",
        "**LeakyReLU (`0.01*z` negative)** cures Dead ReLU cleanly whenever learning rates run hot."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Pairing Activations Correctly With Initializers, Normalizers & Optimizers",
      "body": "Follow this clean **Compatibility Matrix**: **ReLU / LeakyReLU -> He Uniform/Normal (`sqrt(2/n_in)`)**, **Tanh -> Xavier/Glorot (`sqrt(1/n_in)`)**, **GELU/SiLU -> He / Transformer Scaled Init (`~1/sqrt(n_in)`)**. When wrapping hidden blocks with **`Linear -> BatchNorm/LayerNorm -> Activation`**, Normalization keeps inputs centered near `[-2, +2]` right in the crisp active transition zone!",
      "bulletPoints": [
        "Place Normalization **BEFORE ReLU** cleanly (`so negative normalized values get cleanly zeroed by ReLU afterward!`)—or use Pre-Activation residual ordering cleanly.",
        "Remember `nn.CrossEntropyLoss` & `BCEWithLogitsLoss` apply Output Softmax/Sigmoid internally (`keep final Layer L raw linear in model.forward()`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Quick Activation Decision Guide for Every New MLP Project",
      "body": "**Starting a Tabular / Vector MLP?** Use **ReLU** (or **SiLU/GELU**)! **Seeing >30% permanently Dead Neurons (`A == 0` everywhere)?** Swap cleanly to **LeakyReLU(0.01)** or **GELU**, and check `eta`! **Need bounded smooth hidden states for physics/control ODEs (`PINNs`) where smooth 2nd derivatives matter (`d^2/dx^2`)?** Use **Tanh / GELU / SiLU** (`remember ReLU's second derivative is identically 0 everywhere!` ).",
      "bulletPoints": [
        "Important subtle nuance: **Physics-Informed Neural Nets (`PINNs`)** solving differential equations CANNOT use ReLU (`ReLU'' == 0` breaks Laplacian physics terms! Use `Tanh / GELU / SiLU`!).",
        "Always verify active ratio and gradient magnitude across Layer 1 vs Last Layer."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Relay Race Baton Pass (`Sigmoid Shrinks Baton by 1/4 Per Runner vs ReLU Keeps 100%`)",
      "text": "In a 5-runner relay race back from Output Loss toward Layer 1 (`Backprop`), Sigmoid hands off at most `25%` of baton speed at each handoff (`1.0 -> 0.25 -> 0.06 -> 0.015 -> 0.004` — Runner 1 barely moves!). ReLU hands off `100%` (`1.0 -> 1.0 -> 1.0`), getting every layer sprinting together!"
    }
  ],
  "comparisonTable": {
    "title": "Activation Function Compatibility Matrix Inside Multilayer Perceptrons",
    "headers": [
      "Function",
      "Layer Role",
      "Recommended Init",
      "Exact Derivative Behavior & Special Niche"
    ],
    "rows": [
      [
        "**ReLU**",
        "Hidden Default (MLP/CNN)",
        "**He (`2/n_in`)**",
        "`1` (`>0`), `0` (`<=0`); fast sparse baseline (`note: 2nd deriv=0`!)"
      ],
      [
        "**Leaky ReLU (`0.01`)**",
        "Hidden Dead-Guard",
        "**He (`2/n_in`)**",
        "`1` (`>0`), `0.01` (`<0`); prevents dead neuron paralysis"
      ],
      [
        "**GELU / SiLU**",
        "Hidden Transformers / ResMLP",
        "He / Scaled Normal",
        "C^inf smooth (`even at z=0!`) — **LLMs & PINNs!**"
      ],
      [
        "**Tanh**",
        "Shallow / Smooth Physics (`PINN`)",
        "**Xavier (`1/n_in`)**",
        "Zero-centered `(-1, +1)`, C^inf smooth (`saturates past |z|>4`)"
      ],
      [
        "**Identity / Sig / Softmax**",
        "**Output Head ONLY!**",
        "Xavier / Small Head",
        "Task readout strictly matched to MSE / BCE / CE Loss!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Vanishing Gradient Depth Law",
      "definition": "Exponential shrinking of Layer-1 gradients across L hidden layers whenever activation slope |f'(z)| stays strictly < 1 (e.g. Sigmoid <= 0.25).",
      "relevance": "Direct reason deep MLPs stalled historically prior to ReLU and Skip connections."
    },
    {
      "term": "Second-Derivative Physics Constraint (PINNs)",
      "definition": "Requirement for smooth C^2 nonlinearities (Tanh/GELU) when loss functions differentiate network outputs twice.",
      "relevance": "Disqualifies piecewise-linear ReLU (whose second derivative vanishes identically!) from differential equation solvers."
    },
    {
      "term": "Smooth Zero Transition (GELU/SiLU)",
      "definition": "Non-monotonic continuous smoothing near z = 0 retaining subtle negative flow.",
      "relevance": "Improves deep optimization stability in modern residual MLP blocks."
    },
    {
      "term": "Pre-Activation Normalization",
      "definition": "Applying BatchNorm/LayerNorm to affine logits Z before nonlinear activation f(Z).",
      "relevance": "Centers logits cleanly inside active slope bands before clamping or squashing."
    }
  ],
  "studioMode": "polytope",
  "formulas": [
    {
      "name": "GELU / SiLU Smooth Formulations vs. Deep Sigmoid Attenuation Ratio",
      "equation": "SiLU(z) = z * sigma(z)   |   GELU(z) ~ 0.5*z*(1 + tanh(sqrt(2/pi)*(z + 0.044715*z^3)))   |   Grad_Sigmoid(L) <= (0.25)^(L-1)",
      "note": "Notice at **`L = 5` layers**, Sigmoid Layer-1 gradient is bottlenecked **`<= 0.25^4 = 0.0039` (`>250x` attenuation vs ReLU`1.0`)!**"
    }
  ],
  "caseStudies": [
    {
      "domain": "5-Layer Deep MLP Race on Concentric Rings (`Sigmoid Hidden` vs `ReLU Hidden`)",
      "title": "Watching 5-Layer Sigmoid Stall Near `55%` While Identical 5-Layer ReLU Shoots Cleanly to `98%+`!",
      "detail": "Construct two identical **5-Layer `[2, 24, 24, 24, 24, 1]` MLPs** trained identically (`600` steps, `lr=0.15`): **Sigmoid hidden chain** suffers `< 1e-3` Layer-1 gradients (`trapped near chance!`), whereas **ReLU + He init** preserves healthy `0.1–1.0` gradients straight back to Layer 1, separating concentric rings at **`>= 97%`**!",
      "outcome": "Empirically proves gradient propagation depends critically on hidden activation choice across depth."
    }
  ],
  "pitfalls": [
    "Using **Sigmoid hidden activations across a 4–6 layer deep MLP** (`severe gradient attenuation at early layers!`).",
    "Using **ReLU inside 2nd-order differential equations (`PINNs`)** (`f''(z) == 0` breaks Laplace/wave physics equations!).",
    "Forgetting to pair **Tanh cleanly with Xavier** and **ReLU cleanly with He initialization**."
  ],
  "bestPractices": [
    "Default hidden MLP blocks cleanly to **ReLU (`with He init`)** or **GELU/SiLU**; use **Tanh** cleanly when smooth 2nd derivatives or `[-1, +1]` bounds are required.",
    "Always audit `||grad W1|| / ||grad W_out||` across early epochs—shrinking by `1000x` flags vanishing hidden slopes immediately.",
    "Reserve Sigmoid & Softmax strictly for **Output Readouts** (`and recurrent gates`)."
  ],
  "hintPrompt": "A Physics researcher trains a 3-layer **Physics-Informed Neural Network (`PINN`)** minimizing residual `||d^2 u / dx^2 + u||^2` using **ReLU hidden layers**. Why do ALL second-order physics PDE losses fail completely inside ReLU nets (`hint: differentiate ReLU(z) TWICE!`)?",
  "diagnosticQuestions": [
    {
      "id": "mlp4_q1",
      "scenario": "In a 5-layer deep MLP (`Input -> H1 -> H2 -> H3 -> H4 -> Out`), why does Sigmoid hidden activation cause Layer 1 weights to train 250x+ slower than Output weights?",
      "options": [
        {
          "label": "A",
          "text": "Sigmoid outputs huge >100 numbers"
        },
        {
          "label": "B",
          "text": "Because Sigmoid derivative caps strictly at <= 0.25 per hidden layer, shrinking gradients multiplicatively <= (0.25)^4 = 0.0039 back at Layer 1!"
        },
        {
          "label": "C",
          "text": "Because Layer 1 holds 0 biases"
        },
        {
          "label": "D",
          "text": "Because Sigmoid disables gradient clipping"
        }
      ],
      "correct": "B",
      "explanation": "Each Sigmoid hidden layer shrinks gradient norms at least 4x backward (`worse when saturated near +/-5`!)."
    },
    {
      "id": "mlp4_q2",
      "scenario": "Which activation family cures BOTH Sigmoid's vanishing depth attenuation AND ReLU's discontinuous zero-corner kink (`supporting smooth 2nd derivatives`!)?",
      "options": [
        {
          "label": "A",
          "text": "Binary Step function"
        },
        {
          "label": "B",
          "text": "GELU or SiLU (Swish): z * sigma(z), combining ~1.0 positive scaling with smooth C^inf curvature everywhere!"
        },
        {
          "label": "C",
          "text": "Linear Identity everywhere"
        },
        {
          "label": "D",
          "text": "Argmax"
        }
      ],
      "correct": "B",
      "explanation": "Smooth unbounded-top activations dominate modern deep Transformers and differential physics solvers."
    }
  ],
  "teacherNote": "Execute BOTH activation proofs cleanly inside `Topic 4 Lab`: **(1) 5-Layer Concentric Ring Comparison (`Sigmoid Hidden` stalling `< 65%` with tiny Layer-1 grad vs `ReLU + He` breaking `96%+`)**, AND **(2) Second-Derivative Collapse Check (`ReLU''(z) == 0` vs `Tanh'' / SiLU'' != 0`)**!"
};

export default function Topic4() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_activations_5layer_race_pinn_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
