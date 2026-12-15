import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic1_files/ml_vs_dl_scaling_crossover_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Machine Learning vs Deep Learning",
  "badgeCategory": "Comparative Strategy • Features, Scaling Curves & Tool Selection",
  "heroSummary": "Choosing wisely between **Classical Machine Learning (`SVM, XGBoost, Ridge`)** and **Deep Learning (`CNN, MLP, Transformer`)** hinges on four concrete constraints: **Feature Engineering (`Manual vs Learned`)**, **Data Volume (`< 10k vs 1M+`)**, **Hardware Budget (`CPU vs GPU`)**, and **Modality (`Tabular vs Perceptual`)**!",
  "kpis": [
    {
      "label": "Feature Pipeline",
      "value": "Manual vs Learned",
      "sub": "Human domain vs automatic hierarchy"
    },
    {
      "label": "Tabular Champion",
      "value": "Classical (GBDT/SVM)",
      "sub": "Fast CPU wins on <50k Excel CSVs"
    },
    {
      "label": "Unstructured Champion",
      "value": "Deep Learning",
      "sub": "Images, Audio, Video, Natural Text"
    },
    {
      "label": "Small-Data Winner",
      "value": "Classical ML",
      "sub": "Strong inductive bias resists overfit"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Side-by-Side Pipeline Split: Feature Extraction Step vs. End-to-End",
      "body": "Look at the classical workflow: `Raw Photo -> Domain Engineer codes HOG/SIFT edge features -> Fit SVM/Random Forest`. Now look at **Deep Learning**: `Raw Photo -> Deep CNN learns edges, shapes & objects jointly with classifier -> Output`! The hidden feature extraction stage is absorbed **cleanly inside trainable network weights**.",
      "bulletPoints": [
        "Classical ML **decouples** feature extraction (`human expertise`) from shallow learning (`SVM, LogReg, GBDT`).",
        "Deep Learning **unifies** feature extraction and prediction inside ONE gradient-tuned computational graph.",
        "Hybrid bridge: **Pretrained DL embeddings (`CLIP / Sentence-BERT`) -> feed Classical `LogisticRegression / XGBoost`!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Andrew Ng's Data Scaling Curve Flips Winners Around ~10k–100k",
      "body": "With **`N = 800` patient blood records**, a `5,000,000`-parameter deep neural net memorizes noise catastrophically unless heavily constrained—while **`XGBoost` or `Ridge`** nails it in 0.1s! Yet give **`N = 10,000,000` labeled photos or text documents**: classical pipelines **plateau flat** (`human SIFT/TF-IDF tops out!`), whereas large Deep Nets keep scaling smoothly upward!",
      "bulletPoints": [
        "Classical ML = **Low variance, strong inductive structure** (`wins tiny data cleanly`).",
        "Deep Learning = **High capacity, flexible representations** (`hungry for diverse data or Transfer Learning!`).",
        "Note on Tabular Benchmarks (`Grinsztajn et al. NeurIPS`): **Tree ensembles (`XGBoost, CatBoost, LightGBM`) STILL regularly beat MLPs** on structured irregular Excel tables!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Decision Audit Checklist Before Opening PyTorch vs. Scikit-Learn",
      "body": "Evaluate your problem cleanly on 4 objective axes: **`Modality`** (`Pixels/Audio/Text -> DL`; `SQL Tables -> GBDT/SVM`), **`Data Budget`** (`< 5k scratch -> Classical` or `Transfer DL`), **`Compute/Energy SLA`** (`CPU sub-ms -> Linear/Tree`), and **`Audit Explainability`** (`Credit denial rules -> Linear/SHAP Trees`).",
      "bulletPoints": [
        "Never spin up multi-GPU PyTorch just to classify 1,500 structured CSV customer rows!",
        "Always run `LogisticRegression / LightGBM` FIRST as a **benchmark ceiling (`often matches complex DL effortlessly!`)**.",
        "If using Deep Learning on small images (`N = 500`), **NEVER train from scratch** — freeze a pretrained CNN/ViT backbone!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "The Best Hybrid Pattern: Deep Embeddings + Classical Heads!",
      "body": "In real enterprise teams (`with 200 internal product PDFs or 800 shop photos`), top practitioners skip fragile scratch DL AND skip weak raw TF-IDF: extract dense vectors cleanly via a **pretrained encoder (`ResNet / OpenAI / BGE`)**, then train an ultra-fast **Classical `LinearSVC` or `LogisticRegression`** on top!",
      "bulletPoints": [
        "Trains in **0.2 seconds on CPU** cleanly (`no GPU fine-tuning instability!`).",
        "Captures rich deep visual/semantic meaning cleanly even with `N = 100` labels.",
        "Maintains calibrated convex reproducibility of classical classifiers!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Precision Hand-Carved Tool (`Classical ML`) vs. Automated Gigafactory (`Deep Learning`)",
      "text": "To build **50 bespoke oak chairs** cleanly, a master carpenter with chisels (`Classical ML + domain features`) beats assembling a `$50M` robotic car plant (`Deep Net`)! Yet to produce **5,000,000 sedans** automatically, ONLY the robotic multi-stage gigafactory scales cleanly!"
    },
    {
      "title": "Ordering Pre-Made Engine Blocks (`Pretrained DL`) for a Custom Kart (`Linear Head`)",
      "text": "Don't forge steel pistons from raw ore (`scratch CNN`) when `N = 300` photos! Drop in a battle-tested pretrained Vision/Language encoder cleanly (`Transfer Learning`) and bolt a light `LinearSVC` steering head directly on top!"
    }
  ],
  "comparisonTable": {
    "title": "Comprehensive Engineering Comparison: Classical ML vs. Deep Learning",
    "headers": [
      "Dimension",
      "Classical Machine Learning (`SVM, GBDT, Ridge`)",
      "Deep Learning (`CNN, RNN, Transformer`)"
    ],
    "rows": [
      [
        "Feature Engineering",
        "**Human domain crafted** (`ratios, lags, TF-IDF`)",
        "**Learned automatically end-to-end across layers**"
      ],
      [
        "Data Hunger",
        "**Efficient (`50 – 50,000` rows)**",
        "**High (`10,000 – Billions` unless Transfer Learned)**"
      ],
      [
        "Tabular Spreadsheets",
        "**Consistent State-of-the-Art (`XGBoost / LightGBM`)**",
        "Often trails Trees (`needs special TabPFN/ResNet tricks`)"
      ],
      [
        "Images / Audio / Text",
        "Plateaus cleanly early on complex raw grids",
        "**Unmatched Dominant Architecture**"
      ],
      [
        "Training Compute",
        "**Minutes/Seconds on plain CPU**",
        "**GPU / TPU Tensor Clusters (`hours to weeks`)**"
      ],
      [
        "Native Interpretability",
        "Direct weights `coef_`, shallow Tree rules",
        "Post-hoc attention/saliency (`Grad-CAM, SHAP`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hand-Engineered Features",
      "definition": "Human domain transforms (`BMI, SIFT, MFCC, rolling average`) fed manually into classical models.",
      "relevance": "Primary bottleneck solved cleanly by Deep Learning."
    },
    {
      "term": "Tabular Data Advantage",
      "definition": "Empirical finding that GBDTs capture sharp threshold axes & missing values better than vanilla MLPs on tables.",
      "relevance": "Prevents misapplying DL to ordinary business CSVs."
    },
    {
      "term": "Scaling Crossover (`Data Curve`)",
      "definition": "Sample threshold where deep nets overtake classical feature saturation (`~10k–100k+ unstructured`).",
      "relevance": "Guides architecture selection vs dataset size."
    },
    {
      "term": "Deep Embedding + Linear Head",
      "definition": "Hybrid extracting fixed pretrained semantic features to train fast convex Logistic/SVM heads.",
      "relevance": "Highest-ROI pattern for tiny unstructured data."
    },
    {
      "term": "Latency vs. Capacity",
      "definition": "Inference speed gap between 0.05ms trees/linear vs 10ms+ multi-million param GPU forward passes.",
      "relevance": "Critical for real-time edge budgets."
    },
    {
      "term": "Transfer Learning",
      "definition": "Fine-tuning pretrained multi-layer representations onto small downstream tasks.",
      "relevance": "Slashes DL data requirement 100x!"
    }
  ],
  "studioMode": "scale",
  "formulas": [
    {
      "name": "Classical Pipeline vs. Deep End-to-End Composition",
      "equation": "Classical: x -> [Fixed Human Extract: phi(x)] -> Shallow Linear/Tree(phi)    vs.    Deep: x -> W_L(... ReLU(W_1 x)) [All Learned!]",
      "note": "Both map `x -> y_hat`, differing cleanly on whether feature builder `phi` stays hand-coded fixed or backprop-learned!"
    },
    {
      "name": "Empirical Model Selection Rule-of-Thumb",
      "equation": "Tabular (N < 50k): GBDT / SVM   |   Unstructured Scratch (N < 20k): Pretrained Embed + Linear / LoRA   |   Massive (N > 100k): Deep End-to-End",
      "note": "Always start from the lightest baseline matching modality & scale!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Fintech Loan Default Prediction (`N = 18,000 Tabular Applications, 42 Columns`)",
      "title": "Why `LightGBM` + `LogisticRegression` Beat a 5-Layer PyTorch MLP",
      "detail": "Columns mixed sparse skewed amounts (`Income`), categorical zip codes, and sharp business cutoff spikes (`Credit Score < 620`). A tuned 5-layer PyTorch MLP reached `0.812 ROC-AUC` in `4 minutes GPU`, while `LightGBM` achieved **`0.848 ROC-AUC` in `0.8 seconds CPU`** with clear SHAP audit reasons!",
      "outcome": "Shipped `LightGBM` cleanly (`faster, higher AUC, compliant SHAP explanations`)."
    },
    {
      "domain": "Medical Chest X-Ray Pneumonia Triage (`N = 5,800 Unstructured Images`)",
      "title": "Classical `HOG + SVM` vs. Fine-Tuned `ResNet-50`",
      "detail": "Hand-crafted `HOG edge histograms + RBF SVM` stalled at `81.4%` AUC (`fooled by hospital scan brightness & rib shadows`). Fine-tuning a pretrained ImageNet `ResNet-50` adapted multi-scale lung opacity detectors automatically!",
      "outcome": "Test AUC jumped cleanly to **`96.8%`**, justifying GPU deployment decisively."
    }
  ],
  "pitfalls": [
    "Reaching blindly for heavy Transformers/MLPs on small clean **CSV tables (`N = 2,000`)** simply because 'Deep Learning sounds impressive'!",
    "Training massive Deep CNNs from **random weights on 400 images** (`memorizes 100% train, bombs test cleanly` -> use Transfer Learning + Classical Head!).",
    "Skipping a simple `LogisticRegression / LightGBM` sanity baseline (`leaving you completely blind to whether GPU training even helped!`)."
  ],
  "bestPractices": [
    "Follow **Occam's Baseline Ladder**: Linear (`Ridge / LogReg`) -> GBDT (`LightGBM / XGBoost`) or `SVM` -> Deep Pretrained Transfer -> Scratch Deep Net.",
    "Match **Inductive Bias to Modality**: Tabular -> Trees; Spatial Pixels -> CNN/ViT; Sequential Text -> Transformer.",
    "Always log **Train Time (`GPU hours`), Inference Latency (`ms`), AND Data Budget** alongside accuracy cleanly."
  ],
  "hintPrompt": "You have TWO startup projects: **Project A** predicts hospital readmission from `3,500` clean patient spreadsheet columns (`Age, BP, Glucose, Insurance`); **Project B** flags defective welds across `150,000` live steel factory camera photos. Assign **Classical ML (`XGBoost/SVM`)** vs **Deep Learning (`CNN`)** cleanly and justify why switching them backfires!",
  "diagnosticQuestions": [
    {
      "id": "dl1_q1",
      "scenario": "Which fundamental step moves from manual human domain crafting (Classical ML) into automatic gradient optimization (Deep Learning)?",
      "options": [
        {
          "label": "A",
          "text": "Feature representation extraction (`learning hierarchical features directly from raw inputs`)"
        },
        {
          "label": "B",
          "text": "Train/Test data splitting"
        },
        {
          "label": "C",
          "text": "Evaluating Confusion Matrices cleanly"
        },
        {
          "label": "D",
          "text": "Collecting target ground-truth labels"
        }
      ],
      "correct": "A",
      "explanation": "Classical ML feeds human-engineered features into learners; Deep Learning learns multi-level representations directly via end-to-end backprop."
    },
    {
      "id": "dl1_q2",
      "scenario": "You must build a fraud detector quickly over 8,000 clean tabular bank rows mixing skewed income, missing cells, and numeric categories on CPU. Best starting choice?",
      "options": [
        {
          "label": "A",
          "text": "Randomly initialized 12-layer Dense Neural Net"
        },
        {
          "label": "B",
          "text": "Gradient Boosted Trees (`LightGBM / XGBoost`) benchmarked cleanly against Logistic/SVM"
        },
        {
          "label": "C",
          "text": "Train a 1-billion parameter Transformer from scratch"
        },
        {
          "label": "D",
          "text": "Pixel CNN over CSV integers"
        }
      ],
      "correct": "B",
      "explanation": "Tree ensembles dominate medium heterogeneous tabular spreadsheets in accuracy, speed, missing-value routing, and CPU efficiency."
    }
  ],
  "labFileName": "ml_vs_dl_scaling_crossover_lab.py",
  "teacherNote": "Prevent CV hype traps cleanly on Day 2: teach students **WHEN NOT to use Deep Learning** (`small/medium tabular Excel data -> LightGBM/SVM still rules!`) alongside **WHEN DL dominates** (`raw pixels, sound waves, language tokens, or Transfer Learning`)."
};

export default function Topic1() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
