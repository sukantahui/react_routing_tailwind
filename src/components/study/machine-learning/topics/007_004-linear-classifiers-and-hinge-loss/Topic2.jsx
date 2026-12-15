import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic2_files/decision_boundary_orthogonality_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Decision boundary",
  "badgeCategory": "Hyperplane Locus f(x) = 0 • Orthogonality Proof, Intercepts & Half-Spaces",
  "heroSummary": "The **Linear Decision Boundary `H = { x in R^D : w^T x + b = 0 }`** forms a crisp `(D - 1)`-dimensional hyperplane strictly **orthogonal to normal vector `w`** (`proof: w^T (x_2 - x_1) == 0`!), slicing `R^D` into two convex half-spaces whose **parallel displacement & shortest projection point** power margin theory and counterfactual edits!",
  "kpis": [
    {
      "label": "Boundary Set",
      "value": "w^T x + b = 0",
      "sub": "Exact 0-indifference locus"
    },
    {
      "label": "Normal Proof",
      "value": "w^T (x2 - x1) = 0",
      "sub": "Always perpendicular to surface!"
    },
    {
      "label": "Origin Gap",
      "value": "|b| / ||w||_2",
      "sub": "Perpendicular distance from (0..0)"
    },
    {
      "label": "2D Slope",
      "value": "-w_1 / w_2",
      "sub": "Line x2 = -(w1/w2)x1 - b/w2"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mathematical Proof That `w` Stands Strictly Perpendicular to Boundary `H`",
      "body": "Pick ANY two arbitrary points **`x_1` and `x_2`** lying directly ON the boundary `w^T x + b = 0`. Both satisfy `w^T x_1 + b = 0` AND `w^T x_2 + b = 0`. Subtracting cleanly cancels `b`: **`w^T (x_2 - x_1) = 0`**! Because `(x_2 - x_1)` runs **parallel along the boundary surface** and its dot product with `w` vanishes cleanly to `0`, vector **`w` MUST be 90-degree orthogonal** to the hyperplane!",
      "bulletPoints": [
        "Always points **outward into the positive `Class +1` half-space** (`since w^T (x_0 + eps*w) + b = eps ||w||^2 > 0`).",
        "**2D Line (`D = 2`)**: `w_1 x_1 + w_2 x_2 + b = 0` gives slope **`-w_1 / w_2`** and intercepts **`(-b/w_1, 0)`**, **`(0, -b/w_2)`**.",
        "**3D Plane (`D = 3`)**: flat 2D infinite sheet cutting `R^3` cleanly into two open rooms!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Exact Boundary Clearance & Parallel Margin Corridors Depend on `||w||_2`",
      "body": "Look at any two parallel bounding streets **`w^T x + b = +1`** and **`w^T x + b = -1`** hugging `w^T x + b = 0`. Stepping from `-1` gutter cleanly perpendicular along unit normal `w / ||w||_2` by width `M` reaches `+1`: computing `w^T (x_- + M w/||w||) + b = -1 + M ||w|| = +1` proves exact total **Street Width = `2 / ||w||_2`**! Shrinking weights **`||w||_2`** literally widens the physical safety avenue!",
      "bulletPoints": [
        "Single-point signed Euclidean clearance: **`d_signed(x) = (w^T x + b) / ||w||_2`**.",
        "Total gap between `+k` and `-k` parallel contours: **`2k / ||w||_2`**.",
        "Closest exact point on `H` below query `x`: **`x_perp = x - [(w^T x + b) / ||w||^2] * w`**."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Inspecting & Debugging Linear Decision Boundaries Geometrically",
      "body": "Plotting `w^T x + b = 0` cleanly alongside `+1` and `-1` gutters in 2D (`or top-2 PCA projections in high-D`) confirms immediately whether **(a)** training data sits comfortably separated (`clean street!`), **(b)** noisy overlaps pierce across into wrong half-spaces (`needs soft C slack!`), or **(c)** curved clouds demand non-linear lifts (`kernel / MLP`)!",
      "bulletPoints": [
        "Vertical boundary (`parallel x_2`) occurs iff **`w_2 = 0`** (`x_1 = -b / w_1`).",
        "Diagonal 45-degree boundary occurs when **`w_1 = +-w_2`**.",
        "Two hyperplanes are **parallel** iff their unit normal vectors satisfy **`|u_1 . u_2| = 1.0`**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Applying Linear Boundary Geometry Across Margins, Cost Shifts & Explainability",
      "body": "Use orthogonal boundary geometry continuously in **Support Vector Machines (`max 2 / ||w||_2`)**, **Explainable AI counterfactual generation (`x_perp` shortest edit to flip approval!)**, **Adversarial L2 perturbation lower bounds (`shortest attack distance = |f(x)| / ||w||_2`!)**, and **Bayes base-rate threshold shifts (`b += ln odds`)**!",
      "bulletPoints": [
        "**Adversarial Vulnerability**: exact minimum L2 perturbation required to fool linear `f(x)` is literally `|w^T x + b| / ||w||_2`!",
        "Watch out for **extreme class imbalance (`99:1`)** shifting `b` far enough that minority regions vanish cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Compass Needle Stuck at Right Angles to a Straight Road (`w ⊥ H`)",
      "text": "Walk anywhere along the straight highway centerline (`w^T x + b = 0`): a compass arrow **`w`** bolted cleanly at `90 degrees` always points straight out across the right guardrail (`+1` territory). Crossing the median perpendicular to that guardrail (`along w/||w||`) is ALWAYS the mathematically shortest dash to flip predictions!"
    }
  ],
  "comparisonTable": {
    "title": "Linear Boundary Special Cases & Geometric Diagnostics",
    "headers": [
      "Parameter Pattern",
      "Resulting Boundary Geometry",
      "Practical Interpretation"
    ],
    "rows": [
      [
        "**`b = 0`** (`w^T x = 0`)",
        "Hyperplane passes strictly through Origin `(0, ..., 0)`",
        "Equal neutral balance at all-zero features"
      ],
      [
        "**`w_2 = 0`** (`w_1 x_1 + b = 0`)",
        "Vertical line strictly independent of `x_2`",
        "Classifier relies purely on feature `x_1`"
      ],
      [
        "**`w -> 2w, b -> 2b`**",
        "Boundary frozen identically; **Street `2 / ||w||` cuts in HALF!**",
        "Inflating `||w||` shrinks geometric `+-1` gutter width!"
      ],
      [
        "**`x_perp` Counterfactual**",
        "`x - [f(x) / ||w||^2] * w` (`dot with w + b = 0`)",
        "Shortest Euclidean feature perturbation flipping decision!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Orthogonal Normal Vector (w)",
      "definition": "Vector satisfying w^T (x_2 - x_1) = 0 for all pairs along hyperplane f(x) = 0.",
      "relevance": "Defines shortest path across decision boundary."
    },
    {
      "term": "Half-Spaces (H+, H-)",
      "definition": "Two disjoint convex sides {x : f(x) > 0} and {x : f(x) < 0} divided by w^T x + b = 0.",
      "relevance": "Guarantees convex connected single-class regions."
    },
    {
      "term": "Total Street Width (2 / ||w||_2)",
      "definition": "Exact Euclidean distance spanning between parallel canonical margins f(x) = -1 and f(x) = +1.",
      "relevance": "Core objective maximized cleanly by SVMs via minimizing ||w||_2."
    },
    {
      "term": "Minimum L2 Perturbation Attack",
      "definition": "Shortest displacement delta = -[f(x) / ||w||^2] w moving point x straight across boundary f(x) = 0.",
      "relevance": "Exact closed-form adversarial & counterfactual vector."
    }
  ],
  "studioMode": "linear_plane",
  "formulas": [
    {
      "name": "Orthogonality Identity & Shortest Crossing Path (`Street Width = 2 / ||w||`)",
      "equation": "x_1, x_2 in H  ==>  w^T (x_2 - x_1) = 0   |   Dist( f=-1 , f=+1 ) = 2 / ||w||_2",
      "note": "Proves geometrically WHY minimizing `0.5 ||w||_2^2` in SVM primal objective literally **widens `2 / ||w||_2`**!"
    },
    {
      "name": "Signed Clearance & Exact Minimal Boundary Flip Vector",
      "equation": "d_signed(x) = (w^T x + b) / ||w||_2     |     delta_flip = -[ (w^T x + b) / ||w||_2^2 ] * w",
      "note": "Notice `||delta_flip||_2 == |d_signed(x)|`, proving perpendicular projection IS the absolute shortest crossing vector!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Minimum L2 Adversarial Perturbation Test (`Exact Linear Attack Distance`)",
      "title": "Verifying No Arbitrary Perturbation Shorter Than `|f(x)| / ||w||_2` Can Cross `H`",
      "detail": "Take positive credit applicant **`x = (4, 3)`** safely inside `+1` zone of `w = [3, 4], b = -5` (`f(x) = 12 + 12 - 5 = +19`, `||w|| = 5`, clearance = `19 / 5 = 3.80` units). Check `10,000` random vectors of length `< 3.80`: **ZERO flip sign**, whereas stepping `-3.801 * [3/5, 4/5]` crosses straight over into Class `-1` immediately!",
      "outcome": "Proves orthogonality = minimum possible adversarial/counterfactual distance."
    }
  ],
  "pitfalls": [
    "Thinking **street width between `+1` and `-1` gutters equals `1 / ||w||`** (`false! Each half-street measures 1 / ||w||, so FULL gutter-to-gutter distance is 2 / ||w||!` ).",
    "Forgetting that **rotating axes or unstandardized feature scaling warps perpendicular normals** (`Euclidean normal only matches fair features if inputs share comparable variance!`).",
    "Trying to compute a perpendicular normal `w` on an **empty `w = 0` vector (`dividing by ||w|| = 0 -> NaN!`)**."
  ],
  "bestPractices": [
    "Verify orthogonality on boundary points `x_1, x_2` directly via `abs(w @ (x_2 - x_1)) < 1e-12`.",
    "Always distinguish **Half-Margin (`1 / ||w||`)** from **Full Street Margin (`2 / ||w||`)** carefully on numerical derivations.",
    "Compute exact `x_perp` projections when auditing counterfactual explanations for human users."
  ],
  "hintPrompt": "Given hyperplane **`6 x_1 - 8 x_2 + 10 = 0`**, find **(1) normal length `||w||_2`**, **(2) Half-Margin `1 / ||w||` vs Full `+1/-1` Street Width `2 / ||w||`**, and **(3) exact perpendicular distance from Origin `(0, 0)`**!",
  "diagnosticQuestions": [
    {
      "id": "hl2_q1",
      "scenario": "How do you prove algebraically that weight vector w stands strictly orthogonal to hyperplane w^T x + b = 0?",
      "options": [
        {
          "label": "A",
          "text": "Take any two boundary points x_1, x_2 in H; subtracting w^T x_1 + b = 0 and w^T x_2 + b = 0 yields w^T (x_2 - x_1) = 0 exact"
        },
        {
          "label": "B",
          "text": "Because b is always zero"
        },
        {
          "label": "C",
          "text": "Because ||w||_2 = 1 identically"
        },
        {
          "label": "D",
          "text": "Because f(0) > 0"
        }
      ],
      "correct": "A",
      "explanation": "Since (x_2 - x_1) lies completely along the hyperplane and dots to zero with w, w is strictly perpendicular."
    },
    {
      "id": "hl2_q2",
      "scenario": "For hyperplane 6x_1 - 8x_2 + 10 = 0, what is the full Euclidean Street Width spanning between parallel gutters f = -1 and f = +1?",
      "options": [
        {
          "label": "A",
          "text": "1.00 units"
        },
        {
          "label": "B",
          "text": "2 / ||[6, -8]||_2 = 2 / 10 = 0.20 Euclidean units (since ||w||_2 = 10)"
        },
        {
          "label": "C",
          "text": "10.0 units"
        },
        {
          "label": "D",
          "text": "0.10 units"
        }
      ],
      "correct": "B",
      "explanation": "Full separation between +1 and -1 hyperplanes is always 2 / ||w||_2 = 2 / sqrt(36 + 64) = 0.20."
    }
  ],
  "teacherNote": "Have students run `Topic 2 Lab` proving ALL THREE geometric theorems numerically: **(1) `w . (x2 - x1) == 0` orthogonality along boundary**, **(2) Exact `+1/-1` gutter separation `== 2 / ||w||_2`**, and **(3) Brute-force `10,000`-vector adversarial check confirming `|f(x)|/||w||` IS strict minimum flip radius**!"
};

export default function Topic2() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="decision_boundary_orthogonality_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
