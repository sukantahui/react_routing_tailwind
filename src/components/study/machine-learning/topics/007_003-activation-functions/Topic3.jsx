import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic3_files/tanh_zero_centered_and_rnn_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Tanh function",
  "badgeCategory": "Zero-Centered Rescaled Sigmoid • (-1, +1) Range & 1.0 Peak Slope",
  "heroSummary": "The **Hyperbolic Tangent `tanh(z) = (e^z - e^-z) / (e^z + e^-z) = 2*sigma(2z) - 1`** fixes Sigmoid's two steepest shallow flaws simultaneously: **zero-centered output range `(-1, +1)`** eliminates weight zig-zagging, and its **peak derivative reaches `1.0` (`4x` stronger than Sigmoid!)**—making Tanh crucial in **RNNs, LSTMs, and bounded control outputs**!",
  "kpis": [
    {
      "label": "Equation",
      "value": "2 * sigma(2z) - 1",
      "sub": "Strictly zero-centered rescaled Sigmoid"
    },
    {
      "label": "Output Range",
      "value": "(-1, +1) Odd",
      "sub": "Symmetric around (0, 0) exact!"
    },
    {
      "label": "Derivative Peak",
      "value": "tanh'(0) = 1.00",
      "sub": "1 - tanh^2(z) = 4x steeper than Sigmoid"
    },
    {
      "label": "Remaining Limit",
      "value": "Saturates at |z|>4",
      "sub": "Vanishes on deep CNNs -> ReLU took over"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Odd Symmetric Zero-Centered S-Curve Mapping `(-inf, +inf) -> (-1, +1)`",
      "body": "**`tanh(z)`** maps `0` cleanly to exact `0.000`, positive inputs into `(0, +1)`, and negative inputs into `(-1, 0)` obeying strict odd symmetry **`tanh(-z) = -tanh(z)`**. Because its derivative obeys **`tanh'(z) = 1 - tanh^2(z)`**, peak slope directly at origin hits **`1 - 0^2 = 1.000`** (`4x steeper than Sigmoid's 0.25`!)—giving brisk early gradient flow near small initialized weights!",
      "bulletPoints": [
        "Exact Identity: **`tanh(z) = 2*sigma(2z) - 1`** (`identical S-shape compressed 2x horizontally, shifted vertically`).",
        "**Strong Negative vs Positive Contrast**: signals `strongly false` as `-1.0` rather than `0.0`!",
        "**Derivative**: `sech^2(z) = 1 - tanh^2(z)`, computed instantaneously from forward output `t` via **`1 - t^2`**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Zero-Centered Activations Beat Sigmoid Consistently Inside Hidden Layers",
      "body": "Because Tanh outputs take BOTH negative and positive signs symmetrically (`mean ≈ 0`), weight gradient updates **`dL/dW = delta * h`** let individual weights move independently **up OR down cleanly within the same step**, completely eliminating Sigmoid's notorious positive-only zig-zag diagonal oscillation (`LeCun 1998 Efficient Backprop`)!",
      "bulletPoints": [
        "Peak slope `1.0` at origin lets `3–5` hidden layers maintain unit-scale gradient norm briefly with **Xavier initialization**.",
        "Inside **RNN / LSTM hidden state equations (`h_t = tanh(W h_{t-1} + U x_t)`)**, `(-1, +1)` bounds recurrent loops cleanly (`stopping unbounded ReLU forward explosion over t = 100 steps!` ).",
        "Yet at **very large depths (`15+` layers) or huge pre-activations (`|z| > 4`)**, `1 - tanh^2(z) -> 0` **STILL saturates**, letting ReLU win deep feed-forward networks!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Preventing Tanh Saturation Via Xavier / Glorot Scaling & BatchNorm",
      "body": "To keep `tanh(z)` squarely inside its high-slope active zone `[-1.5, +1.5]` (`where 1 - t^2 > 0.18`), match layer fan-in/fan-out variance cleanly using **Xavier Glorot Uniform/Normal Init (`var(W) = 2 / (n_in + n_out)`)**, normalize input features (`zero mean, unit variance`), and apply **gradient norm clipping** if long RNNs experience sharp transient spikes.",
      "bulletPoints": [
        "Always **standardize input features `X`** (`mean=0, std=1`) before feeding into a Tanh hidden layer!",
        "Watch out for **`LeCun Scaled Tanh`: `1.7159 * tanh((2/3) * z)`** (`classical Yann LeCun trick keeping variance=1 and moving inflection points directly onto +-1`!).",
        "Never use `Tanh` directly with standard **Binary Cross-Entropy** without shifting `(-1,1)` back into `(0,1)`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Modern Roles Where Tanh Still Outperforms ReLU",
      "body": "While ReLU/GELU replaced Tanh in deep ResNets and Transformer FFNs, Tanh remains top-tier in **4 domains**: **(1) RNN / LSTM / GRU cell candidate state updates (`prevents unbounded time explosions`)**, **(2) Continuous Bounded Actor Outputs (`Reinforcement Learning actions scaled into [-max_torque, +max_torque]`!)**, **(3) GAN Image Generator final pixels normalized cleanly onto `[-1, +1]`**, and **(4) Bidirectional sentiment/similarity regression heads**!",
      "bulletPoints": [
        "Reinforcement Learning continuous control (`MuJoCo / Robotics`): policy head uses **`tanh(mu)`** directly to bound steering/torque!",
        "NLP / Sequence memory updates: **`c_t = f_t * c_{t-1} + i_t * tanh(...)`** keeps cell values smooth and signed!",
        "Small tabular MLPs (`2–4` layers) where smooth curved boundaries beat jagged ReLU corners."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Balanced Steering Wheel (`-1 Left to +1 Right`) vs. One-Sided Brake (`0 to +1`)",
      "text": "Sigmoid acts like a forward-only throttle (`0% to +100%`), forcing drivers to awkwardly steer left/right via coupled diagonals. **`Tanh` centers cleanly at `0` (`-100% Left` to `+100% Right`)**, letting hidden layers steer symmetrically in both directions twice as smoothly!"
    }
  ],
  "comparisonTable": {
    "title": "Direct Head-to-Head: Sigmoid vs. Tanh Hidden Performance",
    "headers": [
      "Property",
      "Logistic Sigmoid `sigma(z)`",
      "Hyperbolic Tangent `tanh(z)`"
    ],
    "rows": [
      [
        "**Output Range**",
        "`(0, 1)` (Positive-only bias!)",
        "**`(-1, +1)` (Zero-Centered Odd Symmetry!)**"
      ],
      [
        "**Value at Origin `z = 0`**",
        "`+0.500`",
        "**`0.000`**"
      ],
      [
        "**Maximum Slope `f'(0)`**",
        "`0.250` (`0.25^6 = 2.4e-4`)",
        "**`1.000` (`4x` steeper at origin!)**"
      ],
      [
        "**Zig-Zag Gradient Bias?**",
        "Yes—all upstream `h_i` carry positive sign",
        "**Eliminated cleanly** (`mean ≈ 0`)"
      ],
      [
        "**Deep Saturation Risk (`|z|>5`)**",
        "Severe (`sigma' < 0.007`)",
        "Still saturates at tails (`1 - tanh^2(5) = 0.00018`!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperbolic Tangent tanh(z)",
      "definition": "Zero-centered odd S-curve (e^z - e^-z)/(e^z + e^-z) mapping R smoothly onto (-1, +1).",
      "relevance": "Preferred smooth activation over Sigmoid in hidden & recurrent layers."
    },
    {
      "term": "Odd Symmetry",
      "definition": "Property f(-z) = -f(z) ensuring symmetric signed output around (0, 0).",
      "relevance": "Balances weight gradient flow cleanly across batches."
    },
    {
      "term": "Xavier / Glorot Initialization",
      "definition": "Weight variance scaling 2 / (n_in + n_out) designed explicitly to keep Tanh/Sigmoid layers inside unsaturated slopes.",
      "relevance": "Keeps forward variance ~1 across initial Tanh stacks."
    },
    {
      "term": "Continuous Bounded Output",
      "definition": "Mapping unbounded neural logits smoothly into exact physical bounds [-A, +A] via A * tanh(z).",
      "relevance": "Standard RL continuous action & GAN normalized pixel output head."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "Tanh Algebra, Self-Derivative & Exact Sigmoid Equivalence",
      "equation": "tanh(z) = (e^z - e^-z) / (e^z + e^-z) = 2*sigma(2z) - 1   |   tanh'(z) = 1 - tanh^2(z) <= 1.0",
      "note": "Notice peak derivative at `z = 0` equals **`1.000`**—saving Xavier-initialized 3-layer nets cleanly from immediate vanishing!"
    },
    {
      "name": "Evaluating Why `tanh(z)` Still Saturates at Moderate Tails",
      "equation": "At z = 4: tanh(4) = 0.99933  ==>  tanh'(4) = 1 - 0.99933^2 = 0.00134  (99.86% Dead!)",
      "note": "Note **`tanh(4)` saturates even FASTER than `sigma(4)` (`since argument stretches 2z = 8`!)**—watch `|z|` scale closely!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Recurrent Time-Series Explosion Defense (`RNN 50 Steps: Tanh vs Unbounded ReLU`)",
      "title": "Why Vanilla Multi-Step RNNs Crash to `inf` With Unclipped ReLU Weights",
      "detail": "Repeatedly multiplying state **`h_t = f(W h_{t-1})`** across `50` sequential time steps multiplies eigenvalue `1.15^50 = 1,083x` cleanly (`exploding straight to NaN in raw ReLU!` ). Replacing hidden recurrence cleanly with **`tanh(...)`** clamps every step smoothly inside **`(-1, +1)`**, stabilizing forward state magnitude completely!",
      "outcome": "Clarifies why LSTMs and GRUs keep `tanh` inside state update cells."
    },
    {
      "domain": "Hidden MLP Convergence Speed (`Zero-Centered Tanh vs Sigmoid`)",
      "title": "Beating Sigmoid Zig-Zag Bias on Standard 3-Layer Classification",
      "detail": "Training identical 3-layer Xavier networks on concentric spirals (`identical lr`): **Tanh** plunges loss immediately (`reaching 95%+ by epoch 120`) while **Sigmoid** creeps near random (`stuck near ~55%`) due to multiplicative `0.25^3 = 0.0156` shrinkage + positive zig-zagging!",
      "outcome": "Empirically confirms Tanh dominates Sigmoid cleanly in shallow hidden MLPs."
    }
  ],
  "pitfalls": [
    "Thinking **`tanh(z)` never vanishes** (`false! At |z| = 4, 1 - tanh^2(4) drops even tighter (`0.0013`) than Sigmoid (`0.018`), which is why ReLU replaces both at depth 10+!`).",
    "Using **`tanh(z)` directly as a probability** (`outputs CAN be negative [-1, +1] -> invalid probabilities and breaks log(p)!`).",
    "Using **He Init (`2/n`)** unnecessarily on Tanh instead of **Xavier (`1/n`)** (`He's wider variance pushes Tanh units directly out onto flat +-1 tails at epoch 0!`)."
  ],
  "bestPractices": [
    "Pair Tanh layers cleanly with **Xavier / Glorot initialization** + zero-mean standardized inputs.",
    "Deploy Tanh deliberately inside **LSTM/GRU candidate cells**, **GAN image decoders (`[-1, 1]`)**, and **RL continuous actuator outputs**.",
    "Switch to **ReLU / GELU** once feed-forward CNN/MLP depth passes `5+` hidden layers."
  ],
  "hintPrompt": "Evaluate **`tanh'(z)` at `z = 0`** AND at **`z = +4.0`**. Why does `Tanh` start `4x` stronger than `Sigmoid` at the origin yet saturate **even MORE tightly (`0.0013` vs `0.0177`)** out at `z = +4.0`?",
  "diagnosticQuestions": [
    {
      "id": "ac3_q1",
      "scenario": "Which algebraic identity directly converts Logistic Sigmoid sigma(z) into Hyperbolic Tangent tanh(z)?",
      "options": [
        {
          "label": "A",
          "text": "tanh(z) = 2 * sigma(2z) - 1"
        },
        {
          "label": "B",
          "text": "tanh(z) = sigma(z) + 1"
        },
        {
          "label": "C",
          "text": "tanh(z) = max(0, sigma(z))"
        },
        {
          "label": "D",
          "text": "tanh(z) = 1 / sigma(z)"
        }
      ],
      "correct": "A",
      "explanation": "Doubling scale 2z compresses slope and 2*sigma - 1 shifts range from (0,1) onto zero-centered (-1, +1)."
    },
    {
      "id": "ac3_q2",
      "scenario": "Why did Tanh generally converge MUCH faster than Sigmoid inside 3-to-4 layer MLPs before ReLU arrived?",
      "options": [
        {
          "label": "A",
          "text": "Tanh outputs strictly positive biases"
        },
        {
          "label": "B",
          "text": "Zero-centered (-1,+1) outputs prevent gradient zig-zagging AND origin derivative 1.0 is 4x higher than Sigmoid's 0.25"
        },
        {
          "label": "C",
          "text": "Tanh never saturates anywhere even at z = +50"
        },
        {
          "label": "D",
          "text": "Tanh skips Backpropagation"
        }
      ],
      "correct": "B",
      "explanation": "Symmetric zero-centering plus 4x stronger peak slope unlock fast initial optimization."
    }
  ],
  "teacherNote": "Have students run `Topic 3 Lab` directly comparing **Exact `tanh(z) == 2*sigma(2z) - 1` identity**, **Tanh `0.0013` saturation at `z=4`**, **RNN `50`-step Bounded Explosion Control (`Tanh` finite vs `ReLU` exploding!)**, AND **`3`-layer Tanh vs Sigmoid learning speed**!"
};

export default function Topic3() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="tanh_zero_centered_and_rnn_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
