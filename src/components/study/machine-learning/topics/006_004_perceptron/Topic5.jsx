import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic5_files/activation_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Activation",
  "badgeCategory": "Non-Linearity • Heaviside Step, Bipolar Sign, Sigmoid & ReLU Comparison",
  "heroSummary": "The **Activation Function (`φ(z)`)** converts unbounded affine potential `z = w·x + b` into a neuron's final firing response. Canonical Rosenblatt Perceptrons use a **discontinuous Step (`{0, 1}` or `{-1, +1}`)**, whereas gradient-trained MLPs replace steps with differentiable **Sigmoid, Tanh, or ReLU**!",
  "kpis": [
    {
      "label": "Perceptron Step",
      "value": "1 if z≥0 else 0",
      "sub": "Heaviside binary switch"
    },
    {
      "label": "Bipolar Sign",
      "value": "+1 if z≥0 else -1",
      "sub": "Zero-centered symmetric sign"
    },
    {
      "label": "Step Derivative",
      "value": "0 almost all z",
      "sub": "Blocks chain-rule backprop!"
    },
    {
      "label": "Modern MLPs",
      "value": "ReLU / Sigmoid",
      "sub": "Smooth gradient flow"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does the Step Activation Do in a Perceptron?",
      "body": "The **Heaviside Step Function** maps any real pre-activation `z in (-inf, +inf)` discretely onto two states: **`φ(z) = 1` when `z >= 0` (`fires`), and `0` when `z < 0` (`silent`)**. An equivalent symmetric **Sign / Bipolar Activation** maps onto **`{-1, +1}`**.",
      "bulletPoints": [
        "Heaviside Step `{0, 1}` fits boolean logic & binary presence flags naturally.",
        "Bipolar Sign `{-1, +1}` creates symmetric `y * z > 0` margin inequalities.",
        "Completely flat everywhere (`slope = 0`) except an infinite vertical jump at `z = 0`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Step Works for 1-Layer Perceptrons Yet Breaks Multi-Layer Backprop",
      "body": "Rosenblatt's 1-layer learning rule (`w += η (y - ŷ) x`) **never computes `dφ/dz`**—it directly uses finite binary target error `(y - ŷ)`! However, deep multi-layer networks MUST differentiate `dL/dW = dL/da * dφ/dz * x` across hidden layers—where **`φ'(z) = 0` kills learning dead**!",
      "bulletPoints": [
        "Heaviside derivative equals `0` for all `z != 0` and undefined (`∞`) at `z = 0`.",
        "Replacing Step with **Sigmoid / Tanh / ReLU** restores meaningful non-zero derivatives.",
        "Even subtle shifts (`z = 0.001` vs `-0.001`) flip hard steps discontinuously (`0 -> 1`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Comparing Classic & Modern Activation Families Side by Side",
      "body": "1) **Heaviside Step (`{0, 1}`)**: Hard threshold switch, non-differentiable; 2) **Bipolar Sign (`{-1, +1}`)**: Symmetric signed margin threshold; 3) **Sigmoid (`1/(1+e^-z)`)**: Smooth S-curve probability `(0, 1)` whose steepness recovers Step as slope -> infinity; 4) **ReLU (`max(0, z)`)**: Piecewise linear sparse deep hidden standard.",
      "bulletPoints": [
        "`sigmoid(k * z)` converges smoothly to Heaviside Step as gain `k -> infinity`!",
        "Choosing `{0, 1}` vs `{-1, +1}` doubles update step factor (`1` vs `2`) unless `η` scales cleanly.",
        "Smooth activations also give continuous confidence scores instead of brittle binary jumps."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing the Right Activation Function cleanly",
      "body": "Use **Heaviside Step / Sign** inside single-layer Rosenblatt Perceptron algorithms, digital threshold hardware, or Novikoff convergence proofs. Switch to **Sigmoid** for binary probability regression (`LogisticRegression`), **Softmax** for multiclass, and **ReLU / GELU** inside MLP hidden layers!",
      "bulletPoints": [
        "Step / Sign: 1-layer mistake-driven Perceptron ONLY.",
        "Sigmoid: Final binary probability output head (`0 < p < 1`).",
        "ReLU / GELU: Hidden deep learning feature extractors (`no vanishing positive gradient`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Mechanical Light Switch vs. Dimmer Knob",
      "text": "Heaviside Step is a stiff **click light switch** (OFF completely at `z = -0.01`, full ON blinding at `z = +0.01`). Sigmoid is a smooth **rotary dimmer** letting you sense gradual brightness change!"
    },
    {
      "title": "Flat Staircase with Zero Slope Steps",
      "text": "Try rolling a marble down a staircase (`dφ/dz`) to find lower ground—if every tread is dead flat (`slope = 0`), gradient descent has no tilt telling it which way to roll!"
    }
  ],
  "comparisonTable": {
    "title": "Activation Function Family Comparison",
    "headers": [
      "Activation",
      "Formula `φ(z)`",
      "Output Range",
      "Derivative `φ'(z)`",
      "Primary Modern Use"
    ],
    "rows": [
      [
        "**Heaviside Step**",
        "`1` if `z >= 0` else `0`",
        "`{0, 1}`",
        "`0` almost everywhere",
        "Rosenblatt Perceptron (1-layer)"
      ],
      [
        "**Bipolar Sign**",
        "`+1` if `z >= 0` else `-1`",
        "`{-1, +1}`",
        "`0` almost everywhere",
        "Margin Perceptrons / SVM sign head"
      ],
      [
        "**Logistic Sigmoid**",
        "`1 / (1 + e^-z)`",
        "`(0, 1)`",
        "`σ(z)(1 - σ(z))` (`max 0.25`)",
        "Binary probabilities (`LogReg`)"
      ],
      [
        "**Tanh**",
        "`(e^z - e^-z)/(e^z + e^-z)`",
        "`(-1, +1)`",
        "`1 - tanh^2(z)`",
        "Zero-centered gates (`RNN/LSTM`)"
      ],
      [
        "**ReLU**",
        "`max(0, z)`",
        "`[0, +inf)`",
        "`1` if `z > 0` else `0`",
        "Hidden layers of deep MLPs & CNNs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Heaviside Step",
      "definition": "Discontinuous unit step returning `1` for `z >= 0` and `0` for `z < 0`.",
      "relevance": "Original threshold activation."
    },
    {
      "term": "Bipolar Activation",
      "definition": "Symmetric step function emitting `{-1, +1}` instead of `{0, 1}`.",
      "relevance": "Simplifies signed margin proofs."
    },
    {
      "term": "Zero-Gradient Plateau",
      "definition": "Region where `φ'(z) == 0`, stalling chain-rule backpropagation updates.",
      "relevance": "Why MLPs avoid step functions."
    },
    {
      "term": "Sigmoid Approximation",
      "definition": "Smooth differential probability `1/(1+e^-kz)` approaching Step as `k -> inf`.",
      "relevance": "Connects Perceptron to LogReg."
    },
    {
      "term": "Adaline (Widrow-Hoff)",
      "definition": "1960 linear neuron updating BEFORE thresholding (`identity activation -> LMS error`).",
      "relevance": "Solved zero-derivative update early!"
    },
    {
      "term": "ReLU",
      "definition": "Rectified Linear Unit `max(0, z)` keeping constant gradient `1` on active side.",
      "relevance": "Dominant modern hidden activation."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Bipolar vs. Binary Algebraic Conversion",
      "equation": "bipolar = 2 * step(z) - 1   |   step(z) = (bipolar(z) + 1) / 2",
      "note": "`{0, 1}` maps cleanly onto `{-1, +1}` via affine scaling."
    },
    {
      "name": "Smooth Limit: Sigmoid -> Step",
      "equation": "lim_{k -> inf} 1 / (1 + exp(-k * z)) = Step(z)  for z != 0",
      "note": "Explains why Logistic Regression behaves like a soft, gradient-friendly Perceptron!"
    }
  ],
  "caseStudies": [
    {
      "domain": "ADALINE (1960) vs. Perceptron",
      "title": "Widrow & Hoff's Delta Rule Bypassing Step Derivative Zero",
      "detail": "While Rosenblatt compared `(y - step(z))`, Widrow-Hoff's **Adaline** fed continuous `z` directly into MSE loss `(y - z)^2`, unlocking true gradient descent decades before backprop popularized Sigmoid!",
      "outcome": "Precursor of linear least-squares & stochastic gradient descent."
    },
    {
      "domain": "High-Gain Sigmoid Approximation (`k = 100`)",
      "title": "Measuring Soft Margin Proximity on Decision Boundaries",
      "detail": "Setting `k = 1` gives soft probability `0.62` at `z = +0.5`; raising `k = 50` collapses `sigmoid(50*z)` cleanly onto `{0, 1}` step sharpness.",
      "outcome": "Makes continuous confidence & temperature scaling intuitive."
    }
  ],
  "pitfalls": [
    "Attempting standard chain-rule backpropagation through a Heaviside Step node (`gradients equal 0 everywhere -> zero hidden learning!`).",
    "Mixing `{0, 1}` true labels `y` against `{-1, +1}` bipolar predictions (`errors become +2 or -1 asymmetrically`).",
    "Forgetting Sigmoid saturation when `|z| > 10` (`derivative σ(1-σ) drops < 0.00005 -> vanishing gradient!`)."
  ],
  "bestPractices": [
    "Always match training labels (`{0, 1}` or `{-1, +1}`) strictly to your activation function range!",
    "Explain why Perceptron rule uses `(y - ŷ)` directly WITHOUT `φ'(z)`, distinguishing mistake updates from calculus-based gradient descent.",
    "Use ReLU/GELU for hidden multi-layer perceptrons and Sigmoid/Softmax purely at final probability heads."
  ],
  "hintPrompt": "Toggle between **`Heaviside {0, 1}`** and **`Bipolar {-1, +1}`** inside the Gate Studio! Notice why `z = w·x + b` stays IDENTICAL while only final firing display changes.",
  "diagnosticQuestions": [
    {
      "id": "perc5_q1",
      "scenario": "Why cannot a 2-layer neural network trained with gradient backpropagation learn hidden weights when using a Heaviside Step activation?",
      "options": [
        {
          "label": "A",
          "text": "Its derivative `φ'(z)` equals `0` for all `z != 0` (zero gradient signal reaches hidden layers)"
        },
        {
          "label": "B",
          "text": "Step outputs cannot be multiplied by weight matrices"
        },
        {
          "label": "C",
          "text": "Heaviside Step forces weights negative"
        },
        {
          "label": "D",
          "text": "Computers cannot evaluate `z >= 0` in Python"
        }
      ],
      "correct": "A",
      "explanation": "Backpropagation multiplies downstream error by `φ'(z)`; `0` derivative zeros out all earlier layer weight updates!"
    },
    {
      "id": "perc5_q2",
      "scenario": "As steepness gain `k -> +infinity`, what classical activation does `1 / (1 + exp(-k * z))` become (`for z != 0`)?",
      "options": [
        {
          "label": "A",
          "text": "Heaviside Step Function `{0, 1}`"
        },
        {
          "label": "B",
          "text": "Linear Identity `z`"
        },
        {
          "label": "C",
          "text": "ReLU `max(0, z)`"
        },
        {
          "label": "D",
          "text": "Cosine wave `cos(z)`"
        }
      ],
      "correct": "A",
      "explanation": "Positive `z` sends `e^-kz -> 0` (output `1`); negative `z` sends `e^-kz -> inf` (output `0`)."
    }
  ],
  "labFileName": "activation_lab.py",
  "teacherNote": "Remember the historical bridge: **Perceptron Step -> Adaline Linear MSE -> Logistic Sigmoid -> Modern ReLU MLP**! Seeing `sigmoid(k*z) -> Step(z)` visually ties all four together cleanly."
};

export default function Topic5() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
