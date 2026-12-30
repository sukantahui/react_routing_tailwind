import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC4_INTERVIEW_QS } from "./interviewBankPart2";
import { EXTRA_TOPIC4_QS } from "./interviewBankExtra";
import { ArrowDownUp } from "lucide-react";

const ALL_T4 = [...TOPIC4_INTERVIEW_QS, ...EXTRA_TOPIC4_QS];

const C_CODE = `// Lower Bound Binary Search: find first index where arr[idx] >= target
int lowerBound(const int arr[], int n, int target) {
    int low = 0, high = n;
    while (low < high) {
        int mid = low + (high - low) / 2; // Prevents signed int overflow!
        if (arr[mid] >= target) high = mid;
        else low = mid + 1;
    }
    return low;
}`;

const NOTE = `DSA INTERVIEW ROUND 4: SEARCHING, SORTING & COMPLEXITY THEORY
- Binary Search Mid: Always write mid = low + (high - low) / 2 to avoid 32-bit overflow.
- QuickSort vs MergeSort: Arrays favor QuickSort (L1 cache, median-of-3/IntroSort); Linked Lists favor MergeSort (O(1) relinking, Stable).
- Counting Sort Stability: Reverse placement loop (N-1 -> 0) keeps Radix Sort digit ordering stable!
- Average vs Amortized: QuickSort O(N log N) is Expected Average; Dynamic Array push O(1) is deterministic Amortized!
- Pseudo-Polynomial Time: 0/1 Knapsack O(N * W) depends on numeric value W = 2^(log2 W) bits!`;

export default function Topic4() {
  return (
    <InterviewChapterLayout
      topicNumber={4}
      badgeText={`${ALL_T4.length} INTERVIEW Q&AS · BINARY SEARCH · SORTING · P VS NP`}
      title="Search, Sort & Complexity Interviews:"
      highlightWord="Bounds, Partitioning, Stability & P vs NP"
      subtitle="Master integer-safe Binary Search boundaries, Rotated Sorted Array splits, QuickSort worst-case fixes & IntroSort, Linked List Merge Sort, and Pseudo-Polynomial DP."
      questions={ALL_T4}
      cCode={C_CODE}
      codeTitle="lower_bound_overflow_safe.c"
      noteTitle="DSA Interview Sheet 4: Search, Sort & Complexity"
      noteText={NOTE}
      noteFileName="DSA_Interview_4_SortComplexity.txt"
      teacherTopic="Searching, Sorting & Complexity Interviews"
      mentorAdvice="Whenever an interviewer asks 'Is 0/1 Knapsack polynomial?', explain cleanly that W grows exponentially in its binary bit-length—making O(N*W) pseudo-polynomial!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <ArrowDownUp className="w-5 h-5 text-emerald-400" /> Whiteboard Cheat Table: Sorting Stability &amp; Best Use
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
          {[
            { name: "Insertion Sort", stab: "STABLE", note: "Fastest for tiny / nearly sorted (TimSort)" },
            { name: "Merge Sort", stab: "STABLE", note: "O(N log N) guaranteed; ideal for Linked Lists" },
            { name: "Quick / IntroSort", stab: "UNSTABLE", note: "Best Array L1 cache speed (O(log N) depth)" },
            { name: "Heap Sort", stab: "UNSTABLE", note: "Strict O(N log N) with true O(1) space" },
          ].map((s, i) => (
            <div key={i} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
              <div className="text-white font-bold">{s.name}</div>
              <div className={s.stab === "STABLE" ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>{s.stab}</div>
              <div className="text-slate-400 font-sans">{s.note}</div>
            </div>
          ))}
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
