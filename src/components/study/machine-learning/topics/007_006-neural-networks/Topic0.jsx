import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic0_files/artificial_neuron_linear_ceiling_lab.py?raw";
import noteText from "./topic0_files/topic0_notes.txt?raw";
import questions from "./topic0_files/topic0_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Artificial neuron",
  "badgeCategory": "Atomic Compute Unit • Biological Analogy, Linear Combiner & Nonlinear Gate",
  "heroSummary": "The **Artificial Neuron (`Node / Unit`)** is the single computational brick behind deep learning: accepting inputs `x in R^D`, combining them linearly via learned **weights `w` and bias `b` into pre-activation `z = w^T x + b`**, then applying a smooth **nonlinear activation `a = f(z)`** to fire rich conditional features!",
  "kpis": [
    {
      "label": "Stage 1 (Affine Mix)",
      "value": "z = w^T x + b",
      "sub": "Hyperplane signed score separating R^D"
    },
    {
      "label": "Stage 2 (Gate)",
      "value": "a = f(z)",
      "sub": "ReLU / Sigmoid / Tanh adds curvature!"
    },
    {
      "label": "Parameter Count",
      "value": "D + 1 Scalars",
      "sub": "D input weights + 1 shift bias per neuron"
    },
    {
      "label": "Single Unit Limit",
      "value": "1 Linear Cut Only",
      "sub": "Needs hidden layer to solve non-linear XOR!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Biological Inspiration vs. Exact Mathematical Form of McCulloch-Pitts & Modern Neurons",
      "body": "Biological cortical neurons gather electrical signals across branched **dendrites**, integrate excitation inside the **cell body (`soma`)**, and fire an action pulse along the **axon** once voltage crosses a firing threshold. An artificial neuron abstracts this cleanly into **two vector operations**: **(1) Weighted dot-product plus offset `z = sum(w_i * x_i) + b`**, followed by **(2) Nonlinear scalar map `a = f(z)`**!",
      "bulletPoints": [
        "McCulloch-Pitts (`1943`) used binary weights & rigid step gates; Rosenblatt (`1958` Perceptron) learned weights dynamically; modern neurons swap rigid steps for smooth **ReLU / GELU / Sigmoid**!",
        "Every single artificial neuron acts geometrically as **1 oriented half-space / edge detector** across input space."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why One Artificial Neuron Alone Cannot Solve XOR (`Non-Linearity Requires Composition`)",
      "body": "Look carefully at any single neuron `f(w_1 x_1 + w_2 x_2 + b)`: because activation `f` is monotonic (`Sigmoid` or `ReLU`), its boundary `w_1 x_1 + w_2 x_2 + b = threshold` can ONLY slice space along **ONE straight line (`hyperplane`)**! Classic **XOR (`(0,0)->0, (1,1)->0, (0,1)->1, (1,0)->1`)** separates diagonally—proving single neurons hit a strict linear ceiling overcome solely by chaining multiple neurons together!",
      "bulletPoints": [
        "Switching `f` cleanly (`Identity` -> Linear Regression, `Sigmoid` -> Logistic Regression, `Step` -> Perceptron) shows one neuron IS literally classical ML!",
        "Deep Learning unlocks nonlinear curves ONLY when layers of neurons feed into subsequent neurons."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tracing Signals Cleanly Through Weights, Bias & Activation Inside One Unit",
      "body": "Given input feature column `x = [x_1, ..., x_D]^T`, weights `w = [w_1, ..., w_D]^T`, and scalar bias `b`: first compute dot product `s = w . x`, shift threshold `z = s + b`, then apply activation `a = f(z)`. Across a mini-batch of `B` samples `X (B, D)`, `1` matrix multiply `z = X @ w + b` computes `B` neurons concurrently!",
      "bulletPoints": [
        "Positive weight `w_j > 0` makes neuron **excitatory** for feature `j`; negative weight `w_j < 0` makes it **inhibitory**!",
        "Keeping bias `b` negative (`b = -3.0`) forces strong weighted evidence (`s > 3.0`) before the unit activates."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Matching Single Neuron vs. Multi-Neuron Layer Design to Problem Complexity",
      "body": "Use **one isolated output neuron** (`with Sigmoid or Linear activation`) directly whenever your predictive surface is genuinely **linear (`linearly separable classes or additive trends`)**! Switch immediately to **layers of interacting neurons (`Hidden Layers`)** whenever inputs interact non-linearly (`AND/OR/XOR combos, image shapes, acoustic/text structure`)!",
      "bulletPoints": [
        "Notice: **1 neuron with `D` inputs holds exact parameter count `D + 1`**.",
        "Inspect dead ReLU neurons (`z <= 0` for all samples) during training—adjust bias init or learning rate cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Jury Member Weighing Evidence (`Weights`) Against Skepticism (`Bias`) Before Voting (`f(z)`)",
      "text": "Each witness `x_i` testifies with credibility weight `w_i` (`positive for, negative against`). The juror sums total convincing power `w^T x`, compares against baseline threshold `-b` (`bias`), and issues smooth vote `a = f(z)`!"
    },
    {
      "title": "Single Knife Cut vs. Origami Folding (`1 Neuron = 1 Straight Line`)",
      "text": "One neuron makes strictly ONE clean straight slice across a sheet of paper (`hyperplane`). Combining dozens of neurons folds complex zig-zag regions like XOR and curved spirals!"
    }
  ],
  "comparisonTable": {
    "title": "Historical & Modern Single Neuron Equivances Across Classical ML",
    "headers": [
      "Neuron Config (`1 Unit`)",
      "Linear Sum `z`",
      "Activation `f(z)`",
      "Identical Classical Model"
    ],
    "rows": [
      [
        "**Linear Neuron**",
        "`w^T x + b`",
        "`f(z) = z` (`Identity`)",
        "**Ordinary / Ridge Linear Regression**"
      ],
      [
        "**Sigmoid Neuron**",
        "`w^T x + b`",
        "`sigma(z) = 1/(1+e^-z)`",
        "**Binary Logistic Regression** (`P(y=1|x)`)"
      ],
      [
        "**Perceptron Threshold Unit**",
        "`w^T x + b`",
        "`1 if z >= 0 else 0` (`Step`)",
        "**Rosenblatt Linear Perceptron** (hard non-diff!)"
      ],
      [
        "**Hidden ReLU Unit**",
        "`w^T x + b`",
        "`max(0, z)` (`ReLU`)",
        "**Piecewise-Linear Feature Detector** inside Deep Nets"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Artificial Neuron (Node)",
      "definition": "Fundamental computing unit computing affine combination z = w^T x + b followed by nonlinear activation a = f(z).",
      "relevance": "Composes all modern MLPs, CNNs, and Transformer feedforward blocks."
    },
    {
      "term": "Pre-Activation (Logit z)",
      "definition": "Raw scalar output z = w^T x + b BEFORE applying activation function f.",
      "relevance": "Defines exact signed geometric margin from the neuron's hyperplane boundary."
    },
    {
      "term": "Activation (Post-Activation a)",
      "definition": "Final scalar output a = f(z) emitted forward to downstream layers.",
      "relevance": "Introduces essential non-linearity and bounded/sparse signaling."
    },
    {
      "term": "Linear Separability",
      "definition": "Dataset property where positive and negative classes can be separated by one straight hyperplane w^T x + b = 0.",
      "relevance": "Single neuron ceiling; failed by XOR without hidden units."
    }
  ],
  "studioMode": "neuron",
  "formulas": [
    {
      "name": "Complete Two-Stage Single Artificial Neuron Equation",
      "equation": "z = sum_{i=1}^D w_i * x_i + b = w^T x + b     =>     a = f(z)   (e.g. ReLU(z) = max(0, z) or sigma(z))",
      "note": "Contains strictly **`D` weights + `1` bias = `D + 1` learned scalar parameters** regardless of sample batch size `B`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Equivalence Proof (`Single Sigmoid Neuron == Logistic Classifier`) + XOR Linear Ceiling",
      "title": "Watching 1 Neuron Match Exact Logistic Logits While Failing XOR at 50% Without Hidden Units!",
      "detail": "Training 1 Sigmoid neuron achieves **100% accuracy** cleanly on AND & OR (`linearly separable truth tables`), yet plateaus strictly around **`50–75%` (`impossible line cut!`)** on XOR `[[0,0],[0,1],[1,0],[1,1]] -> [0,1,1,0]`, proving quantitatively why neural networks require multiple layered neurons!",
      "outcome": "Links classical single-unit regression directly to multi-layer deep learning."
    }
  ],
  "pitfalls": [
    "Thinking **1 artificial neuron with nonlinear activation (`Sigmoid/ReLU`) draws curved boundaries** (`false! Monotonic f(z) = c still maps strictly to 1 straight line w^T x + b = f^-1(c)!`).",
    "Forgetting to include bias **`+ b`**, forcing every neuron's separating plane strictly through exact origin `[0, 0, ...]`!",
    "Confusing **bio-realistic spiking synapses** with modern vectorized floating-point tensor nodes (`modern neurons are mathematical linear-nonlinear compositions`)."
  ],
  "bestPractices": [
    "Always conceptualize every neuron cleanly in two labeled steps: **Affine `z = w^T x + b`** -> **Nonlinear `a = f(z)`**.",
    "Count parameters systematically as **`(D + 1)`** per unit (`never omit bias counts!` ).",
    "Use single Sigmoid/Linear units directly as strong baselines before escalating to deeper hidden layers."
  ],
  "hintPrompt": "Suppose an input vector `x = [1.0, -2.0, 0.5]` enters a single neuron with `w = [2.0, 1.0, -4.0]` and `b = +1.5`. Compute `z` carefully—does this neuron fire under **(a) `ReLU(z)`** vs **(b) Hard Step `1 if z >= 0 else 0`**?",
  "diagnosticQuestions": [
    {
      "id": "nn0_q1",
      "scenario": "How many total trainable scalar parameters exist inside ONE artificial neuron accepting D = 12 input features?",
      "options": [
        {
          "label": "A",
          "text": "12 parameters"
        },
        {
          "label": "B",
          "text": "13 parameters (12 input weights + 1 scalar bias b!)"
        },
        {
          "label": "C",
          "text": "24 parameters"
        },
        {
          "label": "D",
          "text": "1 parameter"
        }
      ],
      "correct": "B",
      "explanation": "Every neuron multiplies each of D inputs by 1 weight plus adds 1 scalar bias: D + 1 = 13 total scalars."
    },
    {
      "id": "nn0_q2",
      "scenario": "Why can ONE standalone Sigmoid neuron solve AND and OR truth tables cleanly, yet fails XOR completely?",
      "options": [
        {
          "label": "A",
          "text": "Because Sigmoid outputs only integers"
        },
        {
          "label": "B",
          "text": "Because Sigmoid is monotonic so boundary w^T x + b = 0 stays strictly ONE straight line, whereas XOR requires non-linear / two-line separation!"
        },
        {
          "label": "C",
          "text": "Because weights cannot be negative"
        },
        {
          "label": "D",
          "text": "Because bias works only for AND gates"
        }
      ],
      "correct": "B",
      "explanation": "Any single neuron with monotonic activation cuts R^D with strictly a single hyperplane."
    }
  ],
  "teacherNote": "Prove BOTH foundational properties numerically inside `Topic 0 Lab`: **(1) Exact AND Gate Linear Solution (`100%` by Single Neuron)** vs **(2) Exact Unsolvable XOR Ceiling (`<= 75%` linear ceiling vs `100%` 2-Neuron Composed Gate!)**!"
};

export default function Topic0() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="artificial_neuron_linear_ceiling_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
