import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic7_files/batch_gradient_descent_monotonic_lab.py?raw";
import noteText from "./topic7_files/topic7_notes.txt?raw";
import questions from "./topic7_files/topic7_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Batch gradient descent",
  "badgeCategory": "Full-Dataset Deterministic Optimizer • Exact Gradient & Smooth Monotonic Curves",
  "heroSummary": "**Batch Gradient Descent (`BGD`, `B = N`)** scans **EVERY training example `i = 1..N` (`full matrix multiply X^T e / N`)** before performing a SINGLE parameter update—delivering **zero sampling variance**, **rock-steady smooth monotonic convergence (`with valid eta <= 1/L`)**, and **trivial stopping checks**, at the steep cost of **`O(N * P)` work per single step**!",
  "kpis": [
    {
      "label": "Batch Size",
      "value": "B = N (100% Data)",
      "sub": "Exact empirical risk gradient every step"
    },
    {
      "label": "Per-Epoch Updates",
      "value": "Exactly 1 Update!",
      "sub": "Slow wall-clock convergence on massive N"
    },
    {
      "label": "Gradient Noise",
      "value": "Zero (Deterministic)",
      "sub": "Zero variance jitter near global minimum"
    },
    {
      "label": "Memory Requirement",
      "value": "Entire X in RAM/VRAM",
      "sub": "Fails when N = 100M+ rows / GPUs overflow"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Computing Exact Full-Dataset Empirical Risk Gradient Every Iteration",
      "body": "True training objective averages loss over all `N` examples: **`J(w) = (1/N) * sum_{i=1}^N L(w; x^(i), y^(i))`**. Batch Gradient Descent evaluates **this exact sum literally (`B = N`)** before subtracting `-eta * grad J(w)`. Every step moves down the **true full-sample empirical surface** with zero sampling bias or random shuffle noise.",
      "bulletPoints": [
        "Given identical initial `w^(0)` and `eta`, **every re-run follows 100% deterministic identical coordinates**!",
        "Under convexity + `eta <= 1/L`, **training loss drops monotonically EVERY SINGLE STEP (`J^(t+1) <= J^(t)`)**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why BGD Becomes Painfully Slow on Large Real-World Datasets (`N > 100,000`)",
      "body": "Suppose ImageNet holds **`N = 1,280,000` high-res images**. Running full forward+backward passes over all 1.28M images just to move weights **ONE tiny fraction of a millimeter** wastes enormous redundant computation (`images 500,001..1,280,000 largely duplicate gradient estimate already clear after first 128 images!`). Moreover, datasets spanning Terabytes **cannot fit inside single GPU VRAM simultaneously**!",
      "bulletPoints": [
        "While BGD takes **`1` giant clean step**, Mini-Batch (`B = 128`) takes **`10,000` fast directional steps** in the exact same Epoch!",
        "**Noisy High-D Saddle Trap**: Zero-noise exact BGD can decelerate catastrophically near flat saddle plateaus without stochastic kick!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Implementation Pattern: Single Vectorized Matrix Sweep per Step",
      "body": "In small/medium vectorized problems (`N <= 50,000` tabular rows), full BGD needs ZERO inner batch loops or data shuffling! Modern **Quasi-Newton solvers (`L-BFGS`, `Conjugate Gradient` in scikit-learn LogisticRegression)** exploit full-batch zero-noise exact gradients to build curvature approximations and smash convex optimum in `< 30` passes.",
      "bulletPoints": [
        "Can decay `eta` safely using **Exact Line Search (`Backtracking Armijo`)** ONLY because true `J(w)` is noise-free!",
        "Zero variance near `w*` hits exact machine precision (`||grad|| < 1e-10`), whereas constant-`eta` SGD hovers around `w*`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where Full Batch Gradient Descent Remains the Right Engineering Choice",
      "body": "Use **Batch Gradient Descent (`or L-BFGS on full batch`)** whenever **(1) Your entire dataset fits comfortably in RAM (`N <= 50k`)**, **(2) You want exact convex optimization reproducibility (`Logistic / Linear / Ridge`)**, or **(3) Fine-tuning deterministic physics/PINN/tabular models** where stochastic variance obscures subtle accuracy gains.",
      "bulletPoints": [
        "Never confuse Keras/PyTorch term **`batch_size` (`mini-batch!`)** with classical textbook **Batch Gradient Descent (`full N!`)**!",
        "Huge hidden `O(N)` memory overhead makes BGD impractical for CNNs, Vision, and LLMs."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Polling All 10 Million Citizens Before Stepping 1 Foot (`Full BGD`)",
      "text": "You get the mathematically exact consensus direction (`0` sampling error!)—but surveying 10,000,000 people between every single footstep means you barely travel ten feet all year while a mini-batch surveyor (`polling 256 random citizens`) sprints across the country!"
    },
    {
      "title": "Smooth Ice Skater Carving Straight Into the Valley Bottom",
      "text": "Because every sample votes on every single step, BGD glides along a rock-solid jitter-free curve straight to exact machine zero `grad == 0`, unlike jittery zig-zagging SGD."
    }
  ],
  "comparisonTable": {
    "title": "Batch Gradient Descent Tradeoff Ledger (`B = N`)",
    "headers": [
      "Dimension",
      "Full Batch GD (`B = N`)",
      "Operational Meaning"
    ],
    "rows": [
      [
        "**Updates per Epoch**",
        "`1` exact update",
        "Extremely sample-redundant on massive `N`"
      ],
      [
        "**Gradient Variance**",
        "`0` (exact empirical `grad J`)",
        "Guaranteed monotonic descent on convex `J` (`eta <= 1/L`)"
      ],
      [
        "**Final Precision Near `w*`**",
        "Machine precision (`1e-12`)",
        "Does not jitter indefinitely in neighborhood ball"
      ],
      [
        "**Hardware Memory Demand**",
        "`O(N * Act)` full activations",
        "Out-Of-Memory crash on images/text/large datasets"
      ],
      [
        "**Saddle Point Vulnerability**",
        "High (no stochastic noise kick)",
        "Can crawl painfully slow along exact saddle symmetry"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Batch Gradient Descent (BGD)",
      "definition": "Optimization variant summing gradients across all N training samples before executing one weight update.",
      "relevance": "Zero gradient noise and monotonic convex curves, but O(N) compute/memory per step."
    },
    {
      "term": "Empirical Risk",
      "definition": "Average training loss (1/N) * sum L_i(w) computed across the entire dataset.",
      "relevance": "BGD minimizes exact empirical risk directly without sampling variance."
    },
    {
      "term": "Backtracking Line Search",
      "definition": "Halving step size eta repeatedly within an iteration until deterministic objective J(w_new) strictly decreases.",
      "relevance": "Reliable strictly in low/zero-noise Batch optimization settings."
    },
    {
      "term": "Terminology Trap ('Batch' in Keras/PyTorch)",
      "definition": "Deep learning libraries say 'batch_size=32' to mean MINI-batch size 32, NOT full-dataset B=N!",
      "relevance": "Crucial exam & interview distinction between BGD (B=N) and Mini-Batch GD (B<<N)."
    }
  ],
  "studioMode": "batches",
  "formulas": [
    {
      "name": "Full Batch Gradient Descent Update Over All N Examples",
      "equation": "w^(t+1) = w^(t) - (eta / N) * sum_{i=1}^N grad_w L(w^(t); x^(i), y^(i))",
      "note": "Requires 1 complete dataset pass (`1 Epoch`) just to produce **`1` single parameter vector shift**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Monotonic Convergence & Line-Search Precision (`N = 200` Convex Ridge)",
      "title": "Full Batch GD Reaching `||grad|| < 1e-8` Monotonically Without Any Random Jitter",
      "detail": "On strictly convex quadratic Regression (`N = 200`, `kappa ~ 3`), Full Batch GD lowers cost `J^(t)` on **100% of iterations** (`zero upward spikes!`), crossing `||grad|| < 1e-8` smoothly, whereas constant-`eta` SGD bounces inside a noisy variance floor around `w*`.",
      "outcome": "Illustrates exact mathematical stability when full data fits easily in memory."
    }
  ],
  "pitfalls": [
    "Confusing textbook **Batch Gradient Descent (`B = N`)** with PyTorch/Keras **`batch_size=64` (`Mini-Batch!`)**.",
    "Attempting full BGD on **`N = 1,000,000` neural images** (`OOM crash + 100x slower early learning!`).",
    "Running **fixed step `BGD` across symmetrical saddle ridges** where zero noise stalls escape."
  ],
  "bestPractices": [
    "Reserve Full Batch optimization (`L-BFGS / CG / BGD`) for compact datasets fitting cleanly in RAM (`N <= 50k`).",
    "Expect **100% monotonic loss drops** on convex BGD (`if loss rises at all, eta > 2/L or gradient bug exists!`).",
    "Use exact deterministic BGD runs as a debugging baseline (`if BGD can't overfit 20 samples, model code is broken!`)."
  ],
  "hintPrompt": "Your dataset holds `N = 500,000` samples. Training `10` epochs with **Batch Gradient Descent (`B = N`)** executes ONLY how many total weight updates? Compare that against **Mini-Batch (`B = 100`)** over the exact same `10` epochs!",
  "diagnosticQuestions": [
    {
      "id": "gd7_q1",
      "scenario": "With N = 100,000 training rows and 50 epochs, how many total parameter weight updates does true Batch Gradient Descent perform?",
      "options": [
        {
          "label": "A",
          "text": "50 weight updates total (1 exact full-data update per epoch!)"
        },
        {
          "label": "B",
          "text": "5,000,000 weight updates"
        },
        {
          "label": "C",
          "text": "50,000 weight updates"
        },
        {
          "label": "D",
          "text": "100,000 weight updates"
        }
      ],
      "correct": "A",
      "explanation": "True Batch GD averages all N samples before making exactly 1 update per epoch -> 50 epochs * 1 = 50 updates!"
    },
    {
      "id": "gd7_q2",
      "scenario": "What distinguishes Full Batch GD's loss trajectory near the global optimum compared to fixed-eta SGD?",
      "options": [
        {
          "label": "A",
          "text": "Full Batch GD bounces noisily around the minimum forever"
        },
        {
          "label": "B",
          "text": "Full Batch GD approaches exact zero gradient smoothly and monotonically without variance jitter!"
        },
        {
          "label": "C",
          "text": "Full Batch GD diverges near zero gradient"
        },
        {
          "label": "D",
          "text": "Full Batch GD requires GPU tensor cores to run"
        }
      ],
      "correct": "B",
      "explanation": "Zero sampling variance allows Batch GD to settle arbitrarily close to exact stationary minimum grad=0."
    }
  ],
  "teacherNote": "Demonstrate **100% Monotonic Loss Descent + Exact Deterministic Reproducibility (`0` Variance)** reaching **`||grad|| < 1e-8`** on Full Batch GD (`B = N`) inside `Topic 7 Lab`!"
};

export default function Topic7() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="batch_gradient_descent_monotonic_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
