import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic1_files/weights_symmetry_and_he_init_lab.py?raw";
import noteText from "./topic1_files/topic1_notes.txt?raw";
import questions from "./topic1_files/topic1_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Weights",
  "badgeCategory": "Synaptic Multipliers • Feature Importance, Matrix Shapes (H x D) & Symmetry Breaking",
  "heroSummary": "**Weights (`w`, `W`)** are the **adaptable numerical memory of a neural network**—multiplying every incoming connection to amplify predictive signals (`+w`), suppress conflicting signals (`-w`), ignore noise (`w ~ 0`), scale layer dimensions via **weight matrices `W in R^(N_out x N_in)`**, and require **Xavier / He random initialization** so neurons don't collapse identically or explode!",
  "kpis": [
    {
      "label": "Geometric Role",
      "value": "Normal Vector w",
      "sub": "Dictates orientation & steepness of hyperplane"
    },
    {
      "label": "Layer Matrix Shape",
      "value": "(N_out x N_in)",
      "sub": "Dense bridge connecting N_in inputs -> N_out units"
    },
    {
      "label": "Total Weights Formula",
      "value": "N_in * N_out",
      "sub": "Plus N_out biases; weights dominate 99% RAM!"
    },
    {
      "label": "Init Rule (Never 0!)",
      "value": "Xavier / He Scale",
      "sub": "Breaks symmetry & prevents signal explosion"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "From Scalar Connection Multipliers to Layer Weight Matrices `W^(l)`",
      "body": "Between a single input feature `x_j` and neuron `i`, weight `w_{ij}` scales exact signal transfer (`y_contribution = w_{ij} * x_j`). Across a full dense layer transforming `N_in` inputs into `N_out` neurons simultaneously, every connection stacks cleanly into one rectangular **Weight Matrix `W`** (`shape (N_out, N_in)` when column vectors `W @ x`, or `(N_in, N_out)` when row-batch `X @ W`!).",
      "bulletPoints": [
        "**Positive `w > 0`**: raises neuron activation when feature `x` rises.",
        "**Negative `w < 0`**: acts inversely, suppressing neuron activation when `x` appears.",
        "**Near-Zero `w ~ 0`**: disconnects noisy/irrelevant input pathways automatically during training!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Initializing Deep Network Weights to Zero Breaks Symmetry Permanently",
      "body": "Unlike linear/logistic regression (`1` neuron where `w = 0` works cleanly!), initializing **hidden weight matrices `W^(1), W^(2)` to `0.0`** destroys multi-neuron networks! If every neuron `1..H` starts with identical zeros, ALL `H` hidden neurons emit identical values, receive identical gradients `dL/dW`, and move **in exact lockstep forever**—turning a 1,000-neuron layer cleanly into **1 crippled single unit (`Zero Symmetry Collapse!`)**!",
      "bulletPoints": [
        "**Exploding Variance Init**: initializing random weights too huge (`W ~ N(0, 5.0)`) causes activations `z` to blow into saturated Sigmoid flat zones or Inf!",
        "**He (`sqrt(2 / n_in)`) & Xavier (`sqrt(1 / n_in)`)** calibrate random variance so forward signal energy stays stable (~`1.0`) across dozens of layers!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Reading Weight Magnitudes Safely: Feature Importance vs. Input Scale Trap",
      "body": "Engineers love inspecting learned weights `w` to explain model decisions—with ONE crucial warning: **raw weight magnitude `|w_j|` compares feature importance ONLY IF all input features were standardized first (`mean 0, std 1`)!** If `Salary` runs `[20,000..200,000]` and `Years_Exp` runs `[1..20]`, `Years_Exp` carries a `10,000x` larger weight purely to adjust measurement units!",
      "bulletPoints": [
        "Weight decay (`L2`) shrinks excessive redundant weights smoothly, preventing extreme memorization sensitivity (`||w||` large -> brittle test spikes).",
        "Inspect **Weight Histograms** during training: sudden spikes toward +/-100 indicate unstable learning rates."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Practical Rules for Sizing, Initializing & Sharing Weight Matrices",
      "body": "Match initialization cleanly to activation (**Xavier/Glorot** for Tanh/Sigmoid; **He/Kaiming** for ReLU!), watch total weight memory (`4 bytes * sum N_in * N_out` in FP32), and consider **Parameter Sharing (`CNN 3x3 filters` or `Weight Tying`)** whenever spatial/sequence translational structure makes dense `N_in * N_out` overkill!",
      "bulletPoints": [
        "Remember biases carry negligible parameter count (`0.1%`), whereas dense `W` matrices account for **`99%+` of memory & FLOPs**.",
        "Never trust raw weight sizes across unstandardized inputs."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Audio Mixing Console Sliders Controlling Signal Gain (`Weights`)",
      "text": "Think of each input `x_j` as a microphone channel. Sliding fader `w_j` UP amplifies important channels, turning fader to `0` mutes background static, and inverting polarity (`-w_j`) cancels opposing signals!"
    },
    {
      "title": "Identical Clones Copying Every Footstep (`Zero Symmetry Trap`)",
      "text": "If 100 explorers start on exact same spot wearing identical zero boots (`W = 0`), they receive identical slopes and walk together cleanly as 1 clone forever—random initial offsets (`He / Xavier`) spread them down distinct ridges!"
    }
  ],
  "comparisonTable": {
    "title": "Weight Initialization Schemes Across Depth & Activations",
    "headers": [
      "Initializer",
      "Variance Formula",
      "Target Activation",
      "Failure Mode It Prevents"
    ],
    "rows": [
      [
        "**All Zeros (`Broken!`)**",
        "`Var = 0.0`",
        "NEVER for hidden weights!",
        "Permanent Hidden-Neuron Symmetry Collapse (`1 unit!`)"
      ],
      [
        "**Naive Big Normal (`N(0, 1)`)**",
        "`Var = 1.0` fixed",
        "Avoid on wide deep nets (`n_in = 512`)",
        "Sum variance scales `512x` -> Sigmoid saturation / Inf!"
      ],
      [
        "**Xavier / Glorot**",
        "`1 / n_in` (or `2 / (n_in + n_out)`)",
        "**Sigmoid, Tanh, Linear**",
        "Preserves equal signal variance forward & backward"
      ],
      [
        "**He / Kaiming**",
        "`2 / n_in` (`doubles var!`)**",
        "**ReLU / LeakyReLU**",
        "Compensates cleanly for ReLU zeroing 50% negative half!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Weight Matrix (W)",
      "definition": "2D learned parameter tensor of shape (N_out, N_in) or (N_in, N_out) scaling signals between adjacent layers.",
      "relevance": "Holds 99%+ of a neural network's memory capacity and compute."
    },
    {
      "term": "Symmetry Breaking",
      "definition": "Using small random distinct initial values so hidden neurons compute diverse features rather than identical clones.",
      "relevance": "Mandatory whenever hidden layer width >= 2."
    },
    {
      "term": "He Initialization",
      "definition": "Drawing random Gaussian weights with variance 2 / n_in specifically calibrated for ReLU networks.",
      "relevance": "Prevents exponential signal shrinkage in deep ReLU stacks."
    },
    {
      "term": "Parameter Sharing",
      "definition": "Reusing the same weight tensor across spatial locations (CNNs) or sequence positions (RNNs/Transformers).",
      "relevance": "Slashes parameter count by 1000x+ compared to dense layers."
    }
  ],
  "studioMode": "neuron",
  "formulas": [
    {
      "name": "Dense Layer Weight Parameter Count & Variance Scaling",
      "equation": "Weights(l) = N_in * N_out     |     He Var(W) = 2 / N_in  =>  std = sqrt(2 / N_in)",
      "note": "Notice **total layer parameters = `N_in * N_out + N_out`** (`biases` add only `N_out`). With `N_in = 1000, N_out = 1000`, `W` alone holds **`1,000,000` weights!**"
    }
  ],
  "caseStudies": [
    {
      "domain": "10-Layer Signal Propagation Audit (`Naive N(0,1) vs He sqrt(2/n_in)` Across 128-Wide ReLU Stack)",
      "title": "Watching Naive `N(0, 1)` Explode Hidden Norms `> 10^8` While He Init Stays Cleanly `~1.0`!",
      "detail": "Propagating unit-norm `x` through **10 wide (`128`-unit) ReLU layers**: naive `W ~ N(0, 1)` compounds variance `(128 / 2)^10 = 64^10` -> immediate float explosion! Scaling weights cleanly by **He `sqrt(2 / 128)`** holds hidden activation std-dev rock-steady near **`~0.9–1.1`** cleanly at Layer 10!",
      "outcome": "Quantifies why variance-scaled random initialization makes deep architectures trainable."
    }
  ],
  "pitfalls": [
    "Initializing all **hidden layer weights to 0.0 (`breaking XOR / hidden diversity permanently!`)**.",
    "Assuming **larger `|w_j|` always identifies top input feature importance on UNSTANDARDIZED tables** (`unit scaling artifact!` ).",
    "Forgetting **`2` factor inside He ReLU scaling** (`using Xavier variance causes deep 20-layer ReLU signals to shrink by (1/2)^10 -> vanish!` )."
  ],
  "bestPractices": [
    "Standardize inputs (`Z-score`) BEFORE comparing learned weight magnitudes cleanly across features.",
    "Pair **ReLU/GELU** cleanly with **He (`sqrt(2 / n_in)`)**, and **Tanh/Sigmoid** with **Xavier (`sqrt(1 / n_in)`)**.",
    "Verify forward variance across initial random pass (`layer activations std ~ 0.5..1.5`) before starting training."
  ],
  "hintPrompt": "Suppose Layer 1 bridges **`784` MNIST pixels** straight into **`256` hidden ReLU neurons**. Compute: **(1) Exact weight count + bias count**, and **(2) Optimal He initialization Gaussian standard deviation `sqrt(2 / 784)`**!",
  "diagnosticQuestions": [
    {
      "id": "nn1_q1",
      "scenario": "If every weight in a 10-neuron hidden ReLU layer starts identically at W = 0.0, what happens during Gradient Descent training?",
      "options": [
        {
          "label": "A",
          "text": "Each neuron discovers a unique feature fastest"
        },
        {
          "label": "B",
          "text": "Symmetry collapses: every neuron emits identical output and receives identical gradients, forever learning identically as 1 single unit!"
        },
        {
          "label": "C",
          "text": "Biases break weight symmetry automatically"
        },
        {
          "label": "D",
          "text": "Loss drops to 0.0 instantly"
        }
      ],
      "correct": "B",
      "explanation": "Bias doesn't break symmetry if all biases also start identical (typically 0); random weight initialization is mandatory!"
    },
    {
      "id": "nn1_q2",
      "scenario": "How many weights ONLY (excluding biases) connect a layer of 100 input units to 50 output units?",
      "options": [
        {
          "label": "A",
          "text": "150 weights"
        },
        {
          "label": "B",
          "text": "5,000 weights (100 * 50)"
        },
        {
          "label": "C",
          "text": "5,050 weights"
        },
        {
          "label": "D",
          "text": "50 weights"
        }
      ],
      "correct": "B",
      "explanation": "Every one of the 100 inputs connects to every one of the 50 outputs -> 100 x 50 = 5,000 weights (+ 50 biases = 5,050 total params)."
    }
  ],
  "teacherNote": "Prove BOTH foundational weight theorems inside `Topic 1 Lab`: **(1) Zero-Weight Hidden Symmetry Collapse (`identical row gradients across H units!`)** AND **(2) 10-Layer Forward Signal Stability (`Naive N(0,1)` explodes `> 10^7` vs He `sqrt(2/n_in)` steady near `~1.0`!)**!"
};

export default function Topic1() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="weights_symmetry_and_he_init_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
