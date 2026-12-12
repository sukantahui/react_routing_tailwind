import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic9_files/worked_example_1_fruit_classification_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 1: Fruit classification",
  "badgeCategory": "Worked Example • Multiclass Agricultural Sorting",
  "heroSummary": "Walk step-by-step through a classic 3-class Fruit Classification problem (Apple, Orange, Mango) from Ichapur Agri-Market using Weight (grams) and Sweetness Rating (1–10). Compare raw unscaled bias versus Min-Max scaled Euclidean KNN and hand-verify every rank distance.",
  "kpis": [
    {
      "label": "Classes (K_cls)",
      "value": "3 Fruit Types",
      "sub": "Apple, Orange, Mango"
    },
    {
      "label": "Features",
      "value": "Weight g + Sweet",
      "sub": "Weight [120–170], Sweet [3.5–9]"
    },
    {
      "label": "Neighborhood K",
      "value": "K = 3 Neighbors",
      "sub": "Native multiclass vote"
    },
    {
      "label": "Lesson Highlight",
      "value": "Min-Max Fairness",
      "sub": "Stops grams crushing sweetness"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Worked Example 1?",
      "body": "Classify an unknown fruit sample Query `(Weight = 148g, Sweetness = 8.0)` into `Apple`, `Orange`, or `Mango` from 6 labeled benchmark samples using Euclidean distance at `K = 3`."
    },
    {
      "heading": "Why Does Raw Weight vs Sweetness Demonstrate Scaling So Vividly?",
      "body": "Notice Weight spans `120–170` (`range = 50g`) while Sweetness spans `3.5–9.0` (`range = 5.5`). Unscaled, a 15g jump squares to `225` while maximum taste difference squares to only `30`! Scaling fixes taste vs weight parity cleanly."
    },
    {
      "heading": "How Do We Solve This Step-by-Step by Hand?",
      "body": "1) Normalize both axes via Min-Max `[0, 1]` using training bounds `[120, 170]` and `[3.5, 9.0]`. 2) Compute Euclidean distance √(Δw² + Δs²) from Query to all 6 samples. 3) Pick smallest 3 distances. 4) Take multiclass majority vote!"
    },
    {
      "heading": "When Can Ties Still Occur Even With Odd K = 3 in 3-Class Sorting?",
      "body": "If the 3 closest neighbors return `[Apple, Orange, Mango]` (1 vote each!), uniform majority ties 1-1-1 cleanly — immediately resolved by `1 / d` inverse-distance weighting picking the closest match!"
    }
  ],
  "metaphors": [
    {
      "icon": "🍎",
      "title": "Orchard Sorting Conveyor",
      "text": "Heavy crisp apples cluster at 150–170g / 7.0 sweetness; tangy oranges at 130–140g / 3.5–4.0; sweet mangoes at 120–125g / 8.5–9.0!"
    },
    {
      "icon": "⚖️",
      "title": "Grams vs Taste Score Parity",
      "text": "Dividing weight by `50g` span and taste by `5.5` span puts 10% change in size equal to 10% change in sweetness!"
    },
    {
      "icon": "🗳️",
      "title": "3-Way Tie Breaker",
      "text": "When 3 classes split 1–1–1 at K=3, proximity (`1/d`) ensures the closest genuine match wins cleanly."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Fruit Sample",
      "Weight (g)",
      "Sweetness",
      "Scaled (w_s, s_s)",
      "Query Scaled Dist (148g, 8.0)"
    ],
    "rows": [
      [
        "F1: Apple",
        "150 g",
        "7.0",
        "(0.60, 0.636)",
        "√((0.60-0.56)² + (0.636-0.818)²) = 0.186"
      ],
      [
        "F2: Apple",
        "170 g",
        "7.5",
        "(1.00, 0.727)",
        "√((1.00-0.56)² + (0.727-0.818)²) = 0.449"
      ],
      [
        "F3: Orange",
        "130 g",
        "4.0",
        "(0.20, 0.091)",
        "√((0.20-0.56)² + (0.091-0.818)²) = 0.811"
      ],
      [
        "F4: Orange",
        "140 g",
        "3.5",
        "(0.40, 0.000)",
        "√((0.40-0.56)² + (0.000-0.818)²) = 0.833"
      ],
      [
        "F5: Mango",
        "120 g",
        "8.5",
        "(0.00, 0.909)",
        "√((0.00-0.56)² + (0.909-0.818)²) = 0.567"
      ],
      [
        "F6: Mango",
        "125 g",
        "9.0",
        "(0.10, 1.000)",
        "√((0.10-0.56)² + (1.000-0.818)²) = 0.495"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multiclass Mode Voting",
      "definition": "Native majority tally across 3+ classes simultaneously inside `N_K(q)` without needing OvR binary splits.",
      "relevance": "Apple vs Orange vs Mango predicted seamlessly in one pass."
    },
    {
      "term": "Range Normalization",
      "definition": "Dividing coordinate gaps by `(max - min)` of each column so every feature spans identically across `[0.0, 1.0]`.",
      "relevance": "Directly aligns Weight grams and Sweetness 1–10 scales cleanly."
    },
    {
      "term": "3-Way Tie Split `[1, 1, 1]`",
      "definition": "Multiclass tie happening cleanly even at odd K = 3 when 1 neighbor from each of 3 classes lands inside top-3.",
      "relevance": "Solved deterministically by switching to distance weights or K=1 closeness."
    },
    {
      "term": "Rank Table Audit",
      "definition": "Listing sorted `(rank, id, scaled_distance, label)` cleanly to make hand calculations self-verifying.",
      "relevance": "Prevents top-K sorting errors in exams."
    }
  ],
  "studioMode": "knn_worked_numericals",
  "formulas": [
    {
      "name": "Min-Max Fruit Coordinate Scaling",
      "equation": "w_s = (Weight - 120) / 50   |   s_s = (Sweetness - 3.5) / 5.5",
      "notes": "Ranges derived exclusively from min/max of F1..F6: Weight [120..170], Sweetness [3.5..9.0]."
    },
    {
      "name": "Scaled Query (148g, 8.0) Evaluation",
      "equation": "q_s = ((148 - 120)/50, (8.0 - 3.5)/5.5) = (0.560, 0.818)",
      "notes": "Top 3 Nearest: #1 F1 Apple (0.186), #2 F2 Apple (0.449), #3 F6 Mango (0.495) -> 2 Apple vs 1 Mango => APPLE!"
    }
  ],
  "caseStudies": [
    {
      "location": "Ichapur Orchard Grading Shed",
      "title": "Resolving Sour Apple vs Orange Misclassification",
      "detail": "Look closely: unscaled, Query `(136g, 8.0 - sweet small Mango!)` sits just 4g away from Orange F4 (`140g, 3.5 sour`) vs 11g away from Mango F6 (`125g, 9.0`). Unscaled Euclidean picked sour ORANGE (`d=6.0` vs `11.0`)! Min-Max Scaling flipped cleanly to MANGO!"
    },
    {
      "location": "Barrackpore ML Practical Quiz",
      "title": "1-Line Visual Verification Table",
      "detail": "Students verified all 6 scaled distances in Python (`worked_example_1_fruit_classification_lab.py`), spotting immediately how scaling restored taste sweetness parity."
    }
  ],
  "pitfalls": [
    "Forgetting to scale the Query point `(148, 8.0)` by the exact SAME training bounds `(min=120, max=170)`!",
    "Assuming `K = 3` guarantees zero ties across 3 fruit classes — a `[1, 1, 1]` split can occur effortlessly!",
    "Including test Query `(148, 8.0)` inside training `min/max` bounds during scaling — compute bounds ONLY from F1..F6!"
  ],
  "bestPractices": [
    "Show scaled coordinates cleanly to 3 decimal places beside raw grams and sweetness before squaring differences.",
    "Always verify what happens BOTH unscaled and scaled when teaching fruit/sensor datasets so unit dominance stays vivid.",
    "Break any `[1, 1, 1]` multiclass tie using `1 / d` inverse-distance scores."
  ],
  "hintPrompt": "Test that dramatic scaling trap in your head: For Query `(Weight=138g, Sweetness=8.8)` — clearly sweet like a Mango (`8.8`!) yet medium weight like F4 Orange (`140g, 3.5`)! Which looks closer WITHOUT scaling: `d(Q, F4 Orange)` or `d(Q, F6 Mango 125g, 9.0)`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For Query Q=(148g, 8.0) using our Min-Max table above (F1=0.186 Apple, F2=0.449 Apple, F6=0.495 Mango, F5=0.567 Mango), what does K=3 KNN predict?",
      "options": [
        {
          "label": "A",
          "text": "Apple (2 Apple votes [F1, F2] vs 1 Mango vote [F6])"
        },
        {
          "label": "B",
          "text": "Mango (2 vs 1)"
        },
        {
          "label": "C",
          "text": "Orange (2 vs 1)"
        },
        {
          "label": "D",
          "text": "Exact 1-1-1 tie"
        }
      ],
      "correct": "A",
      "explanation": "Smallest 3 distances are F1 (0.186 Apple), F2 (0.449 Apple), and F6 (0.495 Mango) -> majority wins Apple."
    },
    {
      "id": 2,
      "scenario": "For sweet small fruit Query Q=(138g, 8.8), compute UNSCALED Euclidean distance to F4 Orange (140g, 3.5) vs F6 Mango (125g, 9.0).",
      "options": [
        {
          "label": "A",
          "text": "F4 Orange is d=5.66 vs F6 Mango d=13.00 -> Unscaled wrongly picks sour Orange!"
        },
        {
          "label": "B",
          "text": "F6 Mango is d=2.0 vs F4 d=10.0"
        },
        {
          "label": "C",
          "text": "Both tie equally"
        },
        {
          "label": "D",
          "text": "F1 Apple wins unscaled"
        }
      ],
      "correct": "A",
      "explanation": "Unscaled √(2² + 5.3²) = 5.66 beats √(13² + 0.2²) = 13.00 — raw 13g difference crushes a massive 5.3 sweetness difference!"
    }
  ],
  "labFileName": "worked_example_1_fruit_classification_lab.py",
  "teacherNote": "Test BOTH Query (148g, 8.0) and tricky Query (138g, 8.8) in `worked_example_1_fruit_classification_lab.py`! Seeing sour Orange win #1 unscaled makes feature scaling unforgettable."
};

export default function Topic9() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
