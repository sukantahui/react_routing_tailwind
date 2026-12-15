import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic1_files/step_function_gradient_block_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Step function",
  "badgeCategory": "Binary Heaviside Threshold • 1957 Perceptron Logic & Zero-Gradient Barrier",
  "heroSummary": "The **Binary Step (`Heaviside`) Activation `f(z) = 1 if z >= 0 else 0`** fires purely in sharp ON/OFF impulses (`1957 Rosenblatt Perceptron`), forming exact hard hyperplanes yet **completely blocking Backpropagation** because its derivative **`f'(z) = 0` almost everywhere**!",
  "kpis": [
    {
      "label": "Equation",
      "value": "1 (z>=0) | 0 (z<0)",
      "sub": "Sharp jump discontinuity at z = 0"
    },
    {
      "label": "Output Range",
      "value": "{0, 1} Discrete",
      "sub": "Binary hard fire / silent bit"
    },
    {
      "label": "Derivative f'(z)",
      "value": "0 (z!=0), undef at 0",
      "sub": "Destroys chain-rule gradient flow!"
    },
    {
      "label": "Historical Era",
      "value": "1957 Perceptron",
      "sub": "Triggered 1969 Minsky-Papert winter"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Hard All-or-Nothing Threshold Gate From Early Artificial Neurons",
      "body": "Inspired by biological McCulloch-Pitts spiking thresholds (`1943`), the **Binary Step (`Heaviside`) function** outputs strictly **`1`** once weighted sum `z = w^T x + b` meets threshold `0` (`or theta`), and **`0`** (`or -1` in Bipolar Sign `sgn(z)`) cleanly below! Zero intermediate nuance exists—predictions flip discontinuously across `z = 0`.",
      "bulletPoints": [
        "**Unipolar Binary Step**: `H(z) = 1` if `z >= 0` else `0` (Range `{0, 1}`).",
        "**Bipolar Signum Step (`sgn(z)`)**: `+1` if `z >= 0` else `-1` (Range `{-1, +1}`, used in SVMs & Perceptrons).",
        "Infinite steepness slope at `z = 0` (Dirac delta spike), **flat `0.000` derivative everywhere else**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Flat Zero Slope Kills Multi-Layer Gradient Descent Instantly",
      "body": "Try nudging weight `w_1` slightly by `+0.001`: unless a point happens to land microscopically within `+-0.001` of `z = 0`, Step output stays **stuck identically at `0` or `1` (`Delta Loss = 0.000`)**! Mathematically **`dL / dW_1 = ... * f'(z) * x = ... * 0 * x = 0`**—stopping ALL Backpropagation across multi-layer stacks!",
      "bulletPoints": [
        "**No Confidence Score**: predicts identically `1` whether `z = +0.001` (`razor uncertainty`) or `z = +50.0` (`rock-solid`!).",
        "**Perceptron Fix Was Error-Driven Only**: `w += lr * (y - y_hat) * x` sidestepped calculus derivatives (`works ONLY on 1 single layer!`).",
        "Directly led toward replacing Step cleanly with smooth **Sigmoid (`sigma(z)`)** during 1986 Backprop revival!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Modern Niche: Straight-Through Estimator (`STE`) Inside Quantized Networks",
      "body": "Wait—did Step vanish forever? Surprisingly NO! Edge **Binary Neural Networks (`BNNs`) & VQ-VAE discretizers** still execute fast `1`-bit `{-1, +1}` Step gates during forward XNOR passes, paired with the **Straight-Through Estimator (`STE`)** during backward passes—pretending **`df/dz = 1` (clipped to `|z| <= 1`)** only during gradient routing!",
      "bulletPoints": [
        "**Forward pass**: hard Step `sgn(z)` saves `32x` RAM & battery via bitwise ops!",
        "**Backward pass (`STE`)**: skips zero derivative and passes `1.0 * grad_out` inside `|z| <= 1` (`hard_tanh` proxy!).",
        "**Test-Time Thresholding**: standard trained Sigmoid networks wrap a final `>= 0.5` Step decision ONLY at inference!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Valid Inference/Hardware Roles vs. Forbidden Hidden Layer Use",
      "body": "NEVER place raw raw non-STE Step activations inside hidden layers trained by Adam/SGD (`weights freeze instantly at init`). Use Step ONLY for **(a) classic single-layer Rosenblatt Perceptron lessons**, **(b) final hard class thresholding after calibrated training (`p >= tau*`)**, or **(c) `1`-bit quantized BNN forward passes backed by STE**!",
      "bulletPoints": [
        "Single-layer Step converges ONLY if dataset is **strictly linearly separable** (`Novikoff theorem`); oscillates endlessly on XOR!",
        "Always output smooth **`Sigmoid / Softmax`** probabilities while training; discretize with threshold Step strictly at deployment decision time!",
        "Remember: **Binary Step outputs `{0, 1}`** (`2` discrete values), whereas **Sigmoid outputs `(0, 1)`** (`infinite smooth continuum`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pure ON/OFF Light Switch vs. Smooth Dimmer Knob (`Why Gradient Descent Fails`)",
      "text": "Imagine adjusting a broken light switch in the dark by nudging your hand slightly upward while watching brightness: **zero change, zero change, sudden blinding flash (`discontinuity!`), then zero change forever!** Smooth gradient descent needs a **Dimmer Knob (`Sigmoid / ReLU`)** so tiny twists reveal which direction gets brighter!"
    }
  ],
  "comparisonTable": {
    "title": "Unipolar Step vs. Bipolar Sign Step vs. Smooth Sigmoid",
    "headers": [
      "Property",
      "Unipolar Binary Step `H(z)`",
      "Bipolar Sign `sgn(z)`",
      "Smooth Logistic `Sigmoid(z)`"
    ],
    "rows": [
      [
        "**Formula**",
        "`1` if `z >= 0` else `0`",
        "`+1` if `z >= 0` else `-1`",
        "`1 / (1 + e^-z)`"
      ],
      [
        "**Output Set**",
        "**Discrete `{0, 1}`**",
        "**Discrete `{-1, +1}`**",
        "**Continuous interval `(0, 1)`**"
      ],
      [
        "**Derivative `f'(z)`**",
        "`0` for `z != 0`, undef at `0`",
        "`0` for `z != 0`, undef at `0`",
        "Smooth **`s(1 - s) > 0` everywhere!**"
      ],
      [
        "**Multi-Layer Backprop**",
        "**Blocked (`grad = 0`!)**",
        "**Blocked (`unless STE!`)**",
        "**Works cleanly across hidden layers**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Heaviside Step Function H(z)",
      "definition": "Discontinuous binary gate jumping instantly from 0 (z < 0) to 1 (z >= 0).",
      "relevance": "Original threshold logic of 1957 Perceptrons."
    },
    {
      "term": "Bipolar Signum sgn(z)",
      "definition": "Symmetric discrete step outputting +1 (z >= 0) and -1 (z < 0).",
      "relevance": "Used cleanly with y in {-1,+1} SVM inference & BNNs."
    },
    {
      "term": "Jump Discontinuity",
      "definition": "Abrupt vertical leap at z = 0 where left limit (0) != right limit (1).",
      "relevance": "Destroys standard gradient differentiability."
    },
    {
      "term": "Straight-Through Estimator (STE)",
      "definition": "Trick using hard Step on forward pass while copying clean linear surrogate slope (e.g. 1 on [-1,1]) during backprop.",
      "relevance": "Powers modern 1-bit Binary Neural Networks & discrete quantization."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "Binary Step & Bipolar Sign Definitions (`Zero Slope Almost Everywhere`)",
      "equation": "H(z) = { 1 if z >= 0,  0 if z < 0 }   |   H'(z) = 0  (for all z != 0)\nsgn(z) = 2 * H(z) - 1  in  {-1, +1}",
      "note": "Multiplying chain rule gradients by **`H'(z) = 0`** wipes out hidden weight updates (`W -= lr * 0`) immediately!"
    },
    {
      "name": "Inference-Time Asymmetric Step Discretizer (`From Topic 007_002`)",
      "equation": "y_hat = Step( P(C_1 | x) - L_FP / (L_FP + L_FN) )  in  {0, 1}",
      "note": "Step finds its **clean modern home at final deployment decisions**, strictly AFTER smooth training ends!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Deadlock Demo (`Exact Backprop vs Perceptron Update vs STE`)",
      "title": "Watching Naive Step Hidden Gradients Freeze While STE & Sigmoid Learn",
      "detail": "Train a 2-layer XOR detector using: **(A) True derivative `f'(z) = 0` Step** -> hidden weights change **`0.000000`** across 500 epochs (`exact deadlock!`); **(B) Same forward Binary Step paired with STE backward proxy** -> solves non-linear patterns using pure `{-1, +1}` binary activations!",
      "outcome": "Clarifies both why Step killed early deep nets AND how modern quantization revives it via STE."
    }
  ],
  "pitfalls": [
    "Thinking **`Step` returns probabilities** (`it returns strictly 0 or 1 discrete bits—cannot distinguish 51% edge guess from 99.9% core certainty!`).",
    "Calling **`Step` 'linear'** (`wrong! Step is sharply non-linear, yet useless for gradient descent because its non-linearity is flat & discontinuous!`).",
    "Using Step inside **multi-layer hidden nets without STE (`Straight-Through Estimator`)**."
  ],
  "bestPractices": [
    "Train smoothly with **ReLU / Tanh / Sigmoid** (`clean non-zero derivatives`), and apply hard Step (`p >= threshold`) strictly at final binary action time.",
    "If deploying ultra-tiny **1-bit quantized edge models**, pair forward Step cleanly with **clipped Straight-Through Estimator (`STE`)** during backward passes."
  ],
  "hintPrompt": "If an engineer claims *'Step function is continuous and smooth, just steeper than Sigmoid,'* explain in ONE sentence why `z = -0.0001` vs `z = +0.0001` proves Step has a **jump discontinuity** and **zero derivative everywhere off zero**!",
  "diagnosticQuestions": [
    {
      "id": "ac1_q1",
      "scenario": "Why could a multi-layer MLP built purely with Step f(z) = (z >= 0) activations NOT be trained via standard Backpropagation?",
      "options": [
        {
          "label": "A",
          "text": "Because Step outputs negative values"
        },
        {
          "label": "B",
          "text": "Because Step derivative f'(z) = 0 everywhere z != 0, killing all hidden-layer chain-rule weight updates cleanly to zero"
        },
        {
          "label": "C",
          "text": "Because Step is strictly a linear function"
        },
        {
          "label": "D",
          "text": "Because Step requires O(N^3) matrix inversion"
        }
      ],
      "correct": "B",
      "explanation": "Chain-rule multiplication by f'(z) = 0 zeroes out all weight gradients before reaching hidden weights."
    },
    {
      "id": "ac1_q2",
      "scenario": "How do modern Binary Neural Networks train discrete Step weights successfully despite f'(z) = 0?",
      "options": [
        {
          "label": "A",
          "text": "Using Straight-Through Estimator (STE) to pass proxy identity gradients backward while executing hard Step forward"
        },
        {
          "label": "B",
          "text": "Removing hidden layers completely"
        },
        {
          "label": "C",
          "text": "Evaluating Step only at epoch 0"
        },
        {
          "label": "D",
          "text": "Dividing weights by zero at z = 0"
        }
      ],
      "correct": "A",
      "explanation": "STE preserves forward hardware quantization while supplying smooth surrogate derivatives during backpropagation."
    }
  ],
  "teacherNote": "Compare **True Zero-Derivative Step (`0.0000` hidden update freeze!)** vs **Clipped STE Binary Step** vs **Smooth Sigmoid** directly in `Topic 1 Lab` so students see why gradient blockage happens concretely!"
};

export default function Topic1() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="step_function_gradient_block_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
