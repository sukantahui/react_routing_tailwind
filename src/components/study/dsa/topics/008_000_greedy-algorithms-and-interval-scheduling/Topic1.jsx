import React, { useMemo, useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { CalendarClock } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct { int id, start, finish; } Activity;

int cmpFinish(const void *a, const void *b) {
    return ((Activity *)a)->finish - ((Activity *)b)->finish;
}

int maxActivities(Activity arr[], int n) {
    qsort(arr, n, sizeof(Activity), cmpFinish); // Key: Earliest Finish Time FIRST!
    int count = 1, lastFinish = arr[0].finish;
    printf("Selected: A%d [%d, %d]\\n", arr[0].id, arr[0].start, arr[0].finish);
    for (int i = 1; i < n; i++) {
        if (arr[i].start >= lastFinish) {
            count++;
            lastFinish = arr[i].finish;
            printf("Selected: A%d [%d, %d]\\n", arr[i].id, arr[i].start, arr[i].finish);
        }
    }
    return count;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "Why MUST Activity Selection sort intervals by ascending `finish` time instead of `start` time or shortest `duration`?",
    shortAnswer: "Picking the activity that finishes EARLIEST maximizes remaining free timeline room `[finish, inf)` for future non-overlapping intervals.",
    explanation: "Sorting by earliest start can pick one `[0, 100]` marathon blocking 10 meetings; shortest duration can pick one short `[4, 6]` bridge blocking `[1, 5]` and `[5, 9]`!",
  },
  {
    level: "moderate",
    question: "What is the exact time complexity of Activity Selection on `N` unsorted intervals?",
    shortAnswer: "O(N log N) dominated by sorting on `finish` time, followed by a single O(N) linear sweep.",
    explanation: "If intervals are already pre-sorted by finish time, the selection loop runs in pure O(N) time and O(1) extra space.",
  },
];

const NOTE = `GREEDY TOPIC 1: ACTIVITY SELECTION (EARLIEST FINISH TIME)
- Sort ascending by finish time (NEVER start time or duration).
- Keep lastFinish: accept next interval i iff arr[i].start >= lastFinish.
- Interval Partitioning (Min Rooms) uses a DIFFERENT sort: sort by start time + Min-Heap of finish times.`;

const INTERVALS = [
  { id: 1, name: "A1", start: 1, finish: 4 },
  { id: 2, name: "A2", start: 3, finish: 5 },
  { id: 3, name: "A3", start: 0, finish: 6 },
  { id: 4, name: "A4", start: 5, finish: 7 },
  { id: 5, name: "A5", start: 3, finish: 9 },
  { id: 6, name: "A6", start: 5, finish: 9 },
  { id: 7, name: "A7", start: 6, finish: 10 },
  { id: 8, name: "A8", start: 8, finish: 11 },
];

export default function Topic1() {
  const [strategy, setStrategy] = useState("finish");

  const result = useMemo(() => {
    const sorted = [...INTERVALS];
    if (strategy === "finish") sorted.sort((a, b) => a.finish - b.finish);
    else if (strategy === "start") sorted.sort((a, b) => a.start - b.start);
    else sorted.sort((a, b) => (a.finish - a.start) - (b.finish - b.start));

    const chosen = new Set();
    let lastEnd = -1;
    for (const item of sorted) {
      if (item.start >= lastEnd) {
        chosen.add(item.id);
        lastEnd = item.finish;
      }
    }
    return { sorted, chosen };
  }, [strategy]);

  return (
    <GreedyLayout
      topicNumber={1}
      badgeText="INTERVAL SCHEDULING · EARLIEST FINISH · O(N LOG N)"
      title="Interval Scheduling:"
      highlightWord="Activity Selection Timeline"
      subtitle="Compare Earliest Finish Time vs Earliest Start vs Shortest Duration visually on an interactive Gantt timeline and see why Earliest Finish always wins."
      rules={[
        { title: "Sort By Finish", detail: "Finishing as early as possible leaves the maximum unblocked runway `[finish, +inf)`." },
        { title: "Touch Boundary Allowed", detail: "Condition `next.start >= lastFinish` permits adjacent back-to-back activities like `[1,4]` and `[4,7]`." },
        { title: "Sorting Bottleneck", detail: "Total runtime is O(N log N) for `qsort`, then a single O(N) scan." },
      ]}
      codeTitle="activity_selection.c"
      cCode={C_CODE}
      faqTitle="Topic 1 Mastery Check"
      faqSubtitle="Verify Earliest Finish proof and sorting counterexamples"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 1: Activity Selection Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic1_ActivitySelection.txt"
      teacherTopic="Activity Selection & Interval Scheduling"
      mentorAdvice="Toggle between Earliest Finish, Earliest Start, and Shortest Duration below to count how many activities each heuristic actually fits onto one room!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-amber-400" /> Interactive Gantt Chart Heuristic Battle ({result.chosen.size} Selected)
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: "finish", label: "Earliest Finish (Optimal)" },
              { id: "start", label: "Earliest Start (Fails)" },
              { id: "duration", label: "Shortest Duration" },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setStrategy(b.id)}
                className={`px-3 py-1.5 rounded-xl border font-bold cursor-pointer ${strategy === b.id ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 640 250" className="w-full max-h-[280px] bg-slate-950 border border-slate-800 rounded-2xl">
          {[0, 2, 4, 6, 8, 10, 12].map((t) => {
            const x = 60 + t * 44;
            return (
              <g key={t}>
                <line x1={x} y1="18" x2={x} y2="225" stroke="#1e293b" strokeWidth="1.5" />
                <text x={x} y="242" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="monospace">{t}</text>
              </g>
            );
          })}
          {result.sorted.map((item, idx) => {
            const y = 24 + idx * 25;
            const x = 60 + item.start * 44;
            const w = (item.finish - item.start) * 44;
            const ok = result.chosen.has(item.id);
            return (
              <g key={item.id}>
                <text x="20" y={y + 14} fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="bold">{item.name}</text>
                <rect x={x} y={y} width={w} height="18" rx="6" fill={ok ? "#10b981" : "#334155"} opacity={ok ? 0.95 : 0.45} />
                <text x={x + w / 2} y={y + 12} textAnchor="middle" fill={ok ? "#022c22" : "#94a3b8"} fontSize="10" fontFamily="monospace" fontWeight="bold">
                  [{item.start},{item.finish}]
                </text>
              </g>
            );
          })}
        </svg>
      </section>
    </GreedyLayout>
  );
}
