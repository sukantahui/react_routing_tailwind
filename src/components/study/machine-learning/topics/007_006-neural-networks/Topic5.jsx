import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic5_files/output_layer_heads_and_dLdz_lab.py?raw";
import noteText from "./topic5_files/topic5_notes.txt?raw";
import questions from "./topic5_files/topic5_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Output layer",
  "badgeCategory": "Task Readout Head • Identity Regression, Sigmoid Binary & Softmax Multi-Class Contracts",
  "heroSummary": "The **Output Layer** translates abstract hidden features cleanly into the **exact shape, range, and probabilistic meaning demanded by your task**—pairing **Width `K` + Final Activation `g(z)` + Paired Loss Function** strictly across **Regression (`1 unit, Identity + MSE`)**, **Binary (`1 unit, Sigmoid + BCE`)**, and **Multi-Class (`K units, Softmax + CE`)**!",
  "kpis": [
    {
      "label": "Regression Head",
      "value": "1 Node, Identity f(z)=z",
      "sub": "Unbounded R prediction -> MSE / Huber Loss!"
    },
    {
      "label": "Binary Class Head",
      "value": "1 Node, Sigmoid",
      "sub": "Probability p in (0, 1) -> Binary Cross-Entropy!"
    },
    {
      "label": "Multi-Class Head",
      "value": "K Nodes, Softmax",
      "sub": "Simplex sum p_k = 1.0 -> Categorical CE!"
    },
    {
      "label": "Multi-Label Head",
      "value": "K Nodes, Indep. Sigmoid",
      "sub": "Non-exclusive tags (`Action + SciFi`) -> K BCEs!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Unbreakable Output Layer Triplets (`Width + Activation + Loss`)",
      "body": "Unlike hidden layers where ReLU dominates almost universally, the **Output Layer MUST strictly obey problem semantics**! Pick the wrong output activation and the network is mathematically *forbidden* from ever predicting correct answers! For example, wrapping Housing Prices inside `Sigmoid` pins predictions strictly inside `(0, 1)` forever—failing catastrophically when true prices sit at `$350,000`!",
      "bulletPoints": [
        "**Continuous Regression**: `K = 1` (`or D_y` multi-target), **`Identity` Linear Activation** (`g(z) = z` -> `(-Inf, +Inf)`), **`MSE / Huber Loss`**.",
        "**Binary Classification (`1` exclusive YES/NO)**: `K = 1`, **`Sigmoid` Activation** (`(0, 1)`), **`Binary Cross-Entropy Loss`**.",
        "**Multi-Class Classification (`K >= 3` mutually exclusive)**: `K` units, **`Softmax` Activation** (`sum p_k = 1`), **`Cross-Entropy Loss`**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Multi-Class (`Softmax`) vs. Multi-Label (`K Independent Sigmoids`): A Classic Bug",
      "body": "Look carefully at tagging a movie poster: **`[Action, Comedy, Sci-Fi]`** vs predicting **Digit `0..9` (`strictly ONE class only!`)**. For MNIST Digits `0..9`, classes compete mutually exclusively (`if Digit=7 is 95%, Digit=3 drops`), requiring **`Softmax` (`sum_k p_k == 1.0`)**! For Multi-Label Movie Tags (`a single film CAN be BOTH Action=0.92 AND Sci-Fi=0.88 simultaneously!`), Softmax fails—requiring **`K` independent `Sigmoid` probabilities (`sum can cleanly equal 1.80!`)**!",
      "bulletPoints": [
        "**Logits Mode (`from_logits=True` / `BCEWithLogitsLoss`)**: frameworks keep Output Layer **linear `z` at train time**, applying `log-sigmoid` / `logsumexp` fused inside the Loss for rock-solid numeric stability (`never overflows exp()`!).",
        "ReLU on Regression Output (`occasionally used strictly for guaranteed non-negative targets`) still risks killing negative initialized outputs permanently (`Dead Output ReLU!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Clean Gradient Symmetry Across All Output-Loss Pairs: `dL/dz = y_hat - y`",
      "body": "Why were **Linear + MSE**, **Sigmoid + BCE**, and **Softmax + Categorical CE** mathematically paired by history? Differentiate EVERY canonical pair cleanly: **(1) `d/dz [0.5*(z - y)^2] = z - y`**, **(2) `d/dz [BCE(sigma(z), y)] = sigma(z) - y`**, and **(3) `d/dz [CE(softmax(z), y)] = softmax(z) - y`**! All three paired combinations cancel activation derivative shrinkage completely, delivering pure clean residual `(prediction - truth)` directly back down!",
      "bulletPoints": [
        "Breaking pairs (`e.g. Sigmoid + MSE` or `ReLU + Softmax`) drops tiny `p*(1-p)` factors, stalling learning on confident errors!",
        "Output Layer counts strictly as the final parameterized layer of network depth."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Quick Lookup Checklist Before Coding Any Neural Head",
      "body": "Ask **3 immediate questions** before writing your final `nn.Linear(H, K)` line: **(1) Continuous numbers (`+/-`)?** -> `K=1, Linear + MSE/Huber`. **(2) Mutually exclusive class (`1 of K`)?** -> `K >= 2, Softmax + CE`. **(3) Independent non-exclusive checkmarks?** -> `K Sigmoids + BCE`!",
      "bulletPoints": [
        "Notice: for Binary (`K=2` mutually exclusive), **1 Sigmoid node** gives identical decision power (`with half the output weights!`) to **2 Softmax nodes**.",
        "For multi-output regression (`x_pos, y_pos`), set `K = 2` with pure `Identity Linear` heads."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Translators Speaking Exact Customer Language (`Price / Odds / Pie Chart / Checkboxes`)",
      "text": "Hidden neurons speak internal abstract vectors (`[0.8, 0.0, 2.3]`). Output Heads translate cleanly: **Identity** reports raw thermometer numbers; **Sigmoid** gives a single Coin-Flip probability; **Softmax** splits 100% pie slices cleanly across `K` rivals; **K Sigmoids** run `K` independent yes/no checkboxes!"
    }
  ],
  "comparisonTable": {
    "title": "Canonical Output Layer Contracts (`Task -> Width -> Activation -> Loss -> dL/dz`)",
    "headers": [
      "ML Task",
      "Output Width",
      "Activation `g(z)`",
      "Paired Loss Function",
      "Clean Error `dL/dz`"
    ],
    "rows": [
      [
        "**Continuous Regression**",
        "`1` (or `M` targets)",
        "**Identity `z`** (`unbounded!`)",
        "MSE / Half-MSE / Huber",
        "`y_hat - y`"
      ],
      [
        "**Binary Classification**",
        "`1` logit",
        "**Sigmoid `sigma(z)`** `(0, 1)`",
        "Binary Cross-Entropy (`BCE`)",
        "**`p - y`** (cancels `p(1-p)`!)"
      ],
      [
        "**Multi-Class (`1 of K`)**",
        "`K` logits (`K >= 3`)",
        "**Softmax** (`sum = 1.0`!)",
        "Categorical Cross-Entropy",
        "**`p_k - y_k`**"
      ],
      [
        "**Multi-Label (`Tags`)**",
        "`K` independent",
        "**Independent Sigmoids**",
        "Sum of `K` Binary CEs",
        "**`p_k - y_k`** per tag"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Output Layer",
      "definition": "Final parameterized layer transforming latent hidden activations into task-aligned predictions of exact shape and range.",
      "relevance": "Dictates valid output bounds, probability sums, and loss pairing."
    },
    {
      "term": "Raw Logits (z_out)",
      "definition": "Unnormalized real-valued scores produced right before Sigmoid or Softmax output transformation.",
      "relevance": "Used directly inside fused BCEWithLogits / CrossEntropyLoss for float stability."
    },
    {
      "term": "Probability Simplex (Softmax)",
      "definition": "Non-negative vector constraint p_k >= 0 summing strictly to 1.0 across mutually exclusive outcomes.",
      "relevance": "Forces competition among classes so raising one class lowers rivals."
    },
    {
      "term": "Canonical Link Pairing",
      "definition": "Matching Identity+MSE, Sigmoid+BCE, and Softmax+CE so output derivative cleanly equals prediction minus target.",
      "relevance": "Prevents gradient vanishing on saturated wrong output units."
    }
  ],
  "studioMode": "layers",
  "formulas": [
    {
      "name": "Softmax Simplex Guarantee & Unified Output Error `dL/dz`",
      "equation": "p_k = exp(z_k) / sum_{j=1}^K exp(z_j)   =>   sum_{k=1}^K p_k == 1.0   |   ALL Canonical Pairs: dL / dz == p - y",
      "note": "Always compute Softmax via **`z_shifted = z - max(z)`** (`logsumexp` safety) so large logits like `z = 1000` never overflow `exp()`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Diagnosing Output Activation Traps (`Sigmoid Regression` & `Softmax Multi-Label` vs Correct Heads)",
      "title": "Fixing Clamped Regression (`y > 1`) & Mutually Competitive Movie Tag Failures in One Line!",
      "detail": "Testing a Sigmoid output against real target `y = 2.5` hits an insurmountable wall (`Sigmoid <= 1.0` leaves permanent error `>= 1.5` forever!), and applying Softmax to multi-label tags `[1, 1, 0]` (`2 positive labels simultaneously!`) mathematically forbids both exceeding `0.5` simultaneously cleanly unless replaced by **`Identity`** and **`Independent Sigmoids`**!",
      "outcome": "Proves why Output Activation choice strictly bounds achievable accuracy."
    }
  ],
  "pitfalls": [
    "Putting **`Sigmoid` or `ReLU` carelessly on Regression Outputs** where ground-truth `y` can exceed `1.0` or go negative (`impossible fit bounds!`).",
    "Calling **`Softmax` twice** (`applying softmax inside model forward() AND passing to PyTorch CrossEntropyLoss` which expects raw logits and calls `log_softmax` again—cripples training badly!).",
    "Using **`Softmax` on Multi-Label datasets** (`forces probabilities summing cleanly to 1.0 when multiple tags hold simultaneously!`)."
  ],
  "bestPractices": [
    "Leave Output Head linear (`raw logits z`) inside training modules paired with numerically fused `BCEWithLogitsLoss` / `CrossEntropyLoss`.",
    "Always verify canonical Output + Loss pairing: Identity+MSE, Sigmoid+BCE, Softmax+CE.",
    "Double check multi-class vs multi-label requirements before choosing Softmax vs Independent Sigmoids."
  ],
  "hintPrompt": "Your image classifier sorts animals cleanly into **4 mutually exclusive categories (`Cat, Dog, Fox, Wolf`)**, with final logits `[2.0, 1.0, 0.0, -1.0]`. Which Output Layer activation maps logits into a clean `sum = 1.0` probability vector, and why would Softmax fail if an image contained BOTH a Cat AND a Dog?",
  "diagnosticQuestions": [
    {
      "id": "nn5_q1",
      "scenario": "You must predict continuous house prices ($80,000 to $950,000). Which Output Layer configuration belongs at the top of your neural network?",
      "options": [
        {
          "label": "A",
          "text": "Sigmoid output node + Binary Cross-Entropy"
        },
        {
          "label": "B",
          "text": "1 Output node with Linear Identity activation g(z) = z + MSE/Huber Loss!"
        },
        {
          "label": "C",
          "text": "10 Softmax output nodes"
        },
        {
          "label": "D",
          "text": "Tanh activation clamped [-1, +1]"
        }
      ],
      "correct": "B",
      "explanation": "Identity linear outputs span unbounded (-Inf, +Inf), allowing predictions directly at any continuous price magnitude."
    },
    {
      "id": "nn5_q2",
      "scenario": "Why does applying Sigmoid followed by PyTorch `CrossEntropyLoss` (`which internally runs LogSoftmax!`) cause severe training bugs?",
      "options": [
        {
          "label": "A",
          "text": "CrossEntropyLoss runs LogSoftmax on inputs assuming raw unbounded logits; feeding pre-squashed [0, 1] probabilities compresses contrast and weakens gradients!"
        },
        {
          "label": "B",
          "text": "Because Sigmoid flips negatives"
        },
        {
          "label": "C",
          "text": "Because LogSoftmax requires weights=0"
        },
        {
          "label": "D",
          "text": "Because CrossEntropyLoss supports only 1 unit"
        }
      ],
      "correct": "A",
      "explanation": "Never double-normalize probabilities into fused logit losses (`BCEWithLogitsLoss`, `CrossEntropyLoss`)."
    }
  ],
  "teacherNote": "Prove ALL Output Layer contracts inside `Topic 5 Lab`: **(1) Safe Shifted Softmax `z=1000` (`zero NaN!`) + Simplex Sum = `1.0`**, **(2) Sigmoid Regression Bound Failure (`y=2.5` wall!) vs Linear Identity Exact Fit**, and **(3) Unified Residual `dL/dz == y_hat - y` across Linear/Sigmoid/Softmax!**"
};

export default function Topic5() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="output_layer_heads_and_dLdz_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
