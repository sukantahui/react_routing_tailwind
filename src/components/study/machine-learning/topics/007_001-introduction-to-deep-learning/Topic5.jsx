import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic5_files/cnn_2d_spatial_filter_vs_mlp_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Applications of Deep Learning",
  "badgeCategory": "Real-World Impact • Vision, NLP/LLMs, Speech & Scientific AI",
  "heroSummary": "Modern **Deep Learning** reshaped industries wherever rich perceptual grids, sequential context, or high-dimensional structures defeated brittle rules—spanning **Computer Vision (`CNN / ViT / Diffusion`)**, **Language & Code (`Transformers / LLMs`)**, **Speech & Robotics**, and **Scientific AI (`AlphaFold / Weather`)**!",
  "kpis": [
    {
      "label": "Computer Vision",
      "value": "CNN / ViT / YOLO",
      "sub": "Detection, Medical MRI, Autonomous"
    },
    {
      "label": "Language & Code",
      "value": "Transformer LLMs",
      "sub": "Translation, RAG, Reasoning Agents"
    },
    {
      "label": "Audio & Speech",
      "value": "Conformer / Whisper",
      "sub": "ASR, Noise Cancel, Voice Synthesis"
    },
    {
      "label": "AI for Science",
      "value": "AlphaFold / GNNs",
      "sub": "Proteins, Molecules & Climate PDE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mapping Modality Breakthroughs Across Four Major AI Pillars",
      "body": "Every flagship breakthrough pairs domain tensor structure cleanly with matching neural inductive bias: **2D Grids (`Vision`)** leverage translational ConvNets & Vision Transformers (`ViT`); **Long Sequences (`NLP/Code`)** exploit Multi-Head Self-Attention; **Waveforms (`Audio`)** pair Spectrogram Convolutions + Attention; **Molecules & Physics (`Science`)** harness Equivariant Graph Neural Networks (`GNNs`)!",
      "bulletPoints": [
        "Vision: Classification (`ResNet`), Real-Time Object Bounding (`YOLO`), Pixel Segmentation (`U-Net / SAM`), Generation (`Diffusion`).",
        "Language: Bidirectional semantic search (`BERT / Embeddings`), Autoregressive reasoning & coding (`GPT / Gemini / Claude`).",
        "Multimodal: Native unified audio-vision-text reasoning (`VLM / CLIP`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Deep Architectures Unlocked Previously 'Impossible' Tasks",
      "body": "Hand-coding grammar parse trees (`50,000 rules` breaking on slang!) or physical pixel edges (`shadow fails HOG!`) hit rigid brittle walls for 40 years. Deep neural networks **discover subtle statistical invariances directly across millions of diverse real-world examples**—generalizing smoothly across accents, camera angles, idioms, and molecular folds!",
      "bulletPoints": [
        "Automatic hierarchical invariance (`lighting, accent, phrasing, perspective`).",
        "Cross-modal alignment (`text query finding exact medical lesion or video frame cleanly`).",
        "Scaling capability (`bigger model + richer pretraining unlocks emergent multi-step reasoning`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Anatomy of Real Production Applications (`Behind the Scenes`)",
      "body": "Real shipped Deep Learning systems rarely deploy ONE naked classifier alone—instead they compose clean **multi-stage neural pipelines**: e.g. Autonomous Driving stitches `Multi-Camera Bird's-Eye ViT` -> `3D Object Tracker` -> `Trajectory Motion Planner`; Enterprise RAG combines `Dense Embedder + Vector DB + Cross-Encoder Reranker + LLM Generator`!",
      "bulletPoints": [
        "Medical Radiology: `U-Net` segments exact tumor pixels -> volume tracker flags growth across longitudinal CT scans.",
        "Self-Driving: fuses LiDAR point clouds (`PointNet`) + 360 cameras (`BEVFormer`) inside strict <20ms TensorRT budget.",
        "Drug Discovery: `AlphaFold` / `DiffDock` predicts 3D protein pocket folds & binding scores before costly wet-lab trials!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Practical Feasibility Checks Before Choosing Heavy Deep Apps",
      "body": "Exciting applications demand pragmatic engineering: evaluate **Latency SLA (`ms`)**, **Hallucination / False-Alarm Cost**, **Privacy / Edge On-Device Needs**, and **Labeled Data Reality (`or Pretrained APIs / Fine-Tuning`)** cleanly before building from scratch!",
      "bulletPoints": [
        "Medical / Legal / Aviation -> human-in-the-loop confidence gating & calibrated fallback mandatory.",
        "Tiny edge budget (`camera doorbell`) -> MobileNet / quantized tiny ViT cleanly over giant models.",
        "Off-the-shelf foundation capability exists (`OCR, Whisper ASR, CLIP`)? **Reuse pretrained first!**"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Matching Specialist Architectures to Sensory Organs",
      "text": "Just as biological evolution gave eyes spatial retinotopic visual cortices (**CNN/ViT**), ears temporal acoustic cochleas (**Conformer/Whisper**), and prefrontal cortex relational planning (**Transformers**), Deep Learning aligns each problem's **geometric structure** to a tailored neural architecture!"
    },
    {
      "title": "Turning 5-Year Quantum Simulations Into 5-Second Surrogate Forecasts",
      "text": "**AI for Science (`AlphaFold / GraphCast`)** trains deep graph networks over historical physics/crystal records—replacing brute-force differential equation loops with millisecond neural surrogates (`1,000x–10,000x` speedup!)."
    }
  ],
  "comparisonTable": {
    "title": "Flagship Deep Learning Domains, Inputs & Winning Architectures",
    "headers": [
      "Application Domain",
      "Raw Input Format",
      "Flagship Neural Architecture",
      "Canonical Real-World Products"
    ],
    "rows": [
      [
        "**Computer Vision**",
        "`(B, C, H, W)` RGB / Depth / MRI",
        "**CNN (`ResNet, YOLO, U-Net`), ViT, Diffusion**",
        "Face ID, Autonomous Perception, Cancer MRI Seg"
      ],
      [
        "**NLP & Generative AI**",
        "Variable Token IDs `(B, T)`",
        "**Transformer (`Self-Attention LLMs / BERT`)**",
        "AI Assistants, Machine Translation, Code Gen"
      ],
      [
        "**Speech & Audio**",
        "Waveforms / Mel-Spectrograms",
        "**Whisper / Conformer / WaveNet**",
        "Real-Time Transcription, Live Dubbing, ANC"
      ],
      [
        "**Scientific & Graph AI**",
        "3D Atom Graphs / Weather Grids",
        "**Evoformer (`AlphaFold`), GNNs, GraphCast**",
        "Protein Folding (`200M+`), Drug Screening, Climate"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Convolutional Neural Net (CNN)",
      "definition": "Spatial neural layer sliding shared small kernels (`3x3`) across image patches cleanly preserving translation symmetry.",
      "relevance": "Foundation of efficient visual perception."
    },
    {
      "term": "Transformer (Self-Attention)",
      "definition": "Architecture relating every sequence token directly to every other token (`Q K^T V`) in parallel without slow step-by-step RNNs.",
      "relevance": "Universal engine of LLMs, Vision ViT, & Multimodal AI."
    },
    {
      "term": "Semantic Segmentation (`U-Net`)",
      "definition": "Predicting an exact class label (`tumor vs healthy`) cleanly for **every single individual pixel** across an image.",
      "relevance": "Critical in medical scans & road lane masks."
    },
    {
      "term": "Generative Diffusion",
      "definition": "Iterative neural denoising transforming pure Gaussian noise step-by-step into coherent high-res photos, video, or molecules.",
      "relevance": "State-of-the-art image/protein synthesis."
    },
    {
      "term": "AlphaFold / AI4Science",
      "definition": "Deep geometric Evoformer predicting atomic 3D protein shapes cleanly straight from 1D amino acid strings.",
      "relevance": "Nobel-winning scientific AI breakthrough."
    },
    {
      "term": "Retrieval-Augmented Gen (RAG)",
      "definition": "Pairing learned neural embedding retrieval with LLM synthesis cleanly grounded inside verified external documents.",
      "relevance": "Reduces enterprise LLM hallucinations."
    }
  ],
  "studioMode": "apps",
  "formulas": [
    {
      "name": "Scaled Dot-Product Self-Attention (`Core Transformer Equation`)",
      "equation": "Attention(Q, K, V) = Softmax( (Q * K^T) / sqrt(d_k) ) * V",
      "note": "Powers modern LLMs, Whisper speech, Vision Transformers (`ViT`), and AlphaFold structural attention!"
    },
    {
      "name": "2D Discrete Convolution Feature Filter (`CNN Inductive Bias`)",
      "equation": "(I * K)(i, j) = sum_m sum_n I(i + m, j + n) * K(m, n)     (same tiny kernel K reused across all pixels!)",
      "note": "Weight sharing turns `3 Billion` naive MLP params on 1080p images cleanly down to tiny **`3 x 3 = 9`** weights per filter!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Diagnostic Medical Ophthalmology (`Diabetic Retinopathy Screening`)",
      "title": "Matching Ophthalmologist Consensus at Clinic Scale via CNNs",
      "detail": "Trained deep CNNs cleanly across >100,000 graded retinal fundus photographs (`detecting micro-aneurysms & hemorrhages automatically`), matching board-certified specialist F-scores cleanly in underserved rural clinics lacking specialists.",
      "outcome": "Deployed real-time automated triage flagging severe cases inside milliseconds."
    },
    {
      "domain": "Global 10-Day Weather Forecasting (`GraphCast GNN vs. Supercomputer PDEs`)",
      "title": "1,000x Energy & Speed Leap via Neural Earth Surrogates",
      "detail": "Classical Numerical Weather Prediction runs brute-force atmospheric fluid PDEs across thousands of supercomputer nodes for hours. DeepMind's multi-mesh Graph Neural Net (`GraphCast`), trained on 40 years of ERA5 atmospheric records, computes 10-day global forecasts cleanly in **under 1 minute on a single TPU**!",
      "outcome": "Higher global cyclone-track accuracy at 1,000x lower runtime energy."
    }
  ],
  "pitfalls": [
    "Deploying ungrounded LLMs directly in strict factual domains without **RAG citation checks or deterministic guardrails (`hallucination risk!`)**.",
    "Applying `CNN` blindly to tabular spreadsheets (`columns lack 2D spatial neighbor locality! Reordering columns shouldn't change predictions!`).",
    "Ignoring **inference quantization (`INT8 / FP16 / ONNX`)** until mobile edge deployment blows battery & latency targets."
  ],
  "bestPractices": [
    "Always match **Modality Geometry -> Architecture Inductive Bias** (`2D Grid -> CNN/ViT`, `Tokens -> Transformer`, `Graphs -> GNN`, `Tables -> GBDT`).",
    "Leverage **Foundation Models & Pretrained APIs** (`CLIP, Whisper, BERT, Open-weights LLMs`) first before custom multi-million scratch training.",
    "Keep human-in-the-loop calibration thresholds active across safety-critical CV (`medicine, autonomous driving`)."
  ],
  "hintPrompt": "Why does a **2D Convolution (`CNN`)** smash a dense **MLP** on photos (`even if both have 5 layers`), yet **fails conceptually** if applied over shuffled customer spreadsheet columns `[Age, ZipCode, Balance, Tenure]`?",
  "diagnosticQuestions": [
    {
      "id": "dl5_q1",
      "scenario": "Why do Convolutional Neural Networks (`CNNs`) leverage a far stronger inductive bias for images than dense MLPs?",
      "options": [
        {
          "label": "A",
          "text": "Local 3x3 weight sharing exploits 2D spatial neighbor correlation & translation invariance with orders-of-magnitude fewer parameters"
        },
        {
          "label": "B",
          "text": "CNNs discard pixel color values permanently"
        },
        {
          "label": "C",
          "text": "CNNs forbid ReLU activations"
        },
        {
          "label": "D",
          "text": "Dense MLPs cannot take vector inputs"
        }
      ],
      "correct": "A",
      "explanation": "Nearby pixels correlate tightly and edges appear anywhere across a frame, making shared sliding kernels exponentially efficient."
    },
    {
      "id": "dl5_q2",
      "scenario": "Which deep learning breakthrough revolutionized 3D molecular biology by predicting 200M+ protein shapes directly from amino acid sequences?",
      "options": [
        {
          "label": "A",
          "text": "AlphaFold (Evoformer / Attention-based structural geometry)"
        },
        {
          "label": "B",
          "text": "Linear Support Vector Machine"
        },
        {
          "label": "C",
          "text": "Bag-of-Words TF-IDF"
        },
        {
          "label": "D",
          "text": "K-Means clustering"
        }
      ],
      "correct": "A",
      "explanation": "DeepMind's AlphaFold replaced years of expensive X-ray crystallography guesses with deep geometric attention networks."
    }
  ],
  "labFileName": "cnn_2d_spatial_filter_vs_mlp_lab.py",
  "teacherNote": "Connect every application cleanly to **Weight Sharing / Inductive Bias** (`why CNN on grids, why Attention on tokens, why GNN on molecules`)! In **`Topic 5 Lab` (`cnn_2d_spatial_filter_vs_mlp_lab.py`)**, students literally watch a `3x3` shared convolution detect horizontal vs vertical edges across shifted 2D grids with just `9` parameters (`while an unrolled MLP breaks on translation shift!`)."
};

export default function Topic5() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
