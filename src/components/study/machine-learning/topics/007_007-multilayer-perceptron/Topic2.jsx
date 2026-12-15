import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic2_files/input_hidden_output_zones_probe_lab.py?raw";
import noteText from "./topic2_files/topic2_notes.txt?raw";
import questions from "./topic2_files/topic2_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Input, hidden and output layers",
  "badgeCategory": "Functional Tripartite Division • Data Normalization, Latent Warping & Head Alignment",
  "heroSummary": "Every MLP orchestrates **3 strictly specialized functional zones**: **(1) Input Layer (`D` standardized features, `0` parameters)** presenting balanced clean data, **(2) Hidden Layers (`H_1..H_{L-1}`, ReLU/GELU)** warping non-linear features cleanly into separable latent space, and **(3) Output Layer (`K` task logits + paired Loss)** emitting exact regression/probability verdicts!",
  "kpis": [
    {
      "label": "Zone 1: Input",
      "value": "Width = D (0 Params)",
      "sub": "Train-only Z-score + One-Hot / Embeddings"
    },
    {
      "label": "Zone 2: Hidden",
      "value": "Latent Warping (ReLU)",
      "sub": "Creates linear separability inside H-space"
    },
    {
      "label": "Zone 3: Output",
      "value": "Identity / Sig / Softmax",
      "sub": "Matches task range + gradient pairing dL/dz"
    },
    {
      "label": "Depth Accounting",
      "value": "Count Hidden + Output",
      "sub": "1 Input + 2 Hidden + 1 Output = 3-Layer MLP!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mapping Distinct Responsibilities Across All Three Zones Simultaneously",
      "body": "Think of an MLP cleanly like an automated analytical factory with 3 decoupled departments: **Receiving Dock (`Input Layer`)** enforces strict clean data formatting (`no NaNs, uniform Z-score scale, width D locked, 0 weights`); **Transformation Floor (`Hidden Layers`)** applies nonlinear dense bends `h^(l) = f(W h^(l-1) + b)` untangling twisted geometry; **Dispatch Desk (`Output Layer`)** translates hidden features strictly into business outputs (`Scalar Price`, `Binary Fraud Odds`, or `1-of-K Class Probabilities`)!",
      "bulletPoints": [
        "Confusing zone duties breaks pipelines instantly (e.g. putting Softmax on hidden layers, putting Step/ReLU blindly on unbounded Regression output, or forgetting Input scaling!).",
        "Hidden widths vary freely (`tuning knob`); **Input width `D`** and **Output width `K`** are strictly fixed by dataset schema!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Hidden & Output Layers Demand Fundamentally Different Activations & Initializations",
      "body": "Look closely at why one uniform rule NEVER fits both zones: **Hidden Layers** stack sequentially (`so they need sparse/un-saturating ReLU or GELU + He init sqrt(2/n_in)` to keep deep gradients flowing!), whereas **Output Layers** sit at the terminal objective (`Identity Linear` preserves unbounded regression ranges; `Sigmoid/Softmax` calibrate probabilities cleanly paired with Cross-Entropy so `dL/dz = pred - y`!).",
      "bulletPoints": [
        "Putting `Softmax` inside hidden layers kills representation expressivity (`every neuron becomes forced competition summing to 1!`).",
        "Putting `ReLU` on Regression outputs risks permanently dead-zero predictions for negative or zero-init samples!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "End-to-End Dimensional Shape Tracking (`Input -> Hidden -> Output -> Loss`)",
      "body": "Verify complete dimensional plumbing across a batch of `B = 32` rows on `D = 12` features classifying `K = 4` categories with `2` Hidden layers `[64, 32]`: **(Input)**: `(32, 12)` (`0` params); **(Hidden 1)**: `(32, 12) @ (12, 64) + (64,) -> ReLU -> (32, 64)`; **(Hidden 2)**: `(32, 64) @ (64, 32) + (32,) -> ReLU -> (32, 32)`; **(Output)**: `(32, 32) @ (32, 4) + (4,) -> (32, 4)` -> **`Softmax Cross-Entropy` scalar loss**!",
      "bulletPoints": [
        "Total Depth = `3` parameterized layers (`2 Hidden + 1 Output`); Input `(32, 12)` excluded.",
        "Inspect **Final Hidden Layer `A^(2)` (`32-D latent vector`)** right before Output `W^(3)`: it forms the exact linear feature representation classified by Output weights `W^(3)`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Transfer Learning & Feature Extraction (`Reusing Hidden Layers While Swapping Output Head`)",
      "body": "Separating **Backbone (`Input + Hidden Layers`)** from **Task Head (`Output Layer`)** unlocks clean Transfer Learning: take a trained `D -> 128 -> 64 -> K_old` backbone, **chop off the final Output Layer `64 -> K_old`**, freeze or fine-tune hidden weights `10x` slower, and attach a fresh **Output Layer `64 -> K_new`** matching a new task instantly!",
      "bulletPoints": [
        "Hidden features near top layers remain clean reusable semantic concepts across related downstream tasks.",
        "Output Layer weights `W_out` re-initialize fresh whenever task classes `K` or regression targets change."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Sensor Array (`Input`) -> Brain Translators (`Hidden`) -> Mouthpiece (`Output Head`)",
      "text": "Your eyes/ears (`Input`) don't invent interpretations (`0 weights`); your visual/auditory cortex (`Hidden Layers`) converts pixels and soundwaves into abstract meaning (`Friend smiling!`); your voice (`Output Head`) formats that concept cleanly for the task (`Say Hello` vs `Type Score`)!"
    }
  ],
  "comparisonTable": {
    "title": "Zone-by-Zone Specification Contract in Every MLP",
    "headers": [
      "Property",
      "Input Layer",
      "Hidden Layer(s) (`1..L-1`)",
      "Output Layer (`L`)"
    ],
    "rows": [
      [
        "**Width Determination**",
        "Strictly fixed by preprocessed data `D`",
        "Tunable hyperparameter (`32..2048+`)",
        "Strictly fixed by task (`1` Reg/Bin, `K` Class)"
      ],
      [
        "**Learnable Parameters**",
        "**`0`** weights, **`0`** biases",
        "`(n_{l-1} * n_l + n_l)` per layer",
        "`(n_{L-1} * K + K)`"
      ],
      [
        "**Activation Rule**",
        "None (`0` transformations inside node)",
        "**ReLU / GELU / SiLU / Tanh** (`never linear!`)",
        "**Identity (`Reg`), Sigmoid (`Bin`), Softmax (`K-cls`)**"
      ],
      [
        "**Depth Contribution**",
        "Excluded (`0`)",
        "Counted (`+1` each)",
        "Counted (`+1` terminal layer)"
      ],
      [
        "**Preprocessing / Role**",
        "Z-score (`mu_tr, sd_tr`), One-Hot, NaN-free",
        "Non-linear feature representation bending",
        "Task readout & Loss error origination"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Feature Representation Backbone",
      "definition": "All hidden layers preceding the final task output head, responsible for extracting separable latent features.",
      "relevance": "Reusable across transfer learning by swapping strictly the final output head."
    },
    {
      "term": "Schema-Locked Widths",
      "definition": "Layer dimensions fixed externally by dataset design (Input D and Output K), unlike tunable hidden widths.",
      "relevance": "Prevents accidental mismatches between model definition and pipeline tensors."
    },
    {
      "term": "Linear Probe on Hidden Features",
      "definition": "Evaluating how accurately a simple linear classifier separates classes cleanly using final hidden vector h^(L-1).",
      "relevance": "Directly measures quality of hidden representation engineering."
    },
    {
      "term": "Transfer Head Replacement",
      "definition": "Detaching old Output weights W^(L) and training a fresh Output layer matching new target labels.",
      "relevance": "Enables fast fine-tuning with tiny labeled downstream datasets."
    }
  ],
  "studioMode": "architecture",
  "formulas": [
    {
      "name": "Latent Separation Proof (`Output Layer = Linear Model Over Final Hidden Feature Vector`)",
      "equation": "y_hat = g_out( W^(L) * h^(L-1) + b^(L) )     where     h^(L-1) = Hidden_Backbone( x )",
      "note": "Notice every MLP ends with a purely **Linear/Logistic Output layer (`W^(L)`)** sitting directly on top of **`h^(L-1)`**—meaning the Hidden Layers MUST make `h^(L-1)` linearly separable!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Separating Non-Linear Spiral/Ring Inside Hidden Layer `h^(1)` (`Linear Probe 58% -> 100%`)",
      "title": "Measuring Raw Input Linear Separability (`~58%`) vs. Post-Hidden Feature Space Separability (`100%`!)",
      "detail": "Taking a trained `2 -> 12 (ReLU) -> 1` Concentric Rings network: a standalone Logistic model fit directly on **Input `(x_1, x_2)`** achieves only `~58%` (`cannot cut circle linearly!`). Fitting an identical linear classifier onto **Hidden Activation Vector `h^(1) in R^12`** hits **`100%` cleanly** (`proving visually and numerically that Hidden Layers convert non-linear inputs into cleanly linearly separable embeddings!` ).",
      "outcome": "Crystallizes exact division of labor between Input, Hidden, and Output layers."
    }
  ],
  "pitfalls": [
    "Counting **Input Layer (`D`)** as `'Layer 1'` when reporting neural depth (`a 3-layer diagram 10-20-2 has Depth = 2!` ).",
    "Putting **Softmax on intermediate Hidden Layers** (`normalizes hidden units into probabilities competing to sum to 1 — crippling capacity!` ).",
    "Leaving **`Sigmoid` blindly on Output Layer for Regression tasks** (`bounds targets <= 1`!)."
  ],
  "bestPractices": [
    "Clearly label layer zones in code (`self.features = Sequential(...)` vs `self.head = Linear(H, K)`) cleanly supporting future transfer reuse.",
    "Always verify Input `(B, D)` and Output `(B, K)` match task schema strictly before tuning Hidden widths.",
    "Inspect final hidden representation separations (`Linear Probe / PCA`) when diagnosing underfitting."
  ],
  "hintPrompt": "Notice the Output Layer of an MLP applies strictly `W^(L) @ h^(L-1) + b^(L)` WITHOUT curved nonlinearities beforehand (`only final Identity/Sigmoid/Softmax`!). What geometric condition MUST **Hidden Layers `1..L-1`** accomplish on `h^(L-1)` so that final linear Output Matrix `W^(L)` separates classes accurately?",
  "diagnosticQuestions": [
    {
      "id": "mlp2_q1",
      "scenario": "Which layer widths in an MLP are strictly locked by your dataset/problem, vs freely tunable as hyperparameters?",
      "options": [
        {
          "label": "A",
          "text": "Hidden widths are locked; Input/Output widths tune freely"
        },
        {
          "label": "B",
          "text": "Input width D (feature cols) and Output width K (task targets) are schema-locked; Hidden layer widths & count are tunable!"
        },
        {
          "label": "C",
          "text": "All layer widths lock strictly to powers of 2"
        },
        {
          "label": "D",
          "text": "Only Output Layer locks"
        }
      ],
      "correct": "B",
      "explanation": "Input D matches dataset features; Output K matches target dimensions; Hidden geometry is designer-tunable."
    },
    {
      "id": "mlp2_q2",
      "scenario": "If an MLP architecture shows `Input(16) -> Hidden1(64) -> Hidden2(32) -> Output(5)`, what is its formal Depth and where are zero trainable weights held?",
      "options": [
        {
          "label": "A",
          "text": "Depth = 4; Output holds zero weights"
        },
        {
          "label": "B",
          "text": "Depth = 3 parameterized layers; Input(16) holds 0 weights and 0 biases!"
        },
        {
          "label": "C",
          "text": "Depth = 2; Hidden2 holds zero weights"
        },
        {
          "label": "D",
          "text": "Depth = 3; Hidden layers hold zero biases"
        }
      ],
      "correct": "B",
      "explanation": "2 Hidden + 1 Output = 3 parameterized weight transforms; Input merely passes standardized rows forward."
    }
  ],
  "teacherNote": "Demonstrate the exact **Tripartite Zone Division** empirically in `Topic 2 Lab`: compare **Raw Input `(B, 2)` Linear Separability (`~58%`)** directly against **Trained Hidden-Space `h^(1)` Linear Probe (`100%` cleanly separated by Output `w^(2)`)**, plus validate full `16 -> 64 -> 32 -> 5` shape assertions!"
};

export default function Topic2() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="input_hidden_output_zones_probe_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
