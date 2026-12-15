import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic7_files/activation_selection_and_double_bug_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Activation function selection",
  "badgeCategory": "Architecture Playbook • Hidden Defaults vs Output-Loss Matched Heads",
  "heroSummary": "**Choosing the Right Activation Function** follows one crystal-clear two-tier architectural split: **Hidden Layers optimize gradient flow & representation curvature (`ReLU`, `GELU`, `Tanh` in RNNs)**, while **Output Layers strictly obey Target Geometry & Loss Algebra (`Identity` for MSE, `Sigmoid` for Binary/Multi-Label BCE, `Softmax` for Exclusive Multi-Class CE)**!",
  "kpis": [
    {
      "label": "Hidden Default",
      "value": "ReLU / GELU",
      "sub": "CNN/MLP -> ReLU | LLM/ViT -> GELU"
    },
    {
      "label": "Recurrent / RL",
      "value": "Tanh + Sigmoid",
      "sub": "Tanh state bound + Sigmoid gates"
    },
    {
      "label": "Binary Output",
      "value": "Sigmoid + BCE",
      "sub": "OR Multi-Label K Sigmoids + BCE"
    },
    {
      "label": "K-Class Output",
      "value": "Softmax + CE",
      "sub": "Regression -> Linear Identity + MSE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Two Distinct Decisions: Hidden Expressivity vs. Final Output Contract",
      "body": "Never pick activations by vague trend guessing! **Tier 1 (`Hidden Layers`)** picks non-linearities preserving clean gradient magnitudes (`avoiding vanishing Sigmoid stacks`) tuned to layer type (`Conv/MLP -> ReLU/Leaky/ELU`, `Transformers -> GELU/SwiGLU`, `LSTMs -> Sigmoid + Tanh`). **Tier 2 (`Output Head`)** MUST match your exact label domain (`Regression vs Binary vs Multi-Class vs Multi-Label`).",
      "bulletPoints": [
        "Hidden activations control **internal representation & gradient health**.",
        "Output activations enforce **probability or bounded prediction laws** paired with the right loss!",
        "Mixing up **Output Multi-Class (`Softmax`)** vs **Output Multi-Label (`K Sigmoids`)** is a top real-world error."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Pairing Output Activation & Loss Algebra Correctly Prevents Silent Bugs",
      "body": "Losses and output activations aren't modular LEGO bricks to snap blindly! **`BCEWithLogitsLoss`** expects raw unbounded `z` and computes `Sigmoid + BCE` cleanly internally; passing already-Sigmoided outputs silently applies **Double Sigmoid** (`destroying upper gradient reach!`). Similarly, **`CrossEntropyLoss`** embeds `LogSoftmax`—passing pre-Softmax probabilities slashes validation accuracy!",
      "bulletPoints": [
        "**Binary (`0/1`)**: 1 Logit -> Sigmoid (`inference`) + `BCEWithLogitsLoss` (`train`).",
        "**Multi-Class Exclusive (`Cat / Dog / Fox`)**: `K` Logits -> Softmax (`inference`) + `CrossEntropyLoss` (`train`).",
        "**Unbounded Regression (`R`)**: `1` Linear Logit (`no activation!`) + `MSE / Huber / MAE`."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Practical Selection Flowchart Across Real Neural Architectures",
      "body": "Walk cleanly down this 4-step checklist on every project: **(1) Tabular MLP / CNN hidden?** Start with **`ReLU` (`+ He Init + BatchNorm`)**; upgrade to **`GELU / SiLU`** if training deeper smoothness or Transformers, or **`Leaky ReLU`** if dead unit fraction exceeds `> 20%`. **(2) Sequence RNN/LSTM gates?** Keep **`Sigmoid` (`gates`) + `Tanh` (`memory`)**. **(3) Output Head?** Match target structure (`Linear / Sigmoid / Softmax / Softplus`). **(4) Mobile edge quantization?** Use **`ReLU6` or `HardSwish`**.",
      "bulletPoints": [
        "Always **align initialization with hidden choice**: **ReLU/Leaky -> He (`2/n`)**; **Tanh/Sigmoid -> Xavier (`1/n`)**.",
        "Avoid **mixing random activations per hidden layer** arbitrarily unless designing specialized gating blocks (`SwiGLU`).",
        "If dataset is **tiny tabular (< 1,000 rows)**, `Tanh` or `GELU` often yields smoother boundaries than spiky ReLU folds!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnosing When Your Current Activation Choice Should Be Swapped",
      "body": "Switch cleanly based on live telemetry rather than superstition: **(1) Hidden gradients near Layer 1 sit at `1e-7`** -> swap hidden `Sigmoid/Tanh` directly to **`ReLU + Skip / BatchNorm`**; **(2) >50% hidden activations pinned at exact `0.000`** -> swap `ReLU` to **`Leaky ReLU / GELU`** or lower Learning Rate; **(3) Predicted negative house prices collapse to `0`** -> remove output **`ReLU`** cleanly!",
      "bulletPoints": [
        "Monitor **Dead-Neuron Fraction** and **Layer Gradient Norms** during Sanity Checks (`Module 007_001 Topic 4`).",
        "Never blame ReLU if you simply forgot **`max(z)` shift invariance** inside custom Softmax!",
        "Verify framework logits-vs-probabilities convention right on API docs (`never double-activate!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Engine Pistons (`Hidden Activations`) vs. Vehicle Tires (`Output Head + Loss`)",
      "text": "You choose **turbo V6 pistons (`ReLU / GELU`)** cleanly inside the hood for smooth high-RPM power (`gradient flow`). Yet final tires MUST match exact road terrain: **rain tires (`Sigmoid + BCE`)** for binary yes/no, **track slicks (`Softmax + CE`)** for exclusive `1`-of-`K` classes, and **all-terrain unbounded suspension (`Linear + MSE`)** for real regression!"
    }
  ],
  "comparisonTable": {
    "title": "Master Activation Selection Blueprint: Task Role -> Activation + Init + Loss",
    "headers": [
      "Network Role / Task",
      "Best Activation Choice",
      "Matched Weight Init",
      "Matched Loss Function"
    ],
    "rows": [
      [
        "**Deep CNN / MLP Hidden**",
        "`ReLU` (`or GELU / LeakyReLU`)",
        "Kaiming **He (`2 / n_in`)**",
        "Set by final head"
      ],
      [
        "**Transformer FFN (`LLM / ViT`)**",
        "**`GELU` / `SwiGLU` (`SiLU`)**",
        "Scaled Normal (`LayerNorm`)",
        "Next-token `CrossEntropy`"
      ],
      [
        "**LSTM / GRU Recurrent Cell**",
        "`Sigmoid` (`gates`) + `Tanh` (`state`)",
        "Xavier + Orthogonal recurrent",
        "Seq Cross-Entropy / MSE"
      ],
      [
        "**Binary Output (`0 vs 1`)**",
        "`Sigmoid` (`probability`)",
        "Xavier / Glorot",
        "`BCEWithLogitsLoss`"
      ],
      [
        "**Exclusive Multi-Class (`K>=3`)**",
        "`Softmax` (`sum = 1`)",
        "Xavier / Glorot",
        "`CrossEntropyLoss`"
      ],
      [
        "**Multi-Label Non-Exclusive Tags**",
        "**`K` Independent `Sigmoids`**",
        "Xavier / Glorot",
        "Sum of `K` Binary CE losses"
      ],
      [
        "**Unbounded Regression (`R`)**",
        "**`Linear / Identity`** (`none!`)",
        "Xavier (`or linear output`)",
        "`MSE / Huber / MAE`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Output-Loss Coupling",
      "definition": "Selecting final activation and loss as a single algebraic unit (e.g. Logits + BCEWithLogits, Softmax + CE).",
      "relevance": "Cancels saturation tails cleanly and prevents Double-Activation bugs."
    },
    {
      "term": "Multi-Class vs Multi-Label",
      "definition": "Exclusive 1-of-K winner class (Softmax) vs multiple simultaneous non-exclusive attributes (K Sigmoids).",
      "relevance": "Top conceptual selection distinction in real vision & NLP tagging."
    },
    {
      "term": "SwiGLU (Swish-Gated Linear Unit)",
      "definition": "Modern Transformer FFN block multiplying Linear gate SiLU(x W_1) elementwise with Linear x W_2.",
      "relevance": "Powers LLaMA, PaLM, and modern foundation LLMs."
    },
    {
      "term": "Double Activation Bug",
      "definition": "Putting Sigmoid/Softmax in model forward pass AND calling a PyTorch/TF loss that applies Sigmoid/Softmax internally again.",
      "relevance": "Quietly degrades accuracy ceiling cleanly without errors."
    }
  ],
  "studioMode": "selection",
  "formulas": [
    {
      "name": "Multi-Label (`K` Independent Sigmoids) vs. Exclusive Multi-Class (`Softmax`)",
      "equation": "Multi-Label:   p_k = sigma(z_k)  (each p_k in (0,1), sum != 1)\nMulti-Class:   p_k = exp(z_k) / sum_j exp(z_j)  (sum p_k == 1.0)",
      "note": "Never confuse the two: labeling **'Sunny + Dog + Park'** uses `K` Sigmoids; classifying **'Digit 0..9'** uses Softmax!"
    },
    {
      "name": "Matched Hidden Init Pairing Rule (`Preserving Activation Std ≈ 1.0`)",
      "equation": "Tanh / Sigmoid / Linear  ==>  Xavier Var(W) = 1 / n_in\nReLU / Leaky ReLU / GELU ==>  He Kaiming Var(W) = 2 / n_in",
      "note": "Correct Init + Activation pairing prevents vanishing/exploding signals BEFORE batch #1 even finishes!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical X-Ray Multi-Condition Diagnosis (`14 Co-Occurring Pathologies`)",
      "title": "Why Switching Output Head From Softmax to `14` Sigmoids Jumped ChestX-ray AUC by `+18%`",
      "detail": "A patient X-ray commonly shows **Pneumonia AND Cardiomegaly AND Effusion simultaneously**! Initially deploying `14`-way **Softmax** forced the model to dilute probability `0.33 / 0.33 / 0.33` whenever multiple findings existed! Replacing Softmax strictly with **`14` independent Sigmoids (`BCEWithLogits`)** let all true positive conditions hit `0.90+` concurrently!",
      "outcome": "Classic clinical demonstration separating Multi-Label vs Multi-Class output heads."
    },
    {
      "domain": "Catching Silent `Double-Sigmoid` Inside Custom Binary Classifier",
      "title": "Fixing Stuck `0.50 -> 0.73` Compressed Predictions Instantly",
      "detail": "Applying `p = sigmoid(z)` inside `forward()` then feeding `p` into `BCEWithLogits(p, y)` computes **`BCE(sigmoid(sigmoid(z)), y)`**, bounding true max predicted probability inside `[0.500, 0.731]` (`since sigma(0)=0.50` and `sigma(1)=0.731`!) even when weights fly to infinity! Passing raw `z` directly recovers full `(0, 1)` range immediately.",
      "outcome": "Critical debugging check whenever classifier confidence refuses to cross `73%`!"
    }
  ],
  "pitfalls": [
    "Using **Softmax on multi-label tags** where `2+` labels co-occur simultaneously.",
    "Applying **`Sigmoid` or `Softmax` BEFORE `BCEWithLogitsLoss` / `CrossEntropyLoss`** (`Double Activation caps confidence inside [0.50, 0.73]!` ).",
    "Using **ReLU output** on general signed regression or **Sigmoid hidden layers** inside `10`-layer MLPs."
  ],
  "bestPractices": [
    "Always audit **(1) Task Output Domain -> Loss** and **(2) Depth -> Hidden Activation + Init** cleanly before coding layers.",
    "Name raw final pre-activation tensors clearly (`logits` vs `probs`) to eliminate Double-Sigmoid / Double-Softmax bugs permanently.",
    "Prefer **ReLU / GELU** inside deep feed-forward blocks and **Tanh + Sigmoid** inside recurrent state/gates."
  ],
  "hintPrompt": "Your binary classifier's validation predictions stay **trapped permanently between `0.50` and `0.73` (`never exceeding 0.7311!`)** even though training accuracy looks fair. Knowing **`sigma(0) = 0.50` and `sigma(1) = 0.7311`**, what EXACT activation bug happened inside your loss pipeline?",
  "diagnosticQuestions": [
    {
      "id": "ac7_q1",
      "scenario": "You are building a movie-genre tagger where a film can simultaneously be Action, Comedy, AND Sci-Fi. Which output head + loss is right?",
      "options": [
        {
          "label": "A",
          "text": "Softmax output + Categorical Cross-Entropy"
        },
        {
          "label": "B",
          "text": "Independent Sigmoid outputs per genre + sum of Binary Cross-Entropy losses"
        },
        {
          "label": "C",
          "text": "Single Tanh output + Hinge loss"
        },
        {
          "label": "D",
          "text": "ReLU output + MSE loss"
        }
      ],
      "correct": "B",
      "explanation": "Non-exclusive multi-label classification needs independent Sigmoid nodes so multiple genres can simultaneously score high."
    },
    {
      "id": "ac7_q2",
      "scenario": "Why do predictions cap weirdly inside [0.500, 0.731] if you pass `p = sigmoid(z)` into `BCEWithLogitsLoss`?",
      "options": [
        {
          "label": "A",
          "text": "Sigmoid gets applied TWICE: sigma(sigma(z)) maps (0, 1) strictly into (sigma(0)=0.50, sigma(1)=0.7311)!"
        },
        {
          "label": "B",
          "text": "BCE cancels weight biases cleanly"
        },
        {
          "label": "C",
          "text": "ReLU turns weights negative"
        },
        {
          "label": "D",
          "text": "Softmax divides by 2"
        }
      ],
      "correct": "A",
      "explanation": "Double-squashing maps [0, 1] into [0.50, 0.7311]; always feed raw unactivated logits z directly into Logit-based losses."
    }
  ],
  "teacherNote": "Prove BOTH **Multi-Label 2-Active Co-Occurrence Advantage (`Independent Sigmoids` vs `Softmax` dilution)** AND **Double-Sigmoid `[0.50, 0.731]` Compression Trap** numerically inside `Topic 7 Lab`!"
};

export default function Topic7() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="activation_selection_and_double_bug_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
