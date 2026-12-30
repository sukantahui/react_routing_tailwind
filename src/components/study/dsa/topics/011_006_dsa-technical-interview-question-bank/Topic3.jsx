import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC3_INTERVIEW_QS } from "./interviewBankPart2";
import { EXTRA_TOPIC3_QS } from "./interviewBankExtra";
import { Layers } from "lucide-react";

const ALL_T3 = [...TOPIC3_INTERVIEW_QS, ...EXTRA_TOPIC3_QS];

const C_CODE = `#include <stdio.h>

// 1D 0/1 Knapsack: inner capacity loop MUST walk BACKWARD (W down to wt[i])!
int knap01_1D(int wt[], int val[], int n, int W) {
    int dp[1001] = {0};
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) {
            int take = val[i] + dp[w - wt[i]];
            if (take > dp[w]) dp[w] = take;
        }
    }
    return dp[W];
}`;

const NOTE = `DSA INTERVIEW ROUND 3: RECURSION, BACKTRACKING, GREEDY & DP
- Stack Depth vs Tree Calls: Naive fib(n) makes O(2^N) calls yet uses only O(N) auxiliary stack depth!
- N-Queens O(1) Checks: col[c], d1[r - c + n - 1], d2[r + c] -> mark before recurse, unmark after!
- Coins Counterexample: Non-canonical {1, 3, 4} for target 6 breaks Greedy (3 vs DP 2).
- Knapsack Loop Order: 1D 0/1 Knapsack iterates capacity BACKWARD (W down to wt); Coin Combinations put coins loop OUTSIDE!
- Kadane's Negative Input: Initialize bestSum = a[0] (NEVER 0!).
- LIS O(N log N): tails[k] holds smallest possible tail of length k+1; use lower_bound for strictly increasing.`;

export default function Topic3() {
  return (
    <InterviewChapterLayout
      topicNumber={3}
      badgeText={`${ALL_T3.length} INTERVIEW Q&AS · BACKTRACKING · GREEDY · DP PATTERNS`}
      title="Paradigm & DP Interviews:"
      highlightWord="Call Stacks, Pruning, Greedy Traps & DP States"
      subtitle="Answer why exponential recursion trees fit in O(N) stack space, reverse-loop 1D 0/1 Knapsack cleanly, separate Coin Combinations from Permutations, and prove LIS O(N log N)."
      questions={ALL_T3}
      cCode={C_CODE}
      codeTitle="knapsack_01_reverse_loop.c"
      noteTitle="DSA Interview Sheet 3: Recursion, Greedy & DP"
      noteText={NOTE}
      noteFileName="DSA_Interview_3_GreedyDP.txt"
      teacherTopic="Recursion, Greedy & DP Interviews"
      mentorAdvice="Always trace DP recurrence base cases on row 0 and col 0 first, then verify whether your 1D compression loop must run backward (0/1) or forward (Unbounded)!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-sky-400" /> Whiteboard Loop Rules: 0/1 vs Unbounded &amp; Combinations vs Permutations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-amber-300 font-bold">0/1 Knapsack (Max 1 Use)</div>
            <div className="text-slate-300">Outer: items · Inner: <strong className="text-white">w = W down to wt</strong></div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-emerald-300 font-bold">Coin Combinations ({"{1+2}"})</div>
            <div className="text-slate-300">Outer: <strong className="text-white">coins</strong> · Inner: amt = c .. Target</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-sky-300 font-bold">Ordered Ways (1+2 vs 2+1)</div>
            <div className="text-slate-300">Outer: <strong className="text-white">amt = 1..Target</strong> · Inner: coins</div>
          </div>
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
