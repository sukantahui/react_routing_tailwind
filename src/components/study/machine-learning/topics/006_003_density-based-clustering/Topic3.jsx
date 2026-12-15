import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic3_files/minpts_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "MinPts",
  "badgeCategory": "Hyperparameter 2 • Noise Smoothing Threshold, Dimensional Rule `>= d+1` & Bridge Blocking",
  "heroSummary": "**MinPts (`min_samples`)** sets the minimum local crowd count (`including the point itself`) required to elevate a vertex from Border/Noise to a **Core Expander**—acting as DBSCAN's **noise-smoothing shield** (`blocking 1-point bridges`) using **`MinPts >= d + 1` (or `2 × d` on noisy data)**!",
  "kpis": [
    {
      "label": "Min Heuristic",
      "value": ">= d + 1 (or 2*d)",
      "sub": "Scales cleanly with dimensions d"
    },
    {
      "label": "Floor Minimum",
      "value": "Always >= 3",
      "sub": "1 & 2 degenerate to chains!"
    },
    {
      "label": "Primary Job",
      "value": "Block Thin Bridges",
      "sub": "Rejects sparse 1-pt noise chains"
    },
    {
      "label": "Robustness",
      "value": "Smooths Clusters",
      "sub": "Higher MinPts ignores small noise"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does `MinPts` Govern Inside DBSCAN & Why Never Set It to `1` or `2`?",
      "body": "`MinPts` (`min_samples` in scikit-learn) sets the density bar `|N_ε(p)| >= MinPts` (`self included!`). Setting `MinPts = 1` turns EVERY lone anomaly into its own singleton cluster (`0% Noise`); `MinPts = 2` matches fragile **Single-Linkage** chains (`any two isolated twins become a cluster`). Therefore always set **`MinPts >= 3`**!",
      "bulletPoints": [
        "Classic Ester et al. rule for 2D data: `MinPts >= 4` cleanly balances noise rejection",
        "General rule for `d` dimensions (`Sander et al.`): **`MinPts >= 2 * d`** (minimum `d + 1`)",
        "Larger/noisier datasets (`N = 50,000`) want higher `MinPts` (`e.g. 10–30`) to stay smooth!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Higher `MinPts` Protects Clusters Against Noise Bridges (`Anti-Chaining`)",
      "body": "Imagine two cleanly dense cities connected by a lonely rural road of single spaced houses (`distance <= ε` apart). Under `MinPts = 2`, those lonely houses become Cores and fuse both cities together! Under **`MinPts = 5`**, single road houses fail `MinPts` cleanly -> **bridge severed, cities stay separate!**",
      "bulletPoints": [
        "Suppresses noisy 2–3 point stray accidental clusters cleanly",
        "Steadies Core boundaries across varying sampling noise",
        "Remember: raising `MinPts` shrinks Core count cleanly & pushes Border points outward toward Noise"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Domain Noise, Dimensionality (`d`), & `MinPts` Work Together",
      "body": "Start from **`MinPts = max(4, 2 * d)`** -> raise higher (`10–50`) if `N` is huge (`100k+`), data is noisy, or duplicate micro-bursts (`bots`) shouldn't form fake clusters -> re-plot **`(MinPts - 1)`-k-distance curve** afterward to re-calibrate `ε*` smoothly!"
    },
    {
      "tag": "WHEN",
      "heading": "When Small Meaningful Micro-Clusters Force Keeping `MinPts` Modest (`3–5`)",
      "body": "If detecting rare authentic small anomaly gangs (`e.g. tight 6-account fraud rings` out of 50,000 customers), setting `MinPts = 25` dissolves the real 6-account ring completely into `-1 Noise`! Keep `MinPts <= minimum valid cluster size`!"
    }
  ],
  "metaphors": [
    {
      "title": "Minimum Quorum Needed to Form an Official Town (`Blocking Footpaths`)",
      "text": "Two hikers walking through empty hills (`MinPts=2`) don't form a city; requiring a quorum of `5+ neighbors` prevents sparse country footpaths from merging two major cities!"
    },
    {
      "title": "Minimum Valid Group Size Floor",
      "text": "You can never discover a genuine 4-person gang if your algorithm demands `MinPts = 10` (`too strict erases real small clusters cleanly!`)."
    }
  ],
  "comparisonTable": {
    "title": "Effect of Increasing `MinPts` at Fixed Radius `ε`",
    "headers": [
      "`MinPts` Setting",
      "Vertex Shifts",
      "Bridge / Noise Impact"
    ],
    "rows": [
      [
        "`MinPts = 1` (`Invalid!`)",
        "100% Core Points, `0%` Noise",
        "Every lonely dot becomes a pointless 1-point cluster (`never use!`)"
      ],
      [
        "`MinPts = 2` (`Fragile`)",
        "Pairs (`2 pts`) seed clusters",
        "Vulnerable to 1-point outlier chains welding clusters (`like Single Linkage`)"
      ],
      [
        "`MinPts = d+1 .. 2*d` (`Optimal`)",
        "Stable Cores, thin edges stay Border",
        "Blocks thin noise chains cleanly while capturing curved shapes"
      ],
      [
        "`MinPts` Huge (`> 50` on small N)",
        "Cores shrink steeply; small clusters vanish",
        "Turns even genuine compact sub-clusters completely into `-1 Noise`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "`2 * d` Dimensional Rule",
      "definition": "Standard heuristic (`Sander et al.`) recommending `MinPts = 2 * num_features` on noisy multidimensional datasets (never below `d + 1`).",
      "relevance": "Scales density quorum as spaces expand."
    },
    {
      "term": "Chaining Bridge Blockade",
      "definition": "High enough `MinPts` disqualifying linear 1-point-wide stepping-stone trails from becoming Core expanders.",
      "relevance": "Prevents false cluster merging."
    },
    {
      "term": "Micro-Cluster Erasure",
      "definition": "Setting `MinPts` higher than smallest authentic group size cleanly turns valid small dense groups into `-1`.",
      "relevance": "Bounds `MinPts` from above!"
    },
    {
      "term": "Coupled `(MinPts, ε)` Shift",
      "definition": "Raising `MinPts` while holding `ε` constant makes density criteria stricter (`requiring widening ε* correspondingly on k-dist plot`).",
      "relevance": "Pick `MinPts` first, THEN solve `ε*`!"
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Sander Dimensional Quorum Heuristic",
      "equation": "MinPts >= d + 1   (Standard Noisy Tabular Heuristic: MinPts = 2 * d, always >= 4)",
      "note": "Select `MinPts` using domain scale & noise FIRST, then measure `(MinPts - 1)`-NN Knee for `eps`!"
    },
    {
      "name": "Monotonic Core Shrinking Law (Fixed `ε`)",
      "equation": "If MinPts_2 > MinPts_1  (at identical eps)  ==>  Cores(MinPts_2) ⊆ Cores(MinPts_1)",
      "note": "Raising MinPts can strictly turn existing Cores into Borders/Noise—never creating new Cores!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Anti-Chaining Airport vs Downtown GPS Clusters",
      "title": "Raising `MinPts = 2 -> 5` Severed Single Highway Taxi Bridge",
      "detail": "At `MinPts = 2`, 4 sparse taxis along an 8km expressway linked Downtown and Airport into Cluster 0 cleanly (`chaining`); setting `MinPts = 5` blocked the sparse highway!",
      "outcome": "Cleanly isolated Downtown Cluster 0, Airport Cluster 1, and flagged highway pings properly."
    },
    {
      "domain": "Duplicate Log Attack Protection",
      "title": "Raising `MinPts` Above Bot Burst Size Prevented Spurious Fake Clusters",
      "detail": "Identical 3-row retries created fake dense dots at `MinPts = 3`; raising `MinPts = 8` smoothed retries safely.",
      "outcome": "Recovered strictly authentic macroscopic user density groups."
    }
  ],
  "pitfalls": [
    "Setting `MinPts = 1` or `2`, stripping away DBSCAN's noise protection completely.",
    "Blindly using `MinPts = 2 * d` on `d = 50` when clusters only hold `20` points (`destroys all clusters!` -> reduce dimension `d` via PCA/Selection first!).",
    "Forgetting to re-adjust `ε` whenever you raise `MinPts` sharply."
  ],
  "bestPractices": [
    "Always set `MinPts` **BEFORE** solving the `(MinPts - 1)`-k-distance knee for `ε`.",
    "Verify `3 <= MinPts <= smallest_expected_real_cluster_size` (`often 4–10 on low-D`).",
    "Always test whether sparse 1-point bridges collapse clusters under lower `MinPts`."
  ],
  "hintPrompt": "Keep `ε = 1.6` inside Geometry Studio below and toggle **`MinPts` from `2` -> `3` -> `4` -> `5`**: watch point `E` shift cleanly and total Core count drop monotonically (`Cores_5 <= Cores_4 <= Cores_3`)!",
  "diagnosticQuestions": [
    {
      "id": "db3_d1",
      "scenario": "Why does choosing `MinPts = 2` destroy DBSCAN's primary advantage over Single-Linkage clustering cleanly across sparse noisy bridges?",
      "options": [
        {
          "label": "A",
          "text": "Every pair of stray points separated `<= ε` turns BOTH into Core expanders—chaining bridges across empty space identically to fragile single linkage!"
        },
        {
          "label": "B",
          "text": "Because `MinPts = 2` excludes self from neighborhood counts"
        },
        {
          "label": "C",
          "text": "Because `sklearn` crashes below 3"
        },
        {
          "label": "D",
          "text": "Because Border points turn into Cores at `2` automatically"
        }
      ],
      "correct": "A",
      "explanation": "Requiring `MinPts >= 3` (`typically >= d+1`) prevents 1-point-wide noisy trails from expanding chains."
    },
    {
      "id": "db3_d2",
      "scenario": "With `d = 6` scaled continuous columns and messy background telemetry (`min cluster ~ 25`), what principled starting `MinPts` picks best FIRST before plotting k-distances?",
      "options": [
        {
          "label": "A",
          "text": "`MinPts ≈ 12` (`2 * d`, cleanly >= `d + 1 = 7` and below `25` cluster floor!)"
        },
        {
          "label": "B",
          "text": "`MinPts = 1`"
        },
        {
          "label": "C",
          "text": "`MinPts = 100` (`above min cluster size!`)"
        },
        {
          "label": "D",
          "text": "`MinPts = 2`"
        }
      ],
      "correct": "A",
      "explanation": "Sander's `2*d` rule smooths noise reliably while staying well below minimum authentic group volume."
    }
  ],
  "labFileName": "minpts_lab.py",
  "teacherNote": "Always pick **`MinPts`** FIRST (`>= 3`, `~2*d` on noisy tabular data, yet `<=` smallest genuine group!), THEN find **`ε*`** on the `(MinPts - 1)`-k-distance knee—using `MinPts` to cleanly sever sparse noise bridges!"
};

export default function Topic3() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
