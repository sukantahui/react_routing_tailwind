import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic9_files/mlp_practice_5_capstone_lab.py?raw";
import noteText from "./topic9_files/topic9_notes.txt?raw";
import questions from "./topic9_files/topic9_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Practice Problems",
  "badgeCategory": "5 MLP Engineering Drills • Multi-Layer Params, Bottleneck Debug, Loss Math & Scratch Trainer",
  "heroSummary": "**5 Comprehensive Practice Drills Consolidating MLP Mastery**: **(1) Multi-Layer Parameter & Memory (`MB`) Audit (`784-512-256-10`)**, **(2) Manual `2-3-1` Linear->ReLU->Sigmoid Forward Prediction**, **(3) Fused Multi-Class CE + Frobenius L2 Loss Arithmetic**, **(4) Isolating 3 Silent MLP Pipeline Bugs (`Zero Init, Unscaled X, Sum Reduction`)**, and **(5) End-to-End Pure-NumPy 2-Hidden-Layer Concentric-Ring MLP Classifier (`>= 96%` Test Acc with Early Stopping!)**!",
  "kpis": [
    {
      "label": "Problem 1 (Budget)",
      "value": "784-512-256-10 = 535.8k",
      "sub": "Compute exact Params & ~2.04 MB FP32 weight size!"
    },
    {
      "label": "Problem 2 (Forward)",
      "value": "2-3-1 ReLU -> Sig Trace",
      "sub": "Exact hand dot products + Sigmoid prediction"
    },
    {
      "label": "Problem 3 (Objective)",
      "value": "CE + 0.5*lam*sum||W||^2",
      "sub": "Exact combined scalar cost arithmetic!"
    },
    {
      "label": "Problem 4 & 5",
      "value": "Bug Hunt + EarlyStop MLP",
      "sub": "Train 2-Hidden Ring Classifier cleanly to >=96%!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "All 5 Applied MLP Problems Bridging Theory, Hand Arithmetic & Production Debugging",
      "body": "**P1 (Large Architecture Tally)**: `[784, 512, 256, 10]` -> compute Depth, exact weight+bias count (**`535,818`!**), FP32 RAM (`~2.04 MB`), and AdamW training state footprint (`4x ~ 8.18 MB`!). **P2 (`2-3-1` Forward Pass)**: `x = [2.0, 1.0]`, `W1_row = [[1, 0, -1], [-1, 2, 1]], b1 = [0, -1, 1]` -> ReLU -> `w2 = [1, -1, 2], b2 = -1.0` -> Sigmoid! **P3 (Regularized Objective)**: logits `[1.0, 2.0, -1.0]`, true `y = 1`, `||W1||_F^2 = 12, ||W2||_F^2 = 8, lambda = 0.1` -> compute total `J`! **P4 (3 Silent Bugs)**: diagnose AdamW crash / frozen hidden layer / unscaled input trap! **P5 (Full 2-Hidden MLP Trainer)**: build Train/Val/Test standardized pipeline with Early Stopping `.copy()` scoring **`>= 96%` unseen accuracy!**",
      "bulletPoints": [
        "Notice **`AdamW` optimizer state (`weights + grads + 1st moment m + 2nd moment v`) multiplies parameter memory `4x`**—exact reason training big models uses way more GPU VRAM than inference weights alone!",
        "All 5 problems validate identically inside `Topic 9 Lab`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Tracking AdamW `4x` Memory Multipliers & Early Stopping Protects Real Budgets",
      "body": "Engineers constantly underestimate GPU RAM: `'My MLP has 100M parameters -> 400 MB FP32 -> fits easily in 2 GB GPU!'` WRONG! During training you store **Weights (`400 MB`) + Gradients (`400 MB`) + Adam Momentum `m` (`400 MB`) + Adam Variance `v` (`400 MB`) = `1.6 GB` BEFORE counting Batch Activations (`O(B*L*W)`)!** Practicing full memory + objective + validation checkpoint drills builds true deployment judgment.",
      "bulletPoints": [
        "**P2 Exact Answer Check**: `z1 = [2-1+0, 0+2-1, -2+1+1] = [1, 1, 0]` -> `ReLU [1, 1, 0]` -> `z2 = 1(1) - 1(1) + 2(0) - 1.0 = -1.0` -> `Sigmoid(-1.0) = 0.2689` (`Class 0!`).",
        "**P3 Exact Answer Check**: `z - max(z) = [-1, 0, -3]` -> `logsumexp = 2 + ln(e^-1 + 1 + e^-3) = 2 + ln(1.41767) = 2.34901` -> `CE = 2.34901 - 2.0 = 0.34901`; `+ Reg 0.5*0.1*(12+8) = +1.000` -> **`Total J = 1.3490`**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Verification Solutions Across P1 through P5",
      "body": "**P1 Solution**: L1 `784*512+512 = 401,920`, L2 `512*256+256 = 131,328`, L3 `256*10+10 = 2,570` -> Total **`535,818` params** (`Depth 3`, `535,818 * 4 = 2,143,272 bytes = 2.044 MB` weights -> `~8.18 MB` FP32 Adam states!). **P2 Solution**: `z1 = [1.0, 1.0, 0.0]` -> `a1 = [1.0, 1.0, 0.0]` -> `z2 = -1.0` -> **`y_hat = 0.2689` (`Class 0`)**. **P3 Solution**: **`CE = 0.3490`, `L2 = 1.0000`, Total `J = 1.3490`**. **P4 Solution**: Switch zeros -> He init, fit Z-score strictly on Train, swap `reduction='sum'` -> `'mean'`. **P5 Solution**: Full pure-NumPy 2-hidden `[2, 24, 16, 1]` trainer with Validation Early Stop!",
      "bulletPoints": [
        "All hand decimals (`535818, 0.268941, 1.349015`) match `Topic 9 Lab` identically to `10^-12`!",
        "Watch Problem 5 save best validation checkpoint via `.copy()` seamlessly!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Graduating Into Backpropagation Calculus (`Module 007_008`)",
      "body": "With **Topic 9 Practice Problems** completed cleanly, you own every structural building block of Neural Networks & MLPs: architecture math, shape integrity, activations, multi-layer forward caching, Softmax/BCE fused losses, and full end-to-end training hygiene—setting you up cleanly for full **Backpropagation Derivation & Chain Rule Mastery (`007_008`)**!",
      "bulletPoints": [
        "Audit Shapes -> Check Step-0 Loss -> Verify Finite Diffs -> Monitor Validation Early Stop.",
        "Zero mysteries inside modern MLPs!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Full Solo Flight Check Before Jet Backprop Calculus (`007_008`)",
      "text": "Calculating exact payload weight (`535.8k` + Adam `4x`), flying manual instrument coordinates (`0.2689`), scoring objective fuel (`1.3490`), and landing cleanly on unseen Validation runways certifies total forward MLP fluency!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problems 1–5 Complete Answer Ledger",
    "headers": [
      "Problem",
      "Core Exercise",
      "Key Formula Applied",
      "Exact Verified Result"
    ],
    "rows": [
      [
        "**P1: Param + Adam RAM**",
        "`[784, 512, 256, 10]` budget",
        "`sum(n_{l-1}*n_l + n_l)` & `x4x4` bytes",
        "**`535,818` params (`2.04 MB` wt / `8.18 MB` Adam!)**"
      ],
      [
        "**P2: `2-3-1` Trace**",
        "`x=[2,1]`, ReLU -> Sigmoid",
        "`x @ W1 + b1 -> max(0,z) -> sig`",
        "**`z1=[1,1,0], z2=-1.0 -> y_hat = 0.2689`** (`Cls 0`)"
      ],
      [
        "**P3: CE + L2 Total `J`**",
        "`z=[1, 2, -1], y=1`, `sum||W||^2=20, lam=0.1`",
        "`lse(z) - z_1 + 0.5*lam*20`",
        "**`0.3490 + 1.0000 = 1.3490`**!"
      ],
      [
        "**P4: Debug 3 Traps**",
        "Zero init / Leakage / Sum loss",
        "He + Train-ZScore + `reduction='mean'`",
        "Fixes collapse, leak & `B`-explosion!"
      ],
      [
        "**P5: Full Pipeline**",
        "2-Hidden `[2, 24, 16, 1]` Rings",
        "Stratified Split + EarlyStop `.copy()`",
        "**`>= 96%` Unseen Test Accuracy!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "AdamW 4x Memory Footprint",
      "definition": "Storing FP32 Weights + Gradients + First Moment m + Second Moment v requires ~16 bytes per parameter before activations.",
      "relevance": "Critical sizing rule preventing unexpected training OOM errors."
    },
    {
      "term": "Frobenius Objective Decomposition",
      "definition": "Separating total cost J = L_data + L_reg cleanly into prediction accuracy plus Frobenius weight shrinkage.",
      "relevance": "Helps verify prediction error genuinely shrinks during regularized epochs."
    },
    {
      "term": "Early-Stopping Rollback",
      "definition": "Keeping an isolated .copy() weights snapshot tied to lowest Validation Loss to undo late noise overfitting.",
      "relevance": "Essential safeguard across oversized high-capacity MLPs."
    },
    {
      "term": "Binary Logit Symmetry (-1.0 -> 0.2689)",
      "definition": "1 - sigma(+1.0) = 1 - 0.7311 = 0.2689 (~27%).",
      "relevance": "Pairs cleanly with Worked Example Benchmarks for mental verification."
    }
  ],
  "studioMode": "loss",
  "formulas": [
    {
      "name": "AdamW Parameter Training Memory & P3 Regularized Objective Calculation",
      "equation": "TrainRAM_params ~ 16 bytes * P (FP32 Weights+Grads+m+v)   |   P3: J = ln(1 + e^-1 + e^-3) + 0.5*0.1*(12 + 8) = 0.3490 + 1.0000 = 1.3490",
      "note": "Notice **16 bytes * 100M parameters = 1.6 GB** purely for optimizer state vectors (`activations add further B*L*H on top!` )."
    }
  ],
  "caseStudies": [
    {
      "domain": "Complete 5-Problem Capstone Verification (`Topic 9 Lab`)",
      "title": "Validating `535,818` Params, `0.2689` Trace, `1.3490` Regularized CE & `>= 96%` Test Spiral MLP!",
      "detail": "Executing `Topic 9 Lab` verifies P1 (`535,818`, `2.04 MB` vs `8.18 MB`), P2 (`[1, 1, 0] -> -1.0 -> 0.2689`), P3 (`CE=0.3490, Total=1.3490` to `10^-12`), AND trains a complete standardized **Train / Val / Test** `2-24-16-1` MLP with Early-Stopping `.copy()` restoring peak Validation checkpoint hitting **`>= 96%` Unseen Test Accuracy**!",
      "outcome": "Complete end-to-end engineering competence verified programmatically."
    }
  ],
  "pitfalls": [
    "Multiplying only **`4 bytes * Params`** when checking whether an MLP fits on a GPU (`forgets 12 extra bytes/param for grads + Adam m, v + activations!` ).",
    "Forgetting **`0.5`** inside `0.5 * lambda * sum ||W||^2` in P3 (`computes 2.0 instead of 1.0!` ).",
    "Forgetting to restore `best_weights` saved via `.copy()` at end of Validation Early Stopping loop (`deploys overfit final weights instead of peak val!` )."
  ],
  "bestPractices": [
    "Budget **`16 * Params`** + batch activations when sizing GPU VRAM cleanly.",
    "Always inspect **Train, Validation, AND Holdout Test splits separately** with train-only scaling.",
    "Keep all numerical calculations (`535818, 0.2689, 1.3490`) audited step-by-step."
  ],
  "hintPrompt": "In **Problem 1 (`535,818` params -> `8.18 MB` in full FP32 AdamW)**, if an engineer builds a giant **`100-Million` parameter MLP**, roughly how many **Gigabytes (`GB`)** go strictly to FP32 weights + grads + AdamW `m, v` states (`BEFORE batch activations`)?",
  "diagnosticQuestions": [
    {
      "id": "mlp9_q1",
      "scenario": "With raw logits z = [1.0, 2.0, -1.0], true class y = 1, and L2 term 0.5 * 0.1 * (12 + 8) = 1.00, what equals total objective J = CE + L2?",
      "options": [
        {
          "label": "A",
          "text": "0.3490"
        },
        {
          "label": "B",
          "text": "1.3490 (CE = ln(1 + e^-1 + e^-3) = 0.3490 plus L2 = 1.0000!)"
        },
        {
          "label": "C",
          "text": "2.3490"
        },
        {
          "label": "D",
          "text": "1.0000"
        }
      ],
      "correct": "B",
      "explanation": "Max logit z[1]=2.0 equals true class logit, leaving shift gap CE = ln(e^-1 + 1 + e^-3) = 0.349015 + 1.0 = 1.3490."
    },
    {
      "id": "mlp9_q2",
      "scenario": "Why does training a 10M-param FP32 MLP with AdamW require ~160 MB just for model/optimizer states (~4x weights alone)?",
      "options": [
        {
          "label": "A",
          "text": "Python duplicates arrays automatically"
        },
        {
          "label": "B",
          "text": "Because GPU holds Weights (4B) + Gradients (4B) + Adam Momentum m (4B) + Adam Variance v (4B) = 16 bytes per parameter!"
        },
        {
          "label": "C",
          "text": "Because Softmax stores 4 copies"
        },
        {
          "label": "D",
          "text": "Because biases expand quadratically"
        }
      ],
      "correct": "B",
      "explanation": "Adaptive optimizers maintain two state buffers (m, v) alongside weights and gradients."
    }
  ],
  "teacherNote": "Run ALL **5 MLP Capstone Practice Drills (`535,818` Budget + Adam `4x`, `2-3-1` Trace `0.2689`, Regularized CE `1.3490`, Bug Isolation, and Early-Stopping Train/Val/Test `>= 96%` Ring Classifier)** cleanly in `Topic 9 Lab`!"
};

export default function Topic9() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_practice_5_capstone_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
