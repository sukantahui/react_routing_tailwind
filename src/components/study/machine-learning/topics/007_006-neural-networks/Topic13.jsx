import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic13_files/practice_problems_5_nn_capstone_lab.py?raw";
import noteText from "./topic13_files/topic13_notes.txt?raw";
import questions from "./topic13_files/topic13_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Practice Problems",
  "badgeCategory": "5 Applied Design & Trace Challenges • Shapes, Param Counts, Multi-Class, Regression & XOR Scratch",
  "heroSummary": "**5 Comprehensive Practice Problems Consolidating All Module Concepts**: tackling **(1) Architecture Width & Parameter Counting (`32-64-16-5`)**, **(2) Shape-Debug Matrix Fix (`catching Row/Col transpose crashes`)**, **(3) Multi-Class `3`-Logit Softmax Forward Trace (`[2.0, 1.0, 0.0]`)**, **(4) Diagnosing Sigmoid-Regression & Zero-Init Bugs**, and **(5) Building & Training a Pure-NumPy XOR 2-2-1 MLP to `100%` Accuracy!**",
  "kpis": [
    {
      "label": "Problem 1 (Params)",
      "value": "32-64-16-5 = 3,237",
      "sub": "Depth = 3 | Weights + Biases verified exact!"
    },
    {
      "label": "Problem 2 (Shapes)",
      "value": "(B, D) @ (D, H) + (H,)",
      "sub": "Eliminate matmul dimension mismatch bugs"
    },
    {
      "label": "Problem 3 (Softmax)",
      "value": "Logits [2, 1, 0] -> Probs",
      "sub": "[0.6652, 0.2447, 0.0900] sums strictly to 1.0!"
    },
    {
      "label": "Problem 4 & 5",
      "value": "Debug + Live XOR 100%",
      "sub": "Train 2-2-1 ReLU/Tanh net in pure NumPy!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "5 Realistic Exam & Engineering Drills Covering Every Neural Foundation",
      "body": "**Problem 1 (Architecture Audit)**: Blueprint **`32 -> 64 -> 16 -> 5`**—determine depth (`3`), exact weight count (`3,152`), bias count (`85`), and total parameters (`3,237`). **Problem 2 (Matrix Bug Fix)**: Fix broken batch multiply where `X (16, 10)` collides with `W_col (20, 10)` (`fix via X @ W_col.T`!). **Problem 3 (3-Class Softmax Trace)**: Compute exact probabilities for logits `[2.0, 1.0, 0.0]` (`-> [0.6652, 0.2447, 0.0900]`). **Problem 4 (Bug Isolation)**: Spot why Sigmoid regression fails `y = 18.5` AND why all-zero hidden weights plateau! **Problem 5 (Scratch XOR Trainer)**: Train a `2 -> 4 -> 1` ReLU/Tanh network from scratch in NumPy hitting **`100%` XOR accuracy!**",
      "bulletPoints": [
        "Every drill includes explicit hand formula reasoning PLUS automated NumPy verification.",
        "Notice Problem 3's exact ratios (`e^2 : e^1 : e^0 = 7.389 : 2.718 : 1.000`, sum `11.107`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Building One Scratch 2-Layer XOR Solver Locks Understanding Permanently",
      "body": "Calling `model.fit()` hides weights, biases, forward dot products, activations, output losses, and backward updates! Coding a **25-line pure-NumPy 2-Layer XOR solver (`Forward -> BCE Loss -> Chain-Rule Deltas -> Simultaneous Weight Update`)** forces every module concept (`Topics 0–12`) to work harmoniously together right before your eyes!",
      "bulletPoints": [
        "Verify `Zero-Init Symmetry` failure AND `No-ReLU Linear` failure on the exact same XOR grid for instant contrast.",
        "Inspect final learned XOR hidden coordinates (`showing how Layer 1 literally maps [0,0], [0,1], [1,0], [1,1] into linearly separable points!` )."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Worked Solution Keys for Problems 1–5 Clearly Verified",
      "body": "**P1 Key**: Layer 1 `32*64+64=2112`; Layer 2 `64*16+16=1040`; Layer 3 `16*5+5=85` -> **`Total = 3,237` (`Depth 3`)**! **P2 Key**: `X (16, 10) @ W_col.T (10, 20) + b (20,) -> (16, 20)`. **P3 Key (`Softmax [2, 1, 0]`)**: `exp([2, 1, 0]) = [7.3891, 2.7183, 1.0000]`, sum `11.1073`, dividing gives **`[0.6652, 0.2447, 0.0900]`** (`Class 0 wins at 66.5%!`). **P4 Key**: Replace Sigmoid head with `Identity Linear` for continuous `y = 18.5`, replace `np.zeros` hidden init with He/Xavier random! **P5 Key**: `2-4-1` Tanh/ReLU trainer learns `100%` XOR (`BCE < 0.05`) in `<= 1,000` steps!",
      "bulletPoints": [
        "Verify P3 numerically using shifted trick `exp([0, -1, -2]) = [1.0000, 0.3679, 0.1353]` -> sum `1.5032` -> `[0.6652, 0.2447, 0.0900]` (`identical ratio without large exponentials!` ).",
        "Run all 5 capstone checks in `Topic 13 Lab`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Transitioning Cleanly From Single-Layer Foundations Straight Into Deep MLPs & Backprop",
      "body": "Mastering **Practice Problems 1–5** finishes Module `007_006` (`Introduction to Neural Networks`) with rock-solid readiness for **`007_007: Multilayer Perceptron`** and Backpropagation—because once you trace shapes `(B, D) @ (D, H)`, forward caches `Z, A`, nonlinear ReLU gates, and canonical output losses cleanly by hand, backward chain-rule gradients follow straight naturally!",
      "bulletPoints": [
        "Always debug shapes before math (`assert shape` at every stage).",
        "Keep hand-trace drills sharp cleanly alongside automated Python labs."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Five-Event Decathlon Proving Full Neural Literacy Before Scaling Deeper",
      "text": "Counting parameters (`P1`), aligning matrices (`P2`), calibrating Softmax (`P3`), isolating classic bugs (`P4`), and wiring an end-to-end XOR net (`P5`) exercises every single forward neural muscle!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problems 1–5 Solution Verification Ledger",
    "headers": [
      "Problem",
      "Challenge Prompt",
      "Solution Principle",
      "Exact Verified Output"
    ],
    "rows": [
      [
        "**P1: Architecture Tally**",
        "`[32, 64, 16, 5]` depth & params?",
        "`sum(n_{l-1}*n_l + n_l)`",
        "**Depth = 3, Params = `3,237`** (`3152 W + 85 b`)"
      ],
      [
        "**P2: Matmul Transpose Fix**",
        "`X(16,10)` fails against `W(20,10)`",
        "Transpose PyTorch-style weight `X @ W.T`",
        "Valid output shape **`(16, 20)`** cleanly!"
      ],
      [
        "**P3: Softmax `[2, 1, 0]`**",
        "Manual 3-class probabilities?",
        "`exp(z - max) / sum exp(z - max)`",
        "**`[0.6652, 0.2447, 0.0900]`** (`sum = 1.0`)"
      ],
      [
        "**P4: Two Broken Bugs**",
        "Output `<=1` on `y=18.5` & frozen hidden?",
        "Identity Reg head + Random He/Xavier init",
        "Fits unbounded continuous + breaks symmetry"
      ],
      [
        "**P5: Pure-NumPy XOR**",
        "Train `[[0,0],[0,1],[1,0],[1,1]]` -> `[0,1,1,0]`",
        "Hidden Tanh/ReLU + Sigmoid BCE loop",
        "**`100.0%` XOR Acc, BCE < 0.05**!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Shifted Softmax Arithmetic",
      "definition": "Subtracting max logit first ([0, -1, -2]) before exponentiating for safe accurate mental & float probability ratios.",
      "relevance": "Prevents overflow and simplifies mental approximations cleanly."
    },
    {
      "term": "PyTorch Transpose Layout (N_out, N_in)",
      "definition": "Storing weight matrices transposed internally so batches multiply via X @ W.T + b.",
      "relevance": "Must track carefully when converting NumPy/textbook weights across frameworks."
    },
    {
      "term": "Hidden Latent Separation",
      "definition": "Internal Layer-1 activations separating diagonal XOR inputs cleanly onto linearly separable sides for Layer-2 output.",
      "relevance": "Core visual proof of multi-layer representation learning."
    },
    {
      "term": "End-to-End Smoke Trainer",
      "definition": "Compact 20-line pure-NumPy network trained cleanly on synthetic XOR/rings verifying forward+backprop wiring.",
      "relevance": "Confirms complete grasp of forward passes paired with gradient updates."
    }
  ],
  "studioMode": "prediction",
  "formulas": [
    {
      "name": "Shifted Exact 3-Class Softmax Ratio Shortcut (`[2.0, 1.0, 0.0]`)",
      "equation": "z - 2 = [0, -1, -2]   =>   exp = [1.0000, 0.3679, 0.1353]  (sum = 1.5032)   =>   p = [0.6652, 0.2447, 0.0900]",
      "note": "Remember **`e^-1 ~ 0.368`**, **`e^-2 ~ 0.135`** — quick mental checks solve Softmax problems effortlessly without overflowing floats!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Complete 5-Problem Capstone Script (`Topic 13 Lab`) Verified in Pure NumPy",
      "title": "Solving Architecture Counting, Transpose Fix, Softmax Ratios & 100% Pure-NumPy XOR Together!",
      "detail": "Running `Topic 13 Lab` confirms exact param count `3,237`, shape `(16, 20)` transpose alignment, Softmax `[0.6652, 0.2447, 0.0900]` to `10^-12`, AND trains a random-initialized `2-4-1` Tanh->Sigmoid network cleanly on XOR down below `BCE < 0.05` hitting **`100%` Accuracy** (`proving hidden representation flips linear space!`).",
      "outcome": "Bridges Introduction to Neural Networks seamlessly into Multilayer Perceptrons."
    }
  ],
  "pitfalls": [
    "Summing `[32*64, 64*16, 16*5] = 3,152` and forgetting **`+ 64 + 16 + 5 = +85` biases** (`missing 3,237`)!",
    "Assuming Softmax outputs `[0.67, 0.33, 0.00]` linearly proportionally (`it grows EXPONENTIALLY e^2 : e^1 : e^0, NOT linearly!` ).",
    "Forgetting to compute `grad_Z1` element-wise times activation derivative `(1 - A1**2)` or `(Z1 > 0)` in custom XOR trainers."
  ],
  "bestPractices": [
    "Check Input/Output layer dimensions explicitly before writing weight dot products.",
    "Double check `sum(p) == 1.0000` cleanly after finishing any Softmax hand trace.",
    "Always pair Forward architecture intuition seamlessly with activation derivatives ready for Backprop."
  ],
  "hintPrompt": "In **Practice Problem 3 (`Softmax [2.0, 1.0, 0.0]`)**, suppose someone scales all 3 logits cleanly by `10x` -> **`[20.0, 10.0, 0.0]`** (`equivalent to Temperature T = 0.1`!). Does winning Class `0` change, and what happens cleanly to Class `0`'s probability `0.6652 -> ?`",
  "diagnosticQuestions": [
    {
      "id": "nn13_q1",
      "scenario": "Calculate total trainable parameters (weights + biases) and depth for dense architecture [32, 64, 16, 5]:",
      "options": [
        {
          "label": "A",
          "text": "Depth 4, 3,152 parameters"
        },
        {
          "label": "B",
          "text": "Depth 3, 3,237 parameters (2,112 + 1,040 + 85)!"
        },
        {
          "label": "C",
          "text": "Depth 3, 3,152 parameters"
        },
        {
          "label": "D",
          "text": "Depth 2, 3,237 parameters"
        }
      ],
      "correct": "B",
      "explanation": "Three compute layers: (32*64+64) + (64*16+16) + (16*5+5) = 2112 + 1040 + 85 = 3,237 total."
    },
    {
      "id": "nn13_q2",
      "scenario": "For logits z = [2.0, 1.0, 0.0], what approximate probability assigns to Class 0 under Softmax?",
      "options": [
        {
          "label": "A",
          "text": "0.3333"
        },
        {
          "label": "B",
          "text": "0.6652 (e^0 / (e^0 + e^-1 + e^-2) = 1 / 1.5032 = 0.6652!)"
        },
        {
          "label": "C",
          "text": "0.5000"
        },
        {
          "label": "D",
          "text": "0.8808"
        }
      ],
      "correct": "B",
      "explanation": "Exponentials scale non-linearly: 1.0 / (1.0 + 0.3679 + 0.1353) = 0.6652."
    }
  ],
  "teacherNote": "Verify ALL **5 Practice Problems (`Params 3,237`, `Transpose Shape (16,20)`, `Softmax [0.6652, 0.2447, 0.0900]`, `Temperature T=0.1 Sharpening`, and `100% Pure-NumPy XOR`)** cleanly inside `Topic 13 Lab`!"
};

export default function Topic13() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="practice_problems_5_nn_capstone_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
