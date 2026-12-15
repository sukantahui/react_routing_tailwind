const questions = [
  {
    "id": "dl3_faq_1_rep_learning_def",
    "question": "Define **Representation Learning** cleanly in intuitive ML terms.",
    "answer": "Training multi-layer networks to automatically transform tangled raw sensory data into structured **embeddings `h`**, making downstream linear separation or semantic retrieval easy!",
    "hint": "Learning coordinate maps untangling manifolds."
  },
  {
    "id": "dl3_faq_2_manifold_hypothesis",
    "question": "What is the **Manifold Hypothesis** and how does it explain Deep Learning compression?",
    "answer": "Real natural signals (`human faces, clear English`) lie densely along tiny curved lower-dimensional surfaces (`manifolds`) inside gigantic ambient pixel/word space—which neural layers unroll!",
    "hint": "Low-D curved structure inside high-D noise."
  },
  {
    "id": "dl3_faq_3_why_final_layer_linear",
    "question": "Why is the final output layer of a huge Deep Classifier typically just **one simple linear matrix `W_out * h_L`**?",
    "answer": "Because preceding hidden layers (`h_1..h_L`) ALREADY untangled curved geometry into a cleanly **linearly separable embedding `h_L`**!",
    "hint": "Deep trunk linearizes problem for final matrix."
  },
  {
    "id": "dl3_faq_4_linear_probe_def",
    "question": "What is a **Linear Probe**, and what does it measure across hidden layers `h_1 -> h_2 -> ... -> h_L`?",
    "answer": "Training a simple Logistic/Linear model strictly on frozen layer `h_l` outputs (`zero gradient back into trunk`)—rising accuracy cleanly measures progressive representation untangling!",
    "hint": "Quantifies linear separability layer by layer."
  },
  {
    "id": "dl3_faq_5_local_vs_distributed",
    "question": "Distinguish **Local (`One-Hot`)** vs **Distributed** representations cleanly.",
    "answer": "Local dedicates 1 orthogonal slot per category (`zero similarity between words, needs N slots`); Distributed activates shared continuous semantic dimensions (`exponential 2^K expressivity`).",
    "hint": "Orthogonal buckets vs shared trait combinations."
  },
  {
    "id": "dl3_faq_6_cosine_in_embeddings",
    "question": "How does **Cosine Similarity (`h_A . h_B / (||h_A|| ||h_B||)`)** reveal representation quality inside NLP or Vision models?",
    "answer": "Semantically aligned queries (`'heart attack'` and `'cardiac arrest'`) land at high cosine (`> 0.85`), while unrelated topics sit near `0.0`!",
    "hint": "Geometric angle encodes semantic likeness."
  },
  {
    "id": "dl3_faq_7_king_queen_analogy",
    "question": "What famous arithmetic vector relationship showed Word Embeddings capture semantic structure geometrically?",
    "answer": "**`vec('King') - vec('Man') + vec('Woman') ≈ vec('Queen')`** (`Mikolov et al. 2013 Word2Vec`)!",
    "hint": "Linear vector analogy arithmetic."
  },
  {
    "id": "dl3_faq_8_early_vs_deep_cnn_feats",
    "question": "How do **Early CNN layers** compare qualitatively with **Deep CNN layers (`Layer 5+`)**?",
    "answer": "Early layers learn universal oriented **edges, color blobs & Gabor corners** (`reusable across ALL vision tasks!`); deep layers learn object-specific **faces, wheels, & dog ears**.",
    "hint": "Universal edges -> specialized object parts."
  },
  {
    "id": "dl3_faq_9_freeze_early_layers_transfer",
    "question": "Why does **Fine-Tuning** often freeze **Early Layers** cleanly when adapting pretrained models to tiny medical datasets?",
    "answer": "Early layers (`edges/curves`) ALREADY generalize universally cleanly—retraining millions of low-level parameters on 300 images risks wrecking stable edge filters!",
    "hint": "Protect universal low-level extractors."
  },
  {
    "id": "dl3_faq_10_autoencoder_bottleneck",
    "question": "What is an **Autoencoder (`Encoder -> Bottleneck z -> Decoder`)** in unsupervised representation learning?",
    "answer": "Compresses `x` down through a tight low-dim bottleneck **`z`** and reconstructs `x_hat ~ x`, forcing `z` to capture strictly core informative factors without human labels!",
    "hint": "Bottleneck compression learns latent structure."
  },
  {
    "id": "dl3_faq_11_linear_ae_equals_pca",
    "question": "Wait: if an Autoencoder bottleneck uses purely **Linear matrices (`no ReLU`)** with MSE loss, what classical ML algorithm does `z` recover cleanly?",
    "answer": "**Principal Component Analysis (`PCA` subspace!)** (`Baldi & Hornik 1989`)!",
    "hint": "Linear AE = PCA subspace!"
  },
  {
    "id": "dl3_faq_12_disentangled_def",
    "question": "Define **Disentangled Representation** and why researchers aim for it.",
    "answer": "Latent axes where changing `z_1` alters strictly **one causal factor (`e.g. smile angle`)** cleanly without corrupting `z_2` (`lighting` or `person identity`)!",
    "hint": "Modular independent latent controls."
  },
  {
    "id": "dl3_faq_13_contrastive_learning",
    "question": "How do **Self-Supervised Contrastive Learners (`CLIP, SimCLR`)** learn rich visual/text representations without manual labels?",
    "answer": "Pull matching pairs (`two crops of same cat` or `image + its caption`) **close together in embedding space** while pushing unmatched random pairs far apart!",
    "hint": "Positive pairs pull; negatives repel."
  },
  {
    "id": "dl3_faq_14_tsne_umap_audit",
    "question": "Explain why **t-SNE** and **UMAP** are widely used alongside Deep Learning hidden layers.",
    "answer": "Project `512-dim` learned embeddings cleanly down to `2D` scatter plots so engineers inspect class clustering, label noise, and edge anomalies visually!",
    "hint": "2D visualization of high-D embedding clusters."
  },
  {
    "id": "dl3_faq_15_tsne_global_warning",
    "question": "Caution check on `t-SNE`: can you measure **cluster sizes or long-range gaps** literally in a `t-SNE` 2D plot?",
    "answer": "**Careful (`NO!`)** — `t-SNE` preserves strictly local neighborhoods while distorting cluster densities & global gaps cleanly; trust `Linear Probes` or `Cosine` for true geometry metrics!",
    "hint": "Local neighbors accurate; global gaps skewed."
  },
  {
    "id": "dl3_faq_16_vector_dbs_rag",
    "question": "Why do **Modern Vector Databases (`pgvector, FAISS, Pinecone`)** power enterprise Search & RAG over deep representations?",
    "answer": "Index millions of dense semantic embeddings (`R^768 / R^1536`) for millisecond approximate nearest-neighbor meaning lookup beyond literal word matching!",
    "hint": "Millisecond semantic nearest-neighbor retrieval."
  },
  {
    "id": "dl3_faq_17_static_vs_contextual_emb",
    "question": "Compare **Static Word Embeddings (`Word2Vec`)** cleanly vs **Contextual Embeddings (`BERT / Transformers`)** on the word `'bank'`.",
    "answer": "`Word2Vec` assigns ONE fixed vector mixing `'river bank'` and `'money bank'`; **Transformer attention** outputs completely distinct contextual embeddings matching sentence meaning!",
    "hint": "1 fixed vector vs context-aware vectors."
  },
  {
    "id": "dl3_faq_18_representation_collapse",
    "question": "What happens in **Representation Collapse (`Mode Collapse`)** during naive self-supervised training?",
    "answer": "Encoder cheats contrastive/clustering loss by mapping **every input identically to ONE constant vector `z = [1, 0, ...]`** (`cured via contrastive negatives / variance regularization!`).",
    "hint": "Constant trivial output shortcut."
  },
  {
    "id": "dl3_faq_19_topic3_lab_insight",
    "question": "In **`Topic 3 Lab` (`two concentric circles`)**, why did Layer 2's Linear Probe climb cleanly to `100%` without modifying the `Linear Probe` code at all?",
    "answer": "Because the hidden ReLU layers learned geometric radius combinations lifting inner/outer circles onto opposing linear sides of Layer 2 space `h_2`!",
    "hint": "Untangled representation enables linear cut."
  },
  {
    "id": "dl3_faq_20_multimodal_fusion",
    "question": "When building a deep **Multimodal (`Text + Image + Audio`)** AI system, how do representations merge cleanly?",
    "answer": "Separate modality encoders map pixels, audio, and text into **compatible dimension embeddings**, which concatenate or cross-attend smoothly inside shared latent space!",
    "hint": "Shared vector space unites modalities."
  },
  {
    "id": "dl3_faq_21_info_bottleneck_gradual",
    "question": "Does a **Good Representation** necessarily discard `100%` of input noise immediately in Layer 1?",
    "answer": "No—early layers keep broad detail (`so downstream tasks stay flexible`), gradually contracting irrelevant nuisances (`pose/background clutter`) across deeper layers (**Information Bottleneck Principle**).",
    "hint": "Gradual nuisance stripping with depth."
  },
  {
    "id": "dl3_faq_22_adversarial_fragility",
    "question": "Explain **Adversarial Examples (`tiny invisible noise flipping class`)** via representation fragility!",
    "answer": "Inside huge high-dim spaces, adding carefully aligned imperceptible `eps * sign(grad)` ripples nudges latent trajectory across a nearby decision plane (`cured partly via adversarial training`).",
    "hint": "High-D directional accumulation shifts embedding."
  },
  {
    "id": "dl3_faq_23_freeze_vs_finetune_domain",
    "question": "True or False: 'Once an LLM/CNN representation is trained, only its final 1-layer head weighs task adaptation.'",
    "answer": "**Often True for Transfer (`Linear Probing`)**, yet **Full / LoRA Fine-Tuning** adjusts earlier representation layers slightly when target domains (`e.g. X-rays vs cats`) differ sharply!",
    "hint": "Freeze when close; adapt LoRA/trunk when domain shifts."
  },
  {
    "id": "dl3_faq_24_kernel_vs_dl_phi",
    "question": "Check quick mental analogy: What acts as an **automatic representation learner** inside Kernel SVM (`Module 006_006`) vs Deep Learning?",
    "answer": "Kernel SVM uses a **fixed predefined kernel basis `phi(x)`** (`RBF/Poly`), whereas **Deep Learning learns `phi(x)` dynamically from data via gradients**!",
    "hint": "Fixed analytical kernel vs gradient-learned feature map!"
  },
  {
    "id": "dl3_faq_25_rep_learning_one_liner",
    "question": "Summarize **Representation Learning** cleanly in one memorable definition.",
    "answer": "Automatically composes raw unstructured data into compact, distributed, linearly separable latent embeddings (`Edges -> Parts -> Concepts`) unifying downstream classification, transfer, and semantic search.",
    "hint": "Compositional hierarchy turning raw knots linearly flat."
  }
];

export default questions;
