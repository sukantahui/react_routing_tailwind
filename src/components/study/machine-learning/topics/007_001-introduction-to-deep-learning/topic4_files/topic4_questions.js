const questions = [
  {
    "id": "dl4_faq_1_6_phases_dl_workflow",
    "question": "Outline the **6 essential phases of a disciplined Deep Learning workflow** in sequence.",
    "answer": "`(1) Metric + Simple Baseline` -> `(2) Leak-free Split + Visual Inspection` -> `(3) 1-Batch Overfit Sanity Check` -> `(4) Scale Capacity` -> `(5) Regularize / Tune LR` -> `(6) Quantize, Evaluate Test Once, Monitor Drift`.",
    "hint": "Baseline -> Hygiene -> Overfit 1 batch -> Scale -> Regularize -> Deploy."
  },
  {
    "id": "dl4_faq_2_why_baseline_first",
    "question": "Why is **building a fast classical/random baseline** Step 1 before touching deep networks?",
    "answer": "Sets a realistic numeric benchmark floor (`proving whether heavy deep nets genuinely outperform 0.2s Logistic/LightGBM!`).",
    "hint": "Guards against over-engineering."
  },
  {
    "id": "dl4_faq_3_overfit_1_batch_rule",
    "question": "Explain Karpathy's **Overfit 1 Tiny Batch (`16–32` samples)** test cleanly.",
    "answer": "Turn off Dropout/Augmentation and train strictly on one tiny fixed batch—if loss fails dropping smoothly near **`~0.00`**, stop immediately and fix broken labels, loss math, shapes, or LR!",
    "hint": "Minimal bug reproduction loop."
  },
  {
    "id": "dl4_faq_4_init_loss_ln_k",
    "question": "How do you check **Epoch-0 Init Loss** cleanly before training starts?",
    "answer": "For balanced `K`-class cross-entropy with near-zero initial logits, Epoch-0 loss MUST sit right around **`-log(1/K) = ln(K)`** (`e.g. 0.693 for binary, 2.303 for 10 classes`).",
    "hint": "Verify initial probability uniformity."
  },
  {
    "id": "dl4_faq_5_scaling_leakage_bug",
    "question": "Suppose you scale features `StandardScaler().fit_transform(X)` BEFORE calling `train_test_split()`. What error occurs?",
    "answer": "**Feature Leakage (`Target/Distribution Leakage`)**—validation mean/variance leaked into training preprocessing cleanly (`always fit scaler strictly on X_train ONLY!`).",
    "hint": "Preprocessor must fit Train ONLY."
  },
  {
    "id": "dl4_faq_6_group_time_split_vital",
    "question": "In medical / image tasks (`patient scans, burst video frames`), why can naive **random row shuffling** create fake `99%` accuracy?",
    "answer": "Slices from **exact same patient / video second** appear in BOTH Train AND Test—allowing the network to memorize patient background scars cleanly (**always apply `GroupSplit` or `TimeSplit`**!).",
    "hint": "Prevents patient/session group leakage."
  },
  {
    "id": "dl4_faq_7_zero_grad_bug",
    "question": "What happens if you forget **`optimizer.zero_grad()`** inside a standard PyTorch training loop?",
    "answer": "Gradients from batch `t-1` **accumulate additively onto batch `t`** cleanly forever, drifting step directions wildly until weights explode or diverge!",
    "hint": "Avoid accidental stale gradient addition."
  },
  {
    "id": "dl4_faq_8_eval_mode_vital",
    "question": "What breaks quietly if you forget **`model.eval()`** (`plus torch.no_grad()`) during Validation & Production Test scoring?",
    "answer": "**`Dropout`** continues zeroing random test neurons cleanly (`making outputs non-deterministic!`), and **`BatchNorm`** normalizes using test batch stats (`crashing single-item inference!`)!",
    "hint": "Locks deterministic Dropout off & frozen BatchNorm."
  },
  {
    "id": "dl4_faq_9_no_grad_saves_ram",
    "question": "Why does **`torch.no_grad()`** (`inference mode`) cut inference VRAM & boost test speed?",
    "answer": "Skips building dynamic backward computation graphs & skips saving intermediate forward activations `Z^(l), A^(l)` completely!",
    "hint": "Halves+ test memory cleanly."
  },
  {
    "id": "dl4_faq_10_bias_before_variance",
    "question": "Explain the **'Reduce Bias First, Then Reduce Variance'** tuning sequence.",
    "answer": "Step 1: Disable Dropout/WD cleanly until network fits training set tightly (`proves sufficient capacity`). Step 2: Re-introduce Augmentation, Weight Decay & Dropout until validation gap closes!",
    "hint": "Engine power before braking."
  },
  {
    "id": "dl4_faq_11_aug_leakage_bug",
    "question": "What is **`Data Augmentation Leakage`** (`a classic subtle Kaggle bug`)?",
    "answer": "Generating 5 rotated/cropped copies of every photo FIRST, then splitting Train/Val (`4 copies in Train, 1 identical rotated twin inside Val!` -> always split original IDs first, augment strictly inside Train!).",
    "hint": "Never put augmented clones into validation."
  },
  {
    "id": "dl4_faq_12_restore_best_ckpt_rule",
    "question": "Why MUST you save weights at **`best_val_loss` (`ModelCheckpoint`)** rather than simply stopping early cleanly and taking final epoch weights?",
    "answer": "Because `EarlyStopping(patience=10)` waits 10 epochs *after* peak validation, meaning final epoch weights have ALREADY stepped into overfitting (`restore best checkpoint!`).",
    "hint": "Restore historical peak checkpoint."
  },
  {
    "id": "dl4_faq_13_touch_test_once",
    "question": "How frequently should you look at the **Final Locked Test Holdout Set**?",
    "answer": "Strictly **ONCE** after all model choices, hyperparameters, & ensemble decisions are completely frozen (`evaluating it repeatedly turns Test silently into noisy Validation!`).",
    "hint": "Protects test generalization honesty."
  },
  {
    "id": "dl4_faq_14_grad_accum_explained",
    "question": "If `Learning Rate` looks noisy on **Mini-Batch `32`**, how does **Gradient Accumulation** simulate `Batch Size = 256` on a small GPU?",
    "answer": "Run 8 consecutive `batch=32` forward/backward steps **without calling `zero_grad()`** (`dividing loss / 8`), THEN execute one `optimizer.step()` + `zero_grad()`!",
    "hint": "Simulates giant batch cleanly in tiny VRAM."
  },
  {
    "id": "dl4_faq_15_lr_warmup_cosine",
    "question": "What is a **Learning Rate Schedule (`Warmup + Cosine Annealing`)** doing cleanly across training?",
    "answer": "Linearly ramps `LR` gently up at start (`stabilizing random initial gradients / Adam variance`), then smoothly decays `LR -> ~0` cleanly for sharp fine convergence at end!",
    "hint": "Smooth startup + crisp final settling."
  },
  {
    "id": "dl4_faq_16_flat_loss_triage",
    "question": "Give a quick debug triage checklist if **`Training Loss stays completely flat`** after 5 epochs (`0 improvement!`).",
    "answer": "Check: (1) LR too tiny (`1e-8`) or way huge (`exploded NaN`), (2) `zero_grad` / `.step()` omitted, (3) labels mismatched `(X, y)` shuffling, (4) detached grad (`requires_grad=False`)!",
    "hint": "Four instant flat-loss suspects."
  },
  {
    "id": "dl4_faq_17_mixed_precision_amp",
    "question": "Wait: how does **Mixed Precision (`FP16 / BF16` AMP)** speed up modern Deep Learning workflows **2x–3x** safely?",
    "answer": "Executes giant tensor GEMMs cleanly in 16-bit Tensor Cores while maintaining crisp **FP32 master weights + loss scaling** (`avoiding underflow cleanly!`).",
    "hint": "Hardware 16-bit speed + FP32 safety."
  },
  {
    "id": "dl4_faq_18_slice_evaluation",
    "question": "Why check **Worst-Case Subgroup Slice Metrics** (`e.g. night-time rain photos`, `elderly patients`) before deployment?",
    "answer": "A `97%` global average can completely hide **`62%` failure** strictly inside critical rare subgroups (`essential clinical & fairness safeguard!`).",
    "hint": "Global average hides subgroup failures."
  },
  {
    "id": "dl4_faq_19_data_concept_drift",
    "question": "What is **Data Drift / Concept Drift** after deploying a Deep Learning workflow in production?",
    "answer": "`Data Drift`: incoming live inputs `P(X)` shift (`new camera sensor, slang`); `Concept Drift`: underlying `P(Y | X)` changes (`pandemic changed shopper behavior`), needing periodic re-audits!",
    "hint": "Track live input stats + periodic labels."
  },
  {
    "id": "dl4_faq_20_seed_pinning_workflow",
    "question": "Why must **Random Seeds (`torch, numpy, python, dataloader`)** be pinned across experiments?",
    "answer": "Controls weight init, batch shuffling, and augmentation randomness so A/B improvements reflect true architecture gains rather than lucky coin tosses!",
    "hint": "Clean reproducible A/B experiments."
  },
  {
    "id": "dl4_faq_21_adamw_vs_sgd_momentum",
    "question": "Compare **`AdamW`** vs **`SGD + Momentum`** cleanly in DL optimization.",
    "answer": "`AdamW` adapts per-weight effective learning rates (`converges fast on noisy text/Transformers cleanly with decoupled weight decay`); `SGD+Momentum` often edges slightly sharper final test generalization on vision CNNs if tuned well!",
    "hint": "AdamW fast safe default; SGD+Mom crisp CV."
  },
  {
    "id": "dl4_faq_22_stage2_vs_stage3_wd",
    "question": "Look at **`Topic 4 Lab`**: why did we write `wd=0.0` specifically inside Stage 2 (`Overfit 1 Batch`) yet **`wd=5e-4`** inside Stage 3 (`Full Training`)?",
    "answer": "Weight decay deliberately restricts fitting capacity; disabling `wd` cleanly in Stage 2 tests raw gradient wiring cleanly, then enabling `wd` in Stage 3 prevents full-dataset overfitting!",
    "hint": "Unregularized sanity -> regularized training."
  },
  {
    "id": "dl4_faq_23_dl_ci_smoke_test",
    "question": "What automated CI check belongs right inside DL training pipelines (`before multi-hour runs`)?",
    "answer": "A fast **1-batch smoke test (`2 seconds` on dummy or subset tensors)** asserting shapes, finite non-NaN loss, gradient updates non-zero, & memory cap cleanly!",
    "hint": "Pre-flight CI smoke test."
  },
  {
    "id": "dl4_faq_24_why_normalize_speeds_grad",
    "question": "Explain **Why `W @ X` (`Standardized Inputs`)** converges 10x smoother than unstandardized pixel `[0..255]` or salary `[10k..200k]` ranges.",
    "answer": "Normalized zero-mean unit-variance inputs make loss surface level-sets nearly spherical (`well-conditioned Hessian`), stopping zig-zagging gradient steps!",
    "hint": "Smooth spherical loss contours."
  },
  {
    "id": "dl4_faq_25_workflow_one_liner",
    "question": "Summarize the **Deep Learning Workflow** cleanly in one memorable mantra.",
    "answer": "**Baseline simple -> Audit splits & init loss -> Overfit 1 tiny batch -> Scale & regularize Bias-before-Variance -> Restore best Val checkpoint -> Monitor drift**!",
    "hint": "Baseline -> Sanity -> Scale -> Regularize -> Monitor."
  }
];

export default questions;
