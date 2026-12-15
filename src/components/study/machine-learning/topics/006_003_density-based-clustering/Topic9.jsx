import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic9_files/dbscan_algorithm_workflow_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "DBSCAN algorithm workflow",
  "badgeCategory": "Algorithmic Trace • Step-by-Step Pseudocode, BFS Queue Lifecycle & Complexity",
  "heroSummary": "Mastering the **DBSCAN Algorithm Workflow** eliminates confusion during tracing and coding: iterate unvisited points -> `RegionQuery(p, ε)` -> tag `< MinPts` provisionally **`-1 Noise`** -> otherwise start `Cluster C` expanding **strictly Core queues (`FIFO BFS`)** while upgrading visited provisional `-1` vertices cleanly to Border!",
  "kpis": [
    {
      "label": "Data States",
      "value": "UNVIS / -1 / C_id",
      "sub": "Clean 3-state vertex lifecycle"
    },
    {
      "label": "Expansion",
      "value": "Queue strictly Cores",
      "sub": "Borders set CID, zero push!"
    },
    {
      "label": "Time (Indexed)",
      "value": "O(N log N)",
      "sub": "KD/Ball-Tree range queries"
    },
    {
      "label": "Time (Brute)",
      "value": "O(N^2)",
      "sub": "High-D or precomputed N x N"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Exact 12-Line Algorithm Powers Canonical DBSCAN?",
      "body": "Initialize all `labels = UNVISITED`, `cid = 0`. Loop `p` in `0..N-1`: if `labels[p] != UNVISITED`, skip; else query `N = RangeQuery(p, ε)`. If `|N| < MinPts`, mark `labels[p] = NOISE (-1)` and continue (`may flip later!`). Otherwise set `labels[p] = cid`, seed queue `Q = N \\ {p}`, pop `q` while non-empty: if `labels[q] == NOISE` flip `labels[q] = cid` (Border!); if `labels[q] == UNVISITED`, set `labels[q] = cid`, query `N_q`, and **if `|N_q| >= MinPts` append `N_q` onto `Q`**!",
      "bulletPoints": [
        "Every point's `RangeQuery` runs AT MOST ONCE (`avoiding infinite re-queuing loops!`)",
        "Notice critical branch: check `if labels[q] == NOISE` -> upgrade to `cid` cleanly WITHOUT expanding `q` (`q` already proved `< MinPts` earlier!)",
        "Increment `cid += 1` ONLY after `Q` drains completely!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Tracking `UNVISITED` vs Provisional `NOISE (-1)` Cleanly Prevents Infinite Loops & Missed Borders",
      "body": "Two bugs destroy naive student implementations: 1) Pushing neighbors onto `Q` unconditionally even if `|N_q| < MinPts` (`breaks border non-expansion!`) or re-querying visited vertices infinitely (`infinite loop!`); 2) Refusing to overwrite earlier `labels[q] == NOISE (-1)` when a later Core reaches `q` (`falsely leaves Border points labeled -1!`)",
      "bulletPoints": [
        "Line `if labels[q] == NOISE: labels[q] = cid` rescues mis-scanned Borders cleanly",
        "Line `if labels[q] == UNVISITED:` guards single RangeQuery per vertex (`O(N)` queries total!)",
        "Queue deduplication (`set / seen check`) keeps memory crisp on dense blobs"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Runtime Complexity Scales (`KD-Tree O(N log N)` vs Brute `O(N^2)`)",
      "body": "Exact workflow runs `N` total `RangeQuery` calls (1 per vertex!): with low-D spatial KD-Tree/Ball-Tree indexing (`1 query ~ O(log N)`), runtime stays `O(N log N)`; on brute high-D (`d > 25`) or precomputed matrices, runtime becomes `O(N^2)`."
    },
    {
      "tag": "WHEN",
      "heading": "When Precomputed Vectorized Neighbor Masks Beat Sequential Python Tree Queries",
      "body": "For moderate interactive datasets (`N <= 5,000`), vectorized NumPy distance broadcast (`np.where(D[i] <= eps)`) finishes all `RangeQuery` calls in milliseconds ahead of BFS, vastly outperforming pure-Python per-point Euclidean loops!"
    }
  ],
  "metaphors": [
    {
      "title": "Snowball Avalanche Picking Up Crowd Hubs Only",
      "text": "Scout checks vertex `p`; sparse cabins get temporary `'Solo'` tags (`can still join later!`). Once Scout hits a busy town hub (`Core`), BFS rolls across town absorbing nearby cabins cleanly while ignoring non-hub expansion paths!"
    },
    {
      "title": "Single Stamp Card Guarantees Once-Per-Person Check",
      "text": "`if labels[q] == UNVISITED` ensures nobody queues their phonebook twice (`preventing cyclic gridlocked loops inside dense balls`)."
    }
  ],
  "comparisonTable": {
    "title": "DBSCAN Vertex State Transitions During Execution",
    "headers": [
      "Current State",
      "Action When Scanned in Outer Loop",
      "Action When Popped Inside Core's BFS Queue `Q`"
    ],
    "rows": [
      [
        "`UNVISITED (-2)`",
        "Query `N(p)`: `<MinPts` -> `NOISE (-1)`; `>=MinPts` -> seed `cid` & push `N(p)`",
        "Set `cid`; query `N(q)`; if `>=MinPts` push unvisited/noise neighbors cleanly!"
      ],
      [
        "`NOISE (-1)`",
        "**Skip** (already tested `< MinPts` earlier)",
        "**Rescue to Border (`cid`)**; DO NOT query or push (`already < MinPts`!)"
      ],
      [
        "Assigned (`>= 0`)",
        "**Skip** (already belongs to a cluster)",
        "**Skip** (already claimed cleanly; stops border hopping!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "`RegionQuery(p, ε)`",
      "definition": "Spatial range search returning indices of all points lying within `dist <= ε` of vertex `p`.",
      "relevance": "Sole geometric primitive inside DBSCAN."
    },
    {
      "term": "Outer Scan vs Inner BFS",
      "definition": "Outer loop seeds new clusters from Cores; Inner BFS queue grows connected dense Core closure completely.",
      "relevance": "Two clean nested control phases."
    },
    {
      "term": "Provisional Noise Rescue",
      "definition": "Flipping `labels[q]` cleanly from `-1 -> cid` inside BFS without expanding `q` onward.",
      "relevance": "Fixes row-order Border bugs."
    },
    {
      "term": "Single-Query Invariant",
      "definition": "Condition guaranteeing `RegionQuery(v)` runs at most ONCE per dataset point (`bounding time cleanly`).",
      "relevance": "Stops O(N^3) blowups."
    }
  ],
  "studioMode": "expansion",
  "formulas": [
    {
      "name": "Total Algorithm Time Complexity",
      "equation": "T(N) = N * T_RangeQuery(N)   ==>   O(N log N) [KD-Tree]  |  O(N^2) [Brute / High-D]",
      "note": "Memory sits O(N) for tree queries vs O(N^2) if explicitly storing full D matrix!"
    },
    {
      "name": "FIFO BFS Queue State Safety",
      "equation": "On pop u:  if label[u] == NOISE -> label[u]=cid;   elif label[u] == UNVIS -> label[u]=cid + expand if Core!",
      "note": "Two exact `if/elif` branches implement Ester et al. 1996 flawlessly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Naive Implementation Bug Catch",
      "title": "Missing `elif UNVISITED` Guard Crashed Student Queue With `50x` Duplicates",
      "detail": "Without tracking `in_queue / visited`, a tight 40-point cluster re-appended mutual neighbors exponentially into Python lists.",
      "outcome": "Adding strict state checks cut runtime from 12 seconds down to 0.004 seconds!"
    },
    {
      "domain": "Memory Optimization (`N=60,000`)",
      "title": "Replacing Explicit `N x N` Matrix With Indexed `radius_neighbors` Slashed RAM 99%",
      "detail": "Dense matrix threw `MemoryError (28.8 GB)` on 16GB machine; BallTree spatial queries used `< 250 MB`.",
      "outcome": "Ran cleanly end-to-end without memory swap."
    }
  ],
  "pitfalls": [
    "Refusing to convert `labels[q] == -1 (NOISE)` into Cluster `cid` when reached by a later Core's BFS (`breaks Borders scanned early!`).",
    "Expanding neighbors of `q` inside BFS WITHOUT checking `if len(N_q) >= MinPts` (`expands Borders illegally!`).",
    "Running `RegionQuery` twice unnecessarily or looping infinitely on already-clustered vertices."
  ],
  "bestPractices": [
    "Maintain exact 3 integer states cleanly: `-2 UNVISITED`, `-1 NOISE`, `>= 0 Cluster ID`.",
    "Pre-deduplicate or guard queue pushes so dense neighborhoods aren't re-scanned repeatedly.",
    "Verify `self` stays included inside every `RegionQuery` count."
  ],
  "hintPrompt": "Trace `Step 0 -> Step 3` inside Cluster Expansion Studio below and execute Topic 9's step-by-step **Verbose Queue Trace Lab** logging every Core Seed, BFS Pop, Border Rescue, & Noise assignment!",
  "diagnosticQuestions": [
    {
      "id": "db9_d1",
      "scenario": "In Ester-1996 DBSCAN pseudocode, Point `X` was scanned FIRST in outer loop (`< MinPts -> marked -1`). Later, Core `Y` pops in BFS and finds `X in N_ε(Y)`. Exact workflow step?",
      "options": [
        {
          "label": "A",
          "text": "Overwrite `labels[X] = cluster_id(Y)` cleanly (**rescued as Border Point**), and **DO NOT** query/expand `X`'s neighbors!"
        },
        {
          "label": "B",
          "text": "Keep `labels[X] = -1` permanently because outer loop visited it first"
        },
        {
          "label": "C",
          "text": "Push `X`'s neighbors into BFS queue too"
        },
        {
          "label": "D",
          "text": "Assign `X` a brand-new Cluster ID"
        }
      ],
      "correct": "A",
      "explanation": "Provisional `-1` flips cleanly to Cluster `cid` as a terminal Border leaf without querying or expanding `X`."
    },
    {
      "id": "db9_d2",
      "scenario": "How many times does `RangeQuery(v, ε)` execute per vertex `v` in a properly coded DBSCAN workflow?",
      "options": [
        {
          "label": "A",
          "text": "**At most ONCE per vertex** (`O(N)` total range queries across entire algorithm!)"
        },
        {
          "label": "B",
          "text": "Up to `MinPts` times per vertex"
        },
        {
          "label": "C",
          "text": "`K` times (once per cluster)"
        },
        {
          "label": "D",
          "text": "`O(N^2)` times per vertex"
        }
      ],
      "correct": "A",
      "explanation": "Marking vertices visited immediately prevents redundant range scans, keeping total range calls strictly <= N."
    }
  ],
  "labFileName": "dbscan_algorithm_workflow_lab.py",
  "teacherNote": "Write DBSCAN cleanly in 3 states (`-2 UNVISITED`, `-1 NOISE`, `>= 0 CLUSTER`) and remember one golden branch: when popping `u` off the BFS queue, `NOISE -> Cluster` (stop!); `UNVISITED -> Cluster` (and expand IFF `|N(u)| >= MinPts`)!"
};

export default function Topic9() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
