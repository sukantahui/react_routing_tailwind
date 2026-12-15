import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic12_files/worked_example_1_identifying_core_border_and_noise_points_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 1: Identifying core, border and noise points",
  "badgeCategory": "Worked Walkthrough 1 • Pairwise Distance Matrix, Inclusive Self-Count & Role Table",
  "heroSummary": "Execute **Worked Example 1** step-by-step by hand AND in pure NumPy: computing exact Euclidean distances across 8 labeled 2D points, flagging every entry `<= ε` (`don't forget self d=0!`), comparing row neighbor counts cleanly against `MinPts`, and classifying **Core, Border, and Noise** unambiguously!",
  "kpis": [
    {
      "label": "Method",
      "value": "Boolean Matrix",
      "sub": "1 iff dist(i, j) <= eps"
    },
    {
      "label": "Self Check",
      "value": "Diagonal = 1",
      "sub": "d(i, i) = 0 always counts!"
    },
    {
      "label": "Core Pass",
      "value": "Row Sum >= MinPts",
      "sub": "Strict inclusive quorum"
    },
    {
      "label": "Border Rule",
      "value": "< MinPts & Hits Core",
      "sub": "Else stays Noise (-1)!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Exact 4-Step Table Solves Any Exam Core/Border/Noise Question Without Errors?",
      "body": "Given `N` points and `(ε, MinPts)`: **Step 1**: Compute upper-triangular distances `d(P_i, P_j) = sqrt((x_i-x_j)^2 + (y_i-y_j)^2)`; **Step 2**: Write Boolean Adjacency `M[i, j] = 1` iff `d <= ε` (`diagonal M[i, i] = 1` ALWAYS!); **Step 3**: Row-Sum `|N_ε(P_i)| = sum_j M[i, j]` -> Mark **`Core`** iff `RowSum >= MinPts`; **Step 4**: For each non-Core `P_k`, scan its neighbors `j` (`where M[k, j]=1`)—if ANY `P_j` is **Core** mark **`Border`**, else mark **`Noise (-1)`**!",
      "bulletPoints": [
        "Avoids missing distant symmetric neighbors across long coordinate tables",
        "Explicit diagonal `1` guarantees never forgetting `self` in `|N_ε(p)|`",
        "Fast visual check catches `100%` of exam trick cases cleanly!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Hand-Tracing Visually Without a Distance Matrix Traps Students",
      "body": "Eyeballing diagonal points (`(2, 2)` vs `(3, 3)` has `sqrt(2) = 1.414`, NOT `1.0`!) frequently misjudges circular radius bounds! Writing exact `sqrt(Δx^2 + Δy^2) <= ε` (`or simply squared Δx^2 + Δy^2 <= ε^2 avoiding square roots!`) makes classification zero-guesswork.",
      "bulletPoints": [
        "Squared comparison trick `Δx^2 + Δy^2 <= ε^2` eliminates square-root mental arithmetic cleanly on exams!",
        "Catches deceptive `'Border-near-Border'` non-Core strings that STILL stay **`Noise`**!",
        "Verifies exact tie boundaries (`d == ε` counts IN because inequality is `<=`)"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Squared-Distance Shortcut Solves 8 Points in 90 Seconds",
      "body": "For `ε = 1.5`, check `Δx^2 + Δy^2 <= 2.25` (`no square roots needed!`). Build `8 × 8` symmetric boolean `1/0` grid -> Sum rows (`MinPts = 3`) -> Mark `sum >= 3` as Core -> Check remaining `<3` rows for ANY `1` under a Core column (`Border` vs `Noise`)!"
    },
    {
      "tag": "WHEN",
      "heading": "When Boundary Equality (`dist == ε` Exactly) Decides Core Status",
      "body": "Always treat exact equality **`dist(p, q) == ε`** as **INSIDE** (`<= ε` closed neighborhood). If `A=(0,0)` and `B=(2,0)` sit at `ε = 2.0`, `dist = 2.0 <= 2.0` counts `B` inside `N_ε(A)` cleanly!"
    }
  ],
  "metaphors": [
    {
      "title": "Squared-Radius Comparison Without Square-Root Calculators",
      "text": "Instead of struggling calculating `sqrt(1^2 + 1^2) = 1.414` mentally, compare `1^2 + 1^2 = 2 <= 1.5^2 = 2.25` cleanly in 1 second!"
    },
    {
      "title": "Checking Your Row for At Least One 'Verified Core Badge'",
      "text": "On rows failing quorum (`sum < MinPts`), look vertically strictly along columns marked **Core**: spot even ONE `1` -> **Border**; spot all `0`s -> **Noise**!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Dataset & Exact Classification (`ε = 1.5, MinPts = 3`)",
    "headers": [
      "Point",
      "Coords `(x, y)`",
      "`ε=1.5` Neighbors (`N_ε(P)`)",
      "Count",
      "Final Role"
    ],
    "rows": [
      [
        "`P1`",
        "`(1.0, 1.0)`",
        "`{P1, P2, P3, P4}`",
        "4 (`>=3`)",
        "**Core**"
      ],
      [
        "`P2`",
        "`(2.0, 1.0)`",
        "`{P1, P2, P3, P4}`",
        "4 (`>=3`)",
        "**Core**"
      ],
      [
        "`P3`",
        "`(1.0, 2.0)`",
        "`{P1, P2, P3, P4}`",
        "4 (`>=3`)",
        "**Core**"
      ],
      [
        "`P4`",
        "`(2.2, 2.0)`",
        "`{P1, P2, P3, P4, P5}`",
        "5 (`>=3`)",
        "**Core**"
      ],
      [
        "`P5`",
        "`(3.5, 2.5)`",
        "`{P4, P5}` (`d(P4,P5)=1.39`)",
        "2 (`<3`, hits Core `P4`)",
        "**Border**"
      ],
      [
        "`P6`",
        "`(4.6, 2.9)`",
        "`{P5, P6}` (`only Border P5!`)",
        "2 (`<3`, 0 Cores!)",
        "**Noise (-1)**!"
      ],
      [
        "`P7`",
        "`(7.0, 1.0)`",
        "`{P7, P8}` (`isolated pair`)",
        "2 (`<3`, 0 Cores!)",
        "**Noise (-1)**!"
      ],
      [
        "`P8`",
        "`(7.8, 1.4)`",
        "`{P7, P8}` (`isolated pair`)",
        "2 (`<3`, 0 Cores!)",
        "**Noise (-1)**!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Squared-Distance Shortcut",
      "definition": "Testing `(x_i - x_j)^2 + (y_i - y_j)^2 <= eps^2` directly without expensive or error-prone square roots.",
      "relevance": "Speeds hand exams & code checks identically."
    },
    {
      "term": "Border-Only Neighbor Trap (`P6`)",
      "definition": "Non-Core `P6` sitting close (`<= ε`) to Border `P5` yet > `ε` from every Core—still classifies cleanly as **Noise (`-1`)**!",
      "relevance": "Most tested nuance in Worked Example 1!"
    },
    {
      "term": "Isolated Pair (`P7, P8`)",
      "definition": "Two close mutual points `< MinPts` far from Cores—BOTH label `-1 Noise` cleanly!",
      "relevance": "Reinforces minimum quorum `>= MinPts`."
    },
    {
      "term": "Closed-Boundary Inclusion",
      "definition": "Exact boundary distance `d == ε` evaluates `True` (`<= ε`).",
      "relevance": "Handles integer coordinates cleanly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Calculator-Free Squared Threshold Rule",
      "equation": "(x_i - x_j)^2 + (y_i - y_j)^2  <=  eps^2   ==>   Neighbor M[i, j] = 1",
      "note": "Mathematically 100% identical to Euclidean sqrt <= eps while saving square roots!"
    },
    {
      "name": "4-Step Classification Decision Tree",
      "equation": "If sum(M[i]) >= MinPts -> CORE  |  elif any(M[i, Cores]) -> BORDER  |  else -> NOISE (-1)",
      "note": "Look carefully at P6 touching ONLY Border P5 -> M[P6, Cores] all False -> NOISE!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Worked Case Highlight (`P5 vs P6`)",
      "title": "Why `P6` (`2 neighbors: {P5, P6}`) STILL Scored Noise (-1) While `P5` Scored Border!",
      "detail": "`d(P4, P5) = sqrt(1.3^2 + 0.5^2) = 1.39 <= 1.5` (`P4 is Core -> makes P5 Border!`). Meanwhile `P6` touches strictly `P5` (`d(P5, P6) = 1.17 <= 1.5`) yet sits `2.56 > 1.5` from `P4`!",
      "outcome": "Because `P5` isn't a Core, `P6` fails Core adjacency cleanly and stays `-1 Noise`!"
    },
    {
      "domain": "Exact Boundary Tie (`d == ε`)",
      "title": "Diagonal `(0,0) -> (3,4)` At `ε = 5.0` Passes Inclusively",
      "detail": "`3^2 + 4^2 = 25 <= 5^2 = 25` holds cleanly due to inclusive `<=` inequality.",
      "outcome": "Always count exact boundary points as valid neighbors."
    }
  ],
  "pitfalls": [
    "Seeing `P6` near `P5` (`Cluster 0 Border`) and falsely labeling `P6` Border too (`Border cannot breed Border!`).",
    "Forgetting `self` on diagonal so `P1, P2` count `3` instead of `4`.",
    "Using strict `< ε` instead of `<= ε` on integer-distance boundary coordinates (`e.g. dist = 2.0 at eps = 2.0`)."
  ],
  "bestPractices": [
    "Always build the `N × N` binary neighborhood matrix (`Δx^2 + Δy^2 <= ε^2`) with `1`s down the main diagonal.",
    "Identify **ALL Cores (`row_sum >= MinPts`)** FIRST before deciding any Border or Noise!",
    "Cross-check non-Core rows strictly against Core columns only (`never Border columns`)."
  ],
  "hintPrompt": "Select `Worked Ex 1: 1D/2D Neighbor Matrix Trace` inside Worked Practice Studio below AND run `worked_example_1_identifying_core_border_and_noise_points_lab.py` to print the full 8×8 Boolean Adjacency Matrix & classifications!",
  "diagnosticQuestions": [
    {
      "id": "db12_d1",
      "scenario": "In Worked Example 1 (`ε = 1.5, MinPts = 3`), Point `P5` is a **Border** (`neighbor strictly to Core P4`), and Point `P6` touches **strictly `P5`** (`d(P5, P6) = 1.17 <= 1.5`, `d(P4, P6) = 2.56 > 1.5`). Classify `P6`:",
      "options": [
        {
          "label": "A",
          "text": "**`Noise (-1)`** — `|N_ε(P6)| = 2 < 3` and ZERO Core points sit inside `ε` of `P6` (`Border P5 cannot adopt P6!`)"
        },
        {
          "label": "B",
          "text": "**`Border`** — attached to `Cluster 0` via Border `P5`"
        },
        {
          "label": "C",
          "text": "**`Core`** — because `2` other points sit along chain `P4-P5-P6`"
        },
        {
          "label": "D",
          "text": "Starts Cluster `1` with `P5`"
        }
      ],
      "correct": "A",
      "explanation": "Borders never generate reachability edges—only direct adjacency to an actual **Core** makes a non-Core into a Border."
    },
    {
      "id": "db12_d2",
      "scenario": "How does testing `dx^2 + dy^2 <= 2.25` replace square roots cleanly at `ε = 1.5`?",
      "options": [
        {
          "label": "A",
          "text": "Since distances are non-negative, `sqrt(s) <= ε` holds **if and only if** `s <= ε^2` (`zero rounding loss!`)"
        },
        {
          "label": "B",
          "text": "Squared check switches metric from Euclidean to Manhattan"
        },
        {
          "label": "C",
          "text": "It ignores `self` diagonal automatically"
        },
        {
          "label": "D",
          "text": "It turns Noise `-1` into Borders"
        }
      ],
      "correct": "A",
      "explanation": "Monotonic squaring (`x -> x^2` for `x >= 0`) preserves `<=` comparisons exactly without needing `sqrt`."
    }
  ],
  "labFileName": "worked_example_1_identifying_core_border_and_noise_points_lab.py",
  "teacherNote": "Memorize the 4-Step Exam Grid Method: `dx^2 + dy^2 <= ε^2` (`1`s along diagonal!) -> Sum Rows (`>= MinPts -> CORE`) -> Scan Non-Core rows strictly against **Core columns ONLY** (`>= 1 Core hit -> BORDER; else -> NOISE -1`)!"
};

export default function Topic12() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
