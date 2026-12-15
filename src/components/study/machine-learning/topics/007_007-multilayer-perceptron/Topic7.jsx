import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic7_files/mlp_classification_3arm_spiral_lab.py?raw";
import noteText from "./topic7_files/topic7_notes.txt?raw";
import questions from "./topic7_files/topic7_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Classification using MLP",
  "badgeCategory": "Non-Linear Decision Engines • Spiral/Moon Separation, One-vs-All vs Joint Softmax & Metrics",
  "heroSummary": "**Classification using an MLP** turns dense nonlinear boundaries into industrial-grade discriminators—decoding **Binary Odds (`Sigmoid + ROC/PR-AUC + Tunable Threshold`)** or **Mutually Exclusive K-Class Probabilities (`Joint Softmax Boundaries`)**, carving **intertwining Spirals & Multi-Class Clusters cleanly at `95–99%+`**, and protecting unseen generalization with **Dropout + Early Stopping + L2**!",
  "kpis": [
    {
      "label": "Binary Decision Head",
      "value": "1 Unit + Sigmoid",
      "sub": "P(y=1|x) -> Predict 1 iff p >= threshold tau"
    },
    {
      "label": "K-Class Joint Head",
      "value": "K Units + Softmax",
      "sub": "Coupled competing boundaries in shared hidden space"
    },
    {
      "label": "Non-Linear Benchmark",
      "value": "3-Class Spiral Solved!",
      "sub": "Linear gets ~35%; 2-Hidden ReLU MLP hits ~95%+!"
    },
    {
      "label": "Overfit Defense Trio",
      "value": "L2 + Dropout + EarlyStop",
      "sub": "Restores best Val checkpoint (.copy()) cleanly!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Binary, Multi-Class Joint Competition & Multi-Label Classification Modes in MLPs",
      "body": "How does an MLP classify inputs across real problem shapes? **(1) Binary Classification**: single logit `z -> Sigmoid(z) in (0, 1)` predicts positive probability cleanly; **(2) Joint K-Class Classification**: `K` output logits share hidden representations `h^(L-1)`, then Softmax normalizes **`p_k = exp(z_k)/sum exp(z_j)`** so all `K` class regions compete cleanly to tile feature space (`Voronoi-like polytope partition!`); **(3) Multi-Label Tagging**: `K` independent Sigmoid thresholds evaluate concurrently without mutual competition!",
      "bulletPoints": [
        "Sharing **hidden representations across all `K` classes** beats training `K` separate isolated Binary Classifiers (`better data efficiency + coupled calibrated probabilities`!).",
        "Confusion Matrix `(K x K)` immediately exposes *which specific pair* of classes the MLP confuses most (`e.g. Digit 4 vs 9`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Deep MLPs Crush Linear Classifiers on Spirals & Coupled Multi-Class Manifolds",
      "body": "Think about a **3-Arm Intertwined Spiral (`Class 0, 1, 2` twisting `360+` degrees around origin)**: NO single hyperplane—not even One-vs-Rest Logistic Regression—can get past **`~35–42%` chance accuracy**! Yet a compact **`2 -> 32 -> 32 -> 3` ReLU MLP** stacks Layer 1 cuts and Layer 2 folds, twisting decision borders neatly along every spiral arm straight past **`94–99%`** accuracy!",
      "bulletPoints": [
        "**Imbalanced Class Warning**: Raw `Accuracy` tricks developers blindly (`predicting all 0s gets 99% on 1% positive fraud!`); ALWAYS track **Macro F1, Confusion Matrix, and PR-AUC**!",
        "**Overfitting Spiral Noise (`Early Stopping`)**: monitoring held-out Validation Loss restores `.copy()` peak weights cleanly before memorizing outliers!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "End-to-End Clean MLP Classification Pipeline (`Train-Split -> Scale -> MLP+Dropout/L2 -> Threshold`)",
      "body": "Follow this airtight 5-step classifier workflow: **(1) Stratified Train/Val/Test Split** (`preserving class percentages!`), **(2) Fit Train-Only `StandardScaler`** (`apply cleanly to Val & Test`), **(3) Construct He-Initialized ReLU/GELU MLP** (`with Dropout ~0.2 + L2`), **(4) Train with Adam / Momentum + Cosine Decay + Validation Early Stopping (`best_w.copy()`)**, and **(5) Evaluate Final Unseen Test Metrics (`Accuracy, Macro F1, Confusion Matrix, Threshold tau*` )!**",
      "bulletPoints": [
        "**Never peek Test Metrics while tuning `hidden_sizes` or `tau`**—do all selection strictly on **Validation**!",
        "Verify balanced initial confusion matrix / `~ln(K)` Epoch-0 loss before launching optimization."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "MLP Classifier vs. Logistic Regression vs. SVM vs. Gradient Boosted Trees",
      "body": "Choose **MLP Classifiers** cleanly when data exhibits **dense non-linear feature interactions**, **large dataset scale (`N = 50,000 -> 10M+` where Kernel RBF SVM `O(N^2)` chokes RAM!)**, **multi-output / multimodal embedding classification**, or **incremental mini-batch updates (`online learning`)**! Choose **Logistic** when `K`-classes separate linearly; choose **XGBoost/LightGBM** on compact tabular spreadsheets `< 10k` rows!",
      "bulletPoints": [
        "Recall `Kernel RBF SVM` scales **`O(N^2–N^3)`**, hitting memory walls above `N = 100k`, whereas Mini-Batch MLP classification scales strictly **`O(1)` memory per batch** cleanly to millions!",
        "Use class weights or tuned thresholds when misclassifying minority classes costs extra."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Shared Multi-Class Art Gallery (`Common Hidden Features Shared Across K Curators`)",
      "text": "Instead of forcing 10 independent binary guards to re-learn edges from scratch (`One-vs-Rest`), **1 MLP Hidden Backbone** learns shared shapes (`curves, loops, stems`), letting 10 lightweight Softmax Output heads collaborate cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "Classifier Selection Guide: Linear vs. Kernel SVM vs. Trees vs. MLP Classifier",
    "headers": [
      "Classifier",
      "Scalability (`N` Rows)",
      "Non-Linear Boundaries",
      "Primary Sweet Spot"
    ],
    "rows": [
      [
        "**Logistic Regression**",
        "Excellent (`O(NP)`)",
        "Strictly Linear planes only",
        "Fast interpretable baseline, high-D sparse text"
      ],
      [
        "**Kernel RBF SVM**",
        "Poor (`O(N^2–N^3)` >50k blows!)",
        "Smooth RBF decision curves",
        "Small/medium high-margin complex `N < 20,000`"
      ],
      [
        "**LightGBM / XGBoost**",
        "Fast (`O(N log N)`)",
        "Axis-aligned step partitions",
        "Structured mixed tabular tables (`< 100k` rows)"
      ],
      [
        "**MLP Classifier**",
        "**Linear `O(N)` Mini-Batch!**",
        "**Arbitrary Deep Spirals / Manifolds!**",
        "**Large non-linear data, Embeddings, Multimodal Heads**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Stratified Split",
      "definition": "Partitioning Train/Validation/Test folds while preserving exact original class label percentages cleanly across all splits.",
      "relevance": "Essential so small minority classes don't vanish unevenly from Validation/Test sets."
    },
    {
      "term": "Joint Softmax Classification",
      "definition": "Optimizing all K class output logits simultaneously atop shared hidden representations using Cross-Entropy.",
      "relevance": "Shares features efficiently across classes and yields calibrated sum-1 probabilities."
    },
    {
      "term": "Macro F1 Score",
      "definition": "Unweighted average of per-class F1 scores giving rare minority classes equal grading importance to majority classes.",
      "relevance": "Prevents majority-class accuracy from masking minority class failure."
    },
    {
      "term": "Kernel SVM O(N^2) Wall vs MLP",
      "definition": "Kernel Gram matrices grow quadratically with N whereas mini-batch MLPs maintain constant O(B) memory cleanly at N = 10M+.",
      "relevance": "Explains why deep MLPs replaced kernel SVMs across large-scale datasets."
    }
  ],
  "studioMode": "polytope",
  "formulas": [
    {
      "name": "Multi-Class MLP Joint Inference & Macro F1 Classification Quality",
      "equation": "y_pred = argmax_k Softmax(MLP_logits(x_std))_k     |     Macro F1 = (1/K) * sum_{k=1}^K (2 * P_k * R_k) / (P_k + R_k)",
      "note": "Pair **`Macro F1`** alongside Confusion Matrix inspections so class imbalances never disguise weak minority recall!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Hard Non-Linear Challenge: 3-Arm Twist Spiral (`Linear ~38%` vs `2-Hidden-Layer 2-32-32-3 ReLU MLP >=95%`!)",
      "title": "Watching a 2-Hidden ReLU MLP Untangle Three Tightly Spiraled Arms On Held-Out Test Points!",
      "detail": "Generate 3 intertwining spiral arms (`N = 450`, split cleanly `70% Train / 30% Test`): Linear Softmax scores only **`~35–42%`** (`hardly above 33% random guess!` ). Training a `2 -> 32 -> 32 -> 3` ReLU + L2 MLP with Momentum **crushes unseen Holdout Test Spiral Accuracy past `>= 93%` (`with clean Macro F1`!)**!",
      "outcome": "Visually demonstrates industrial non-linear multi-class classification power."
    }
  ],
  "pitfalls": [
    "Celebrating **`98.5%` Accuracy** on a dataset that is `98.5%` negative (`always check Confusion Matrix & Macro F1 / PR-AUC!`).",
    "Splitting randomly WITHOUT **`stratify=y`** on imbalanced classes (`Validation fold misses minority positives cleanly!` ).",
    "Forgetting **`model.eval()`** before generating Confusion Matrix predictions (`leaves Dropout randomness inside test predictions!`)."
  ],
  "bestPractices": [
    "Always build stratified splits and train-only standardization before training MLP classifiers.",
    "Track **Validation Loss + Macro F1** per epoch alongside `.copy()` Early Stopping.",
    "Compare directly against Logistic baseline AND scale to multi-class Softmax when classes >= 3."
  ],
  "hintPrompt": "You deploy a 4-class MLP Classifier (`A, B, C, D` with proportions `[70%, 15%, 10%, 5%]`) getting **`85%` raw accuracy**, yet looking at the **Confusion Matrix** shows `0` correct predictions on Classes `C` and `D`! Which single metric immediately exposes this flaw (`around ~0.40` instead of misleading `0.85`!), and what 2 training fixes rescue Classes `C` & `D`?",
  "diagnosticQuestions": [
    {
      "id": "mlp7_q1",
      "scenario": "Why do large-scale non-linear classification tasks (`N = 5,000,000 rows`) deploy Mini-Batch MLPs rather than RBF Kernel SVMs?",
      "options": [
        {
          "label": "A",
          "text": "Because SVMs cannot solve non-linear data"
        },
        {
          "label": "B",
          "text": "Because RBF Kernel matrices scale O(N^2–N^3) crashing memory on millions of rows, whereas Mini-Batch MLPs use constant O(B) RAM per step!"
        },
        {
          "label": "C",
          "text": "Because MLPs require 0 labels"
        },
        {
          "label": "D",
          "text": "Because Softmax runs only on N > 1M"
        }
      ],
      "correct": "B",
      "explanation": "Fixed hidden dimensions decouple compute/memory per batch from gigantic sample counts N."
    },
    {
      "id": "mlp7_q2",
      "scenario": "Why is `Macro F1` superior to raw Accuracy when grading a 5-class MLP on imbalanced medical categories (`85% Normal, 15% split across 4 diseases`)?",
      "options": [
        {
          "label": "A",
          "text": "Because Macro F1 ignores predictions"
        },
        {
          "label": "B",
          "text": "Because Macro F1 weights every class equally (1/5 each), catching zero-recall collapse on rare diseases masked by 85% accuracy!"
        },
        {
          "label": "C",
          "text": "Because Macro F1 turns Sigmoid into ReLU"
        },
        {
          "label": "D",
          "text": "Because Macro F1 uses Test mean standardization"
        }
      ],
      "correct": "B",
      "explanation": "Equal per-class averaging exposes minority class failures immediately."
    }
  ],
  "teacherNote": "Prove end-to-end **Multi-Class MLP Classification Power** on the classic **3-Arm Twist Spiral (`Test Split`)** in `Topic 7 Lab`: compare **Linear Softmax Ceiling (`~36–45%`)** cleanly against a **2-Hidden `2-32-32-3` ReLU + L2 MLP (`>= 93%` Unseen Test Accuracy + Macro F1!)**!"
};

export default function Topic7() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_classification_3arm_spiral_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
