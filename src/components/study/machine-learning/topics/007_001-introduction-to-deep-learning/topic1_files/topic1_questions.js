const questions = [
  {
    "id": "dl1_faq_1_main_ml_vs_dl_diff",
    "question": "Name the **single clearest conceptual difference** separating Classical ML from Deep Learning.",
    "answer": "Classical ML expects **human domain-engineered features** first, whereas Deep Learning **learns hierarchical features directly from raw inputs** via backpropagation!",
    "hint": "Manual features vs learned representations."
  },
  {
    "id": "dl1_faq_2_tabular_lightgbm_wins",
    "question": "On a **`3,000`-row tabular Excel dataset (`income, age, debt, category`)**, which wins more consistently: **`LightGBM`** or **`PyTorch MLP`**?",
    "answer": "**`LightGBM` (`or XGBoost / CatBoost`)** — handles mixed column scales, missing `NaN`s, and sharp decision cutoffs natively in ~0.5s CPU!",
    "hint": "Trees dominate structured tabular CSVs."
  },
  {
    "id": "dl1_faq_3_scaling_curve_explained",
    "question": "Explain Andrew Ng's **Data Scaling Curve** comparing Classical ML vs. Small NN vs. Large Deep Net.",
    "answer": "Classical algorithms rise fast early yet **plateau cleanly** past feature saturation, while Large Deep Nets keep scaling smoothly upward across millions of diverse samples!",
    "hint": "Plateau vs continued power-law climb."
  },
  {
    "id": "dl1_faq_4_tiny_data_dl_overfits",
    "question": "Why does a large deep network often **UNDERPERFORM** Classical Ridge / SVM when given only **`N = 150` tabular rows**?",
    "answer": "Massive parameter counts (`high capacity`) severely overfit tiny training quirks unless strictly regularized or backed by pretrained Transfer weights!",
    "hint": "Too many free parameters per sample."
  },
  {
    "id": "dl1_faq_5_compute_cost_comparison",
    "question": "How does **Inference Speed & Energy Cost** compare (`e.g. Logistic Regression / Decision Tree` vs `7B Parameter Deep Net`)?",
    "answer": "Linear/Trees execute in **microseconds on cheap CPUs** (`~10-100 FLOPs`); giant neural networks demand GPU matrix units & milliseconds-to-seconds!",
    "hint": "Orders-of-magnitude compute gap."
  },
  {
    "id": "dl1_faq_6_hybrid_embed_plus_linear",
    "question": "What is the **Hybrid Deep Embedding + Classical Classifier** architecture?",
    "answer": "Run frozen pretrained CNN/Language model cleanly once to embed raw photos/texts into fixed dense vectors `z`, then train fast convex `LinearSVC` or `LogisticRegression` on `z`!",
    "hint": "Best of DL representation + fast convex head."
  },
  {
    "id": "dl1_faq_7_sift_vs_cnn",
    "question": "Why do **Classical Vision features (`SIFT, HOG`)** fail where **Convolutional Nets (`CNN`)** succeed effortlessly?",
    "answer": "Hand-written filters miss subtle textures, partial occlusions, lighting shifts, and deformed angles that learned multi-layer filters compose cleanly across datasets!",
    "hint": "Learned invariances crush static filters."
  },
  {
    "id": "dl1_faq_8_cpu_vs_gpu_deps",
    "question": "Compare **Hardware Dependencies** cleanly: Classical ML vs. Deep Learning.",
    "answer": "Classical (`sklearn / LightGBM`) thrives comfortably on standard multi-core **CPUs**; Deep Learning scales practically only on **GPUs / TPUs**!",
    "hint": "CPU vs GPU Tensor hardware."
  },
  {
    "id": "dl1_faq_9_audit_explainability",
    "question": "How does **Regulatory Explainability (`Banking / Healthcare Audit`)** shape ML vs DL choice?",
    "answer": "Strict linear/tree audits expose exact weights (`coef_`) or crisp threshold paths cleanly, whereas deep networks require post-hoc approximations (`Grad-CAM, SHAP`)!",
    "hint": "Native transparency vs post-hoc explanation."
  },
  {
    "id": "dl1_faq_10_tfidf_vs_transformers",
    "question": "Why did classical **Bag-of-Words TF-IDF + SVM** lose ground to **Deep Transformers (`BERT / GPT`)** in complex NLP tasks?",
    "answer": "TF-IDF discards word ordering and long-range negation context (`'not good'` vs `'good'`), whereas self-attention Transformers encode nuanced contextual semantics cleanly!",
    "hint": "Contextual understanding vs word counts."
  },
  {
    "id": "dl1_faq_11_where_tfidf_still_wins",
    "question": "Wait: where DOES **`TF-IDF + LinearSVC`** STILL beat heavy LLMs cleanly in real engineering?",
    "answer": "Simple high-speed keyword routing (`spam, topic bucket triage on 10M docs/min` at `$0.0001` compute cost!) where deep semantic nuance isn't needed!",
    "hint": "Keep lightweight ML when simple signals suffice."
  },
  {
    "id": "dl1_faq_12_tuning_knob_burden",
    "question": "Compare **Hyperparameter Search Behavior** cleanly (`SVM (2 knobs: C, gamma)` vs `Deep Net (15+ knobs!)`).",
    "answer": "SVM has 2 convex knobs; Deep Nets juggle **architecture width/depth, LR schedule, weight decay, dropout, batch size, init, norm, optimizer betas**!",
    "hint": "Higher engineering tuning complexity in DL."
  },
  {
    "id": "dl1_faq_13_dl_not_always_better",
    "question": "True or False: 'Deep Learning is strictly better than Machine Learning because accuracy is always higher regardless of dataset size.'",
    "answer": "**False!!** On small datasets (`N < 2k`) and most structured corporate spreadsheets (`< 50k`), classical ML matches or beats DL vastly cheaper and faster!",
    "hint": "No free lunch across modalities/scales."
  },
  {
    "id": "dl1_faq_14_raw_1080p_svm_vs_cnn",
    "question": "What happens to **Classical ML (`e.g. SVM` or `k-NN`)** when fed raw `1920 x 1080 x 3` (`~6.2 million`-dim) RGB video frames directly?",
    "answer": "Suffers catastrophic curse of dimensionality and memory blowup unless downsampled/featured first—whereas **CNNs** leverage spatial weight sharing (`3x3` convolutions!) cleanly!",
    "hint": "Weight-sharing spatial bias tames images."
  },
  {
    "id": "dl1_faq_15_audio_trees_vs_dl",
    "question": "Can you turn **Gradient Boosted Trees** on **raw audio waveforms** without spectral features?",
    "answer": "Barely! Without STFT/Mel-spectrogram engineering, tree cuts fail shift invariance—whereas raw-waveform CNNs/Transformers learn frequency filters directly!",
    "hint": "Time-shift invariance favors 1D Conv/Attention."
  },
  {
    "id": "dl1_faq_16_debugging_diff",
    "question": "Compare **Interpretability of Errors (`Failure Debugging`)**: Classical vs DL.",
    "answer": "In linear/SVM/RVM models you inspect weight weights or bad rows cleanly; in deep nets you audit activation maps, gradient norms, & dataset slice embeddings.",
    "hint": "Different debugging toolkits."
  },
  {
    "id": "dl1_faq_17_vram_training_overhead",
    "question": "Why does **Deep Learning** require vast **RAM / VRAM** during training (`much bigger than final model weights alone!`)?",
    "answer": "Backpropagation MUST store every forward layer's intermediate activation tensors (`Activations + Optimizer States like Adam's m, v` = `4x–12x` model weight bytes!)!",
    "hint": "Stored activations & Adam states inflate training VRAM."
  },
  {
    "id": "dl1_faq_18_adam_16_bytes_rule",
    "question": "Check quick calculation: Why do **AdamW optimizer states** triple/quadruple static VRAM vs pure weight inference?",
    "answer": "Each `FP32` param (`4 bytes`) tracks weight + gradient (`4B`) + Adam first moment `m` (`4B`) + Adam second moment `v` (`4B`) = **`16 bytes/param` (`plus activations!`)**!",
    "hint": "16 bytes per trainable param rule of thumb."
  },
  {
    "id": "dl1_faq_19_500_photos_transfer",
    "question": "Suppose you have `500` clean product photos per category (`10` classes). Should you train a **CNN from scratch** or use **Transfer Learning / Linear on CLIP**?",
    "answer": "**Transfer Learning / Linear on pretrained Vision Backbone!** `5,000` total photos overfits a scratch CNN badly while pretrained features nail `~97%` effortlessly!",
    "hint": "Always leverage pretrained representations under ~20k."
  },
  {
    "id": "dl1_faq_20_fundamentals_stay_mandatory",
    "question": "Does **Deep Learning** replace the classical ML fundamentals you learned (`bias-variance, cross-validation, scaling, regularization, AUC`)?",
    "answer": "**NEVER!** Deep Nets obey **exact same generalization laws**—preventing data leakage, balancing bias/variance via weight decay/dropout, & reading ROC curves stay equally crucial!",
    "hint": "Classical ML theory underpins ALL Deep Learning!"
  },
  {
    "id": "dl1_faq_21_topic1_lab_crossover",
    "question": "Look at **`Topic 1 Lab`**: why did `Logistic Regression` plateau near `~55%` on the 6D radial ring regardless of `N` while 3-layer ReLU climbed `> 90%`?",
    "answer": "Radial threshold `x_1^2 + x_2^2 > 1.8` is **strictly non-linear** (`impossible for flat hyperplanes regardless of sample count`), whereas ReLU bends cleanly into circular boundaries!",
    "hint": "Model capacity bias vs scaling!"
  },
  {
    "id": "dl1_faq_22_scaling_vital_in_dl",
    "question": "Can **Feature Normalization (`StandardScaler / LayerNorm`)** be skipped in Deep Learning since layers learn arbitrary weights?",
    "answer": "**NO!** Unscaled `[0..1]` + `[0..1e6]` inputs destabilize initial logits, saturate activations, explode gradients, and ruin optimizer step directions cleanly!",
    "hint": "Normalization stays vital inside DL too."
  },
  {
    "id": "dl1_faq_23_reproducibility_compare",
    "question": "Compare **Training Reproducibility**: `Convex SVM / Ridge` vs `Stochastic Multi-Layer Deep Net`.",
    "answer": "Convex SVM converges deterministically (`same w* always`); Deep Nets navigate non-convex loss landscapes depending subtly on random seeds & batch shuffling (`use seed pinning!`).",
    "hint": "Convex deterministic vs stochastic non-convex."
  },
  {
    "id": "dl1_faq_24_multimodal_dl_plus_gbdt",
    "question": "When would an enterprise run **BOTH Classical ML AND Deep Learning** inside ONE production system?",
    "answer": "Commonly! e.g. A **Deep Transformer** embeds customer support text + a **Vision CNN** scores damaged item photos -> BOTH feed into one **XGBoost / Logistic Risk Engine** alongside customer account tables!",
    "hint": "Multimodal DL encoders feeding tabular GBDT!"
  },
  {
    "id": "dl1_faq_25_ml_vs_dl_one_liner",
    "question": "Summarize **Machine Learning vs Deep Learning** in one crisp career rule.",
    "answer": "Pick **Classical ML (`GBDT, SVM, Linear`)** for structured tabular data, tight CPUs, and smaller N; pick **Deep Learning** (`or pretrained embeddings!`) for complex unstructured vision, text, audio, and massive scale.",
    "hint": "Tabular/Small -> Classical ML; Perceptual/Massive -> Deep Learning."
  }
];

export default questions;
