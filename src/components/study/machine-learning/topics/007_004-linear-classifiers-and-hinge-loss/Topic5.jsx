import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic5_files/hinge_intuition_sparsity_and_outliers_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Hinge loss intuition",
  "badgeCategory": "Why Hinge Bends • Leave-Winners-Alone Principle, Zero Tension & Robust Slope",
  "heroSummary": "**Hinge Loss Intuition** reduces cleanly to one human rule: ***'Don't waste effort fixing students who already pass comfortably (`m >= 1.0`), concentrate strictly on borderline struggling cases (`m < 1.0`), and never over-react quadratically to freak impossible outliers!'***—yielding **sparse boundary anchors (`Support Vectors`)** + **outlier resilience**!",
  "kpis": [
    {
      "label": "Core Maxim",
      "value": "Leave Safe Points Alone",
      "sub": "m >= +1.0 contributes 0 tension"
    },
    {
      "label": "Active Zone",
      "value": "m < +1.0 Borderline",
      "sub": "Pulls ONLY gutter/wrong samples"
    },
    {
      "label": "Why +1 Target?",
      "value": "Breaks w=0 Trivial Lock",
      "sub": "Perceptron's m=0 lacks street gap!"
    },
    {
      "label": "Sparsity Secret",
      "value": "Zero Force Past Gutter",
      "sub": "90% of safe core samples drop out"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three-Sentence Human Intuition Behind `max(0, 1 - y * f(x))`",
      "body": "Read Hinge Loss geometrically like tension springs attached between training dots and the separating fence: **(1) Outside Safe Fence (`y*f >= +1.0`)**: springs stay **completely slack (`Loss = 0, Force = 0`)**—you could move deep safe points `100` miles farther away OR even delete them without moving the fence `1` millimeter! **(2) Inside Corridor (`0 <= y*f < 1`)**: right prediction sign, yet standing **uncomfortably close to danger (`Force = -1` pushes fence outward!)**. **(3) Wrong Side (`y*f < 0`)**: **steady linear pull (`Force = -1`)** pulling the fence back across!",
      "bulletPoints": [
        "Unlike **Logistic Log-Loss** (`where every distant point still emits tiny positive e^-m gravity`!), Hinge cuts off completely at `m = 1`.",
        "Explains cleanly why **deleting `80%` of far-away safe points leaves an SVM hyperplane 100.0% frozen!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why `+1` Beats `0` (`Perceptron`) & Why Constant Slope `-1` Beats Quadratic `^2`",
      "body": "Compare three subtle intuition tests: **(Test A: Why `1 - m` instead of `0 - m`?)** Replacing `1` with `0` (`Perceptron Loss max(0, -y*f)`) satisfies `w = 0, b = 0 -> Loss = 0.0` trivially (`zero separation!` ), or stops at razor-thin zero-buffer splits! Demanding **`+1` buffer** forces real non-zero separation width! **(Test B: Why constant slope `1` vs `^2`?)** One mislabeled extreme typo at `m = -20` pushes **MSE/Squared-Hinge `40x` harder**, tilting the wall drastically, whereas linear Hinge keeps outlier force capped at **`1.0` (`median-like robustness`!)**!",
      "bulletPoints": [
        "**`+1` Margin Barrier**: prevents trivial `w = 0` collapse and enforces genuine physical corridor.",
        "**Constant `-1` Tail Gradient**: prevents 1 wild label typo from hijacking global orientation `w`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Dynamic Spring Equilibrium: How L2 Shrinkage & Hinge Springs Balance Together",
      "body": "Think of **Hinge Loss WITHOUT L2 regularization** vs **WITH L2 regularization**: without `||w||^2`, Hinge springs push `w` slightly larger (`until safe points cross m=1 and turn silent`), stopping unpredictably (`still infinite valid scales`). Turning on **`(lambda / 2) ||w||^2` rubber-band (`pulling w toward 0`)** makes `w` shrink UNTIL borderline Support Vectors push back cleanly along `m <= 1`—locking **exact widest equilibrium street `2 / ||w||`**!",
      "bulletPoints": [
        "**Rubber Band (`L2`)**: tries continually to shrink `||w|| -> 0` (**widens `2 / ||w||` street!**).",
        "**Hinge Springs (`max(0, 1 - m)`)**: fire back ONLY when points encroach closer than `+1`!",
        "Equilibrium rests ONLY when exact opposing forces cancel cleanly (`KKT Balance`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Recognizing When Hinge Intuition Helps vs. Hurts Domain Goals",
      "body": "Hinge's *'ignore safe points past `+1`'* superpower makes it extraordinary for **compact edge deployment (`few SVs`)** and **clean geometric boundaries under sparse noise**. Yet precisely BECAUSE it ignores safe interior densities (`unlike Logistic Regression or Gaussian Naive Bayes!`), raw Hinge cannot estimate subtle density shapes inside `m > 1` (`requiring Platt Sigmoid calibration for risk probabilities`).",
      "bulletPoints": [
        "Want **calibrated probability precision everywhere (`0.91 vs 0.99`)**? Pick **Logistic Regression / RVM** over raw Hinge!",
        "Want **noise-resistant boundary anchors & sparse fast margin**? Pick **Hinge / Soft-Margin SVM**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Gym Coach Only Coaching Athletes Beneath Passing Mark (`y*f < 1.0`)",
      "text": "A **Logistic Coach** spends tiny bits of time emailing Olympic gold medalists (`m = +5.0`, `e^-5` gradient) endlessly. A **Hinge Coach** hands Olympic qualifiers a **`0.0` checkmark (`leave-winners-alone!`)** and dedicates `100%` of practice hours strictly onto athletes inside the **`m < 1.0` danger zone (`Support Vectors`!)**!"
    },
    {
      "title": "Opposing Tug-of-War Between `||w||^2` Street-Widener and `Hinge` Boundary Guards",
      "text": "**L2 Regularization (`0.5 ||w||^2`)** inflates the highway width outward like an expanding balloon; **Hinge Loss** pushes inward solely from borderline houses touching the curb (`m <= 1`). Where balloon expansion balances curb pressure sits the **Optimal Max-Margin Street**!"
    }
  ],
  "comparisonTable": {
    "title": "Intuitive Spring Force Comparison Across Surrogate Losses",
    "headers": [
      "Loss Function",
      "Tension on Far Safe `m = +5`",
      "Tension on Gutter `m = +0.5`",
      "Tension on Outlier `m = -10`"
    ],
    "rows": [
      [
        "**Hinge (`max(0, 1 - m)`)**",
        "**`0.000` (Zero Slack! Ignored!)**",
        "`-1.0` (`nudges outward`)",
        "`-1.0` (**Capped linear!**)"
      ],
      [
        "**Logistic (`ln(1 + e^-m)`)**",
        "`-0.0067` (tiny residual pull)",
        "`-0.377`",
        "`-0.999` (`bounded smooth`)"
      ],
      [
        "**Squared Hinge (`^2`)**",
        "**`0.000`** (`ignored!`)",
        "`-1.0`",
        "**`-22.0` (Huge outlier pull!)**"
      ],
      [
        "**OLS / MSE (`(1 - m)^2`)**",
        "**`+8.0` (PULLS SAFE BACKWARD!)**",
        "`-1.0`",
        "`-22.0` (`wrecked!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Leave-Winners-Alone Property",
      "definition": "Zero loss & zero gradient assigned automatically to all confident samples past y*f(x) >= 1.0.",
      "relevance": "Generates sparse Support Vectors directly."
    },
    {
      "term": "Support Vector Tension",
      "definition": "Net balancing force exerted exclusively by subset samples sitting inside or on margin y*f <= 1.0 against L2 ||w||^2.",
      "relevance": "Geometric soul of Hinge + L2 KKT equilibrium."
    },
    {
      "term": "Linear Outlier Robustness",
      "definition": "Constant unit gradient (-1) even on severe m = -50 mislabeled anomalies instead of escalating quadratically.",
      "relevance": "Prevents wild typos from destroying linear boundaries."
    },
    {
      "term": "Margin Threshold (+1.0)",
      "definition": "Non-zero hurdle replacing Perceptron's 0.0 so trivial w = 0 cannot achieve zero loss.",
      "relevance": "Forces positive safety corridor width."
    }
  ],
  "studioMode": "hinge_curve",
  "formulas": [
    {
      "name": "Spring Equilibrium Intuition (`L2 Widens Street vs Hinge Guards Curb`)",
      "equation": "grad_w [ 0.5*||w||^2 + C * sum_{m_i < 1} (1 - y_i(w^T x_i + b)) ] = 0   ==>   w = C * sum_{i in SVs} y_i x_i",
      "note": "Notice **`w` equals purely a weighted sum of BORDERLINE Support Vectors (`y_i f_i <= 1`)**—safe points disappear identically (`alpha_i = 0`!)!"
    },
    {
      "name": "Subgradient Magnitude Check (`Why Outliers Don't Explode Hinge`)",
      "equation": "Hinge Slope:  |dL/df| <= 1.0  everywhere!     vs     Squared Hinge:  |dL/df| = 2*(1 - m) -> unbounded!",
      "note": "On one bad label at `m = -15`, Squared Hinge strikes **`32x` harder** than Linear Hinge!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Invariance Audit (`Deleting 75% of Far Training Data Leaves Hinge SVM Unmoved!`)",
      "title": "Verifying Zero Tension of Confident Core Samples Numerically",
      "detail": "Train a balanced Linear Hinge SVM (`C = 1.0`) on `100` samples; identify the ~`12` active Support Vectors (`y*f <= 1.0`) and `88` clear core samples (`y*f > 1.0`). Delete ALL `88` clear core samples cleanly and retrain from scratch on just those `12` borderline SVs: **weights `w` and boundary `w^T x + b = 0` remain 100.0% IDENTICAL!** (`Contrast Logistic Regression whose dense solution shifts noticeably if 88 core dots are deleted!` )",
      "outcome": "Visually decisive demonstration of Hinge Loss's sparse leave-winners-alone property!"
    }
  ],
  "pitfalls": [
    "Thinking **removing `80%` of safe training dots leaves Logistic Regression equally unchanged** (`false! Logistic outputs nonzero gradient e^-m everywhere, so dropping core clouds shifts Logistic boundaries slightly while leaving Hinge SVMs frozen!` ).",
    "Assuming **Perceptron `max(0, -y*f)` behaves identically to Hinge `max(0, 1 - y*f)`** (`0` permits collapsed `w=0` / razor-thin borders!).",
    "Running **Hinge Loss WITHOUT L2 (`C = infinity` / `lambda = 0`)** (`loses street-widening pull cleanly once data is separable!`)."
  ],
  "bestPractices": [
    "Appreciate why **Hinge + L2** acts as balanced tug-of-war between **street width (`0.5||w||^2`)** and **border violations (`sum max(0, 1-m)`)**.",
    "Inspect exact count of active hinge samples **`sum(y*f < 1.0)`**—healthy soft models usually activate `5–35%` of training samples cleanly.",
    "When noisy label typos plague training labels, prefer **Linear Hinge (`slope capped at 1`)** over **Squared Hinge (`slope unbounded`)**."
  ],
  "hintPrompt": "Suppose an `800`-sample Hinge SVM converges cleanly with **`18` active points (`y*f <= 1.0`)** and **`782` silent clear points (`y*f > 1.0`)**. What happens to the exact optimal boundary **`w*`** if you erase all `782` clear points and re-run optimization on just the `18` active points?",
  "diagnosticQuestions": [
    {
      "id": "hl5_q1",
      "scenario": "Why does deleting safe training samples satisfying y_i (w^T x_i + b) > +1.5 leave a converged Hinge + L2 SVM hyperplane unchanged?",
      "options": [
        {
          "label": "A",
          "text": "Because Hinge Loss and its gradient equal exact 0.0 for all m > 1.0, so those safe points exert zero optimization force on w!"
        },
        {
          "label": "B",
          "text": "Because SVM stores training means only"
        },
        {
          "label": "C",
          "text": "Because L2 sets weights zero"
        },
        {
          "label": "D",
          "text": "Because bias b absorbs them"
        }
      ],
      "correct": "A",
      "explanation": "Samples comfortably outside the margin street carry zero dual weight alpha_i = 0 and contribute nothing to the final KKT balance."
    },
    {
      "id": "hl5_q2",
      "scenario": "Why is Hinge Loss max(0, 1 - m) far more resistant to a mislabeled extreme outlier (m = -20) than MSE or Squared Hinge?",
      "options": [
        {
          "label": "A",
          "text": "Hinge slope magnitude caps cleanly at constant 1.0 for all wrong m < 0, whereas Squared Hinge grows linearly 2*(1 - m) -> 42x stronger!"
        },
        {
          "label": "B",
          "text": "Hinge ignores all negative m < 0 outliers completely (loss = 0)"
        },
        {
          "label": "C",
          "text": "MSE evaluates max(0, m)"
        },
        {
          "label": "D",
          "text": "Outliers turn weight vectors orthogonal automatically"
        }
      ],
      "correct": "A",
      "explanation": "Bounded constant slope -1 limits any single extreme corrupted sample's distortion on w."
    }
  ],
  "teacherNote": "Run `Topic 5 Lab` proving BOTH classic Hinge intuitions numerically: **(1) Deleting all `>75%` clear core samples (`m > 1.05`) reproduces the EXACT same SVM hyperplane (`weight cosine > 0.9999`)**, AND **(2) Injecting 1 severe `m = -15` outlier wrecks Squared Hinge `>3x` more than bounded Linear Hinge**!"
};

export default function Topic5() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="hinge_intuition_sparsity_and_outliers_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
