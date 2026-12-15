import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic4_files/hidden_layer_linear_collapse_vs_relu_lab.py?raw";
import noteText from "./topic4_files/topic4_notes.txt?raw";
import questions from "./topic4_files/topic4_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Hidden layer",
  "badgeCategory": "Latent Representation Engine • Non-Linear Bending, Depth vs Width & Feature Hierarchy",
  "heroSummary": "**Hidden Layers** sit between Input and Output, transforming raw observations **`h^(l) = f(W^(l) h^(l-1) + b^(l))`** into progressively abstract latent representations—breaking linear hyperplanes via **nonlinear activations (`ReLU`)** so networks solve **XOR, spirals, edges -> textures -> faces** (`Universal Approximation + Hierarchical Depth Advantage`)!",
  "kpis": [
    {
      "label": "Core Equation",
      "value": "h = f(W h_prev + b)",
      "sub": "Never skip nonlinear f() or layers collapse!"
    },
    {
      "label": "Universal Power",
      "value": "1 Wide Layer*",
      "sub": "Can approximate any continuous function (*huge H!)"
    },
    {
      "label": "Depth Advantage",
      "value": "Exponential Savings",
      "sub": "Deep stacks bend space with far fewer params!"
    },
    {
      "label": "Semantic Role",
      "value": "Latent Feature Discovery",
      "sub": "Raw pixels -> Edges -> Parts -> Objects"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Intermediate Neurons Discovering Automated Representations ('Black Box' Latent Space)",
      "body": "Why call them **'Hidden'**? Because unlike the Input Layer (`directly observed features x`) and Output Layer (`directly supervised ground truth targets y`), intermediate layers receive **NO explicit hand-labeled target answers**! Instead, backpropagation tunes hidden weights automatically so internal activation vector `h^(l)` extracts **whichever nonlinear combinations make the final Output Layer's linear prediction effortless!**",
      "bulletPoints": [
        "Without Hidden Layers (`0` hidden layers), any network shrinks strictly into linear regression / logistic classification.",
        "Adding **even ONE hidden layer with ReLU** flips space cleanly so non-linearly separable data (`XOR, concentric rings`) becomes **linearly separable in `h`-space!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear Hidden Layers Collapse Completely (`W_2 * W_1 * x == W_eff * x`)",
      "body": "Critical algebraic proof: suppose someone builds a **5-hidden-layer network (`1000` neurons!)** yet forgets activation functions (`leaving linear f(z) = z inside hidden layers`). Matrix multiplication is strictly associative: **`W_5 (W_4 (W_3 (W_2 (W_1 x)))) = (W_5 W_4 W_3 W_2 W_1) x = W_effective x`**! All 5 hidden layers collapse mathematically down to **ONE flat linear layer** with ZERO curved expressivity!",
      "bulletPoints": [
        "Non-linearity (`ReLU / GELU / Tanh`) placed inside EVERY hidden layer is **the exact engine unlocking curved expressivity**.",
        "**Universal Approximation Theorem (`Cybenko / Hornik`)**: 1 sufficiently wide hidden layer with smooth/ReLU gates can fit ANY continuous function on compact sets—yet **Deep (`multiple smaller layers`)** represents compositional patterns **exponentially more efficiently!**"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Hierarchical Abstraction Across Layers: Geometry Folding & Deep Efficiency",
      "body": "Visualize hidden layers geometrically: Layer 1's `H` neurons draw `H` linear cuts across input space and fold positive regions (`ReLU`). Layer 2 folds **those folded pieces** again—doubling linear piece regions multiplicatively (`up to 2^L regions` vs linear width!). In Vision CNNs, Layer 1 discovers **Gabor edges**, Layer 2 assembles **corners/textures**, Layer 3 detects **eyes/wheels**, and Final layer scores linearly!",
      "bulletPoints": [
        "**Width `H` (`Neurons per Layer`)**: controls representational richness at one abstraction scale (`too narrow = information bottleneck!`).",
        "**Depth `L` (`Number of Hidden Layers`)**: builds hierarchical composition (`too deep without Residual skips = Vanishing Gradients!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Designing Hidden Widths & Depths Cleanly for Tabular vs. Unstructured Data",
      "body": "Start **small and clean (`1–2 hidden layers of width 32–128` for compact tabular problems)**! Scaling blindly to `10` giant hidden layers (`2048` wide) on a `500`-row tabular spreadsheet overfits memory instantly (`Gradient Boosted Trees / LightGBM often shine here!`). Reserve deep stacks (`4–100+` layers with **Residual Skip Connections + BatchNorm/LayerNorm + Dropout**) for images, audio, sequences, and huge rich datasets!",
      "bulletPoints": [
        "Watch **Representation Bottleneck**: never drop intermediate hidden width violently (`e.g. 512 -> 2 -> 512`) unless intentionally building an **Autoencoder latent bottleneck**!",
        "Default hidden activation choice: **ReLU (`or GELU/SiLU`)**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Assembly Line Sub-Components (`Screws -> Engines -> Chassis -> Car`)",
      "text": "Instead of trying to guess 'Car Price' straight from 1,000,000 raw metal atoms (`0 hidden layers`), hidden Layer 1 detects edges (`bolts`), Layer 2 detects parts (`wheels, doors`), so the Output layer merely combines clean high-level concepts!"
    },
    {
      "title": "Origami Paper Folding (`Hidden Layer ReLU Kinks = Paper Creases`)",
      "text": "One linear layer draws straight flat lines (`no folds`). Every hidden ReLU layer folds the input sheet along `w^T x + b = 0` creases so intertwined concentric rings cleanly separate onto opposite sides of a single flat knife cut!"
    }
  ],
  "comparisonTable": {
    "title": "Hidden Layer Design Regimes & Architectural Tradeoffs",
    "headers": [
      "Hidden Architecture",
      "Linear Decision Space?",
      "Representative Capability",
      "Primary Trap if Misconfigured"
    ],
    "rows": [
      [
        "**0 Hidden Layers (`Direct`)**",
        "Strictly Linear / Flat plane",
        "Fast convex OLS & Logistic baselines",
        "Fails XOR, concentric circles, curves"
      ],
      [
        "**Deep LINEAR (`No Activation!`)**",
        "**Still 100% Linear (`Collapsed!`)**",
        "Only low-rank bottleneck compression",
        "Wastes compute completely vs 1 single matrix"
      ],
      [
        "**1–2 Nonlinear ReLU Layers**",
        "Piecewise-Linear Curved Polytopes",
        "**Tabuar non-linearities, XOR, Rings!**",
        "May overfit tiny `N < 500` tables without reg"
      ],
      [
        "**Very Deep Stack (`10–100+ Layers`)**",
        "Exponential Hierarchical Compositions",
        "**Vision CNNs, Transformers, LLMs**",
        "Needs Skip Connections + Norm vs vanishing grads!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hidden Layer",
      "definition": "Internal parameterized layer transforming previous activations via nonlinear h = f(Wh_prev + b) without direct ground-truth labels.",
      "relevance": "Enables automatic nonlinear feature engineering and hierarchical abstractions."
    },
    {
      "term": "Linear Collapse",
      "definition": "Degeneration of stacked activation-free matrices W_L ... W_1 x identically into a single flat matrix W_eff x.",
      "relevance": "Proves why nonlinear hidden activations are mathematically mandatory."
    },
    {
      "term": "Universal Approximation Theorem",
      "definition": "Proof that a neural net with at least 1 wide nonlinear hidden layer can fit any continuous function on bounded domains arbitrarily closely.",
      "relevance": "Guarantees theoretical expressivity; depth delivers practical efficiency."
    },
    {
      "term": "Latent Feature Space",
      "definition": "Hidden activation coordinates h^(l) where non-linearly tangled input classes become cleanly linearly separable.",
      "relevance": "Explains how final output heads solve XOR and curved shapes effortlessly."
    }
  ],
  "studioMode": "layers",
  "formulas": [
    {
      "name": "Hidden Layer Forward Transform & Linear Collapse Counter-Proof",
      "equation": "Nonlinear: h^(l) = ReLU(W^(l) h^(l-1) + b^(l))   |   Linear Trap: W_2(W_1 x) = (W_2 W_1) x == W_eff x (NO CURVES!)",
      "note": "Removing `ReLU/Tanh` reduces ANY deep stack cleanly back to shallow single-matrix linear regression!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Concentric Circles Separating Test (`0 Hidden` vs `Deep Linear` vs `1-Hidden ReLU`)",
      "title": "Watching Both 0-Hidden & 3-Layer-Linear Crash at `~50%` While 1-Hidden-ReLU (`8` Units) Hits `99%+`!",
      "detail": "Generate 2 concentric classes (`inner radius r < 0.7 = Class 0`, `outer ring r > 1.0 = Class 1`): NO straight line can separate inner circle from outer annulus (`~50%` chance accuracy!). Even a **3-layer deep Linear Net** gets stuck near `~50%`, whereas **1 compact ReLU Hidden Layer (`8` units!)** folds the circle into a convex polytope and scores **`>= 98%`**!",
      "outcome": "Visually and quantitatively proves both hidden representation bending AND linear collapse."
    }
  ],
  "pitfalls": [
    "Building **deep layers WITHOUT nonlinear activations (`f(z) = z`)** (`100%` linear collapse—no stronger than OLS!).",
    "Assuming **Universal Approximation (`1 wide layer works in theory`)** means shallow 1-layer nets beat compact multi-layer deep nets (`depth needs exponentially fewer neurons on hierarchical tasks!` ).",
    "Adding huge giant hidden layers (`2048 -> 2048`) to tiny `300`-row tabular problems (`massive variance overfitting!` )."
  ],
  "bestPractices": [
    "Always pair EVERY hidden dense/conv layer cleanly with non-linear activation (**ReLU / GELU / SiLU**).",
    "Keep hidden layer count proportional to complexity (`1–2` hidden layers for small tabular; deeper + Skip/Norm for Vision/Text).",
    "Inspect whether hidden embeddings cleanly separate classes linearly before the Output Head."
  ],
  "hintPrompt": "Suppose an engineer stacks **4 Dense Hidden Layers (`64 -> 64 -> 64 -> 64`)** cleanly in code, passes `x` (`2` features) through them, and connects to a **Sigmoid Output**, accidentally leaving `activation=None` on all 4 hidden layers! Can this network solve concentric rings cleanly better than 1 single Logistic Regression unit?",
  "diagnosticQuestions": [
    {
      "id": "nn4_q1",
      "scenario": "Why does stacking 4 Hidden Dense Layers WITHOUT activation functions (`h = W h_prev + b`) perform strictly identically in expressivity to 0 Hidden Layers?",
      "options": [
        {
          "label": "A",
          "text": "Because GPUs skip zero activations"
        },
        {
          "label": "B",
          "text": "Because matrix multiplication is associative: W_4 W_3 W_2 W_1 x simplifies identically into ONE single affine matrix W_eff x + b_eff!"
        },
        {
          "label": "C",
          "text": "Because hidden biases cancel out"
        },
        {
          "label": "D",
          "text": "Because linear layers always overfit"
        }
      ],
      "correct": "B",
      "explanation": "Compositions of affine linear functions remain strictly affine linear—nonlinear activation f(z) breaks linear collapse!"
    },
    {
      "id": "nn4_q2",
      "scenario": "What geometric magic does a nonlinear ReLU Hidden Layer perform on tangled Concentric Circles so the final Output Layer can classify them cleanly?",
      "options": [
        {
          "label": "A",
          "text": "It deletes inner samples"
        },
        {
          "label": "B",
          "text": "It folds/projects data into an H-dimensional latent space where inner vs outer rings become linearly separable by the Output hyperplane!"
        },
        {
          "label": "C",
          "text": "It sets all weights equal"
        },
        {
          "label": "D",
          "text": "It switches Binary Cross-Entropy to MSE"
        }
      ],
      "correct": "B",
      "explanation": "Hidden neurons act as learned non-linear feature extractors bending tangled coordinates into separable positions."
    }
  ],
  "teacherNote": "Prove ALL THREE hidden-layer laws cleanly on **Concentric Rings** inside `Topic 4 Lab`: **(1) 0-Hidden Linear Ceiling (`~50%`)**, **(2) 3-Layer Deep Linear Collapse (`also ~50%` despite 3x depth!)**, and **(3) Single 8-Unit ReLU Hidden Layer Breakthrough (`>= 97%`!)**!"
};

export default function Topic4() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="hidden_layer_linear_collapse_vs_relu_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
