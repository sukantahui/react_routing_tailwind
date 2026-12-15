import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic6_files/data_compute_vectorization_scaling_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Role of data and computation",
  "badgeCategory": "Scaling Foundations • Kaplan Laws, Data Hygiene, GPUs & Chinchilla",
  "heroSummary": "Modern Deep Learning obeys predictable empirical **Neural Scaling Laws**: test loss drops smoothly as a clean power law across **`Data Size (D)`**, **`Model Parameters (N)`**, and **`Compute FLOPs (C = 6 N D)`**—meaning **Data Quality + Parallel Tensor Hardware** govern breakthroughs just as deeply as math equations!",
  "kpis": [
    {
      "label": "Training FLOPs Law",
      "value": "C ≈ 6 * N * D",
      "sub": "Forward (2ND) + Backward (4ND)"
    },
    {
      "label": "Chinchilla Balance",
      "value": "D ≈ 20 * N tokens",
      "sub": "Scale Data & Params proportionally!"
    },
    {
      "label": "VRAM Bottleneck",
      "value": "~16 Bytes / Param",
      "sub": "FP32 Weight+Grad+Adam + Activations"
    },
    {
      "label": "Hardware Edge",
      "value": "GPU / TPU GEMM",
      "sub": "100x parallel matrix multiply vs CPU"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Why Deep Learning Scaled With Predictable Power Laws (`Data x Compute`)",
      "body": "Unlike classical algorithms stalling on small fixed feature caps, Kaplan (2020) and Hoffmann / **Chinchilla (2022)** proved that **increasing Model Size (`N`), Dataset Tokens (`D`), and Training Compute (`C`) jointly shrinks validation loss smoothly across 6+ orders of magnitude** along clean power-law straight lines on log-log plots!",
      "bulletPoints": [
        "Compute estimate per Transformer training step: **~`6 * N * D` floating-point ops** (`2ND` forward + `4ND` backward weight & input grads!).",
        "**Under-trained giant models** (`too big N, stale tiny D`) waste inference FLOPs cleanly; **Chinchilla Optimal** allocates compute equally (`roughly 20 tokens per parameter`)!",
        "**Data Quality > Blind Quantity**: deduplicated clean diverse examples beat raw noisy web spam 3x–5x cleanly."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Parallel GPUs / TPUs Made Modern Scale Physically Realizable",
      "body": "Consider training even a compact `100M`-parameter network on `10 Billion` tokens: `6 * 10^8 * 10^10 = 6 * 10^18` (`6 ExaFLOPs`)! A fast desktop CPU (`~100 GFLOP/s`) takes **`~1.9 YEARS`** running non-stop—while 8 modern `BF16` GPUs (`~4,000 TFLOP/s` combined) finish cleanly in **under `25 MINUTES` (`40,000x` wall-clock gain via vectorized batch matrix tiles!)**!",
      "bulletPoints": [
        "CPUs excel at low-latency scalar branching (`if/else`, OS scheduling) with tiny cache per core.",
        "GPUs/TPUs pack **10,000+ parallel arithmetic units + HBM High-Bandwidth Memory (`TB/s`)** streaming giant `W @ X` matrix blocks effortlessly.",
        "**Memory Bandwidth (`GB/s`)** often bottlenecks actual speed even tighter than peak ALU FLOPs (`Kernel Fusion & FlashAttention cut HBM round-trips!` )."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Balancing Computation Cost, Memory Limits (`VRAM`) & Clean Data Pipelines",
      "body": "Practical engineering optimizes **compute-efficiency** at every tier: **`Mixed Precision (BF16/FP16)`** halves memory & doubles Tensor Core throughput cleanly; **`Gradient Checkpointing`** trades 30% recompute FLOPs to slash activation VRAM `5x`; **`Synthetic / Curated Data Filtering + Deduplication`** multiplies effective dataset power without growing cluster bills!",
      "bulletPoints": [
        "Vectorize batch ops cleanly in NumPy/PyTorch (`eliminating pure Python for-loops cuts latency 50x–200x immediately!`).",
        "Profile **DataLoader I/O bottlenecks** (`if GPU sits idle 70% waiting for disk PNG decoding, add async workers / memory-mapped WebDataset!` ).",
        "Distinguish **Training Compute Budget (`one-time C`)** vs **Inference Cost (`N params * queries Q`)** (`smaller well-trained Chinchilla models win deployment!` )."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Matching Project Ambition to Honest Data & Hardware Realities",
      "body": "Always run an upfront **FLOPs & VRAM Back-of-the-Envelope Audit** BEFORE launching deep training: calculate `(Params * 16 bytes) + Batch Activations < GPU VRAM`, estimate `6 * N * D / Effective_TFLOPs` wall-clock budget, and match strategy cleanly (`Pretrained Transfer / LoRA` for tight compute, `Full Pretrain` strictly at cluster budgets!).",
      "bulletPoints": [
        "1 Consumer GPU + `< 10k` samples -> **Frozen Embeddings or LoRA Fine-Tune (`minutes!`)**.",
        "Deduplicate + audit label noise cleanly (`5% bad labels cripple generalization worse than dropping 20% rows!`).",
        "Scale **Batch Size, LR, and Data Together** cleanly (`Linear Scaling / sqrt(B)` rule)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Rocket Ship Fuel (`Data`) & Multi-Thruster Parallel Engines (`GPU Tensor Cores`)",
      "text": "A brilliant neural architecture is just a sleek rocket frame (`weights`). Without clean high-octane **Fuel (`diverse, de-duplicated Data`)** AND synchronized **Multi-Nozzle Parallel Thrusters (`GPUs multiplying matrices concurrently`)**, even the smartest Transformer sits stationary on the launchpad!"
    },
    {
      "title": "Chinchilla Balance (`Never Pair a Boeing Jet Frame With 1 Gallon of Fuel!`)",
      "text": "Training a massive 70B-param brain (`giant Boeing airframe`) on tiny insufficient data (`1 gallon fuel`) underfits capacity awkwardly while remaining wildly expensive at runtime (`every test query lifts 70B weights!`). Balanced scaling gives smaller smarter models MORE clean epochs/tokens!"
    }
  ],
  "comparisonTable": {
    "title": "Hardware Execution Regimes: Python Loop vs. Vectorized GEMM vs. GPU Tensor Cores",
    "headers": [
      "Compute Mode",
      "Typical Parallelism",
      "Bottleneck",
      "Speedup vs Pure Python Loop"
    ],
    "rows": [
      [
        "**Pure Python Nested `for` Loop**",
        "1 scalar operation per bytecode dispatch",
        "Interpreter overhead & pointer chasing",
        "`1x` (`painfully slow!` )"
      ],
      [
        "**Vectorized CPU NumPy BLAS (`W @ X`)**",
        "SIMD AVX-512 vector lanes (`8–16` ops/cycle)",
        "System DDR RAM bandwidth",
        "**`~50x – 300x` Faster**"
      ],
      [
        "**GPU / TPU `BF16` Tensor Cores**",
        "**10,000+ parallel matrix tile ALUs**",
        "HBM VRAM bandwidth / PCIe data transfer",
        "**`~1,000x – 50,000x` Faster!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Neural Scaling Laws",
      "definition": "Empirical power-law drop in test loss across increasing Dataset Size (`D`), Model Params (`N`), and Compute (`C`).",
      "relevance": "Guides billion-dollar model budgeting reliably."
    },
    {
      "term": "Compute Law (`C ~ 6 N D`)",
      "definition": "Standard dense training compute estimate: ~`2 N` FLOPs per token forward + `4 N` backward.",
      "relevance": "Instant wall-clock GPU-hour calculator!"
    },
    {
      "term": "Chinchilla Scaling Ratio",
      "definition": "Compute-optimal rule allocating roughly **20 training tokens per model parameter (`D ≈ 20 N`)**.",
      "relevance": "Prevents building sluggish under-trained giants."
    },
    {
      "term": "Data Deduplication",
      "definition": "Stripping exact & near-duplicate web/image records so training compute focuses strictly on diverse signal.",
      "relevance": "Single highest-ROI data quality step!"
    },
    {
      "term": "Vectorization (`BLAS GEMM`)",
      "definition": "Replacing elementwise Python loops cleanly with batched contiguous `X @ W` dense matrix calls.",
      "relevance": "Unlocks 50x–300x CPU/GPU acceleration natively."
    },
    {
      "term": "Memory Bandwidth Wall",
      "definition": "Performance ceiling where ALUs wait idle on HBM/RAM memory fetches (`cured via Operator Fusion & FlashAttention`).",
      "relevance": "Explains why FLOP counts alone don't predict runtime!"
    }
  ],
  "studioMode": "scale",
  "formulas": [
    {
      "name": "Training FLOPs (`C`), Runtime Hours, and VRAM (`Bytes`) Estimator",
      "equation": "FLOPs ≈ 6 * N_params * D_tokens     |     Train_VRAM_Static (FP32 Adam) ≈ 16 * N_params bytes  (+ Batch Activations!)",
      "note": "Half-precision Mixed Training (`BF16 + FP32 master` or quantized LoRA) trims static & activation memory dramatically!"
    },
    {
      "name": "Vectorized Mini-Batch Speedup (`GEMM`) vs Naive Scalar Loops",
      "equation": "Scalar Loop: N_batch * D_in * D_out Python calls   ===>   Vectorized GEMM: 1 contiguous C/BLAS call X @ W",
      "note": "Verified empirically in **`Topic 6 Lab`** directly via timed CPU NumPy benchmarks!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Chinchilla (`70B`) vs. Gopher (`280B`) Compute Allocation (`Hoffmann et al. 2022`)",
      "title": "Beating a 4x Larger Model Using Identical Compute With More Clean Data!",
      "detail": "Gopher trained a massive `280B`-param LLM on strictly `300B` tokens (`D / N ≈ 1`). **Chinchilla** kept the EXACT same compute budget `C = 6 N D`, yet shrank parameters 4x down to **`70B`** while expanding clean training tokens **4.6x up to `1.4 Trillion` (`D = 20 N`)**!",
      "outcome": "Chinchilla crushed Gopher across MMLU & reading benchmarks cleanly AND ran **4x cheaper at inference**!"
    },
    {
      "domain": "Data Hygiene Shock (`10M` Dirty Clones vs `2M` Curated Deduplicated Rows)",
      "title": "Why More Noisy Garbage Data Can Hurt Both Loss AND Speed",
      "detail": "Training a vision backbone over scraped uncleaned e-commerce thumbnails (`with 35% stock watermarks & duplicate variants`) stalled validation accuracy at `78%`. Running perceptual hash deduplication + filtering broken crops yielded **`2M` crisp clean rows**!",
      "outcome": "Test accuracy jumped **`78% -> 89%`** cleanly in **one-fifth the GPU cost**."
    }
  ],
  "pitfalls": [
    "Writing explicit **Python `for i in range(batch_size)` loops** around tensor layers (`kills GPU/CPU parallelism cleanly by 100x!` ).",
    "Assuming **'bigger model + noisy web scrape = smart AI'** (`Chinchilla & Garbage-In-Garbage-Out prove clean curated data beats bloated under-trained giants!`).",
    "Running `GridSearch` across 20 runs without **back-of-the-envelope VRAM / FLOP checks** (`hitting instant CUDA OutOfMemory at Batch Size 512`!)."
  ],
  "bestPractices": [
    "Always **Vectorize batch matrix multiplications (`X @ W`)** cleanly—never loop sample-by-sample inside inner steps.",
    "Deduplicate & clean training targets aggressively BEFORE scaling GPU nodes (`Data-Centric AI`!).",
    "Estimate **`6 * N * D` FLOPs** & **`~16 * N` Bytes VRAM** upfront cleanly to right-size batch size & precision (`BF16`)."
  ],
  "hintPrompt": "Calculate how many total training **FLOPs** (`C ≈ 6 * N * D`) are required to train a **`1B` (`10^9` param)** model over **`20B` (`2 * 10^10`) tokens** (`Chinchilla 20x ratio`), AND calculate static FP32 Adam VRAM (`16 * N` bytes -> GB) before activations!",
  "diagnosticQuestions": [
    {
      "id": "dl6_q1",
      "scenario": "According to the standard dense training FLOPs approximation `C ~ 6 * N * D`, why is the constant factor 6 (rather than 2)?",
      "options": [
        {
          "label": "A",
          "text": "2*N*D FLOPs run during the Forward pass, plus 4*N*D FLOPs during the Backward pass (computing both input activation gradients and weight gradients)"
        },
        {
          "label": "B",
          "text": "Six layers are always required inside every model"
        },
        {
          "label": "C",
          "text": "Python executes every matrix multiplication 6 times for error checking"
        },
        {
          "label": "D",
          "text": "Adam tracks 6 copies of every parameter"
        }
      ],
      "correct": "A",
      "explanation": "Each multiply-add takes 2 FLOPs: 1 forward matmul (2ND) + 2 backward matmuls for weight grads & activation grads (4ND) = 6ND total."
    },
    {
      "id": "dl6_q2",
      "scenario": "What did Hoffmann et al.'s **Chinchilla Scaling Law** demonstrate regarding fixed training compute budgets?",
      "options": [
        {
          "label": "A",
          "text": "Make models as giant as possible regardless of token count"
        },
        {
          "label": "B",
          "text": "Model parameters (N) and training tokens (D) should scale proportionally (`~20 tokens per parameter`) — smaller models trained on more clean data beat under-trained giants and run cheaper at inference!"
        },
        {
          "label": "C",
          "text": "Data volume has zero impact on test error once parameters exceed 100M"
        },
        {
          "label": "D",
          "text": "Train solely on duplicated noisy rows to save disk I/O"
        }
      ],
      "correct": "B",
      "explanation": "Balancing N and D proportionally (~20:1 tokens:params) maximizes performance per FLOP while keeping inference cheap."
    }
  ],
  "labFileName": "data_compute_vectorization_scaling_lab.py",
  "teacherNote": "Finish Segment 7 Intro on a super practical note: let students run **`Topic 6 Lab` (`data_compute_vectorization_scaling_lab.py`)** measuring literal **Scalar Python Loop vs. Batched NumPy BLAS GEMM (`50x–200x` speedup!)**, PLUS computing **`6 * N * D`** FLOPs, **`16 * N`** VRAM GBs, and **Data Size vs Loss** decay live!"
};

export default function Topic6() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
