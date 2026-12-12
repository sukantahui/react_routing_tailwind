import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic11_files/worked_example_3_knn_with_different_values_of_k_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 3: KNN with different values of K",
  "badgeCategory": "Worked Example • Prediction Flips Across K",
  "heroSummary": "Watch one fixed Query point flip classification predictions dramatically as K sweeps through `K = 1 -> 3 -> 5 -> 7 -> 9` across a realistic noisy neighborhood! Concrete numerical proof connecting Bias–Variance Theory straight to neighbor tables.",
  "kpis": [
    {
      "label": "Same Query, Diff K",
      "value": "Flips 0 → 1 → 0!",
      "sub": "Demonstrates boundary smoothness"
    },
    {
      "label": "K = 1 Regime",
      "value": "Noisy Outlier Trap",
      "sub": "Chases lonely island N1"
    },
    {
      "label": "K = 3, 5 Sweet Spot",
      "value": "Clean Core Majority",
      "sub": "Captures true Pass neighborhood"
    },
    {
      "label": "K = 9 Underfitting",
      "value": "Far Cluster Bleed",
      "sub": "Swamped by distant Class-0 outer ring"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does This Worked Example Demonstrate?",
      "body": "Using 9 sorted neighbors around a fixed test point (`N1` noisy outlier at `d=0.45 Class 0`, core Pass peers `N2..N4` at `d=0.72..1.05 Class 1`, and outer Class 0 cluster `N5..N9` at `d=1.25..2.40`), trace exact prediction flips as K widens from 1 to 9."
    },
    {
      "heading": "Why Can Changing ONLY K Flip the Answer Twice (`0 -> 1 -> 0`)?",
      "body": "At `K=1`, query lands right beside a lonely outlier `N1 (Class 0)` -> predicts `0`! Expanding to `K=3` or `5` incorporates clean nearby Pass neighbors (`2–1` and `3–2`) -> flips cleanly to `1`! Expanding further to `K=7` and `K=9` pulls distant outer `Class 0` points (`3 vs 4` and `3 vs 6`) -> flips back to `0`!"
    },
    {
      "heading": "How Do Real Practitioners Pick Among K = 1, 3, 5, 7, 9?",
      "body": "Never guess from one single test query! Sweep K across `Stratified 5-Fold CV` over hundreds of held-out validation points so genuine generalization accuracy picks the valley minimum `K*`."
    },
    {
      "heading": "When Does Inverse-Distance Weighting Smooth K Sensitivity?",
      "body": "Notice at `K=7`, uniform voting flips wrong (`3 Pass vs 4 Fail`), whereas `1/d` inverse weighting resists distant `N5..N7` (`d=1.25..1.80`) and keeps `Class 1` ahead cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "🔭",
      "title": "Zooming Lens Out From 1 Friend to Whole Town",
      "text": "Zoom 1x (`K=1`): one photobombing tourist blocks the view. Zoom 3x–5x (`K=3,5`): true local crowd clearly visible. Zoom 9x (`K=9`): distant neighboring village drowns out your street!"
    },
    {
      "icon": "⚖️",
      "title": "Double Flip Proof (`0 -> 1 -> 0`)",
      "text": "Nothing proves Why Tuning K Matters better than seeing the exact same student flip Fail -> Pass -> Fail purely by turning the K dial!"
    },
    {
      "icon": "🛡️",
      "title": "1/d Shield Against Slight Over-Smoothing",
      "text": "When K creeps slightly past 5 to 7, `1/d` weighting prevents far neighbors from easily outvoting close core points."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Value of K",
      "Included Neighbors",
      "Votes (Class 1 vs Class 0)",
      "Uniform Pred",
      "Diagnostic Explanation"
    ],
    "rows": [
      [
        "K = 1",
        "N1 only (d=0.45)",
        "0 vs 1",
        "Class 0 (0%)",
        "OVERFITTING — fooled by lonely noisy outlier N1!"
      ],
      [
        "K = 3",
        "N1..N3 (d=0.45..0.85)",
        "2 vs 1",
        "Class 1 (67%)",
        "BALANCED — 2 local Pass twins override N1 noise!"
      ],
      [
        "K = 5",
        "N1..N5 (d=0.45..1.25)",
        "3 vs 2",
        "Class 1 (60%)",
        "BALANCED SWEET SPOT — robust 3-to-2 core majority"
      ],
      [
        "K = 7",
        "N1..N7 (d=0.45..1.80)",
        "3 vs 4",
        "Class 0 (43%)",
        "DRIFTING UNDERFIT — outer Class-0 ring steals majority!"
      ],
      [
        "K = 9",
        "N1..N9 (d=0.45..2.40)",
        "3 vs 6",
        "Class 0 (33%)",
        "UNDERFITTING — large radius washes local Pass pocket away!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Boundary Flip Sensitivity",
      "definition": "Changing predicted class label strictly due to expanding K radius across heterogeneous clusters.",
      "relevance": "Illustrates bias–variance movement directly on concrete IDs."
    },
    {
      "term": "Noisy Island Isolation",
      "definition": "Single mislabeled outlier sitting inside opposite-class territory capturing predictions exclusively under `K = 1`.",
      "relevance": "Top failure mode of 1-NN."
    },
    {
      "term": "Outer Cluster Bleed (High Bias)",
      "definition": "Oversized neighborhood circle leaking past true cluster borders into neighboring dense opposing clusters.",
      "relevance": "Top failure mode of excessive K."
    },
    {
      "term": "K Robustness Band",
      "definition": "Range of K values (here `K=3, 5`) yielding stable consistent predictions despite noise.",
      "relevance": "Desirable CV stability region."
    }
  ],
  "studioMode": "k_selection_bias_variance",
  "formulas": [
    {
      "name": "Uniform Prediction Trajectory (Cohort N1..N9)",
      "equation": "K=1: 0/1 (0)  ->  K=3: 2/3 (1)  ->  K=5: 3/5 (1)  ->  K=7: 3/7 (0)  ->  K=9: 3/9 (0)",
      "notes": "Double prediction reversal cleanly visualizes left-overfit -> center-sweet-spot -> right-underfit!"
    },
    {
      "name": "Inverse-Distance Resistance at K = 7",
      "equation": "Score_1 = 1/0.72 + 1/0.85 + 1/1.05 = 3.52  vs  Score_0 = 1/0.45 + 1/1.25 + 1/1.55 + 1/1.80 = 4.22 (Close!)",
      "notes": "At K=5, Score_1=3.52 strongly beats Score_0=3.02 (`1/0.45 + 1/1.25`) cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Chandan Pukur Health Clinic",
      "title": "Preventing Single Clerical Mislabel Error at K=1",
      "detail": "Patient X landed 0.45 SD beside one miscoded record (`N1`) while surrounded cleanly by 3 verified Class-1 histories (`N2..N4`). Moving K=1 -> K=5 eliminated the false negative permanently."
    },
    {
      "location": "Barrackpore Exam Workshop",
      "title": "Testing K=1..15 Stability Before Shipping",
      "detail": "Swadeep observed stable plateau accuracy across K=5..9 on validation splits rather than spiking nervously on a single lucky K."
    }
  ],
  "pitfalls": [
    "Picking `K = 7` or `9` on small datasets (`N = 9`) without checking whether outer majority clusters drown tiny pockets.",
    "Picking `K = 1` unconditionally thinking 'closest single neighbor must be smartest!' — fails immediately whenever noise `N1` exists.",
    "Judging optimal K on ONE cherry-picked point instead of whole-dataset Cross-Validation error."
  ],
  "bestPractices": [
    "Verify predictions across multiple odd values (`K = 3, 5, 7`) during exploratory debugging to spot unstable borderline samples.",
    "Evaluate whole CV curve (`Val Accuracy vs K`) across `[1, 3, 5, 7, 9, 11, 15]` before locking `n_neighbors`.",
    "Compare Uniform vs Distance-Weighted stability across candidate K range."
  ],
  "hintPrompt": "Look at the table above for Query Q: at `K = 1`, `0/1` predicts Class 0; at `K = 3`, `2/3` predicts Class 1; at `K = 5`, `3/5` predicts Class 1; at `K = 7`, `3/7` flips back to Class 0! Which single training point fooled `K = 1`, and why did `K = 7` lose Class 1?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Around Query Q, N1=(d=0.45, C0), N2..N4=(d=0.72..1.05, C1), N5..N9=(d=1.25..2.40, C0). Predict uniform labels for K=1, K=3, K=7.",
      "options": [
        {
          "label": "A",
          "text": "K=1 -> Class 0 | K=3 -> Class 1 | K=7 -> Class 0"
        },
        {
          "label": "B",
          "text": "K=1 -> Class 1 | K=3 -> Class 1 | K=7 -> Class 1"
        },
        {
          "label": "C",
          "text": "K=1 -> Class 0 | K=3 -> Class 0 | K=7 -> Class 1"
        },
        {
          "label": "D",
          "text": "All predict Class 0"
        }
      ],
      "correct": "A",
      "explanation": "K=1 hits noise N1 (0); K=3 captures 2 C1 vs 1 C0 (1); K=7 pulls N5, N6, N7 (3 C1 vs 4 C0 -> flips to 0)."
    },
    {
      "id": 2,
      "scenario": "Comparing even K=4 uniform votes on N1..N4 (`[N1=C0, N2=C1, N3=C1, N4=C1]`), what happens?",
      "options": [
        {
          "label": "A",
          "text": "Class 1 wins 3 vs 1 (even K does NOT tie here, though 2-2 splits remain hazardous on other queries!)"
        },
        {
          "label": "B",
          "text": "Exact 2–2 tie"
        },
        {
          "label": "C",
          "text": "Class 0 wins"
        },
        {
          "label": "D",
          "text": "Python crashes on K=4"
        }
      ],
      "correct": "A",
      "explanation": "Even K CAN tie (at 2–2), though when votes are 3–1 or 4–0 it still resolves cleanly — odd K eliminates 2–2 ties altogether!"
    }
  ],
  "labFileName": "worked_example_3_knn_with_different_values_of_k_lab.py",
  "teacherNote": "Tracing one fixed query flip `0 -> 1 -> 0` as K goes `1 -> 3 -> 7` is the fastest intuition builder in KNN! Practice reading both Uniform counts and `1/d` sums right off the distance table."
};

export default function Topic11() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
