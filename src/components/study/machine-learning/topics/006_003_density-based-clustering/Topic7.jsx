import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic7_files/cluster_formation_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Cluster formation",
  "badgeCategory": "Graph Connectivity • Direct/Transitive Reachability, Density-Connectedness & Merging",
  "heroSummary": "**Cluster Formation** builds maximal connected islands inductively: starting strictly at an unvisited **Core `p`**, chaining **Density-Reachable Core hops** endlessly around curved paths (`symmetric Core links`), absorbing reachable **Border leaves**, and halting wherever density drops below `MinPts`!",
  "kpis": [
    {
      "label": "Relation 1",
      "value": "Directly Reachable",
      "sub": "Core p -> neighbor q (<= eps)"
    },
    {
      "label": "Relation 2",
      "value": "Density-Reachable",
      "sub": "Chain of Core hops p ~> q"
    },
    {
      "label": "Relation 3",
      "value": "Density-Connected",
      "sub": "p & q share ancestor Core o"
    },
    {
      "label": "Maximality",
      "value": "Maximal Closure",
      "sub": "Never cuts between touching Cores"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Are the Three Formal Relations Building Every DBSCAN Cluster?",
      "body": "Ester et al. define clusters using three nested relations: 1) **Directly Density-Reachable**: `q in N_ε(p)` where `p` is Core (`asymmetric if q is Border!`); 2) **Density-Reachable**: chain `p1 -> p2 -> ... -> pk` where every intermediate vertex `p1..pk-1` is Core; 3) **Density-Connected**: `p` and `q` share a Core ancestor `o` density-reaching both (`symmetric equivalence!`).",
      "bulletPoints": [
        "Maximality Rule: any point density-reachable from a cluster member joins that cluster cleanly",
        "Connectivity Rule: every pair `(p, q)` inside cluster `C` is mutually density-connected",
        "Border points sit cleanly at chain tips (`zero onward reach edges`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why These Three Exact Relations Guarantee Arbitrary Curved Shapes Without Chaining",
      "body": "Transitive Core-hop chaining lets a dense snake, spiral, or crescent span unlimited length (`100 * ε`) cleanly while empty valleys `> ε` separate islands cleanly—AND forbidding Border points from forwarding hops kills sparse single-point outlier bridges!",
      "bulletPoints": [
        "Explains formally how two far-apart Borders `b1` (`east tip`) and `b2` (`west tip`) belong to the SAME crescent via central Cores",
        "Prevents disconnected fragmented patches inside a continuous uniform cluster",
        "Proves determinism of Core cluster interiors mathematically"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Connected Core Components + Border Attachment Form Exact Output Clusters",
      "body": "Two-phase conceptual equivalence: Phase A connects every pair of **Cores (`c1, c2`)** satisfying `dist(c1, c2) <= ε` -> Connected Components form exact Core Cluster backbones (`0, 1, ..., K-1`); Phase B attaches each non-Core point `b` touching any Core within `<= ε` (`leaving unmatched vertices as -1`)!"
    },
    {
      "tag": "WHEN",
      "heading": "When Undesired Neck Bridges Cause Two Real Blobs to Fuse Into Cluster `0`",
      "body": "If two genuine blobs touch via a dense corridor (`>= MinPts` thick at width `ε`), Density Connectivity fuses both cleanly into ONE unified component (`maximality`!). Splitting touching dense necks requires tightening `ε` or raising `MinPts` slightly!"
    }
  ],
  "metaphors": [
    {
      "title": "Subway Express Stations (`Cores`) Plus Local Shuttle Stops (`Borders`)",
      "text": "You can ride endlessly across the entire metro line jumping Express-to-Express (`Core-to-Core` symmetry) to reach any outer Local Shuttle Stop (`Density-Connected` across opposite ends of town!), yet shuttles never start new subway tunnels!"
    },
    {
      "title": "Two Drops of Water Fusing Instantly Upon Touching",
      "text": "Once any Core in Drop A lands within `<= ε` of any Core in Drop B, surface-tension maximality fuses both completely into one cluster."
    }
  ],
  "comparisonTable": {
    "title": "Properties of the Three Density Relations",
    "headers": [
      "Relation",
      "Symmetric Always?",
      "Allowed Vertices (`p, q`)",
      "Graph Meaning"
    ],
    "rows": [
      [
        "**Directly Density-Reachable (`p -> q`)**",
        "NO (`only if both are Cores!`)",
        "`p` MUST be Core; `q` Core or Border",
        "Single directed `ε`-edge from Core `p`"
      ],
      [
        "**Density-Reachable (`p ~> q`)**",
        "NO (`asymmetric at Border tips`)",
        "Chain `p1..pk-1` ALL Cores; `pk` Core or Border",
        "Directed path across verified Core backbone"
      ],
      [
        "**Density-Connected (`p ~ q`)**",
        "**YES (Always symmetric!)**",
        "Any pair (`Core/Border`) reached from shared Core `o`",
        "Same Cluster Equivalence Membership!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Maximality Condition",
      "definition": "Property requiring every vertex density-reachable from any member inside `C` to belong strictly to `C` (`no half-split dense islands`).",
      "relevance": "Prevents artificial arbitrary cuts."
    },
    {
      "term": "Connectivity Condition",
      "definition": "Property ensuring all members inside `C` remain mutually Density-Connected via internal Cores.",
      "relevance": "Unifies distant borders of one crescent."
    },
    {
      "term": "Equivalence Component",
      "definition": "Maximal connected subgraph of Core vertices where reachability holds symmetrically everywhere.",
      "relevance": "Guarantees unique cluster backbones."
    },
    {
      "term": "Saddle / Neck Fusion",
      "definition": "Two adjacent clusters merging cleanly when a noisy bottleneck satisfies `MinPts` inside `ε`.",
      "relevance": "Requires adjusting `(ε, MinPts)` or checking HDBSCAN."
    }
  ],
  "studioMode": "expansion",
  "formulas": [
    {
      "name": "Formal Density-Connected Equivalence",
      "equation": "Connected(p, q)  <==>  ∃ Core o : (o ~> p  AND  o ~> q)",
      "note": "Symmetric even when BOTH p and q sit on opposite Border outskirts of a curved ring!"
    },
    {
      "name": "Cluster Closure Criterion",
      "equation": "C != empty  AND  [ ∀ p,q: (p in C and p ~> q) => q in C ]  AND  [ ∀ p,q in C: Connected(p,q) ]",
      "note": "Ester 1996 Theorem: every maximal connected component equals BFS expansion from any Core inside C!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Spiral / U-Shaped Manifold Discovery",
      "title": "25-Hop Core Chain Followed 180-Degree Interlocked Spirals Cleanly",
      "detail": "Opposite spiral tips sat `12 * ε` apart in Euclidean straight-line distance (`K-Means failed entirely`), yet intermediate Core hops maintained unbroken density-connectivity.",
      "outcome": "Separated nested spirals cleanly as Cluster 0 & Cluster 1."
    },
    {
      "domain": "Two-Phase Parallel Core Union-Find",
      "title": "Scaling Cluster Formation via Union-Find Disjoint Set Union (DSU)",
      "detail": "Replaced slow list queues cleanly with Core `is_core` mask + fast **Disjoint-Set Union (`Union-Find`)** across `(core_i, core_j)` pairs `<= ε`.",
      "outcome": "Unified core clusters identically to sequential BFS cleanly and cleanly parallelizable!"
    }
  ],
  "pitfalls": [
    "Thinking `'Border A` reaches `Border B` directly along perimeter without going back through a shared Core `o` (`false!`—only Cores transitively connect!).",
    "Splitting a single cluster halfway simply because queue finishes (`impossible if Core adj edges check dist <= ε!`).",
    "Assuming Density-Reachability is symmetric (`p ~> q` implies `q ~> p` strictly ONLY when `q` is ALSO Core!)."
  ],
  "bestPractices": [
    "Verify Core connectivity (`Symmetric Graph`) cleanly separate from Border attachment.",
    "Always trace multi-hop Core paths step-by-step during viva/written exams using `(Core_A -> Core_B -> Border_C)` arrows.",
    "If adjacent dense clusters fuse unexpectedly at a neck, inspect shrinking `ε` or raising `MinPts`!"
  ],
  "hintPrompt": "Step through Cluster Formation in the Expansion Studio (`Step 1 -> Step 2 -> Step 3`) and trace how Core `B` reaches `C` symmetrically while reaching `E` strictly unidirectionally!",
  "diagnosticQuestions": [
    {
      "id": "db7_d1",
      "scenario": "If Core `C1` (`Cluster 0`) reaches Border `B1`, and Core `C1` ALSO reaches Core `C2` which reaches Border `B2` (`far from B1`), are `B1` and `B2` **Density-Connected**?",
      "options": [
        {
          "label": "A",
          "text": "**YES!** Shared Core ancestor `C1` (`o = C1`) density-reaches BOTH `B1` (`direct`) and `B2` (`via C2`), placing them cleanly in the SAME Cluster!"
        },
        {
          "label": "B",
          "text": "NO — `B1` and `B2` must lie within `<= ε` of each other directly"
        },
        {
          "label": "C",
          "text": "NO — Borders cannot be density-connected across 2 Cores"
        },
        {
          "label": "D",
          "text": "Strictly only if `MinPts = 2`"
        }
      ],
      "correct": "A",
      "explanation": "Density-connectivity checks whether a shared Core `o` (`here C1`) reaches both `B1` and `B2` via Core paths."
    },
    {
      "id": "db7_d2",
      "scenario": "Is **`Directly Density-Reachable (p -> q)`** always a symmetric relation (`if p -> q then q -> p`)?",
      "options": [
        {
          "label": "A",
          "text": "**NO!** Only if `q` is ALSO a Core Point; if `q` is a Border Point (`< MinPts`), `p -> q` holds yet `q -> p` does NOT!"
        },
        {
          "label": "B",
          "text": "YES — Euclidean distance is symmetric so reachability is always symmetric"
        },
        {
          "label": "C",
          "text": "YES strictly whenever `MinPts >= 4`"
        },
        {
          "label": "D",
          "text": "Never symmetric even between two Cores!"
        }
      ],
      "correct": "A",
      "explanation": "Symmetry holds between two Cores (`both >= MinPts`), breaking asymmetrically whenever target `q` is a Border Point."
    }
  ],
  "labFileName": "cluster_formation_lab.py",
  "teacherNote": "Distinguish the three exact exam terms cleanly: Direct Reachability = 1 edge *out of a Core* (asymmetric if target is Border); Density-Reachability = chain *through Cores*; Density-Connectivity = shared ancestor Core `o` (always symmetric across whole cluster!)."
};

export default function Topic7() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
