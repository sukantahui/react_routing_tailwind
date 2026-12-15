import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic6_files/hard_margin_infeasibility_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Hard-margin concept",
  "badgeCategory": "Strict Separation • Zero Violations Allowed",
  "heroSummary": "**Hard-Margin SVM** enforces **zero tolerance** (`y_i(w^T x_i + b) >= 1` for ALL `N` training samples with zero slack)—maximizing `2 / ||w||` cleanly only when data is **strictly linearly separable** without a single outlier or overlapping cluster.",
  "kpis": [
    {
      "label": "Constraint Rule",
      "value": "y_i(w^T x_i + b) >= 1",
      "sub": "Zero margin or class errors allowed"
    },
    {
      "label": "Effective C",
      "value": "C -> infinity",
      "sub": "Infinite penalty for any violation"
    },
    {
      "label": "Feasibility Condition",
      "value": "Strictly Separable",
      "sub": "Fails completely if 1 dot overlaps!"
    },
    {
      "label": "Outlier Sensitivity",
      "value": "Extreme Vulnerability",
      "sub": "1 mislabeled dot skews entire street"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Zero-Tolerance Corridor Around Every Single Training Point",
      "body": "**Hard-Margin SVM** demands two unforgiving rules simultaneously: **100% training classification accuracy**, AND **zero points inside the empty margin street `(-1, +1)`**. Every point satisfies `y_i(w^T x_i + b) >= 1` strictly!",
      "bulletPoints": [
        "Equivalent to **Soft-Margin SVM as regularization penalty `C -> infinity`**.",
        "Dual multipliers `alpha_i >= 0` have **no upper cap (`no box ceiling C`)** — forces can explode arbitrarily!",
        "Active Support Vectors sit EXCLUSIVELY right ON the curbs `|w^T x + b| = 1`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Real-World Datasets Almost Never Allow Pure Hard-Margin",
      "body": "Notice two fatal flaws in production: **(1) Infeasibility Crash**—even ONE noisy swapped label makes the linear inequality system impossible (`no solution exists!`); **(2) Overfit Distortion**—one legitimate outlier placed near the opposing cluster pulls the entire boundary crooked and collapses street width toward zero!",
      "bulletPoints": [
        "Non-separable data -> QP solver diverges or raises infeasible error (`dual alphas explode to +infinity`).",
        "Near-separable outlier -> narrows margin dramatically (`High Variance generalization failure`).",
        "Understanding Hard-Margin first cleanly motivates why Slack variables `xi_i` were invented!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Testing Exact Linear Separability via Convex Hulls & LP",
      "body": "Geometrically, classes `+1` and `-1` admit a **Hard-Margin separator** iff their **Convex Hulls (`smallest rubber bands wrapping each cluster`) are completely disjoint**! When disjoint, Hard-Margin computes the perpendicular bisector of the closest connecting bridge between the two hulls!",
      "bulletPoints": [
        "Disjoint Convex Hulls <==> strictly linearly separable <==> feasible Hard-Margin QP.",
        "Intersecting Convex Hulls <==> zero strict separator exists <==> must use Soft-Margin or Kernels!",
        "Classic textbook / exam closed-form problems (`3–6` clean dots) use Hard-Margin equations cleanly."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Hard-Margin Makes Sense vs. Soft-Margin Always",
      "body": "Use **Hard-Margin** exclusively on **synthetic noiseless benchmarks (`OR, AND gates`), clean deterministic physics separations, or exact high-D lifted spaces (`where P >> N guarantees separation`)**—never unguarded on messy human/sensor data!",
      "bulletPoints": [
        "Logic gates (`AND, OR, NAND`) -> clean discrete hard-margin street.",
        "Real noisy CSV (`medical diagnosis, churn, sentiment`) -> ALWAYS use Soft-Margin (`finite C`).",
        "In `scikit-learn`, Hard-Margin is approximated cleanly via giant `C = 1e6..1e10` (`never set infinity literally`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Rubber Bands Around Two Crowds (`Disjoint Convex Hulls`)",
      "text": "Stretch one giant rubber band tightly around all `+1` dots and another around all `-1` dots. Hard-Margin works ONLY if the two rubber-band polygons don't overlap—connecting their two closest points straight across yields the **exact optimal bridge**!"
    },
    {
      "title": "One Bad Apple Ruins the Whole Fence",
      "text": "Under Hard-Margin (`C = infinity`), if ONE student walks across the border by mistake, the entire national highway fence must swerve wildly in a tight bend just to keep zero points on the wrong grass (`extreme outlier sensitivity`)."
    }
  ],
  "comparisonTable": {
    "title": "Hard-Margin vs. Soft-Margin SVM",
    "headers": [
      "Characteristic",
      "Hard-Margin SVM",
      "Soft-Margin SVM"
    ],
    "rows": [
      [
        "Constraint Inequality",
        "`y_i(w^T x_i + b) >= 1` (`strict`)",
        "`y_i(w^T x_i + b) >= 1 - xi_i` (`xi_i >= 0`)"
      ],
      [
        "Dual Box Cap",
        "`alpha_i >= 0` (`UNBOUNDED above!`)",
        "**`0 <= alpha_i <= C`** (`outlier force capped!`)"
      ],
      [
        "Noisy Overlapping Data",
        "**Fails completely (`INFEASIBLE`)**",
        "**Succeeds smoothly** (`accepts slack errors`)"
      ],
      [
        "Sensitivity to 1 Bad Outlier",
        "**Catastrophic** (`crooked narrow margin`)",
        "**Graceful** (`controlled by finite C`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hard-Margin SVM",
      "definition": "Strict SVM forcing zero margin violations (`y_i f_i >= 1` for every training row).",
      "relevance": "Idealized noiseless foundation of SVM."
    },
    {
      "term": "Convex Hull",
      "definition": "Smallest convex polygon enclosing all samples of a given class (`weighted combinations sum>=0, =1`).",
      "relevance": "Hard-margin exists iff +/- hulls don't touch!"
    },
    {
      "term": "Dual Divergence",
      "definition": "Dual objective climbing without upper bound toward `+infinity` when classes overlap (`C = infinity`).",
      "relevance": "Exact algebraic proof of non-separability."
    },
    {
      "term": "Strict Linear Separability",
      "definition": "Property that at least one flat hyperplane separates `+1` and `-1` with 100% margin clearance.",
      "relevance": "Prerequisite for Hard-Margin feasibility."
    },
    {
      "term": "Reduced Convex Hull",
      "definition": "Soft-margin geometric generalization shrinking hulls inward so overlapping clouds separate cleanly.",
      "relevance": "Explains dual box cap alpha_i <= C!"
    },
    {
      "term": "Extreme Leverage Point",
      "definition": "Single borderline outlier forcing massive orientation shift & severe margin collapse under `C -> infinity`.",
      "relevance": "Why hard margin overfits noisy dots."
    }
  ],
  "studioMode": "soft",
  "formulas": [
    {
      "name": "Hard-Margin Canonical QP & Closest Hull Bridge Theorem",
      "equation": "min 0.5 ||w||^2   s.t. y_i(w^T x_i + b) >= 1   <===>   min || u^+ - u^- ||^2  over convex hulls u^+ in H+, u^- in H-",
      "note": "Bennett & Bredensteiner proved optimal hard-margin hyperplane strictly bisects shortest chord between `+1` and `-1` Convex Hulls!"
    },
    {
      "name": "Unbounded Dual Multiplier Condition",
      "equation": "alpha_i >= 0   (no upper C cap!)   with  sum(alpha_i y_i) = 0",
      "note": "Notice without `<= C`, overlapping opposing points pull `alpha -> +infinity` indefinitely!"
    }
  ],
  "caseStudies": [
    {
      "domain": "1-Outlier Margin Collapse Demonstration",
      "title": "How One Mislabeled Dot Destroys a `4.0`-Unit Street",
      "detail": "Clean classes `(x <= 1 -> -1, x >= 5 -> +1)` enjoy massive margin `4.0` units. Flipping one `-1` dot onto `(4.8, 1.0)` inside `+1` turf forces Hard-Margin's street width to collapse from `4.0` straight down to **`0.20` (`20x narrower!`)**.",
      "outcome": "Soft-Margin with `C = 1.0` ignores that rogue dot and restores near-4.0 generalization."
    },
    {
      "domain": "Disjoint Hull Check on Linear Logic Gates",
      "title": "`AND` & `OR` Gates vs. `XOR` Gate",
      "detail": "`AND` `(1,1)->+1` vs `(0,0),(0,1),(1,0)->-1` has disjoint convex hulls -> clean Hard-Margin separator! `XOR` has BOTH convex hulls intersect at center diagonal **`(0.5, 0.5)`**!",
      "outcome": "Hull intersection mathematically proves `XOR` admits zero linear Hard-Margin plane."
    }
  ],
  "pitfalls": [
    "Using huge `C = 1e9` (`approximating Hard-Margin`) as your default setting on real noisy tabular datasets!",
    "Assuming 100% training accuracy means Hard-Margin generalized well (`tight squeezed margins fail catastrophically on test shifts`).",
    "Forgetting that non-separable training data causes exact Hard-Margin QP solvers (`without slack`) to throw infeasibility errors."
  ],
  "bestPractices": [
    "Treat Hard-Margin as clean **geometric pedagogy & exact noiseless limit (`C -> infinity`)**.",
    "Always tune finite **`C`** cleanly via Cross-Validation (`even if training data happens to be linearly separable!` — a small slack drop often doubles margin robustness!).",
    "Visualize whether a single outlier point sits dangerously close to the opposing cluster before choosing large `C`."
  ],
  "hintPrompt": "Suppose `+1` spans `x >= 1` (`centroid at +5`) and `-1` spans `x <= -1` (`centroid at -5`), EXCEPT ONE noisy `-1` dot lands at `x = +0.9`. Can Hard-Margin draw a straight line keeping BOTH `x >= 1` `+1` and `x = +0.9` `-1`? What happens to margin width compared to dropping that single noisy dot?",
  "diagnosticQuestions": [
    {
      "id": "svm6_q1",
      "scenario": "Under what exact geometric condition on classes H+ and H- does a feasible Hard-Margin linear SVM solution exist?",
      "options": [
        {
          "label": "A",
          "text": "Class means differ slightly"
        },
        {
          "label": "B",
          "text": "Their convex hulls are strictly disjoint (linearly separable)"
        },
        {
          "label": "C",
          "text": "Dataset has equal class counts N+ == N-"
        },
        {
          "label": "D",
          "text": "Features follow multivariate Gaussian distributions"
        }
      ],
      "correct": "B",
      "explanation": "By convex separation theorems, a strict linear separating plane exists if and only if the convex hulls of +1 and -1 do not overlap."
    },
    {
      "id": "svm6_q2",
      "scenario": "What happens immediately in a Hard-Margin SVM when ONE mislabeled point sits strictly inside the opposing class cluster?",
      "options": [
        {
          "label": "A",
          "text": "The optimization becomes completely infeasible (zero solution satisfies y_i f_i >= 1)"
        },
        {
          "label": "B",
          "text": "It smoothly increases slack xi_i automatically"
        },
        {
          "label": "C",
          "text": "It switches dynamically to RBF kernel"
        },
        {
          "label": "D",
          "text": "Nothing changes at all"
        }
      ],
      "correct": "A",
      "explanation": "Because Hard-Margin permits zero violations, an enclosed contradicting point violates linear separability and leaves no feasible hyperplane."
    }
  ],
  "labFileName": "hard_margin_infeasibility_lab.py",
  "teacherNote": "Demonstrate the **`1-Outlier Collapse`** live in class (`Studio Mode: soft`, toggle between `Hard Margin (C -> infinity)` and `Balanced C = 1.0`)! Students immediately grasp why Hard Margin breaks on messy real data even when technically separable."
};

export default function Topic6() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
