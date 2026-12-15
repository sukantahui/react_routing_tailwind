import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic2_files/sigmoid_saturation_and_bce_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Sigmoid function",
  "badgeCategory": "Smooth Logistic S-Curve • (0, 1) Probability Calibration & Vanishing Tails",
  "heroSummary": "The **Logistic Sigmoid `sigma(z) = 1 / (1 + e^-z)`** bends Step smoothly into **`(0, 1)` calibrated probabilities** with exact analytical derivative **`sigma(z)(1 - sigma(z))`**—making it ideal for **binary classification output heads & LSTM gates**, yet dangerous inside deep hidden stacks due to **`0.25` peak slope vanishing**!",
  "kpis": [
    {
      "label": "Equation",
      "value": "1 / (1 + exp(-z))",
      "sub": "Inverse of Log-Odds ln(p/(1-p))"
    },
    {
      "label": "Output Range",
      "value": "(0, 1) Strictly Open",
      "sub": "Never hits exact 0 or 1 finitely"
    },
    {
      "label": "Derivative Peak",
      "value": "sigma'(0) = 0.25",
      "sub": "Max gradient is ONLY 1/4th!"
    },
    {
      "label": "Symmetry Trap",
      "value": "Non-Zero Centered",
      "sub": "All inputs > 0 zig-zag weight grads"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Smooth S-Curve Differentiable Probability Squashing `(0, 1)`",
      "body": "Sigmoid converts arbitrary real logits `z in (-inf, +inf)` cleanly into **strictly positive continuous probabilities `p in (0, 1)`**: at `z = 0`, **`sigma(0) = 0.50`**; at `z = +4`, `sigma(+4) = 0.982`; at `z = -4`, `sigma(-4) = 0.018`. Notice its self-referential derivative beauty: **`sigma'(z) = sigma(z) * (1 - sigma(z))`**, requiring zero extra `exp()` calls during backprop!",
      "bulletPoints": [
        "**Identity symmetry**: `sigma(-z) = 1 - sigma(z)` (`rotational symmetry around (0, 0.5)`).",
        "**Derivative Maximum**: occurs right at `z = 0`, where `0.5 * (1 - 0.5) = 0.25`.",
        "**Log-Odds Inverse**: `z = ln(p / (1 - p))`, linking Logistic Regression (`Module 003_001`) straight into neural nets!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Two Famous Hidden-Layer Flaws: `0.25` Vanishing Gradients & Zig-Zag Updates",
      "body": "Why did engineers banish Sigmoid from deep CNN/MLP hidden layers? **(1) Severe Vanishing Gradients**: since `sigma'(z) <= 0.25` everywhere (`and ~0.002 when |z| >= 6!`), propagating backward through `10` layers shrinks gradients by **`<= 0.25^10 = 9.5e-7`**! **(2) Positive-Only Output Bias**: because all `h_i = sigma(z_i) > 0`, gradient `dL/dW_i = delta * h_i` forces EVERY weight attached to one neuron to move **all positive or all negative (`zig-zagging diagonally`!)**!",
      "bulletPoints": [
        "**Saturation Deadlock**: large positive OR large negative pre-activations (`|z| > 5`) flatten `sigma'(z) -> 0`.",
        "**Compute Cost**: `exp(-z)` runs far slower than simple ReLU threshold comparisons.",
        "**Zig-Zag Path**: strictly positive inputs couple parameter updates awkwardly along hyper-diagonals."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Canceling Sigmoid Saturation Cleanly at Binary Outputs (`BCEWithLogitsLoss`)",
      "body": "Wait: why DOES Sigmoid work wonderfully right on the **final Binary Output Layer** when paired with **Binary Cross-Entropy (`BCE`)** (`never MSE!`)? Because `d(BCE)/dp = (p - y) / [p(1 - p)]` **cancels Sigmoid's tiny `p(1 - p)` tail factor identically**, leaving **`d(BCE)/dz = p - y`**—clean, un-vanished linear gradient proportional directly to error!",
      "bulletPoints": [
        "**NEVER pair final Sigmoid with MSE Loss** (`keeps p(1-p)` saturation trap cleanly! Wrong predictions freeze near `z = +-6`!).",
        "**Numerical Stability**: always evaluate stable piecewise `1/(1+e^-z)` for `z >= 0` vs `e^z/(1+e^z)` for `z < 0` (`stops float overflow on exp(+1000)`!).",
        "Best built-in call: **`BCEWithLogitsLoss`** merging Sigmoid + BCE algebraically."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where Sigmoid Remains Irreplaceable in Modern Deep Architectures",
      "body": "Even though ReLU/GELU own intermediate hidden transformations, Sigmoid stays essential across **4 classic roles**: **(1) Binary Output Probability Heads**, **(2) Multi-Label Independent Tags** (`each output tag 0..1 independently`), **(3) Multiplicative Gating Mechanisms (`LSTM Forget/Input/Output gates`, `GRU`, `SE-Net Channel Attention`, `SwiGLU`!)**, and **(4) Probability Calibration (`Platt Scaling`)**!",
      "bulletPoints": [
        "Notice **`Swish / SiLU(z) = z * sigma(z)`** inside modern LLMs uses Sigmoid directly as a smooth self-gate!",
        "Use **Xavier/Glorot Initialization (`std = sqrt(1 / n_in)`)** whenever using Sigmoid so initial `z` lands cleanly inside non-saturated `[-1, +1]`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Soft Dimmer With Heavy Friction Brakes (`Vanishing Tail Saturation`)",
      "text": "Unlike Step's instant cliff, Sigmoid climbs smoothly across `[-3, +3]`. Yet once you turn the knob far left (`z = -8`) or far right (`z = +8`), the dimmer hits **flat glass rails**—tilting harder changes output by `0.0003` (`leaving Gradient Descent nearly blind!`)."
    },
    {
      "title": "Multiplicative Gate Percentage (`0% Closed to 100% Open Valve`)",
      "text": "Why do LSTMs & Attention blocks love Sigmoid? Multiplying memory **`c_t`** cleanly by **`sigma(gate) in (0, 1)`** expresses *'Keep `87%` of past memory and forget `13%`!'*—an impossible semantic for unbounded ReLU!"
    }
  ],
  "comparisonTable": {
    "title": "Sigmoid Behavior Across Z-Zones & Output Pairing Audit",
    "headers": [
      "Input Zone `z`",
      "Sigmoid `sigma(z)`",
      "Slope `sigma'(z)`",
      "Optimization & Usage Reality"
    ],
    "rows": [
      [
        "**`z = 0`**",
        "**`0.5000`**",
        "**`0.2500`** (`Max Peak!`)",
        "Healthy linear zone; `4x` weaker slope than Tanh `1.0`"
      ],
      [
        "**`z = +-2`**",
        "`0.8808 / 0.1192`",
        "`0.1050` (`< half peak`)",
        "Calibration margin corridor; gradients already softening"
      ],
      [
        "**`z = +-5`**",
        "`0.9933 / 0.0067`",
        "**`0.0066`** (`97% vanished!`)",
        "Saturated tail—hidden learning slows sharply unless BCE output!"
      ],
      [
        "**`z = -1000`**",
        "`0.0000` (if `z<0` branch)",
        "`0.0000`",
        "Naively computing `1 / (1 + exp(+1000))` raises overflow warning!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Logistic Sigmoid sigma(z)",
      "definition": "Smooth S-shaped map 1 / (1 + e^-z) squashing R onto open interval (0, 1).",
      "relevance": "Canonical binary probability & gate activation."
    },
    {
      "term": "Saturation Zone",
      "definition": "Flat outer tails (|z| > 4) where sigma'(z) decays exponentially toward zero.",
      "relevance": "Root cause of vanishing gradients in Sigmoid hidden stacks."
    },
    {
      "term": "Non-Zero-Centered Output",
      "definition": "All outputs > 0 causing weight gradient signs across a neuron to share identical sign (`zig-zag optimization`).",
      "relevance": "Solved cleanly by shifting to Tanh (-1, 1)."
    },
    {
      "term": "BCE Gradient Cancellation",
      "definition": "Using Binary Cross-Entropy with Sigmoid cancels p(1-p) in derivative, yielding smooth linear (p - y).",
      "relevance": "Proves why BCE vastly outperforms MSE on Sigmoid output nodes."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "Sigmoid Definition, Self-Derivative & Overflow-Safe Evaluation",
      "equation": "sigma(z) = 1 / (1 + exp(-z))   |   sigma'(z) = sigma(z) * (1 - sigma(z)) <= 0.25\nOverflow-Safe: if z >= 0: 1 / (1 + exp(-z))   else: exp(z) / (1 + exp(z))",
      "note": "Remember **`sigma'(z)` reaches max `0.25` strictly at `z = 0`**; stacking `L` Sigmoids shrinks gradients at least by `0.25^L`!"
    },
    {
      "name": "Sigmoid + Binary Cross-Entropy Cancellation Identity",
      "equation": "d / dz [ -(y ln sigma(z) + (1 - y) ln(1 - sigma(z))) ]  =  sigma(z) - y",
      "note": "Even if `sigma(z) = 0.999` while true `y = 0` (`saturated wrong!`), **BCE gradient reads `+0.999`**, snapping weights rapidly back!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Saturated Output Audit (`Sigmoid + MSE` vs. `Sigmoid + BCE`)",
      "title": "Rescuing a Confidently Wrong `z = +6.0` Neuron (`True y = 0`) in 10 Epochs",
      "detail": "Suppose initialization spits a confidently wrong prediction `z = +6.0` (`p = 0.9975`, true `y = 0`). With **MSE Loss**, `dL/dz = (p - 0) * p(1 - p) = 0.9975 * 0.00247 = 0.00246` (`almost dead -> takes 1,000+ steps to escape!` ). Swapping to **BCE Loss** cancels `p(1 - p)` identically, yielding **`dL/dz = +0.9975` (`405x stronger recovery gradient!`)**!",
      "outcome": "Explains mathematically why BCE + Sigmoid is non-negotiable for binary classification."
    },
    {
      "domain": "Numeric Overflow Protection (`z = -1000` Crash in Naive NumPy)",
      "title": "Why Naive `1 / (1 + np.exp(-z))` Fails on Extreme Logits",
      "detail": "Evaluating naive `1 / (1 + np.exp(-(-1000)))` tries `exp(+1000) = inf`, logging `RuntimeWarning: overflow encountered in exp`! Branching cleanly via `np.where(z >= 0, 1/(1+exp(-z)), exp(z)/(1+exp(z)))` guarantees finite bounded values cleanly across `[-1e6, +1e6]`!",
      "outcome": "Mandatory production guard inside custom probability layers."
    }
  ],
  "pitfalls": [
    "Using **Sigmoid across deep hidden MLP/CNN layers** (`max 0.25 derivative guarantees vanishing early gradients!`).",
    "Pairing **Sigmoid binary outputs with Mean Squared Error (`MSE`)** instead of Binary Cross-Entropy (`gets trapped cleanly inside flat z = +-6 plateaus!`).",
    "Running **`1 / (1 + np.exp(-z))`** blindly without overflow-safe splitting for large negative `z`."
  ],
  "bestPractices": [
    "Reserve Sigmoid strictly for **Binary outputs (`BCEWithLogits`), Multi-Label tags, and Multiplicative Gates (`LSTM/Attention/SiLU`)**.",
    "Prefer **Overflow-safe `exp` handling** (`or fused log_sigmoid / BCEWithLogitsLoss`) everywhere.",
    "Whenever debugging slow Sigmoid training, check saturation histogram of `|z| > 4` activations."
  ],
  "hintPrompt": "Suppose an unluckily initialized neuron sits at **`z = +6.0`** (`sigma = 0.9975`) when true label **`y = 0`**. Compare **`dL/dz` under MSE** vs **`dL/dz` under Binary Cross-Entropy (`BCE`)**—which loss recovers ~400x faster?",
  "diagnosticQuestions": [
    {
      "id": "ac2_q1",
      "scenario": "What is the exact maximum slope value ever attained by the Sigmoid derivative sigma'(z) = sigma(z)(1 - sigma(z))?",
      "options": [
        {
          "label": "A",
          "text": "1.00 (at z = 0)"
        },
        {
          "label": "B",
          "text": "0.25 (at z = 0, where sigma(0) = 0.50 -> 0.5 * 0.5 = 0.25)"
        },
        {
          "label": "C",
          "text": "0.50 (at z = 1)"
        },
        {
          "label": "D",
          "text": "Infinity at z = 0"
        }
      ],
      "correct": "B",
      "explanation": "Since 0.5*(1 - 0.5) = 0.25, multiplying 10 layers shrinks chain gradients by at least 0.25^10 ~ 9.5e-7!"
    },
    {
      "id": "ac2_q2",
      "scenario": "Why do modern engineers pair final Sigmoid classification outputs with Binary Cross-Entropy (BCE) rather than MSE loss?",
      "options": [
        {
          "label": "A",
          "text": "Because BCE raises vanishing gradients higher"
        },
        {
          "label": "B",
          "text": "Because BCE derivative cancels Sigmoid's flat p(1 - p) saturation factor cleanly, leaving strong gradient (p - y)"
        },
        {
          "label": "C",
          "text": "Because MSE only supports negative classes"
        },
        {
          "label": "D",
          "text": "Because BCE maps logits strictly into (-1, +1)"
        }
      ],
      "correct": "B",
      "explanation": "Removing p(1 - p) stops confidently wrong saturated predictions from freezing training."
    }
  ],
  "teacherNote": "Show BOTH **`10`-layer `0.25^10 = 9.5e-7` vanishing multiplication**, **`405x` MSE vs BCE recovery speedup at `z = +6, y = 0`**, AND **overflow-safe vs naive `z = -1000`** cleanly inside `Topic 2 Lab`!"
};

export default function Topic2() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="sigmoid_saturation_and_bce_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
