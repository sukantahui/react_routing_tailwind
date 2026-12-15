import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic0_files/perceptron_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Perceptron concept",
  "badgeCategory": "Foundations • Rosenblatt 1957 Linear Binary Classifier & Threshold Logic",
  "heroSummary": "Introduced by **Frank Rosenblatt (1957)** at the Cornell Aeronautical Laboratory, the **Perceptron** is the foundational supervised **linear binary classifier** and the simplest single-unit artificial neural network: computing a weighted sum `z = w · x + b` and firing `1` or `0` across a flat separating hyperplane.",
  "kpis": [
    {
      "label": "Origin",
      "value": "Rosenblatt 1957",
      "sub": "Mark I hardware neural unit"
    },
    {
      "label": "Core Equation",
      "value": "φ(w · x + b)",
      "sub": "Affine sum + hard step"
    },
    {
      "label": "Task Scope",
      "value": "Binary Linear",
      "sub": "2 classes partitioned by plane"
    },
    {
      "label": "Convergence",
      "value": "Novikoff 1962",
      "sub": "Finite steps if separable"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Exactly Is a Perceptron?",
      "body": "A **Perceptron** is a **single-layer threshold classifier** mapping an input feature vector `x in R^d` to a binary class decision `ŷ in {0, 1}` (or `{-1, +1}`). It first aggregates inputs via learned linear weights (`sum(w_i * x_i) + b`) and passes that net score through a **hard threshold step activation**.",
      "bulletPoints": [
        "Inputs weighted linearly, shifted by bias, then thresholded cleanly.",
        "Forms one flat hyperplane separating feature space into positive vs. negative halves.",
        "Zero hidden layers; foundation of modern multi-layer neural networks (MLPs)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Was the Perceptron Historic in AI & ML?",
      "body": "Unlike static McCulloch-Pitts logic circuits (1943) with fixed hand-crafted thresholds, Rosenblatt equipped the Perceptron with an **automatic iterative error-driven weight learning rule**—proving a machine could learn separating hyperplanes directly from labeled examples.",
      "bulletPoints": [
        "Bridged mathematical logic gates (`AND`, `OR`, `NAND`) and trainable ML.",
        "Novikoff's convergence theorem proved finite convergence on separable data.",
        "Exposed the famous `XOR` limit (1969), motivating multi-layer backpropagation."
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Single Perceptron Computes Decisions",
      "body": "Inference flows cleanly in two deterministic stages: **(1) Linear Pre-Activation**: compute `z = w_1 x_1 + w_2 x_2 + ... + w_d x_d + b`; **(2) Step Decision**: fire `ŷ = 1` whenever `z >= 0` (`weighted evidence overcomes threshold`), else output `0` (or `-1`).",
      "bulletPoints": [
        "Dot product `w · x` measures alignment along normal vector `w`.",
        "Bias `b` shifts the separating plane away from the origin.",
        "Hard threshold gives crisp binary predictions without calibrated probabilities."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When to Choose vs. Avoid a Single Perceptron",
      "body": "Use a single Perceptron conceptually for **elementary linear gate understanding, fast online binary stream updates, or Novikoff convergence proofs**. For noisy real-world tabular data or non-linear boundaries, switch to **Logistic Regression, Linear SVM, or Multi-Layer Perceptrons (MLP)**.",
      "bulletPoints": [
        "Works well when two classes sit cleanly separated by a straight hyperplane.",
        "Never converges cleanly if classes overlap or follow non-linear curves like XOR.",
        "Lacks maximum-margin regularization unless replaced by SVM or Logistic L2."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Jury Deliberation Scale",
      "text": "Each juror (`feature x_i`) speaks with credibility (`weight w_i`). Adding predisposition (`bias b`) gives total conviction score `z`; crossing threshold `0` yields Guilty (`1`) vs. Not Guilty (`0`)."
    },
    {
      "title": "Straight Ruler on a Paper Sheet",
      "text": "Training a 2D Perceptron slides and rotates one rigid ruler (`w1*x1 + w2*x2 + b = 0`) until red dots stay strictly on one side and green dots on the other."
    }
  ],
  "comparisonTable": {
    "title": "McCulloch-Pitts Neuron (1943) vs. Rosenblatt Perceptron (1957) vs. Modern MLP Layer",
    "headers": [
      "Dimension",
      "McCulloch-Pitts (1943)",
      "Rosenblatt Perceptron (1957)",
      "Modern Dense MLP Unit"
    ],
    "rows": [
      [
        "Inputs & Weights",
        "Binary inputs, uniform fixed weights (+/-1)",
        "Real-valued inputs, continuous learned weights",
        "Real inputs, continuous weights"
      ],
      [
        "Training Rule",
        "None (hand-wired boolean logic)",
        "Mistake-driven online update `w += η e x`",
        "Gradient descent / Backprop (`Adam`, `SGD`)"
      ],
      [
        "Activation",
        "Hard step threshold `θ`",
        "Hard step (`{0,1}` or `{-1,+1}`)",
        "Smooth differentiable (`ReLU`, `GELU`, `Sigmoid`)"
      ],
      [
        "Capabilities",
        "Separable boolean logic only",
        "Any linearly separable hyperplane",
        "Universal non-linear function approximator"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Perceptron",
      "definition": "Single-layer linear binary threshold classifier computing `φ(w·x + b)`.",
      "relevance": "Atom of neural networks."
    },
    {
      "term": "Linear Classifier",
      "definition": "Model whose decision boundary `w·x + b = 0` is a flat affine hyperplane.",
      "relevance": "Defines Perceptron capacity."
    },
    {
      "term": "Pre-Activation (`z`)",
      "definition": "Scalar affine combination `sum(w_i x_i) + b` prior to activation.",
      "relevance": "Determines which side of plane `x` sits on."
    },
    {
      "term": "Mistake-Driven Learning",
      "definition": "Updating parameters ONLY when predicted class `ŷ` disagrees with true label `y`.",
      "relevance": "Core principle of Rosenblatt rule."
    },
    {
      "term": "Boolean Gate",
      "definition": "Elementary 2-bit truth function (`AND`, `OR`, `NAND`, `XOR`).",
      "relevance": "Classic benchmark of linear separability."
    },
    {
      "term": "Hyperplane",
      "definition": "Flat `(d-1)`-dimensional subspace dividing `R^d` into two half-spaces.",
      "relevance": "Geometric decision surface."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Canonical Perceptron Model",
      "equation": "z = w^T x + b = sum_{i=1}^d w_i x_i + b   |   y_hat = 1 if z >= 0 else 0",
      "note": "Separates `R^d` along hyperplane `w^T x + b = 0`."
    },
    {
      "name": "Equivalent Threshold Convention",
      "equation": "sum(w_i x_i) >= theta  <==>  sum(w_i x_i) + (-theta) >= 0   (so b = -theta)",
      "note": "Threshold `theta` equals negative bias `-b` cleanly."
    }
  ],
  "caseStudies": [
    {
      "domain": "Hardware Logic & Circuit Emulation",
      "title": "Learning AND, OR & NAND Gates Directly from Truth Tables",
      "detail": "Truth-table corners `(0,0),(0,1),(1,0),(1,1)` for `AND`, `OR`, and `NAND` permit clean straight-line cuts with `0` training errors.",
      "outcome": "Single Perceptron achieves 4/4 (100%) accuracy on AND, OR, NOR, NAND."
    },
    {
      "domain": "Early Optical Pattern Recognition (Mark I 1957)",
      "title": "20x20 Cadmium-Sulfide Photocells Classifying Printed Letters",
      "detail": "Mark I wired 400 image sensors to motorized potentiometer weights updated via error current pulses.",
      "outcome": "Demonstrated first trainable hardware computer vision unit."
    }
  ],
  "pitfalls": [
    "Thinking a single Perceptron learns probability scores—hard step outputs `0/1` have no continuous confidence gradient.",
    "Confusing Perceptron (`error-driven step update`) with Logistic Regression (`continuous log-loss gradient descent`).",
    "Assuming one Perceptron solves `XOR` or curved circles without extra hidden layers or polynomial features."
  ],
  "bestPractices": [
    "Always verify linear separability expectations before expecting error-free Perceptron convergence.",
    "Keep `max_iter` bounded and track mistakes per epoch cleanly so non-separable data never loops forever.",
    "Standardize input features so gradient-scaled updates stay balanced across coordinates."
  ],
  "hintPrompt": "Can `w = [1, 1], b = -1.5` solve BOTH `AND` `(0,0)->0, (0,1)->0, (1,0)->0, (1,1)->1` AND `OR` without changing `b`? Try dragging `b` in the Gate Studio above!",
  "diagnosticQuestions": [
    {
      "id": "perc0_q1",
      "scenario": "Which fundamental mathematical limitation restricts any single-layer Perceptron regardless of dataset size?",
      "options": [
        {
          "label": "A",
          "text": "Can represent ONLY linearly separable half-space boundaries"
        },
        {
          "label": "B",
          "text": "Requires strictly positive weights `w_i > 0`"
        },
        {
          "label": "C",
          "text": "Cannot handle continuous floating-point inputs"
        },
        {
          "label": "D",
          "text": "Must always output real probabilities inside `(0, 1)`"
        }
      ],
      "correct": "A",
      "explanation": "Because `z = w·x + b` is strictly affine in `x`, `z = 0` is always a single flat hyperplane."
    },
    {
      "id": "perc0_q2",
      "scenario": "In Rosenblatt's Perceptron with `sum(w_i x_i) >= theta`, how does threshold `theta` convert into modern bias `b`?",
      "options": [
        {
          "label": "A",
          "text": "`b = -theta`"
        },
        {
          "label": "B",
          "text": "`b = theta^2`"
        },
        {
          "label": "C",
          "text": "`b = 1 / theta`"
        },
        {
          "label": "D",
          "text": "`b = theta + 1`"
        }
      ],
      "correct": "A",
      "explanation": "`w·x >= theta` rearranges identically to `w·x - theta >= 0`, hence `b = -theta`."
    }
  ],
  "labFileName": "perceptron_concept_lab.py",
  "teacherNote": "Treat the Perceptron as the **hydrogen atom of Deep Learning**: understand its affine geometry `w·x + b = 0`, step activation, and linear limit completely—every deep network layer simply stacks transformed perceptrons with smooth activations!"
};

export default function Topic0() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
