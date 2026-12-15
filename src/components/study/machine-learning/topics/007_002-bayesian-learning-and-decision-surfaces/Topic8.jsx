import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic8_files/classification_boundaries_voronoi_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Classification boundaries",
  "badgeCategory": "Multi-Class Partitions • Voronoi Tessellation, Margins, Ties & Calibration",
  "heroSummary": "**Classification Boundaries** operationalize decision surfaces across **binary margins, multi-class `K >= 3` Voronoi tessellations, and zero-confidence ambiguous zones**—governing **calibration steepness**, **tie-breaking rules**, and the sharp gap between **smooth generalizing boundaries vs fragile overfit islands**!",
  "kpis": [
    {
      "label": "Multi-Class Rule",
      "value": "argmax_k g_k(x)",
      "sub": "Partitions R^D into K disjoint regions"
    },
    {
      "label": "Pairwise Count",
      "value": "K(K - 1) / 2 Pairs",
      "sub": "Intersections glue convex cells"
    },
    {
      "label": "Boundary Ambiguity",
      "value": "Two+ Classes Tie",
      "sub": "Zero margin -> Prime Reject Target"
    },
    {
      "label": "One-vs-Rest Trap",
      "value": "Unclassified Gaps!",
      "sub": "Piecewise max argmax fixes deadlocks"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "From Single Binary Curves to Multi-Class Partition Tessellations (`R_1..R_K`)",
      "body": "With `K = 2`, one scalar sign `g(x) = 0` divides space neatly into two halves. With **`K >= 3` classes**, classifying `x` by **`argmax_k g_k(x)`** slices space via pairwise hyperplanes (`g_i(x) = g_j(x)`) that meet sharply along **`triple-junctions` (`g_1 = g_2 = g_3`)**, building exhaustive **Voronoi / Softmax Polygonal Regions** without holes or overlaps!",
      "bulletPoints": [
        "Every linear `K`-class machine (`Softmax / Multiclass LDA`) guarantees **strictly convex, simply connected class regions `R_k`**!",
        "Between regions `R_i` and `R_j`, boundary segments satisfy strictly `g_i(x) = g_j(x) >= g_m(x)` (`winning ties only`).",
        "Near triple-junction vertices, **uncertainty peaks (`e.g. [0.33, 0.33, 0.34]`)**, making `Reject Option` vital!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Independent Binary Thresholds (`OvR` / `OvO`) Leave Unclassified Holes",
      "body": "Wait: suppose you train `3` completely separate `'Class k vs Rest'` binary flags (`predict k only if f_k(x) > 0`), without taking continuous `argmax`! Points sitting cleanly inside the center triangle satisfy **`ALL three f_k < 0` (`Unclassified Ambiguity Triangle!`)** or **`multiple f_k > 0` (`Tie Overlap!`)**. Using continuous scores **`argmax_k g_k(x)`** eliminates ALL dead-zone holes instantly!",
      "bulletPoints": [
        "**Naive Binary `One-vs-All` hard labels**: leaves dead ambiguous center pockets!",
        "**`One-vs-One` voting (`3` pairs)**: can create exact **`1-1-1` circular voting deadlock triangles** cleanly!",
        "**Continuous Bayesian Posteriors `argmax_k P(C_k | x)`**: resolves every interior polygon uniquely!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Boundary Steepness, Margin Corridor Width & Calibration Audit",
      "body": "Look closely at **boundary steepness (`||grad g||`)**: two classifiers can trace the IDENTICAL `50%` boundary `g(x) = 0`, yet Classifier A (`||w|| = 0.5`) smoothly warns **`55% vs 45%`** within a `1`-unit band while Classifier B (`||w|| = 20`) snaps **`99.99%` right next to the tie line**! Checking **Expected Calibration Error (`ECE`)** and **margin gaps `p_(1) - p_(2)`** guarantees boundary probabilities match empirical truth!",
      "bulletPoints": [
        "**Top-2 Margin (`margin = P_1st(x) - P_2nd(x)`)**: direct measure of safe distance from multi-class classification boundaries!",
        "**Temperature Scaling (`z / T`)**: softens overconfident cliff-like neural boundaries without moving `argmax` locations!",
        "Verify boundary robustness by perturbing validation inputs cleanly (`+-eps` test)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnosing Healthy vs. Fragile Classification Boundaries in Practice",
      "body": "Healthy boundaries balance **smooth interpolation across sparse voids** with **sharp separation across high-density boundaries**. Inspect multi-class confusion matrices alongside **top-2 margin distributions**: whenever most test errors cluster strictly near **`margin < 0.15`**, your boundary slope/features are calibrated; high-confidence errors (`margin > 0.90` wrong!) signal **severe miscalibration or data leakage**!",
      "bulletPoints": [
        "Route low top-2 margin queries (`P_1st - P_2nd < 0.2`) to ensemble verification or human audit.",
        "Inspect **class Voronoi footprints** under extreme imbalance (`rare classes risk getting pinched tiny or empty unless priors/thresholds adjust!`).",
        "Confirm **convexity or domain smooth monotonicity** matches task physics."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Soap-Bubble Tessellation Across Three Competing Territories (`Voronoi`)",
      "text": "When three cities compete smoothly to deliver packages fastest (`Voronoi boundaries`), straight frontier fences meet cleanly at **exact triple-city crossroads (`33% / 33% / 33%`)**—splitting the entire map cleanly into **3 convex territories with zero unowned pockets!**"
    },
    {
      "title": "Soft Coastal Beach vs. Razor Cliff Edge (`Confidence Calibration`)",
      "text": "At sea level (`boundary line P = 0.50`), a **calibrated classifier slopes smoothly** (`40% -> 50% -> 60%`) across foggy borderline water, letting ships slow down (`Reject`); an **overfit softmax spike** hides fog completely behind a cliff (`0.01% -> 99.99%` in 1 millimeter)!"
    }
  ],
  "comparisonTable": {
    "title": "Boundary Properties Across Multi-Class Partition Schemes",
    "headers": [
      "Boundary Design",
      "Tie / Ambiguous Pocket Behavior",
      "Region Shape (`Linear g_k`)",
      "Recommended Production Choice"
    ],
    "rows": [
      [
        "**Hard `One-vs-Rest` Sign Check**",
        "Creates **unclassified center triangles & overlaps!**",
        "Broken triangles & multi-claim regions",
        "**AVOID** hard signs; use continuous scores"
      ],
      [
        "**Hard `One-vs-One` Majority Vote**",
        "Creates **`1-1-1` circular tie deadlocks** in center",
        "Triangular tie deadlock holes",
        "Break ties using continuous distance margins"
      ],
      [
        "**Continuous `argmax_k g_k(x)` / Softmax**",
        "**Zero gaps!** Only measure-zero edge lines tie",
        "Clean **convex polygonal cells**",
        "**Gold-standard multi-class boundary rule**"
      ],
      [
        "**Bayes Risk Matrix (`argmin R`)**",
        "Weights classes unequally by harm cost",
        "Shifts walls inward around costly classes",
        "**Best for asymmetric medical / fraud triage**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Voronoi / Argmax Tessellation",
      "definition": "Exhaustive disjoint partitioning of R^D into regions closest/highest under linear or metric discriminants g_k(x).",
      "relevance": "Produces clean zero-gap K-class boundaries."
    },
    {
      "term": "Ambiguous Center Deadlock (OvR / OvO)",
      "definition": "Unclassified triangular zone created when discrete hard binary classifiers vote incompatibly.",
      "relevance": "Proves why continuous posteriors outperform hard votes."
    },
    {
      "term": "Convex Decision Region",
      "definition": "Region where any straight line segment connecting two points in R_k remains entirely inside R_k.",
      "relevance": "Guaranteed automatically for every continuous argmax linear multi-class machine."
    },
    {
      "term": "Top-2 Probability Margin",
      "definition": "Gap P_(1)(x) - P_(2)(x) between highest and second-highest predicted class posteriors.",
      "relevance": "Universal uncertainty flag near classification boundaries."
    },
    {
      "term": "Temperature Scaling",
      "definition": "Dividing softmax logits z by scalar T > 1 post-training to calibrate overconfident steep boundaries without shifting argmax walls.",
      "relevance": "Preserves accuracy while fixing boundary cliff calibration."
    },
    {
      "term": "Class Pinching / Collapse",
      "definition": "Rare class whose hyperplane boundary lies submerged beneath higher-prior neighbors, leaving R_k empty.",
      "relevance": "Requires prior adjustment or asymmetric cost balancing."
    }
  ],
  "studioMode": "decision_risk",
  "formulas": [
    {
      "name": "Pairwise Interface Equation Inside `K`-Class Softmax / Linear `LDA`",
      "equation": "Interface(i, j):   (w_i - w_j)^T x + (b_i - b_j) = 0   subject to   g_i(x) >= g_m(x)  for all m",
      "note": "Notice every pairwise wall is linear, intersecting cleanly at triple-junctions to form **strictly convex polytopes `R_k`**!"
    },
    {
      "name": "Multiclass Temperature-Scaled Boundary Confidence (`Exact Argmax Invariant`)",
      "equation": "P_T(C_k | x) = exp(g_k(x) / T) / sum_j exp(g_j(x) / T)   ==>   argmax_k P_T(C_k | x) == argmax_k g_k(x)  for ALL T > 0!",
      "note": "Raising `T > 1` softens sudden cliff probabilities smoothly across boundaries without flipping a single predicted label!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Solving the `3`-Class Hard One-vs-Rest Deadlock Center",
      "title": "Eliminating Unclassifiable Blank Spots on Iris / Sensor Triangles",
      "detail": "Suppose Class 1 lies North, Class 2 South-West, and Class 3 South-East. Hard thresholded `One-vs-Rest` detectors say `'NOT 1, NOT 2, NOT 3'` cleanly inside the center triangle (`18%` of space unlabelled!). Replacing hard thresholds with **Softmax / Continuous Bayesian `argmax_k P(C_k | x)`** fills the entire center coherently along clean 3-ray spokes!",
      "outcome": "Proves visually & mathematically why continuous `argmax_k g_k(x)` beats hard binary logic."
    },
    {
      "domain": "Auditing Softmax `Temperature T = 2.4` on Autonomous Pedestrian Warnings",
      "title": "Fixing Overconfident `99.8%` Boundary Glitches With Zero Accuracy Loss",
      "detail": "An uncalibrated network scored `99.8%` even right beside fuzzy fog boundaries (`ECE = 11.4%`). Optimizing single scalar `T = 2.4` on a tiny validation set left test accuracy 100% identical (`94.2%`) while bringing **`ECE` down to `1.3%`** cleanly across the transition strip!",
      "outcome": "Standard post-hoc boundary calibration practice across vision/NLP pipelines."
    }
  ],
  "pitfalls": [
    "Deploying **naive hard-thresholded `OvR` binary checks** (`leaves central empty zones and multi-label collisions!`).",
    "Allowing rare classes with tiny priors `P(C_rare)` to become **completely pinched out (`empty R_rare`)** under symmetric 0-1 rules.",
    "Ignoring **Top-2 margin distributions**—treating a `0.34 vs 0.33 vs 0.33` triple junction equivalently to a `0.99 vs 0.005` core prediction!"
  ],
  "bestPractices": [
    "Always resolve multi-class boundaries cleanly via **continuous discriminants `argmax_k g_k(x)`** (or calibrated minimum Bayes Risk).",
    "Inspect **convexity & class footprint area** on rare classes; adjust cost weights or log-prior offsets if a class disappears.",
    "Apply **Temperature Scaling** on held-out validation folds whenever boundary probabilities saturate near `0.999`."
  ],
  "hintPrompt": "You inspect a `3`-class linear model (`R_1, R_2, R_3`) defined by **`argmax_k (w_k^T x + b_k)`**. Can region **`R_1`** EVER consist of **two disconnected separate islands** split apart by `R_2`?",
  "diagnosticQuestions": [
    {
      "id": "bs8_q1",
      "scenario": "With K >= 3 classes classified via argmax_k (w_k^T x + b_k), can any resulting decision region R_k be non-convex or split into two separate pieces?",
      "options": [
        {
          "label": "A",
          "text": "Yes—whenever bias scalars b_k are negative"
        },
        {
          "label": "B",
          "text": "No—every R_k is the intersection of (K - 1) linear half-spaces, mathematically guaranteed strictly convex and contiguous"
        },
        {
          "label": "C",
          "text": "Only in 3D or higher dimensions"
        },
        {
          "label": "D",
          "text": "Always, unless regularized with L1"
        }
      ],
      "correct": "B",
      "explanation": "The intersection of convex half-spaces {x : (w_k - w_j)^T x + (b_k - b_j) > 0} is always convex and connected."
    },
    {
      "id": "bs8_q2",
      "scenario": "Why does replacing continuous argmax_k g_k(x) with hard independent sign checks (predict k if w_k^T x + b_k > 0) break multi-class space?",
      "options": [
        {
          "label": "A",
          "text": "It leaves ambiguous regions where EITHER multiple classifiers fire OR zero classifiers fire"
        },
        {
          "label": "B",
          "text": "It turns linear planes into circles"
        },
        {
          "label": "C",
          "text": "It enforces zero Bayes Error automatically"
        },
        {
          "label": "D",
          "text": "It doubles training speed linearly"
        }
      ],
      "correct": "A",
      "explanation": "Hard thresholded OvR / OvO creates central deadlocked pockets or overlapping claims—solved completely by continuous argmax_k."
    }
  ],
  "teacherNote": "Verify BOTH **Multi-Class Convexity Property (`any linear blend of two points inside R_k stays strictly inside R_k!`)** AND **Eliminating the Hard `OvR` Ambiguous Center Pocket via Continuous `argmax_k`** inside `Topic 8 Lab`!"
};

export default function Topic8() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="classification_boundaries_voronoi_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
