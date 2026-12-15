import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic8_files/worked_example2_margin_audit_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Worked Example 2: Margin interpretation",
  "badgeCategory": "Geometric Audit • Decoding Two Competing Hyperplanes, Street Width & Support Vectors",
  "heroSummary": "Perform a complete **Margin Interpretation Audit** comparing **Two Competing Zero-Error Linear Models** on the exact same dataset—extracting **Half-Margin, Total Street Width `2 / ||w||_2`, Support Vector `m = 1` anchors, Slack `xi_i` violations, and Minimum Safe L2 Noise Radius** to decide objectively WHICH classifier generalizes better!",
  "kpis": [
    {
      "label": "Model A Street",
      "value": "2/||wA|| = 2.00 units",
      "sub": "wA=[0.6, 0.8], ||wA||=1.0 -> Wide!"
    },
    {
      "label": "Model B Street",
      "value": "2/||wB|| = 0.50 units",
      "sub": "wB=[2.4, 3.2], ||wB||=4.0 -> 4x Narrow!"
    },
    {
      "label": "Noise Radius Gap",
      "value": "Model A = 1.00 vs 0.25",
      "sub": "Wait—check true sample clearance too!"
    },
    {
      "label": "SV Identifier",
      "value": "m = +1.0 Exact Gutter",
      "sub": "Any sample with y*f <= 1.0 anchors wall"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "SCENARIO",
      "heading": "Comparing Candidate Hyperplanes `Model A` vs. `Model B` on 4 Audit Samples",
      "body": "Suppose TWO candidate linear models BOTH score **`100%` training accuracy** on `4` labeled diagnostic points (`S1 = ([3, 1], +1)`, `S2 = ([2, 3], +1)`, `S3 = ([0, 0], -1)`, `S4 = ([-1, 2], -1)`). **`Model A`**: `f_A(x) = 0.6 x_1 + 0.8 x_2 - 1.6` (`||w_A|| = sqrt(0.36 + 0.64) = 1.0`). **`Model B`**: `f_B(x) = 2.4 x_1 + 3.2 x_2 - 6.4` (`4x` scaled up, `||w_B|| = 4.0`!)—PLUS compare **`Model C`** (`different orientation`: `f_C(x) = 1.0 x_1 + 0.0 x_2 - 0.5`, `||w_C|| = 1.0`)!",
      "bulletPoints": [
        "Notice **`Model B == 4 * Model A`**: let's see which numbers change (`Functional Margin`, `Hinge`) vs stay invariant (`Geometric Clearance`)!",
        "Notice **`Model C`** has unit `||w_C|| = 1.0` (`vertical boundary x_1 = 0.5`), tilting away from centered balance!"
      ]
    },
    {
      "tag": "STEP 1-2",
      "heading": "Evaluating Canonical Street Width vs. True Physical Data Clearance",
      "body": "Compute **`Model A`** scores: `S1: 1.8 + 0.8 - 1.6 = +1.0` (**Exact `+1` Gutter Support Vector!**), `S2: 1.2 + 2.4 - 1.6 = +2.0` (`safe`), `S3: 0 + 0 - 1.6 = -1.6` -> `m_3 = +1.6`, `S4: -0.6 + 1.6 - 1.6 = -0.6` -> **`m_4 = +0.6` (`Inside Corridor Slack = 0.40!` )**. Now check Euclidean clearances (`m / ||w||`): `Model A` minimum true clearance sits at `S4`: **`+0.60` meters**! Check **`Model B` (`4 * A`)**: `S4` gets functional score `+2.40` (`0` Hinge!), YET dividing by `||w_B|| = 4.0` gives **`2.40 / 4.0 = +0.60` meters IDENTICALLY**!",
      "bulletPoints": [
        "Look at **`Model C` (`x_1 - 0.5 = 0`, `||w_C|| = 1.0`)**: `S1: +2.5`, `S2: +1.5`, `S3: +0.5`, **`S4: (-1)*(-1 - 0.5) = +1.5`** -> wait **`S3 (0,0)` has minimum clearance ONLY `0.50` meters (`< 0.60`)!**",
        "**Winner**: `Model A` & `B` share wider `0.60m` clearance over `Model C`'s `0.50m` despite identical `100%` accuracy and identical `||w|| = 1.0` between `A` and `C`!"
      ]
    },
    {
      "tag": "STEP 3",
      "heading": "Identifying Support Vectors & Interpreting `Model A` vs `Model B` Street Width",
      "body": "Why does canonical street width **`2 / ||w||_A = 2.00`** differ from **`2 / ||w||_B = 0.50`** even though both trace the SAME line? Because `Model B`'s inflated weights drew its `+-1` gutter lines **`4x` tighter (`+-0.25m`)**, letting **`S4` (`0.60m`)** drop completely outside B's shrunk `0.25m` gutter (`zero hinge!`)—while `Model A` keeps `S1 (1.0m)` and `S4 (0.6m)` inside `<= 1.0m` gutter pressure!",
      "bulletPoints": [
        "Always verify whether **`min_i |f(x_i)| == 1.0`** (`Canonical SVM form`) BEFORE reading `2 / ||w||` directly as physical dataset gap!",
        "Under Canonical scaling (`divide A by 0.60` so tightest point `S4` equals exact `1.0`), true max street spans **`2 * 0.60 = 1.20` meters**!"
      ]
    },
    {
      "tag": "STEP 4",
      "heading": "Noise Perturbation Certificate (`Exact Tolerable Sensor Noise Radius`)",
      "body": "How big an L2 measurement perturbation `||delta x||_2` can hit sample **`S4`** before **`Model A` (`0.60m`) vs `Model C` (`0.50m` on `S3`)** misclassifies? Every perturbation `||delta x||_2 < 0.60` preserves `100%` accuracy on `Model A`, whereas stepping **`delta = [+0.51, 0]`** immediately flips `Model C` wrong on `S3` (`(0.51, 0) -> x_1 > 0.5 -> false +1!` )!",
      "bulletPoints": [
        "**Certified L2 Margin Radius**: equals strictly `min_i [y_i f(x_i) / ||w||_2]`—never trust raw unnormalized `y*f` (`Model B's +2.40` wasn't `2.4m`—only `0.60m`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Zooming Ruler Ticks (`Model B`) Doesn't Physically Move the Fence!",
      "text": "Painting millimeter marks (`Model B: 4*w`) instead of inch marks (`Model A: w`) makes `S4` read `2.4` ticks instead of `0.6` ticks—making `Model B` sound `4x` safer if you forget to check the ruler scale **`||w||_2 = 4.0`**! Dividing by `||w||_2` strips ruler tricks away cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Geometric Audit: Models A, B (`=4A`), and C (`Vertical`)",
    "headers": [
      "Diagnostic Metric",
      "Model A (`0.6x1+0.8x2-1.6`)",
      "Model B (`4 * Model A`)",
      "Model C (`1.0x1 - 0.5`)"
    ],
    "rows": [
      [
        "**Weight Norm `||w||_2`**",
        "`1.00` (Unit Vector!)",
        "`4.00` (Scaled 4x)",
        "`1.00` (Unit Vector!)"
      ],
      [
        "**Min Functional `y*f`**",
        "`+0.60` (`S4`)",
        "`+2.40` (`S4` — fake 4x!)",
        "`+0.50` (`S3`)"
      ],
      [
        "**True Min Geometric Gap**",
        "**`+0.60` units (`WINNER!`)**",
        "**`+0.60` units (IDENTICAL!)**",
        "`+0.50` units (`tighter!`)"
      ],
      [
        "**`+-1` Street Width `2/||w||`**",
        "`2.00` (`S1` & `S4` active)",
        "`0.50` (artificially tight)",
        "`2.00` (`S3` active)"
      ],
      [
        "**Canonical Max-Margin Gap**",
        "`1.20` (`2 * 0.60`)",
        "`1.20` (`2 * 0.60`)",
        "`1.00` (`2 * 0.50`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Canonical Margin Scaling",
      "definition": "Rescaling (w, b) by minimum training functional score so tightest points satisfy |f(x)| == 1.0.",
      "relevance": "Guarantees 1 / ||w||_2 equals exact dataset worst-case clearance."
    },
    {
      "term": "Support Anchor Set",
      "definition": "Samples with y*f <= 1.0 actively determining boundary equilibrium under a fixed ||w|| scale.",
      "relevance": "Identifies which training observations constrain wall placement."
    },
    {
      "term": "Certified L2 Radius",
      "definition": "Exact minimum geometric margin min_i gamma_geom(x_i) guaranteeing zero flips under any bounded noise < radius.",
      "relevance": "Robustness certificate audited directly on margin distributions."
    },
    {
      "term": "Ruler-Scaling Illusion",
      "definition": "Mistaking larger functional margin `2.40` (due to 4x larger ||w||) for wider true separation.",
      "relevance": "Cured automatically by dividing by ||w||_2."
    }
  ],
  "studioMode": "margin_corridor",
  "formulas": [
    {
      "name": "True Dataset Geometric Margin vs. Canonical Street Audit",
      "equation": "Dataset Margin:  gamma_data = min_i [ y_i (w^T x_i + b) / ||w||_2 ]\nModel A & B: min = 0.60 units (`2*0.60 = 1.20` true class gap!)   vs   Model C: min = 0.50 (`1.00` gap)",
      "note": "Always compute **`min_i (y_i f_i / ||w||_2)` directly** rather than comparing `2 / ||w||_2` across models without checking if `min(y*f) == 1`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing Uncalibrated Margin Widths Across Hyperparameters `C = 0.1` vs `C = 10`",
      "title": "Why Checking `||w||_2` AND `min(y*f)` Separately Prevents Misleading Margin Reports",
      "detail": "At `C = 10`, solver scales `||w||_2` huge (`say 8.0`) pushing borderline points past `y*f = 1.0`. An engineer checks `2 / ||w|| = 0.25` and mistakenly assumes separation collapsed compared to `C = 0.1`! Checking true **`gamma_data = min_i [y_i f_i / ||w||_2]`** directly isolates physical clearance regardless of `+-1` gutter scaling!",
      "outcome": "Clarifies exact diagnostic distinction between functional scale `1 / ||w||` and empirical dataset clearance."
    }
  ],
  "pitfalls": [
    "Thinking **Model B (`||w|| = 4.0`) has a worse true clearance than Model A (`||w|| = 1.0`)** (`they trace the EXACT SAME wall with exact 0.60m dataset clearance!` ).",
    "Claiming **`S4` has zero hinge loss under Model B (`0.00`), therefore `S4` sits safer than under Model A** (`fake ruler trick—physical distance stayed 0.60m!` ).",
    "Forgetting to check **BOTH positive (`S1, S2`) AND negative (`S3, S4`) signed margins** (`multiplying by y_i = -1`!) before reporting minimum dataset gap."
  ],
  "bestPractices": [
    "Always evaluate **`gamma_i = y_i (w^T x_i + b) / ||w||_2`** for fair model-to-model geometric margin comparison.",
    "Normalize canonical SVM classifiers cleanly before interpreting `2 / ||w||_2` as actual class gap.",
    "Verify certified noise immunity directly by testing worst-case perturbation vectors of magnitude `< gamma_data`."
  ],
  "hintPrompt": "Why do **`Model A` (`0.6x_1 + 0.8x_2 - 1.6 = 0`)** and **`Model B` (`2.4x_1 + 3.2x_2 - 6.4 = 0`)** hold **EXACT IDENTICAL true geometric dataset margins (`0.60` units on `S4`)** even though `Model B` gives `0.00` Hinge Loss on `S4` while `Model A` gives `0.40` Hinge Loss?",
  "diagnosticQuestions": [
    {
      "id": "hl8_q1",
      "scenario": "Between Model A (f_A = 0.6x_1 + 0.8x_2 - 1.6, ||w||=1) and Model B (f_B = 4 * f_A, ||w||=4) evaluated on S4 = ([-1, 2], y=-1), compare Functional vs Geometric margins.",
      "options": [
        {
          "label": "A",
          "text": "Model B has 4x larger Functional Margin (+2.40 vs +0.60), yet BOTH share the EXACT same Geometric Margin (+0.60 Euclidean units!)"
        },
        {
          "label": "B",
          "text": "Model B sits 4x farther physically from S4"
        },
        {
          "label": "C",
          "text": "Model A has 4x larger Geometric Margin"
        },
        {
          "label": "D",
          "text": "S4 is misclassified by Model A"
        }
      ],
      "correct": "A",
      "explanation": "Multiplying (w, b) by 4 scales functional scores 4x yet leaves Euclidean ratio f / ||w|| invariant at 0.60 units."
    },
    {
      "id": "hl8_q2",
      "scenario": "Between Model A (min geom margin 0.60 on S4) and Model C (1.0x_1 - 0.5 = 0, min geom margin 0.50 on S3), which tolerates larger L2 input sensor noise with 0% error?",
      "options": [
        {
          "label": "A",
          "text": "Model C tolerates larger noise"
        },
        {
          "label": "B",
          "text": "Model A tolerates up to 0.60 L2 units everywhere, whereas Model C flips S3 at 0.51 perturbation!"
        },
        {
          "label": "C",
          "text": "Both tie identically"
        },
        {
          "label": "D",
          "text": "Neither separates S1..S4 cleanly"
        }
      ],
      "correct": "B",
      "explanation": "Higher worst-case geometric clearance (0.60 > 0.50) strictly raises adversarial/noise safety radius."
    }
  ],
  "teacherNote": "Run `Topic 8 Lab` verifying all numbers across **Models A, B (`=4*A`), and C** (`minimum margins 0.60 vs 0.60 vs 0.50`, exact `S1/S4` SV activity, and proving **`delta = [+0.55, 0]` flips Model C wrong on S3 while leaving Model A 100% accurate!**)!"
};

export default function Topic8() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="worked_example2_margin_audit_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
