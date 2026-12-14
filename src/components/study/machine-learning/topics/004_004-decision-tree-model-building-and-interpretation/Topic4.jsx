import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic4_files/tree_visualisation_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Tree visualisation",
  "badgeCategory": "Visual Diagnostics • plot_tree, export_text, Gini & Sample Counts",
  "heroSummary": "Visualizing a fitted Decision Tree (`plot_tree` in Matplotlib or `export_text` ASCII prints) opens every node box cleanly—displaying split predicate, Gini/Entropy score, `samples` population, `value = [class0, class1]` counts, majority `class`, and purity color intensity.",
  "kpis": [
    {
      "label": "Visual API",
      "value": "sklearn.tree.plot_tree",
      "sub": "Pass feature_names & filled"
    },
    {
      "label": "Box Line 1",
      "value": "Feature <= Cutoff",
      "sub": "Root / Internal predicate"
    },
    {
      "label": "Box Counts",
      "value": "samples & value=[..]",
      "sub": "Spot thin outlier pockets!"
    },
    {
      "label": "Color Hue",
      "value": "filled=True Shade",
      "sub": "Darker = purer majority!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Each Node Box Show Inside `plot_tree(..., filled=True)`?",
      "body": "Five compact diagnostic rows: (1) Split Test (`Attendance <= 73.5`), (2) Impurity (`gini = 0.486`), (3) Traffic (`samples = 40`), (4) Exact class breakdown (`value = [18 FAIL, 22 PASS]`), and (5) Predicted `class = PASS`—while box background saturation (`orange vs blue`) shows class dominance!"
    },
    {
      "heading": "Why MUST You Pass `feature_names=cols` and `class_names=['FAIL', 'PASS']`?",
      "body": "Without them, plots render unreadable cryptic placeholders like `X[0] <= 73.5` and `class = y[1]`! Supplying human names transforms raw plots straight into presentation-ready flowcharts."
    },
    {
      "heading": "How Do Left vs Right Arrows (`True` vs `False`) Route in `plot_tree`?",
      "body": "Scikit-learn draws **ONLY** `True` / `False` edge labels right at the Root split (`clean visual convention`), and consistently routes ALL **`True` (`<= threshold`) branches LEFT** and ALL **`False` (`> threshold`) branches RIGHT** down the entire tree!"
    },
    {
      "heading": "When Is `export_text()` Better Than Graphical `plot_tree()`?",
      "body": "Whenever trees reach Depth 5+ (`where tiny cramped Matplotlib boxes turn blurry`!), inside SSH terminal sessions, or when pasting structured rule hierarchies directly into documentation logs!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎨",
      "title": "Saturation = Confidence Heatmap",
      "text": "White/pale node boxes mean near 50/50 mixed uncertainty (`high Gini!`); rich deep blue or deep orange boxes mean high-purity `100%` Leaf verdicts!"
    },
    {
      "icon": "🩺",
      "title": "X-Ray Scan for Memorization Disease",
      "text": "One glance at a rendered tree spots `[samples = 1, value = [0, 1]]` outlier micro-leaves instantly—impossible to notice from a bare `85%` scalar accuracy printout!"
    },
    {
      "icon": "🧭",
      "title": "Universal Left-True Compass",
      "text": "Even on deep levels without text labels on every arrow, Left ALWAYS means the split inequality held True (`<=`), Right ALWAYS means False (`>`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Visual Tool",
      "Output Format",
      "Best For",
      "Watch-Out / Tip"
    ],
    "rows": [
      [
        "`plot_tree(dt, filled=True, ...)`",
        "Matplotlib Figure PNG/SVG",
        "Presentations, Depth `<= 4` slide diagrams",
        "Set `figsize=(16, 8)` & `fontsize=9` + pass `feature_names`!"
      ],
      [
        "`export_text(dt, feature_names=cols)`",
        "Clean indented ASCII text",
        "Terminal logs, deep Depth `4–8` rule audits",
        "Zero external Graphviz C binary setup needed!"
      ],
      [
        "`export_graphviz` / `dtreeviz`",
        "SVG with inline class histograms",
        "Publication-grade data distributions per node",
        "Requires system `graphviz` executable on PATH"
      ],
      [
        "Capping `max_depth=3` inside `plot_tree`",
        "Truncated preview of full deep tree",
        "Peeking top logic of a 12-level monster cleanly",
        "Inspects Root..Level 3 without illegible overlap!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "`filled=True` Coloring",
      "definition": "Paints nodes using hue per class and opacity proportional to node purity (`Gini -> 0` equals solid color, `0.5` equals white!).",
      "relevance": "Highlights pure vs impure regions at a glance."
    },
    {
      "term": "`proportion=True` Option",
      "definition": "Displays `value = [0.20, 0.80]` fractional percentages instead of raw integer counts `[4, 16]`.",
      "relevance": "Nice when sample counts vary wildly across leaves (`always check raw samples too!`)."
    },
    {
      "term": "Left-True Branch Convention",
      "definition": "Sklearn `<= threshold` evaluates True -> Left child edge, False -> Right child edge identically at every level.",
      "relevance": "Remember when reading printed diagrams missing lower True/False arrows."
    },
    {
      "term": "`rounded=True` Styling",
      "definition": "Renders smooth rounded node cards cleanly inside Matplotlib `plot_tree`.",
      "relevance": "Immediate visual polish."
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Visual Box Arithmetic Audit",
      "equation": "Parent.samples == Left.samples + Right.samples   |   Parent.value == Left.value + Right.value",
      "notes": "Adding Left `[11, 0]` and Right `[7, 22]` equals `[18, 22]` cleanly at Root!"
    },
    {
      "name": "Leaf Purity Check From Box Text",
      "equation": "Gini_box == 0.0  ⇔  only ONE non-zero entry exists inside value=[..]",
      "notes": "Solid saturated color box visually signals 0.0 impurity!"
    },
    {
      "name": "Previewing Giant Deep Trees Cleanly",
      "equation": "plot_tree(deep_dt, max_depth=3, filled=True, feature_names=cols)",
      "notes": "`max_depth` param inside `plot_tree` caps display preview without altering trained model!"
    },
    {
      "name": "ASCII Indentation Rule",
      "equation": "|--- Feature <= t  ->  |   |--- Leaf class: PASS",
      "notes": "Pipe-bar indentation depth corresponds straight to edge depth!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Demo",
      "title": "Finding Broken Binary `X[0]` Boxes Fixed Report Clarity",
      "detail": "Passing `feature_names=['Attendance%', 'MockScore%', 'Labs']` and `class_names=['FAIL', 'PASS']` turned cryptic boxes into boardroom charts."
    },
    {
      "location": "Kolkata FinTech Leak Discovery",
      "title": "One `plot_tree` Glance Caught Target Leakage in 3 Seconds!",
      "detail": "Rendered Root printed `gini = 0.000` right off Depth 1 on column `Account_Closed_Flag`—spotted leakage that would have wrecked live launch!"
    },
    {
      "location": "Shyamnagar E-Commerce Dashboard",
      "title": "Fixing Blurry Unreadable `plot_tree` Overlap",
      "detail": "Increasing `plt.figure(figsize=(18, 9), dpi=150)` and `fontsize=10` made multi-branch text razor-sharp."
    },
    {
      "location": "Terminal CI Inspection",
      "title": "Printing ASCII Trees Directly in Headless Cloud Pipelines",
      "detail": "`tree_visualisation_lab.py`'s clean box renderer generates exact `[gini, samples, value, class]` ASCII diagrams in pure Python without Matplotlib!"
    }
  ],
  "pitfalls": [
    "Calling `plot_tree(dt)` bare (`omits feature_names, class_names, figsize -> tiny overlapping unreadable X[0] squiggles!`).",
    "Thinking `plot_tree(dt, max_depth=2)` retrains or prunes `dt` (`NO! It ONLY truncates visual rendering depth while underlying model predictions keep full depth!`).",
    "Forgetting `value = [FAIL, PASS]` order strictly matches `dt.classes_` order (`verify alphabetical/sorted labels before coloring!`).",
    "Panicking when `export_graphviz` fails on Windows (`needs system Graphviz binary; plot_tree & export_text work 100% pure Python!`)."
  ],
  "bestPractices": [
    "Always pass `feature_names=..., class_names=..., filled=True, rounded=True, fontsize=10` inside a generous `figsize=(16, 8)`.",
    "Inspect `samples` inside bottom boxes visually—spot overfit `samples=1` leaves immediately!",
    "Use `export_text(dt, feature_names=cols)` cleanly inside terminal scripts and markdown artifacts.",
    "Double-check `Left.value + Right.value == Parent.value` when walking students through rendered node diagrams."
  ],
  "hintPrompt": "Check our ASCII Tree Box Renderer inside `tree_visualisation_lab.py`! Every node prints `[Split / Gini / Samples / Value / Class]` mirroring exact `sklearn.tree.plot_tree` semantics cleanly in pure terminal Python!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "While reading a `plot_tree(dt, filled=True)` diagram, you notice a deep bottom box colored faint **white** showing `gini = 0.498, samples = 42, value = [22, 20]`. What does the white box color signify visually?",
      "options": [
        {
          "label": "A",
          "text": "Near-equal **50/50 class mixture (`high impurity ~0.50`)**—unlike darker saturated orange/blue boxes near pure `0.00`!"
        },
        {
          "label": "B",
          "text": "Missing `NaN` values inside that node"
        },
        {
          "label": "C",
          "text": "`100%` confident pure leaf"
        },
        {
          "label": "D",
          "text": "Node pruned out by `ccp_alpha`"
        }
      ],
      "correct": "A",
      "explanation": "Color saturation visually encodes purity (`solid hue = pure; white = max ambiguity`)."
    },
    {
      "id": 2,
      "scenario": "You pass `max_depth=2` INSIDE **`plot_tree(deep_tree, max_depth=2)`** on an existing 10-level model. How does that affect `deep_tree.predict(X_test)`?",
      "options": [
        {
          "label": "A",
          "text": "**ZERO effect!** Setting `max_depth` inside `plot_tree` ONLY limits what gets **drawn visually** (`truncated preview`), leaving `deep_tree` 100% untouched!"
        },
        {
          "label": "B",
          "text": "Permanently prunes `deep_tree` down to Depth 2"
        },
        {
          "label": "C",
          "text": "Raises `DepthConflictError`"
        },
        {
          "label": "D",
          "text": "Refits tree automatically"
        }
      ],
      "correct": "A",
      "explanation": "Display preview truncation never mutates the underlying fitted estimator."
    }
  ],
  "labFileName": "tree_visualisation_lab.py"
};

export default function Topic4() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
