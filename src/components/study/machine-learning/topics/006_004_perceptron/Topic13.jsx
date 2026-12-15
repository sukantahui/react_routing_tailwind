import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic13_files/worked_example_2_weight_update_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const topicData = {
  "topicIndex": 13,
  "title": "Worked Example 2: Weight update",
  "badgeCategory": "Walkthrough • Full Multi-Sample Epoch Trace: Prediction, Error e, Δw, Δb & Retest",
  "heroSummary": "Follow **Worked Example 2** row by row across a full training pass on 4 logical `AND` / linear points (`starting from w = [0, 0], b = 0, η = 0.5`)—watching every exact `z`, prediction `ŷ`, error `e = y - ŷ`, weight update `(Δw, Δb)`, and epoch convergence check!",
  "kpis": [
    {
      "label": "Initial State",
      "value": "w=[0,0], b=0",
      "sub": "Learning rate η = 0.5"
    },
    {
      "label": "Epoch 1 Updates",
      "value": "3 Mistakes -> 1",
      "sub": "Traces zero-init OR / AND"
    },
    {
      "label": "Final Weights",
      "value": "Converged Line",
      "sub": "Verified 4/4 zero errors"
    },
    {
      "label": "Formula",
      "value": "w += η·(y-ŷ)·x",
      "sub": "Plus b += η·(y-ŷ)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Tracing 4 Samples Across Epoch 1, Epoch 2 & Convergence (`OR` Gate, `η = 0.5`)",
      "body": "Start at **`w = [0.0, 0.0], b = 0.0`, `η = 0.5`** on truth table `[(0,0)->0, (0,1)->1, (1,0)->1, (1,1)->1]`: **Row 1 `(0,0), y=0`**: `z=0 -> ŷ=1` (`e=-1` -> `w=[0,0], b=-0.5`); **Row 2 `(0,1), y=1`**: `z=-0.5 -> ŷ=0` (`e=+1` -> `w=[0, 0.5], b=0.0`); **Row 3 `(1,0), y=1`**: `z=0.0 -> ŷ=1` (`e=0`, NO update!); **Row 4 `(1,1), y=1`**: `z=0.5 -> ŷ=1` (`e=0`). That's 2 updates in Epoch 1!",
      "bulletPoints": [
        "Continue Epoch 2 with `w=[0.0, 0.5], b=0.0`! Row 1 `(0,0), y=0`: `z=0.0 -> ŷ=1` (`e=-1` -> `w=[0, 0.5], b=-0.5`); Row 2 `(0,1)`: `z=0.0 -> ŷ=1` (`e=0`); Row 3 `(1,0), y=1`: `z=-0.5 -> ŷ=0` (`e=+1` -> `w=[0.5, 0.5], b=0.0`)!",
        "Continue Epoch 3 (`w=[0.5, 0.5], b=0.0`) -> Row 1 `(0,0)`: `e=-1 -> b=-0.5`, and ALL remaining rows hit `>= 0 -> 1`!",
        "Epoch 4 sees **0 mistakes across all 4 rows** (`w=[0.5, 0.5], b=-0.5`) — **CONVERGED!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Epoch 1 Rarely Ends Converged (`Row 3 Wait-and-See` Effect!)",
      "body": "Notice in Epoch 1 that fixing Row 2 (`b = 0.0`) left `(0, 0)` temporarily broken again (`because 0.0 >= 0 predicts 1!`). That is completely **normal**—fixing later samples perturbs earlier ones slightly until Epoch 3 lowers `b` to `-0.5` while BOTH `w_1 = 0.5, w_2 = 0.5` stay positive!",
      "bulletPoints": [
        "Never stop training after just 1 epoch unless `errors == 0` ALREADY held on that pass!",
        "Observe `w` smoothly accumulating `[0,0] -> [0, 0.5] -> [0.5, 0.5]`!",
        "Final parameters `w=[0.5, 0.5], b=-0.5` match `[1.0, 1.0], b=-1.0` scaled by `0.5` (`exact canonical OR separator!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Checking Every Single Row in a Clean Dry-Run Exam Table",
      "body": "Set up 6 crystal-clear columns: **`[Epoch | Sample (x, y) | Old (w, b) | z & ŷ | Error e | New (w, b)]`**. Always evaluate `z` BEFORE applying updates, skip updates strictly whenever `e == 0`, and ALWAYS run a verification epoch at the end proving `0` mistakes!",
      "bulletPoints": [
        "Compute `z = w_old · x + b_old` FIRST (`never update before testing!`).",
        "Apply `w_new = w_old + eta * e * x`, `b_new = b_old + eta * e` ONLY if `e != 0`.",
        "Final verification pass confirms all 4 rows (`e = 0, 0, 0, 0`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Comparing Positive `e = +1` vs. Negative `e = -1` Update Geometries",
      "body": "Look at `(0, 0)` (`always gives e = -1 when misclassified`) pushing **`b` downward (`-0.5`)** so `(0,0)` drops below zero, while `(0, 1)` & `(1, 0)` push **`w_2`** and **`w_1`** upward (`+0.5`) cleanly!",
      "bulletPoints": [
        "Notice each feature coordinate `(0, 1)` teaches `w_2`, while `(1, 0)` teaches `w_1`!",
        "If input order started with `(1, 1)` first, `(1, 1)` would lift BOTH `w_1` and `w_2` together immediately!",
        "Row scan order alters intermediate trace steps, while both converge cleanly to 0 errors."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Three Calibration Screws (`w₁, w₂, b`) Adjusted One Peg at a Time",
      "text": "Screw `b` drops `-0.5` when `(0,0)` fires falsely; Screw `w₂` climbs `+0.5` when `(0,1)` misses; Screw `w₁` climbs `+0.5` when `(1,0)` misses—after Epoch 3, all 3 screws balance permanently!"
    },
    {
      "title": "Relay Baton Passed Across Epochs",
      "text": "Never reset `(w, b)` between Epoch 1 and Epoch 2! Weights carry smoothly forward (`w_end_ep1 -> w_start_ep2`) like a marathon relay baton."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Step-by-Step Trace (`OR Gate`, `η = 0.5`, Start `[0, 0], 0`)",
    "headers": [
      "Epoch & Row",
      "Input `(x₁,x₂), y`",
      "Current `w, b`",
      "`z` & `ŷ`",
      "Error `e`",
      "Updated `w, b`"
    ],
    "rows": [
      [
        "Ep 1 · R1",
        "`(0,0), y=0`",
        "`[0, 0], 0`",
        "`0.0 -> 1`",
        "`-1`",
        "`[0.0, 0.0], -0.5`"
      ],
      [
        "Ep 1 · R2",
        "`(0,1), y=1`",
        "`[0, 0], -0.5`",
        "`-0.5 -> 0`",
        "`+1`",
        "`[0.0, 0.5], 0.0`"
      ],
      [
        "Ep 1 · R3",
        "`(1,0), y=1`",
        "`[0, 0.5], 0`",
        "`0.0 -> 1`",
        "`0`",
        "*(Unchanged)* `[0.0, 0.5], 0.0`"
      ],
      [
        "Ep 1 · R4",
        "`(1,1), y=1`",
        "`[0, 0.5], 0`",
        "`+0.5 -> 1`",
        "`0`",
        "*(Unchanged)* `[0.0, 0.5], 0.0`"
      ],
      [
        "Ep 2 · R1",
        "`(0,0), y=0`",
        "`[0, 0.5], 0`",
        "`0.0 -> 1`",
        "`-1`",
        "`[0.0, 0.5], -0.5`"
      ],
      [
        "Ep 2 · R3",
        "`(1,0), y=1`",
        "`[0, 0.5], -0.5`",
        "`-0.5 -> 0`",
        "`+1`",
        "`[0.5, 0.5], 0.0`"
      ],
      [
        "Ep 3 · R1",
        "`(0,0), y=0`",
        "`[0.5, 0.5], 0`",
        "`0.0 -> 1`",
        "`-1`",
        "**`[0.5, 0.5], -0.5`** (`4/4 Zero Errors Ep4!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dry-Run Trace",
      "definition": "Row-by-row tabular simulation of `(z, ŷ, e, w_new, b_new)` by hand.",
      "relevance": "Guarantees exam precision."
    },
    {
      "term": "Weight Carryover",
      "definition": "Preserving learned `(w, b)` continuously across successive epochs (`never re-zeroed!`).",
      "relevance": "Accumulates solution across passes."
    },
    {
      "term": "Mistake Trigger",
      "definition": "Condition `e != 0` authorizing weight modification.",
      "relevance": "Controls active vs no-op rows."
    },
    {
      "term": "Confirmation Pass",
      "definition": "Final full sweep registering `0` updates across every single row.",
      "relevance": "Proof of finite termination."
    },
    {
      "term": "Update Perturbation",
      "definition": "Temporary side-effect when fixing Row `i` accidentally shifts an earlier solved Row `j`.",
      "relevance": "Explains multi-epoch need."
    },
    {
      "term": "Canonical OR Solution",
      "definition": "Proportional `w=[0.5, 0.5], b=-0.5` boundary dividing `(0,0)` cleanly from `(0,1),(1,0),(1,1)`.",
      "relevance": "Exact clean converged weights."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Single Row Weight Update Equations",
      "equation": "w_1 <- w_1 + eta*e*x_1   |   w_2 <- w_2 + eta*e*x_2   |   b <- b + eta*e",
      "note": "Evaluated cleanly component by component."
    },
    {
      "name": "Converged OR Boundary Verification",
      "equation": "0.5*x_1 + 0.5*x_2 - 0.5 = 0   ==>   x_1 + x_2 = 1.0",
      "note": "At `(0,0): -0.5 < 0 (0)`; at `(0,1) & (1,0): 0.0 >= 0 (1)`; at `(1,1): +0.5 >= 0 (1)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing Strict `z > 0` vs. Inclusive `z >= 0` Boundary Conventions",
      "title": "Why `z = 0.0` at `(0,1)` Triggered `0` Errors Here",
      "detail": "Notice under closed `z >= 0 -> 1`, `(0,1)` (`z = 0.5(1) - 0.5 = 0.0`) passed immediately! Under strict `z > 0 -> 1`, one extra tiny push lifts `w` further so all points keep strictly non-zero positive margin (`+0.5`!).",
      "outcome": "Strict `>` forces strictly positive margin rather than resting flush on the plane."
    },
    {
      "domain": "Bipolar `{-1, +1}` Equivalent Weight Update Trace",
      "title": "Tracing `AND` Gate in `{-1, +1}` Representation",
      "detail": "Replacing `{0, 1}` inputs & outputs cleanly with `{-1, +1}` centers `(0, 0) -> (-1, -1)` symmetrically around origin, converging even faster in 1-2 updates!",
      "outcome": "Centered bipolar inputs reduce asymmetry during initial epochs."
    }
  ],
  "pitfalls": [
    "Re-initializing `w = [0, 0], b = 0` at the beginning of Epoch 2 (`forgetting weights carry over across epochs!`).",
    "Updating `w` BEFORE evaluating `ŷ`, or checking `z_new` and treating it as the epoch error count for `this` step.",
    "Skipping Row 2 (`(0,1)`) or Row 4 (`(1,1)`) in Epoch 3 confirmation—always trace ALL rows of Epoch 3 (`0` mistakes? Verify!) before declaring convergence."
  ],
  "bestPractices": [
    "Draw the 6-column trace table clearly (`Epoch/Row | Input | Old w,b | z,ŷ | e | New w,b`).",
    "Highlight no-op rows (`e = 0`) cleanly so examiners see you checked them intentionally.",
    "Perform a complete final-epoch `0`-error check (`Ep 4`) confirming zero updates remain."
  ],
  "hintPrompt": "Check Epoch 3 Row 2..4 after `(0,0)` set `w=[0.5, 0.5], b=-0.5`: verify `(0,1)->0.0`, `(1,0)->0.0`, `(1,1)->+0.5` ALL produce `ŷ = 1` with **0 more updates**!",
  "diagnosticQuestions": [
    {
      "id": "perc13_q1",
      "scenario": "In Worked Example 2 at `w = [0.0, 0.5], b = -0.5` (`Ep 2 Row 3`), sample `(1, 0)` with `y = 1` produces `z = -0.5` (`ŷ = 0`). With `η = 0.5`, what are updated `(w, b)`?",
      "options": [
        {
          "label": "A",
          "text": "`w = [0.5, 0.5], b = 0.0` (`added 0.5 * [1, 0] and +0.5`)"
        },
        {
          "label": "B",
          "text": "`w = [0.5, 0.0], b = -1.0`"
        },
        {
          "label": "C",
          "text": "`w = [-0.5, 0.5], b = -0.5`"
        },
        {
          "label": "D",
          "text": "`w = [0.0, 1.0], b = 0.0`"
        }
      ],
      "correct": "A",
      "explanation": "`e = 1 - 0 = +1`. Adding `0.5 * 1 * [1, 0] = [0.5, 0.0]` gives `w = [0.5, 0.5]` and `b = -0.5 + 0.5 = 0.0`."
    },
    {
      "id": "perc13_q2",
      "scenario": "How many **total updates** occurred across the entire converged OR trace (`Ep 1..Ep 4`) above before reaching `0` epoch errors?",
      "options": [
        {
          "label": "A",
          "text": "**`5` updates total** (`2` in Ep 1, `2` in Ep 2, `1` in Ep 3, `0` in Ep 4)"
        },
        {
          "label": "B",
          "text": "`16` updates (one per row)"
        },
        {
          "label": "C",
          "text": "`1` update only"
        },
        {
          "label": "D",
          "text": "`100` updates"
        }
      ],
      "correct": "A",
      "explanation": "Ep 1: R1, R2 (`2`); Ep 2: R1, R3 (`2`); Ep 3: R1 (`1`, since R2, R3, R4 all pass); Ep 4: `0` -> Total = `5` updates!"
    }
  ],
  "labFileName": "worked_example_2_weight_update_lab.py",
  "teacherNote": "Have students trace **Worked Example 2** by hand first on paper WITHOUT looking at the table, then check their `(w, b)` right against the Python trace output!"
};

export default function Topic13() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
