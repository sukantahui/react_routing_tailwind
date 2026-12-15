import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic6_files/function_ranges_codomain_audit_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Function ranges",
  "badgeCategory": "Codomain Contracts • Open vs Closed Bounds, Zero-Centering & Explosion Risks",
  "heroSummary": "Every activation function enforces a strict **Output Codomain (`Range`)**—dictating **valid probability normalization (`(0, 1)` vs `sum = 1`)**, **gradient zig-zag symmetry (`(-1, 1)` zero-centered vs `[0, +inf)` bias)**, **explosion stability (`bounded` RNN states)**, and **silent clipping bugs (`ReLU` erasing negative targets!)**!",
  "kpis": [
    {
      "label": "Discrete Step",
      "value": "{0, 1} or {-1, +1}",
      "sub": "2 isolated points only (no continuum)"
    },
    {
      "label": "Sigmoid Range",
      "value": "(0, 1) Strictly Open",
      "sub": "Valid single probabilities; positive mean bias"
    },
    {
      "label": "Tanh Range",
      "value": "(-1, +1) Zero-Cent.",
      "sub": "Symmetric signed signals around 0"
    },
    {
      "label": "ReLU / Linear",
      "value": "[0, +inf) / (-inf, +inf)",
      "sub": "Unbounded upper tails need Norm/Decay"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Codomain Taxonomy: Bounded Open, Discrete Binary, Half-Bounded & Unbounded",
      "body": "Inspect any activation output across extreme logits `z in [-inf, +inf]` to group all functions cleanly into **4 Codomain Shapes**: **(1) Discrete Set (`Step {0, 1}`)**, **(2) Strictly Bounded Open Intervals (`Sigmoid (0, 1)`, `Tanh (-1, +1)`, `Softmax (0, 1)^K` simplex)**, **(3) One-Sided Half-Bounded Ray (`ReLU [0, +inf)`)**, and **(4) Unbounded Entire Line (`Linear / Leaky ReLU (-inf, +inf)`)**.",
      "bulletPoints": [
        "**Open `(0, 1)` vs Closed `[0, 1]`**: Sigmoid/Softmax mathematically stay strictly inside `(0, 1)` (`log(p)` never crashes cleanly on true finite logits!).",
        "**Bounded Upper Limit (`Sigmoid, Tanh, ReLU6`)**: guarantees forward activations NEVER explode to `inf`, protecting RNNs & quantized chips!",
        "**Unbounded Positive (`ReLU, GELU, Identity`)**: keeps linear resolution arbitrarily high (`zero saturation damping above 0`!)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Output Range Contracts Break Training Silently When Mismatched With Targets",
      "body": "Consider three catastrophic range-target mismatches observed routinely in engineering: **(1) Predicting normalized `[-1, +1]` audio waveforms using `Sigmoid (0, 1)` output** -> loses 100% of negative wave amplitude!; **(2) Predicting house prices `[50k, 800k]` using `Sigmoid` or `Tanh` directly** -> hard ceiling clips every price beneath `+1.0`!; **(3) Predicting strictly non-negative counts/distances `[0, +inf)` vs arbitrary signed errors `(-inf, +inf)`**!",
      "bulletPoints": [
        "Notice **`Cross-Entropy` REQUIRES outputs cleanly inside `(0, 1)`** (`passing negative Tanh or >1 ReLU throws immediate math error / NaN`!).",
        "**`BatchNorm / LayerNorm`** shifts skewed positive `[0, +inf)` ReLU outputs smoothly back toward `zero mean` inside deep stacks!",
        "Watch **Derivative Range `f'(z)`** too: `Step {0}`, `Sigmoid (0, 0.25]`, `Tanh (0, 1]`, `ReLU {0, 1}`, `Leaky {alpha, 1}`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Rescaling & Shifting Output Ranges Cleanly (`Affine Codomain Mapping`)",
      "body": "Need a custom bounded interval **`[a, b]`** (`e.g. bounding robot steering within [-30, +30] degrees or normalized box coordinates [0, 1]`)? Simply apply an exact affine transform onto bounded bases: **`a + (b - a) * sigma(z)`** or **`mid + half_span * tanh(z)`**! Never clamp hard during backprop when smooth `(a, b)` squashing keeps gradients flowing cleanly inside target boundaries!",
      "bulletPoints": [
        "**Bounding Steering `[-30, +30]`**: use **`30.0 * tanh(z)`** cleanly.",
        "**Bounding Bounding-Box Width `> 0`**: use **`exp(z)`** or **`softplus(z) = ln(1 + e^z)`** (`strictly positive (0, +inf) without ReLU dead zone!` ).",
        "**Image Pixels `[-1, +1]` vs `[0, 1]`**: match **GAN generator final Tanh (`[-1, 1]`) vs Autoencoder final Sigmoid (`[0, 1]`)** strictly to data normalization!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Using Both Value Range `f(z)` AND Gradient Range `f'(z)` During Architecture Audits",
      "body": "Before accepting any model diagram, run a quick **Codomain Audit Table**: `(1)` Does output activation range match target `y` domain `[min(y), max(y)]`? `(2)` Does loss expect probabilities `(0, 1)`, probability simplex `sum = 1`, or unbounded raw logits `(-inf, +inf)`? `(3)` Does hidden gradient derivative stay `>= ~1.0` across active signals (`avoiding 0.25^L vanishing!`)?",
      "bulletPoints": [
        "Match **`y in [0, 1]` image pixels (`Autoencoder`)** cleanly with **Sigmoid**.",
        "Match **`y in [-1, 1]` image pixels (`DCGAN`)** cleanly with **Tanh**.",
        "Match **`y in (-inf, +inf)` regression targets** strictly with **Linear Identity** (`never ReLU or Sigmoid!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Electrical Voltage Rails Limiting What Signals Can Travel Down the Wire",
      "text": "A wire capped between **`0V` and `+1V` (`Sigmoid`)** literally CANNOT transmit `-0.5V` (`error clips completely!`). Switching rails cleanly to **`(-1V, +1V)` (`Tanh`)** handles signed directions, while removing upper rails (**`ReLU [0, +inf)`**) lets bright highlights climb smoothly without clipping!"
    }
  ],
  "comparisonTable": {
    "title": "Complete Output Range `f(z)` & Gradient Derivative Range `f'(z)` Map",
    "headers": [
      "Activation",
      "Function Range `f(z)`",
      "Derivative Range `f'(z)`",
      "Zero-Centered Output?"
    ],
    "rows": [
      [
        "**Step (`Heaviside`)**",
        "`{0, 1}` (Discrete)",
        "`{0}` (undefined at `0`)",
        "No (`{-1,+1}` Signum is)"
      ],
      [
        "**Sigmoid `sigma(z)`**",
        "`(0, 1)` strictly open",
        "`(0, 0.25]`",
        "No (`centered at +0.5`)"
      ],
      [
        "**Tanh `tanh(z)`**",
        "`(-1, +1)` strictly open",
        "`(0, 1.0]`",
        "**Yes (`centered at 0.0`)**"
      ],
      [
        "**ReLU `max(0, z)`**",
        "`[0, +infinity)`",
        "`{0, 1}`",
        "No (`>= 0` non-negative!)"
      ],
      [
        "**Leaky ReLU (`alpha=0.01`)**",
        "`(-infinity, +infinity)`",
        "`{0.01, 1.0}`",
        "Nearly (`small bias shift`)"
      ],
      [
        "**GELU (`z * Phi(z)`)**",
        "`[~ -0.170, +infinity)`",
        "`[~ -0.13, ~ +1.08]`",
        "Nearly (`slight negative dip`)"
      ],
      [
        "**Softmax (`K`-vec)**",
        "`(0, 1)^K`, **`sum = 1.0`**",
        "Coupled Jacobian `(-0.25, +0.25]`",
        "Unit probability simplex"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Codomain / Function Range",
      "definition": "Set of all achievable output values produced across every possible real input z in R.",
      "relevance": "Dictates valid target alignment and loss pairing."
    },
    {
      "term": "Bounded vs Unbounded Activation",
      "definition": "Output trapped inside finite ceiling/floor (Sigmoid, Tanh) vs climbing indefinitely upward (ReLU, Linear).",
      "relevance": "Governs RNN loop stability vs vanishing upper gradients."
    },
    {
      "term": "Open Interval (0, 1)",
      "definition": "Boundary endpoints 0 and 1 are approached asymptotically yet never touched at finite logits.",
      "relevance": "Guarantees log(p) stability away from extreme float underflow."
    },
    {
      "term": "Softplus Function",
      "definition": "Smooth positive approximation ln(1 + e^z) strictly spanning (0, +inf) whose derivative equals Sigmoid!",
      "relevance": "Ideal positive output for predicting standard deviations sigma > 0."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "Exact Affine Codomain Mapping (`Target Interval [a, b]`)",
      "equation": "Scale Sigmoid (0, 1) -> (a, b):   y_hat = a + (b - a) * sigma(z)\nScale Tanh (-1, +1) -> [-A, +A]:   y_hat = A * tanh(z)",
      "note": "Want positive standard deviations `sigma > 0` in probabilistic neural nets? Use **`softplus(z) = ln(1 + e^z) in (0, +inf)`**!"
    },
    {
      "name": "GELU Smooth Global Minimum Floor (`~ -0.170`)",
      "equation": "min_{z} [ z * Phi(z) ] ≈ -0.1700   occurring near z ≈ -0.751   ==>   Range = [-0.170, +infinity)",
      "note": "Even **GELU** isn't strictly monotonic near `z = -0.75`, gently dipping slightly negative before flattening to `0`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Training Collapse From Output Range Mismatch (`DCGAN Pixel Scaling`)",
      "title": "Why `[0, 1]` Image Preprocessing Paired With `Tanh` Generator Output Fails Dark Regions",
      "detail": "Suppose real target photos are scaled `[0, +1]` yet generator ends with `tanh(z) in (-1, +1)`. Even worse, reverse it: scale images cleanly into **`[-1, +1]`** while closing generator with **`Sigmoid (0, 1)`**—every shadow pixel `< 0` (`50%` of the entire photo!) turns **strictly unreachable (`black wall MSE penalty forever!`)**!",
      "outcome": "Matching decoder activation codomain identically to preprocessed target domain is mandatory."
    }
  ],
  "pitfalls": [
    "Assuming **`GELU` outputs `>= 0` strictly like `ReLU`** (`false! GELU dips smoothly down to ~ -0.170 around z = -0.75!` ).",
    "Claiming **`Sigmoid` reaches exact `0.0` or `1.0` mathematically** (`only asymptotically as z -> +-infinity`; strict mathematical range is open `(0, 1)`!).",
    "Forgetting **`ReLU` can clip negative predictions to zero** (`never put ReLU on arbitrary real-valued regression output`!)."
  ],
  "bestPractices": [
    "Explicitly verify target data range `[min(y), max(y)]` against output activation codomain BEFORE launching Epoch 1.",
    "Use **Softplus (`(0, +inf)`)** or **`exp(z)`** for predicting strictly positive variances/scales (`never raw ReLU` which outputs fatal `0.0` division!).",
    "Remember derivative ranges too (`Sigmoid (0, 0.25]` vs `Tanh (0, 1]`) when sizing network depth."
  ],
  "hintPrompt": "You are training a **probabilistic regression neural network** predicting BOTH mean `mu in R` AND noise standard deviation **`sigma > 0`**. What exact activation range belongs on head **`mu`**, and why use **`Softplus`** cleanly instead of **`ReLU`** on head **`sigma`**?",
  "diagnosticQuestions": [
    {
      "id": "ac6_q1",
      "scenario": "Which activation outputs span the strictly open zero-centered interval (-1, +1) with derivative range (0, 1]?",
      "options": [
        {
          "label": "A",
          "text": "Sigmoid"
        },
        {
          "label": "B",
          "text": "Tanh"
        },
        {
          "label": "C",
          "text": "ReLU"
        },
        {
          "label": "D",
          "text": "Step"
        }
      ],
      "correct": "B",
      "explanation": "tanh(z) maps R cleanly onto (-1, +1) with derivative 1 - tanh^2(z) spanning (0, 1]."
    },
    {
      "id": "ac6_q2",
      "scenario": "Why is Softplus ln(1 + e^z) safer than ReLU for predicting Gaussian noise standard deviation sigma > 0?",
      "options": [
        {
          "label": "A",
          "text": "Softplus allows negative variances"
        },
        {
          "label": "B",
          "text": "ReLU can clamp cleanly to exact 0.0 (causing division-by-zero NaN in Gaussian NLL), whereas Softplus stays strictly positive > 0"
        },
        {
          "label": "C",
          "text": "Softplus outputs values bounded below 1.0"
        },
        {
          "label": "D",
          "text": "ReLU explodes at z = 0"
        }
      ],
      "correct": "B",
      "explanation": "Softplus maintains strictly open (0, +inf) codomain while staying smooth and non-zero everywhere."
    }
  ],
  "teacherNote": "Verify **ALL `7` codomain bounds (`Step, Sigmoid, Tanh, ReLU, Leaky, Softplus, GELU min = -0.170`)** + demonstrate **`ReLU` division-by-zero sigma crash vs `Softplus` stability** directly in `Topic 6 Lab`!"
};

export default function Topic6() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="function_ranges_codomain_audit_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
