import React, { useMemo, useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { Train } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct { char id; int deadline, profit; } Job;
int cmpProfit(const void *a, const void *b) { return ((Job *)b)->profit - ((Job *)a)->profit; }

// Job Sequencing: place highest-profit job in LATEST free slot <= deadline
void jobSequencing(Job jobs[], int n, int maxD) {
    qsort(jobs, n, sizeof(Job), cmpProfit);
    char slot[50] = {0};
    int totalProfit = 0;
    for (int i = 0; i < n; i++) {
        for (int t = jobs[i].deadline; t >= 1; t--) {
            if (slot[t] == 0) {
                slot[t] = jobs[i].id;
                totalProfit += jobs[i].profit;
                break;
            }
        }
    }
    printf("Max Profit = %d (Slots 1..%d)\\n", totalProfit, maxD);
}

// Minimum Railway Platforms: Two-pointer arrival/departure sweep in O(N log N)!
int cmpInt(const void *a, const void *b) { return (*(int *)a - *(int *)b); }
int minPlatforms(int arr[], int dep[], int n) {
    qsort(arr, n, sizeof(int), cmpInt);
    qsort(dep, n, sizeof(int), cmpInt);
    int i = 0, j = 0, cur = 0, best = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) { cur++; if (cur > best) best = cur; i++; }
        else { cur--; j++; }
    }
    return best;
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "In Job Sequencing, why place each job in the LATEST empty time slot `t <= deadline` instead of slot `1`?",
    shortAnswer: "Leaving earlier slots `[1..deadline-1]` free accommodates tight-deadline jobs (`deadline = 1`) that cannot run later!",
    explanation: "If Job A (`deadline=2, profit=100`) takes slot `1`, Job B (`deadline=1, profit=50`) gets locked out; putting A in slot `2` runs BOTH.",
  },
  {
    level: "basic",
    question: "In Minimum Platforms, why can we sort `arr[]` and `dep[]` independently without pairing train IDs?",
    shortAnswer: "Because total simultaneous trains only cares HOW MANY arrivals minus departures occurred up to timestamp `t`, not which specific train left.",
    explanation: "Wait condition `arr[i] <= dep[j]` adds `+1` platform on ties (if a train arrives at 09:30 and another leaves at 09:30, they still need 2 tracks).",
  },
];

const NOTE = `GREEDY TOPIC 3: JOB SEQUENCING & MINIMUM PLATFORMS
- Job Sequencing: Sort descending by profit, then probe backwards from min(n, deadline) down to 1.
- Disjoint-Set Union (DSU) optimizes slot lookup from O(N^2) down to O(N log N)!
- Min Platforms: Sort arrivals[] and departures[] separately -> Two-pointer sweep counts max overlap in O(N log N).`;

const TRAINS = [
  { name: "T1", arr: 900, dep: 910 },
  { name: "T2", arr: 940, dep: 1200 },
  { name: "T3", arr: 950, dep: 1120 },
  { name: "T4", arr: 1100, dep: 1130 },
  { name: "T5", arr: 1500, dep: 1900 },
  { name: "T6", arr: 1800, dep: 2000 },
];

export default function Topic3() {
  const [step, setStep] = useState(5);

  const sweep = useMemo(() => {
    const arr = TRAINS.map((t) => t.arr).sort((a, b) => a - b);
    const dep = TRAINS.map((t) => t.dep).sort((a, b) => a - b);
    const events = [];
    let i = 0, j = 0, cur = 0, best = 0;
    while (i < arr.length && j < dep.length) {
      if (arr[i] <= dep[j]) {
        cur++;
        best = Math.max(best, cur);
        events.push({ time: arr[i], type: "ARRIVAL", cur, best });
        i++;
      } else {
        cur--;
        events.push({ time: dep[j], type: "DEPARTURE", cur, best });
        j++;
      }
    }
    return events;
  }, []);

  const active = sweep[Math.min(step, sweep.length - 1)];

  return (
    <GreedyLayout
      topicNumber={3}
      badgeText="LATEST-SLOT PLACEMENT · TWO-POINTER SWEEP LINE"
      title="Scheduling & Sweep Lines:"
      highlightWord="Job Sequencing & Min Platforms"
      subtitle="Master deadline-constrained profit maximization and event-timeline sweep lines that count peak simultaneous resource demand in O(N log N)."
      rules={[
        { title: "Delay As Late As Possible", detail: "Assign unit-time jobs to the latest empty slot `<= deadline` to preserve tight early slots." },
        { title: "Decoupled Event Sweep", detail: "Sorting arrivals and departures separately reduces station tracking to a classic `+1 / -1` counter." },
        { title: "Strict <= On Ties", detail: "Two trains sharing an exact minute `arr == dep` require separate tracks (`cur++`)." },
      ]}
      codeTitle="job_sequencing_and_platforms.c"
      cCode={C_CODE}
      faqTitle="Topic 3 Mastery Check"
      faqSubtitle="Verify latest-slot placement and two-pointer arrival/departure sweep"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 3: Jobs & Platforms Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic3_JobsPlatforms.txt"
      teacherTopic="Job Sequencing & Minimum Platforms"
      mentorAdvice="Slide through the railway station sweep-line timeline below to see platforms peak to 3 at 11:00 AM when T2, T3, and T4 occupy the station together!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Train className="w-5 h-5 text-amber-400" /> Railway Station Sweep-Line Event Tracer
          </h2>
          <div className="text-xs font-mono text-amber-300">
            Peak Platforms Needed So Far: <span className="text-white font-extrabold text-sm">{active.best}</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={sweep.length - 1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs flex flex-wrap justify-between gap-3">
          <span className="text-white font-bold">Time: {String(active.time).padStart(4, "0")} hrs</span>
          <span className={active.type === "ARRIVAL" ? "text-emerald-300 font-bold" : "text-sky-300 font-bold"}>
            Event: {active.type} ({active.type === "ARRIVAL" ? "+1 platform" : "-1 platform"})
          </span>
          <span className="text-amber-300 font-bold">Active Platforms: {active.cur}</span>
        </div>
      </section>
    </GreedyLayout>
  );
}
