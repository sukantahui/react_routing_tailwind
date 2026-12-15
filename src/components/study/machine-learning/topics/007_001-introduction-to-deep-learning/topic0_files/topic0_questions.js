const questions = [
  {
    "id": "dl0_faq_1_ai_ml_dl_hierarchy",
    "question": "Clarify exact hierarchy among **Artificial Intelligence (`AI`)**, **Machine Learning (`ML`)**, and **Deep Learning (`DL`)**.",
    "answer": "`DL` sits strictly inside `ML`, which sits inside `AI` (`all Deep Learning is ML; NOT all ML is Deep Learning — e.g. SVM, Random Forests`).",
    "hint": "Concentric nested subsets."
  },
  {
    "id": "dl0_faq_2_why_called_deep",
    "question": "Why is the word **'Deep'** used inside **Deep Learning**?",
    "answer": "Refers strictly to chaining **many sequential hidden layers** (`depth L >> 1`) composing features hierarchically—NOT deeper philosophical understanding!",
    "hint": "Refers to layer count / graph depth."
  },
  {
    "id": "dl0_faq_3_why_wait_until_2012",
    "question": "Why didn't Deep Learning dominate in **1990** right after Backpropagation (`1986`) existed?",
    "answer": "Lacked **massive labeled data (`ImageNet`)**, lacked **massively parallel GPUs (`CUDA`)**, and lacked **ReLU / Normalization / ResNets** curing vanishing gradients across deep chains!",
    "hint": "Data + GPUs + Gradient-Flow fixes."
  },
  {
    "id": "dl0_faq_4_alexnet_2012",
    "question": "What landmark **2012 competition result** triggered the modern Deep Learning explosion?",
    "answer": "**AlexNet** (`Krizhevsky, Sutskever & Hinton`) slashed ImageNet error cleanly by >10 percentage points using GPU-trained CNNs + ReLU + Dropout!",
    "hint": "ImageNet 2012 AlexNet breakthrough."
  },
  {
    "id": "dl0_faq_5_no_activation_collapse",
    "question": "Prove mathematically why stacking **`100` linear matrix layers `h_l = W_l h_{l-1}`** without activations gains ZERO extra power.",
    "answer": "Matrix associative product `W_100 * ... * W_1` equals **ONE single matrix `W_eff`**, keeping input-output strictly affine!",
    "hint": "Associativity collapses linear chains."
  },
  {
    "id": "dl0_faq_6_xor_collapse_demo",
    "question": "In **`Topic 0 Lab`**, why did the 3-layer un-activated network fail `XOR` (`~50%`) while a 2-layer ReLU net passed `>= 96%`?",
    "answer": "Without ReLU, the 3-matrix product remained a single straight hyperplane incapable of separating opposite XOR diagonals; ReLU folded hidden quadrants linearly separable!",
    "hint": "ReLU folds space so output plane splits XOR."
  },
  {
    "id": "dl0_faq_7_end_to_end_learning",
    "question": "What is **End-to-End Learning** in Deep Neural Networks?",
    "answer": "Training feature-extraction layers AND final task prediction layers **jointly under one unified loss gradient** rather than hand-crafting features separately first.",
    "hint": "Unified loss optimizes entire pipeline."
  },
  {
    "id": "dl0_faq_8_width_vs_depth",
    "question": "Compare **Universal Approximation Theorem** (`width`) vs. **Depth Advantage** (`why go deep instead of 1 giant wide layer?`).",
    "answer": "One insanely wide layer *can* represent continuous functions mathematically yet often needs exponentially many neurons (`2^d`), whereas stacking **depth** captures hierarchical symmetries cleanly with exponentially fewer parameters!",
    "hint": "Depth buys exponential parameter efficiency."
  },
  {
    "id": "dl0_faq_9_when_reject_dl",
    "question": "When should a smart ML engineer **REJECT Deep Learning** and pick **Classical ML (`XGBoost / Logistic / SVM`)**?",
    "answer": "When tabular datasets are **small-to-medium (`N < 10,000`)**, need fast cheap CPU inference, or demand immediate direct feature explainability without GPU bills!",
    "hint": "Small clean tables favor GBDT / SVM."
  },
  {
    "id": "dl0_faq_10_transfer_learning_intro",
    "question": "What is **Transfer Learning** and why does it unlock Deep Learning on small (`500`-image) custom projects?",
    "answer": "Reuses frozen/lightly-tuned early edge-and-shape layers from a giant pretrained model (`ImageNet / LLM`) and trains strictly a lightweight final head on your 500 samples!",
    "hint": "Standing on pretrained feature shoulders."
  },
  {
    "id": "dl0_faq_11_tensor_def",
    "question": "Define a **Tensor** plainly inside Deep Learning frameworks (`PyTorch / NumPy`).",
    "answer": "An `n`-dimensional numeric array: `0D` loss scalar, `1D` bias vector, `2D` `(Batch, Features)` table, `4D` `(Batch, Channels, H, W)` image grid!",
    "hint": "Unified array abstraction across GPUs."
  },
  {
    "id": "dl0_faq_12_3_pillars_dl_loop",
    "question": "What three things form EVERY supervised Deep Learning training loop?",
    "answer": "**(1) Forward Network `f(x; W)`**, **(2) Scalar Differentiable Loss `L(y_hat, y)`**, and **(3) Gradient Optimizer (`SGD / AdamW`) updating `W` backward via chain rule**!",
    "hint": "Architecture + Loss + Optimizer."
  },
  {
    "id": "dl0_faq_13_self_supervised_dl",
    "question": "Can Deep Learning operate cleanly in **Unsupervised / Self-Supervised** regimes (`without manual labels y`)?",
    "answer": "**Yes!** Autoencoders, Contrastive Learning (`CLIP/SimCLR`), and Masked/Next-Token Prediction (`GPT / BERT`) power modern foundation models from raw unlabeled data!",
    "hint": "Self-supervised DL drives LLMs."
  },
  {
    "id": "dl0_faq_14_why_gpus_crush_cpus",
    "question": "Why are **GPUs (`Graphics Processing Units`)** 50x–100x faster than CPUs on Deep Neural Networks?",
    "answer": "Neural forward/backward passes consist overwhelmingly of gigantic parallel dense matrix multiplications (`GEMM`), matching GPUs' thousands of SIMD arithmetic cores natively!",
    "hint": "Massive matrix SIMD parallelism."
  },
  {
    "id": "dl0_faq_15_foundation_era_dl",
    "question": "What is **Zero-Shot / Fine-Tuned Foundation Model** impact on modern DL workflows?",
    "answer": "Rather than training a custom network from random initialization (`random noise`), engineers routinely prompt or LoRA-finetune giant pretrained Transformers cleanly in hours!",
    "hint": "Foundation Era shift."
  },
  {
    "id": "dl0_faq_16_huge_lr_divergence",
    "question": "What happens if you train a deep network with **Learning Rate (`eta`) set 100x too large**?",
    "answer": "Weight updates overshoot valleys wildly, causing loss to explode to **`NaN` / `infinity`** cleanly within a few steps!",
    "hint": "Exploding divergence at high LR."
  },
  {
    "id": "dl0_faq_17_tiny_lr_crawl",
    "question": "Conversely, what happens if **Learning Rate (`eta`) stays tiny (`1e-7`)** cleanly?",
    "answer": "Training stalls almost frozen (`painfully slow progress needing days for what `3e-4` solves in minutes`).",
    "hint": "Under-stepping wastes epochs."
  },
  {
    "id": "dl0_faq_18_symmetry_trap_zero_init",
    "question": "Why were **Random Weights Initialization** (`W ~ N(0, scale)`) mandatory instead of initializing ALL weights `W = 0.0`?",
    "answer": "Initializing every hidden neuron identically to `0.0` creates **Symmetry Trap (`all neurons inside a layer compute exact same outputs and exact same gradients forever!` )**!",
    "hint": "Breaks hidden-neuron symmetry cleanly!"
  },
  {
    "id": "dl0_faq_19_bias_zero_ok",
    "question": "Check that! Does Bias **`b = 0.0`** break symmetry when `W` is random, or is zero-init okay strictly for **`b`**?",
    "answer": "**Zero init `b = 0.0` IS completely fine!** Randomizing weight matrix `W` already breaks symmetry across neurons cleanly!",
    "hint": "Weights must be random; bias=0 is fine."
  },
  {
    "id": "dl0_faq_20_diff_programming",
    "question": "What does **Differentiable Programming** mean beyond classical static pipelines?",
    "answer": "Every module in a computation graph exposes clean exact analytic gradients (`PyTorch autograd`), letting neural blocks plug into physics engines, renderers, or routing dynamically!",
    "hint": "Composing learnable code modules via autograd."
  },
  {
    "id": "dl0_faq_21_tokens_via_embeddings",
    "question": "True or False: 'Deep Learning requires strictly numerical floating-point vectors (`cannot process human language`).'",
    "answer": "**False!** Tokenizers & **Embedding Lookup Layers (`word/subword ID -> dense R^d vectors`)** convert discrete words seamlessly into continuous differentiable tensors!",
    "hint": "Embeddings bridge discrete tokens to tensors."
  },
  {
    "id": "dl0_faq_22_resnet_skip_highway",
    "question": "Why did adding **BatchNorm / LayerNorm** alongside **Residual Connections (`y = F(x) + x`, ResNet 2015)** unlock 150+ layer networks?",
    "answer": "Skip highways (`+ x`) let loss gradients flow straight backward cleanly without decaying across 100 multiplications, curing degradation/vanishing gradients!",
    "hint": "Gradient highway shortcuts."
  },
  {
    "id": "dl0_faq_23_dl_interpretability",
    "question": "Compare **Interpretability** cleanly: `LinearSVC / Logistic Reg` vs `50-Layer Deep Net`.",
    "answer": "Linear models expose direct additive per-column weights `w_j`; Deep Nets rely on **post-hoc attribution tools (`Grad-CAM, Integrated Gradients, SHAP`)** over opaque layer chains.",
    "hint": "Transparent linear vs post-hoc deep attributions."
  },
  {
    "id": "dl0_faq_24_early_layers_vanish",
    "question": "In a **`5-Layer` network**, which layer weights learn fastest/strongest vs slowest if activations saturate (`Sigmoid`)?",
    "answer": "Earlier layers nearest inputs (`Layer 1`) receive tiny multiplied derivatives (`Vanishing Gradient`) — solved cleanly via **ReLU + Skip Connections**!",
    "hint": "Vanishing gradients hit early layers worst."
  },
  {
    "id": "dl0_faq_25_dl_intro_one_liner",
    "question": "Summarize **Deep Learning** cleanly in one memorable definition.",
    "answer": "Learns stacked hierarchical representations end-to-end directly from raw unstructured data via multi-layer differentiable transforms, backprop gradients, and parallel GPU compute.",
    "hint": "Depth + Activations + Backprop + GPU Data Scale."
  }
];

export default questions;
