import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic4_files/information_gain_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Information Gain",
  "badgeCategory": "Mutual Information • Expected Entropy Reduction Upon Splitting",
  "heroSummary": "**Information Gain (`IG`)** measures the exact bits of target uncertainty **removed** when partitioning dataset `S` along attribute `A`: `IG(S, A) = H(S) − H(S | A)`. Selecting whichever split achieves highest Information Gain builds crisp trees fastest!",
  "kpis": [
    {
      "label": "Master Formula",
      "value": "H(S) − H_weighted(S|A)",
      "sub": "Parent minus children bits"
    },
    {
      "label": "Theoretical Link",
      "value": "Mutual Info I(Y; A)",
      "sub": "Exact bits shared by A & Y"
    },
    {
      "label": "Range Bounds",
      "value": "0 ≤ IG ≤ H(S)",
      "sub": "Never negative! Max = clean 0"
    },
    {
      "label": "Zero Gain Law",
      "value": "IG = 0 ⇔ Indep.",
      "sub": "Feature A useless for target Y"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Information Gain (`IG(S, A)`)?",
      "body": "The drop in Shannon Entropy from Parent node `S` to the **sample-weighted average Entropy** of all child subsets spawned by attribute/threshold `A`! Higher Information Gain means `A` reveals more truth about `Y`."
    },
    {
      "heading": "Why Is Information Gain Identical to Mutual Information `I(Y; A)`?",
      "body": "In Information Theory, Mutual Information measures how much observing random variable `A` reduces uncertainty about `Y`: `I(Y; A) = H(Y) − H(Y | A)`! So ID3/CART splits literally pick the feature sharing **highest mutual information** with target `Y`!"
    },
    {
      "heading": "How Do We Verify Bounds on ANY Calculated Information Gain?",
      "body": "Check `0.000 <= IG(S, A) <= H(S)`! `IG` reaches `0` ONLY when all children replicate the exact parent mixture (`useless split`); `IG` reaches full `H(S)` ONLY when **every single child node hits 100% purity (`0.000` bits)**!"
    },
    {
      "heading": "When Does Raw Information Gain Bias Splits (`and How Gain Ratio Fixes It`)?",
      "body": "On multi-way ID attributes (`StudentID` -> 100 singletons), raw IG scores max `H(S)` blindly with zero generalization! **Gain Ratio (`C4.5`)** divides IG by `SplitInfo(A)` (branch split entropy) or **binary CART** restricts to `2` cuts cleanly."
    }
  ],
  "metaphors": [
    {
      "icon": "🧹",
      "title": "Mess Cleaned From the Floor",
      "text": "Room starts with `0.94` units of clutter (`H(S)`). Splitting into sub-bins leaves `0.69` units average clutter (`H(S|A)`). Clutter **cleaned up** = `0.94 - 0.69 = +0.25` units (`Information Gain`)!"
    },
    {
      "icon": "🕵️",
      "title": "Clue Strength in Murder Mystery",
      "text": "Questioning `'Left-handed?'` reveals `0.02` bits; questioning `'Was at crime scene?'` drops remaining mystery by `+0.88 bits`—ask the highest-gain clue first!"
    },
    {
      "icon": "📡",
      "title": "Signal-to-Noise Mutual Link",
      "text": "`IG = 0` means Feature A broadcasts pure static relative to Target Y; large `IG` means strong clean signal coupling."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric",
      "Formula",
      "Uses & Bias",
      "Tree Algorithm"
    ],
    "rows": [
      [
        "**Information Gain (`IG`)**",
        "`H(S) - Σ (|S_v|/|S|) H(S_v)`",
        "Favors high-arity attributes (`IDs, Dates`) under multi-way splits",
        "ID3 (1986) & binary CART (`'entropy'`)"
      ],
      [
        "**Gain Ratio (`GR`)**",
        "`IG(S, A) / SplitInfo(S, A)` where `SplitInfo = H({|S_v|/|S|})`",
        "Penalizes broad 50-way fragmentation; beware zero/tiny SplitInfo edge amplification",
        "C4.5 (Quinlan, 1993)"
      ],
      [
        "**Gini Gain**",
        "`Gini(S) - Σ (|S_v|/|S|) Gini(S_v)`",
        "Faster (`no log2`), strictly binary cuts limit arity bias naturally",
        "CART (`sklearn` default)"
      ],
      [
        "Symmetrical Uncertainty",
        "`2 · IG / (H(Y) + H(A))`",
        "Normalizes mutual information cleanly onto `[0, 1]` for feature selection",
        "Filter Feature Selection"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Conditional Entropy `H(Y | A)`",
      "definition": "Weighted average child Entropy after partitioning `S` by `A`: `Σ (N_v / N) H(S_v)`.",
      "relevance": "Subtracted from `H(Y)` to yield exact Information Gain!"
    },
    {
      "term": "Mutual Information `I(Y; A)`",
      "definition": "`H(Y) - H(Y | A)` — non-negative bits shared symmetrically between `Y` and `A` (`I(Y; A) == I(A; Y)`!).",
      "relevance": "Powers both Decision Trees AND `sklearn.feature_selection.mutual_info_classif`!"
    },
    {
      "term": "Split Information (`SplitInfo(S, A)`)",
      "definition": "Entropy of the child **branch sample sizes themselves**: `-Σ (N_v/N) log2(N_v/N)` (ignoring `y`!).",
      "relevance": "Denominator in C4.5 Gain Ratio penalizing 500-way splits (`log2(500) = 8.97 bits` tax!)."
    },
    {
      "term": "Gain Ratio Heuristic Fix",
      "definition": "Reject splits whose `SplitInfo` is unnaturally tiny or compare `GainRatio` only among candidates with `IG >= mean(IG)` (`Quinlan's rule!`).",
      "relevance": "Avoids dividing tiny IG by tiny `0.001` split info!"
    }
  ],
  "studioMode": "weighted",
  "formulas": [
    {
      "name": "Information Gain Definition",
      "equation": "IG(S, A) = H(S) − Σ_{v ∈ Values(A)}  (|S_v| / |S|) · H(S_v)  =  H(S) − H(S | A)",
      "notes": "Equivalent to expected mutual information I(Y; A)."
    },
    {
      "name": "C4.5 SplitInfo & Gain Ratio",
      "equation": "SplitInfo(S, A) = − Σ_{v} (|S_v| / |S|) log₂(|S_v| / |S|)   ⇒   GR(S, A) = IG(S, A) / SplitInfo(S, A)",
      "notes": "Penalizes splitting into many tiny shards like StudentID."
    },
    {
      "name": "Symmetry Property of Mutual Info",
      "equation": "I(Y; A) = H(Y) − H(Y | A) = H(A) − H(A | Y) = I(A; Y)",
      "notes": "Useful check across feature selection workflows!"
    },
    {
      "name": "Exact Bounds",
      "equation": "0  ≤  IG(S, A)  ≤  H(S)     [Zero ⇔ Indep.,   H(S) ⇔ All children 100% pure!]",
      "notes": "Never negative; capped cleanly by parent entropy."
    }
  ],
  "caseStudies": [
    {
      "location": "Play Tennis Benchmark (`N=14`)",
      "title": "Why `Outlook` Won Over `Humidity` (`+0.2467 vs +0.1518`)",
      "detail": "Click `Outlook` vs `Humidity` in our studio right above! Notice `Overcast` turned `4/4` pure `0.000 bits`, driving `Outlook` cleanly past `Humidity`!"
    },
    {
      "location": "Barrackpore Enrollment DB (`ID3 Trap`)",
      "title": "`StudentPhone` Beat `MockScore` Under Raw ID3 Gain!",
      "detail": "`StudentPhone` (`unique per student!`) gave `IG = 0.9403` vs `MockScore` (`+0.35`). Computing `GainRatio = 0.94 / log2(100) = 0.141` immediately demoted Phone below `MockScore` (`0.35 / 1.0 = 0.35`)!"
    },
    {
      "location": "Kolkata Fraud Pre-Screening",
      "title": "Ranking 40 Features Once Before Modeling",
      "detail": "`mutual_info_classif` (`exact IG estimate!`) pruned 22 noisy columns with `IG < 0.005 bits` before tuning deep trees."
    },
    {
      "location": "Shyamnagar Inventory Check",
      "title": "Diagnosing Independent Noise Split (`IG == 0.000`)",
      "detail": "Coin-flip feature `TagParity` left `[5+, 5-]` cleanly in both Left `[3+, 3-]` and Right `[2+, 2-]` -> Wait: `[3, 3]` (`1.0`) and `[2, 2]` (`1.0`) = `IG 0.0000` cleanly rejected!"
    }
  ],
  "pitfalls": [
    "Thinking `IG` can turn negative (`NEVER! If negative, you either forgot sample weights or mixed Parent vs Children order!`).",
    "Allowing raw multi-way ID3 `Information Gain` near unique ID columns (`RollNo`, `Email`, `Date`).",
    "Forgetting Quinlan's `IG >= avg(IG)` safeguard when using Gain Ratio (`a 1-point outlier peel `[999, 1]` has tiny `SplitInfo = 0.0114`, inflating tiny IG artificially!).",
    "Evaluating `IG` on `H(Parent)` minus UNWEIGHTED sum of child entropies (`drops IG negative or breaks conservation cleanly!`)."
  ],
  "bestPractices": [
    "Verify `0 <= IG <= H(Parent)` after every calculation.",
    "Always weight children strictly by `(N_v / N_parent)`.",
    "Check `Gain Ratio` (or use binary `CART`) whenever features differ widely in unique category counts (`e.g. Gender=2 vs City=40`).",
    "Use interactive toggles in Topic 4–7 Studio (`Outlook vs Humidity vs Windy vs Temp`) to lock exact conditional entropy intuition!"
  ],
  "hintPrompt": "Toggle between **`Outlook`** and **`Windy`** in the Interactive Split Studio above! Look at `Strong` wind `[3 Yes, 3 No]` sitting at **`1.0000 bit`** maximum chaos, dragging Windy's weighted entropy up to `0.8922` and its IG way down to `+0.0481 bits`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Parent `S` has Entropy `H(S) = 0.9403 bits`. Candidate feature `Outlook` achieves weighted child Entropy `0.6935 bits`. What equals exact `IG(S, Outlook)`?",
      "options": [
        {
          "label": "A",
          "text": "`+0.2468 bits` (`0.9403 - 0.6935`)"
        },
        {
          "label": "B",
          "text": "`-0.2468 bits`"
        },
        {
          "label": "C",
          "text": "`0.6935 bits`"
        },
        {
          "label": "D",
          "text": "`1.6338 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Information Gain = Parent Entropy minus Conditional Child Weighted Entropy."
    },
    {
      "id": 2,
      "scenario": "Under ID3 multi-way splitting, why does `RollNo` (`unique 1..100`) beat `MockScore` on raw **Information Gain**, and how does **Gain Ratio** fix it?",
      "options": [
        {
          "label": "A",
          "text": "100 singletons give `0` child entropy (`IG = H(S)`); dividing by large `SplitInfo = log2(100) = 6.64 bits` cuts Gain Ratio way down cleanly!"
        },
        {
          "label": "B",
          "text": "Gain Ratio doubles `RollNo` score"
        },
        {
          "label": "C",
          "text": "ID3 automatically skips integers"
        },
        {
          "label": "D",
          "text": "SplitInfo uses target `y` directly"
        }
      ],
      "correct": "A",
      "explanation": "`SplitInfo` measures branch fragmentation independent of `y`, penalizing excessive multi-way shattering cleanly."
    }
  ],
  "labFileName": "information_gain_lab.py",
  "teacherNote": "Master Information Gain (Mutual Information • Expected Entropy Reduction Upon Splitting) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic4 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic4;
