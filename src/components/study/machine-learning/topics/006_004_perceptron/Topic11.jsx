import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic11_files/limitations_of_the_perceptron_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const topicData = {
  "topicIndex": 11,
  "title": "Limitations of the Perceptron",
  "badgeCategory": "Critical Analysis • Minsky–Papert XOR Failure, Non-Unique Margins & No Probabilities",
  "heroSummary": "Every engineering student MUST master **five structural limits** of the canonical single-layer Perceptron: (1) **XOR / non-linear curves fail permanently**, (2) **eternal oscillation on overlapping noise**, (3) **no max-margin guarantee**, (4) **zero gradient (`step'(z)=0`) blocking deep layers**, and (5) **uncalibrated hard `{0,1}` outputs**.",
  "kpis": [
    {
      "label": "Fatal Limit #1",
      "value": "Fails XOR / Curves",
      "sub": "Linear half-spaces strictly"
    },
    {
      "label": "Fatal Limit #2",
      "value": "Never Stops on Noise",
      "sub": "Cycles forever without cap"
    },
    {
      "label": "Fatal Limit #3",
      "value": "Non-Max Margin",
      "sub": "First valid line != safest line"
    },
    {
      "label": "Historic Cure",
      "value": "2-Layer MLP + ReLU",
      "sub": "Solved XOR cleanly (1986)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "The Five Structural Weaknesses of Single-Layer Perceptrons",
      "body": "1) **Linearity Prison (`XOR`)**: Minsky & Papert (1969) proved no single straight cut separates opposing diagonals or rings (`<= 75% ceiling on XOR`). 2) **Non-Convergence on Overlap**: even 1 outlier dot causes endless cycling unless `max_iter` interrupts. 3) **No Margin Safety**: stops at first `0`-error cut rather than maximizing safety width `2/||w||`. 4) **Zero Step Gradient**: `φ'(z)=0` freezes multi-layer backprop. 5) **No Probabilities**: discrete `{0, 1}` gives no calibrated confidence.",
      "bulletPoints": [
        "Every limitation stems directly from affine `z = w·x + b` + discontinuous `step(z)`.",
        "Real noisy tables practically NEVER separate 100% cleanly (`cycling guaranteed without guard`).",
        "Lacks native multi-class probabilities without `OvR` + calibration."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Minsky & Papert's Proof Triggered the First 'AI Winter'",
      "body": "Until the 1986 backpropagation breakthrough (Rumelhart, Hinton & Williams), scientists lacked a reliable gradient method to train **hidden intermediate weights** behind discontinuous steps. Overgeneralizing `1`-layer limits to ALL neural networks stalled funding for over a decade—until smooth **Sigmoid + Backpropagation on Multi-Layer Perceptrons (`MLPs`)** crushed XOR cleanly!",
      "bulletPoints": [
        "1 hidden layer with **2 neurons (`OR` & `NAND`) + 1 output `AND`** solves XOR `100%` cleanly!",
        "Proof: `XOR(x1, x2) = (x1 OR x2) AND (x1 NAND x2)` (`each gate = 1 Perceptron!`).",
        "Smooth differentiable activations unlocked deep credit assignment via chain rule."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Exact Engineering Upgrades for Every Single Weakness",
      "body": "Match every failure mode to its modern remedy: **Non-linear XOR / Rings -> 2-Layer MLP (`ReLU/Tanh`) or RBF-Kernel SVM**; **Overlapping Noisy Cohorts -> Logistic Regression / Soft-Margin `LinearSVC(C)` / Pocket / Averaged Perceptron**; **Calibration Needed -> Logistic Regression / Softmax**.",
      "bulletPoints": [
        "Adding `x1 * x2` feature solves XOR even inside a single linear unit (`feature engineering lift`).",
        "Pocket or Averaged weights stabilize boundaries on noisy streams.",
        "SVM maximizes geometric margin (`2 / ||w||`) deterministically via convex QP."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When You MUST Abandon Single-Layer Perceptron Immediately",
      "body": "Spot these instant red flags: `errors_per_epoch` plateaus near `25%` (`XOR`-like), features hold concentric/spiral patterns, data has heavy label noise (`needs Logistic Regression probabilities`), or class imbalance demands smooth precision-recall calibration!",
      "bulletPoints": [
        "Use Perceptron mainly for fast **online separable streams** and **neural building-block theory**.",
        "Prefer `LogisticRegression` for calibrated tabular probabilities.",
        "Prefer `MLPClassifier / PyTorch` or `XGBoost` for complex non-linear patterns."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "One Scissors Snip vs. Two Snips (`2-Layer XOR`)",
      "text": "You cannot slice opposing diagonal squares out of a checkerboard with **1 straight cut** of scissors—yet making **2 parallel hidden fence cuts** (`NAND` and `OR`) and `AND`-ing the strip between them isolates XOR in one clean pass!"
    },
    {
      "title": "Stuck Seesaw on One Overlapping Marble",
      "text": "Put one red marble slightly inside the blue side: tipping the board left fixes the red marble (`spilling 2 blue ones`), tipping right fixes blue (`spilling the red marble`)—a permanent seesaw without `max_iter`!"
    }
  ],
  "comparisonTable": {
    "title": "Perceptron Limitation Matrix & Modern Solution Map",
    "headers": [
      "Perceptron Limitation",
      "Mathematical Root Cause",
      "Modern Production Solution"
    ],
    "rows": [
      [
        "Fails **XOR / Concentric Circles**",
        "Single hyperplane `w·x+b=0` has zero bend",
        "**2+ Layer MLP** (`ReLU/Tanh`) or **RBF-SVM** / `[x1*x2]` lift"
      ],
      [
        "Oscillates Forever on **Noise**",
        "No `(w, b)` achieves `mistakes == 0`",
        "**Logistic Regression** (`LogLoss`) / **Soft-Margin SVM (`C`)** / **Pocket**"
      ],
      [
        "Poor **Generalization Margin**",
        "Stops immediately at first valid cut",
        "**Max-Margin SVM** (`max γ = 1/||w||`) / **Averaged Perceptron**"
      ],
      [
        "No **Probability Calibration**",
        "Hard discontinuous step `{0, 1}`",
        "**Logistic Regression (`Sigmoid`)** / **Softmax**"
      ],
      [
        "**Step Derivative = 0** in Multi-Layer",
        "Chain rule multiplies downstream loss by `0`",
        "**ReLU / GELU / Tanh** + **Backpropagation**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "XOR Problem",
      "definition": "Classic non-linear parity (`(0,1),(1,0)->1 vs (0,0),(1,1)->0`) unsolvable by 1 hyperplane.",
      "relevance": "Prompted MLPs & Backprop."
    },
    {
      "term": "Credit Assignment Problem",
      "definition": "Knowing how much each hidden weight contributed to output error (`solved via differentiable chain rule`).",
      "relevance": "Blocked multi-layer training pre-1986."
    },
    {
      "term": "Oscillation Cycle",
      "definition": "Endless repetition of parameter updates when classes cannot separate cleanly.",
      "relevance": "Requires `max_iter` / `tol` cap."
    },
    {
      "term": "No Max-Margin Guarantee",
      "definition": "Stopping at arbitrary valid separator (`possibly grazing edge points`) instead of centered gap.",
      "relevance": "Why SVM beats Perceptron on tight gaps."
    },
    {
      "term": "2-Layer XOR Decomposition",
      "definition": "`XOR(x1, x2) = AND( OR(x1,x2), NAND(x1,x2) )` — exact 3-Perceptron network solving XOR!",
      "relevance": "Historic proof of MLP power."
    },
    {
      "term": "First AI Winter",
      "definition": "1970s neural funding slump following Minsky & Papert's proof of 1-layer limitations.",
      "relevance": "Famous historical ML lesson."
    }
  ],
  "studioMode": "boundary",
  "formulas": [
    {
      "name": "Exact 2-Layer Perceptron Composition Solving XOR (100%)",
      "equation": "h_1 = Step(x_1 + x_2 - 0.5) [OR]  |  h_2 = Step(-x_1 - x_2 + 1.5) [NAND]  |  y_XOR = Step(h_1 + h_2 - 1.5) [AND]",
      "note": "Check `(1, 1)`: `h_1=1, h_2=0 -> 1+0-1.5=-0.5 -> 0`! Check `(1, 0)`: `h_1=1, h_2=1 -> +0.5 -> 1`!"
    },
    {
      "name": "Perceptron vs. Hard-Margin SVM Margin Objective",
      "equation": "Perceptron: Any w with y_i(w·x_i + b) > 0   vs   SVM: min 0.5 ||w||^2 s.t. y_i(w·x_i + b) >= 1",
      "note": "Perceptron satisfies feasibility only; SVM uniquely maximizes margin `1 / ||w||`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Solving XOR in 3 Perceptrons (`2 Hidden + 1 Output`)",
      "title": "Verifying Hidden Representation `[h_OR, h_NAND]` Separates XOR Cleanly",
      "detail": "Hidden neuron 1 (`OR`) maps `[(0,0)->0, (0,1)->1, (1,0)->1, (1,1)->1]`; Hidden neuron 2 (`NAND`) maps `[1, 1, 1, 0]`. Notice `(0,0)->(0,1)` and `(1,1)->(1,0)`, BOTH far away from `(0,1),(1,0)->(1,1)` in `[h1, h2]` space!",
      "outcome": "Output `AND` neuron splits `(1, 1)` cleanly from `(0, 1)` and `(1, 0)` with 0 errors!"
    },
    {
      "domain": "Graceful Failure Handling on Noisy Tabular Data",
      "title": "Comparing `Perceptron(max_iter=50)` vs `LogisticRegression` on Overlapping Blobs",
      "detail": "While vanilla Perceptron bounces between `8%` and `18%` errors depending on ending epoch, `LogisticRegression` settles calmly onto optimal probabilistic odds cleanly!",
      "outcome": "Always evaluate baseline Logistic Regression / SVM alongside Perceptron."
    }
  ],
  "pitfalls": [
    "Thinking 'Adding 5 extra *linear* Perceptrons stacked sequentially with identity activations solves XOR' (`no! Needs step/ReLU/sigmoid non-linearity inside hidden units!`).",
    "Running vanilla Perceptron on noisy fraud datasets without `max_iter` or calibration.",
    "Using hard-step Perceptrons where regulatory risk audits demand smooth probability intervals `[0, 1]`."
  ],
  "bestPractices": [
    "Master the **3-Perceptron `OR + NAND -> AND` XOR circuit** (`guaranteed exam/interview favorite!`).",
    "Check if data is truly separable first; if overlapping/noisy, switch immediately to **Logistic Regression (`LogLoss`), Linear SVM (`Hinge`), or Averaged Perceptron**.",
    "Always pair deep networks with differentiable activations (`ReLU / GELU / Sigmoid / Tanh`), NEVER Heaviside Step inside hidden layers."
  ],
  "hintPrompt": "Evaluate hidden pair `(h_OR, h_NAND)` for ALL FOUR inputs `(0,0), (0,1), (1,0), (1,1)`! Notice how **BOTH `(0,1)` and `(1,0)` map onto identical point `(1, 1)`** in hidden space cleanly separating from `(0,1)` & `(1,0)`!",
  "diagnosticQuestions": [
    {
      "id": "perc11_q1",
      "scenario": "Wait: Why did chaining `OR` and `NAND` Perceptrons into an output `AND` Perceptron successfully solve `XOR` when 1 Perceptron failed?",
      "options": [
        {
          "label": "A",
          "text": "The hidden step layer warps non-separable 2D corners so `(0,1)` & `(1,0)` overlap at `(1, 1)`, making hidden features linearly separable for output `AND`!"
        },
        {
          "label": "B",
          "text": "Using 3 perceptrons increases floating-point precision from 32-bit to 64-bit"
        },
        {
          "label": "C",
          "text": "`XOR` becomes separable only when `η = 10`"
        },
        {
          "label": "D",
          "text": "Bias turns completely unnecessary in `2`-layer models"
        }
      ],
      "correct": "A",
      "explanation": "Hidden non-linear activations bend input space (`mapping (0,1) & (1,0) -> (1,1)` cleanly away from `(0,1)` and `(1,0)`), unlocking linear separability at the final layer!"
    },
    {
      "id": "perc11_q2",
      "scenario": "Even when data IS cleanly linearly separable, why does **Linear SVM** typically generalize better on noisy test edge samples than vanilla **Perceptron**?",
      "options": [
        {
          "label": "A",
          "text": "SVM uniquely maximizes the widest safety margin corridor between classes, while Perceptron halts immediately on the very first zero-error line"
        },
        {
          "label": "B",
          "text": "SVM ignores bias `b` permanently"
        },
        {
          "label": "C",
          "text": "SVM converts linear cuts into decision trees automatically"
        },
        {
          "label": "D",
          "text": "Perceptron requires `max_iter = 1` strictly"
        }
      ],
      "correct": "A",
      "explanation": "Perceptron picks an arbitrary edge-grazing feasible boundary; SVM finds the centered widest-margin line."
    }
  ],
  "labFileName": "limitations_of_the_perceptron_lab.py",
  "teacherNote": "Verify the **3-Perceptron XOR Solution (`h1=OR, h2=NAND -> out=AND`)** step by step in class—nothing bridges single-layer Perceptrons to Multi-Layer Deep Neural Networks more brilliantly!"
};

export default function Topic11() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
