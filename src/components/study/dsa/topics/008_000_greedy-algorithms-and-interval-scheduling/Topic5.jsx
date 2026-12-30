import React, { useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { CheckSquare, Eye, EyeOff } from "lucide-react";

const C_CODE = `#include <stdio.h>

// Jump Game II (Minimum Jumps): Greedy BFS-level range window in O(N), O(1) space!
int minJumpsGreedy(int nums[], int n) {
    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; i++) {
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (i == curEnd) {
            jumps++;
            curEnd = farthest;
        }
    }
    return jumps;
}

int main(void) {
    int nums[] = {2, 3, 1, 1, 4};
    printf("Minimum Jumps = %d\\n", minJumpsGreedy(nums, 5)); // Output: 2
    return 0;
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "How do you decide in 10 seconds during an interview whether a problem is Greedy vs Dynamic Programming?",
    shortAnswer: "Ask: 'Can one single monotonic rule (like earliest end time or largest reachable boundary) strictly dominate all alternatives without needing remainder combinations?' If unsure, build a 3-item counterexample—if any breaks, use DP.",
    explanation: "Problems combining discrete indivisible constraints (`0/1 Knapsack`, `arbitrary Coins`, `Matrix Chain`, `Edit Distance`) require DP because optimal choices depend on exact subproblem compatibility.",
  },
  {
    level: "basic",
    question: "Why does `minJumpsGreedy([2, 3, 1, 1, 4])` outperform `O(N^2)` DP?",
    shortAnswer: "Because `curEnd` tracks the farthest index reachable at the current jump level (`BFS frontier`) in strict O(N) time and O(1) space!",
    explanation: "Moving across `[0..curEnd]` updates `farthest` for the next wave identically to BFS without allocating arrays or queues.",
  },
];

const NOTE = `GREEDY TOPIC 5: GREEDY VS DP DECISION MATRIX & EXAM DRILLS
- Choose Greedy: Interval Scheduling (finish sort), Fractional Knapsack, Huffman Trees, Kruskal/Prim MST, Dijkstra (>=0 weights), Jump Game II.
- Choose DP: 0/1 Knapsack, Arbitrary Coin Change, Weighted Job Scheduling (arbitrary weights!), Edit Distance, LCS.`;

const MATRIX = [
  { problem: "Activity Selection (unweighted)", choice: "Greedy (Earliest Finish)", complexity: "O(N log N)" },
  { problem: "Weighted Job Scheduling (arbitrary values)", choice: "DP + Binary Search", complexity: "O(N log N)" },
  { problem: "Fractional Knapsack", choice: "Greedy (Max val/wt)", complexity: "O(N log N)" },
  { problem: "0/1 Knapsack (indivisible items)", choice: "Dynamic Programming", complexity: "O(N * W)" },
  { problem: "Jump Game II (Min Jumps)", choice: "Greedy Window Frontier", complexity: "O(N), O(1) space" },
  { problem: "Shortest Path w/ Negative Edges", choice: "DP / Bellman-Ford", complexity: "O(V * E)" },
];

const DRILLS = [
  {
    title: "Drill 1: Weighted vs Unweighted Interval Scheduling",
    prompt: "If Interval A `[0, 10]` pays `$100` while B `[1, 4]` and C `[5, 8]` pay `$20` each, does Earliest Finish Greedy still find maximum profit?",
    ans: "NO! Earliest Finish picks B+C (`$40`) instead of A (`$100`). Adding arbitrary weights BREAKS Greedy and forces Dynamic Programming (`dp[i] = max(dp[i-1], val[i] + dp[prev])`).",
  },
  {
    title: "Drill 2: Huffman Code Bit Count",
    prompt: "Given frequencies `{A: 40, B: 30, C: 20, D: 10}`, compute total encoded bits via Huffman Coding.",
    ans: "Merge D(10)+C(20)=30 -> Merge 30+B(30)=60 -> Merge 60+A(40)=100. Lengths: A=1, B=2, C=3, D=3 -> `40*1 + 30*2 + 20*3 + 10*3 = 190` bits!",
  },
  {
    title: "Drill 3: Minimum Platforms Edge Tie",
    prompt: "Train 1 arrives `10:00`, departs `10:30`. Train 2 arrives `10:30`, departs `11:00`. How many platforms are needed?",
    ans: "2 platforms! In standard railway problem rules, arrival and departure at the exact same timestamp (`arr[i] <= dep[j]`) require simultaneous tracks.",
  },
  {
    title: "Drill 4: Fractional Knapsack Trap",
    prompt: "Cap `W = 10`, Items `(wt=6, val=60)`, `(wt=5, val=45)`, `(wt=5, val=45)`. Contrast Fractional Greedy vs 0/1 Greedy vs 0/1 DP.",
    ans: "Fractional Greedy takes `6` (`60`) + `4/5` of next (`36`) = `96`. 0/1 Greedy takes `6` (`60`, 4kg wasted!). 0/1 DP takes both `5+5` (`90`).",
  },
];

export default function Topic5() {
  const [open, setOpen] = useState({});

  return (
    <GreedyLayout
      topicNumber={5}
      badgeText="GREEDY VS DP MATRIX · JUMP GAME II · EXAM DRILLS"
      title="Strategic Selection:"
      highlightWord="Greedy vs DP Decision Matrix & Drills"
      subtitle="Lock down the exact dividing line separating Greedy optimization from Dynamic Programming, then practice 4 exam-style pen-and-paper trace drills."
      rules={[
        { title: "Weights Break Activity Greedy", detail: "Unweighted counts use Earliest Finish Greedy; arbitrary weights require DP." },
        { title: "Divisibility Splits Knapsack", detail: "Slicing allowed -> Greedy ratio; whole-item 0/1 -> Dynamic Programming." },
        { title: "Frontier Windows Save Memory", detail: "Problems like Jump Game II collapse O(N^2) DP into O(N) O(1)-space Greedy intervals." },
      ]}
      codeTitle="jump_game_ii_greedy.c"
      cCode={C_CODE}
      faqTitle="Topic 5 Mastery Check"
      faqSubtitle="Verify Greedy vs DP classification rules and Jump Game frontier"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 5: Greedy vs DP Synthesis Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic5_DecisionMatrix.txt"
      teacherTopic="Greedy vs Dynamic Programming Matrix"
      mentorAdvice="Next up is Dynamic Programming (`008_001`): every problem on the DP side of this table below is exactly what you will master in Segment 8!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-amber-400" /> Greedy vs Dynamic Programming Decision Matrix
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-amber-300">
                <th className="py-2.5 pr-4">Problem</th>
                <th className="py-2.5 pr-4">Required Paradigm</th>
                <th className="py-2.5">Time / Space</th>
              </tr>
            </thead>
            <tbody>
              {MATRIX.map((row, idx) => (
                <tr key={idx} className="border-b border-slate-800/80">
                  <td className="py-2.5 pr-4 text-slate-200 font-sans font-semibold">{row.problem}</td>
                  <td className={`py-2.5 pr-4 font-bold ${row.choice.startsWith("Greedy") ? "text-amber-300" : "text-sky-300"}`}>{row.choice}</td>
                  <td className="py-2.5 text-emerald-300">{row.complexity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white">Pen-and-Paper Greedy Drills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DRILLS.map((d, i) => {
            const shown = !!open[i];
            return (
              <div key={i} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2.5">
                <div className="text-xs font-bold text-amber-400">{d.title}</div>
                <p className="text-xs text-slate-200 leading-relaxed">{d.prompt}</p>
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                  className="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {shown ? "Hide Solution" : "Reveal Solution"}
                </button>
                {shown && (
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                    {d.ans}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </GreedyLayout>
  );
}
