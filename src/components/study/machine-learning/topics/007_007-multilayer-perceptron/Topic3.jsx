import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic3_files/multiple_hidden_neurons_spline_sine_lab.py?raw";
import noteText from "./topic3_files/topic3_notes.txt?raw";
import questions from "./topic3_files/topic3_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Multiple hidden neurons",
  "badgeCategory": "Polytope Assembly • Specialization, Distributed Representation, Symmetry & Width",
  "heroSummary": "Stacking **Multiple Hidden Neurons (`H >= 2`) inside a layer** transforms one rigid hyperplane into a cooperative ensemble of **piecewise-linear polytope creases**—carving **XOR wedges, convex polygons, and smooth curves**, exploiting **Distributed Representations (`2^H` active patterns!)**, and needing **random initialization + Dropout** to prevent duplicate redundant twins!",
  "kpis": [
    {
      "label": "Geometric Effect",
      "value": "H Linear Creases",
      "sub": "Intersections bend arbitrary curved borders!"
    },
    {
      "label": "XOR Minimum Width",
      "value": "H = 2 Neurons",
      "sub": "Twin parallel cuts cleanly carve XOR stripe!"
    },
    {
      "label": "State Richness",
      "value": "Up to 2^H Regions",
      "sub": "Exponentially many binary active/silent codes!"
    },
    {
      "label": "Twin Trap Guard",
      "value": "Random Init + Dropout",
      "sub": "Stops sibling units copying identical roles"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Sibling Neurons Within One Hidden Layer Divide Input Space Cooperatively",
      "body": "Look at ONE neuron vs `H = 8` neurons sitting side-by-side inside the exact same Hidden Layer receiving identical input `x`: neuron `1` checks edge angle `0 deg`, neuron `2` checks `45 deg`, ..., neuron `8` checks `315 deg`! Notice what ReLU creates: each unit fires cleanly on ONE half-plane and clamps `0` on the other. Combining all `H` units at the Output **`sum_{k=1}^H w_{out,k} * ReLU(w_k^T x + b_k)`** assembles an **8-sided polygon (`or curve!`)** around arbitrarily shaped regions!",
      "bulletPoints": [
        "**Distributed Representation**: instead of assigning 1 neuron exclusively to `'Cat'` (`localist grandmother cell!`), active binary On/Off subsets of `H` neurons encode **up to `O(2^H)` distinct spatial subregions!**",
        "Increasing `H = 2 -> 4 -> 16 -> 64` refines coarse jagged corners smoothly toward crisp high-resolution curves."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Too Few Neurons Underfit Curves & Twin Collapse Wastes Paid Width",
      "body": "Watch BOTH extremes carefully: **(A) Too Few Hidden Neurons (`e.g. H = 1 or 2` on concentric rings/sine waves)**: `2` hinges can carve ONLY `1` corner/stripe—impossibly coarse to enclose a circle (`Underfitting Bias`!). **(B) Duplicate Unbroken Siblings (`Co-Adaptation` or `Identical Weights`)**: if multiple neurons initialize identically (`W[:,0] == W[:,1]`), ALL sibling units learn the EXACT same feature forever, burning memory while behaving like `H = 1`!",
      "bulletPoints": [
        "Example: **Sine Wave Approximation `sin(x)` on `[0, 2*pi]`**: `H = 2` ReLUs produce jagged `2`-kink tent; **`H = 32` ReLUs** stitch a razor-smooth curve (`MSE drops > 100x!` ).",
        "**Dropout (`randomly dropping p = 0.2..0.5` hidden neurons during training)** prevents neurons from relying lazily on specific neighbors (`breaks fragile co-adaptation!` )."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tuning Multiple Neuron Diversity: Random Init, Orthogonality & Width Sweeps",
      "body": "Maximize effective utilization across all `H` hidden units cleanly via **3 habits**: **(1) Random Variance Init (`He / Xavier`)** seeding diverse initial hyperplane angles; **(2) Dropout (`0.2..0.4`)** when hidden layers grow wide (`>= 64`) on finite data so distinct units learn independent redundant detectors; **(3) Monitor Dead-Unit Count (`% zero across validation`)** cleanly so inactive neurons don't secretly shrink effective `H`!",
      "bulletPoints": [
        "Check **Orthogonal Initialization**: forces initial weight columns strictly perpendicular (`maximal angular diversity on Step 0!` ).",
        "Each added neuron adds linearly `(D + 1)` weights into layer 1 + `K` into output."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Sizing Hidden Neuron Width `H` Cleanly Without Excessive Bloat",
      "body": "Follow empirical sizing ladder cleanly on vector tasks: start at **`H = 16` or `32`** (`fast seconds-to-train baseline!`) -> inspect Train Loss (`still high underfitting? Jump 32 -> 64 -> 128`) -> check Val Gap (`overfitting gap widening? Hold H and enable Dropout + L2 Weight Decay!`). Remember a **wide well-regularized `H = 128` (`with L2/Dropout`)** often trains faster and generalizes cleaner (`double descent / overparameterized smoothness`) than hunting an exact narrow knife-edge `H`!",
      "bulletPoints": [
        "For binary `XOR` cleanly: `H = 2` solves exact theoretical minimum (`H = 4..8` escapes initialization lucky-seed variance cleanly every single time!).",
        "Every extra hidden unit acts like 1 extra piecewise-linear hinge knot in spline regression!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Chisel Cuts Carving a Wooden Circle (`2 Cuts = Coarse Wedge, 32 Cuts = Smooth Ring`)",
      "text": "A sculptor holding ONLY `1` flat chisel makes `1` straight cut. Holding `2` chisels (`XOR`) carves a wedge. Making `32` slightly rotated ReLU chisel cuts (`H = 32`) smoothly carves a round sphere out of flat straight planes!"
    },
    {
      "title": "Crossword Clues Overlapping Together (`Distributed Representation 2^H Codes`)",
      "text": "Instead of memorizing 1,000,000 independent dedicated cells, `20` binary-active hidden detectors (`on vs off`) generate **`2^20 = 1,048,576`** unique spatial intersection regions simultaneously!"
    }
  ],
  "comparisonTable": {
    "title": "Effect of Hidden Neuron Count `H` Across Complexity Tasks (`1-Hidden ReLU MLP`)",
    "headers": [
      "Hidden Width `H`",
      "Max Piecewise Regions (`2D Input`)",
      "Geometric Decision Capability",
      "Typical Outcome"
    ],
    "rows": [
      [
        "**`H = 1`**",
        "`2` half-spaces (`identical to SLP!`)",
        "Strictly `1` straight hinge cut",
        "Fails XOR & curved manifolds (`underfit!`)"
      ],
      [
        "**`H = 2`**",
        "`4` linear polytope regions",
        "Solves XOR corner cuts cleanly!",
        "Risky random seeds unless `H >= 4`"
      ],
      [
        "**`H = 8..16`**",
        "`37..137` piecewise convex faces",
        "Cleanly solves Moons, Concentric Rings, Sine",
        "Sweet spot for compact tabular/toy problems!"
      ],
      [
        "**`H = 128..512+`**",
        "Thousands of silky smooth segments",
        "Complex vision/embedding classification",
        "Needs Dropout / L2 / Early Stop vs noise overfit"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Piecewise-Linear Polytope",
      "definition": "Curved/polygonal boundary built by stitching together H distinct ReLU half-plane hinges.",
      "relevance": "Explains visually how straight-line ReLU units approximate arbitrary smooth manifolds."
    },
    {
      "term": "Distributed Representation",
      "definition": "Encoding concepts across active/inactive activation combinations of multiple neurons rather than 1 unit per concept.",
      "relevance": "Unlocks exponential O(2^H) region expressivity with linear parameter cost."
    },
    {
      "term": "Co-Adaptation",
      "definition": "Hidden neurons relying tightly on brittle compensating errors of sibling units rather than learning standalone useful features.",
      "relevance": "Cured effectively by Dropout masking random hidden units during training."
    },
    {
      "term": "Hinge Knot Density",
      "definition": "Resolution of curve approximation proportional to number of ReLU activation transition lines w_k^T x + b_k = 0.",
      "relevance": "Directly links hidden width H to regression curve smoothness (e.g. fitting sin(x))."
    }
  ],
  "studioMode": "polytope",
  "formulas": [
    {
      "name": "Single-Hidden-Layer ReLU Basis Expansion (`H` Adjustable Hinge Splines)",
      "equation": "f_MLP(x) = sum_{k=1}^H v_k * max(0, w_k^T x + b_k) + b_out     |     2D Piecewise Regions <= 1 + H + H*(H-1)/2",
      "note": "With just **`H = 16`** hidden neurons in 2D (`D=2`), hyperplane arrangements already slice space into **`137` distinct linear pieces**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Fitting Non-Linear `sin(x)` Curve Across Hidden Widths `H = 2 -> 6 -> 32` (`Piecewise Refinement`)",
      "title": "Watching Prediction MSE Plunge `100x+` (`0.22 -> 0.015 -> 0.0005`) as Hidden Neurons Increase!",
      "detail": "Approximating exact continuous wave `y = sin(x)` on `[-pi, +pi]` with 1-hidden-layer ReLU MLPs: `H = 2` draws a rigid `2`-kink tent leaving massive error (`MSE > 0.15`), `H = 6` fits rough trapezoidal polygon (`MSE ~ 0.015`), and **`H = 32` traces every curve smoothly (`MSE < 0.002`)**!",
      "outcome": "Visually demonstrates piecewise-linear hinge resolution governed directly by width H."
    }
  ],
  "pitfalls": [
    "Expecting **`H = 2` minimal XOR solution** to converge on EVERY random initial seed (`10–30%` of seeds land trapped on 2-unit saddle corners—use `H = 4..8` cleanly for 100% reliability!).",
    "Assuming **doubling `H` when `2` identical sibling neurons start identically (`W[:,0] == W[:,1]`) helps** (`zero extra capacity until broken randomly!` ).",
    "Leaving **`H = 1024` totally unregularized** on `N = 100` samples (`overfits training noise linearly!` )."
  ],
  "bestPractices": [
    "Size hidden width generously enough (`e.g. H >= 8..32` on non-linear tasks) paired cleanly with L2/Dropout rather than starving on `H = 2` minimal seeds.",
    "Always verify active neuron health (`dead ReLU fraction < 20%`).",
    "Add Dropout (`0.2..0.5`) across wide hidden layers whenever validation loss diverges above training."
  ],
  "hintPrompt": "Using Zaslavsky's exact hyperplane arrangement count in `2D` (`R_2(H) = 1 + H + H*(H-1)/2`), a tiny **`H = 2`** layer cuts 2D space into at most `4` regions (`enough for XOR`!). How many distinct linear regions can **`H = 10`** hidden ReLU neurons carve inside a 2D plane simultaneously?",
  "diagnosticQuestions": [
    {
      "id": "mlp3_q1",
      "scenario": "How do 16 linear-sum ReLU hidden neurons inside ONE layer manage to fit a smooth non-linear sine wave sin(x)?",
      "options": [
        {
          "label": "A",
          "text": "Each neuron computes trigonometric Taylor series natively"
        },
        {
          "label": "B",
          "text": "Each neuron places a ReLU hinge crease max(0, w_k*x + b_k) at a shifted input location; summing 16 weighted hinges stitches a crisp piecewise curve!"
        },
        {
          "label": "C",
          "text": "Output layer removes linearities"
        },
        {
          "label": "D",
          "text": "They iterate gradient descent infinitely"
        }
      ],
      "correct": "B",
      "explanation": "Superposition of shifted positive/negative ReLU hinges approximates any smooth curve cleanly like spline basis functions."
    },
    {
      "id": "mlp3_q2",
      "scenario": "Why does adding Dropout (`p = 0.3`) across a wide 256-neuron hidden layer improve generalization?",
      "options": [
        {
          "label": "A",
          "text": "It triples layer width cleanly"
        },
        {
          "label": "B",
          "text": "It prevents Co-Adaptation by forcing random subsets of hidden neurons to extract independent predictive features rather than leaning on brittle twins!"
        },
        {
          "label": "C",
          "text": "It disables ReLU derivatives"
        },
        {
          "label": "D",
          "text": "It fixes unscaled Input data"
        }
      ],
      "correct": "B",
      "explanation": "Stochastic hidden masking encourages redundant distributed representations that resist noisy overfitting."
    }
  ],
  "teacherNote": "Prove BOTH quantitative width effects inside `Topic 3 Lab`: **(1) Exact Piecewise `sin(x)` Error Collapse (`H = 2 -> H = 6 -> H = 32` slashing MSE `> 50x`)**, AND **(2) Minimal Reliable XOR Width (`H = 4` hitting `100%` cleanly vs `H = 1` linear ceiling)**!"
};

export default function Topic3() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="multiple_hidden_neurons_spline_sine_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
