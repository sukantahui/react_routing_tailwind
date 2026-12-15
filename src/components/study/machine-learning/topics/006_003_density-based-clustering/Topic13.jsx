import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic13_files/worked_example_2_simple_dbscan_clustering_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import { questions } from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 2: Simple DBSCAN clustering",
  "badgeCategory": "Worked Walkthrough 2 • Complete Multi-Cluster BFS Queue Trace, Noise & Cluster Count",
  "heroSummary": "Execute **Worked Example 2** completely from raw coordinates (`10 points`, `ε = 1.6`, `MinPts = 3`) through full **Queue-by-Queue DBSCAN Execution**: seeding **Cluster 0**, rescuing a provisional Noise vertex into Border, rejecting a lone outlier (`-1`), seeding **Cluster 1**, and verifying final cluster labels!",
  "kpis": [
    {
      "label": "Inputs",
      "value": "10 Points (eps=1.6)",
      "sub": "MinPts = 3 (self inclusive)"
    },
    {
      "label": "Trace Style",
      "value": "Queue BFS Trace",
      "sub": "Outer Scan + Inner Queue"
    },
    {
      "label": "Clusters Found",
      "value": "K = 2 Clusters",
      "sub": "Plus explicit -1 Outliers"
    },
    {
      "label": "Verification",
      "value": "Full State Audit",
      "sub": "Core, Border, Noise confirmed"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Trace Runs Across All 10 Points in Worked Example 2?",
      "body": "Unlike Worked Example 1 (`classifying point roles alone`), Worked Example 2 tracks **exact Queue Evolution & Cluster ID Assignment** step by step: watching point `A` start provisional `-1` (`Border scanned before Core!`), watching `B` seed **Cluster 0** and rescue `A` cleanly, flagging `F` as Noise (`-1`), then seeing `G` launch **Cluster 1**!",
      "bulletPoints": [
        "Traces `UNVISITED (-2) -> Temp -1 -> Rescued Border (0)` live",
        "Shows `cid` strictly incrementing `0 -> 1` ONLY after Cluster 0 BFS drains",
        "Reconciles final labels cleanly: `len(set(labels) - {-1}) = 2`"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Scanning an Early Border (`A`) Before Core (`B`) Tests Algorithm Understanding",
      "body": "Many learners mistakenly assume scanning `A` (`count=2 < 3 -> -1`) permanently locks `A` out of Cluster 0! Tracing Worked Example 2 proves how `B`'s BFS checks **`elif state == -1`** cleanly converting `A` into a Cluster `0` Border leaf!",
      "bulletPoints": [
        "Demonstrates why BFS rescues provisional `-1` yet skips expanding `A` onward",
        "Demonstrates why `G..J` discover **Cluster 1** cleanly independent of Cluster 0",
        "Reproduces identical Core clusters across any shuffled row ordering!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Step-by-Step Hand & Code Trace Table Organizes Cleanly",
      "body": "Maintain 4 compact columns on paper: **Event (`Outer / Pop`)** | **Node Checked** | **`|N_ε|` / Core?** | **Queue `Q` & Updated Labels** — finishing an unambiguous deterministic 10-point trace in ~2 minutes!"
    },
    {
      "tag": "WHEN",
      "heading": "When Worked Example 2 Transitions Into Production Pipelines",
      "body": "Replace hand `D2` tables with `Pipeline([('scale', RobustScaler()), ('db', DBSCAN(eps=..., min_samples=...))])`, inspecting `labels_`, `% Noise`, and Core counts cleanly!"
    }
  ],
  "metaphors": [
    {
      "title": "Tracing Two Separate Neighborhood Snowballs Rolling Across Town",
      "text": "Early Scout drops a temporary `-1` tag at `A`'s outer porch -> Core `B` fires Cluster `0` snowball rolling across `{B, C, D}` and sweeping `A` onto Cluster 0's edge (`halting!`) -> Later Core `G` starts Cluster `1` across the river!"
    },
    {
      "title": "Check-Off Ledger (`Queue Q`) Guaranteeing Zero Infinite Loops",
      "text": "Marking `state[u] = cid` immediately upon assignment ensures busy neighborhoods never re-visit already clustered friends."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Step-by-Step Trace Log (`10 Points`, `ε=1.6, MinPts=3`)",
    "headers": [
      "Scan / Pop Step",
      "Vertex",
      "`|N_ε|`",
      "Action & State Update"
    ],
    "rows": [
      [
        "Outer #1",
        "`A(0.5, 4.4)`",
        "`2 < 3`",
        "Temp **`-1 Noise`** (Border visited before nearby Cores!)"
      ],
      [
        "Outer #2",
        "`B(2.0, 4.5)`",
        "`4 >= 3`",
        "**SEED Cluster `0`!** Push neighbors `{A, C, D}` into Queue `Q`"
      ],
      [
        "BFS Pop `A`",
        "`A` (`was -1!`)",
        "skip",
        "**RESCUED to Cluster `0` Border** cleanly (does NOT expand!)"
      ],
      [
        "BFS Pop `C, D, E`",
        "`C, D` Core; `E` Core/Border",
        "`>=3`",
        "Expands `{B, C, D, E}` -> Queue empties (`Cluster 0 = {A, B, C, D, E}`!)"
      ],
      [
        "Outer `#6`",
        "`F(5.2, 1.5)`",
        "`1 < 3`",
        "Stays **`-1 Noise`** cleanly (isolated outlier!)"
      ],
      [
        "Outer `#7..#10`",
        "`G..J` near `(7.5, 6.2)`",
        "`>=3`",
        "**SEED Cluster `1`!** Expands `{G, H, I, J}` -> Final `K = 2 Clusters, 1 Noise (-1)`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Provisional `-1` Overwrite",
      "definition": "Flipping a Border vertex cleanly from early provisional `-1` into its reaching Core's cluster label inside BFS.",
      "relevance": "Fixes premature edge marking cleanly."
    },
    {
      "term": "Queue Drain Boundary",
      "definition": "Completion of BFS queue (`len(Q) == 0`), marking full maximal closure of Cluster `cid` before scanning continues.",
      "relevance": "Determines exact moment `cid += 1` runs."
    },
    {
      "term": "Cluster Cardinality Check",
      "definition": "Verifying every discovered cluster (`>= 0`) sums nicely alongside `-1` counts to `N` total input rows.",
      "relevance": "Sanity accounts 100% of points cleanly."
    },
    {
      "term": "Order-Flipped Verification",
      "definition": "Re-running identical BFS trace in reversed order confirming Core groups stay identically partitioned (`ARI = 1.0`).",
      "relevance": "Proves deterministic correctness."
    }
  ],
  "studioMode": "expansion",
  "formulas": [
    {
      "name": "Full Partition Accounting Check",
      "equation": "sum_c |Cluster_c|  +  |Noise (-1)|  ==  N_total   (Zero unvisited -2 leftover!)",
      "note": "Assert no vertex remains in initial UNVISITED (-2) state post-clustering!"
    },
    {
      "name": "True Cluster Count",
      "equation": "K_found = len( set(labels) - {-1} )   (here {0, 1} -> 2 Clusters!)",
      "note": "Separates discovered groups cleanly from anomaly sentinel `-1`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Worked Example 2 Full Trace",
      "title": "Pure-NumPy BFS Matched Canonical Ester-1996 Semantics Bit-for-Bit",
      "detail": "Point `A` placed deliberately at index `0` (`outer Border before Core B at index 1`) verified provisional `-1 -> 0` rescue explicitly.",
      "outcome": "Produced `Cluster 0 = [A,B,C,D,E]`, `Cluster 1 = [G,H,I,J]`, `Noise = [F]` (`0 unvisited`)."
    },
    {
      "domain": "Reversed Scan Check",
      "title": "Reversing Point Input Order Kept Identical Two Clusters (`100% Agreement`)",
      "detail": "No Border point bridged both clusters across the wide river gap (`dist > 1.6`).",
      "outcome": "Even full `ARI` including Border `A` hit `1.000` identically!"
    }
  ],
  "pitfalls": [
    "Leaving `A` stuck at `-1` because Outer #1 marked it `-1` before `B` ran (`forgetting Noise->Border rescue branch!`).",
    "Incrementing `cid += 1` inside inner BFS instead of strictly once after Queue empties.",
    "Reporting `K = 3` (`counting -1 Noise as Cluster 3`)."
  ],
  "bestPractices": [
    "Trace Worked Example 2 cleanly column-by-column tracking Queue `Q` explicitly.",
    "Assert zero remaining `-2` (`UNVISITED`) entries at exit.",
    "Verify Core indices & exact cluster memberships match cleanly when row order reverses."
  ],
  "hintPrompt": "Step through Cluster Expansion Studio (`Step 0 -> Step 3`) and execute `worked_example_2_simple_dbscan_clustering_lab.py` watching the exact live Queue & Rescue trace across all 10 points!",
  "diagnosticQuestions": [
    {
      "id": "db13_d1",
      "scenario": "During Worked Example 2, `A` (`Border`) sits at Index `0`, and `B` (`Core`) sits at Index `1`. After Outer Loop processes `A` (`|N|=2 -> -1`), what happens at Index `1`?",
      "options": [
        {
          "label": "A",
          "text": "`B` seeds **Cluster `0`**, enqueues `{A, C, D}`, pops `A` from `Q`, and **upgrades `A` from `-1` -> Cluster `0`** (`without expanding A!`)."
        },
        {
          "label": "B",
          "text": "`B` leaves `A` permanently `-1` and starts Cluster `0` without `A`"
        },
        {
          "label": "C",
          "text": "`B` starts Cluster `1` because Cluster `0` was reserved for `A`"
        },
        {
          "label": "D",
          "text": "`A` immediately expands its own empty queue"
        }
      ],
      "correct": "A",
      "explanation": "Cluster `cid` starts at `0` on the first verified Core (`B`), and `B`'s BFS rescues `A` smoothly into Cluster `0`!"
    },
    {
      "id": "db13_d2",
      "scenario": "Why does `cid` NOT increment when Outer Loop checks isolated outlier `F` (`|N|=1 < 3`) cleanly between Cluster `0` and Cluster `1`?",
      "options": [
        {
          "label": "A",
          "text": "Because `F` fails Core quorum -> labeled `-1` and skipped (`only genuine Core-seeded BFS expansions consume and increment Cluster IDs!`)."
        },
        {
          "label": "B",
          "text": "Because `F` takes ID `-2` instead"
        },
        {
          "label": "C",
          "text": "Because `K` stays fixed at 2 beforehand"
        },
        {
          "label": "D",
          "text": "Because `F` waits until Cluster 1 finishes"
        }
      ],
      "correct": "A",
      "explanation": "Cluster IDs count strictly actual discovered dense components (`0, 1, ...`), leaving gaps never skipped by Noise!"
    }
  ],
  "labFileName": "worked_example_2_simple_dbscan_clustering_lab.py",
  "teacherNote": "Notice in Worked Example 2 why placing Border `A` BEFORE Core `B` at row index `0` is the ultimate software unit test for any DBSCAN implementation: it verifies `provisional -1 rescue` AND `zero skipped cluster IDs (0, 1)` cleanly!"
};

export default function Topic13() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
