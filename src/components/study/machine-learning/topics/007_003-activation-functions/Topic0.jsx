import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic0_files/need_for_activation_collapse_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Need for activation functions",
  "badgeCategory": "Non-Linearity Necessity • Avoiding Depth Collapse & Universal Approximation",
  "heroSummary": "Without a **nonlinear Activation Function `f(z)`** inside every hidden layer, a `50`-layer deep neural network mathematically **collapses into ONE single linear matrix multiply (`y = W_eq x + b_eq`)**—making depth completely useless against curved boundaries like **XOR, concentric rings, or vision/speech manifolds**!",
  "kpis": [
    {
      "label": "Linear Collapse",
      "value": "W_L ... W_1 = W_eq",
      "sub": "50 linear layers = 1 straight line!"
    },
    {
      "label": "Universal Theorem",
      "value": "Cybenko / Hornik",
      "sub": "1 non-linear hidden layer fits any curve"
    },
    {
      "label": "Core Mandate",
      "value": "Piecewise/Smooth Bend",
      "sub": "Every fold breaks affine linearity"
    },
    {
      "label": "Gradient Rule",
      "value": "Differentiable a.e.",
      "sub": "Backprop chain rule flows cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Matrix Associativity Proof: Why Depth Equals Zero Gain Without Activations",
      "body": "Suppose layer 1 computes `h_1 = W_1 x + b_1` and layer 2 applies pure identity activation `y = W_2 h_1 + b_2`. Expanding algebraically gives **`y = (W_2 W_1) x + (W_2 b_1 + b_2) = W_eq x + b_eq`**! By matrix associativity, **1,000 stacked linear layers express no function beyond simple 1-layer OLS linear regression**!",
      "bulletPoints": [
        "Training 1,000 pure-linear layers adds **massive overparameterized compute** yet stays stuck at **linear XOR `50%` ceiling**!",
        "Introducing non-linear **`f(z)`** breaks associativity: `W_2 f(W_1 x + b_1)` **CANNOT collapse into one matrix**!",
        "Every hidden unit adds another **bend, hinge, or S-curve ridge** across `R^D`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Three Jobs Performed Simultaneously by Neural Activation Functions",
      "body": "Activations don't just bend space—they regulate signal amplitude across depth cleanly: **(1) Break Linearity** (`universal function approximation`), **(2) Gate Information Sparsity / Range Bounding** (`ReLU zeros out irrelevant features; Sigmoid maps logits into (0,1)`), and **(3) Supply Meaningful Backprop Gradients `f'(z)`** so chain-rule updates steer every weight without exploding or freezing!",
      "bulletPoints": [
        "**Universal Approximation Theorem (`1989`)**: one hidden layer with bounded non-linear activations (`or unbounded ReLU`) approximates ANY continuous compact mapping to arbitrary accuracy!",
        "**Why Go Deep Instead of Just Wide (`1` huge layer)?** Depth builds hierarchical feature reuse (`exponentially fewer neurons per curve fold!`).",
        "Note: **Final Regression Output Layer** often leaves activation linear (`f(z) = z`) intentionally so predictions span `(-inf, +inf)`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Desirable Engineering Properties of Modern Hidden Activation Functions",
      "body": "Why did **ReLU (`max(0, z)`)** and **GELU / Swish** replace Step and Sigmoid inside deep hidden networks? A healthy hidden activation balances four traits: **(1) True Non-Linearity**, **(2) Almost-Everywhere Differentiability (`nonzero f'(z)`)**, **(3) Non-Saturation over active positive range (`prevents vanishing gradients`)**, and **(4) Fast Vectorized Compute (`compare vs expensive exp()`)**.",
      "bulletPoints": [
        "**Zero-Centered Outputs (`Tanh`)** balance alternating gradient signs across weight matrices cleanly.",
        "**Monotonicity (`ReLU, Sigmoid, Tanh`)** prevents chaotic error-surface folding in shallow hidden modules.",
        "**Sparsity (`ReLU`)** cuts forward compute and disentangles overlapping representations cleanly."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where You MUST Use Non-Linearity vs. Where Linear Stays Essential",
      "body": "Use **non-linear activations inside ALL hidden layers** of MLPs, CNNs, RNNs, and Transformer FFN blocks. Keep activations strictly **Linear / Identity** ONLY inside **(a) Output layers of unbounded continuous regression**, **(b) Bottleneck linear projections (`like Q/K/V/LoRA adapters`)**, and **(c) Pre-Softmax logit heads** (`never apply ReLU right before Softmax unless intended!`).",
      "bulletPoints": [
        "Warning: applying **`ReLU` on final regression predictions (`housing prices / temperature residuals`)** wipes out all negative outputs!",
        "Warning: applying **`Sigmoid` twice (`Sigmoid on top of BCEWithLogitsLoss`)** squashes confidence into tiny `[0.50, 0.73]` range!",
        "Warning: **Identity activation across all hidden layers** works ONLY when solving linear tasks like PCA compression (`linear autoencoder`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Folding Paper vs. Sliding Flat Rulers Together (`Associative Collapse`)",
      "text": "Sliding three flat wooden rulers end-to-end (`W_3 * W_2 * W_1`) still creates **ONE straight ruler** (`cannot turn corners around XOR`!). Adding **`ReLU` hinges** between rulers bends the path like origami—letting even a tiny 2-layer network fold cleanly around circles and checkerboards!"
    },
    {
      "title": "Valve Control Inside Multi-Stage Pipes (`Amplitude & Gradient Gates`)",
      "text": "Without activations, multiplying `20` random matrices explodes signals to `+1e20` or vanishes to `1e-20`. Activations act like **pressure valves (`Tanh [-1,1]` or `ReLU >=0`)** that gate noise off and carry clean signal smoothly across layers!"
    }
  ],
  "comparisonTable": {
    "title": "Pure Linear Stack vs. Non-Linearly Activated Neural Network",
    "headers": [
      "Dimension",
      "Linear Identity Stack (`f(z) = z`)",
      "Non-Linear Hidden Network (`ReLU / Tanh`)"
    ],
    "rows": [
      [
        "**Algebraic Collapse**",
        "Collapses cleanly into single **`W_eq x + b_eq`**",
        "**Irreducible compositional hierarchy** (`no collapse`)"
      ],
      [
        "**Expressive Boundary**",
        "Strictly **1 flat hyperplane** regardless of depth `L`",
        "**Curved / piecewise-polyhedral arbitrary shapes**"
      ],
      [
        "**XOR Problem Accuracy**",
        "Stuck permanently at **~50% coin-flip ceiling**",
        "**100.0% exact separation** with `>= 2` hidden units"
      ],
      [
        "**Universal Approximation**",
        "Fails on ALL non-linear continuous curves",
        "**Satisfies Cybenko/Hornik Universal Approximation**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linear Collapse",
      "definition": "Algebraic collapse of L stacked pure-linear layers into an equivalent single-layer matrix W_L...W_1 x.",
      "relevance": "Primary proof explaining why nonlinear activations are mandatory."
    },
    {
      "term": "Universal Approximation Theorem",
      "definition": "Single wide hidden layer with non-polynomial continuous activations can approximate any continuous function on compact domains.",
      "relevance": "Establishes theoretical expressivity of nonlinear neural networks."
    },
    {
      "term": "Vanishing Gradient",
      "definition": "Chain-rule gradient shrinking exponentially toward zero across deep layers when activation derivatives f'(z) << 1.",
      "relevance": "Motivates switching from Sigmoid/Tanh toward ReLU/Residual nets."
    },
    {
      "term": "Zero-Centered Activation",
      "definition": "Output symmetric around 0 (e.g. Tanh in (-1,1)) avoiding single-sign zig-zag gradient steps.",
      "relevance": "Accelerates convergence compared to purely positive Sigmoid."
    },
    {
      "term": "Differentiable Almost Everywhere",
      "definition": "Smooth derivative everywhere except isolated measure-zero kinks like ReLU at z = 0.",
      "relevance": "Allows clean gradient descent using subgradients at kinks."
    },
    {
      "term": "Pre-Activation Logit (z)",
      "definition": "Raw affine sum z = W x + b before applying nonlinear function f(z).",
      "relevance": "Loss implementations (`with_logits`) often consume z directly for numerical stability."
    }
  ],
  "studioMode": "linearity_collapse",
  "formulas": [
    {
      "name": "Proof of Linear Collapse Across Arbitrary Depth `L`",
      "equation": "h_1 = W_1 x   |   h_2 = W_2 h_1 = (W_2 W_1) x   |   ...   |   y_hat = (prod_{l=1}^L W_l) x  =  W_eq x",
      "note": "Zero non-linearities means **zero extra function expressivity** no matter whether `L = 2` or `L = 200`!"
    },
    {
      "name": "General Non-Linear Neural Composition (`Breaks Matrix Associativity`) ",
      "equation": "h_l = f( W_l h_{l-1} + b_l )     ==>     dL / dW_1  =  (dL/dy) * ... * f'(z_l) * ... * f'(z_1) * x^T",
      "note": "Notice **derivative `f'(z_l)` sits directly inside every layer's chain-rule multiplier**—if `f'(z) = 0`, learning freezes!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Diagnostic Bug Audit (`Forgot Non-Linearity Inside Custom PyTorch Module`)",
      "title": "Why a `5`-Layer Dense Network Scored `52%` on Spiral Classification",
      "detail": "An engineer built `nn.Sequential(nn.Linear(2, 64), nn.Linear(64, 64), nn.Linear(64, 1))` cleanly omitting `nn.ReLU()` between hidden blocks! Even after `2,000` Adam epochs, accuracy stalled permanently at linear hyperplane ceiling (`52%`). Inserting **two `nn.ReLU()` lines** jumped accuracy immediately to **`99.4%`**!",
      "outcome": "Most common silent beginner bug in custom neural sequential builders."
    },
    {
      "domain": "Linear Bottleneck Layers (`When Linearity IS Deliberate!`)",
      "title": "Why Transformer Attention (`Q/K/V`) & ResNet Projection Bottlenecks Skip Activations",
      "detail": "While Transformer MLP (`FFN`) relies heavily on `GELU` / `SwiGLU`, its `Q, K, V` projections and `LoRA (A*B)` low-rank adapters deliberately omit activations (`pure linear subspace transforms`) so factorized matrices compress parameters seamlessly!",
      "outcome": "Distinguishes architectural low-rank linear projections from hidden non-linear feature extractors."
    }
  ],
  "pitfalls": [
    "Stacking dense layers **without activation calls** between them (`pure wasted parameters collapsing to 1 hyperplane!`).",
    "Assuming **Step functions (`0/1`)** work inside hidden layers with Gradient Descent (`derivative is zero almost everywhere -> zero weight updates!`).",
    "Putting a **bounding activation (`Sigmoid / ReLU`) directly on unbounded regression output targets** (`chops off negative values or caps outputs below 1.0!`)."
  ],
  "bestPractices": [
    "Ensure **EVERY hidden layer** contains a non-linear activation (`ReLU, GELU, Tanh`) before entering the next Linear/Conv layer.",
    "Keep **final output logits raw (`Identity`)** for unbounded regression or paired directly into numerically stable **`cross_entropy / BCE_with_logits`**!",
    "Always verify active derivative flow `f'(z)` across deep stacks so vanishing gradients never choke early layers."
  ],
  "hintPrompt": "Your friend boasts they built a **12-layer deep neural net (`2 -> 128 -> 128 -> ... -> 1`)** cleanly with zero bugs, yet it performs **identically to 1-layer Logistic Regression (`~50%`) on XOR**. Name the ONE missing operation between every hidden `Linear` block!",
  "diagnosticQuestions": [
    {
      "id": "ac0_q1",
      "scenario": "Why does stacking 15 dense linear layers without any activation function perform no better than a 1-layer linear classifier on XOR?",
      "options": [
        {
          "label": "A",
          "text": "Because matrix multiplication is associative, composing affine transforms collapses algebraically into one equivalent W_eq x + b_eq hyperplane"
        },
        {
          "label": "B",
          "text": "Because float64 runs out of bits after 10 layers"
        },
        {
          "label": "C",
          "text": "Because XOR requires negative sample counts"
        },
        {
          "label": "D",
          "text": "Because bias terms automatically turn zero"
        }
      ],
      "correct": "A",
      "explanation": "Compositions of affine transformations W_k(W_{k-1}x + b_{k-1}) + b_k remain strictly affine regardless of depth."
    },
    {
      "id": "ac0_q2",
      "scenario": "Which layer in a continuous housing-price regression network should usually NOT apply Sigmoid or ReLU at the very end?",
      "options": [
        {
          "label": "A",
          "text": "The first hidden layer"
        },
        {
          "label": "B",
          "text": "The middle convolutional layers"
        },
        {
          "label": "C",
          "text": "The final scalar output node predicting arbitrary unbounded real values (-inf, +inf)"
        },
        {
          "label": "D",
          "text": "All hidden layers equally"
        }
      ],
      "correct": "C",
      "explanation": "Regression output heads typically stay Linear/Identity so predictions are never squashed into (0, 1) or clipped >= 0."
    }
  ],
  "teacherNote": "Demonstrate **Linear Collapse visually and numerically** right away! In `Topic 0 Lab`, verify a **3-Layer Pure Linear Stack collapses mathematically to exact 1-layer OLS weights (`max diff < 1e-12`) and stalls at ~50% on XOR**, whereas inserting **ReLU leaps straight to `100.0%`**!"
};

export default function Topic0() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="need_for_activation_collapse_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
