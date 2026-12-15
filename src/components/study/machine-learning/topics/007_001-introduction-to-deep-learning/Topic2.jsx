import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic2_files/neural_network_backprop_gradcheck_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Neural networks",
  "badgeCategory": "Architecture • Perceptrons, Hidden Layers, Activations & Backprop",
  "heroSummary": "An **Artificial Neural Network (`MLP / Feedforward Network`)** connects computational neurons (`z = w^T x + b`, `a = phi(z)`) across **Input, Hidden, and Output layers**—passing activations forward to predict and propagating errors backward via **Backpropagation** (`Chain Rule`) to refine millions of weights!",
  "kpis": [
    {
      "label": "Artificial Neuron",
      "value": "a = phi(w^T x + b)",
      "sub": "Affine sum + Non-linear gate"
    },
    {
      "label": "Feedforward Layer",
      "value": "A = phi(X W + b)",
      "sub": "Parallel matrix GEMM across batch"
    },
    {
      "label": "Training Rule",
      "value": "Backpropagation",
      "sub": "Reverse-mode exact chain rule"
    },
    {
      "label": "Capacity Law",
      "value": "Universal Approx",
      "sub": "Hidden non-linearities fit any curve"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Anatomy of a Multi-Layer Perceptron (`Input -> Hidden -> Output`)",
      "body": "Take our single **Perceptron (`Module 006_004`)**, swap its non-differentiable step function for smooth **`ReLU(z) = max(0, z)`**, and link dozens or thousands of them into organized columns (**Layers**)! **Input layer** passes raw features (`zero weights`), **Hidden layers** compute intermediate concepts, and **Output layer** produces final predictions (`Softmax` probabilities, `Sigmoid`, or linear regression scalar)!",
      "bulletPoints": [
        "**Dense / Fully Connected (`Linear`) Layer**: connects every neuron `i` in layer `l-1` to every neuron `j` in layer `l` via weight `W_{ij}`.",
        "**Parameter Count Formula (`prev * next + next bias`)**: e.g., `784 -> 128` holds `784 * 128 + 128 = 100,480` weights!",
        "**Output Head**: Linear (`Regression`), Sigmoid (`Binary {0,1}`), Softmax (`K-class mutually exclusive probs`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Hidden Layers Break Minsky's Single-Layer Barrier Permanently",
      "body": "Recall single-layer Perceptrons compute strictly ONE flat plane `w^T x + b = 0` (`stuck forever on XOR`!). By adding **hidden non-linear neurons**, each hidden unit carves a separate half-space boundary (`line 1, line 2, ...`), and the output neuron combines those regions logically (`AND / OR` of half-planes!)—carving triangles, circles, moons, and arbitrary manifolds cleanly!",
      "bulletPoints": [
        "Hornik & Cybenko's **Universal Approximation Theorem**: a single hidden layer (`sufficiently wide + non-linear`) approximates ANY continuous function on bounded sets!",
        "In practice, stacking **deeper narrow hidden layers** works vastly better and trains cleaner than one monstrously wide single layer.",
        "Smooth differentiable `ReLU / GELU / Sigmoid` unlocks **Gradient Descent** across all hidden weights simultaneously!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Forward Pass & Backpropagation Through Vectorized Batch Matrices",
      "body": "Instead of looping 1 sample at a time (`slow!`), feed an entire **Mini-Batch `X` (`shape B x D_in`)** concurrently: `Z^(1) = X @ W^(1) + b^(1)` -> `A^(1) = ReLU(Z^(1))` -> ... -> `Loss`. Backpropagation reuses saved activations `A^(l)` running backward (`dW^(l) = A^(l-1)^T @ dZ^(l)`), accumulating clean gradients in `O(Edges)` time!",
      "bulletPoints": [
        "**Forward caching**: every layer remembers intermediate `Z^(l), A^(l)` cleanly (`needed for gradient multiplication back!`).",
        "**Chain rule step**: **`dZ^(l) = (dZ^(l+1) @ W^(l+1)^T) * phi'(Z^(l))`** (`exact matrix transpose symmetry!`).",
        "**Gradient Check (`Finite Differences`)**: verify custom backprop analytically against `(L(w + eps) - L(w - eps)) / (2*eps)` cleanly (`error < 1e-6`)!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Specialized Neural Variants Beyond Plain MLPs",
      "body": "Plain **Dense MLPs** model moderate vector tables cleanly yet waste millions of weights ignoring spatial/sequence structure on high-res images or long documents (`an unrolled 1080p RGB image -> 1000 hidden units costs 6 BILLION parameters in layer 1 alone!`). Use specialized weights **sharing symmetry (`CNNs` for images, `Transformers` for sequences, `GNNs` for graphs)**!",
      "bulletPoints": [
        "Flat vectors / small control states (`dim < 500`): **MLP (`Residual MLP`)**.",
        "2D/3D spatial grids (`images, audio spectrograms`): **Convolutional Neural Net (`CNN`)**.",
        "Ordered variable sequences (`text, time series`): **Transformer / RNN (`LSTM/GRU`)**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Chaining Multiple Flashlight Beams to Carve Custom Shapes (`Hidden Neurons`)",
      "text": "One neuron paints strictly ONE straight shadow wall. Place **4 hidden neurons** painting 4 slanted fence cuts around a circle—the output neuron takes their `AND` intersection, effortlessly carving out a closed polygon (`zero kernels needed!`)."
    },
    {
      "title": "Blame Assignment Relay Back Through a Team (`Backpropagation`)",
      "text": "When a soccer shot misses left (`Loss error`), the striker passes proportional blame (`∂Loss/∂A`) cleanly back to the midfielders (`Layer 2`), who pass scaled blame back to defenders (`Layer 1`) — every player learns strictly how their pass shifted the final shot!"
    }
  ],
  "comparisonTable": {
    "title": "Core Neural Network Layer Types & Specializations",
    "headers": [
      "Layer / Architecture",
      "Input Structure",
      "Weight-Sharing Pattern",
      "Primary Strength"
    ],
    "rows": [
      [
        "**Dense / MLP (`Linear`)**",
        "Fixed `1D` vector `(B, D)`",
        "None (`every input touches every neuron`)",
        "General vector mixing & classification heads"
      ],
      [
        "**Convolutional (`CNN`)**",
        "`2D/3D` Pixel Grids `(B, C, H, W)`",
        "**Small sliding filter shared across whole image**",
        "Translation equivariance, tiny parameter count"
      ],
      [
        "**Recurrent (`LSTM / GRU`)**",
        "Short ordered sequences `(B, T, D)`",
        "Shared step cell across time `t`",
        "Sequential streaming state (`superseded by Transformers at scale`)"
      ],
      [
        "**Self-Attention (`Transformer`)**",
        "Token sets/sequences `(B, T, D)`",
        "Pairwise `Q @ K^T` dynamic routing across all tokens",
        "Parallel long-range global context & LLM scaling"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Artificial Neuron (Node)",
      "definition": "Basic unit computing weighted dot sum `w^T x + b` followed by scalar activation `phi(z)`.",
      "relevance": "Atom of every neural network."
    },
    {
      "term": "Multi-Layer Perceptron (MLP)",
      "definition": "Classic feedforward stack of dense `Linear -> Activation` layers cleanly mapping `R^D_in -> R^D_out`.",
      "relevance": "Foundational deep network architecture."
    },
    {
      "term": "Hidden Layer",
      "definition": "Internal layer sandwiched between inputs and outputs learning intermediate abstract features.",
      "relevance": "Unlocks non-linear compositional modeling."
    },
    {
      "term": "Backpropagation",
      "definition": "Reverse-mode automatic differentiation propagating loss derivatives backward layer-by-layer cleanly via chain rule.",
      "relevance": "Makes training millions of parameters computationally O(1) pass!"
    },
    {
      "term": "Universal Approximation Theorem",
      "definition": "Guarantees a neural network with non-linear activation approximates any smooth continuous function arbitrarily closely.",
      "relevance": "Expressivity proof of neural nets."
    },
    {
      "term": "Finite-Difference Gradient Check",
      "definition": "Comparing analytical backprop `dW` against numerical `(L(W+eps)-L(W-eps))/(2*eps)` perturbation.",
      "relevance": "Gold-standard verification for custom nets."
    }
  ],
  "studioMode": "hierarchy",
  "formulas": [
    {
      "name": "Vectorized Layer Forward & Backprop Chain Equations",
      "equation": "Forward: Z = X W + b,  A = phi(Z)     |     Backward: dZ_l = (dZ_{l+1} W_{l+1}^T) * phi'(Z_l),   dW_l = A_{l-1}^T dZ_l",
      "note": "Notice `(dZ_{l+1} W_{l+1}^T)` simply transposes the exact forward matrix `W_{l+1}` backward!"
    },
    {
      "name": "Dense Layer Trainable Parameter Count Formula",
      "equation": "Params(Layer_l) = (D_in * D_out) + D_out   (weights + biases)     |     Total = sum_{l=1..L+1} Params(Layer_l)",
      "note": "Example `Input=100 -> Hidden=64 -> Output=10`: `(100*64 + 64) + (64*10 + 10) = 6,464 + 650 = 7,114` trainable floats."
    }
  ],
  "caseStudies": [
    {
      "domain": "Numerical Verification via Finite-Difference Gradient Check (`Bug Catcher`)",
      "title": "Catching a Missing Transpose or ReLU Mask Derivative in Seconds",
      "detail": "Even veteran DL engineers occasionally drop a `*(z > 0)` factor or mistype `db` axis sums inside manual NumPy layers. Running `check_gradients()` over 5 random scalar weights compares `analytical_dW` directly against numerical central slope `(f(w+1e-5) - f(w-1e-5)) / 2e-5`!",
      "outcome": "Relative error `< 1e-7` proves 100% mathematically bug-free Backpropagation."
    },
    {
      "domain": "Solving Non-Convex Spiral / Circle Classification With `32`-Neuron MLP",
      "title": "Comparing Parameter Efficiency: Dense MLP vs. Naive SVM Grid",
      "detail": "On concentric twin spirals (`highly twisted 2D boundaries`), a compact `2 -> 32 -> 32 -> 1` ReLU MLP (`~1,200` params total!) folds the space seamlessly around spiral arms using `O(1200)` forward ops cleanly regardless of training `N = 100k` rows!",
      "outcome": "Zero quadratic Gram memory scaling while learning intricate geometric turns."
    }
  ],
  "pitfalls": [
    "Initializing all network weights to exact **`0.0`** (`symmetry trap` -> all neurons stay identical forever!).",
    "Adding raw **`BatchNorm` or huge initial variance** carelessly onto tiny layers causing early saturated `Sigmoid` dead gradients (`prefer ReLU + He/Xavier scaling`!).",
    "Forgetting **`*(Z > 0)`** (`or activation derivative phi'(Z)`) inside manual Backprop chain steps (`silently breaks optimization!` )."
  ],
  "bestPractices": [
    "Initialize ReLU weights via **He Initialization (`std = sqrt(2 / D_in)`)** and Sigmoid/Tanh via **Xavier/Glorot (`std = sqrt(1 / D_in)`)** cleanly!",
    "Run **Finite-Difference Numerical Gradient Checks (`rel_err < 1e-6`)** whenever coding custom layers or loss equations.",
    "Always inspect **parameter counts per layer** (`D_in * D_out + D_out`) to spot exploding memory layers early."
  ],
  "hintPrompt": "Compute the exact total trainable parameter count of a 3-layer MLP with architecture **`Input(20) -> Hidden1(64) -> Hidden2(32) -> Output(4)`** (with biases on all dense layers). Why must weights `W` NOT start at `0.0`?",
  "diagnosticQuestions": [
    {
      "id": "dl2_q1",
      "scenario": "Calculate total trainable weights + biases for dense network `Input(10) -> Hidden(20) -> Output(3)`.",
      "options": [
        {
          "label": "A",
          "text": "260 parameters"
        },
        {
          "label": "B",
          "text": "(10*20 + 20) + (20*3 + 3) = 220 + 63 = 283 parameters"
        },
        {
          "label": "C",
          "text": "10 * 20 * 3 = 600 parameters"
        },
        {
          "label": "D",
          "text": "33 parameters"
        }
      ],
      "correct": "B",
      "explanation": "Each layer holds (D_in * D_out) weights plus D_out bias terms: (200+20) + (60+3) = 283."
    },
    {
      "id": "dl2_q2",
      "scenario": "What fails immediately if you initialize EVERY weight matrix W^(l) identically to 0.0 inside a multi-neuron hidden layer?",
      "options": [
        {
          "label": "A",
          "text": "All weights stay strictly negative forever"
        },
        {
          "label": "B",
          "text": "Symmetry Trap: every neuron inside the layer computes identical outputs & receives identical updates forever (behaving like 1 single neuron!)"
        },
        {
          "label": "C",
          "text": "Forward pass throws ZeroDivisionError"
        },
        {
          "label": "D",
          "text": "Biases vanish to -infinity"
        }
      ],
      "correct": "B",
      "explanation": "Random small weight initialization is strictly required to break symmetry across hidden units."
    }
  ],
  "labFileName": "neural_network_backprop_gradcheck_lab.py",
  "teacherNote": "Have every student derive **`dZ_1 = (dZ_2 W_2^T) * ReLU'(Z_1)`** AND verify exact **central finite differences** in **`Topic 2 Lab`**! Passing `< 1e-7` relative gradient check turns Backpropagation from 'mysterious magic' into concrete verified matrix calculus."
};

export default function Topic2() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
