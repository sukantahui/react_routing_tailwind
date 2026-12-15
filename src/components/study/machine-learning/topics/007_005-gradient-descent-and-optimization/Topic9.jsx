import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic9_files/minibatch_variance_scaling_accum_lab.py?raw";
import noteText from "./topic9_files/topic9_notes.txt?raw";
import questions from "./topic9_files/topic9_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Mini-batch gradient descent",
  "badgeCategory": "Deep Learning Standard • Variance Control (sigma^2/B) & GPU Tensor Saturation",
  "heroSummary": "**Mini-Batch Gradient Descent (`B in {32, 64, 128, 256}`)** hits the engineering bullseye powering **virtually ALL modern Deep Learning**: averaging gradients across **`B` shuffled rows** cuts gradient noise variance precisely by **`1 / B`** while filling GPU tensor cores via vectorized **matrix-matrix GEMM (`X_B @ W`)**!",
  "kpis": [
    {
      "label": "Variance Reduction",
      "value": "Var = sigma^2 / B",
      "sub": "B=64 cuts std-dev noisiness by 8x cleanly!"
    },
    {
      "label": "Updates per Epoch",
      "value": "ceil(N / B) Steps",
      "sub": "1,000,000 rows / 256 -> ~3,906 updates/epoch"
    },
    {
      "label": "Compute Hardware",
      "value": "GEMM Matrix Cores",
      "sub": "10–50x faster wall-clock vs B=1 serial loops!"
    },
    {
      "label": "Typical Sweet Spot",
      "value": "B = 32 to 256",
      "sub": "Powers 2^k align CUDA cache / BatchNorm stats"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Hybrid Compromise Uniting Fast Frequent Steps with GPU Vectorization",
      "body": "Mini-Batch Gradient Descent partitions shuffled training set of `N` examples into **`M = ceil(N / B)` compact chunks (`mini-batches`)** of size `B` (`1 < B < N`, typically powers of 2 like `32, 64, 128, 256`). Each chunk computes **`g_B = (1/B) * sum_{i in B_k} grad L_i`**, cleanly bridging deterministic Batch GD (`B = N`) and noisy single-sample SGD (`B = 1`)!",
      "bulletPoints": [
        "Gradient **Mean remains strictly unbiased** (`E[g_B] == grad J`), while **Sampling Variance shrinks by `1 / B`** (`sigma^2 / B`)!",
        "Allows **Batch Normalization (`mean, std`)** cleanly across diverse mini-batch samples (`broken at B=1!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Hardware Parallelism + Generalization Prefer Intermediate `B = 32..256` Over Huge Batches",
      "body": "Switching `B = 1 -> 128` rockets wall-clock speed **`20–50x`** because GPUs parallelize matrix-matrix products cleanly! Surprisingly, pushing too far (**Giant Batch `B = 8,192+` without LR scaling**) often **HURTS Test Generalization (`Generalization Gap`)**: ultra-smooth massive batches drop rigidly into sharp narrow minima, whereas moderate mini-batch noise (`B = 32..128`) explores flat generalizing basins!",
      "bulletPoints": [
        "**VRAM Memory Ceiling**: `O(B * Activations)` caps max `B` cleanly inside fixed GPU memory (`e.g. 24 GB`).",
        "**Power-of-2 Choice (`32, 64, 128, 256`)**: aligns naturally with GPU warp widths (`32 threads`) and memory cache boundaries!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Linear Learning Rate Scaling Rule & Gradient Accumulation Tricks",
      "body": "When doubling mini-batch size `B -> k*B`, averaged noise shrinks so single steps become smoother—allowing **`k`-times larger learning rate (`Goyal et al. Linear Scaling Rule: eta_new = k * eta_base`, often with Warmup!)**! Need `B_eff = 256` on a tiny GPU fitting only `B_micro = 32`? Run **`8` forward/backward passes accumulating gradients**, divide by `8`, then apply **ONE weight update!**",
      "bulletPoints": [
        "Final reminder batch (`N % B != 0`): either process smaller tail batch weighted cleanly by `1 / B_actual`, or `drop_last=True`.",
        "Always **shuffle BEFORE slicing mini-batches** every single epoch!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Selecting Mini-Batch Size `B` Across Datasets & Architectures",
      "body": "Start by **defaulting cleanly to `B = 32` (`tabular / small CNNs`) or `B = 64–128` (`Vision / NLP fine-tuning`)**. Scale up `B` (`with Linear/Sqrt LR warmup`) ONLY when multi-GPU clusters need throughput, or shrink `B` + use **Gradient Accumulation** when large Vision/LLM tensors hit Out-Of-Memory!",
      "bulletPoints": [
        "Never increase batch size `B` silently without adjusting learning rate `eta` or total epochs (`fewer updates per epoch!`).",
        "Small batches (`B <= 8`) destabilize `BatchNorm` running mean/var—switch to `GroupNorm` or `LayerNorm`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Polling 64 Diverse Voters Per Neighborhood (`Balanced Speed & Confidence`)",
      "text": "Surveying `1` person (`SGD`) jitters wildly; surveying `10,000,000` (`Batch`) paralyzes motion. Polling `64` random citizens (`Mini-Batch`) cuts error by `8x` (`sqrt(64)`), finishes instantly in parallel, and lets you stride swiftly down the valley!"
    },
    {
      "title": "Carrying 64 Bricks per Cartload vs. 1 Brick per Trip (`GPU GEMM Vectorization`)",
      "text": "Walking across a factory with 1 tiny brick wastes 95% of your leg energy (`kernel launch overhead`). Loading a 64-brick pallet (`Mini-Batch Matrix`) moves 64x material in practically the exact same trip duration!"
    }
  ],
  "comparisonTable": {
    "title": "Full Spectrum Comparison: Batch GD vs. Mini-Batch GD vs. SGD",
    "headers": [
      "Metric",
      "Batch GD (`B = N`)",
      "Mini-Batch GD (`B = 64`)",
      "SGD (`B = 1`)"
    ],
    "rows": [
      [
        "**Updates per Epoch**",
        "`1`",
        "`ceil(N / B)`",
        "`N`"
      ],
      [
        "**Gradient Variance**",
        "`0` (exact)",
        "`sigma^2 / B` (balanced)",
        "`sigma^2` (high jitter)"
      ],
      [
        "**Hardware Vector Speed**",
        "Fast per step, slow overall",
        "**Optimal GPU GEMM saturation!**",
        "Poor (`serial kernel bottleneck`)"
      ],
      [
        "**Memory per Step**",
        "`O(N)` (huge!)",
        "`O(B)` (fits cleanly!)",
        "`O(1)` (streaming!)"
      ],
      [
        "**Generalization Bias**",
        "Risk of sharp minima",
        "**Balanced noise -> wide flat minima!**",
        "Strong noise; needs low `eta_t`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Mini-Batch Gradient Descent",
      "definition": "Partitioning shuffled data into B-sized subsets (typically 32..256), updating parameters once per subset.",
      "relevance": "Universal training loop behind PyTorch, TensorFlow, and JAX."
    },
    {
      "term": "Variance Reduction (1/B)",
      "definition": "Averaging B independent random sample gradients shrinks gradient estimation variance identically by factor 1/B.",
      "relevance": "Permits larger stable learning rates than pure B=1 SGD."
    },
    {
      "term": "Linear Scaling Rule",
      "definition": "Heuristic increasing learning rate eta proportionally when scaling mini-batch size B up with warmups.",
      "relevance": "Maintains consistent optimization dynamics across large-batch multi-GPU runs."
    },
    {
      "term": "Gradient Accumulation",
      "definition": "Summing normalized gradients across K small forward/backward passes before firing one weight update.",
      "relevance": "Achieves large effective batch size B*K without exceeding limited VRAM."
    }
  ],
  "studioMode": "batches",
  "formulas": [
    {
      "name": "Mini-Batch Estimator Mean & Exact Variance Scaling `sigma^2 / B`",
      "equation": "g_B = (1/B) * sum_{i in M_k} g_i     =>     E[g_B] = grad J(w)     AND     Var(g_B) ~ Var(g_1) / B",
      "note": "Going from `B = 1` -> `B = 64` cuts **Gradient Standard Deviation `||g_B - grad J||` cleanly by `sqrt(64) = 8x`!**"
    },
    {
      "name": "Epoch Update Budget & Micro-Batch Accumulation Identity",
      "equation": "Updates / Epoch = ceil(N / B)     |     g_accum(B_eff = K * B_micro) == (1/K) * sum_{k=1}^K g_{B_micro, k}",
      "note": "Gradient Accumulation reproduces **bit-equivalent math** (`barring BatchNorm`) to fitting `K*B_micro` in memory!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Empirically Measuring Exact `1 / B` Gradient Variance Drop (`B = 1, 16, 64, N`)",
      "title": "Watching Gradient Estimate Spread Collapse by `64x` (`8x` Std-Dev) at `B = 64`!",
      "detail": "Sampling 200 random mini-batches at fixed `w_probe` from `N = 1,000` points yields empirical gradient variance **`V_1`** at `B = 1`, **`~V_1 / 16`** at `B = 16`, and **`~V_1 / 64`** at `B = 64` (`zero variance at B = N`)—matching sampling theory identically!",
      "outcome": "Quantifies exact trade-off governing `B` selection."
    }
  ],
  "pitfalls": [
    "Thinking **`B = 8,192` automatically trains faster/better than `B = 64`** (`fewer parameter updates per epoch + sharp minima generalization drop!`).",
    "Forgetting to divide accumulated gradients by **`K`** when implementing manual Gradient Accumulation (`multiplies effective learning rate by K -> explosion!`).",
    "Using **`BatchNorm` with tiny `B = 2..4`** (`noisy batch statistics cripple validation predictions!`)."
  ],
  "bestPractices": [
    "Start cleanly with **`B = 32` or `64`** (`powers of 2`), pairing with shuffled epochs.",
    "Use **Gradient Accumulation (`sum / K`)** whenever desired `B` exceeds single-GPU memory.",
    "If increasing `B` significantly for multi-GPU speed, scale **`eta` cleanly with brief Linear Warmup**."
  ],
  "hintPrompt": "You want an effective mini-batch size of **`256`** to match a research paper, yet your GPU runs Out Of Memory above **`B_micro = 32`**. How many accumulation micro-steps `K` do you run per weight update, and what constant must divide the summed gradients?",
  "diagnosticQuestions": [
    {
      "id": "gd9_q1",
      "scenario": "Increasing mini-batch size from B = 1 to B = 64 reduces single-step gradient estimation variance by roughly what factor?",
      "options": [
        {
          "label": "A",
          "text": "Factor of 8 (std-dev drops 64x)"
        },
        {
          "label": "B",
          "text": "Factor of 64 (std-dev drops 8x)"
        },
        {
          "label": "C",
          "text": "Factor of 2"
        },
        {
          "label": "D",
          "text": "Zero reduction"
        }
      ],
      "correct": "B",
      "explanation": "Variance of an average of B samples scales as sigma^2 / B (64x smaller variance -> sqrt(64) = 8x smaller std dev)."
    },
    {
      "id": "gd9_q2",
      "scenario": "Why does Mini-Batch GD (B = 64) dramatically beat B = 1 SGD in wall-clock seconds on GPUs even though B = 1 makes 64x more updates per epoch?",
      "options": [
        {
          "label": "A",
          "text": "B = 64 vectorizes matrix-matrix multiplications (GEMM) across GPU parallel cores instead of starving hardware on B = 1 vectors"
        },
        {
          "label": "B",
          "text": "Because B = 64 uses closed-form matrix inverses"
        },
        {
          "label": "C",
          "text": "Because B = 64 skips computing activation functions"
        },
        {
          "label": "D",
          "text": "Because B = 1 cannot subtract biases"
        }
      ],
      "correct": "A",
      "explanation": "Vectorized tensor/matrix operations process 64 samples concurrently across GPU cores at nearly identical latency to 1 sample."
    }
  ],
  "teacherNote": "Measure **Exact Empirical Gradient Variance Drop (`1 / B` across `B = 1, 16, 64`)** AND verify **Bit-Identical Gradient Accumulation (`4 x B_16 == 1 x B_64`)** cleanly in `Topic 9 Lab`!"
};

export default function Topic9() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="minibatch_variance_scaling_accum_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
