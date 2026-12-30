import React, { useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { Scale } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <limits.h>

// Greedy Coin Change: fast O(K), ONLY guaranteed for canonical coin systems (1, 5, 10, 25)!
int minCoinsGreedy(int coins[], int k, int target) {
    int count = 0;
    for (int i = k - 1; i >= 0; i--) {
        while (target >= coins[i]) {
            target -= coins[i];
            count++;
        }
    }
    return target == 0 ? count : -1;
}

// DP Coin Change: always exact O(K * Target) even on non-canonical coins {1, 3, 4}!
int minCoinsDP(int coins[], int k, int target) {
    int dp[1001];
    for (int i = 0; i <= target; i++) dp[i] = 1000000;
    dp[0] = 0;
    for (int x = 1; x <= target; x++)
        for (int j = 0; j < k; j++)
            if (coins[j] <= x && dp[x - coins[j]] + 1 < dp[x])
                dp[x] = dp[x - coins[j]] + 1;
    return dp[target];
}

int main(void) {
    int coins[] = {1, 3, 4};
    printf("Target 6 -> Greedy = %d coins, Optimal DP = %d coins!\\n",
           minCoinsGreedy(coins, 3, 6), minCoinsDP(coins, 3, 6));
    return 0;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "What are the two mathematical prerequisites for a Greedy algorithm to guarantee global optimality?",
    shortAnswer: "1) Greedy Choice Property (locally best decision is part of some global optimum) and 2) Optimal Substructure.",
    explanation: "DP requires Optimal Substructure too, whereas Greedy additionally guarantees you NEVER need to reconsider an earlier local choice.",
  },
  {
    level: "moderate",
    question: "Why does Greedy fail on coins `[1, 3, 4]` for `target = 6`?",
    shortAnswer: "Greedy picks `4` leaving `2` -> `4 + 1 + 1 = 3` coins, missing optimal `3 + 3 = 2` coins.",
    explanation: "Non-canonical coin denominations lack the Greedy Choice Property because picking the largest denomination traps the remainder into small unit coins.",
  },
];

const NOTE = `GREEDY TOPIC 0: GREEDY CHOICE PROPERTY VS DYNAMIC PROGRAMMING
- Greedy picks the locally best candidate at each step WITHOUT looking back.
- Before trusting Greedy in an exam, ALWAYS try to invent a tiny 3-item counterexample!
- Canonical coins {1, 5, 10, 20, 50} -> Greedy is exact. Non-canonical {1, 3, 4} -> DP required!`;

const CASES = [
  { label: "Trap System: [1, 3, 4], Target = 6", coins: [4, 3, 1], target: 6, greedy: "4 + 1 + 1 (3 coins)", optimal: "3 + 3 (2 coins)", fail: true },
  { label: "Canonical US/INR: [1, 5, 10, 25], Target = 30", coins: [25, 10, 5, 1], target: 30, greedy: "25 + 5 (2 coins)", optimal: "25 + 5 (2 coins)", fail: false },
  { label: "Trap System: [1, 6, 10], Target = 12", coins: [10, 6, 1], target: 12, greedy: "10 + 1 + 1 (3 coins)", optimal: "6 + 6 (2 coins)", fail: true },
];

export default function Topic0() {
  const [caseIdx, setCaseIdx] = useState(0);
  const c = CASES[caseIdx];

  return (
    <GreedyLayout
      topicNumber={0}
      badgeText="GREEDY CHOICE PROPERTY · COUNTEREXAMPLES · VS DP"
      title="Greedy Foundations:"
      highlightWord="Greedy Choice vs Counterexamples"
      subtitle="Understand when taking the immediate best step solves the entire problem cleanly—and how a single 3-number counterexample exposes when you need DP instead."
      rules={[
        { title: "No Backtracking", detail: "Greedy locks every decision immediately in O(1)/O(log N) per step without exploring sibling choices." },
        { title: "Prove by Exchange", detail: "Every valid Greedy rule has an exchange argument proving swapping any optimal solution to take the greedy item never worsens cost." },
        { title: "Counterexample Test", detail: "Always test 3-element weird numbers like `{1, 3, 4}` or overlapping weights before coding Greedy!" },
      ]}
      codeTitle="greedy_vs_dp_coin_change.c"
      cCode={C_CODE}
      faqTitle="Topic 0 Mastery Check"
      faqSubtitle="Verify Greedy Choice Property and non-canonical coin traps"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 0: Greedy Choice Property Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic0_ChoiceVsDP.txt"
      teacherTopic="Greedy Choice Property vs Dynamic Programming"
      mentorAdvice="Whenever an algorithm idea feels tempting because it sorts first and picks greedily, spend 60 seconds trying to break it with a 3-item counterexample!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-400" /> Coin Change Greedy Counterexample Lab
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {CASES.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCaseIdx(idx)}
                className={`px-3 py-1.5 rounded-xl border font-bold cursor-pointer ${caseIdx === idx ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className={`rounded-2xl p-4 border space-y-2 ${c.fail ? "bg-rose-950/40 border-rose-500/50" : "bg-emerald-950/40 border-emerald-500/50"}`}>
            <div className="text-slate-400 font-sans font-bold uppercase text-[11px]">Greedy Largest-First Pick</div>
            <div className="text-lg font-extrabold text-white">{c.greedy}</div>
            <div className={c.fail ? "text-rose-300 font-bold" : "text-emerald-300 font-bold"}>
              {c.fail ? "SUBOPTIMAL! Trapped by largest coin without lookahead." : "OPTIMAL! Canonical denominations satisfy exchange property."}
            </div>
          </div>

          <div className="rounded-2xl p-4 border bg-sky-950/30 border-sky-500/40 space-y-2">
            <div className="text-slate-400 font-sans font-bold uppercase text-[11px]">True Global Optimum (DP)</div>
            <div className="text-lg font-extrabold text-sky-300">{c.optimal}</div>
            <div className="text-slate-300">DP evaluates every valid remainder `dp[x - coin] + 1` in O(K * Target).</div>
          </div>
        </div>
      </section>
    </GreedyLayout>
  );
}
