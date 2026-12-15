import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic6_files/architecture_param_count_and_resnet_skip_lab.py?raw";
import noteText from "./topic6_files/topic6_notes.txt?raw";
import questions from "./topic6_files/topic6_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Neural network architecture",
  "badgeCategory": "System Topology • Depth, Width, Parameter Counting, Feedforward DAGs & Skip Connections",
  "heroSummary": "**Neural Network Architecture** defines the exact **structural blueprint (`Graph Topology`)** connecting layers—specifying **Depth (`number of parameterized weight layers`)**, **Width (`neurons per layer`)**, **Dense Feedforward vs. Skip-Connected DAGs (`ResNets`)**, and exact **Parameter & FLOP Budgets (`sum (n_{l-1} * n_l + n_l)`)**!",
  "kpis": [
    {
      "label": "Depth Definition",
      "value": "Hidden + Output Only",
      "sub": "Excludes 0-weight Input port cleanly!"
    },
    {
      "label": "Total Params Formula",
      "value": "sum (n_in*n_out + n_out)",
      "sub": "Exact memory footprint across L layers"
    },
    {
      "label": "Deep Gradient Fix",
      "value": "Skip Links (x + F(x))",
      "sub": "Prevents signal collapse past >10 layers!"
    },
    {
      "label": "Design Heuristic",
      "value": "Simple -> Tune -> Scale",
      "sub": "Start lean; add capacity strictly if underfitting"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Blueprinting Topology: Layer Counts, Dense Links, Cycles & Parameter Tally",
      "body": "An architecture specifies **how neurons wire together**: in a **Feedforward Architecture (`Directed Acyclic Graph, DAG`)**, information flows strictly forward Input -> Hidden 1 -> ... -> Output with **ZERO backward loops (`unlike RNNs`)**. We measure architecture scale cleanly by **Depth (`L = Hidden + Output`)**, **Widths `[n_0, n_1, ..., n_L]`**, and exact **Parameter Count `sum_{l=1}^L (n_{l-1} * n_l + n_l)`** (`determining VRAM memory & overfitting risk!`).",
      "bulletPoints": [
        "Example Architecture **`784 - 256 - 128 - 10`**: Depth **`L = 3` (`2` hidden + `1` output)**; Total Parameters = `(784*256+256) + (256*128+128) + (128*10+10) = 200,960 + 32,896 + 1,290 = 235,146`!",
        "Feedforward DAGs parallelize smoothly across all time/batch tokens compared to sequential RNN feedback loops."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Domain Structure Shapes Architecture Choice (`MLP vs. CNN vs. ResNet vs. Transformer`)",
      "body": "Why don't we use gigantic Dense MLPs everywhere on 4K photos or DNA? Because **Dense Layer parameter scaling explodes linearly with `H * W`** (`a 1000x1000 image -> 1000 hidden units requires 3 BILLION weights just in Layer 1!!`) and ignores spatial neighbor translation! Matching architecture inductive bias (**CNNs** for local pixel grids, **Transformers** for variable-length attention tokens, **ResNet skips** for ultra-deep gradients, **MLPs** for tabular vectors) cuts parameters **1,000x**!",
      "bulletPoints": [
        "**Plain Deep MLP (`>10` layers without skips)**: suffers vanishing gradients across sequential matrix multiplies.",
        "**Residual Architecture (`y = x + F(x)`)**: provides an unobstructed highway letting 100+ layers train cleanly!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Iterative Architecture Sizing Checklist (`Baseline -> Underfit/Overfit Diagnostics`)",
      "body": "Follow **Andrew Ng's Disciplined Architecture Loop**: **(1)** Implement smallest clean baseline (`e.g. [D, 32, K]` or linear `0`-hidden!) -> **(2) High Training Error (`Underfit`)?** Increase hidden width/depth, check feature scaling/LR, remove excessive regularization -> **(3) Low Train Error YET High Val Error (`Overfit`)?** Gather data, add **Dropout (`0.2–0.5`), Weight Decay (`L2`), Early Stopping**, or shrink excess hidden parameters!",
      "bulletPoints": [
        "**Rule of Thumb Capacity**: avoid deploying models holding **`100x` more trainable weights than training samples (`P >> N`)** unless heavily regularized / pretrained.",
        "Inspect per-layer tensor dimensions explicitly `(B, n_{l-1}) @ (n_{l-1}, n_l) + (n_l,)` when wiring architectures."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Simple Compact MLPs vs. Residual Skip Blocks vs. Specialized Backbones",
      "body": "Deploy **1–3 Layer Dense Feedforward MLPs** cleanly on vector features (`<= 100` tabular inputs, engineered features, classifier heads inside CNNs/LLMs). Upgrade immediately to **Skip Connections (`x + F(x)`) + LayerNorm/BatchNorm** whenever depth exceeds `4–5` dense layers, **CNNs** on 2D pixels, and **Transformers** on variable-length sequences!",
      "bulletPoints": [
        "Never start Day 1 with a blind 12-layer monster MLP—validate simple clean 1-hidden and 2-hidden architectures first.",
        "Audit exact parameter count (`model.count_params()`) BEFORE hitting Train!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Architect's Blueprint Balancing Room Count (`Depth`) vs. Room Size (`Width`) + Staircases (`Skips`)",
      "text": "A giant 1-story warehouse (`wide shallow net`) wastes floor space; a narrow 50-story skyscraper without express elevators (`plain deep net`) loses people climbing stairs (`vanishing gradients`)—**Residual Skip Elevators** keep 100 stories connected instantly!"
    }
  ],
  "comparisonTable": {
    "title": "Architectural Inductive Biases & Parameter Scaling Comparison",
    "headers": [
      "Architecture Family",
      "Data Structure Fit",
      "Connectivity Pattern",
      "Depth / Inductive Advantage"
    ],
    "rows": [
      [
        "**Feedforward Dense (`MLP`)**",
        "Fixed Tabular Vectors `(B, D)`",
        "All-to-all weighted matrix (`DAG`)",
        "General non-linear tabular approximator"
      ],
      [
        "**Residual Network (`ResNet Block`)**",
        "Very Deep Stacks (`10–150+` Layers)",
        "Layer transform + identity skip `x + F(x)`",
        "Zero vanishing gradient collapse at extreme depth"
      ],
      [
        "**Convolutional (`CNN`)**",
        "Images / Audio Grids `(C, H, W)`",
        "Shared local `3x3` sliding kernels",
        "Translation equivariance + tiny weight count"
      ],
      [
        "**Transformer (`Self-Attention + MLP`)**",
        "Text, Multimodal Sequences",
        "All-token dynamic attention + FFN blocks",
        "Global context modeling + massive parallel GPU speed"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Feedforward Architecture (DAG)",
      "definition": "Directed acyclic neural network graph flowing strictly forward Input -> Hidden -> Output without feedback loops.",
      "relevance": "Foundation of MLPs, CNNs, and modern feedforward Transformer sub-blocks."
    },
    {
      "term": "Network Depth (L)",
      "definition": "Exact count of parameterized weight transformations (Hidden Layers + Output Layer), excluding Input layer.",
      "relevance": "Standard convention distinguishing 2-layer vs 3-layer vs deep topologies."
    },
    {
      "term": "Inductive Bias",
      "definition": "Built-in architectural assumptions (e.g. CNN locality, RNN sequence) biasing learning toward domain structure.",
      "relevance": "Dramatically slashes required training data compared to unstructured dense MLPs."
    },
    {
      "term": "Residual Skip Connection",
      "definition": "Adding layer input x directly to nonlinear transformation F(x) producing y = x + F(x).",
      "relevance": "Creates direct gradient highways enabling ultra-deep architectures to train cleanly."
    }
  ],
  "studioMode": "layers",
  "formulas": [
    {
      "name": "Exact Parameter & Dense FLOP Accounting Across L-Layer Architecture `[n_0, n_1, ..., n_L]`",
      "equation": "Total Params = sum_{l=1}^L ( n_{l-1} * n_l  +  n_l )     |     Residual Block:  h^(l+1) = h^(l) + F(h^(l))",
      "note": "Always verify BOTH **Weight matrix products (`n_{l-1} * n_l`)** AND **Bias vectors (`n_l`)**—forgetting biases is the `#1` param-counting quiz error!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Architectural Audit (`784 - 256 - 128 - 10`) & Skip-Connection Highway Verification",
      "title": "Verifying Exact `235,146` Param Count & Comparing Plain 14-Layer vs Residual Gradient Flow!",
      "detail": "Checking `[784, 256, 128, 10]` confirms exact layer totals `200,960 + 32,896 + 1,290 = 235,146` (`with 99.83% inside W matrices and 0.17% inside biases!`). Then on a deep 14-layer stack (`tanh` saturated), **Plain gradient at Layer 1 collapses by `1000x+` (`~1e-5`)**, while adding **Residual Identity Skips (`x + 0.1*F(x)`) keeps Layer 1 gradient cleanly alive near `~0.1–1.0`!**",
      "outcome": "Links architectural parameter accounting directly to real gradient propagation dynamics."
    }
  ],
  "pitfalls": [
    "Forgetting to include **layer biases (`+ n_l`)** inside manual parameter-counting exercises.",
    "Counting Input layer inside network depth (`784 -> 128 -> 10` is **2 layers**, NOT 3!).",
    "Feeding **high-resolution raw images directly into gigantic flat Dense MLPs** (`multi-billion parameter bloat and poor spatial generalization!` )."
  ],
  "bestPractices": [
    "Verify architectural widths cleanly layer-by-layer (`assert n_out_prev == n_in_next`) BEFORE allocating parameters.",
    "Track **Parameters vs Sample Size (`P` vs `N`)** and apply Dropout/L2 when `P >> N`.",
    "Add Residual Skip Connections + LayerNorm whenever depth grows beyond `4–6` dense layers."
  ],
  "hintPrompt": "Calculate by hand the **EXACT total trainable parameter count (weights + biases)** AND **Network Depth** for architecture **`[20 -> 64 -> 32 -> 4]`**! (`Check: what fraction sits inside Layer 1 vs Layer 3?`)",
  "diagnosticQuestions": [
    {
      "id": "nn6_q1",
      "scenario": "How many parameterized layers (Depth) AND total weights + biases exist inside architecture 10 -> 20 -> 10 -> 2?",
      "options": [
        {
          "label": "A",
          "text": "4 layers, 420 parameters"
        },
        {
          "label": "B",
          "text": "3 layers, 452 parameters ((10*20+20) + (20*10+10) + (10*2+2) = 220 + 210 + 22!)"
        },
        {
          "label": "C",
          "text": "3 layers, 420 parameters"
        },
        {
          "label": "D",
          "text": "2 layers, 452 parameters"
        }
      ],
      "correct": "B",
      "explanation": "Input(10) is unparameterized -> Depth = 3 compute layers. Sum of weights+biases = 220 + 210 + 22 = 452!"
    },
    {
      "id": "nn6_q2",
      "scenario": "Why do Residual Skip Connections (`h + F(h)`) rescue ultra-deep (>10 layer) neural architectures during training?",
      "options": [
        {
          "label": "A",
          "text": "They remove all weights from hidden layers"
        },
        {
          "label": "B",
          "text": "They establish an identity gradient bypass highway so upstream errors reach early layers directly without exponential decay!"
        },
        {
          "label": "C",
          "text": "They turn non-convex problems strictly quadratic"
        },
        {
          "label": "D",
          "text": "They replace Softmax with ReLU"
        }
      ],
      "correct": "B",
      "explanation": "Derivative d(x + F(x))/dx = I + dF/dx guarantees an unobstructed +1 additive identity path across depth."
    }
  ],
  "teacherNote": "Verify BOTH architecture engineering proofs in `Topic 6 Lab`: **(1) Exact Parameter Counters on `784-256-128-10` (`235,146`) & `10-20-10-2` (`452`)**, AND **(2) Plain 14-Layer Gradient Decay vs Residual Skip Highway Preservation (`>100x` stronger Layer-1 signal!)**!"
};

export default function Topic6() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="architecture_param_count_and_resnet_skip_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
