import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic8_files/splitting_data_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Splitting data",
  "badgeCategory": "Impurity Math • Gini Index, Entropy & Information Gain",
  "heroSummary": "Splitting Data evaluates mathematically WHICH `(feature, cutoff)` makes child subsets cleanest (`purest`)—measuring node mixture via **Gini Impurity** or **Shannon Entropy** and maximizing **Information / Gini Gain**.",
  "kpis": [
    {
      "label": "Pure Node Score",
      "value": "0.000 (Zero Mix)",
      "sub": "Both Gini & Entropy = 0"
    },
    {
      "label": "50-50 Binary Max",
      "value": "Gini=0.5 | Ent=1.0",
      "sub": "Worst chaotic blend"
    },
    {
      "label": "Split Winner",
      "value": "Max Purity Gain",
      "sub": "Parent - Weighted Children"
    },
    {
      "label": "Regression Metric",
      "value": "MSE Variance Drop",
      "sub": "1/n Σ(y - mean)^2"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does 'Splitting Data Well' Mean Mathematically?",
      "body": "Suppose Root holds `[5 PASS, 5 FAIL]` (`maximum 50/50 chaos!`). A great split separates records into `Left=[0 PASS, 5 FAIL]` (`pure!`) and `Right=[5 PASS, 0 FAIL]` (`pure!`)—collapsing weighted child impurity straight to `0.000`!"
    },
    {
      "heading": "Why Choose Gini Impurity vs Shannon Entropy?",
      "body": "Both agree on `98%+` of real splits! **Gini (`sklearn` default)** avoids expensive `log₂()` logarithms (`faster!`), whereas **Entropy** slightly favors balanced class splits cleanly using exact information-theory bits."
    },
    {
      "heading": "How Do We Evaluate a Candidate Continuous Threshold `t`?",
      "body": "Sort unique feature values (`52, 60, 68, 74...`), test midpoints `t`, compute `I(Left)` & `I(Right)`, weight by branch population fractions `(N_L/N)` & `(N_R/N)`, and pick the largest `I(Parent) - Weighted_Child`!"
    },
    {
      "heading": "When Must Split Evaluation Weight Child Populations?",
      "body": "ALWAYS! Without `(N_L/N)` weighting, splitting 1 solitary pure point `[1, 0]` off 99 mixed points `[49, 50]` would cheat unweighted averages (`0.0 + 0.50` / 2 = `0.25` fake gain!!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🧦",
      "title": "Sorting Mixed Socks Drawer",
      "text": "Dumping 10 black & 10 white socks on a bed = high Entropy (`1.0`). Sorting into Left Drawer (10 black) & Right Drawer (10 white) drops impurity straight down to `0.0`!"
    },
    {
      "icon": "⚖️",
      "title": "Population-Weighted Grades",
      "text": "A 1-student pure class scoring `100%` shouldn't count equally alongside a 99-student mixed hall! Weighting by `(N_L / N)` keeps splits honest."
    },
    {
      "icon": "📊",
      "title": "Gini = Misclassification Chance",
      "text": "Think of Gini Impurity literally as: 'Pick a random item in this box AND re-guess its label randomly according to box class odds—what's your probability of guessing WRONG?'"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Split Criterion",
      "Formula",
      "Range (2 Classes)",
      "Speed & Practical Behavior"
    ],
    "rows": [
      [
        "**Gini Impurity (`gini`)**",
        "`1 - Σ p_c²`",
        "`[0.0, 0.50]`",
        "Default in `sklearn`; zero logarithms (`super fast!`)"
      ],
      [
        "**Entropy (`entropy` / `log_loss`)**",
        "`-Σ p_c log₂(p_c)`",
        "`[0.0, 1.00 bit]`",
        "Information-theoretic bits; marginally more balanced trees occasionally"
      ],
      [
        "**MSE (`squared_error`)**",
        "`(1/n) Σ (y_i - ȳ)²`",
        "`[0.0, ∞)`",
        "Standard Regression split minimizing continuous variance"
      ],
      [
        "Classification Error (`1 - max p`)",
        "`1 - max(p_c)`",
        "`[0.0, 0.50]`",
        "WARNING: Poor split criterion! Zero gain on `[6,4]->[4,0]&[2,4]` (`strict concavity needed!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Gini Impurity (`G`)",
      "definition": "`1 - Σ (p_c)^2` — probability of random mislabeling inside the bucket (`0` when pure, `0.5` when binary 50-50).",
      "relevance": "Primary `DecisionTreeClassifier` engine."
    },
    {
      "term": "Shannon Entropy (`H`)",
      "definition": "`-Σ p_c log₂(p_c)` — average binary Yes/No bits required to identify a random sample inside that node.",
      "relevance": "Powers Information Gain (`ID3`/`C4.5` & sklearn `'entropy'`)."
    },
    {
      "term": "Information / Gini Gain (`ΔI`)",
      "definition": "`I(Parent) - [ (N_L/N)·I(Left) + (N_R/N)·I(Right) ]` — strictly `>= 0` purity improvement.",
      "relevance": "Objective maximized at every internal node!"
    },
    {
      "term": "Strict Concavity Requirement",
      "definition": "Curved bowl shape of Gini/Entropy ensures almost every informative refinement yields strictly positive Gain `> 0` (unlike flat V-shaped Misclassification Error!).",
      "relevance": "Classic interview favorite!"
    }
  ],
  "studioMode": "impurity",
  "formulas": [
    {
      "name": "Gini Impurity (General C Classes)",
      "equation": "Gini(D) = 1 − Σ_{c=1..C} ( p_c )²   =   Σ_{c≠k} p_c p_k",
      "notes": "Binary `[p, 1-p]` simplifies nicely to `2·p·(1 − p)`!"
    },
    {
      "name": "Shannon Entropy",
      "equation": "H(D) = − Σ_{c=1..C} p_c · log₂( p_c )   [with 0·log₂(0) = 0]",
      "notes": "Peaks at `log₂(C)` (`1.0` bit for 2 classes, `1.585` bits for 3 classes)."
    },
    {
      "name": "Population-Weighted Child Gain",
      "equation": "Gain(A, t) = I(Parent) − [ (N_L / N)·I(Left) + (N_R / N)·I(Right) ]",
      "notes": "Population weights prevent 1-point singleton cheating!"
    },
    {
      "name": "Binary Gini Example (`[7 PASS, 3 FAIL]`)",
      "equation": "Gini = 1 − (0.7² + 0.3²) = 1 − (0.49 + 0.09) = 0.420   [= 2·(0.7)·(0.3)]",
      "notes": "Quick mental formula: `2 × p × (1 - p)`!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Demo",
      "title": "Why `Misclassification Error (1 - max p)` Failed Split #1!",
      "detail": "Parent `[6 PASS, 4 FAIL]` had `Error = 0.40`. Splitting into `[4, 0]` and `[2, 4]` gave weighted error `(0.4*0 + 0.6*0.333) = 0.20`... wait: `[8+, 2-]` into `[6+, 0-]` and `[2+, 2-]` has Error `0.20` BEFORE AND `(0.6*0 + 0.4*0.5) = 0.20` AFTER (`ZERO Gain!`) while Gini jumped cleanly (`0.32 -> 0.20`)!"
    },
    {
      "location": "Kolkata FinTech Benchmarking",
      "title": "Switching `entropy` vs `gini` Across 50,000 Loans",
      "detail": "Changed validation AUC by `< 0.002` while `gini` trained 19% faster cleanly without `log2` overhead."
    },
    {
      "location": "Shyamnagar Retail Inventory",
      "title": "Preventing Unweighted Child Averaging Bug",
      "detail": "Student forgot `(N_L/N)` weights in scratch code; tree constantly chipped 1 pure point off 99 mixed points—adding sample weights cured it instantly!"
    },
    {
      "location": "Salt Lake Multi-Class (`3+` Products)",
      "title": "Scaling Gini Beyond Binary Labels",
      "detail": "Equally balanced 3-class node `[1/3, 1/3, 1/3]` gives `Gini = 1 - 3*(1/9) = 0.667` (`note binary max is 0.50, 3-class max is 0.667!`)."
    }
  ],
  "pitfalls": [
    "Using unweighted `(I_L + I_R) / 2` instead of sample-weighted `(N_L/N)*I_L + (N_R/N)*I_R`!",
    "Thinking maximum Gini Impurity is ALWAYS `0.50` (`false! Binary max is 0.50; C-class max is 1 - 1/C -> e.g. 0.667 for 3 classes, 0.75 for 4 classes!`).",
    "Forgetting `0 * log2(0) = 0` inside custom Python Entropy code (`triggers NaN/math domain error!`).",
    "Trying to split nodes using plain Accuracy (`1 - max p`)—concave Gini/Entropy detect class-distribution tightening even when majority label stays identical!"
  ],
  "bestPractices": [
    "Use **Gini Impurity** as fast clean default; verify **Entropy** if experimenting deeply.",
    "Always guard `p > 0` before calling `np.log2(p)` inside custom Entropy evaluators.",
    "Use shortcut `2 * p * (1 - p)` when mentally computing binary Gini on exams!",
    "Verify `0 <= Gain <= I(Parent)` at every node—negative Gain indicates a coding bug in sample weights!"
  ],
  "hintPrompt": "Drag the threshold slider in `Live Decision Tree & Rule Simulator` (`SplitPurityLab`)—watch what happens to Child Gini & Purity Gain RIGHT as threshold crosses `Attendance = 73%`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A node contains `6` PASS and `4` FAIL (`N = 10`). Compute its exact **Gini Impurity**.",
      "options": [
        {
          "label": "A",
          "text": "`0.480` (`1 - (0.6² + 0.4²) = 1 - 0.52 = 0.48`, or shortcut `2 * 0.6 * 0.4`!)"
        },
        {
          "label": "B",
          "text": "`0.500`"
        },
        {
          "label": "C",
          "text": "`0.240`"
        },
        {
          "label": "D",
          "text": "`0.971`"
        }
      ],
      "correct": "A",
      "explanation": "`0.971` is Entropy in bits; Gini is `1 - 0.36 - 0.16 = 0.480`!"
    },
    {
      "id": 2,
      "scenario": "Why does `scikit-learn` refuse to use simple `1 - max(p_c)` (`Classification Error Rate`) to split Decision Trees (`using Gini/Entropy instead`)?",
      "options": [
        {
          "label": "A",
          "text": "Linear `1 - max(p)` can register **0.000 Gain** on useful splits like `[8+, 2-] -> [6+, 0-] & [2+, 2-]`, whereas strictly concave Gini & Entropy reward the pure child cleanly!"
        },
        {
          "label": "B",
          "text": "Error rate outputs negative numbers"
        },
        {
          "label": "C",
          "text": "Gini is invented in 2024 only"
        },
        {
          "label": "D",
          "text": "Error rate breaks continuous features"
        }
      ],
      "correct": "A",
      "explanation": "Strict concavity guarantees strictly positive Gain whenever child class odds diverge!"
    }
  ],
  "labFileName": "splitting_data_lab.py",
  "teacherNote": "Focus carefully on Splitting data (Impurity Math • Gini Index, Entropy & Information Gain). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic8 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic8;
