import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic10_files/practice_activations_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Practice Problems",
  "badgeCategory": "Capstone Neural Drills • Multi-Layer Forward/Backprop, Dead ReLUs & Losses",
  "heroSummary": "Master every angle of neural activations through **6 complete examination & engineering practice problems**: `2`-layer XOR ReLU network forward pass, exact Backprop weight update through Sigmoid/ReLU, 4-class shifted Softmax + CE gradient checksum, Multi-Label vs Multi-Class head debugging, Kaiming He Variance check, and Deep Vanishing Ratio diagnosis!",
  "kpis": [
    {
      "label": "Problem Bank",
      "value": "6 Full Drills",
      "sub": "Forward + Backward + Audits"
    },
    {
      "label": "Lab Verifier",
      "value": "100% Pure-NumPy",
      "sub": "Self-checking solutions P1..P6"
    },
    {
      "label": "Skills Verified",
      "value": "2-Layer Traces + Init",
      "sub": "Matches exam & interview depth"
    },
    {
      "label": "Final Exam Next",
      "value": "Topic 11 Quiz",
      "sub": "120-Q Short Questions Master!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PROBLEMS 1-2",
      "heading": "Forward & Backward Propagation Drills (`2-Layer ReLU MLP` & `Chain Rule Gradients`)",
      "body": "**Problem 1 (Exact 2-Layer ReLU Forward Pass)**: Given input `x = [1, 0]^T`, hidden `W_1 = [[1, -2], [1, 1]]`, `b_1 = [-0.5, 0.5]` (`z_1 = W_1^T x + b_1` with columns as neurons: neuron 1 weights `[1, 1]`, neuron 2 `[-2, 1]`), compute `h_1 = ReLU(z_1)`, then `z_2 = [2.0, -1.5] . h_1 + 0.0` and final `Sigmoid(z_2)`. **Problem 2 (Exact Backprop Step)**: With true `y = 0`, compute `dL_BCE / dz_2`, `dL / dW_2`, AND **`dL / dW_1`**!",
      "bulletPoints": [
        "**P1 Solution**: `z_1 = [1*1 + 1*0 - 0.5, -2*1 + 1*0 + 0.5] = [+0.5, -1.5]`; **`h_1 = ReLU(z_1) = [0.5, 0.0]`** (`neuron 2 clamped dead!`); `z_2 = 2.0(0.5) - 1.5(0) = +1.0`; **`p = sigma(1.0) = 0.7311`**!",
        "**P2 Solution**: `dz_2 = p - y = +0.7311`; `dW_2 = dz_2 * h_1 = [0.3655, 0.0]`; `dh_1 = [2.0, -1.5] * 0.7311 = [1.462, -1.097]`; mask `(z_1 > 0) = [1, 0]` kills neuron 2 -> **`dz_1 = [1.462, 0.0]`** -> **`dW_{1, col1} = [1.462, 0.0], col2 = [0, 0]`**!"
      ]
    },
    {
      "tag": "PROBLEMS 3-4",
      "heading": "Softmax Shift Audit & Head-Loss Architecture Debugging (`Double Sigmoid`)",
      "body": "**Problem 3**: Evaluate stable `Softmax` and `Cross-Entropy` gradient on **`z = [503.0, 501.0, 500.0, 501.0]`** with true class Index `1` (`second item`). **Problem 4**: Diagnose ALL THREE buggy snippets: `(A)` `Regression price net -> final ReLU -> MSE`; `(B)` `4-tag photo labeler -> Softmax -> BCE`; `(C)` `Binary net -> Sigmoid in forward() -> BCEWithLogitsLoss`!",
      "bulletPoints": [
        "**P3 Solution**: subtract `503` -> `[0, -2, -3, -2]` -> `exp = [1.0, 0.1353, 0.0498, 0.1353]` (`Sum = 1.3204`) -> **`P = [0.7573, 0.1025, 0.0377, 0.1025]`**; `grad = [+0.7573, -0.8975, +0.0377, +0.1025]`!",
        "**P4 Solution**: `(A)` **Remove final ReLU (`use Linear Identity`)**; `(B)` **Swap Softmax -> `4` Independent Sigmoids**; `(C)` **Return raw `logits` (`fix Double-Sigmoid [0.50, 0.731] trap!`)**!"
      ]
    },
    {
      "tag": "PROBLEMS 5-6",
      "heading": "Initialization & Vanishing Layer Audit (`He 2/n` & `Depth Gradient Budget`)",
      "body": "**Problem 5**: A hidden ReLU dense layer connects **`n_in = 512`** inputs to **`n_out = 256`** neurons. Calculate exact Kaiming He Normal weight standard deviation (`std = sqrt(2 / n_in)`), vs what wrong Xavier standard deviation (`sqrt(1 / n_in)`) gives! **Problem 6**: Suppose a `6`-layer Sigmoid net (`zero biases`) averages **`sigma'(z) = 0.20`** at every layer; by what factor does gradient drop from Layer `6` back to Layer `1`, vs `ReLU` with `60%` active units and skip-free scaling?",
      "bulletPoints": [
        "**P5 Solution**: He std = `sqrt(2 / 512) = sqrt(1 / 256) = 1/16 = 0.0625`; Xavier std = `sqrt(1/512) = 0.0442` (`41%` too small per layer!).",
        "**P6 Solution**: **`0.20^6 = 0.000064` (`15,625x` attenuation!)**, whereas active ReLU paths (`slope 1.0`) preserve full `O(1.0)` flow!"
      ]
    },
    {
      "tag": "EXAM CHECKLIST",
      "heading": "Four Instant Self-Verification Checks for Every Activation Drill",
      "body": "Before turning in numerical exam steps: **(1)** verify Softmax vector outputs sum strictly to **`1.000`**; **(2)** verify Cross-Entropy gradient `sum(P - y) == 0.000`; **(3)** confirm backward ReLU kills ALL gradients cleanly where `h_1 == 0` (`never update dead column weights!` ); and **(4)** check He formula uses **`n_in` fan-in cleanly (`2 / 512` -> `0.0625` exact!)**.",
      "bulletPoints": [
        "Execute `practice_activations_lab.py` directly to verify all 6 solutions in NumPy.",
        "Proceed onward cleanly to **Topic 11: Short Questions (`120`-Q Master Assessment)**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tracing Zeroed Gates Backwards Through a Multi-Layer Circuit (`Dead Switch = Zero Gradient`)",
      "text": "In **Problem 2**, Hidden Neuron #2 turned OFF (`z = -1.5 -> h = 0`) on input `x = [1, 0]`. Therefore during backpropagation, **every wire touching Neuron #2 (`w_{2,1}, w_{2,2}, w_{out,2}`) receives `0.000` gradient cleanly**—proving visually how sparse ReLU backprop only trains active sub-circuits per sample!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problems P1–P6 Master Answer Key",
    "headers": [
      "Problem",
      "Core Skill Tested",
      "Key Intermediate Value",
      "Verified Exact Solution"
    ],
    "rows": [
      [
        "**P1: 2-Layer ReLU Fwd**",
        "Multi-layer ReLU + Sigmoid",
        "`z1=[+0.5,-1.5], h1=[0.5,0]`",
        "`z2=+1.0 -> p = 0.7311`"
      ],
      [
        "**P2: Backprop Mask**",
        "Chain rule across ReLU mask",
        "`dz2 = +0.7311, mask=[1,0]`",
        "`dW2=[0.3655, 0], dW1_col1=[1.462, 0]`"
      ],
      [
        "**P3: Shifted 4-Softmax**",
        "`max(z)` trick + CE gradient",
        "Shifted sum = `1.3204`",
        "`P=[0.757, 0.102, 0.038, 0.102]`"
      ],
      [
        "**P4: 3 Head Bug Fixes**",
        "Output-Loss contract audit",
        "Clipping / Exclusive / Double-Sig",
        "Linear | K Sigmoids | Raw Logits"
      ],
      [
        "**P5: Kaiming He Std**",
        "`sqrt(2 / n_in)` calculation",
        "`sqrt(2 / 512) = sqrt(1/256)`",
        "Exact **`std = 0.0625`**"
      ],
      [
        "**P6: 6-Layer Vanish**",
        "Exponential chain decay",
        "`0.20^6` vs active `1.0^6`",
        "**`6.4e-5` (`15,625x` shrink!)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "ReLU Backward Mask (z > 0)",
      "definition": "Binary indicator (1 on active neurons, 0 on negative inactive neurons) gating chain-rule gradient backward.",
      "relevance": "Stops weight updates on inactive sub-paths per training item."
    },
    {
      "term": "Fan-In (n_in)",
      "definition": "Number of incoming input features feeding into a layer matrix (governing He Variance 2 / n_in).",
      "relevance": "Controls exact forward activation variance stability."
    },
    {
      "term": "Sparse Sub-Network Routing",
      "definition": "Each input routes through only the active subset of ReLU paths, sparing inactive weights from noisy interference.",
      "relevance": "Key benefit of sparse ReLU over dense Tanh."
    },
    {
      "term": "Softmax Sum Checksum",
      "definition": "Verifying sum(P) == 1.0 and sum(P - y) == 0.0 immediately after manual calculation.",
      "relevance": "Guaranteed fast arithmetic error detector."
    }
  ],
  "studioMode": "selection",
  "formulas": [
    {
      "name": "Problem 1–2 Exact 2-Layer Chain Rule Equations (`Verified in NumPy`)",
      "equation": "dW_2 = h_1 * (p - y)   |   dh_1 = W_2 * (p - y)   |   dz_1 = dh_1 * (z_1 > 0)   |   dW_1 = x * dz_1^T",
      "note": "Notice clean outer-product shapes: `(2,1) @ (1,2) -> (2,2)` matching exact shape of **`W_1`**!"
    },
    {
      "name": "Kaiming He Std Formula Clean Mental Fraction (`P5`)",
      "equation": "std_He = sqrt( 2 / n_in )   |   For n_in = 512: sqrt(2 / 512) = sqrt(1 / 256) = 1 / 16 = 0.0625",
      "note": "Clean powers of 2 (`128, 256, 512, 1024`) let `sqrt(2 / n_in)` evaluate effortlessly without a calculator (`n=512 -> 1/16`)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Checking Backprop Shape & Zeroed Column Mask (`Problem 2 Walkthrough`)",
      "title": "Why Neuron #2's Column in BOTH `W_1` and `W_2` Receives Exact Zero Update",
      "detail": "On sample `x = [1, 0]`, Neuron #2 yields `h_{1,2} = 0`: therefore `dW_{2,2} = h_{1,2} * dz_2 = 0`, AND `dz_{1,2} = dh_{1,2} * 0 = 0`, wiping out `dW_{1,:,2} = [0, 0]` completely! Only active Neuron #1's column updates cleanly via `[1.462, 0]` (`zero along x_2=0!`).",
      "outcome": "Makes outer-product sparse backprop completely transparent."
    }
  ],
  "pitfalls": [
    "Updating **all columns of `W_1` even where `z_1 <= 0` (`forgot ReLU backward mask *(z_1 > 0)`!)**.",
    "Dividing by **`n_out` instead of `n_in` (`2 / 256` instead of `2 / 512`)** inside He forward scaling (`forward mode uses fan_in n_in!`).",
    "Forgetting **`exp(-2) = 0.1353` appears TWICE** in `[0, -2, -3, -2]` (`Problem 3`)."
  ],
  "bestPractices": [
    "Verify every layer matrix gradient shares **exact parameter shape (`shape(dW) == shape(W)`)**!",
    "Use **clean mental exponentials (`e^0 = 1, e^-1 = 0.368, e^-2 = 0.135, e^-3 = 0.050`)** to sanity-check Softmax within 1% quickly.",
    "Run `practice_activations_lab.py` before taking Topic 11 (`120-Q Short Questions Master Quiz`)!"
  ],
  "hintPrompt": "In **Problem 2**, `x = [1, 0]^T`, `h_1 = [0.5, 0.0]^T`. Notice **`x_2 = 0`** AND **`h_{1,2} = 0`**! Without writing derivatives, how many out of the `4` weights in **`W_1` (`2x2`)** actually get a non-zero update on this single sample?",
  "diagnosticQuestions": [
    {
      "id": "ac10_q1",
      "scenario": "In Practice Problem 2 (`x=[1,0]`, `z1=[+0.5,-1.5]`, `h1=[0.5,0]`, `W2=[2.0,-1.5]`, `p=0.7311`, `y=0`), what is exact gradient dL/dW_1[0, 1] (`x1 -> inactive Neuron 2`)?",
      "options": [
        {
          "label": "A",
          "text": "-1.0966"
        },
        {
          "label": "B",
          "text": "0.0000 (because ReLU backward mask at z_1[1] = -1.5 <= 0 strictly zeroes out gradient flow!)"
        },
        {
          "label": "C",
          "text": "+1.4622"
        },
        {
          "label": "D",
          "text": "+0.3655"
        }
      ],
      "correct": "B",
      "explanation": "Since z_1[1] = -1.5 <= 0, ReLU'(z_1[1]) = 0 blocks dh_1[1] cleanly before reaching W_1[:, 1]."
    },
    {
      "id": "ac10_q2",
      "scenario": "In Practice Problem 5, what is the exact Kaiming He Normal weight standard deviation for a ReLU layer with n_in = 512 inputs?",
      "options": [
        {
          "label": "A",
          "text": "1 / 16 = 0.0625 (from sqrt(2 / 512) = sqrt(1 / 256))"
        },
        {
          "label": "B",
          "text": "0.0442 (Xavier sqrt(1 / 512))"
        },
        {
          "label": "C",
          "text": "2 / 512 = 0.0039"
        },
        {
          "label": "D",
          "text": "1.0000"
        }
      ],
      "correct": "A",
      "explanation": "Kaiming He forward scaling sets std = sqrt(2 / n_in) = sqrt(2 / 512) = 1 / 16 = 0.0625."
    }
  ],
  "teacherNote": "Execute `Topic 10 Lab` (`practice_activations_lab.py`) directly—asserting **Problem 1–2 Forward + Exact Central Finite-Diff Backprop Gradient Check (`error < 1e-8`)**, **Problem 3 Shifted 4-Class Softmax**, **Problem 5 exact `0.0625` variance preservation**, and **Problem 6 exact `6.4e-5` 6-layer decay**!"
};

export default function Topic10() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="practice_activations_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
