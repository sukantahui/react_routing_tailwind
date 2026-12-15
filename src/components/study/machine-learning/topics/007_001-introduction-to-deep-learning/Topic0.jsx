import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic0_files/intro_dl_collapse_vs_relu_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Introduction to Deep Learning",
  "badgeCategory": "Segment 7 Opener • End-to-End Hierarchical Neural Intelligence",
  "heroSummary": "**Deep Learning** is a specialized subfield of Machine Learning utilizing **multi-layered artificial neural networks (`h_l = sigma(W_l h_{l-1} + b_l)`)** to learn hierarchical representations directly from raw unstructured data (`pixels, audio waves, subword text`)—scaling smoothly with massive datasets and parallel GPU compute!",
  "kpis": [
    {
      "label": "Taxonomy Nesting",
      "value": "AI > ML > Deep Learning",
      "sub": "Subset using multi-layer nets"
    },
    {
      "label": "Core Innovation",
      "value": "Hierarchical Layers",
      "sub": "Composes simple -> abstract features"
    },
    {
      "label": "Optimization Engine",
      "value": "Backprop + SGD/AdamW",
      "sub": "Chain rule gradients across depth"
    },
    {
      "label": "Modern Catalysts",
      "value": "Big Data + GPUs + ReLU",
      "sub": "AlexNet 2012 -> Transformers"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Nested Relationship Inside AI & Layered Composition",
      "body": "Picture three concentric circles: **Artificial Intelligence (`AI`)** covers any system exhibiting smart behavior; **Machine Learning (`ML`)** learns patterns statistically from data rather than hard-coded rules; and **Deep Learning (`DL`)** stacks **multiple non-linear transformation layers (`'depth'`)** so concepts assemble bottom-up (`pixels -> edges -> eyes -> faces`) automatically!",
      "bulletPoints": [
        "Shallow models (`Logistic Reg, SVM, 1-hidden MLP`) apply 1–2 transforms directly onto engineered inputs.",
        "**Deep networks** chain `L` parametric stages end-to-end (`h_L = f_L(... f_2(f_1(x)))`).",
        "Weights across ALL layers update simultaneously using scalar training loss gradients (`Backpropagation`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Depth Exploded Only After 2012 Despite 1986 Math",
      "body": "Wait—Backpropagation (`Rumelhart, Hinton, Williams`) existed back in **1986**! Why did Deep Learning wait 26 years until **AlexNet (`2012`)**? Three walls blocked progress cleanly until the 2010s: **(1) Tiny labeled data** (`ImageNet brought 1.2M labeled images`), **(2) Slow serial CPUs** (`CUDA GPUs unlocked 100x+ parallel matrix math`), and **(3) Vanishing Sigmoid gradients** (`cured by ReLU + Residual Skip Connections + LayerNorm/BatchNorm`)!",
      "bulletPoints": [
        "Data bottleneck broken (`ImageNet, CommonCrawl, billion-scale logs`).",
        "GPU Tensor Core parallelism turned week-long matrix multiplies into minutes.",
        "Architectural fixes (`ReLU, He Init, ResNet skips, AdamW`) stabilized 100+ layer gradient flow."
      ]
    },
    {
      "tag": "HOW",
      "heading": "End-to-End Optimization Through Differentiable Stacking",
      "body": "Every Deep Learning layer performs two steps cleanly: **Linear affine projection (`W_l * h + b_l`)** followed by **Element-wise Non-Linearity (`ReLU, GELU, Sigmoid`)**. Without that non-linearity between layers, stacking 100 matrices collapses algebraically back into **`1` shallow linear matrix (`W_100 ... W_1 x`)**!",
      "bulletPoints": [
        "Forward pass evaluates layer-by-layer up to task loss (`Cross-Entropy / MSE`).",
        "Backward pass applies **Multivariate Chain Rule** (`autograd`) computing exact gradients `∂Loss / ∂W_l`.",
        "Optimizer nudges millions/billions of parameters subtly downhill in mini-batches."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Deep Learning Is Right vs. When Classical ML Rules",
      "body": "Reach cleanly for **Deep Learning** on rich **unstructured perceptual modalities (`vision, audio, natural language, video, molecular graphs`)** and huge sample volumes (`> 50k`). On clean small/medium **tabular CSV spreadsheets (`< 10k rows`)**, Classical ML (`XGBoost, LightGBM, SVM, Ridge`) still routinely wins faster and cheaper!",
      "bulletPoints": [
        "Perceptual grids/sequences + Transfer Learning -> Deep Learning dominates.",
        "Medium heterogeneous Excel/SQL tables -> GBDTs (`XGBoost`) & linear baselines first!",
        "Strict low-power tiny edge hardware without NPU -> pruned linear / RVM / tiny quantized nets."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Automotive Assembly Line (`Stepwise Abstraction Hierarchy`)",
      "text": "Station 1 stamps flat steel into basic brackets (`Edges`); Station 2 welds doors & axles (`Parts`); Final assembly bolts engine + chassis into a drivable car (`Full Concept`). Deep Learning learns **every assembly station's tool settings jointly from test-drive feedback**!"
    },
    {
      "title": "Folding Paper Repeatedly (`Exponential Power of Depth`)",
      "text": "Making `2^10 = 1,024` symmetric zig-zag creases on a flat sheet takes **`10` sequential folds (`Depth 10`)**, NOT slicing 1,024 jagged cuts cleanly by hand (`Shallow Width`)!"
    }
  ],
  "comparisonTable": {
    "title": "Evolution of Learning Paradigms Across AI History",
    "headers": [
      "Era / Paradigm",
      "How Knowledge Forms",
      "Feature Engineering",
      "Best Suited Data"
    ],
    "rows": [
      [
        "**Symbolic Rule AI** (`1960s–80s`)",
        "Hand-written `if/else` expert trees",
        "100% manual rules",
        "Closed chess/tax logic"
      ],
      [
        "**Classical ML** (`SVM, RF, Ridge`)",
        "Statistical weight fit on tabular traits",
        "**Human-crafted features (`TF-IDF, SIFT, BMI`)**",
        "Small/medium clean tabular CSVs"
      ],
      [
        "**Deep Learning (`2012–Present`)**",
        "**Stacked hierarchical differentiable layers**",
        "**Learned end-to-end directly from raw pixels/text!**",
        "Massive images, audio, text, graphs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Deep Learning (DL)",
      "definition": "ML subclass training multi-layer (`depth >= 2` hidden) neural networks via gradient backpropagation.",
      "relevance": "Powers CV, LLMs, Speech, & Scientific AI."
    },
    {
      "term": "Depth vs. Width",
      "definition": "Number of sequential non-linear hidden layers (`L`) vs neurons inside each single layer.",
      "relevance": "Depth boosts compositional efficiency exponentially."
    },
    {
      "term": "Inductive Bias",
      "definition": "Architectural assumptions (`CNN locality, Transformer attention`) guiding how nets generalize unseen data.",
      "relevance": "Explains why architectures specialize by modality."
    },
    {
      "term": "AlexNet (2012)",
      "definition": "GPU-trained 8-layer CNN (`ReLU + Dropout`) slashing ImageNet error by ~10%, igniting modern DL era.",
      "relevance": "Historical watershed moment of GPU + ReLU + Data."
    },
    {
      "term": "End-to-End Learning",
      "definition": "Optimizing raw-input feature extractors and final classifier together from ONE unified task loss.",
      "relevance": "Replaces brittle multi-stage hand-engineered pipelines."
    },
    {
      "term": "Tensor",
      "definition": "Multi-dimensional numerical array (`0D scalar, 1D vector, 2D matrix, 3D/4D image batches`) flowing cleanly on GPUs.",
      "relevance": "Fundamental data structure of PyTorch/TF/NumPy."
    }
  ],
  "studioMode": "scale",
  "formulas": [
    {
      "name": "Multi-Layer Deep Network Forward Composition",
      "equation": "h^(l) = phi( W^(l) h^(l-1) + b^(l) )   for l = 1..L     |     y_hat = g_out( W^(L+1) h^(L) + b^(L+1) )",
      "note": "Remember: without non-linear activation **`phi`** (`ReLU, GELU`), `W^(2) W^(1) x` collapses into a single linear matrix!"
    },
    {
      "name": "Backpropagation Chain Rule (`Weight Update Mechanism`)",
      "equation": "grad_W^(l) = (dLoss / dh^(l)) * (dh^(l) / dW^(l))     ==>     W^(l) <- W^(l) - eta * grad_W^(l)",
      "note": "Efficient reverse-mode automatic differentiation reuses upstream errors cleanly from output back to input."
    }
  ],
  "caseStudies": [
    {
      "domain": "ImageNet Visual Recognition (`2012 Breakthrough`)",
      "title": "Replacing Hand-Crafted SIFT+SVM Pipelines With Deep ConvNets",
      "detail": "Prior to 2012, top teams hand-engineered edge histograms (`SIFT / HOG`) into linear/kernel SVMs (`plateauing near 26% Top-5 error`). Krizhevsky, Sutskever & Hinton stacked 5 convolutional layers + ReLU + GPU parallelism (`AlexNet`), learning pixel filters automatically!",
      "outcome": "Slashed Top-5 error instantly down to **`15.3%`** (`launching the modern AI wave`)."
    },
    {
      "domain": "Universal Function Approximation vs. Shallow Limits (`XOR Benchmark`)",
      "title": "Why Depth/Hidden Layer Solves Non-Linear Logic Seamlessly",
      "detail": "A single linear perceptron (`Depth 1`) stalls permanently at `50%` on XOR. Adding strictly ONE 2-neuron ReLU hidden layer bends coordinates cleanly inside intermediate hidden space `h` so output linear hyperplane separates all 4 quadrants cleanly!",
      "outcome": "`100%` clean decision separation demonstrated live in our Python Lab below."
    }
  ],
  "pitfalls": [
    "Thinking **Deep Learning always beats Classical ML on EVERY problem** (`XGBoost regularly beats MLPs on 5,000-row tabular CSVs cleanly at 1/100th the cost!`).",
    "Forgetting non-linear activation **`phi`** between stacked Linear layers (`100 stacked linear layers equal 1 single linear matrix!` ).",
    "Ignoring Transfer Learning (`trying to train a massive ResNet/Transformer from scratch on 300 images instead of fine-tuning pretrained backbones`!)."
  ],
  "bestPractices": [
    "Always benchmark fast **Classical ML (`Linear / GBDT / SVM`) baselines** FIRST before reaching for heavy multi-layer neural rigs.",
    "Verify **Tensor shapes (`Batch, Features` or `B, C, H, W`)** explicitly at every forward layer cleanly.",
    "Prefer **Pretrained Transfer Learning** whenever labeled target examples fall under ~20,000 perceptual samples."
  ],
  "hintPrompt": "Suppose an eager engineer builds a **50-layer deep network** `y_hat = W_50 (W_49 (... (W_1 x)))` WITHOUT placing any activation function (`no ReLU, no Sigmoid, no Tanh`) between the 50 matrices. Can this giant 50-layer network learn even a tiny 2D **parabola** `y = x^2` or **XOR**?",
  "diagnosticQuestions": [
    {
      "id": "dl0_q1",
      "scenario": "Why did Deep Learning surge suddenly in the 2010s despite Backpropagation already existing in 1986?",
      "options": [
        {
          "label": "A",
          "text": "Convergence of massive datasets (ImageNet/web text), parallel GPU matrix hardware, and stable activations/norms like ReLU"
        },
        {
          "label": "B",
          "text": "Because Calculus Chain Rule was first discovered in 2012"
        },
        {
          "label": "C",
          "text": "Because linear regression stopped working numerically on integers"
        },
        {
          "label": "D",
          "text": "CPUs replaced GPUs entirely cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Data scale, parallel CUDA GPU FLOPs, and non-vanishing ReLU/Skip designs unlocked training across many deep layers."
    },
    {
      "id": "dl0_q2",
      "scenario": "What happens mathematically if you stack 20 fully connected layers `h^(l) = W^(l) h^(l-1)` with ZERO non-linear activation functions between them?",
      "options": [
        {
          "label": "A",
          "text": "It approximates degree-20 polynomials cleanly"
        },
        {
          "label": "B",
          "text": "Multiplying 20 matrices collapses algebraically into ONE single linear matrix W_eq * x (zero non-linear power!)"
        },
        {
          "label": "C",
          "text": "It builds an RBF Kernel automatically"
        },
        {
          "label": "D",
          "text": "Training accuracy reaches 100% on XOR"
        }
      ],
      "correct": "B",
      "explanation": "Matrix multiplication is associative and closed under linearity; without non-linear phi(), arbitrary depth remains strictly linear."
    }
  ],
  "labFileName": "intro_dl_collapse_vs_relu_lab.py",
  "teacherNote": "Start Segment 7 with the **3-Circle Taxonomy (`AI > ML > DL`)** AND the **Missing-Activation Collapse Proof** (`50 linear matrices = 1 linear matrix`). Have students run `intro_dl_collapse_vs_relu_lab.py` so they watch a `10`-layer linear net fail `XOR` (`50%`) while a tiny `2`-layer ReLU net nails `100.0%`!"
};

export default function Topic0() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
