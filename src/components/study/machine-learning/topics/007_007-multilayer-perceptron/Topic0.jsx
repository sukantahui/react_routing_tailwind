import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic0_files/mlp_concept_two_moons_breakthrough_lab.py?raw";
import noteText from "./topic0_files/topic0_notes.txt?raw";
import questions from "./topic0_files/topic0_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Multilayer Perceptron concept",
  "badgeCategory": "Historical Breakthrough • Overcoming 1969 Perceptron Ceiling via Nonlinear Composition",
  "heroSummary": "A **Multilayer Perceptron (`MLP`)** is the classic **Feedforward Artificial Neural Network** resolving Rosenblatt's single-layer Perceptron barrier—stacking **dense linear layers interleaved with smooth nonlinear activations (`ReLU / Tanh`)** so networks approximate **arbitrary curved manifolds, XOR gates, and tabular/multi-class patterns**!",
  "kpis": [
    {
      "label": "Core Innovation",
      "value": "Stacked Nonlinear Cuts",
      "sub": "Solves XOR, moons & curves seamlessly!"
    },
    {
      "label": "Graph Structure",
      "value": "Fully Connected DAG",
      "sub": "All-to-all layer links flowing forward strictly"
    },
    {
      "label": "Training Engine",
      "value": "Backprop + SGD/Adam",
      "sub": "Needs differentiable activations (NO Step!)"
    },
    {
      "label": "Expressive Power",
      "value": "Universal Function Fit",
      "sub": "Turns raw tangled x into separable h-space!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "From 1958 Single Perceptron to True Multi-Layer Function Composition",
      "body": "Rosenblatt's **Single-Layer Perceptron** (`1958`) applied one linear dot product followed by a binary threshold step—learning linearly separable tasks yet failing miserably at **XOR** (`Minsky & Papert 1969 AI Winter!` ). A **Multilayer Perceptron (`MLP`)** fixes BOTH limitations simultaneously: **(1) It stacks >= 1 intermediate Hidden Layers** between Input and Output, and **(2) It replaces rigid steps with smooth differentiable nonlinearities (`ReLU / GELU / Tanh / Sigmoid`)** trainable end-to-end via Backpropagation!",
      "bulletPoints": [
        "Naming quirk: despite containing the word `'Perceptron'`, modern MLPs almost **NEVER use Rosenblatt's binary step gate** (`step has 0 slope -> breaks backprop!` ).",
        "Each MLP layer transforms `h^(l) = f^(l)(W^(l) h^(l-1) + b^(l))` cleanly in dense matrix cascades."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why MLPs Power Modern AI Far Beyond Simple Standalone Tabular Classifiers",
      "body": "Even in the era of Transformers (`GPT, Vision Transformers`) and ResNets, the **MLP (`Feedforward Block`) remains literally 66% of the trainable weights inside EVERY Transformer block!** Why? Because Attention mixes tokens *across time*, whereas the **2-Layer MLP (`Linear -> GELU/SwiGLU -> Linear`)** performs deep nonlinear reasoning *within* each token representation (`exact same dense MLP engine!` ).",
      "bulletPoints": [
        "Handles **arbitrary continuous regression, binary probability, and K-class Softmax tasks** uniformly.",
        "**Zero manual polynomial feature engineering (`x_1 x_2, x_1^2`)**: hidden units automatically synthesize custom features directly from data!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Constructive Mechanism: Turning Non-Linearly Separable Space Into Linearly Separable Space",
      "body": "Watch how an MLP solves **Two-Moons / Concentric Rings**: Hidden Layer 1 spans `H` distinct linear hyperplanes (`w_k^T x + b_k = 0`) slicing space into multiple polytopes; ReLU folds positive halves and clamps negatives cleanly (`0`). By the final Output Layer, originally intertwined curved moons stand **neatly pulled apart onto opposite sides of ONE flat hyperplane!**",
      "bulletPoints": [
        "Every layer maps `(B, n_{l-1}) -> (B, n_l)` through `W^(l)` + `b^(l)` + `f^(l)`.",
        "Training adjusts ALL layers simultaneously from output error backward (`credit assignment`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where MLPs Excel vs. When CNNs, RNNs/Transformers, or Trees Win Instead",
      "body": "Deploy MLPs cleanly on **(1) Medium/Large Dense Vector Embeddings (`user recs, multimodal fusion heads, LLM FFN blocks`)**, **(2) Non-linear Sensor/Tabular Tasks (`paired with Z-score + Dropout + AdamW`)**, and **(3) Function Approximation (`PINNs, RL Actor-Critic networks`)**. Switch cleanly away from standalone MLPs to **CNNs** on raw pixels, **Transformers** on long sequences, and **XGBoost/LightGBM** on small `< 10k` noisy tabular sheets!",
      "bulletPoints": [
        "Remember **MLPs lack spatial invariance (`shuffling pixel columns ruins CNNs less unless trained cleanly, yet flat MLPs treat pixels 0 & 1 symmetrically regardless of distance!`)**.",
        "Verify MLP setup cleanly against linear baselines (`if Logistic hits 95% and 2-layer MLP hits 95.1%, keep simpler model!` )."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Folding & Unfolding Tangled Yarn (`Layer-by-Layer Geometric Manifold Straightening`)",
      "text": "Two colored ribbons twisted around each other cannot be cut cleanly with ONE straight scissor slice (`Single Perceptron ceiling`). An **MLP** uses Hidden Layers like nimble hands straightening and stretching the ribbons until one final straight cut (`Output Layer`) separates both cleanly at 100%!"
    }
  ],
  "comparisonTable": {
    "title": "Historical & Structural Evolution: Single Perceptron vs. Multilayer Perceptron (`MLP`)",
    "headers": [
      "Dimension",
      "Single-Layer Perceptron (`1958`)",
      "Multilayer Perceptron (`MLP`)"
    ],
    "rows": [
      [
        "**Compute Layers**",
        "`1` linear transformation only",
        "**`>= 2` layers (`1+` Hidden + Output)**"
      ],
      [
        "**Activation Gate**",
        "Rigid Binary Step (`0 / 1`, non-diff!)",
        "**Differentiable ReLU / GELU / Tanh / Sigmoid**"
      ],
      [
        "**Boundary Geometry**",
        "`1` flat straight hyperplane",
        "**Curved Polytopes (`XOR, Moons, Rings, Arbitrary`)!**"
      ],
      [
        "**Training Algorithm**",
        "Perceptron mistake rule (`step`)",
        "**Backpropagation + Gradient Descent / AdamW**"
      ],
      [
        "**Modern AI Footprint**",
        "Conceptual baseline only",
        "**Standalone classifiers + 2/3 of LLM Transformer weights!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multilayer Perceptron (MLP)",
      "definition": "Dense feedforward neural architecture with >= 1 nonlinear hidden layers trainable via backpropagation.",
      "relevance": "Foundation for universal nonlinear approximation and Transformer FFN sublayers."
    },
    {
      "term": "Two-Moons / Non-Linear Manifold",
      "definition": "Interleaving crescent clusters inseparable by any single flat hyperplane.",
      "relevance": "Standard MLP benchmark separating linear models (~85%) from nonlinear MLPs (99%+)."
    },
    {
      "term": "Credit Assignment Problem",
      "definition": "Determining how much each hidden weight contributed to final output loss error.",
      "relevance": "Solved cleanly by Backpropagation across MLP layers."
    },
    {
      "term": "Transformer FFN Sublayer",
      "definition": "Position-wise 2-layer MLP inside every Transformer block expanding dimension d -> 4d -> d via GELU/SwiGLU.",
      "relevance": "Stores massive factual & pattern knowledge inside LLMs."
    }
  ],
  "studioMode": "architecture",
  "formulas": [
    {
      "name": "General Depth-L Multilayer Perceptron Composition",
      "equation": "MLP(x) = f^(L)( W^(L) * ... * f^(2)( W^(2) * f^(1)( W^(1) x + b^(1) ) + b^(2) ) ... + b^(L) )",
      "note": "Removing intermediate nonlinearities `f^(1)..f^(L-1)` collapses the entire nested chain back into a flat `1`-layer linear Perceptron!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Solving Interlocking Two-Moons Dataset (`Linear ~84%` vs `2-Layer MLP ~99%+`)",
      "title": "Watching a Compact `2-16-1` ReLU MLP Curve Around Crescent Moons Without Manual Features!",
      "detail": "On interleaving crescent Two-Moons (`300` points), single-layer Logistic Perceptron draws ONE straight diagonal line and stalls around **`~84–88%`**. A single hidden layer of `16` ReLU neurons trained via Adam/GD automatically aligns `16` piecewise creases cleanly around the crescents to score **`98–100%`**!",
      "outcome": "Empirically showcases automatic non-linear representation learning."
    }
  ],
  "pitfalls": [
    "Thinking an **MLP uses Rosenblatt's discontinuous Step gate** (`historical name kept; differentiable ReLU/Tanh/Sigmoid actually runs inside!`).",
    "Deploying huge raw **Dense MLPs onto unaligned high-res images (`3072 -> 2048 -> ...`)** without CNNs (`overfits wildly + ignores pixel adjacency!`).",
    "Forgetting to scale numerical input features (`Z-score`) before feeding an MLP."
  ],
  "bestPractices": [
    "Always benchmark a simple **0-hidden Linear / Logistic baseline** alongside your MLP to verify nonlinear gains genuinely justify added complexity.",
    "Use clean **Z-score standardized inputs**, **He/Xavier random init**, and **ReLU/GELU hidden activations**.",
    "Recognize MLP blocks inside Transformers (`FFN`) and CNN classifier heads so skills transfer seamlessly."
  ],
  "hintPrompt": "Why do modern **Large Language Models (`LLMs`)** contain a `2`-layer **MLP (`Linear -> GELU -> Linear`)** inside EVERY single Transformer block right after Attention—instead of leaving pure Self-Attention blocks alone?",
  "diagnosticQuestions": [
    {
      "id": "mlp0_q1",
      "scenario": "Which TWO architectural upgrades turned the 1958 Single Perceptron into a universal Multilayer Perceptron (`MLP`)?",
      "options": [
        {
          "label": "A",
          "text": "Dropping all bias terms and adding step gates"
        },
        {
          "label": "B",
          "text": "Stacking >= 1 Hidden Layers AND using differentiable nonlinear activations (`ReLU / Tanh / Sigmoid`) trainable by Backpropagation!"
        },
        {
          "label": "C",
          "text": "Setting all weights to zero and training on B=1 without shuffling"
        },
        {
          "label": "D",
          "text": "Replacing matrices with trees"
        }
      ],
      "correct": "B",
      "explanation": "Multiple layers provide hierarchical composition while differentiable nonlinearities prevent linear collapse and allow backprop."
    },
    {
      "id": "mlp0_q2",
      "scenario": "On interleaving Crescent Two-Moons data (`where one class wraps inside the other`), why does a 2-16-1 ReLU MLP smash a single Perceptron (~85%) up to 99%+?",
      "options": [
        {
          "label": "A",
          "text": "Because 16 ReLU hidden cuts bend coordinates non-linearly into a latent space separable by the final output hyperplane!"
        },
        {
          "label": "B",
          "text": "Because MLP weights multiply targets directly"
        },
        {
          "label": "C",
          "text": "Because MLP drops Input features"
        },
        {
          "label": "D",
          "text": "Because MLP runs 0 iterations"
        }
      ],
      "correct": "A",
      "explanation": "Hidden ReLU units combine multiple oriented half-planes to trace curved separating crescents effortlessly."
    }
  ],
  "teacherNote": "Prove the core **MLP Breakthrough** numerically on **Interlocking Two-Moons** inside `Topic 0 Lab`: contrast **0-Hidden Linear Ceiling (`~84%` straight slice)** directly against **1-Hidden-Layer `2-16-1` ReLU MLP (`>= 98%` curved manifold)** in pure NumPy!"
};

export default function Topic0() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_concept_two_moons_breakthrough_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
