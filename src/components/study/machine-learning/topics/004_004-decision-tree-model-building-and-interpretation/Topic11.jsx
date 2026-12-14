import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic11_files/worked_example_3_comparing_shallow_and_deep_trees_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 3: Comparing shallow and deep trees",
  "badgeCategory": "Empirical Audit • Side-by-Side Shallow (d=2/3) vs Deep (d=12) Forensic Lab",
  "heroSummary": "Head-to-head forensic audit comparing a **Shallow Stump (`d=1`)**, **Constrained Tree (`d=3, min_leaf=8`)**, and **Unconstrained Deep Tree (`d=12, min_leaf=1`)** across identical 5-Fold Cross Validation splits—measuring Accuracy, Leaf Density, Fold Stability (`StdDev`), and Overfit Gap directly!",
  "kpis": [
    {
      "label": "Shallow (d=1)",
      "value": "Low Var, High Bias",
      "sub": "2 leaves; ~2% stable gap"
    },
    {
      "label": "Sweet Spot (d=3)",
      "value": "High Val, Low Gap",
      "sub": "~6-8 leaves; top CV peak!"
    },
    {
      "label": "Deep (d=12, leaf=1)",
      "value": "Huge Overfit Gap",
      "sub": "~50+ micro leaves; high std!"
    },
    {
      "label": "Stability Metric",
      "value": "5-Fold CV StdDev",
      "sub": "Quantifies variance directly!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Run Head-to-Head Depth Audits Across Multiple Folds Instead of 1 Split?",
      "body": "One single split might flatter a lucky deep tree; **5-Fold Cross-Validation** runs 5 separate train/val slices simultaneously, reporting **`Mean ± StdDev`**, exposing whether `d=12` bounces wildly across folds while `d=3` stays rock solid!"
    },
    {
      "heading": "What Diagnostic Numbers Flip Between `d=3` and `d=12`?",
      "body": "Moving `d=3 -> d=12` pushes Train Accuracy `89% -> 100%`, multiplies Leaves `6x–10x`, shrinks avg samples/leaf from `25 -> 2`, balloons CV variance (`StdDev` widens cleanly), and drags unseen Test Accuracy down!"
    },
    {
      "heading": "How Do We Summarize Shallow vs Deep Comparisons Visually for Teams?",
      "body": "Present one crisp 5-column scoreboard table: **`Model Tier | Avg Leaves | Train Acc | 5-Fold Val Mean ± Std | Overfit Gap`**—making the optimal winner undeniable at one glance!"
    },
    {
      "heading": "When Could a Shallow `d=2` Lose to `d=5` Legitimately?",
      "body": "On genuinely rich clean multi-rule datasets (`e.g. 5+ orthogonal rules with low 1% noise` and `N >= 5,000` samples!)—CV tables always let empirical evidence decide cleanly rather than rigid guesswork."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Track & Field Consistency (`Mean ± StdDev`)",
      "text": "Sprinter running steady `[88%, 89%, 87%, 88%, 89%]` beats erratic `[95%, 64%, 88%, 62%, 75%]` every championship (`Variance kills reliability!`)."
    },
    {
      "icon": "🔬",
      "title": "Forensic Autopsy of Tiny Leaves",
      "text": "Counting how many `< 3-row` micro-leaves sit inside `d=12` proves mathematically where the 100% Training Score came from: pure outlier boxes!"
    },
    {
      "icon": "✂️",
      "title": "100% Train Score = Loud Warning Siren",
      "text": "In any real-world noisy domain (`medical, finance, student cohorts`), seeing `Train = 100.0%` on a single tree almost ALWAYS signals deep overfitting!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Architecture Tier",
      "Typical Leaves",
      "Train Acc",
      "Val Mean ± Std",
      "Diagnosis"
    ],
    "rows": [
      [
        "Stump (`d=1`)",
        "`2` leaves",
        "`74%`",
        "`72% ± 2.1%`",
        "Underfit (`missing feature interactions`)"
      ],
      [
        "**Constrained (`d=3, min_leaf=8`)**",
        "`6–8` leaves",
        "`89%`",
        "**`88% ± 1.8%`**",
        "**Champion!** Optimal Bias-Variance balance"
      ],
      [
        "Moderate (`d=5, min_leaf=3`)",
        "`~16` leaves",
        "`94%`",
        "`84% ± 3.2%`",
        "Mild variance creeping in"
      ],
      [
        "Deep (`d=12, min_leaf=1`)",
        "`40–70` leaves",
        "`100%`",
        "`73% ± 5.9%`",
        "Overfit memorizer (`high variance & erratic folds!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "5-Fold CV Mean ± Std",
      "definition": "Average accuracy across 5 validation folds alongside standard deviation measuring model instability.",
      "relevance": "Direct empirical Variance probe!"
    },
    {
      "term": "Singleton Leaf Fraction (`% n <= 2`)",
      "definition": "Percentage of terminal leaves holding 2 or fewer training samples.",
      "relevance": "Quantifies exact outlier memorization severity inside deep trees."
    },
    {
      "term": "Zero-Gap Bias vs Zero-Bias Overfit",
      "definition": "`d=1` has tiny gap because BOTH scores are bad (`bias`); `d=12` has zero train bias (`100%`) yet huge variance gap!",
      "relevance": "Distinguish both failure ends clearly."
    },
    {
      "term": "Complexity-Accuracy Pareto Front",
      "definition": "Models achieving top validation score per leaf budget (`never pick complex model when simpler matches or beats it!`).",
      "relevance": "Clean model governance rule."
    }
  ],
  "studioMode": "depthCompare",
  "formulas": [
    {
      "name": "Cross-Validated Variance Spread",
      "equation": "SD_CV = sqrt( (1/K) Σ_{k=1..K} (Val_k − Val_mean)² )",
      "notes": "Deep trees inflate SD_CV sharply compared to shallow regularizers!"
    },
    {
      "name": "Singleton Leaf Contamination Ratio",
      "equation": "Fragile_Share = Count(Leaves with n_L ≤ 2) / Total_Leaves",
      "notes": "Deep unpruned trees often reach 50%+ fragile singleton leaves!"
    },
    {
      "name": "Effective Samples Per Leaf",
      "equation": "ESS_leaf = N_train / Total_Leaves",
      "notes": "Healthy >= 15–20 on modest ~200–500 tabular sets; < 5 warns bloat!"
    },
    {
      "name": "Model Selection Score (`Parsimony Penalty`)",
      "equation": "Choose argmax_m CV_Mean(m)   within  <= 1·SE preferring min Leaves!",
      "notes": "Principled scientific selection criterion."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Workshop",
      "title": "Live 5-Fold Autopsy Shocked Students Celebrating `100%`!",
      "detail": "Seeing `d=12` average `72% ± 5.8%` with `58%` singleton micro-leaves vs `d=3`'s rock-steady `88% ± 1.9%` cured 100%-train chasing forever!"
    },
    {
      "location": "Kolkata FinTech Production Review",
      "title": "Why Risk Committee Rejected a `0.3%` Deeper Variant",
      "detail": "`d=6` (`28 leaves, gap 8.5%`) barely beat `d=3` (`7 leaves, gap 1.5%`)—bank rejected `d=6` over excessive fold variance!"
    },
    {
      "location": "Clean Synthetic Rule Check (`Zero Noise`)",
      "title": "When Deep Tree Matched Shallow (`Same Complexity Ceiling`)",
      "detail": "When `0%` label noise ran cleanly, purity terminated BOTH `d=3` and `d=12` naturally at identical Depth 3—proving real-world noise drives the gap!"
    },
    {
      "location": "Outlier Stress Injection Test",
      "title": "Flipping Just 5 Training Labels Shattered `d=12` Validation",
      "detail": "While `d=3, leaf=8` shrugged off 5 corrupted points effortlessly, `d=12` spawned 5 brand-new spiky leaves!"
    }
  ],
  "pitfalls": [
    "Comparing shallow vs deep models on just ONE lucky random `train_test_split` (`5-Fold CV` eliminates lucky split variance!).",
    "Ignoring `StdDev` across folds—higher mean with triple variance fails unpredictably on new cohorts!",
    "Reporting only Accuracy when comparing `d=1` vs `d=3` on imbalanced labels (`inspect F1 / AUC too`).",
    "Checking `Leaves` without checking `Singleton Fraction` (`small leaves hide inside medium leaf totals`)."
  ],
  "bestPractices": [
    "Always benchmark at least 3 tiers (`Shallow d=1..2`, `Balanced d=3..4 + leaf cap`, `Unconstrained Deep`) cleanly side-by-side.",
    "Compute **5-Fold CV Mean ± Std**, **Total Leaves**, **Fragile Leaves (`n<=2`)**, and **Train-Val Gap** together.",
    "Pick the simplest architecture sitting cleanly at top CV performance (`Parsimony`).",
    "Run `worked_example_3_comparing_shallow_and_deep_trees_lab.py` to generate that exact 5-Fold forensic table in seconds!"
  ],
  "hintPrompt": "Check `worked_example_3_comparing_shallow_and_deep_trees_lab.py`! It evaluates 3 architectures (`Stump d=1`, `Regularized d=3 + min_leaf=8`, and `Deep Unpruned d=12, leaf=1`) across exact 5-Fold Cross Validation—comparing `Train`, `CV Val ± Std`, `Avg Leaves`, AND `Fragile <=2-row Leaves`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Across 5-Fold CV, Model A (`d=3, leaf=8`) gets `87.5% ± 1.6%` (`6 leaves, Train 89%`), while Model B (`d=12, leaf=1`) gets `74.0% ± 5.8%` (`54 leaves, Train 100%`). What explains Model B's massive **`±5.8%` StdDev**?",
      "options": [
        {
          "label": "A",
          "text": "**High Variance**: `54` tiny memorized micro-leaves chase fold-specific outliers wildly, producing erratic swings across held-out folds!"
        },
        {
          "label": "B",
          "text": "Model B suffers from extreme Underfitting Bias"
        },
        {
          "label": "C",
          "text": "Model B used `StandardScaler`"
        },
        {
          "label": "D",
          "text": "Model A dropped too many useful leaves"
        }
      ],
      "correct": "A",
      "explanation": "High CV standard deviation quantifies deep-tree instability directly."
    },
    {
      "id": 2,
      "scenario": "Suppose a dataset has **`0.0%` label noise** (`exact noise-free deterministic XOR`) and we compare `d=3` vs `max_depth=12`. What happens cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Both converge naturally around pure Depth 2/3 leaves (`identical ~100% CV score`) because real-world noise isn't present to push `d=12` deeper!"
        },
        {
          "label": "B",
          "text": "`d=12` still grows 10 levels chasing zero error"
        },
        {
          "label": "C",
          "text": "`d=3` crashes cleanly"
        },
        {
          "label": "D",
          "text": "`max_depth=12` turns into K-Means"
        }
      ],
      "correct": "A",
      "explanation": "Natural purity stops growth at `0` impurity—showing noise is what lures deep trees into memorizing spikes."
    }
  ],
  "labFileName": "worked_example_3_comparing_shallow_and_deep_trees_lab.py"
};

export default function Topic11() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
