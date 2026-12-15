import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic7_files/forward_prop_batch_cache_dropout_lab.py?raw";
import noteText from "./topic7_files/topic7_notes.txt?raw";
import questions from "./topic7_files/topic7_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Forward propagation",
  "badgeCategory": "Signal Dataflow • Layer-by-Layer Sweep, Activation Caching & Train vs Inference Modes",
  "heroSummary": "**Forward Propagation (`Forward Pass`)** sweeps input signals sequentially from Input -> Layer 1 -> ... -> Output via **`z^(l) = A^(l-1) W^(l) + b^(l)`** and **`A^(l) = f^(l)(z^(l))`**—emitting predictions **AND caching intermediate tensors `(Z^(l), A^(l))`** during training so **Backpropagation** can compute gradients rapidly!",
  "kpis": [
    {
      "label": "Per-Layer Recurrence",
      "value": "Z = A_prev@W + b",
      "sub": "Followed immediately by A = f(Z)"
    },
    {
      "label": "Training Extra Step",
      "value": "Cache Z^(l), A^(l)",
      "sub": "Saved activations multiply VRAM ~ O(B*L*W)!"
    },
    {
      "label": "Inference Speed Mode",
      "value": "no_grad + model.eval()",
      "sub": "Drops cache & Dropout -> blazing RAM savings!"
    },
    {
      "label": "Vector Complexity",
      "value": "O(B * sum n_{l-1}n_l)",
      "sub": "Processes B samples concurrently via BLAS!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Computational Cascade From Input `A^(0) = X` Straight to Output `y_hat = A^(L)`",
      "body": "Starting from input tensor **`A^(0) = X`** (`shape (B, n_0)`), Forward Propagation loops cleanly over parameterized layers **`l = 1..L`**: each layer computes affine logits **`Z^(l) = A^(l-1) @ W^(l) + b^(l)`** (`matrix-matrix multiply + bias broadcast`), applies nonlinear activation **`A^(l) = f^(l)(Z^(l))`**, and hands `A^(l)` onward until `A^(L) = y_hat` emerges cleanly at the terminal head!",
      "bulletPoints": [
        "During **Training**, every intermediate tensor `(Z^(l), A^(l-1))` sits stored inside memory (`Forward Cache`) awaiting backward chain-rule reuse!",
        "During **Inference / Evaluation**, intermediate activations get discarded immediately on the fly (`zero cache RAM overhead!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Inference Runs `5–10x` Leaner in RAM Than Training Forward Passes (`Activation Cache`)",
      "body": "Beginners wonder why serving a 7B LLM uses `14 GB` yet *training* it crashes `80 GB` GPUs! Inside a **Training Forward Pass**, holding every layer's intermediate activations `Z^(l), A^(l)` across batch `B` creates huge **`O(B * Depth * Width)` activation memory** (`far exceeding weights!` ). Turning on **`no_grad()` + `eval()`** disables caching AND switches **Dropout (`100% neurons active, 0 random masking`)** + **BatchNorm (`frozen running stats instead of batch jitter`)** cleanly!",
      "bulletPoints": [
        "Forgetting **`model.eval()` during inference** leaves Dropout silencing 50% of neurons randomly and BatchNorm breaking single-sample `B=1` test runs!",
        "Forgetting **`torch.no_grad()` during validation** leaks gigabytes caching useless validation graphs."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Batch Vectorization Speed: Turning Serial Loops Into Single GEMM Passes",
      "body": "Never loop sample-by-sample `for sample in batch:` through layers! Stacking `B = 64` examples vertically into `(64, D)` executes `Z = X @ W + b` (`Matrix-Matrix GEMM`) **30–100x faster** across parallel CPU AVX / GPU Tensor Cores, keeping cache-friendly contiguous memory access.",
      "bulletPoints": [
        "**Activation Gradient Checkpointing** bridges giant models on tight VRAM: deliberately drops `Forward Cache` at most layers, recomputing forward segments quickly during backward pass!",
        "Verify layer dimensions at every step: `(B, n_{l-1}) @ (n_{l-1}, n_l) + (1, n_l) -> (B, n_l)`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Auditing Forward Signals Early Before Launching Expensive Optimization",
      "body": "Trace **1 single Forward Pass** right after constructing ANY new network to print **(1) Every layer's shape**, **(2) Activation `mean` and `std`** (`confirming He/Xavier initialization kept signals near ~0.5..1.5 rather than shrinking to 1e-8 or blowing to 1e+8!`), and **(3) Baseline Step-0 Loss (`e.g. -ln(1/K)` for random balanced K-class logits!)**.",
      "bulletPoints": [
        "If Step-0 Forward Pass on 10 balanced classes does NOT print Cross-Entropy near **`~ln(10) = 2.3026`**, suspect wrong output activation or mis-scaled inputs immediately!",
        "Keep forward pass logic strictly deterministic inside `.eval()`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Bucket-Brigade Assembly Conveyor Belt (`Data Flowing Forward + Receipt Slips Cached`)",
      "text": "Each workstation (`Layer l`) transforms inputs (`Z = A@W+b`, `a = f(Z)`) and passes finished pieces downstream. During **Training**, workers clip carbon-copy receipts (`Forward Cache`) onto clipboards so supervisors can trace blame backward (`Backprop`). During **Serving (`eval + no_grad`)**, no receipts are saved—items fly straight off the belt!"
    }
  ],
  "comparisonTable": {
    "title": "Forward Propagation Execution Modes: Training vs. Evaluation / Inference",
    "headers": [
      "Runtime Aspect",
      "Training Forward Pass",
      "Validation / Inference (`eval + no_grad`)"
    ],
    "rows": [
      [
        "**Intermediate Cache (`Z, A`)**",
        "Stored in VRAM per layer (`high memory!`)",
        "**Discarded immediately** (`tiny O(1)` activation mem!)"
      ],
      [
        "**Dropout Behavior**",
        "Randomly drops `p` fraction & divides by `(1-p)`",
        "**Identity 100% active** (deterministic!)"
      ],
      [
        "**BatchNorm Statistics**",
        "Uses live mini-batch mean/var & updates EMA",
        "**Uses frozen training running mean/var** (`works at B=1!` )"
      ],
      [
        "**Autograd Graph**",
        "Built actively linking op nodes cleanly",
        "**Disabled completely** (faster & leak-free!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Forward Propagation",
      "definition": "Sequential evaluation of affine transformations and activations from Input layer x through Hidden layers to Output prediction y_hat.",
      "relevance": "Generates both model predictions and backprop-ready intermediate caches."
    },
    {
      "term": "Activation Cache",
      "definition": "Intermediate tensors (Z^(l), A^(l)) preserved during training forward pass for chain-rule backward gradient evaluation.",
      "relevance": "Dominates GPU memory consumption during large-batch training."
    },
    {
      "term": "Inverted Dropout Scaling",
      "definition": "Dividing active training neurons cleanly by (1 - p) during forward pass so inference weights need zero rescaling.",
      "relevance": "Keeps expected activation magnitude identical between train and eval modes."
    },
    {
      "term": "Step-0 Loss Sanity Check",
      "definition": "Confirming initial forward pass on K random uniform classes yields Cross-Entropy near ln(K) before updating weights.",
      "relevance": "Immediately spots broken logit normalization or wrong loss functions."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "General Multi-Layer Matrix Forward Pass & Inverted Dropout Rule",
      "equation": "A^(0) = X   |   Z^(l) = A^(l-1) @ W^(l) + b^(l),   A^(l) = f^(l)(Z^(l))   for l = 1..L   |   Train Drop: A *= M / (1 - p)",
      "note": "Dividing by **`(1 - p)` during training** keeps `E[A_train] == A_eval` identically without multiplying test weights!"
    }
  ],
  "caseStudies": [
    {
      "domain": "10x Vectorized Speedup + `eval()` vs `train()` Determinism & `ln(K)` Sanity Verification",
      "title": "Proving Batch Matrix Forward Passes Beat Sample Loops AND Verifying `model.eval()` Consistency!",
      "detail": "Evaluating a `3`-layer MLP over `B = 512` inputs shows exact numerical equivalence (`diff < 1e-12`) between slow Python sample loops and vectorized `X @ W + b` GEMM while running dramatically faster! Moreover, verifying **Step-0 Forward Loss** on random balanced `5`-class init prints exact **`~ln(5) = 1.609`**, confirming zero pipeline scaling bugs!",
      "outcome": "Validates clean vectorized forward engines and production eval determinism."
    }
  ],
  "pitfalls": [
    "Running **Validation or Production Inference WITHOUT calling `eval()` + `no_grad()`** (`Dropout injects test randomness AND autograd leaks massive memory!` ).",
    "Forgetting **`1 / (1 - p)` inverted dropout rescaling** when coding Dropout manually (`test outputs run unexpectedly too large by 1/(1-p)!`).",
    "Using **`for i in range(len(X))` Python loops** for Forward Propagation instead of batched 2D matrix multiplies `(B, D) @ (D, H)`!"
  ],
  "bestPractices": [
    "Always wrap inference / validation evaluations cleanly inside **deterministic eval + zero-cache mode**.",
    "Vectorize all forward operations cleanly across batch dimension `axis=0`.",
    "Check Step-0 Forward Loss (`-ln(1/K)` on random logits) & per-layer activation std (~`0.5..1.5`) before launching optimization!"
  ],
  "hintPrompt": "You apply **Inverted Dropout (`drop rate p = 0.25`)** cleanly on Hidden Layer outputs `[4.0, 4.0, 4.0, 4.0]` during a Training Forward Pass, silencing index 2 to `0`. What numerical values sit in the remaining `3` active positions right after Inverted Dropout scaling (`so expected sum stays 16.0`)?",
  "diagnosticQuestions": [
    {
      "id": "nn7_q1",
      "scenario": "Why does Forward Propagation cache intermediate pre-activations Z^(l) and activations A^(l) during Training, yet discard them during Inference?",
      "options": [
        {
          "label": "A",
          "text": "Because inference skips Output Layer"
        },
        {
          "label": "B",
          "text": "Backpropagation requires cached forward Z^(l) and A^(l) values to apply the chain rule for weight gradients; inference makes predictions only and saves massive RAM!"
        },
        {
          "label": "C",
          "text": "Because inference reverses weight matrices"
        },
        {
          "label": "D",
          "text": "Because GPUs forbid caching during testing"
        }
      ],
      "correct": "B",
      "explanation": "Without gradient computation during serving (`no_grad`), keeping old activations wastes memory needlessly."
    },
    {
      "id": "nn7_q2",
      "scenario": "With Inverted Dropout p = 0.20 (`keep probability 0.80`), by what factor are active surviving neurons scaled during Training Forward Passes?",
      "options": [
        {
          "label": "A",
          "text": "Multiplied by 0.20"
        },
        {
          "label": "B",
          "text": "Multiplied by 1 / (1 - 0.20) = 1.25 so expected activation stays 100% consistent at Inference (`scale 1.0`)!"
        },
        {
          "label": "C",
          "text": "Multiplied by 0.80 at training"
        },
        {
          "label": "D",
          "text": "Subtracted by 0.20"
        }
      ],
      "correct": "B",
      "explanation": "Dividing active units by keep_prob (1 - p) preserves exact expectation cleanly so inference simply turns Dropout off."
    }
  ],
  "teacherNote": "Execute BOTH Forward Propagation verifications inside `Topic 7 Lab`: **(1) Batched Vectorized `(512, D)` GEMM Exact Equivalence (`< 1e-12`) + `ln(K=5)` Step-0 Sanity Check**, AND **(2) Inverted Dropout `1 / (1 - p)` Expectation Preservation & Eval Determinism!**"
};

export default function Topic7() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="forward_prop_batch_cache_dropout_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
