import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic10_files/worked_example2_interpreting_surface_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Worked Example 2: Interpreting a decision surface",
  "badgeCategory": "Geometric Audit • Intercepts, Normal Gradient, Signed Clearance & Quadratic Ellipse",
  "heroSummary": "Master exact **Decision Surface Interpretation** through **two complete worked geometric equations**: **(Part A)** decode linear hyperplane **`2x_1 - 3x_2 + 6 = 0`** (`normal, intercepts, side, Euclidean margin`) AND **(Part B)** interpret quadratic Bayes boundary **`x_1^2 + 4x_2^2 - 16 = 0`** (`closed ellipse semi-axes, inside vs outside, local orthogonal gradient`)!",
  "kpis": [
    {
      "label": "Linear Line A",
      "value": "2x_1 - 3x_2 + 6 = 0",
      "sub": "Normal w=[2,-3], ||w||=sqrt(13)"
    },
    {
      "label": "Query x=(4, 1)",
      "value": "g=+11 -> Dist=+3.05",
      "sub": "Inside C1 by 3.05 Euclidean units"
    },
    {
      "label": "Quad Curve B",
      "value": "x_1^2/16 + x_2^2/4 = 1",
      "sub": "Closed ellipse semi-axes (4, 2)"
    },
    {
      "label": "Interior Rule",
      "value": "g(x) < 0 Inside Core",
      "sub": "(2, 1) -> 8-16=-8 (Inside!); (4, 1)->+4 (Out)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PART A1",
      "heading": "Decoding Linear Boundary `g_L(x_1, x_2) = 2x_1 - 3x_2 + 6 = 0` (`Predict C_1 if g_L > 0`)",
      "body": "Given an explicit linear classifier **`g_L(x) = 2x_1 - 3x_2 + 6 = 0`**, extract geometry in `3` fast moves: **(1) Read Normal Vector `w = [2, -3]^T`** (`increasing x_1 pushes toward C_1; increasing x_2 pushes toward C_0`!), **(2) Find Axis Intercepts**: set `x_2 = 0 -> x_1 = -3` (`point (-3, 0)`) and set `x_1 = 0 -> x_2 = +2` (`point (0, 2)`), **(3) Norm & Origin Test**: `||w||_2 = sqrt(2^2 + (-3)^2) = sqrt(13) ≈ 3.6056` and `g_L(0, 0) = +6 > 0` (`so Origin sits inside Class C_1 at clearance 6 / sqrt(13) = 1.664 units!`).",
      "bulletPoints": [
        "Slope in `(x_1, x_2)` plot: rearrange `3x_2 = 2x_1 + 6 => x_2 = (2/3)x_1 + 2` (`up-right slope +2/3`).",
        "Notice **`w = [2, -3]`** dot slope vector `[3, 2]` equals `2(3) + (-3)(2) = 0` (**guaranteed perpendicular!**).",
        "Which feature has stronger Euclidean pull per unit shift? **`x_2` (`| -3 | = 3 > 2`)**!"
      ]
    },
    {
      "tag": "PART A2",
      "heading": "Classifying New Queries & Measuring Signed Perpendicular Margin",
      "body": "Evaluate two test samples against **`g_L(x) = 2x_1 - 3x_2 + 6`**: **(Query P = `(4, 1)`)**: `g_L(4, 1) = 2(4) - 3(1) + 6 = +11 > 0` -> predicts **`Class C_1`** with exact perpendicular Euclidean clearance **`+11 / sqrt(13) = +3.051` units**! **(Query Q = `(-5, 2)`)**: `g_L(-5, 2) = 2(-5) - 3(2) + 6 = -10 < 0` -> predicts **`Class C_0`** at clearance **`10 / sqrt(13) = 2.774` units** on the opposite side!",
      "bulletPoints": [
        "Raw **`g_L(4, 1) = +11` is NOT Euclidean distance** (`must divide by sqrt(13) = 3.6056!`).",
        "Nearest boundary point directly below `P = (4, 1)` along `-w`: **`x_proj = P - (11/13) * [2, -3] = (2.308, 3.538)`** (`check: 2(2.308)-3(3.538)+6 = 0`!).",
        "If bias increases from `+6` to `+12`, the entire line slides perpendicular by `6/sqrt(13) = 1.664` units toward `(-5, 2)`."
      ]
    },
    {
      "tag": "PART B1",
      "heading": "Decoding Nonlinear Surface `g_Q(x_1, x_2) = x_1^2 + 4x_2^2 - 16 = 0` (`Predict Safe if g_Q < 0`)",
      "body": "Now inspect a curved quadratic QDA surface **`x_1^2 + 4x_2^2 - 16 = 0`** separating safe inner operating states (`g_Q < 0`) from outer fault states (`g_Q > 0`). Divide cleanly by `16`: **`(x_1 / 4)^2 + (x_2 / 2)^2 = 1`**! This reveals an **axis-aligned closed Ellipse centered at `(0, 0)`** with horizontal semi-axis **`a = 4`** (`intercepts (+-4, 0)`) and vertical semi-axis **`b = 2`** (`intercepts (0, +-2)`)!",
      "bulletPoints": [
        "Coefficient matrix `A = diag(1, 4)` has **strictly positive eigenvalues (`+1, +4`)** -> guarantees a **closed bounded Ellipse**!",
        "Because `4 > 1`, `x_2` deviations violate safety boundaries **twice as fast horizontally (`b = 2` vs `a = 4`)**!",
        "**Origin `(0, 0)`**: `g_Q(0, 0) = -16 < 0` -> right at the deep Safe Core center!"
      ]
    },
    {
      "tag": "PART B2",
      "heading": "Testing Points & Finding Local Gradient Direction on Curved Ellipse Boundary",
      "body": "Classify two sensor points cleanly: **(Sensor A = `(2, 1)`)**: `g_Q(2, 1) = 4 + 4(1) - 16 = -8 < 0` -> strictly **INSIDE Safe Ellipse**! **(Sensor B = `(3, 1.5)`)**: `g_Q(3, 1.5) = 9 + 4(2.25) - 16 = 9 + 9 - 16 = +2 > 0` -> breached **OUTSIDE into Fault Region**! And right on boundary point **`B_0 = (2*sqrt(2), sqrt(2)) ≈ (2.828, 1.414)`**, compute gradient **`grad g_Q(x) = [2x_1, 8x_2] = [5.657, 11.314]`**—showing local outward normal direction tilts strongly vertically!",
      "bulletPoints": [
        "Notice **`grad g_Q`** changes direction around the ellipse (`[8, 0]` at right tip `(4, 0)` vs `[0, 16]` at top tip `(0, 2)`!).",
        "Where on `g_Q = 0` is crossing sensitivity highest? At **`(0, +-2)` (`||grad|| = 16`)**, twice steeper than **`(+-4, 0)` (`||grad|| = 8`)**!",
        "Every conic step cleanly pairs algebraic substitution with physical sensitivity interpretation!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Compass Arrow (`w`) vs Racetrack Wall (`Ellipse Semi-Axes`)",
      "text": "On a linear boundary (`Part A`), your compass needle `w = (2, -3)` points the **exact same direction no matter where you stand**. Inside an elliptical safety enclosure (`Part B`), the outward fault-wall normal spins radially around you (`shortest sprint to danger runs vertically via semi-axis b = 2`)!"
    }
  ],
  "comparisonTable": {
    "title": "Side-by-Side Geometric Cheat Sheet: Worked Linear Line vs. Worked QDA Ellipse",
    "headers": [
      "Geometric Property",
      "Linear Surface `2x_1 - 3x_2 + 6 = 0`",
      "Nonlinear Surface `x_1^2 + 4x_2^2 - 16 = 0`"
    ],
    "rows": [
      [
        "**Topology / Region Shape**",
        "Two unbounded open half-spaces",
        "**One closed bounded ellipse (`g < 0`) + open outside (`g > 0`)**"
      ],
      [
        "**Origin `(0, 0)` Assignment**",
        "`g_L(0, 0) = +6 > 0` -> **Class `C_1`**",
        "`g_Q(0, 0) = -16 < 0` -> **Inside Safe Core**"
      ],
      [
        "**Intercepts on Axes**",
        "`x_1 = -3` and `x_2 = +2`",
        "`x_1 = +-4` (`width 8`) and `x_2 = +-2` (`height 4`)"
      ],
      [
        "**Normal Gradient `grad g`**",
        "Constant `[2, -3]` everywhere!",
        "**Spins locally `[2x_1, 8x_2]`** (`twice steeper at y-tips!`)"
      ],
      [
        "**Point Check (`4, 1`)**",
        "`+11 > 0` (`3.05` units inside `C_1`)",
        "`16 + 4 - 16 = +4 > 0` (**Outside fault breach!**)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Orthogonal Projection (x_proj)",
      "definition": "Closest exact point sitting directly on hyperplane g(x)=0 from query x: x - [g(x) / ||w||^2] * w.",
      "relevance": "Generates minimal counterfactual feature edits to flip decisions!"
    },
    {
      "term": "Ellipse Canonical Form",
      "definition": "(x_1 / a)^2 + (x_2 / b)^2 = 1 exposing semi-axis half-widths a and b along x_1 and x_2.",
      "relevance": "Immediate visual sketch from raw quadratic QDA equations."
    },
    {
      "term": "Counterfactual Minimal Edit",
      "definition": "Shortest Euclidean vector step dx = -(g(x)/||w||^2) w flipping predicted class label.",
      "relevance": "Powers Explainable AI ('change feature x_2 by +1.4 to qualify')."
    },
    {
      "term": "Boundary Steepness ||grad g||",
      "definition": "Magnitude of gradient right on surface measuring sensitivity to small input noise.",
      "relevance": "Identifies tightest vulnerable directions on curved surfaces."
    }
  ],
  "studioMode": "surface_explorer",
  "formulas": [
    {
      "name": "Closest Boundary Point (`Counterfactual Projection onto w^T x + b = 0`)",
      "equation": "x_proj = x - [ (w^T x + b) / ||w||_2^2 ] * w     |     Check:  w^T x_proj + b == 0!",
      "note": "For `x = (4, 1)` on `2x_1 - 3x_2 + 6 = 0`: `x_proj = (4, 1) - (11/13)[2, -3] = (2.3077, 3.5385)`!"
    },
    {
      "name": "Local Outward Unit Normal & Steepness on QDA Ellipse `x_1^2 + 4x_2^2 - 16 = 0`",
      "equation": "grad g_Q(x) = [ 2x_1,  8x_2 ]   |   At (4,0): [8, 0]   |   At (0,2): [0, 16] (2x steeper along x_2!)",
      "note": "Small `0.1`-unit drift along `x_2` near `(0, 2)` crosses boundary **twice as violently** as along `x_1` near `(4, 0)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Explainable Credit Counterfactual (`Projection Geometry in Action`)",
      "title": "Computing Exact Minimum Edit Flipping Loan Applicant `Q = (-5, 2)`",
      "detail": "Applicant `Q = (-5, 2)` gets rejected with `g_L = -10 < 0`. Rather than recommending an impossible `+5` jump in `x_1` (`(0, 2)` takes distance `5.0`!), orthogonal projection **`Q_proj = (-5, 2) - (-10/13)*[2, -3] = (-3.46, -0.31)`** sits ONLY **`2.774` units away**—finding the mathematically shortest path to approval!",
      "outcome": "Links hyperplane normal distance directly to practical Explainable AI (XAI)."
    },
    {
      "domain": "Machine Vibration Sensor Boundary (`Elliptical Safe Envelope`)",
      "title": "Diagnosing Why Vertical Oscillation (`x_2`) Needs Tighter Alarm Tolerances",
      "detail": "Inspecting **`x_1^2 + 4x_2^2 = 16`** tells plant engineers instantly without training code: horizontal tolerance runs `[ -4, +4 ]` (`||grad|| = 8`), whereas vertical resonance tolerance spans only `[ -2, +2 ]` (`||grad|| = 16`)—mandating higher-precision sensors along axis `x_2`!",
      "outcome": "Extracts immediate hardware sensor specs cleanly from raw QDA coefficients."
    }
  ],
  "pitfalls": [
    "Thinking `(4, 1)` sits `11` Euclidean units away from `2x_1 - 3x_2 + 6 = 0` (`forgot to divide by ||w|| = sqrt(13) = 3.606!` -> true distance is `3.051`).",
    "Reading `x_1^2 + 4x_2^2 = 16` backwards as `'x_2` is 4x wider'` (`wrong! Dividing by 16 shows x_1 reaches +-4 while x_2 reaches only +-2 -> larger coefficient 4 compresses semi-axis tighter!`).",
    "Forgetting to check which side (`g < 0` vs `g > 0`) represents Class `1` before labeling `(0, 0)`!"
  ],
  "bestPractices": [
    "Normalize quadratic curves to `(x_1/a)^2 + (x_2/b)^2 = 1` first so semi-axes `a` and `b` appear immediately without mental inversion errors.",
    "Always verify orthogonal projections by plugging `x_proj` back into `w^T x_proj + b`—must hit `0.0000`!",
    "Compute `grad_x g` on boundary intercepts to identify which axis holds steepest failure vulnerability."
  ],
  "hintPrompt": "Inspect **`9x_1^2 + x_2^2 - 36 = 0`**. Before calculating distances, which semi-axis is LONGER (**`x_1` or `x_2`**), what are its exact 4 axis intercepts, and does point `(1, 4)` sit inside (`< 0`) or outside (`> 0`)?",
  "diagnosticQuestions": [
    {
      "id": "bs10_q1",
      "scenario": "For linear boundary 2x_1 - 3x_2 + 6 = 0, what is the closest counterfactual point x_proj on the boundary directly orthogonal from Q = (-5, 2)?",
      "options": [
        {
          "label": "A",
          "text": "x_proj = (-5, 2) - (-10/13)*[2, -3] = (-3.462, -0.308), sitting 2.774 Euclidean units away"
        },
        {
          "label": "B",
          "text": "x_proj = (0, 0), sitting 6 units away"
        },
        {
          "label": "C",
          "text": "x_proj = (-3, 2)"
        },
        {
          "label": "D",
          "text": "x_proj = (-5, 0)"
        }
      ],
      "correct": "A",
      "explanation": "g(-5,2) = -10, ||w||^2 = 13, so Q - (-10/13)[2,-3] = (-3.4615, -0.3077), checking 2(-3.4615)-3(-0.3077)+6 = 0.000."
    },
    {
      "id": "bs10_q2",
      "scenario": "On quadratic ellipse x_1^2 + 4x_2^2 - 16 = 0, what are the semi-axis half-widths (a along x_1, b along x_2) and status of point (2, 1)?",
      "options": [
        {
          "label": "A",
          "text": "a = 1, b = 4; point (2, 1) sits outside"
        },
        {
          "label": "B",
          "text": "a = 4, b = 2; g(2, 1) = 4 + 4 - 16 = -8 < 0 so (2, 1) lies strictly INSIDE the ellipse"
        },
        {
          "label": "C",
          "text": "a = 16, b = 4; point (2, 1) lies right on the boundary"
        },
        {
          "label": "D",
          "text": "Hyperbola rather than closed ellipse"
        }
      ],
      "correct": "B",
      "explanation": "Dividing by 16 gives x_1^2/16 + x_2^2/4 = 1 -> semi-axes sqrt(16)=4 and sqrt(4)=2; g(2,1) = -8 < 0 (inside!)."
    }
  ],
  "teacherNote": "Have students sketch BOTH surfaces cleanly on graph paper, then run `Topic 10 Lab` to verify **every linear intercept, counterfactual orthogonal projection (`diff < 1e-12`), ellipse semi-axis check, and local gradient perpendicularity** numerically!"
};

export default function Topic10() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="worked_example2_interpreting_surface_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
