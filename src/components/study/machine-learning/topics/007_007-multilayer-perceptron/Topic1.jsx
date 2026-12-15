import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic1_files/mlp_architecture_param_bottleneck_lab.py?raw";
import noteText from "./topic1_files/topic1_notes.txt?raw";
import questions from "./topic1_files/topic1_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "MLP architecture",
  "badgeCategory": "Structural Blueprint • Depth-Width Tradeoffs, Parameter Tensors & Residual Scaling",
  "heroSummary": "**MLP Architecture** specifies the exact **shape skeleton `[n_0, n_1, ..., n_L]`** connecting dense layers—governing **Depth vs Width tradeoffs (`exponential piecewise complexity 2^L` vs parallel width)**, exact **matrix parameter scaling**, **Bottleneck hazards**, and **Normalization + Residual Skips (`ResMLP / Pre-Norm FFN`)** enabling ultra-deep dense blocks!",
  "kpis": [
    {
      "label": "Notation Vector",
      "value": "[n_0, n_1, ..., n_L]",
      "sub": "n_0 = Input D; Depth L = number of transitions"
    },
    {
      "label": "Total Parameters",
      "value": "sum (n_{l-1}*n_l + n_l)",
      "sub": "Dense weights + biases cleanly across L layers"
    },
    {
      "label": "Width vs Depth",
      "value": "Parallel vs Exponential",
      "sub": "Depth folds space cleanly; >5 needs Skips!"
    },
    {
      "label": "Modern Block",
      "value": "Pre-LN + Skip + FFN",
      "sub": "Powers ResNets, MLP-Mixers & Transformers!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Blueprinting Layer Width Progression (`Uniform vs. Funnel Pyramid vs. Expansion`)",
      "body": "How should consecutive MLP hidden widths `[n_1, n_2, ..., n_{L-1}]` scale? Four classic architectural patterns dominate practice: **(1) Funnel / Pyramid (`256 -> 128 -> 64 -> 10`)** compressing high-D inputs gradually into compact decision classes; **(2) Uniform Column (`128 -> 128 -> 128`)** ideal for Residual Skip additions `h + F(h)`; **(3) Expand-Then-Contract Bottleneck (`d -> 4*d -> d` used in Transformers!)** lifting dimensions momentarily into sparse 4x space before projecting back cleanly; **(4) Hourglass Autoencoder (`784 -> 64 -> 8 -> 64 -> 784`)**!",
      "bulletPoints": [
        "Notice **Residual additions `h + F(h)` require identical matching shapes** `(B, H) + (B, H)`, making uniform widths natural for ResMLP blocks!",
        "Depth counts ONLY weighted transitions (`len(widths) - 1`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Depth Beats Pure Shallow Width (`2^L` Fold Multipliers) Yet Hits Gradient Cliffs Without Skips",
      "body": "Theoretical & geometric studies (`Montufar et al.`) prove an MLP with depth `L` and moderate width `H` creates up to **`O((H/D)^((L-1)*D) * H^D)`** linear polytope regions—growing **exponentially with depth `L`**, vs polynomially with shallow width `H`! Yet pushing plain MLPs beyond **6–10 layers without Skip Connections** triggers signal variance drift / vanishing gradients (`unless Residual Bypass + LayerNorm/BatchNorm wrap each block!`).",
      "bulletPoints": [
        "Deep skinny layers (`D=10 -> H=2` repeated) suffer **Irreversible Bottleneck Collapse** if any intermediate hidden width falls `< intrinsic manifold dim`!",
        "Keep every classifier hidden width comfortably `>= K` classes unless intentionally compressing."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Exact Tensor Shape Engineering Across Multi-Layer MLPs",
      "body": "Trace every tensor shape from `(B, n_0)` to `(B, n_L)`: each layer `l` defines **`W^(l) shape (n_{l-1}, n_l)`** and **`b^(l) shape (n_l,)`** (`1`D broadcast vector), transforming `(B, n_{l-1}) -> (B, n_l)`. Compute exact RAM + FLOP budget BEFORE training: **`Total Params = sum(n_{l-1} * n_l + n_l)`**; **`Forward FLOPs per Sample ~ 2 * Total Weights`** (`1 multiply + 1 add per weight!`).",
      "bulletPoints": [
        "Example: `[100 -> 256 -> 256 -> 10]` -> `(100*256+256) + (256*256+256) + (256*10+10) = 25,856 + 65,792 + 2,570 = 94,218` params (~`368 KB` FP32!).",
        "**Pre-Norm ResMLP Block (`modern standard`)**: `h <- h + Linear2(Dropout(GELU(Linear1(LayerNorm(h)))))`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Tuning MLP Width & Depth Systematically Using Validation Diagnostics",
      "body": "Start lean (`1–2` hidden layers: `[D, 64, K]` or `[D, 128, 64, K]`) on tabular/vector jobs! If **both Train and Val stall underfitting**, double width (`64 -> 128 -> 256`) or add 1 residual block (`3 -> 4` layers). If **Train hits ~0 loss while Val climbs**, freeze depth, turn on **Dropout (`0.2–0.5`) + Weight Decay + Early Stopping**, rather than endlessly shrinking capacity blindly!",
      "bulletPoints": [
        "Modern wide-and-regularized MLPs (`Dropout + Weight Decay + Early Stop`) often generalize MORE smoothly than overly cramped tiny MLPs.",
        "Check FLOP & latency budget on edge CPUs before deploying giant `[D -> 2048 -> 2048 -> K]` grids."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Factory Conveyor (`Funnel Refinement`) vs. Express Bypass (`ResMLP Elevator`) vs. 4x Workbench (`Transformer FFN`)",
      "text": "A **Pyramid MLP** gradually boils 1,000 raw clues into 10 verdicts. A **Transformer 4x Expand-Contract MLP (`d -> 4d -> d`)** unpacks tools onto a huge workbench (`4d`) to solve complex combinations, then neatly repacks back into `d`!"
    }
  ],
  "comparisonTable": {
    "title": "Four Standard MLP Architectural Topologies Compared",
    "headers": [
      "Topology Pattern",
      "Example Widths",
      "Where Used in Practice",
      "Key Structural Caution"
    ],
    "rows": [
      [
        "**Pyramid / Funnel**",
        "`512 -> 256 -> 64 -> 10`",
        "Classic Classification Heads & Tabular MLPs",
        "Ensure final hidden layer stays wider than `K`"
      ],
      [
        "**Uniform ResMLP Stack**",
        "`256 -> 256 -> 256 -> ...`",
        "Deep Tabular ResNets & MLP-Mixer blocks",
        "Needs Identity Skip `+h` past depth 5!"
      ],
      [
        "**Expand-Contract (`4x FFN`)**",
        "`512 -> 2048 -> 512`",
        "**Every Transformer / GPT Block!**",
        "Heavy weight count (`8 * d^2` per block!)"
      ],
      [
        "**Bottleneck (`Accidental` / AE)**",
        "`128 -> 2 -> 128 -> 10`",
        "Intended ONLY for 2D visualization / Autoencoders",
        "Destroys multi-class separation if unintended!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pyramid / Funnel Architecture",
      "definition": "Progressively narrowing dense layer widths from high-D input toward low-D task outputs.",
      "relevance": "Encourages gradual feature abstraction and controlled parameter counts."
    },
    {
      "term": "Pre-Norm Residual MLP",
      "definition": "Modern skip-connected block h + W2(f(W1(Norm(h)))) normalizing inputs smoothly before dense transforms.",
      "relevance": "Allows 10–100+ dense MLP blocks to optimize stably without gradient decay."
    },
    {
      "term": "Expand-Contract Block",
      "definition": "Projecting width d -> 4d into high-dimensional sparse nonlinear space before projecting back to d.",
      "relevance": "Exact MLP engine inside Vision Transformers and GPT language models."
    },
    {
      "term": "Bottleneck Collapse",
      "definition": "Severe accuracy loss caused when any intermediate hidden layer squeezes dimension tightly below task intrinsic complexity.",
      "relevance": "Immediate diagnostic suspect when wide nets still plateau underfitting."
    }
  ],
  "studioMode": "architecture",
  "formulas": [
    {
      "name": "Parameter Budget, Per-Sample Multiply-Adds (`MACs`) & Pre-Norm ResMLP Equation",
      "equation": "Params = sum_{l=1}^L (n_{l-1}*n_l + n_l)   |   FLOPs/sample ~ 2 * sum (n_{l-1}*n_l)   |   ResMLP: h_out = h + W2 f(W1 LN(h))",
      "note": "For a 4x Expand-Contract FFN (`d -> 4d -> d`), total parameters equal **`8 * d^2 + 5 * d`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Accidental Bottleneck (`64 -> 2 -> 64 -> 6`) vs Clean Funnel (`64 -> 64 -> 32 -> 6`) Stress Test",
      "title": "Measuring How One Tiny `Width=2` Middle Choke Point Crushes 6-Class Accuracy While Clean Funnel Hits `99%`!",
      "detail": "Keeping total layer depth identical (`3` compute layers) on a 6-class structured dataset, squeezing the middle layer down to `width = 2` (`64 -> 2 -> 64 -> 6`) creates an irreversible rank-2 bottleneck capping accuracy around **`~60–75%`**, while clean pyramid `64 -> 64 -> 32 -> 6` rockets cleanly above **`97%+`**!",
      "outcome": "Proves why every hidden width inside classification backbones must stay adequately sized."
    }
  ],
  "pitfalls": [
    "Accidentally squeezing a middle classifier hidden width tiny (`e.g. width=2 for 10 classes!`) starving downstream layers cleanly of separable dimensions.",
    "Building **12-layer plain MLPs without Skip Connections (`x + F(x)`) or Normalization** (`slow unstable Layer-1 training!` ).",
    "Forgetting **`2 * Weights` FLOP scaling** and huge first-layer `D * H_1` weights when budgeting edge-device latency."
  ],
  "bestPractices": [
    "Always compute explicit layer shapes, total parameter count, and FP32 byte size (`4 * params`) before training.",
    "Use clean **Pyramid tapering (`256 -> 128 -> 64`)** for standard classifiers or **Pre-Norm Residual Skips** for deeper `>5` stacks.",
    "Keep hidden widths strictly `>= max(32, 2 * K)` across standard classification heads."
  ],
  "hintPrompt": "Inside an LLM Transformer with embedding width **`d = 768`**, compute the EXACT weight count of ONE **4x Expand-Contract MLP FFN (`768 -> 3,072 -> 768`, excluding bias)**! (`Hint: compare 768*3072 + 3072*768 against 8 * d^2`!)",
  "diagnosticQuestions": [
    {
      "id": "mlp1_q1",
      "scenario": "What structural flaw cripples accuracy in dense architecture `100 -> 64 -> 2 -> 64 -> 10` (`10-class prediction`)?",
      "options": [
        {
          "label": "A",
          "text": "10 output units are too many"
        },
        {
          "label": "B",
          "text": "Severe rank-2 Information Bottleneck in the middle forces 10 classes through only 2 scalar coordinates!"
        },
        {
          "label": "C",
          "text": "64 is not a power of 2? (It IS 2^6!)"
        },
        {
          "label": "D",
          "text": "Too few input nodes"
        }
      ],
      "correct": "B",
      "explanation": "Cramping intermediate hidden rank down to 2 loses essential separability across 10 classes regardless of wide layers around it."
    },
    {
      "id": "mlp1_q2",
      "scenario": "How many parameters (`weights + biases`) exist in `[100 -> 256 -> 256 -> 10]`?",
      "options": [
        {
          "label": "A",
          "text": "93,696"
        },
        {
          "label": "B",
          "text": "94,218 ((100*256+256) + (256*256+256) + (256*10+10) = 25,856 + 65,792 + 2,570!)"
        },
        {
          "label": "C",
          "text": "622"
        },
        {
          "label": "D",
          "text": "256,000"
        }
      ],
      "correct": "B",
      "explanation": "Includes weights plus 522 total biases across the 3 compute layers."
    }
  ],
  "teacherNote": "Demonstrate BOTH exact MLP architecture principles inside `Topic 1 Lab`: **(1) Exact Accounting Verification on `[100, 256, 256, 10]` (`94,218`) & Transformer `4x FFN` (`4,718,592`)**, AND **(2) Rank-2 Bottleneck Collapse (`32 -> 2 -> 32 -> 6` crippled) vs Clean Pyramid (`32 -> 32 -> 16 -> 6` `>= 96%`)!**"
};

export default function Topic1() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_architecture_param_bottleneck_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
