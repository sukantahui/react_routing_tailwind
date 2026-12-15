import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic5_files/softmax_stability_and_jacobian_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Softmax function",
  "badgeCategory": "Multi-Class Simplex • Probability Normalization, Shift Invariance & Temperature",
  "heroSummary": "The **Softmax Function `softmax(z)_k = exp(z_k) / sum_j exp(z_j)`** turns an arbitrary vector of **`K` unbounded class logits** into a smooth, strictly positive **Probability Distribution summing cleanly to `1.000`**—powered by exact **Shift Invariance (`subtract max(z)` to beat overflow!)**, **Temperature `T` calibration**, and crisp **`(p - y)` Cross-Entropy gradients**!",
  "kpis": [
    {
      "label": "Equation",
      "value": "exp(z_k) / sum exp(z_j)",
      "sub": "Maps R^K -> K-Probability Simplex"
    },
    {
      "label": "Constraints",
      "value": "p_k in (0, 1), sum=1",
      "sub": "Mutually exclusive competition!"
    },
    {
      "label": "Overflow Guard",
      "value": "Subtract max(z) First!",
      "sub": "softmax(z + c) == softmax(z) EXACT!"
    },
    {
      "label": "Paired Loss",
      "value": "Categorical Cross-Ent",
      "sub": "Gradient reduces cleanly to (p - y)!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Coupled Vector-to-Probability Normalization Across `K` Competing Classes",
      "body": "Unlike `Step, Sigmoid, Tanh, ReLU` (`which operate independently element-by-element`), **Softmax is vector-valued**: every output probability **`p_k`** depends simultaneously on ALL `K` input logits `z_1..z_K`! Exponentiating pushes every entry strictly positive and **amplifies top gaps** relative to raw linear ratios (`'soft' differentiable approximation of discrete argmax`!).",
      "bulletPoints": [
        "Always satisfies **`0 < p_k < 1`** AND **`sum_{k=1}^K p_k = 1.000000`**.",
        "Notice **`K = 2` equivalence**: two-class Softmax `[z_1, z_2]` simplifies identically into binary **Sigmoid `sigma(z_1 - z_2)`**!",
        "Because outputs sum to `1`, pushing class `k`'s logit upward **automatically pulls competing classes downward**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Exponentiation + `max(z)` Shift Invariance Stops Catastrophic Float Overflow",
      "body": "Try calling raw **`np.exp([1000, 1001])`**: IEEE float64 overflows past `exp(709.78)` cleanly into **`inf / inf = NaN`**, crashing neural training instantly! Look at Softmax's mathematical superpower: multiplying top and bottom by `exp(-c)` proves **`softmax(z - c) == softmax(z)`** for ANY scalar `c`! Setting **`c = max(z)`** makes the largest exponent **`exp(0) = 1.0`**, guaranteeing zero overflow forever!",
      "bulletPoints": [
        "Zero algebraic loss: `[1002, 1001, 1000.1] - 1002` evaluates `exp([0, -1, -1.9])` cleanly with exact identical outputs!",
        "Similarly **`LogSumExp`**: `ln(sum exp(z_j)) = c + ln(sum exp(z_j - c))` computes exact Cross-Entropy without NaN!",
        "**Why `exp()` instead of simple ratio `z_k / sum z_j`?** Negative logits (`z = [-2, +1]`) break ratio division cleanly AND lack shift invariance!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Full Jacobian Matrix Coupling & Clean `(p - y)` Cross-Entropy Gradient",
      "body": "Unlike diagonal scalar elementwise derivatives, Softmax Jacobian `dp_i / dz_j` couples every pair cleanly: **`dp_i / dz_i = p_i(1 - p_i)`** (on-diagonal positive pull) and **`dp_i / dz_j = -p_i * p_j`** (`off-diagonal competitive suppression!`). Pairing Softmax cleanly with **One-Hot Categorical Cross-Entropy `-sum y_k ln(p_k)`** simplifies total gradient magically straight down to exact **`dL / dz = p - y`**!",
      "bulletPoints": [
        "**On-diagonal (`i = j`)**: positive sensitivity `p_i(1 - p_i)`.",
        "**Off-diagonal (`i != j`)**: negative push `-p_i p_j` conserving total sum = 1 (`row sums equal 0.0`!).",
        "**Temperature `softmax(z / T)`**: `T < 1` sharpens toward hard `argmax`; `T > 1` softens confidence without swapping predicted winner!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where Softmax Shines vs. Where Softmax Creates Critical Bugs",
      "body": "Use **Softmax strictly on mutually exclusive `K >= 3` classification outputs** (`one true label per item`: ImageNet 1000-way, next-token LLM vocab sampling, Transformer scaled dot-product Attention weights!). NEVER deploy Softmax for **Multi-Label simultaneous tags** (`cat + sunny`), **Intermediate Hidden MLP layers** (`wasteful competition!` ), or **Outputs feeding directly into `CrossEntropyLoss` if the framework already fuses `LogSoftmax` inside** (`double Softmax ruins gradients!` ).",
      "bulletPoints": [
        "Warning (**Double Softmax Bug!**): calling `Softmax` manually inside PyTorch `forward()` AND passing to `nn.CrossEntropyLoss()` applies Softmax TWICE (`caps max p around ~0.48`!).",
        "**Transformer Self-Attention**: `Attention = Softmax(Q K^T / sqrt(d_k)) V` distributes `100%` convex attention weights across sequence tokens!",
        "**Confidence Threshold / Top-2 Margin**: remember high `exp` amplification makes wrong out-of-distribution predictions read `99%` unless temperature-calibrated!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Zero-Sum Pie Slice Allocator (`100% Budget Divided Exponentially`)",
      "text": "Unlike `K` independent Sigmoids (`where 3 classes could each claim 90% = 270%!`), **Softmax** insists ALL `K` classes share ONE exact **`100%` pie**. Raising Dog's logit doesn't grow the pie—it literally carves slice percentage straight out of Cat and Fox cleanly!"
    },
    {
      "title": "Normalizing Height From Sea Level Without Measuring From Earth's Core (`Shift Invariance`)",
      "text": "Whether two mountain peaks stand at **`(1002m, 1001m)`** above sea level or **`(2m, 1m)`** above base camp, their height GAP (`+1m`) stays 100% identical! Subtracting `max(z)` anchors the tallest peak safely at `0` so exponentials never blow up to infinity!"
    }
  ],
  "comparisonTable": {
    "title": "Softmax vs. Independent Multi-Sigmoid vs. Hard Argmax",
    "headers": [
      "Property",
      "Vector **Softmax** (`K`-Class)",
      "Independent **K Sigmoids**",
      "Discrete **Argmax**"
    ],
    "rows": [
      [
        "**Probability Sum Across `K`**",
        "Strictly **`sum p_k == 1.000`**",
        "Independent (`sum` in `[0, K]`!)",
        "`1.0` on winner, `0` elsewhere (`one-hot`)"
      ],
      [
        "**Competition Across Classes?**",
        "**Yes (`zero-sum coupled`!)**",
        "No (`each binary tag free`)",
        "Winner takes all discontinuously"
      ],
      [
        "**Differentiable for Backprop?**",
        "Yes (`smooth coupled Jacobian`)",
        "Yes (`elementwise`)",
        "**No (`zero slope a.e.`!)**"
      ],
      [
        "**Proper Problem Type**",
        "**Mutually exclusive `1-of-K`** & Attention",
        "**Multi-Label simultaneous tags**",
        "Final discrete prediction step"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Softmax Simplex",
      "definition": "K-dimensional probability set where all entries > 0 and sum to exact 1.0.",
      "relevance": "Required constraint for valid categorical distributions."
    },
    {
      "term": "Shift Invariance (Max Trick)",
      "definition": "Property softmax(z - max(z)) == softmax(z) preventing float exp() overflow completely.",
      "relevance": "Mandatory safety standard in every production softmax implementation."
    },
    {
      "term": "Temperature Scaling (T)",
      "definition": "Evaluating softmax(z / T) to tune output entropy—sharpening (T < 1) or softening calibration (T > 1).",
      "relevance": "Powers LLM sampling diversity and model calibration."
    },
    {
      "term": "Double Softmax Bug",
      "definition": "Applying softmax manually before passing outputs into a CrossEntropy loss that already runs softmax internally.",
      "relevance": "Quietly ruins deep classifier accuracy cleanly without throwing runtime errors."
    },
    {
      "term": "Log-Sum-Exp (LSE)",
      "definition": "Smooth convex maximum approximation c + ln(sum exp(z_j - c)) used inside exact negative log-likelihood.",
      "relevance": "Stabilizes Cross-Entropy numerics identically."
    },
    {
      "term": "Coupled Softmax Jacobian",
      "definition": "K x K partial derivative matrix J_{ij} = p_i (delta_{ij} - p_j) linking all output nodes.",
      "relevance": "Reduces with Cross-Entropy cleanly to vector (p - y)."
    }
  ],
  "studioMode": "softmax",
  "formulas": [
    {
      "name": "Numerically Stable Softmax With Temperature `T` & Max Trick",
      "equation": "c = max_j(z_j / T)   ==>   softmax(z / T)_k = exp( (z_k / T) - c ) / sum_j exp( (z_j / T) - c )",
      "note": "Maximum argument sent to `exp()` is **`0.0`** (`exp(0) = 1.0`), guaranteeing **`0` overflow and `>= 1.0` denominator** cleanly!"
    },
    {
      "name": "Coupled Jacobian & Exact Cross-Entropy Gradient Simplification",
      "equation": "d p_i / d z_j = p_i * (1[i == j] - p_j)     |     d / d z_k [ -sum_i y_i ln(p_i) ]  =  p_k - y_k",
      "note": "Notice **`K = 2` Binary Check**: `softmax([z, 0])_0 = e^z / (e^z + 1) = 1 / (1 + e^-z) = sigma(z)` cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Numerical Stability Crash Audit (`z = [1002, 1001, 1000.1]`)",
      "title": "Watching Naive `exp(z)` Output `NaN` vs. Exact Shift-Invariant Recovery",
      "detail": "Suppose penultimate layer outputs large logits `[1002.0, 1001.0, 1000.1]`. Naive **`np.exp(z) / np.sum(np.exp(z))`** returns **`[nan, nan, nan]`** instantly! Subtracting `max(z) = 1002.0` evaluates `exp([0, -1, -1.9])` cleanly, recovering **`[0.6590, 0.2424, 0.0986]`** matching `[2.0, 1.0, 0.1]` to **`15` decimal digits**!",
      "outcome": "Mandatory safeguard inside every custom Transformer and classification engine."
    },
    {
      "domain": "Two-Class Binary Reduction (`Softmax([z1, z2]) == Sigmoid(z1 - z2)`)",
      "title": "Why Binary Classifiers Need Strictly 1 Logit Instead of 2 Redundant Logits",
      "detail": "Setting `z = [3.0, 1.2]` in 2-class Softmax gives `e^3 / (e^3 + e^1.2) = 1 / (1 + e^-(3.0 - 1.2)) = sigma(1.8) = 0.8581`! That redundancy (`adding constant to both logits cancels identically`) proves why binary classification reduces cleanly to 1 single Sigmoid scalar!",
      "outcome": "Unifies Topic 2 (Sigmoid) and Topic 5 (Softmax) cleanly."
    }
  ],
  "pitfalls": [
    "Calling **`np.exp(z) / np.sum(np.exp(z))`** without subtracting `np.max(z)` first (`overflows to NaN cleanly beyond z = 710`!).",
    "Using **Softmax on multi-label tasks** (`where image contains BOTH beach AND sunset simultaneously` -> suppresses second true label artificially!).",
    "Applying **Softmax twice** before `CrossEntropyLoss` (`silently shrinks predicted probabilities around ~1/K`!)."
  ],
  "bestPractices": [
    "ALWAYS implement Softmax via **`z_shift = z - np.max(z)`** (`and use LogSumExp for LogSoftmax`!).",
    "Check framework API expectations: pass raw logits `z` into **`CrossEntropyLoss`** (`never pre-softmaxed outputs!`).",
    "Tune **Temperature `T`** carefully during LLM decoding or classifier calibration without distorting argmax predictions."
  ],
  "hintPrompt": "Given `2`-class logits **`z = [5.0, 2.0]`**, prove cleanly without a calculator that `softmax(z)_0` equals **`sigma(3.0)`** (`binary Sigmoid of the logit difference`!) AND explain why **`softmax([1005, 1002])`** matches identically!",
  "diagnosticQuestions": [
    {
      "id": "ac5_q1",
      "scenario": "Why does subtracting max(z) from every logit before computing exp(z) in Softmax NOT alter output probabilities?",
      "options": [
        {
          "label": "A",
          "text": "Factoring out common positive exp(max(z)) cancels identically between numerator and denominator (`Shift Invariance`)"
        },
        {
          "label": "B",
          "text": "Because exp(-max) turns negative inputs positive"
        },
        {
          "label": "C",
          "text": "Only works when sum(z) == 0"
        },
        {
          "label": "D",
          "text": "It shifts argmax to class 0"
        }
      ],
      "correct": "A",
      "explanation": "exp(z_k - c) / sum exp(z_j - c) = [e^-c * exp(z_k)] / [e^-c * sum exp(z_j)], canceling e^-c identically while bounding max exponent at 0."
    },
    {
      "id": "ac5_q2",
      "scenario": "You are tagging news articles where ONE article can belong simultaneously to BOTH 'Sports' AND 'Finance'. Should your output layer use Softmax or Independent Sigmoids?",
      "options": [
        {
          "label": "A",
          "text": "Softmax—so Sports and Finance sum cleanly to 1.0"
        },
        {
          "label": "B",
          "text": "Independent Sigmoids per topic tag—because topics aren't mutually exclusive and shouldn't suppress each other"
        },
        {
          "label": "C",
          "text": "ReLU outputs directly"
        },
        {
          "label": "D",
          "text": "Step thresholds inside BCE"
        }
      ],
      "correct": "B",
      "explanation": "Softmax enforces zero-sum sum(p_k) = 1 exclusivity; multi-label non-exclusive tasks require independent Sigmoid nodes."
    }
  ],
  "teacherNote": "Have students inspect **`Topic 5 Lab`**: verifies **Naive `exp([1002, 1001, 1000.1])` producing `NaN` vs Safe Max-Shift recovery**, confirms **`2`-class Softmax == Sigmoid(`z_1 - z_2`) to `1e-12`**, checks **exact coupled Softmax Jacobian vs finite differences (`< 1e-8`)**, and checks **Row Sums = 0**!"
};

export default function Topic5() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="softmax_stability_and_jacobian_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
