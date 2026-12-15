import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic3_files/input_layer_scaling_encoding_lab.py?raw";
import noteText from "./topic3_files/topic3_notes.txt?raw";
import questions from "./topic3_files/topic3_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Input layer",
  "badgeCategory": "Network Entry Port • Feature Representation, Exact Width D, Zero Weights & Normalization",
  "heroSummary": "The **Input Layer** is the entry doorway transferring raw standardized features **`x in R^D`** cleanly into the network—holding **ZERO trainable weights, ZERO biases, and ZERO activation functions**, with width strictly locked to **exact feature count `D` (`flattened pixels, embeddings, or tabular columns!`)**!",
  "kpis": [
    {
      "label": "Layer Width",
      "value": "Strictly D Nodes",
      "sub": "Matches flattened feature count (e.g. 28x28=784)"
    },
    {
      "label": "Learned Params",
      "value": "0 Weights / 0 Biases",
      "sub": "Pass-through layer only — no dot products inside!"
    },
    {
      "label": "Shape Convention",
      "value": "(Batch_B, D) Tensor",
      "sub": "Accepts single row (1, D) or mini-batch (B, D)"
    },
    {
      "label": "Golden Pre-Rule",
      "value": "Scale & Encode First!",
      "sub": "Z-score numeric, One-Hot/Embed categories"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Pure Pass-Through Tensor Entry (`Why Depth Counts Exclude the Input Layer!`)",
      "body": "Look carefully at standard neural notation: an architecture shown visually with **3 columns (`Input 3 -> Hidden 4 -> Output 2`)** is officially called a **2-Layer Neural Network (`counted strictly by learned weight transformations!`)**! Why? Because the Input Layer contains **NO weights, NO biases, NO dot products, and NO activations**—its neurons simply present feature vector `x = [x_1, ..., x_D]` into Layer 1's synapses!",
      "bulletPoints": [
        "Tabular dataset with 12 columns (`Age, Income, ...` after one-hot encoding) forces Input width **`D = 12`**.",
        "Grayscale `28 x 28` MNIST image flattens into **`D = 784`** input neurons (`RGB 32x32x3 -> 3,072`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Feeding Raw Unscaled or Unencoded Columns Into Input Layers Sabotages Training",
      "body": "Imagine sending `Year = 2026` (`magnitude ~ 2000`) alongside `GPA = 3.5` (`magnitude ~ 3`) and raw categorical integers `City = {1: Delhi, 2: Kolkata, 3: Mumbai}` directly into Layer 1 weights! Two disasters happen immediately: **(1) Huge `Year` saturates Sigmoid/Tanh gradients flat & creates giant `kappa > 10^5` optimization ravines**; **(2) Integer IDs `1, 2, 3` falsely trick weighted sums into believing `Mumbai = 3 x Delhi`!**",
      "bulletPoints": [
        "**Numeric Features**: normalize cleanly (`StandardScaler` `(x - mu)/sigma` or `[0, 1]` pixel division `img / 255.0`).",
        "**Categorical Features**: convert into **One-Hot binary vectors** or dense **Learned Embeddings** BEFORE entry!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tensor Shapes (`B x D`), Train-Only Scaler Discipline & Missing-Value Imputation",
      "body": "In vectorized frameworks, inputs enter as 2D matrix **`X in R^(B x D)`** (`B` examples stacked horizontally as rows). Never feed raw **`NaN`** values into the Input Layer (`one single NaN infects every hidden unit and gradient with NaN immediately!`). Impute missing entries, fit `mu_train, sd_train` strictly on **Training rows only**, and store frozen preprocessing constants for inference!",
      "bulletPoints": [
        "Check `assert X.shape[1] == D` and `assert not np.isnan(X).any()` before every forward call.",
        "One single **BatchNorm** or **Input Normalization** safeguard cannot fix false ordinal integer encoding of categories!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Dense Tabular Input Vectors vs. Preserving Spatial/Sequence Input Tensors",
      "body": "Flatten inputs cleanly into 1D vector `(B, D)` when feeding **Multilayer Perceptrons (`Dense` layers)**. Preserve raw **2D/3D spatial shape `(B, C, H, W)`** for Convolutional Neural Networks (`CNNs exploit neighbor pixels lost if flattened prematurely!`) or **sequence order `(B, T, d)`** for Transformers/RNNs!",
      "bulletPoints": [
        "Remember **Input Layer width `D` fixes `W^(1)` columns permanently**—you cannot pass `15` columns to a network built with `D = 12` weights!",
        "Feature engineering (`log(skewed_income)`, ratios) right before the Input Layer still slashes required hidden depth cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Electrical Wall Outlet Plugs (`Zero Processing, Strict Voltage & Pin Count`)",
      "text": "Wall sockets perform zero appliance computing (`0 learned weights`), yet plugging 2000V unscaled inputs (`raw Year = 2026`) or mismatched prong shape (`wrong feature count`) fries internal circuitry instantly!"
    },
    {
      "title": "Airport Customs Gate Checking Passports Before Entry (`Train-Only Scaling + NaN Free`)",
      "text": "Standardizing numbers (`mean 0, std 1`), expanding categories (`One-Hot`), and clearing `NaN` customs inspections guarantees downstream hidden layers receive clean balanced numerical signals."
    }
  ],
  "comparisonTable": {
    "title": "Preprocessing Protocol by Feature Type Entering Neural Input Layer",
    "headers": [
      "Raw Data Type",
      "Broken Naive Entry (Fails!)",
      "Correct Input Representation",
      "Exact Width Change"
    ],
    "rows": [
      [
        "**Skewed / Big Numeric (`Income 100k`)**",
        "Raw unscaled float (`blows up / ravines!`)",
        "`Z-score: (x - mu_tr) / sd_tr` (or `log1p`)",
        "Maintains `1` input node"
      ],
      [
        "**Pixel Intensities (`0..255` uint8)**",
        "Raw `0..255` saturating activations!",
        "Rescale float32 **`/ 255.0`** (`[-1, 1]` centered)",
        "`H * W * Channels` (`or (C,H,W)`)"
      ],
      [
        "**Unordered Category (`Red/Blue/Green`)**",
        "Integers `1, 2, 3` (`implies Green > Red!`)",
        "**One-Hot Vector** `[1,0,0], [0,1,0], [0,0,1]`",
        "`1` column -> expands to **`C` nodes**"
      ],
      [
        "**High-Card Text / IDs (`50k words`)**",
        "Huge sparse 50k one-hot bottlenecks",
        "Dense **Embedding Lookup (`50k -> 128`)**",
        "Maps sparse index cleanly to dense `d`"
      ],
      [
        "**Missing Cells (`NaN / None`)**",
        "Raw `NaN` turns whole net into `NaN`!",
        "Median/Mean Impute + **Binary Missing Mask**",
        "`1` -> `2` nodes (`value + was_missing`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Input Layer",
      "definition": "Zero-parameter entry nodes matching exact preprocessed input dimensionality D before Layer 1 computations.",
      "relevance": "Fixes shape interface (B, D) and is excluded from network depth layer counts."
    },
    {
      "term": "Feature Standardization (Z-score)",
      "definition": "Subtracting training mean and dividing by training std dev per numeric input column.",
      "relevance": "Prevents gradient zig-zags, saturation, and slow convergence on deep inputs."
    },
    {
      "term": "One-Hot Encoding",
      "definition": "Representing C unordered categories cleanly as C-dimensional sparse binary unit vectors instead of misleading integers.",
      "relevance": "Prevents linear dot products from imposing false numeric ordering across labels."
    },
    {
      "term": "Input Shape Contract",
      "definition": "Fixed feature width D expected by Layer 1 weight matrix W^(1) at both train and inference time.",
      "relevance": "Violating D triggers immediate matrix multiplication ValueError mismatch."
    }
  ],
  "studioMode": "layers",
  "formulas": [
    {
      "name": "Input Layer Dimension & Parameter Accounting Rule",
      "equation": "X_in in R^(B x D)     |     Input Layer Weights = 0,  Biases = 0     |     Layer Count = Hidden + Output (Input Excluded!)",
      "note": "A diagram showing **Input (784) -> Hidden (128) -> Output (10)** is strictly a **2-Layer Network** (`W^(1): 784x128` + `W^(2): 128x10`)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Diagnosing Unscaled Inputs & False Ordinal Encoding Before Layer 1 (`Raw vs Normalized`)",
      "title": "Watching Input Standardization Eliminate `NaN` Saturation & Boost MLP Accuracy Dramatically!",
      "detail": "Feeding raw unscaled features `[x_1 in [0, 1], x_2 in [1000, 5000]]` directly into a 2-layer Tanh/Sigmoid network forces tiny safe LR while `x_2` pins hidden units dead at `-1/+1` (`0` gradient!). Normalizing strictly via `(X - mu_tr) / sd_tr` unlocks smooth active gradients and fast `98%+` convergence!",
      "outcome": "Quantifies why Input Layer preprocessing defines network trainability before weights even update."
    }
  ],
  "pitfalls": [
    "Counting Input Layer inside network depth (`claiming Input -> Hidden -> Output is a 3-layer network instead of 2-layer!` ).",
    "Feeding **unordered string IDs mapped cleanly as integers `0, 1, 2, ..., 9` directly into 1 dense input scalar** (`implies Zipcode 9 > 3x Zipcode 3!` ).",
    "Fitting `StandardScaler` on **Test Data separately** (`destroys inference calibration!`) or **Combined Train+Test** (`leaks test distribution!` )."
  ],
  "bestPractices": [
    "Keep Input Layer strictly zero-weight pass-through; count layers exclusively by parameterized compute transformations.",
    "Always standardize numeric inputs using **Train-Only mean/std**, one-hot/embed categories, and assert `not isnan`.",
    "Save exact preprocessing scaler stats cleanly alongside trained model weights for identical deployment inference."
  ],
  "hintPrompt": "Your tabular dataframe holds **4 numeric columns (`Age, Weight, Height, Income`)**, **1 missingness flag**, and **1 unordered `City` column with `5` distinct cities**. How many total nodes MUST your neural network **Input Layer** expose after proper encoding (`excluding Input weights`)?",
  "diagnosticQuestions": [
    {
      "id": "nn3_q1",
      "scenario": "How many trainable weights AND biases belong specifically inside the Input Layer of a 784-128-10 MNIST classifier?",
      "options": [
        {
          "label": "A",
          "text": "784 weights"
        },
        {
          "label": "B",
          "text": "0 weights and 0 biases (Input nodes simply pass raw input features into Layer 1's weight matrix!)"
        },
        {
          "label": "C",
          "text": "784 x 128 weights"
        },
        {
          "label": "D",
          "text": "794 parameters"
        }
      ],
      "correct": "B",
      "explanation": "Input nodes hold values x_1..x_D directly with zero weights or biases of their own."
    },
    {
      "id": "nn3_q2",
      "scenario": "Why should unordered categorical values (`Red, Green, Blue`) NEVER enter a dense neural Input Layer as raw scalar integers `1, 2, 3`?",
      "options": [
        {
          "label": "A",
          "text": "Because integer inputs cannot multiply floats"
        },
        {
          "label": "B",
          "text": "Because weighted dot products `w * x` assume linear magnitude ordering (falsely treating Blue as 3x Red!), cured via One-Hot or Embedding vectors!"
        },
        {
          "label": "C",
          "text": "Because ReLU turns integers negative"
        },
        {
          "label": "D",
          "text": "Because integers remove biases"
        }
      ],
      "correct": "B",
      "explanation": "Continuous linear products treat scalar inputs ordinally; One-Hot gives every category an independent weight coordinate."
    }
  ],
  "teacherNote": "Demonstrate BOTH exact Input Layer rules numerically inside `Topic 3 Lab`: **(1) Zero-Param Convention (`Input=0 params` in 2-Layer `784-128-10` tally)** AND **(2) Raw Unscaled Saturation Trap (`dead gradients`) vs Train-Only Z-Score Standardization (`fast convergence + test safety!`)**!"
};

export default function Topic3() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="input_layer_scaling_encoding_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
