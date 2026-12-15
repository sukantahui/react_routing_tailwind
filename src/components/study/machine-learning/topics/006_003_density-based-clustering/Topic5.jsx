import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic5_files/border_point_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Border point",
  "badgeCategory": "Vertex Role 2 • Peripheral Reachability, Halting BFS & Scan-Order Tie-Break Nuance",
  "heroSummary": "A **Border Point** sits sparsely on a cluster's edge (`|N_ε(b)| < MinPts`), yet lies within `<= ε` of at least one **Core Point**. Border points join clusters strictly as **terminal leaves (`never expanding further!`)**—making them the **ONLY order-sensitive points** when straddling two clusters!",
  "kpis": [
    {
      "label": "Definition",
      "value": "< MinPts + Near Core",
      "sub": "Dense enough to join, too thin to grow"
    },
    {
      "label": "BFS Role",
      "value": "Terminal Leaf",
      "sub": "Absorbed, stops expansion!"
    },
    {
      "label": "Key Subtlety",
      "value": "Tie-Break Order",
      "sub": "First reaching Core wins Border"
    },
    {
      "label": "Lifecycle Risk",
      "value": "Downgrade to -1",
      "sub": "If eps drops / MinPts rises"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Formally Defines a DBSCAN Border Point?",
      "body": "Point `b` is a **Border Point** iff two conditions hold together: 1) `|N_ε(b)| < MinPts` (`fails Core quorum itself!`); 2) `∃ Core p` such that `dist(b, p) <= ε` (`directly density-reachable from a verified Core!`).",
      "bulletPoints": [
        "Cannot ever start (`seed`) a new cluster on its own",
        "Cannot propagate BFS queues (`prevents stepping-stone chaining across gaps!`)",
        "If initially flagged provisional `-1 Noise`, flips cleanly to cluster ID once reached by Core `p`"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Border Points Are Essential Yet Order-Sensitive Edge Cases",
      "body": "First, without Border absorption (`only Cores`), fuzzy cluster edges would look shredded into `-1 Noise`! Second, if Border `B` sits `<= ε` simultaneously from **Core C1 (Cluster 0)** and **Core C2 (Cluster 1)**, standard DBSCAN assigns `B` deterministically to **whichever Core expands into `B` first** (`only point type sensitive to CSV row order!`).",
      "bulletPoints": [
        "Two Borders connected via `<= ε` NEVER merge unless linked via a shared Core!",
        "Because Borders lie on sparse outskirts, slight parameter tightens push Borders straight into `-1`",
        "Explains why `DBSCAN` isn't 100.0% row-order invariant on shared-boundary Borders"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Standard DBSCAN vs Symmetric Variant (`DBSCAN*`) Handle Border Ties",
      "body": "Standard Ester-1996 / sklearn DBSCAN assigns shared Borders first-come-first-served (`never re-assigning after `labels[u] >= 0``); strict **`DBSCAN*` (Campello et al. 2013)** treats ALL non-Core points identically as Noise (`eliminating border ties cleanly -> foundation of HDBSCAN!`)."
    },
    {
      "tag": "WHEN",
      "heading": "When Border Ambiguity Matters Practically (`Assigning to Closest Core`)",
      "body": "Whenever crisp clean deterministic border assignment across shuffles matters (`reproducible production splits`), resolve tied Borders cleanly post-fit by assigning each Border explicitly to its **nearest Core's cluster** (`smallest dist(b, Core)`)."
    }
  ],
  "metaphors": [
    {
      "title": "Suburban Houses Just Outside City Limits (`Joining Metro Without Expanding Further`)",
      "text": "A quiet edge cottage lies within bus range (`<= ε`) of Downtown Core bus hubs, enjoying city membership (`Border`)—yet lacks density (`< MinPts`) to justify launching new suburban bus terminals (`no expansion!`)."
    },
    {
      "title": "Tied Border Between Two Neighboring Wi-Fi Routers",
      "text": "A laptop sitting identically within weak perimeter range of Router A and Router B stays locked to whichever router answered first (`order-dependent tie!`)."
    }
  ],
  "comparisonTable": {
    "title": "Border Points vs Core & Noise Points",
    "headers": [
      "Question",
      "Answer for Border Point `b`"
    ],
    "rows": [
      [
        "Can `b` link directly to another Border `b2` (`when no Core near b2`)?",
        "**NO!** Reachability stops cleanly at `b`—`b2` stays `-1 Noise`!"
      ],
      [
        "Can `b` merge two separate Cores `C1` & `C2` both within `<= ε` of `b`?",
        "**NO!** Because `b` isn't a Core, it NEVER chains `C1 <-> C2` together!"
      ],
      [
        "Can `b` flip Cluster ID if input CSV rows reverse?",
        "**YES** ONLY if `b` sits `<= ε` of Cores belonging to 2 DIFFERENT clusters!"
      ],
      [
        "How can Border order ties be eliminated cleanly post-fit?",
        "Re-assign Borders to **nearest Core (`argmin dist(b, c)`)** or use **`DBSCAN*`** (`all Borders -> -1`)."
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Terminal BFS Leaf",
      "definition": "Vertex absorbed into cluster neighborhood whose own `ε`-neighbors are NOT pushed onward into the BFS queue.",
      "relevance": "Stops border points bridging distinct groups."
    },
    {
      "term": "Shared Border Ambiguity",
      "definition": "Edge non-Core located `<= ε` simultaneously from Cores of two separate clusters (`first-visited Core wins`).",
      "relevance": "Sole source of scan-order variance in DBSCAN."
    },
    {
      "term": "Border-to-Border Cut",
      "definition": "Absence of transitive chaining between adjacent non-Core points (`b1 -> b2` is illegal).",
      "relevance": "Separates DBSCAN rigorously from single linkage."
    },
    {
      "term": "`DBSCAN*` (Campello 2013)",
      "definition": "Formal variant dropping Border points entirely (`every non-Core becomes -1 Noise`), guaranteeing strict row-order determinism.",
      "relevance": "Mathematical foundation of HDBSCAN."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Formal Border Vertex Predicate",
      "equation": "IsBorder(b)  <==>  |N_eps(b)| < MinPts   AND   ∃ c in Cores : dist(b, c) <= eps",
      "note": "Note asymmetry: c reaches b directly, yet b CANNOT directly density-reach c back!"
    },
    {
      "name": "Order-Invariant Border Tie-Break (Optional Post-Pass)",
      "equation": "Cluster(b) = Cluster( argmin_{c in Cores, dist(b,c)<=eps} dist(b, c) )",
      "note": "Breaks shared-boundary ties uniquely using Euclidean closeness (`eliminating row-order dependence!`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Exam Classic Trap (`C1 -- B -- C2`)",
      "title": "Why Border Bridge `B` Never Merges Cluster 1 and Cluster 2!",
      "detail": "Left Core C1 (`dist=0.9`), Right Core C2 (`dist=0.9`), while C1-to-C2 sits `1.8 > ε=1.0`: students often think `B` fuses both clusters!",
      "outcome": "`B` fails `MinPts=4` (`|N_ε(B)| = 3`), joins strictly whichever Core visits first, and **C1 & C2 stay SEPARATE!**"
    },
    {
      "domain": "Post-Hoc Closest-Core Normalization",
      "title": "Stabilizing Edge Customer Assignments Across Weekly Batches",
      "detail": "Shuffled database exports caused 2% boundary accounts to jump between adjacent RFM clusters.",
      "outcome": "Closest-Core tie-breaking made 100% of Border predictions completely scan-order deterministic."
    }
  ],
  "pitfalls": [
    "Thinking a Border point sitting between Cluster 0 and Cluster 1 **merges both clusters together** (`FALSE — ONLY a Core merges clusters!`).",
    "Assuming Border `b1` can absorb neighbor `b2` (`dist <= ε`) when `b2` has zero nearby Cores (`b2 stays -1 Noise!`).",
    "Believing DBSCAN is 100% invariant to input ordering across ALL points (`only Core clusters stay invariant; shared Borders depend on scan order`)."
  ],
  "bestPractices": [
    "Always trace **`is_core`** strictly BEFORE queuing neighbor expansions in BFS.",
    "Resolve shared Borders via **Nearest Core** whenever deterministic reproducibility matters across re-ordered datasets.",
    "Double-check `|N_ε(b)|` includes `b` itself so true 3-neighbor points aren't mislabeled Border under `MinPts=3`!"
  ],
  "hintPrompt": "Click amber Border Point **`E`** inside Geometry Studio (`ε = 1.6, MinPts = 3`)—see `|N_ε(E)| = 2 < 3` yet `C` sits inside `ε`, proving why `E` joins Cluster 1 without expanding!",
  "diagnosticQuestions": [
    {
      "id": "db5_d1",
      "scenario": "With `ε = 1.0, MinPts = 4`, Cluster 0's Core `C0` and Cluster 1's Core `C1` sit `1.8` apart. Point `B` sits exactly `0.9` from `C0` and `0.9` from `C1` (`zero other neighbors`, so `|N_ε(B)| = 3 < 4`). Outcome?",
      "options": [
        {
          "label": "A",
          "text": "Cluster 0 and Cluster 1 **remain SEPARATE (`B` is a Border Point!)**; `B` joins strictly whichever cluster (`0` or `1`) visits `B` first!"
        },
        {
          "label": "B",
          "text": "`B` bridges and merges Cluster 0 & Cluster 1 cleanly into ONE cluster"
        },
        {
          "label": "C",
          "text": "`B` becomes `Noise (-1)` unconditionally"
        },
        {
          "label": "D",
          "text": "`B` creates a third Cluster `2`"
        }
      ],
      "correct": "A",
      "explanation": "Since `|N_ε(B)| = 3 < 4`, `B` is NOT a Core point—so it cannot merge C0 and C1, joining first-reaching Core only!"
    },
    {
      "id": "db5_d2",
      "scenario": "If Border `B` (`in Cluster 0`) has an uncrowded point `X` at `0.7 <= ε` away (`with zero Cores near X`), what label does `X` receive?",
      "options": [
        {
          "label": "A",
          "text": "**`Noise (-1)`**: Border point `B` stops expansion cleanly and cannot adopt `X`!"
        },
        {
          "label": "B",
          "text": "Cluster 0 cleanly via Border-to-X reachability"
        },
        {
          "label": "C",
          "text": "Cluster 1"
        },
        {
          "label": "D",
          "text": "Core point automatically"
        }
      ],
      "correct": "A",
      "explanation": "Reachability edges extend strictly FROM Cores—never outward from Border points."
    }
  ],
  "labFileName": "border_point_lab.py",
  "teacherNote": "Border points carry DBSCAN's trickiest exam & interview nuances: 1) They join clusters WITHOUT expanding BFS (`cannot bridge 2 clusters or chain outward to isolated X!`); 2) They are the SOLE reason row order can ever shift a single DBSCAN label!"
};

export default function Topic5() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
