import { PROBLEMS_PART_1 } from "./problems_part1.js";
import { PROBLEMS_PART_2 } from "./problems_part2.js";
import { PROBLEMS_PART_3 } from "./problems_part3.js";
import { PROBLEMS_MOD1_EXTRA } from "./problems_mod1_extra.js";
import { PROBLEMS_MOD1_BATCH2 } from "./problems_mod1_batch2.js";
import { PROBLEMS_MOD1_BATCH3 } from "./problems_mod1_batch3.js";
import { PROBLEMS_MOD2_TP } from "./problems_mod2_tp.js";
import { PROBLEMS_MOD2_SW } from "./problems_mod2_sw.js";
import { PROBLEMS_MOD2_BS } from "./problems_mod2_bs.js";
import { PROBLEMS_MOD3_STACK } from "./problems_mod3_stack.js";
import { PROBLEMS_MOD3_MONO } from "./problems_mod3_mono.js";
import { PROBLEMS_MOD3_QUEUE } from "./problems_mod3_queue.js";
import { PROBLEMS_MOD4_DP1D } from "./problems_mod4_dp1d.js";
import { PROBLEMS_MOD4_DP2D } from "./problems_mod4_dp2d.js";
import { PROBLEMS_MOD4_GREEDY } from "./problems_mod4_greedy.js";

import { SOLVING_GUIDES_1_13 } from "./solvingGuides_part1.js";
import { SOLVING_GUIDES_14_25 } from "./solvingGuides_part2.js";
import { SOLVING_GUIDES_MOD1_EXTRA } from "./solvingGuides_mod1_extra.js";
import { SOLVING_GUIDES_MOD1_BATCH2 } from "./solvingGuides_mod1_batch2.js";
import { GUIDES_MOD2_TP } from "./solvingGuides_mod2_tp.js";
import { GUIDES_MOD2_SW } from "./solvingGuides_mod2_sw.js";
import { GUIDES_MOD2_BS } from "./solvingGuides_mod2_bs.js";
import { GUIDES_MOD3_STACK } from "./solvingGuides_mod3_stack.js";
import { GUIDES_MOD3_MONO } from "./solvingGuides_mod3_mono.js";
import { GUIDES_MOD3_QUEUE } from "./solvingGuides_mod3_queue.js";
import { GUIDES_MOD4_DP1D } from "./solvingGuides_mod4_dp1d.js";
import { GUIDES_MOD4_DP2D } from "./solvingGuides_mod4_dp2d.js";
import { GUIDES_MOD4_GREEDY } from "./solvingGuides_mod4_greedy.js";

const LEGACY_ID_GUIDES = {
  ...SOLVING_GUIDES_1_13,
  ...SOLVING_GUIDES_14_25,
  ...SOLVING_GUIDES_MOD1_EXTRA,
  ...SOLVING_GUIDES_MOD1_BATCH2,
};

const SLUG_GUIDES = {
  ...GUIDES_MOD2_TP,
  ...GUIDES_MOD2_SW,
  ...GUIDES_MOD2_BS,
  ...GUIDES_MOD3_STACK,
  ...GUIDES_MOD3_MONO,
  ...GUIDES_MOD3_QUEUE,
  ...GUIDES_MOD4_DP1D,
  ...GUIDES_MOD4_DP2D,
  ...GUIDES_MOD4_GREEDY,
};

export const CNATCODE_MODULES = [
  {
    moduleId: "dsa-cnatcode-arrays-hashing",
    slug: "011_001_cnatcode-arrays-hashing-and-prefix-sum",
    shortTitle: "Arrays, Hashing & Prefix Sum",
    title: "CnatCode Pattern I: Arrays, Hashing, Matrix & Prefix Sums (35 Problems)",
    level: "Easy to Hard",
    summary:
      "Flagship 35-problem Arrays, Hashing, Matrix & Prefix Sum mastery sheet: Hash Maps/Sets, Prefix & Modulo Sums, Boyer-Moore Voting, XOR Symmetry, Bucket Sort, Cyclic Sort, Floyd Cycle Array, Dutch National Flag, In-Place Matrices (Spiral, Rotate 90°, Set Zeroes), Next Permutation & Two-Pass Slope Greedy.",
  },
  {
    moduleId: "dsa-cnatcode-two-pointers-sliding-window",
    slug: "011_002_cnatcode-two-pointers-sliding-window-and-binary-search",
    shortTitle: "Two Pointers, Sliding Window & Binary Search",
    title: "CnatCode Pattern II: Two Pointers, Sliding Window & Binary Search Mastery (55 Problems)",
    level: "Easy to Hard",
    summary:
      "Comprehensive 55-problem mastery track across Three Tracks: Two Pointers (palindromes, 3Sum/4Sum, Water, Boats), Sliding Window (fixed averages, flips, char replacement, Anagrams, At-Most-K difference, Hard Min Window), and Binary Search (Bounds, Rotated Arrays, Peaks, Virtual 2D Matrix, Answer-Space Koko/Ship/Allocation/Magnetic Force).",
  },
  {
    moduleId: "dsa-cnatcode-stacks-monotonic",
    slug: "011_003_cnatcode-stacks-queues-and-monotonic-patterns",
    shortTitle: "Stacks, Queues & Monotonic Patterns",
    title: "CnatCode Pattern III: Stacks, Queues, Deques & Monotonic Mastery (55 Problems)",
    level: "Easy to Hard",
    summary:
      "Comprehensive 55-problem mastery track across Three Tracks: Expression & LIFO Stacks (Parentheses, Calculators, Unix Paths, Decode String, Exclusive Time, Asteroid Collision), Monotonic Stacks (Next Greater/Circular, Stock Span, Ocean View, Car Fleet, Visible Queue, Subarray Mins/Ranges, Max Chunks, Maximal Rectangle), and FIFO Queues / Circular Deques & Grid BFS (Recent Calls, Moving Average, Josephus, Dota2, Sliding Window Max, Negative-Sum Shortest Subarray, Rotting Oranges).",
  },
  {
    moduleId: "dsa-cnatcode-dp-greedy",
    slug: "011_004_cnatcode-dynamic-programming-and-greedy",
    shortTitle: "Dynamic Programming & Greedy Classics",
    title: "CnatCode Pattern IV: Dynamic Programming, Knapsack & Greedy Mastery (55 Problems)",
    level: "Easy to Hard",
    summary:
      "Comprehensive 55-problem mastery track with deep discussions, state-transition recurrences, and dual Problem + Solution visualizations across Three Tracks: 1D Rolling & Stock State-Machine DP (Stairs, Robber I/II, Delete & Earn, Decode Ways, Squares, Word Break, Cooldown/Fee Stocks, Paint House), 2D Grid/Knapsack/String DP (Unique Paths/Obstacles, Min Path/Falling/Triangle Grids, Maximal Square, Dungeon Reverse DP, LCS/Uncrossed Lines, Distinct Subsequences, 0/1 Knapsack Partition/Target Sum), and Greedy Scheduling (Jump Game I/II, Gas Station, Two City, Intervals, Balloon Arrows, Queue Reconstruction, Task Scheduler, Hand of Straights, Wildcard Parens, Video Stitching, Circular Kadane).",
  },
  {
    moduleId: "dsa-cnatcode-graphs-backtracking",
    slug: "011_005_cnatcode-graphs-trees-and-backtracking",
    shortTitle: "Graphs, Intervals & Backtracking",
    title: "CnatCode Pattern V: Intervals, Grid Graphs, Backtracking & Hard Partitions (5 Problems)",
    level: "Medium to Hard",
    summary:
      "Tackle interval sweep merges, grid flood-fill connected components, backtracking power sets, Kahn's BFS cycle detection, and O(log min(m,n)) Median Partition.",
  },
];

const RAW_PROBLEMS = [
  ...PROBLEMS_PART_1,
  ...PROBLEMS_MOD1_EXTRA,
  ...PROBLEMS_MOD1_BATCH2,
  ...PROBLEMS_MOD1_BATCH3,
  ...PROBLEMS_MOD2_TP,
  ...PROBLEMS_MOD2_SW,
  ...PROBLEMS_MOD2_BS,
  ...PROBLEMS_PART_2,
  ...PROBLEMS_MOD3_STACK,
  ...PROBLEMS_MOD3_MONO,
  ...PROBLEMS_MOD3_QUEUE,
  ...PROBLEMS_MOD4_DP1D,
  ...PROBLEMS_MOD4_DP2D,
  ...PROBLEMS_MOD4_GREEDY,
  ...PROBLEMS_PART_3,
];

const ordered = [];
let globalId = 1;

for (const mod of CNATCODE_MODULES) {
  const modItems = RAW_PROBLEMS.filter((p) => p.moduleSlug === mod.slug);
  modItems.forEach((p, localIdx) => {
    const resolvedGuide = p.guide || SLUG_GUIDES[p.slug] || LEGACY_ID_GUIDES[p.id];
    const cleanTag = typeof p.trackTag === "string"
      ? p.trackTag.replace(/CNAT Code #\d+/g, `CNAT Code #${globalId}`)
      : `CNAT Code #${globalId}`;

    ordered.push({
      ...p,
      id: globalId,
      topicIndex: localIdx,
      trackTag: cleanTag,
      guide: resolvedGuide,
    });
    globalId++;
  });
}

export const CNATCODE_PROBLEMS = ordered;

export function getProblemsForModule(moduleSlug) {
  return CNATCODE_PROBLEMS.filter((p) => p.moduleSlug === moduleSlug).sort(
    (a, b) => a.topicIndex - b.topicIndex
  );
}

export function getProblemByRoute(moduleSlug, topicIndex) {
  const list = getProblemsForModule(moduleSlug);
  return list.find((p) => p.topicIndex === topicIndex) || list[0] || CNATCODE_PROBLEMS[0];
}
