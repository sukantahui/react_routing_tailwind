const questions = [
  {
    "id": "dl6_faq_1_compute_6nd_formula",
    "question": "State the standard **`C ≈ 6 * N * D`** training compute formula cleanly and explain each letter.",
    "answer": "`N` = trainable parameters, `D` = training tokens/samples processed, `C` = total FLOPs (`2ND` forward + `4ND` backward weight/input gradients)!",
    "hint": "6 FLOPs per param per training token."
  },
  {
    "id": "dl6_faq_2_chinchilla_20x_law",
    "question": "What did **Chinchilla Scaling Laws (`Hoffmann et al. 2022`)** teach AI labs cleanly?",
    "answer": "To minimize loss under fixed FLOPs `C`, scale parameters **`N`** and clean data tokens **`D`** roughly **proportionally (`D ≈ 20 * N`)** rather than under-training giant models!",
    "hint": "20 tokens per parameter balanced ratio."
  },
  {
    "id": "dl6_faq_3_inference_cost_chinchilla",
    "question": "Why is a **Chinchilla-balanced `70B` model trained on `1.4T` tokens** vastly better for deployment than a `280B` model trained on `300B` tokens?",
    "answer": "Equally strong validation loss for the exact same training bill, yet **`70B` serves live users `4x` cheaper & `4x` faster forever!**",
    "hint": "Balances training FLOPs AND runtime serving cost."
  },
  {
    "id": "dl6_faq_4_deduplication_roi",
    "question": "Why does **Data Quality & Deduplication** beat brute-force dataset size expansion?",
    "answer": "Removing duplicates & mislabeled junk prevents capacity waste (`saving 3x–5x compute FLOPs` while lifting validation metrics dramatically!).",
    "hint": "Clean diverse tokens outperform noisy bloat."
  },
  {
    "id": "dl6_faq_5_1b_16_gb_rule",
    "question": "Calculate static **`FP32` AdamW memory (`bytes & GB`)** for a **`1 Billion` parameter** network (`before activations`).",
    "answer": "`16 bytes/param * 10^9 = 16 * 10^9 bytes ≈` **`14.90 GB` VRAM** (`4B weight + 4B grad + 4B m + 4B v`)!",
    "hint": "16 bytes per parameter rule."
  },
  {
    "id": "dl6_faq_6_inference_vram_tiny",
    "question": "Wait: how does **Inference (`forward pass only`)** cut that `14.90 GB` down dramatically?",
    "answer": "Drops gradients & Adam states permanently (`down to 4B/param FP32 = ~3.7 GB`, **`2B/param FP16 = ~1.86 GB`**, or **`INT4 = ~0.5 GB`!**).",
    "hint": "Inference only stores quantized weights!"
  },
  {
    "id": "dl6_faq_7_gemm_speedup_explained",
    "question": "Why did **`Topic 6 Lab`** measure **`50x–500x+` speedup** purely between nested loops and `X @ W` on exact identical CPU hardware?",
    "answer": "Contiguous vectorized **BLAS GEMM** eliminates Python interpreter dispatch & maximizes CPU cache-line / SIMD vector register throughput!",
    "hint": "Contiguous SIMD vs interpreter overhead."
  },
  {
    "id": "dl6_faq_8_cpu_vs_gpu_silicon",
    "question": "Contrast **CPU architecture** vs **GPU / TPU architecture** in one engineering insight.",
    "answer": "CPUs allocate die silicon to complex branch prediction & giant low-latency caches (`great OS/serial tasks`); GPUs pack **thousands of compact matrix Tensor Cores (`great parallel W @ X`)**!",
    "hint": "Serial latency vs massive parallel throughput."
  },
  {
    "id": "dl6_faq_9_memory_bandwidth_wall",
    "question": "What is the **Memory Bandwidth Wall (`Roofline Model`)** in modern Deep Learning hardware?",
    "answer": "Operations like `ReLU`, `LayerNorm`, or `Softmax` do tiny FLOP math yet wait slowly streaming big tensors across HBM RAM (`cured by operator Fusion & FlashAttention!` ).",
    "hint": "Memory I/O stalls fast Tensor ALUs."
  },
  {
    "id": "dl6_faq_10_bf16_vs_fp16",
    "question": "How does **Mixed Precision Training (`BF16` vs `FP16`)** accelerate training safely?",
    "answer": "`BF16` preserves **`FP32`'s wide 8-bit exponent range** (`zero overflow NaNs without complex loss scaling!`) while cutting memory bytes & doubling Tensor Core speeds cleanly!",
    "hint": "BF16 wins numerical stability cleanly over FP16."
  },
  {
    "id": "dl6_faq_11_activation_checkpointing",
    "question": "What is **Gradient Checkpointing (`Activation Checkpointing`)**?",
    "answer": "Drops saving intermediate forward layer activations (`A_l`) during forward pass, **re-computing small segments cleanly during backward pass** (`paying +25% FLOPs to slash activation VRAM 4x–8x!`).",
    "hint": "Trades cheap recompute FLOPs for scarce VRAM."
  },
  {
    "id": "dl6_faq_12_batch_size_lr_scaling",
    "question": "When scaling **Batch Size `B`** from `64 -> 512` cleanly across `8` GPUs (`Data Parallelism`), why adjust **Learning Rate** too?",
    "answer": "Averaging 8x larger mini-batches cuts gradient variance, allowing smoother larger steps (`typically scaling LR by sqrt(8) in Adam or ~8x with warmup in SGD`)!",
    "hint": "Larger stable batches permit higher LR."
  },
  {
    "id": "dl6_faq_13_ddp_vs_tensor_parallel",
    "question": "Explain **Data Parallelism (`DDP`)** vs **Model / Tensor Parallelism** cleanly.",
    "answer": "**DDP**: copy full tiny/medium model across `8` GPUs, each handling separate data slices & averaging gradients (`AllReduce`); **Tensor/Pipeline Parallel**: split ONE giant model's huge matrices across multiple GPUs when it won't fit 1 card!",
    "hint": "DDP splits data; Tensor/Pipeline splits giant models."
  },
  {
    "id": "dl6_faq_14_dataloader_io_starvation",
    "question": "How do **DataLoader I/O bottlenecks** sneakily throttle `$20,000` GPU clusters down to `15%` utilization?",
    "answer": "Slow single-threaded disk reads & JPEG decoding starve hungry GPUs (`monitor GPU-Util via nvidia-smi`; fix via SSD caching, `num_workers > 0`, `pin_memory=True`, WebDataset!).",
    "hint": "Don't starve fast GPUs on slow disk decoding."
  },
  {
    "id": "dl6_faq_15_lifetime_inference_dominance",
    "question": "Compare **Training Compute FLOPs** vs **Inference Latency Cost** for popular web AI APIs.",
    "answer": "Training runs ONCE (`though massive`); popular models serve **billions of queries** (`making inference compute dwarf training cost over lifetime -> motivating smaller Chinchilla models, quantization & speculative decoding!`).",
    "hint": "Lifetime inference often dominates training cost."
  },
  {
    "id": "dl6_faq_16_lora_compute_vram_saver",
    "question": "Wait: how does **Transfer Learning / LoRA (`Low-Rank Adaptation`)** slash data & compute demands **1,000x** cleanly?",
    "answer": "Freezes a billion-parameter pretrained backbone (`needing zero optimizer states for frozen weights!`) and trains strictly `< 1%` low-rank adapter matrices `(A @ B)` cleanly on a single GPU!",
    "hint": "Freeze backbone + adapt tiny low-rank deltas."
  },
  {
    "id": "dl6_faq_17_data_starved_large_model",
    "question": "If validation loss turns **completely noisy/random** even after doubling parameters `N` cleanly (`fixed small noisy data D`), what law failed?",
    "answer": "Dataset **`D`** saturated! Adding extra parameters (`larger N`) onto insufficient noisy data **increases overfitting variance rather than scaling down error**!",
    "hint": "Need clean data D matching capacity N."
  },
  {
    "id": "dl6_faq_18_synthetic_data_scaling",
    "question": "What are **Synthetic Data Pipelines (`Teacher Distilled / Verified Reasoning`)** solving cleanly in modern scaling?",
    "answer": "When clean high-signal human web tokens approach exhaustion (`e.g. complex math proofs, rare edge cases`), verified synthetic solutions extend high-quality `D` cleanly (`provided noise hallucinations get filtered!`).",
    "hint": "Programmatically verified synthetic scaling."
  },
  {
    "id": "dl6_faq_19_calc_500m_10b_flops",
    "question": "Estimate total training FLOPs (`C ≈ 6 N D`) if you train a **`500M` param net** cleanly over **`10B` tokens**.",
    "answer": "`6 * (5 * 10^8) * (10^10) =` **`3 * 10^19` FLOPs (`30 ExaFLOPs`)**!",
    "hint": "Quick back-of-the-envelope calculation."
  },
  {
    "id": "dl6_faq_20_gigo_compute_rule",
    "question": "True or False: 'Buying a faster GPU makes a model generalize better even if the training labels are 30% corrupted.'",
    "answer": "**False!!** Faster GPUs strictly let you iterate faster—**corrupted labels (`bad D`) poison EVERY architecture regardless of TFLOPs (`Garbage In -> Garbage Out`)!**",
    "hint": "Compute multiplies iteration speed, never cures rotten labels."
  },
  {
    "id": "dl6_faq_21_flash_attention_hbm",
    "question": "How does **FlashAttention** dramatically accelerate long-context Transformers without dropping exact math accuracy?",
    "answer": "Fuses `Q K^T`, `Softmax`, and `* V` cleanly inside fast on-chip **SRAM tiles (`skipping slow HBM O(T^2) matrix materialization!`)**, yielding exact outputs **`2x–4x` faster in `O(T)` memory**!",
    "hint": "Hardware-aware SRAM tiling cuts HBM traffic."
  },
  {
    "id": "dl6_faq_22_edge_watt_thermal_limits",
    "question": "Look at **Edge Inference (`Mobile Phone / IoT`)**: what TWO compute limits replace server VRAM?",
    "answer": "**Peak Battery Watts (`mW`)** and **Thermal Throttling + L2 SRAM Size** (`driving INT4/INT8 quantization & tiny pruned MobileNets`).",
    "hint": "Power & thermal limits rule edge."
  },
  {
    "id": "dl6_faq_23_gpu_util_diagnostic",
    "question": "What benchmark tells you immediately whether a slow PyTorch script is **Compute-Bound** vs **CPU Data-Starved**?",
    "answer": "Check `GPU Utilization %` cleanly (`nvidia-smi` / Profiler): `< 50%` utility usually means **CPU preprocessing / DataLoader I/O starvation**, NOT math limits!",
    "hint": "Low GPU-Util signals I/O starvation."
  },
  {
    "id": "dl6_faq_24_active_curriculum_data_eff",
    "question": "Can **Curriculum Learning (`Easy -> Hard ordering`)** or **Active Learning (`Uncertain samples first`)** cut required `D` smoothly?",
    "answer": "Yes—Active Learning prioritizes high-value diverse examples cleanly so models reach peak targets using significantly fewer labeled rows!",
    "hint": "Smart sampling increases signal per row."
  },
  {
    "id": "dl6_faq_25_data_compute_one_liner",
    "question": "Summarize the **Role of Data & Computation** cleanly in one memorable principle.",
    "answer": "Test error drops smoothly along power laws (`C ≈ 6 N D`, Chinchilla `D ≈ 20 N`) ONLY when **clean, deduplicated data** meets **vectorized parallel GPU/TPU compute** cleanly balanced to hardware & inference budgets!",
    "hint": "Clean Data + Balanced Params + Parallel Compute."
  }
];

export default questions;
