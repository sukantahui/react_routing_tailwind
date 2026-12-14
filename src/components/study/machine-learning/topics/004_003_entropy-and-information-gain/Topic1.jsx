import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic1_files/entropy_concept_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Entropy concept",
  "badgeCategory": "Information Theory • Impurity, Chaos & Expected Coding Bits",
  "heroSummary": "Proposed by Claude Shannon (1948), **Entropy (`H`)** quantifies exact disorder or uncertainty inside a collection of class labels—measuring the minimum expected Yes/No binary questions (`bits`) required on average to identify a randomly drawn sample's class.",
  "kpis": [
    {
      "label": "Origin",
      "value": "Shannon (1948)",
      "sub": "Information Theory founder"
    },
    {
      "label": "Pure Bucket (`100%`)",
      "value": "H = 0.000 bits",
      "sub": "Zero uncertainty / surprise"
    },
    {
      "label": "Binary 50/50 Max",
      "value": "H = 1.000 bit",
      "sub": "Fair coin-flip maximum chaos"
    },
    {
      "label": "Multi-Class Cap",
      "value": "H_max = log₂(C)",
      "sub": "Grows logarithmically with C"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Entropy Conceptually?",
      "body": "Think of Entropy as a **Mixture Disorder Gauge**: a jar holding 100 identical blue marbles has ZERO uncertainty (`Entropy = 0 bits`—guess right every time without looking!). A jar holding 50 red + 50 blue marbles sits at **maximum binary chaos (`1.000 bit`)**."
    },
    {
      "heading": "Why Is Binary Maximum Entropy Exactly `1.0` Bit?",
      "body": "Because with 2 equally likely labels (`Red 50%` vs `Blue 50%`), encoding which marble came out takes strictly **1 Yes/No binary digit (`0` or `1`)** on average (`log₂(2) = 1`)!"
    },
    {
      "heading": "How Does Skewing Proportions (`50/50 -> 90/10`) Shrink Entropy?",
      "body": "If 90% of parcels belong to Kolkata and 10% to Howrah, you guess Kolkata first most of the time (`lower uncertainty -> H drops from 1.000 down to 0.469 bits!`). Optimal variable coding (`Huffman coding`) compresses skewed streams dramatically!"
    },
    {
      "heading": "When Does Entropy Exceed `1.0` Bit?",
      "body": "Only when **3 or more target classes** exist! E.g. 4 equally balanced classes (`[25%, 25%, 25%, 25%]`) require `2` Yes/No binary questions (`H = log₂(4) = 2.000 bits`), and 8 equal classes take `3.000 bits`!"
    }
  ],
  "metaphors": [
    {
      "icon": "🪙",
      "title": "Fair Coin vs Two-Headed Trick Coin",
      "text": "A two-headed trick coin holds `H = 0` uncertainty (you ALWAYS know Heads before flipping!); a fair 50/50 coin carries `H = 1.0` full bit of uncertainty!"
    },
    {
      "icon": "🧦",
      "title": "Organized Drawer vs Jumbled Pile",
      "text": "Sorted left drawer of white shirts (`H = 0`); mixed laundry basket (`H = 1.0`). Splitting cleanly empties disorder down to 0!"
    },
    {
      "icon": "❓",
      "title": "Minimum Average Yes/No Questions",
      "text": "Need 1 question for 2 equally likely classes (`1 bit`), 2 questions (`'Is it top half?' -> 'First or second?'`) for 4 equally likely classes (`2 bits`)!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dataset Mixture",
      "Class Distribution",
      "Entropy `H` (bits)",
      "Plain English Meaning"
    ],
    "rows": [
      [
        "100% Pure `[20 PASS, 0 FAIL]`",
        "`[1.00, 0.00]`",
        "`0.000 bits`",
        "Zero surprise—outcome guaranteed!"
      ],
      [
        "Skewed `[9 PASS, 1 FAIL]`",
        "`[0.90, 0.10]`",
        "`0.469 bits`",
        "Mostly predictable with minor edge surprise"
      ],
      [
        "Fair Binary `[10 PASS, 10 FAIL]`",
        "`[0.50, 0.50]`",
        "`1.000 bit`",
        "Maximum binary chaos (fair coin flip)"
      ],
      [
        "Balanced 4-Class `[5, 5, 5, 5]`",
        "`[0.25, 0.25, 0.25, 0.25]`",
        "`2.000 bits`",
        "4 equal labels need 2 binary bits (`log2 4`)!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Shannon Entropy (`H(S)`)",
      "definition": "Expected self-information across classes: how uncertain or impure node `S` currently looks.",
      "relevance": "Primary node purity metric in ID3 & C4.5."
    },
    {
      "term": "Bit (`log base 2` unit)",
      "definition": "Fundamental binary uncertainty unit (`0` vs `1` answer to one fair Yes/No query).",
      "relevance": "Why ML decision tree courses strictly use `log₂` rather than `ln`."
    },
    {
      "term": "Homogeneity vs Heterogeneity",
      "definition": "Same-class sameness (`H -> 0`) vs mixed multi-class variety (`H -> H_max`).",
      "relevance": "Goal of recursive splits is driving leaves toward homogeneity."
    },
    {
      "term": "Thermodynamic Analogy",
      "definition": "Like physics disorder: lower Entropy in ML leaves means cleaner organized predictions!",
      "relevance": "Coined intentionally by Claude Shannon (`suggested by John von Neumann`)."
    }
  ],
  "studioMode": "entropyCurve",
  "formulas": [
    {
      "name": "Minimum Binary Questions for C Uniform Classes",
      "equation": "H_uniform(C) = log₂(C) bits   (C=2 → 1 bit, C=4 → 2 bits, C=8 → 3 bits)",
      "notes": "Matches optimal binary tree decision depth!"
    },
    {
      "name": "Entropy Bounds For C Classes",
      "equation": "0  ≤  H(S)  ≤  log₂(C)",
      "notes": "Hits 0 ONLY on pure 1-class nodes; hits log₂(C) ONLY on exact uniform 1/C ties!"
    },
    {
      "name": "Symmetry Property (Permutation Invariance)",
      "equation": "H([0.9, 0.1]) == H([0.1, 0.9]) = 0.4690 bits",
      "notes": "Flipping which class is called Positive leaves Entropy identical!"
    },
    {
      "name": "Natural Log ('Nats') Conversion",
      "equation": "H_nats = H_bits · ln(2) ≈ 0.6931 · H_bits",
      "notes": "Notice sklearn's `entropy` gives identical argmax splits under base-2 OR base-e since constant `ln(2)` scales all nodes equally!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Batch",
      "title": "Measuring Progress From Raw Intake to Sorted Sections",
      "detail": "Before Mock Quiz 1 (`[25 Strong, 25 NeedHelp]`), class uncertainty stood at `1.000 bit`; sorting cleanly into two rooms dropped uncertainty down cleanly toward `0`!"
    },
    {
      "location": "Kolkata Weather Desk (`4 Seasons`)",
      "title": "Why 4 Balanced Classes Exceeded `1.000` Bit!",
      "detail": "Students panicked seeing `Entropy = 1.89 bits` until checking multi-class limit `log₂(4) = 2.000 bits`!"
    },
    {
      "location": "Shyamnagar Compression Lab",
      "title": "Linking Decision Tree Entropy Straight to ZIP Compression",
      "detail": "Huffman encoding skewed `[90% Yes, 10% No]` attendance tags averaged `~0.50 bits/student` instead of `1.0 bit`, proving Shannon's theoretical coding floor!"
    },
    {
      "location": "Information Theory Origin",
      "title": "Base `2` vs Base `e` Confusion Resolved",
      "detail": "Changing `log2` to natural `ln` changes numeric display (`1.000 bit` -> `0.693 nats`) yet NEVER changes which feature wins ANY split!"
    }
  ],
  "pitfalls": [
    "Thinking Entropy is capped at `1.0` for ALL classification problems (`ONLY binary C=2 caps at 1.0! C=3 caps at 1.585, C=4 caps at 2.0!`).",
    "Thinking `[90% PASS, 10% FAIL]` and `[10% PASS, 90% FAIL]` have different Entropy (`identical 0.469 bits by symmetry!`).",
    "Confusing high **Entropy** (`messy chaos`) with high **Information Gain** (`helpful cleaning!`).",
    "Thinking changing `log2` to `ln` alters which feature wins the best split (`never—constant scale factor cancels in comparisons cleanly!`)."
  ],
  "bestPractices": [
    "Always cite exact unit: **bits** when using `log₂` (`nats` if `ln`).",
    "Use `0 * log2(0) = 0` convention cleanly so `0%` absent classes contribute zero.",
    "Verify `0 <= H <= log2(C)` cleanly as an automatic sanity guard on every calculated Entropy.",
    "Play with the `p` slider in the interactive Binary Entropy Curve above until values `p=0, 0.25, 0.5, 0.9` feel second nature!"
  ],
  "hintPrompt": "Click `Rare 0.90` vs `Max Chaos 0.50` on the Binary Entropy Curve above: notice how `[0.90, 0.10]` drops Entropy by more than HALF (`1.000 -> 0.469 bits`) because 9-out-of-10 outcomes are no longer surprises!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which class distribution exhibits the **MAXIMUM** possible Entropy across `4` classes (`A, B, C, D`)—and what exact bit value does it equal?",
      "options": [
        {
          "label": "A",
          "text": "Uniform `[25%, 25%, 25%, 25%]` hitting **`2.000 bits`** (`log₂(4) = 2`)!"
        },
        {
          "label": "B",
          "text": "`[97%, 1%, 1%, 1%]` hitting `2.000 bits`"
        },
        {
          "label": "C",
          "text": "Uniform `[25%, 25%, 25%, 25%]` capped at `1.000 bit`"
        },
        {
          "label": "D",
          "text": "`[100%, 0%, 0%, 0%]` hitting `0.500 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Uniformity maximizes Entropy at `log₂(C) = log₂(4) = 2.000 bits`."
    },
    {
      "id": 2,
      "scenario": "Compare Binary Entropy of Node A `[90 PASS, 10 FAIL]` vs Node B `[10 PASS, 90 FAIL]`. Which has HIGHER disorder (`Entropy`)?",
      "options": [
        {
          "label": "A",
          "text": "**IDENTICAL** (`0.4690 bits`)—Entropy depends strictly on unsorted proportions `{0.9, 0.1}`, symmetric regardless of class order!"
        },
        {
          "label": "B",
          "text": "Node A (`higher PASS`)"
        },
        {
          "label": "C",
          "text": "Node B (`higher FAIL`)"
        },
        {
          "label": "D",
          "text": "Cannot determine without feature values"
        }
      ],
      "correct": "A",
      "explanation": "Symmetry property: `H(p) == H(1 - p)` everywhere on `[0, 1]`!"
    }
  ],
  "labFileName": "entropy_concept_lab.py",
  "teacherNote": "Master Entropy concept (Information Theory • Impurity, Chaos & Expected Coding Bits) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic1 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic1;
