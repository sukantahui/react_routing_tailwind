const questions = [
  {
    "id": "dl5_faq_1_4_dl_flagships",
    "question": "Name the **4 signature application areas** transformed most profoundly by Deep Learning.",
    "answer": "**Computer Vision (`CNN/ViT/Diffusion`)**, **NLP & Code (`Transformers/LLMs`)**, **Speech & Robotics (`Whisper/RL`)**, and **AI for Science (`AlphaFold/GraphCast`)**.",
    "hint": "Vision, Language, Speech, Science."
  },
  {
    "id": "dl5_faq_2_cnn_weight_sharing_200kx",
    "question": "Why does **weight sharing (`3x3` kernels)** make CNNs vastly superior to MLPs on high-resolution images?",
    "answer": "Sharing strictly 9 filter weights per channel across all pixel patches cuts Layer-1 parameters by **`200,000x+` on HD video** while guaranteeing shift detection anywhere!",
    "hint": "Exploits spatial translation invariance."
  },
  {
    "id": "dl5_faq_3_topic5_lab_shift_invar",
    "question": "In **`Topic 5 Lab`**, how did **Conv2D + Global Max-Pool** score identically (`6.0 == 6.0`) regardless of where the bar sat?",
    "answer": "Because convolution evaluates the exact same local `3x3` filter everywhere cleanly, and Max-Pool fires identically wherever peak match lands (`translation invariance`)!",
    "hint": "Shared kernel + global pooling."
  },
  {
    "id": "dl5_faq_4_cls_det_seg_diff",
    "question": "Differentiate **Image Classification**, **Object Detection (`YOLO`)**, and **Semantic Segmentation (`U-Net / SAM`)**.",
    "answer": "Classification = 1 whole-image label; Detection = bounding boxes `[x,y,w,h]` + labels per object; Segmentation = **per-pixel class mask** across entire image!",
    "hint": "Whole image -> Boxes -> Pixels."
  },
  {
    "id": "dl5_faq_5_why_transformers_beat_rnn",
    "question": "Why did **Transformers (`Vaswani et al. 2017`)** largely replace **RNNs (`LSTM/GRU`)** cleanly in modern NLP?",
    "answer": "RNNs process tokens strictly sequentially `1-by-1` (`blocking GPU parallelism & forgetting long contexts`); Transformer **Self-Attention** connects ALL tokens simultaneously in parallel!",
    "hint": "Parallel attention kills sequential bottleneck."
  },
  {
    "id": "dl5_faq_6_rag_explained",
    "question": "What is **`RAG` (`Retrieval-Augmented Generation`)** and why do enterprises pair it with LLMs?",
    "answer": "Embeds verified private company docs into a Vector DB, retrieves top relevant passages per query, and grounds the LLM prompt strictly in retrieved facts (`reducing hallucination!`).",
    "hint": "External knowledge grounding for LLMs."
  },
  {
    "id": "dl5_faq_7_nmt_attention_win",
    "question": "Why did **Neural Machine Translation (`Seq2Seq + Attention`)** destroy statistical phrase-table translators?",
    "answer": "Contextual attention aligns flexible non-monotonic word orderings (`e.g. German/Japanese verb endings`) and resolves idioms cleanly from full sentence representation!",
    "hint": "Full-sentence context vs local word tables."
  },
  {
    "id": "dl5_faq_8_alphafold_impact",
    "question": "What makes **`AlphaFold` (`Protein Structure Prediction`)** arguably Deep Learning's greatest scientific triumph?",
    "answer": "Predicted 3D coordinates of `200+ Million` proteins down to atomic `~1 Angstrom` precision straight from 1D sequences—solving a 50-year biology grand challenge!",
    "hint": "Replaced years of lab work with geometric AI."
  },
  {
    "id": "dl5_faq_9_graphcast_weather",
    "question": "How does **DeepMind `GraphCast`** achieve **`1,000x` speedup** in global 10-day weather forecasting cleanly?",
    "answer": "Learns earth atmospheric state transitions over spherical Graph Neural Nets (`40` years of historical observations), cutting supercomputer PDE runs down to `< 1 minute`!",
    "hint": "Learned neural PDE surrogate on sphere GNN."
  },
  {
    "id": "dl5_faq_10_whisper_asr_pipeline",
    "question": "Explain how **`Whisper` / Speech Recognition** transforms raw sound waveforms into text tokens cleanly.",
    "answer": "Converts raw 1D audio waves -> 2D **Log-Mel Spectrograms** (`time x frequency`), passes through 1D Conv stem + Encoder-Decoder Transformer predicting subword transcripts!",
    "hint": "Audio -> Spectrogram -> Transformer ASR."
  },
  {
    "id": "dl5_faq_11_diffusion_models_def",
    "question": "What are **Diffusion Models (`Stable Diffusion / Sora`)** conceptually?",
    "answer": "Learn a deep neural U-Net/Transformer denoiser reversing gradual Gaussian noise corruption step-by-step to synthesize crisp high-res photos, video, or molecular structures!",
    "hint": "Iterative neural denoising from random static."
  },
  {
    "id": "dl5_faq_12_autonomous_sensor_fusion",
    "question": "Why does **Autonomous Driving** fuse `Vision Cameras` (`ViT / CNN`) with `LiDAR` (`3D Point Clouds`) instead of trusting 1 modality alone?",
    "answer": "Cameras capture rich semantic texture/signs (`blind in heavy fog/glare`); LiDAR measures exact millimeter 3D depth (`blind to stop-sign text colors`)—sensor fusion covers both cleanly!",
    "hint": "Complementary multi-sensor fusion."
  },
  {
    "id": "dl5_faq_13_medical_ai_constraints",
    "question": "Give **1 safety-critical constraint** differentiating **Consumer Photo Filtering** from **Medical Radiology CNNs**.",
    "answer": "Clinical AI demands strict subgroup fairness testing (`demographics, scanner vendors`), high sensitivity calibration (`don't miss tumors!`), and clear human saliency heatmaps (`Grad-CAM`).",
    "hint": "Clinical calibration & interpretability."
  },
  {
    "id": "dl5_faq_14_deep_rl_combo",
    "question": "How does **`Deep Reinforcement Learning` (`AlphaGo / Robotics`)** blend Deep Learning with sequential actions?",
    "answer": "Deep Neural Nets approximate high-dimensional visual/board value functions `V(s)` & action policies `pi(a|s)` directly over raw states without tabular Q-lookup!",
    "hint": "DL parameterizes Policy & Value networks."
  },
  {
    "id": "dl5_faq_15_two_tower_recsys",
    "question": "In **Recommender Systems (`YouTube / Spotify / Netflix`)**, what two-stage neural pipeline scales to **millions of items**?",
    "answer": "`Stage 1 (Two-Tower Neural Retrieval)` uses dot-product embeddings retrieving top `500` candidates in milliseconds -> `Stage 2 (Deep Ranking Net)` scores fine interaction features!",
    "hint": "Fast neural embedding retrieval + fine ranker."
  },
  {
    "id": "dl5_faq_16_vit_image_patches",
    "question": "True or False: 'Transformers (`ViT`) work ONLY on text, never images or audio.'",
    "answer": "**False!!** Splitting an image into `16 x 16` flat pixel **Patches** lets Vision Transformers (`ViT`) process photos with identical attention math (`leading modern multimodal unification!`).",
    "hint": "Image patches = visual tokens for ViT!"
  },
  {
    "id": "dl5_faq_17_quantization_distillation",
    "question": "Why do **Tiny Edge Deployments (`Smartphones / Microcontrollers`)** apply **Quantization (`FP32 -> INT8 / 4-bit`)** & **Distillation**?",
    "answer": "Reduces neural weight size **4x–8x**, doubles/quadruples memory bandwidth speed, and slashes mobile battery drain cleanly (`< 1%` accuracy loss!).",
    "hint": "Compact quantized weights for edge latency."
  },
  {
    "id": "dl5_faq_18_knowledge_distillation",
    "question": "What is **Knowledge Distillation** in production Deep Learning applications?",
    "answer": "Training a tiny fast **Student Net** cleanly to imitate the smooth soft output logits (`dark knowledge probabilities`) of a giant slow **Teacher Ensemble**!",
    "hint": "Compressing giant Teacher into fast Student."
  },
  {
    "id": "dl5_faq_19_soft_logits_rich_signal",
    "question": "Wait: why do smooth **Softmax Teacher Logits** teach a Student net faster than crisp `0/1` ground truth labels?",
    "answer": "Soft probabilities reveal **inter-class similarity structure** (`e.g. a dog picture looks 5% fox, 0.0001% truck`), providing richer gradient information per sample!",
    "hint": "Rich dark knowledge class similarities."
  },
  {
    "id": "dl5_faq_20_foundation_first_mvp",
    "question": "When building a startup MVP document classifier today, why try **Zero-Shot / Fine-Tuned Pretrained Encoder** BEFORE labeling `50,000` custom rows?",
    "answer": "Foundation models ALREADY encode grammar, world entities, and logic—achieving strong baseline accuracy on **0 to 200 labeled examples cleanly**!",
    "hint": "Pretrained zero/few-shot validation first."
  },
  {
    "id": "dl5_faq_21_gnn_message_passing",
    "question": "How do **Graph Neural Networks (`GNNs`)** work cleanly in Drug Discovery & Fraud Rings?",
    "answer": "Pass learned **Message-Passing** vector updates along connected graph edges (`atoms in molecules, accounts in bank transfer networks`) preserving permutation invariance cleanly!",
    "hint": "Neighborhood message aggregation on graphs."
  },
  {
    "id": "dl5_faq_22_memorization_privacy_risk",
    "question": "What ethical & privacy concern affects generative **Text & Medical Deep Learning models (`Memorization`)**?",
    "answer": "Oversized deep nets can occasionally **regurgitate verbatim sensitive training passages / faces** cleanly unless deduplicated & regularized via Differential Privacy!",
    "hint": "Preventing private training data memorization."
  },
  {
    "id": "dl5_faq_23_self_sup_defect_detection",
    "question": "Can **CNNs** or **Transformers** work effectively inside **Self-Supervised Anomaly Detection** (`factory defects without defect photos`)?",
    "answer": "**Yes!** Train Autoencoders / Pretrained patch memory strictly on **`Good/Normal` items** cleanly—defects spike high reconstruction error or embedding anomaly score automatically!",
    "hint": "One-class anomaly without rare defect labels."
  },
  {
    "id": "dl5_faq_24_why_no_cnn_on_csv",
    "question": "Look closely: why DON'T **Conv2D spatial filters** make sense on standard tabular customer CSVs (`[Age, Income, Score]`)?",
    "answer": "Neighboring CSV columns share ZERO physical 2D locality (`swapping col 1 and col 3 must keep predictions identical`), breaking spatial convolution assumptions!",
    "hint": "Tabular columns are permutation-invariant."
  },
  {
    "id": "dl5_faq_25_dl_apps_one_liner",
    "question": "Summarize **Applications of Deep Learning** cleanly in one architectural principle.",
    "answer": "Pairs modality-matched neural inductive biases (`CNN/ViT, Transformer, GNN`) with pretrained embeddings & multi-stage deployment (`quantization, RAG, safety slicing`) across vision, language, audio, and science.",
    "hint": "Modality -> Architecture -> Production Pipeline."
  }
];

export default questions;
