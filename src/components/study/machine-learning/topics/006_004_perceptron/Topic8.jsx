import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic8_files/training_process_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Training process",
  "badgeCategory": "Workflow • Epochs, Sample Shuffling, Convergence Stopping & Novikoff Bound",
  "heroSummary": "The **Perceptron Training Process** sweeps repeatedly over labeled examples in **epochs**: shuffling row order to break ordering biases, applying the mistake rule `w <- w + η(y - ŷ)x`, tracking **`mistakes_per_epoch`**, and stopping early once an entire epoch registers **zero errors** (or hitting `max_iter` safeguard!).",
  "kpis": [
    {
      "label": "Epoch Loop",
      "value": "Pass over N rows",
      "sub": "Shuffled each epoch safely"
    },
    {
      "label": "Early Stop",
      "value": "errors == 0",
      "sub": "100% train convergence"
    },
    {
      "label": "Epoch Ceiling",
      "value": "max_iter guard",
      "sub": "Prevents infinite XOR loops"
    },
    {
      "label": "Theory Bound",
      "value": "M <= (R / γ)²",
      "sub": "Max mistakes (Novikoff 1962)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Complete End-to-End Perceptron Training Lifecycle",
      "body": "Training flows through 5 crisp steps: **(1) Split & Standardize** (`X_train` strictly); **(2) Initialize** `w = 0, b = 0` (`or small seed`); **(3) Shuffle** rows at the start of every Epoch `t = 1..max_iter`; **(4) Loop each `(x_i, y_i)`**, predict `ŷ_i`, update if `y_i != ŷ_i`, increment `epoch_mistakes`; **(5) Stop** immediately when `epoch_mistakes == 0` OR `t == max_iter`!",
      "bulletPoints": [
        "One full sweep over all `n` training rows equals ONE **Epoch**.",
        "Online Perceptron updates inside the inner loop (`multiple updates per epoch`).",
        "Recording `history = [errs_ep1, errs_ep2, ...]` plots a clear convergence curve."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Row Shuffling (`shuffle=True`) Is Critical Before Every Epoch",
      "body": "Imagine training data sorted cleanly with all `100` Class `0` rows first followed by all `100` Class `1` rows! Unshuffled scans force the hyperplane violently onto ALL Class `0` before ever seeing Class `1`, oscillating clumsily epoch after epoch. Shuffling ensures balanced opposing updates!",
      "bulletPoints": [
        "Sorted class blocks create massive cyclic oscillation delays.",
        "Fixing an explicit RNG seed (`random_state=42`) keeps shuffled training reproducible.",
        "Shuffling keeps updates balanced across positive/negative boundaries."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Novikoff's Finite Mistake Theorem & Max-Epoch Guard",
      "body": "**Novikoff (1962)** proved mathematically: if a unit vector `w*` separates all scaled points by margin `gamma > 0` (`y_i (w*·x_i) >= gamma`) with max radius `R = max ||x_i||`, then **total mistakes NEVER exceed `(R / gamma)^2`**! On noisy non-separable sets (`gamma` doesn't exist), `errors == 0` never happens—so **`max_iter` + Pocket Tracking** protects against endless loops!",
      "bulletPoints": [
        "Separable data -> guaranteed `epoch_mistakes -> 0` in <= `(R/γ)^2` updates.",
        "Non-separable data -> mistakes bounce near minimum noise floor; keep **best weights (`Pocket`)**!",
        "In scikit-learn: `n_iter_no_change` + `early_stopping=True` halt smoothly on validation plateau."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Batch vs. Online Training & Averaged Weights at Convergence",
      "body": "Use **Online Shuffled Updates** for speed (`O(n)` early passes often solve simple linearly separable tasks before Epoch 5!). For noisy overlapping production classification where stopping at the final arbitrary tick yields jittery borders, return **Averaged Perceptron** weights (`sum_t w_t / T`)!",
      "bulletPoints": [
        "Online Perceptron updates immediately -> faster initial drift into place.",
        "Batch Perceptron accumulates `sum(e_i x_i)` once per epoch (`deterministic order`).",
        "Averaged Perceptron boosts held-out test accuracy significantly on noisy classes."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tuning Guitar Strings Back & Forth Until In-Tune",
      "text": "Each epoch tests every note (`sample`). Whenever a note sounds flat/sharp (`e != 0`), twist the peg (`w += η e x`). The moment ALL notes play cleanly with zero tweaks (`0` errors in a full sweep), stop tuning!"
    },
    {
      "title": "Why Sorted Cards Ruin a Game Round",
      "text": "Dealing 50 red cards then 50 black cards causes wild extreme adjustments—shuffling the deck before each epoch mixes evidence evenly!"
    }
  ],
  "comparisonTable": {
    "title": "Perceptron Training Variants Compared",
    "headers": [
      "Variant",
      "Update Timing",
      "Non-Separable Safeguard",
      "Test Stability"
    ],
    "rows": [
      [
        "**Online Shuffled** (Standard)",
        "After EVERY misclassified sample",
        "`max_iter` epoch limit",
        "Fast on clean data; boundary jitter near end on noise"
      ],
      [
        "**Pocket Perceptron**",
        "Online + saves `(w_best, b_best)` with lowest epoch error",
        "Always keeps best seen weights",
        "Strong against label noise (`won't end on a bad late tick!`)"
      ],
      [
        "**Averaged Perceptron**",
        "Online + averages weights across all iterations",
        "`max_iter` / validation halt",
        "Highest smooth generalization (`Freund & Schapire`)"
      ],
      [
        "**Batch Perceptron**",
        "Sum mistakes across full epoch, apply 1 update",
        "`max_iter` guard",
        "100% row-order invariant, slightly slower per epoch"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Epoch",
      "definition": "One complete sweep iterating over every sample in the training split once.",
      "relevance": "Unit of `max_iter` counting."
    },
    {
      "term": "Mistakes per Epoch",
      "definition": "Total weight updates triggered during a single full dataset sweep.",
      "relevance": "Convergence monitor (`halts at 0`)."
    },
    {
      "term": "Row Shuffling",
      "definition": "Randomly permuting sample indices prior to each training epoch.",
      "relevance": "Prevents sorted-label bias."
    },
    {
      "term": "Early Stopping",
      "definition": "Halting training early when `epoch_errors == 0` OR validation error stops improving.",
      "relevance": "Avoids wasted passes."
    },
    {
      "term": "Novikoff Bound",
      "definition": "Exact upper cap `(R / γ)^2` on cumulative mistake steps across all epochs.",
      "relevance": "Guarantees termination on separable data."
    },
    {
      "term": "Pocket Algorithm",
      "definition": "Caching weights whenever running epoch accuracy beats all prior records.",
      "relevance": "Crucial on noisy non-separable sets."
    }
  ],
  "studioMode": "update",
  "formulas": [
    {
      "name": "Novikoff's Finite Mistake Upper Bound",
      "equation": "Total Mistakes t <= ( R^2 ) / ( gamma^2 )   [assuming b absorbed into x_aug]",
      "note": "Doubling margin `gamma` cuts maximum training mistakes by **4x (`(2)^2`)**!"
    },
    {
      "name": "Pocket Update Condition",
      "equation": "if epoch_errors < best_errors: best_w, best_b, best_errors = w.copy(), b, epoch_errors",
      "note": "Prevents last-sample outlier jitter from ruining a good separating line on overlapping cohorts."
    }
  ],
  "caseStudies": [
    {
      "domain": "Sorted Dataset Disaster vs. Shuffled Training",
      "title": "Why Sorted `y=[0..0, 1..1]` Oscillates & Shuffled Converges Fast",
      "detail": "Without shuffling on sorted rows, the Perceptron solves all `0`s completely (`forgetting 1s`), then swings back across all `1`s—requiring 3-5x more epochs (`or hitting max_iter prematurely`).",
      "outcome": "Always set `shuffle=True` cleanly inside online loops."
    },
    {
      "domain": "Training Convergence Curve Diagnostics",
      "title": "Plotting `mistakes_per_epoch` Reveals Linear Separability Visually",
      "detail": "Steep drop `[18 -> 5 -> 1 -> 0]` confirms separable classes; hovering plateau `[14, 16, 15, 14, ...]` diagnoses overlapping noise or `XOR` non-separability!",
      "outcome": "Immediate visual signal separating separable vs non-separable problems."
    }
  ],
  "pitfalls": [
    "Training `while epoch_errors > 0:` WITHOUT a `max_iter` limit (`hangs Python forever on any overlapping/XOR dataset!`).",
    "Evaluating accuracy ONLY on training data without keeping a held-out validation split.",
    "Feeding sorted target blocks `[Class 0..., Class 1...]` with `shuffle=False`."
  ],
  "bestPractices": [
    "Always log `errors_per_epoch` cleanly to verify monotonic downward progress vs. non-separable oscillation.",
    "Use `shuffle=True` + seeded RNG (`random_state=42`) at the start of every epoch.",
    "Wrap non-separable experiments with **Pocket** or **Averaged Perceptron** weight retention."
  ],
  "hintPrompt": "Think carefully: In `Perceptron(max_iter=1000)`, if the model converges to `0` training errors in **Epoch 4**, does it run Epochs 5..1000?",
  "diagnosticQuestions": [
    {
      "id": "perc8_q1",
      "scenario": "If a dataset is linearly separable with radius `R = 4` and separating margin `γ = 0.5`, what is Novikoff's upper bound `(R / γ)^2` on total mistake updates during training?",
      "options": [
        {
          "label": "A",
          "text": "`64` mistake updates (`(4 / 0.5)^2 = 8^2 = 64`)"
        },
        {
          "label": "B",
          "text": "`8` mistake updates"
        },
        {
          "label": "C",
          "text": "`2` mistake updates"
        },
        {
          "label": "D",
          "text": "Infinite updates unless learning rate decays"
        }
      ],
      "correct": "A",
      "explanation": "Novikoff's Theorem gives strict finite ceiling `(4 / 0.5)^2 = 64` updates across all epochs!"
    },
    {
      "id": "perc8_q2",
      "scenario": "What diagnostic danger occurs if you write `while True:` stopping ONLY when `mistakes == 0` on real noisy customer data?",
      "options": [
        {
          "label": "A",
          "text": "Infinite loop hang because noisy overlapping classes never reach 0 mistakes!"
        },
        {
          "label": "B",
          "text": "Weights overflow to `NaN` in 3 iterations"
        },
        {
          "label": "C",
          "text": "Accuracy drops to 0% after Epoch 2"
        },
        {
          "label": "D",
          "text": "Bias resets automatically every epoch"
        }
      ],
      "correct": "A",
      "explanation": "Whenever classes aren't strictly linearly separable, mistakes can NEVER hit 0—always enforce `max_iter`!"
    }
  ],
  "labFileName": "training_process_lab.py",
  "teacherNote": "Make the **2-line loop skeleton** second nature (`epoch loop with max_iter` -> `inner sample loop tracking mistakes`), alongside plotting **`errors_per_epoch`** (`[k, ..., 0]` vs flat oscillation) and **Pocket retention** on noisy real data!"
};

export default function Topic8() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
