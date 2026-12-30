import React, { useMemo, useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { Package } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct { int val, wt; double ratio; } Item;

int cmpRatio(const void *a, const void *b) {
    double r1 = ((Item *)b)->ratio, r2 = ((Item *)a)->ratio;
    return (r1 > r2) - (r1 < r2);
}

double fractionalKnapsack(Item items[], int n, int W) {
    for (int i = 0; i < n; i++) items[i].ratio = (double)items[i].val / items[i].wt;
    qsort(items, n, sizeof(Item), cmpRatio);
    double total = 0.0;
    for (int i = 0; i < n && W > 0; i++) {
        if (items[i].wt <= W) {
            total += items[i].val;
            W -= items[i].wt;
        } else {
            total += items[i].ratio * W; // Take exact remaining fraction!
            W = 0;
        }
    }
    return total;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "Why MUST Fractional Knapsack sort by `value / weight` ratio instead of maximum value or minimum weight?",
    shortAnswer: "Each unit of backpack weight is scarce capacity; buying the highest value-per-kg density extracts maximum profit per kg spent.",
    explanation: "Highest raw value could eat 50kg for `$60` (`1.2/kg`), wasting space that `{20kg -> $100}` (`5.0/kg`) and `{30kg -> $120}` (`4.0/kg`) fill completely for `$220`!",
  },
  {
    level: "moderate",
    question: "Why does the exact same `value / weight` Greedy sort FAIL on 0/1 Knapsack?",
    shortAnswer: "Because 0/1 items cannot be sliced: `[wt=10, val=60]` leaves `W=40`, forcing a suboptimal leftover gap compared to DP combinations.",
    explanation: "Classic trap (`W = 50`): items `(10,60), (20,100), (30,120)` -> Fractional Greedy gets `$240` (`10+20+2/3*30`), whereas 0/1 Greedy gets `$160` while optimal 0/1 DP gets `$220` (`20+30`)!",
  },
];

const NOTE = `GREEDY TOPIC 2: FRACTIONAL KNAPSACK VS 0/1 KNAPSACK
- Fractional Knapsack: Items divisible -> Sort descending by (val / wt) -> O(N log N) Greedy is EXACT!
- 0/1 Knapsack: Items indivisible -> Greedy ratio sort FAILS because dead leftover capacity cannot be filled! Use 2D/1D DP.`;

const ITEMS = [
  { id: "A", wt: 10, val: 60 },
  { id: "B", wt: 20, val: 100 },
  { id: "C", wt: 30, val: 120 },
];

export default function Topic2() {
  const [sortBy, setSortBy] = useState("ratio");
  const W = 50;

  const sim = useMemo(() => {
    const arr = [...ITEMS].map((it) => ({ ...it, ratio: it.val / it.wt }));
    if (sortBy === "ratio") arr.sort((a, b) => b.ratio - a.ratio);
    else if (sortBy === "value") arr.sort((a, b) => b.val - a.val);
    else arr.sort((a, b) => a.wt - b.wt);

    let rem = W;
    let total = 0;
    const rows = arr.map((it) => {
      if (rem >= it.wt) {
        rem -= it.wt;
        total += it.val;
        return { ...it, taken: 1, gain: it.val };
      }
      if (rem > 0) {
        const frac = rem / it.wt;
        const gain = it.val * frac;
        rem = 0;
        total += gain;
        return { ...it, taken: frac, gain };
      }
      return { ...it, taken: 0, gain: 0 };
    });
    return { rows, total };
  }, [sortBy]);

  return (
    <GreedyLayout
      topicNumber={2}
      badgeText="VALUE/WEIGHT DENSITY · FRACTIONAL VS 0/1 TRAP"
      title="Knapsack Divergence:"
      highlightWord="Fractional vs 0/1 Knapsack"
      subtitle="See side-by-side why sorting by Value-to-Weight ratio achieves exact optimality when cutting items is allowed—and why whole-item 0/1 Knapsack breaks Greedy."
      rules={[
        { title: "Density Priority", detail: "Always compute `ratio = (double)val / wt` carefully using floating-point division." },
        { title: "Divisible = Greedy", detail: "You fill remaining capacity `W` down to `0`, guaranteeing zero wasted empty bag space." },
        { title: "Indivisible = DP", detail: "When items cannot be sliced (`0/1`), switch immediately to Dynamic Programming `dp[w]`." },
      ]}
      codeTitle="fractional_knapsack.c"
      cCode={C_CODE}
      faqTitle="Topic 2 Mastery Check"
      faqSubtitle="Verify ratio sorting, floating-point traps, and 0/1 failure cases"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 2: Fractional vs 0/1 Knapsack Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic2_Knapsack.txt"
      teacherTopic="Fractional Knapsack vs 0/1 Knapsack"
      mentorAdvice="Notice on Cap = 50 how Item A (ratio 6.0) + Item B (ratio 5.0) + 2/3 of Item C hits $240 fractionally—yet without slicing, B + C beats A + B ($220 vs $160)!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-400" /> Fractional Knapsack Simulator (Bag Capacity = {W}kg)
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: "ratio", label: "Max Ratio (v/w) · Optimal" },
              { id: "value", label: "Max Value" },
              { id: "weight", label: "Min Weight" },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSortBy(b.id)}
                className={`px-3 py-1.5 rounded-xl border font-bold cursor-pointer ${sortBy === b.id ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          {sim.rows.map((r) => (
            <div key={r.id} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
              <div className="text-sm font-bold text-white">Item {r.id} · wt={r.wt}kg, val=${r.val}</div>
              <div className="text-sky-300">Ratio: ${r.ratio.toFixed(2)} / kg</div>
              <div className="text-emerald-300 font-bold">
                Taken: {(r.taken * 100).toFixed(1)}% (+${r.gain.toFixed(0)})
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 font-mono text-sm flex flex-wrap justify-between gap-2">
          <span className="text-emerald-300 font-extrabold">Fractional Greedy Value: ${sim.total.toFixed(0)}</span>
          <span className="text-amber-300 text-xs">Compare 0/1 Indivisible: Greedy picks A+B = $160, DP picks B+C = $220!</span>
        </div>
      </section>
    </GreedyLayout>
  );
}
