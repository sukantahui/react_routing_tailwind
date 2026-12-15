import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic12_files/worked_example_2_2layer_mlp_lab.py?raw";
import noteText from "./topic12_files/topic12_notes.txt?raw";
import questions from "./topic12_files/topic12_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 2: Simple neural network prediction",
  "badgeCategory": "End-to-End 2-2-1 MLP Trace • Input -> Hidden Weighted Sum -> ReLU -> Output Sigmoid Prediction",
  "heroSummary": "**Complete 2-Layer (`2 -> 2 -> 1`) Neural Network Forward Prediction**: Propagate **`x = [1.0, 2.0]`** cleanly through Hidden Weights **`W^(1)_row = [[1.0, 0.5], [-0.5, 1.0]]`**, Hidden Biases **`b^(1) = [+0.5, -3.0]`**, **ReLU (`-> a^(1) = [0.50, 0.00]`)**, and Output Readout **`w^(2) = [2.0, -1.0], b^(2) = 0.0`** -> predicting exact logit **`z^(2) = +1.00`** and **`y_hat = sigma(1.00) = 0.7311` (`Predict Class 1`!)**!",
  "kpis": [
    {
      "label": "Network Topology",
      "value": "2 -> 2 (ReLU) -> 1 (Sig)",
      "sub": "Depth = 2 layers | Total Params = 9"
    },
    {
      "label": "Hidden Sum z^(1)",
      "value": "[+0.50, -0.50]",
      "sub": "Unit 1 excites (+0.5); Unit 2 stays neg (-0.5)"
    },
    {
      "label": "Hidden ReLU a^(1)",
      "value": "[0.50, 0.00]",
      "sub": "Nonlinearity suppresses Unit 2 cleanly to 0!"
    },
    {
      "label": "Final Prediction y_hat",
      "value": "sigma(1.0) = 0.7311",
      "sub": "0.7311 >= 0.50 -> Class 1 Positive (73.1%!)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Full Architecture & Numeric Weights of Our 2-2-1 Classifier (`9` Parameters)",
      "body": "Input vector **`x = [x_1, x_2] = [1.0, 2.0]`** feeds into a **2-Neuron ReLU Hidden Layer**: Hidden Neuron 1 holds weights **`w_1^(1) = [1.0, -0.5]`**, bias `b_1^(1) = +0.5`; Hidden Neuron 2 holds weights **`w_2^(1) = [0.5, 1.0]`**, bias `b_2^(1) = -3.0`. Both hidden activations then combine into **1 Output Sigmoid Neuron** (`w^(2) = [2.0, -1.0], b^(2) = 0.0`)!",
      "bulletPoints": [
        "Parameter audit cleanly checks **`(2 * 2 + 2) + (2 * 1 + 1) = 6 + 3 = 9` parameters**!",
        "Watch how cleanly Column Matrix form `W_col @ x + b` (`W_col = [[1.0, -0.5], [0.5, 1.0]]`) matches Row Batch form `x @ W_row + b` (`W_row = W_col.T = [[1.0, 0.5], [-0.5, 1.0]]`)!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Seeing Exactly How Hidden ReLU Rescues Output Prediction Differently From a Linear Layer!",
      "body": "Look closely at Hidden Neuron 2 (`z_2^(1) = -0.50`): **ReLU zeroes it cleanly to `a_2^(1) = 0.00`!** Suppose someone deleted ReLU (`leaving linear a_2 = -0.50`): then Output weight `-1.0` would multiply `-0.50` to add **`+0.50` extra logit (`z^(2) = 1.50 -> 0.8176` instead of `0.7311`!)**! Tracing BOTH paths proves quantitatively how ReLU's selective feature-silencing changes downstream predictions non-linearly!",
      "bulletPoints": [
        "Hidden Neuron 1 passed `+0.50`; Hidden Neuron 2 gated completely `OFF` (`0.00`).",
        "Notice **`sigma(+1.0) = 1 / (1 + e^-1) = 1 / 1.367879 = 0.731059` (`Class 1`)**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Hand Calculation Through All 4 Stages (`Zero Matrix Mistakes!`)",
      "body": "**Stage 1 (Hidden Logits `z^(1)`)**: `z_1^(1) = 1.0*(1.0) + (-0.5)*(2.0) + 0.5 = 1.0 - 1.0 + 0.5 = +0.50`; `z_2^(1) = 0.5*(1.0) + 1.0*(2.0) - 3.0 = 0.5 + 2.0 - 3.0 = -0.50`. **Stage 2 (Hidden ReLU `a^(1)`)**: `a_1^(1) = max(0, +0.50) = 0.50`; `a_2^(1) = max(0, -0.50) = 0.00`. **Stage 3 (Output Logit `z^(2)`)**: `z^(2) = 2.0*(0.50) + (-1.0)*(0.00) + 0.0 = +1.00`. **Stage 4 (Output Sigmoid `y_hat`)**: **`y_hat = 1 / (1 + e^-1.00) = 0.7311`** -> Since `0.7311 >= 0.50`, predict **Class 1 (`73.11%`)**!",
      "bulletPoints": [
        "Notice `Worked Example 2` steps identically match all `4` stage buttons inside our interactive **`Forward` Studio** above!",
        "Verify a 2-sample batch `[[1, 2], [4, 0]]` cleanly in `Topic 12 Lab`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Preventing Transpose Bugs When Translating Papers (`W @ x`) Into Python (`X @ W`)",
      "body": "Whenever translating hand neuron calculations (`Neuron j = row j of W_paper`) into NumPy `X @ W`, ALWAYS stack each neuron's weight vector as a **COLUMN of `W_row` (`W_row[:, j] = w_neuron_j`)**—test one single sample (`x=[1, 2]`) by hand right away against NumPy output `[0.50, 0.00] -> 0.7311` so row-column transpose flips NEVER sneak past!",
      "bulletPoints": [
        "Notice here Neuron 1 `[1.0, -0.5]` + Neuron 2 `[0.5, 1.0]` stacks into `W1_row = [[1.0, 0.5], [-0.5, 1.0]]` cleanly!",
        "Checking `z^(1)[0] == +0.50, z^(1)[1] == -0.50` confirms exact alignment instantly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two-Stage Kitchen Prep & Plating (`Chopping ReLU Gate -> Final Chef Mix`)",
      "text": "Prep Chef 1 checks Spice balance (`+0.50` -> passes forward); Prep Chef 2 rejects spoiled ingredient (`-0.50` -> ReLU throws out `0.00`). Head Chef scores only clean approved prep `[0.50, 0.00]`, serving final calibrated decision **`73.11% Class 1`**!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Layer-by-Layer State Ledger (`x = [1.0, 2.0]`)",
    "headers": [
      "Layer / Operation",
      "Equation",
      "Exact Numeric Vector / Scalar",
      "Note"
    ],
    "rows": [
      [
        "**Input `x`**",
        "`a^(0) = x`",
        "`[1.00, 2.00]`",
        "Zero parameters"
      ],
      [
        "**Hidden Sums `z^(1)`**",
        "`[1.0(1)-0.5(2)+0.5, 0.5(1)+1.0(2)-3.0]`",
        "**`[+0.50, -0.50]`**",
        "Mixed +/- signs across 2 units"
      ],
      [
        "**Hidden ReLU `a^(1)`**",
        "`max(0, z^(1))`",
        "**`[0.50, 0.00]`**",
        "Unit 2 cleanly clamped zero!"
      ],
      [
        "**Output Logit `z^(2)`**",
        "`2.0*(0.50) - 1.0*(0.00) + 0.0`",
        "**`+1.0000`**",
        "Positive score above `0.0` cut"
      ],
      [
        "**Prediction `y_hat`**",
        "`1 / (1 + e^-1.00)`",
        "**`0.7311`** (`Class 1`!)",
        "Compare Linear-no-ReLU: `0.8176`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "2-2-1 MLP Architecture",
      "definition": "Two-layer feedforward network mapping 2 inputs through 2 hidden units down to 1 scalar output.",
      "relevance": "Minimum non-trivial multi-layer neural predictor ideal for full hand tracing."
    },
    {
      "term": "Column-vs-Row Matrix Stacking",
      "definition": "Neuron weights sit in rows for W_col @ x vs columns for batch X @ W_row.",
      "relevance": "Primary source of transpose bugs; verified instantaneously via hand trace."
    },
    {
      "term": "Selective ReLU Gating",
      "definition": "Suppressing negative hidden channels to exact 0.00 so inactive features contribute zero downstream logit.",
      "relevance": "Provides input-conditional nonlinearity absent in linear compositions."
    },
    {
      "term": "Logit +1.0 Benchmark",
      "definition": "Exact canonical sigmoid point sigma(+1.0) = 0.731059 (~73.1%).",
      "relevance": "High-frequency numerical benchmark across ML derivations."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "Exact End-to-End 2-2-1 Forward Computation Audit",
      "equation": "z^(1) = [0.50, -0.50]  =>  a^(1) = ReLU(z^(1)) = [0.50, 0.00]  =>  z^(2) = 1.00  =>  y_hat = sigma(1.00) = 0.7311",
      "note": "Try running ALL `4` stage buttons inside our interactive **`Forward` Studio** right above—identical step-by-step numbers!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Machine-Precision Verification of Worked Example 2 + Sample 2 Batch Pass (`[1,2]` & `[4,0]`)",
      "title": "Validating `[0.50, -0.50] -> [0.50, 0.00] -> 1.00 -> 0.7311` AND Seeing ReLU Toggle Predictions!",
      "detail": "Executing `Topic 12 Lab` validates Sample 1 (`x = [1.0, 2.0]`) to `10^-14` AND runs Sample 2 (`x = [4.0, 0.0]`): where Neuron 1 fires **`+4.50`**, Neuron 2 STILL stays negative `-1.00` (`ReLU=0`), rocketing output logit to `+9.0` -> **`0.9999`**, plus checks `x_flip = [0.0, 4.0]` (`Neuron 1=0, Neuron 2=1.0 -> z^(2) = -1.0 -> 0.2689 Class 0!` — switching active hidden detectors flips class prediction cleanly!).",
      "outcome": "Shows how distinct hidden units activate across different input regions to classify classes cleanly."
    }
  ],
  "pitfalls": [
    "Transposing `W^(1)` wrongly in `x @ W^(1)` (`mixing [1.0, -0.5]` along row instead of column swaps weights cleanly between inputs and outputs!`).",
    "Forgetting to apply **`ReLU` on Hidden Layer (`passing -0.50` into `-1.0` adds unwanted `+0.50`, corrupting `0.7311 -> 0.8176`!)**.",
    "Passing raw final logit `z^(2) = 1.00` without Sigmoid if user asked for calibrated **Class Probability**."
  ],
  "bestPractices": [
    "Trace single-sample hand calculations neuron-by-neuron (`w_neuron . x + b`), then confirm matrix shape stacking `W_row[:, neuron_idx]` matches identically!",
    "Track `[z^(1), a^(1), z^(2), y_hat]` explicitly in clean numbered steps.",
    "Keep mental benchmark `sigma(+1.0) = 0.7311` and `sigma(-1.0) = 0.2689` handy."
  ],
  "hintPrompt": "Using the EXACT same 2-2-1 weights (`W1` rows: `[1, -0.5], b=+0.5` and `[0.5, 1], b=-3.0`; Output `w2=[2, -1], b=0`), compute prediction `y_hat` by hand for **`x_flip = [0.0, 4.0]`**! Watch which hidden neuron turns OFF and which turns ON (`and check if Class flips 1 -> 0!` ).",
  "diagnosticQuestions": [
    {
      "id": "nn12_q1",
      "scenario": "In Worked Example 2 with x = [1.0, 2.0], Hidden weights [1.0, -0.5] (b=+0.5) and [0.5, 1.0] (b=-3.0), what is ReLU activation vector a^(1)?",
      "options": [
        {
          "label": "A",
          "text": "[+0.50, -0.50]"
        },
        {
          "label": "B",
          "text": "[0.50, 0.00] (Unit 2's negative -0.50 gets zeroed cleanly by ReLU!)"
        },
        {
          "label": "C",
          "text": "[1.50, 0.50]"
        },
        {
          "label": "D",
          "text": "[0.00, 0.00]"
        }
      ],
      "correct": "B",
      "explanation": "z1 = [0.5, -0.5] -> ReLU clamps strictly negative components cleanly to 0.00."
    },
    {
      "id": "nn12_q2",
      "scenario": "Passing a^(1) = [0.50, 0.00] into Output weights w^(2) = [2.0, -1.0], b^(2) = 0.0 with Sigmoid yields exact prediction y_hat:",
      "options": [
        {
          "label": "A",
          "text": "0.5000"
        },
        {
          "label": "B",
          "text": "0.8176"
        },
        {
          "label": "C",
          "text": "0.7311 (z^(2) = 2.0*0.5 = +1.00 => sigma(1.0) = 0.7311 -> Predict Class 1!)"
        },
        {
          "label": "D",
          "text": "0.2689"
        }
      ],
      "correct": "C",
      "explanation": "Note 0.8176 happens ONLY if you mistakenly forgot ReLU on Unit 2 (-0.50 * -1.0 = +0.5 -> z=1.5)!"
    }
  ],
  "teacherNote": "Execute ALL checkpoints of **Worked Example 2 (`x=[1,2] -> 0.7311`, `No-ReLU bug 0.8176`, AND `x_flip=[0,4] -> Class 0 (0.2689)` batch pass)** identically to `1e-12` in `Topic 12 Lab`!"
};

export default function Topic12() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="worked_example_2_2layer_mlp_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
