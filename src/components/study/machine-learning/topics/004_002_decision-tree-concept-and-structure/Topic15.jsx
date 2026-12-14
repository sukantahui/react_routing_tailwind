import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic15_files/worked_example_3_simple_product_classification_tree_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Worked Example 3: Simple product classification tree",
  "badgeCategory": "Worked Case Study 3 • Multi-Class (3-Tier) E-Commerce Catalog Tree",
  "heroSummary": "Extending Decision Trees from binary Yes/No to **Multi-Class (3-Class)** retail product routing (`Budget Impulse | Mid Core | Premium Flagship`) across `UnitPrice (INR)` and `WarrantyMonths`—applying multi-class Gini (`1 - Σ p_k²`, ceiling `0.667`) cleanly!",
  "kpis": [
    {
      "label": "Class Count",
      "value": "C = 3 Categories",
      "sub": "Multi-class CART native!"
    },
    {
      "label": "3-Class Max Gini",
      "value": "0.667 (1 − 1/3)",
      "sub": "Higher than binary 0.50!"
    },
    {
      "label": "SKU Features",
      "value": "Price ₹, Warranty Mo",
      "sub": "Chandni Chowk catalog"
    },
    {
      "label": "Rule Action",
      "value": "Auto-Tag New SKUs",
      "sub": "Zero One-vs-Rest wrapper needed!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "How Do Decision Trees Handle 3+ Classes Without One-vs-Rest Wrappers?",
      "body": "Unlike binary Logistic/SVM requiring `OvR` or `Softmax`, CART computes multi-class Gini (`1 - Σ_{c=1..C} p_c²`) or Entropy (`-Σ p_c log₂ p_c`) directly in a **single unified tree**!"
    },
    {
      "heading": "Why Does 3-Class Root Gini Start Around `0.667` Instead of `0.50`?",
      "body": "Equal mixture of 3 categories (`[1/3, 1/3, 1/3]`) yields `1 - (1/9 + 1/9 + 1/9) = 2/3 = 0.667`! General formula: `Max Gini(C) = 1 - 1/C`."
    },
    {
      "heading": "How Can Trees Classify Mid-Tier Products Sitting Between Low & High Prices?",
      "body": "Two successive thresholds on `UnitPrice (₹)`—Root separates `Premium Flagships (>= ₹15,000)` first, then Internal Node separates `Budget Impulse (< ₹800)` from `Mid Core` cleanly!"
    },
    {
      "heading": "When Should Retailers Automate SKU Categorization via Trees?",
      "body": "When onboarding hundreds of supplier items weekly that require instant warranty-tier, packaging-box, and shelf-zone tags purely from invoice price + warranty!"
    }
  ],
  "metaphors": [
    {
      "icon": "📦",
      "title": "Three Conveyor Belt Chutes",
      "text": "Chute 1 (`<= ₹800`) drops impulse accessories; Chute 2 (`> ₹15,000`) diverts insured flagship crates; middle chute tags standard core electronics!"
    },
    {
      "icon": "🎯",
      "title": "Native Multi-Class Native Sorting",
      "text": "Needs ZERO extra wrapper classifiers—one clean flowchart splits all 3 classes natively down its leaves!"
    },
    {
      "icon": "📏",
      "title": "Multi-Bracket Number Line Partition",
      "text": "Even one numeric price axis sliced twice (`<= 800` & `<= 15,000`) carves cleanly into Low, Mid, and High classes!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Product Category",
      "Typical Price (₹)",
      "Warranty (Months)",
      "3-Class Leaf Tagging Action"
    ],
    "rows": [
      [
        "**0: Budget Impulse**",
        "`₹150 – ₹750`",
        "`0 – 6 months`",
        "Counter impulse rack, zero extended plan"
      ],
      [
        "**1: Mid Core**",
        "`₹1,500 – ₹8,000`",
        "`12 months`",
        "Standard shelf aisle, 7-day replacement"
      ],
      [
        "**2: Premium Flagship**",
        "`₹24,000 – ₹68,000`",
        "`24 – 36 months`",
        "Insured dispatch + extended warranty upsell"
      ],
      [
        "Cross-Edge Watch (`e.g. ₹950, 24m`)",
        "Price borderline",
        "Long 24m warranty!",
        "Internal `Warranty` split catches pro gear cleanly!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Native Multi-Class CART",
      "definition": "Single Decision Tree predicting any `C >= 2` mutually exclusive labels directly via `argmax` leaf count.",
      "relevance": "Much simpler than `C` separate One-vs-Rest binary trees."
    },
    {
      "term": "Multi-Class Gini Ceiling (`1 - 1/C`)",
      "definition": "Equals `0.50` (`C=2`), `0.667` (`C=3`), `0.75` (`C=4`), approaching `1.0` as `C -> ∞`.",
      "relevance": "Must know for exams grading multi-class nodes!"
    },
    {
      "term": "Continuous Feature Re-Use",
      "definition": "Splitting `UnitPrice_INR` at Root (`<= 15,000`) AND again at Internal Depth 1 (`<= 800`) to isolate the Middle tier.",
      "relevance": "Handles ordinal tier bands natively."
    },
    {
      "term": "3-Element `predict_proba`",
      "definition": "Leaf returns `[p_Budget, p_Mid, p_Flagship]` summing to `1.00`!",
      "relevance": "Direct multi-class probability vector."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Multi-Class Gini (C Classes)",
      "equation": "Gini(D) = 1 − Σ_{c=0..C−1} ( N_c / N )²",
      "notes": "Note shortcut `2p(1-p)` ONLY works when `C=2`; use full sum `1 - sum(p_c^2)` for `C >= 3`!"
    },
    {
      "name": "3-Class Max Gini (`[4, 4, 4]` Balanced)",
      "equation": "Gini = 1 − [ (4/12)² + (4/12)² + (4/12)² ] = 1 − 3·(1/9) = 2/3 ≈ 0.6667",
      "notes": "Max multi-class Gini increases with C!"
    },
    {
      "name": "3-Class Max Entropy (`[4, 4, 4]`)",
      "equation": "H = −3 · (1/3) · log₂(1/3) = log₂(3) ≈ 1.585 bits",
      "notes": "Exceeds 1.0 bit binary cap cleanly!"
    },
    {
      "name": "Leaf Prediction Vector (`argmax`)",
      "equation": "class_hat = argmax_{c ∈ {0,1,2}} count_c(Leaf)",
      "notes": "Outputs integer ID `0, 1, or 2` mapped to tier label."
    }
  ],
  "caseStudies": [
    {
      "location": "Chandni Chowk Electronics Catalog",
      "title": "Re-Splitting `UnitPrice` Twice + `Warranty` Catching Pro-Cables",
      "detail": "Budget cables vs high-warranty studio adapters separated cleanly once Depth 2 checked `Warranty >= 18 mo`!"
    },
    {
      "location": "Kolkata Bookstore POS",
      "title": "Zero Feature-Scaling Hassle Across Price & Weight",
      "detail": "Catalog SKUs mixed `₹180` paperbacks with `₹4,500` boxed sets cleanly without `StandardScaler`."
    },
    {
      "location": "Comparing K-Means (Mod 004_001) vs Tree (Mod 004_002) on Same SKUs!",
      "title": "Discovery vs Automated Tagging",
      "detail": "First discovered 3 natural SKU families via unsupervised K-Means (`004_001` Ex 3), then trained a supervised Decision Tree (`004_002` Ex 3) to auto-route 500 daily supplier imports cleanly!"
    },
    {
      "location": "Shyamnagar Apparel Tags",
      "title": "Multi-Class Confusion Matrix Diagnostics",
      "detail": "Checked `3x3` confusion matrix on test SKUs to ensure Budget vs Flagship NEVER mixed (`0%` off-corner swaps)."
    }
  ],
  "pitfalls": [
    "Using the binary shortcut formula `2 * p * (1 - p)` on a **3-class** node (`WRONG! Binary shortcut breaks for C >= 3 — ALWAYS sum 1 - (p0^2 + p1^2 + p2^2)!`).",
    "Forgetting Max Gini is `0.667` for 3 classes (`0.75` for 4) rather than hardcoded `0.50`.",
    "Using `DecisionTreeRegressor` on `{0: Budget, 1: Mid, 2: Flagship}` (`predicts fake average 1.0 Mid even when mixing 50% Budget 0 + 50% Flagship 2!!`).",
    "Assuming `One-vs-Rest` wrapping is required for multi-class sklearn Decision Trees (`not needed—native support built right in!`)."
  ],
  "bestPractices": [
    "Always compute full `1.0 - np.sum((counts / len(y)) ** 2)` cleanly for arbitrary `C >= 2` classes.",
    "Double-check `3x3` Confusion Matrix rather than raw accuracy alone so adjacent tier swaps (`Budget<->Mid` vs catastrophic `Budget<->Flagship`) stand out!",
    "Combine earlier K-Means cluster labels nicely as target `y` to turn cluster partitions into explicit automated business Decision Rules!",
    "Watch small borderline subgroups (`n < 3`) before tuning depth deeper."
  ],
  "hintPrompt": "Remember the huge exam formula trap: shortcut `2*p*(1-p)` ONLY holds for `C = 2` classes! In Topic 15 (`C = 3` classes `[4, 4, 4]`), full `1 - (p0² + p1² + p2²)` yields `0.6667`, NOT `0.50`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A multi-class catalog node holds `[4 Budget, 4 Mid, 4 Flagship]` (`N = 12`). Compute its exact **3-class Gini Impurity** and **Entropy**:",
      "options": [
        {
          "label": "A",
          "text": "`Gini = 0.6667` (`1 - 3*(1/9) = 2/3`) and `Entropy = 1.585 bits` (`log₂(3)`)!"
        },
        {
          "label": "B",
          "text": "`Gini = 0.500` and `Entropy = 1.000 bit`"
        },
        {
          "label": "C",
          "text": "`Gini = 0.333` and `Entropy = 0.667 bits`"
        },
        {
          "label": "D",
          "text": "`Gini = 0.000` (pure balanced)"
        }
      ],
      "correct": "A",
      "explanation": "3-class max Gini is `1 - 1/3 = 0.667` and max Entropy is `log₂(3) ≈ 1.585 bits`."
    },
    {
      "id": 2,
      "scenario": "What happens if someone accidentally uses `DecisionTreeRegressor` on classes `{0: Budget, 1: Mid, 2: Flagship}`?",
      "options": [
        {
          "label": "A",
          "text": "A mixed leaf holding 5 Budget (`0`) + 5 Flagship (`2`) predicts **`1.0` (`Mid`)**—a category NOT EVEN PRESENT in that leaf!!"
        },
        {
          "label": "B",
          "text": "Scikit-learn auto-converts Regressor to Classifier"
        },
        {
          "label": "C",
          "text": "Both produce identical probabilities"
        },
        {
          "label": "D",
          "text": "Regressor predicts `3.0`"
        }
      ],
      "correct": "A",
      "explanation": "Nominal class IDs must never be averaged numerically via MSE Regression!"
    }
  ],
  "labFileName": "worked_example_3_simple_product_classification_tree_lab.py",
  "teacherNote": "Focus carefully on Worked Example 3: Simple product classification tree (Worked Case Study 3 • Multi-Class (3-Tier) E-Commerce Catalog Tree). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic15 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic15;
