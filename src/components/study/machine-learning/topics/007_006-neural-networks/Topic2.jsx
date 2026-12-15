import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic2_files/bias_affine_freedom_and_bn_cancel_lab.py?raw";
import noteText from "./topic2_files/topic2_notes.txt?raw";
import questions from "./topic2_files/topic2_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Bias",
  "badgeCategory": "Hyperplane Offset • Activation Threshold Shifting, Decision Freedom & L2 Exemption",
  "heroSummary": "A neuron's **Bias (`b`)** is an independent trainable offset added AFTER weighted inputs (`z = w^T x + b`)—freeing decision hyperplanes cleanly from passing strictly through zero `[0, 0]` (`unlike origin-locked y = w^T x!`), setting each unit's **natural activation threshold**, and staying **exempt from L2 Weight Decay**!",
  "kpis": [
    {
      "label": "Geometric Effect",
      "value": "Shifts Plane Distance",
      "sub": "Translates w^T x + b = 0 cleanly away from origin!"
    },
    {
      "label": "Origin Trap Risk",
      "value": "b = 0 -> Origin Lock",
      "sub": "Zero-bias lines MUST pass through [0, 0]!"
    },
    {
      "label": "Count per Layer",
      "value": "1 Scalar / Neuron",
      "sub": "Strictly N_out biases (tiny parameter share)"
    },
    {
      "label": "Regularization Rule",
      "value": "Exempt from L2!",
      "sub": "Decaying b adds systematic prediction offset"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Affine Intercept `b`: Shifting Activation Threshold Without Touching Feature Slopes",
      "body": "Compare two equations carefully: purely linear **`z = w^T x`** vs affine **`z = w^T x + b`**. Look at `x = 0`: without bias, `z` is ALWAYS forced identically to `0`, locking every neuron's dividing hyperplane **`w^T x = 0`** straight through the coordinate origin! Adding scalar **Bias `b`** acts identically to a `y`-intercept shift (`like +32 in degF = 1.8*degC + 32!`)—translating hyperplanes anywhere in `R^D`!",
      "bulletPoints": [
        "Mathematically, bias equals multiplying an implicit constant input **`x_0 = +1.0`** by weight `w_0 = b`!",
        "In signed hyperplane distance, perpendicular origin shift equals exact **`-b / ||w||`**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Removing Bias Destroys Simple Logic Gates (`AND`, `NAND`) & Shifted Regressions",
      "body": "Try separating Boolean **`NAND` (`(0,0)->1, (1,0)->1, (0,1)->1, (1,1)->0`)** using strictly **`w_1 x_1 + w_2 x_2 >= 0` (`with b = 0 forced!`)**: at origin `x = [0, 0]`, `z = 0 >= 0` holds, yet `(1, 0), (0, 1)` vs `(1, 1)` forces **impossible contradiction** unless non-zero `+b > 0` lifts `[0, 0]` cleanly above threshold! Even simpler: fitting `y = 2*x + 10` fails utterly without intercept `b = 10`!",
      "bulletPoints": [
        "**Imbalanced Classifier Prior Calibration**: setting output bias initially to `log(pos_rate / (1 - pos_rate))` fixes Day-1 cross-entropy loss instantly on `1%` fraud data!",
        "Under ReLU (`max(0, w^T x + b)`), bias directly controls **minimum evidence needed before a unit wakes up**."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Broadcasting Bias Vectors (`shape (N_out,)`) Across Batches & BatchNorm Interactions",
      "body": "Across a mini-batch matrix `Z = X @ W` (`shape (B, N_out)`), bias vector `b` (`shape (N_out,)`) adds identically across EVERY row `1..B` (`broadcasting!`), giving **one independent intercept per output neuron**. Notice one famous deep architecture subtlety: whenever a Linear/Conv layer feeds **directly into Batch Normalization (`BN(z) = (z - mean(z))/std(z)`)**, BatchNorm subtracts the batch mean cleanly—**cancelling bias `b` identically (`so PyTorch sets bias=False before BatchNorm!`)**!",
      "bulletPoints": [
        "**Default Initialization**: typically **`b = 0.0`** initially (weights handle symmetry breaking; exceptions: `0.01` small positive bias occasionally prevents early dead ReLUs!).",
        "**L2 Decay Exemption**: keep `weight_decay = 0` strictly on biases (`shifts baseline predictions bias-free!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Special Bias Tricks: Positive Dead-ReLU Guard, Class Prior Init & Bias-Free Layers",
      "body": "Keep **`bias=True` (`standard`)** on ALL normal hidden and final prediction layers! Switch to **`bias=False`** cleanly whenever a layer feeds straight into **BatchNorm / RMSNorm**, and initialize output bias directly to **`log(p_pos / (1 - p_pos))`** on severely imbalanced rare-event datasets (`0.5% positives`) so training doesn't burn 5 epochs just sliding bias down from `0.5`!",
      "bulletPoints": [
        "Gradient wrt bias cleanly simplifies to exact sum/mean of upstream deltas: **`dL/db = (1/B) sum_i delta_i`** (`no x multiplication!` ).",
        "Never regularize `b` with Ridge/Weight Decay unless explicitly shifting toward origin."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Thermostat Set-Point Dial (`+32 deg` Offset Independent of Slope)",
      "text": "No matter how sensitively you weight room sensors (`w`), shifting Celsius-to-Fahrenheit (`1.8*C + 32`) is impossible if you lock intercept at `0` (`b=0`)! Bias slides your firing trigger smoothly left/right across threshold space."
    },
    {
      "title": "Default Starting Hurdle (`Negative b = High Bar, Positive b = Easy Trigger`)",
      "text": "Think of `-b` as the threshold bar in high jump: setting `b = -15` demands huge weighted score (`w^T x > 15`) to fire (`AND gate`), whereas `b = +15` fires freely by default unless inhibited (`NAND gate`!)."
    }
  ],
  "comparisonTable": {
    "title": "Comparison: Bias-Enabled (`w^T x + b`) vs. Origin-Locked (`b = 0`) vs. Pre-BatchNorm",
    "headers": [
      "Configuration",
      "Hyperplane Constraint",
      "BatchNorm Redundancy",
      "Best Practice Rule"
    ],
    "rows": [
      [
        "**Standard (`bias=True`)**",
        "Free translation anywhere in `R^D`!",
        "Active unless BN follows directly",
        "Default on all standalone Linear & Final Output layers"
      ],
      [
        "**Origin-Locked (`b = 0`)**",
        "Forced strictly through `[0, 0, ..., 0]`!",
        "Cannot solve `y = 2x + 10` or uncentered `NAND`!",
        "Avoid unless data is strictly centered & symmetric"
      ],
      [
        "**Prior-Initialized (`log p/(1-p)`)**",
        "Starts predictions at true class base rate",
        "Never canceled (`Output Head`!)",
        "Massive early speedup on `99:1` imbalanced detection!"
      ],
      [
        "**Pre-BatchNorm (`bias=False`)**",
        "Normalized away (`(z + b) - mean(z + b) == z - mean(z)`)",
        "`100%` cancelled by BN mean subtraction!",
        "Disable bias before `BatchNorm` to save dead FLOPs/params"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bias Vector (b)",
      "definition": "Trainable per-neuron scalar offset added to weighted inputs (w^T x + b) allowing free hyperplane translation.",
      "relevance": "Decouples boundary threshold cleanly from origin [0, 0]."
    },
    {
      "term": "Hyperplane Offset Distance",
      "definition": "Signed perpendicular distance -b / ||w|| separating the w^T x + b = 0 decision plane from coordinate origin.",
      "relevance": "Explains geometrically why scaling both w and b preserves boundary geometry."
    },
    {
      "term": "Prior Log-Odds Initialization",
      "definition": "Setting binary output bias initially to ln(p / (1 - p)) matching training positive prevalence.",
      "relevance": "Eliminates massive early cross-entropy spike on rare-event tasks."
    },
    {
      "term": "BatchNorm Bias Redundancy",
      "definition": "Cancellation of layer bias b inside BatchNorm's mean subtraction (z_i - mu_batch).",
      "relevance": "Standard modern ResNet rule (`nn.Conv2d(..., bias=False)` before `BatchNorm2d`)."
    }
  ],
  "studioMode": "neuron",
  "formulas": [
    {
      "name": "Per-Neuron Bias Gradient & Pre-BatchNorm Cancellation Identity",
      "equation": "dJ / db = (1 / B) * sum_{i=1}^B dJ / dz_i     |     BN(W x + b) == BN(W x)   (mean subtraction cancels +b!)",
      "note": "Notice bias gradient NEVER multiplies feature `x`—it simply sums upstream errors cleanly across the batch!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Origin-Locked (`b=0`) Failure on Shifted Regression & Uncentered Threshold Gates",
      "title": "Watching Zero-Bias Models Fail `y = 2x + 10` and `NAND` While Bias Wins Instantly at `100%`!",
      "detail": "Fitting clean data `y = 2x + 10` (`or 2-input uncentered threshold gate y = (x_1 + x_2 >= 3.5)`) with `b = 0` locked yields hopeless residual MSE (`> 45.0`) because every prediction stays pinned at `y_hat(0) = 0`! Enabling trainable `+ b` converges smoothly to `w = 2.0, b = 10.0` (`MSE -> 0.000`!).",
      "outcome": "Proves quantitatively why bias isn't minor padding—it provides essential affine freedom."
    }
  ],
  "pitfalls": [
    "Thinking **`b = 0` works identically whenever input data isn't zero-centered** (`fails shifted targets & uncentered gates cleanly!`).",
    "Applying **Weight Decay (`L2`) onto bias `b`**, shrinking vertical predictions needlessly toward zero.",
    "Leaving **`bias=True` directly before a BatchNorm layer** (`dead wasted parameter identically cancelled by BN subtraction!`)."
  ],
  "bestPractices": [
    "Initialize biases to **`0.0` (`or log(p/(1-p))` on imbalanced heads`)** cleanly without breaking weight randomness.",
    "Exclude `b` parameters from Weight Decay (`wd = 0.0`) inside optimizer parameter groups.",
    "Set `bias=False` on Linear/Conv layers followed immediately by Batch Normalization."
  ],
  "hintPrompt": "You are building a fraud model where **only `1%` (`p = 0.01`) of transactions are fraudulent**, and your final Sigmoid neuron initializes `b = 0.0` (`predicting 50% fraud on Step 0!`). What exact mathematical initial bias `b_0 = ln(p / (1 - p))` prevents huge Day-1 Cross-Entropy loss spikes?",
  "diagnosticQuestions": [
    {
      "id": "nn2_q1",
      "scenario": "Geometrically, forcing every neuron's bias b = 0 constrains all decision boundaries w^T x + b = 0 to:",
      "options": [
        {
          "label": "A",
          "text": "Remain strictly parallel to each other"
        },
        {
          "label": "B",
          "text": "Pass straight through the origin coordinate [0, 0, ..., 0] without arbitrary translation!"
        },
        {
          "label": "C",
          "text": "Become nonlinear circles"
        },
        {
          "label": "D",
          "text": "Turn all weights negative"
        }
      ],
      "correct": "B",
      "explanation": "At x = 0 vector, w^T(0) = 0 always, pinning any zero-bias line strictly to pass through the origin."
    },
    {
      "id": "nn2_q2",
      "scenario": "Why do ResNets set `bias=False` on Conv2d/Linear layers positioned directly before Batch Normalization?",
      "options": [
        {
          "label": "A",
          "text": "Because BatchNorm crashes with bias tensors"
        },
        {
          "label": "B",
          "text": "Because BatchNorm subtracts batch mean mu_B, completely cancelling any constant +b shift (and supplies its own shift beta!)"
        },
        {
          "label": "C",
          "text": "Because biases explode gradients"
        },
        {
          "label": "D",
          "text": "Because GPUs only multiply weights"
        }
      ],
      "correct": "B",
      "explanation": "(z + b) - mean(z + b) = z - mean(z) identically, making layer bias before BN mathematically redundant."
    }
  ],
  "teacherNote": "Demonstrate BOTH bias laws numerically in `Topic 2 Lab`: **(1) Zero-Bias Failure on `y = 2x + 10` & `NAND` vs Affine Bias Success (`MSE -> 0, NAND -> 100%`)**, AND **(2) Exact Pre-BatchNorm Mean-Subtraction Cancellation Proof (`diff < 1e-14`!)**!"
};

export default function Topic2() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="bias_affine_freedom_and_bn_cancel_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
