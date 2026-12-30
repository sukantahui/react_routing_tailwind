import React, { useState } from "react";
import { ReadinessLayout } from "./readinessShared";
import { Search, GitBranch } from "lucide-react";

const C_CODE = `#include <stdio.h>

// 1. Standard Linear Search vs Sentinel Linear Search
int linearSearch(const int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) return i;
    }
    return -1;
}

// Sentinel removes (i < n) bounds check inside the hot loop!
int sentinelLinearSearch(int arr[], int n, int key) {
    if (n == 0) return -1;
    int last = arr[n - 1];
    arr[n - 1] = key;
    int i = 0;
    while (arr[i] != key) i++;
    arr[n - 1] = last;
    if (i < n - 1 || last == key) return i;
    return -1;
}

// 2. Indirect (Mutual) Recursion Example
void funcB(int n);
void funcA(int n) {
    if (n <= 0) return;
    printf("A(%d) -> ", n);
    funcB(n - 1);
}
void funcB(int n) {
    if (n <= 0) return;
    printf("B(%d) -> ", n);
    funcA(n / 2);
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "When is Linear Search (`O(N)`) preferred over Binary Search (`O(log N)`)?",
    shortAnswer: "Whenever the array is UNSORTED, stored as a Linked List (no random index `mid` access), or searched only once (sorting takes `O(N log N)` > `O(N)`).",
    explanation: "Binary search requires both random `O(1)` array indexing AND sorted order.",
  },
  {
    level: "basic",
    question: "What distinguishes Direct Recursion from Indirect (Mutual) Recursion?",
    shortAnswer: "Direct recursion calls itself (`f() -> f()`); Indirect recursion cycles across two or more functions (`A() -> B() -> A()`), requiring a forward prototype in C.",
    explanation: "In C, calling `funcB()` inside `funcA()` before `funcB` is defined requires declaring `void funcB(int n);` first.",
  },
  {
    level: "moderate",
    question: "Using 0-indexed Array Representation for a Binary Tree, what are the Left Child, Right Child, and Parent indices of node `i`?",
    shortAnswer: "Left = `2*i + 1`, Right = `2*i + 2`, Parent = `(i - 1) / 2` (for `i > 0`).",
    explanation: "This compact layout wastes zero pointer memory for Complete Binary Trees (like Binary Heaps!), while sparse skewed trees waste `2^h` empty array slots.",
  },
];

const NOTE = `SEARCHING FOUNDATIONS, RECURSION TAXONOMY & TREE ARRAY MAPPING
- Linear Search: O(N) worst/avg, works on unsorted arrays & linked lists. Sentinel variant cuts loop branches in half.
- Recursion types: Direct (f -> f), Indirect/Mutual (A -> B -> A with prototype), Tail (last op) vs Non-Tail (work on unwind).
- Binary Tree in 0-based array: left = 2*i + 1, right = 2*i + 2, parent = (i - 1) / 2.`;

const ARRAY_VALS = [42, 17, 9, 88, 25, 61, 33];

export default function Topic1() {
  const [target, setTarget] = useState(25);
  const [treeIdx, setTreeIdx] = useState(1);

  const matchIdx = ARRAY_VALS.indexOf(Number(target));
  const comparisons = matchIdx === -1 ? ARRAY_VALS.length : matchIdx + 1;
  const leftIdx = 2 * treeIdx + 1 < ARRAY_VALS.length ? 2 * treeIdx + 1 : null;
  const rightIdx = 2 * treeIdx + 2 < ARRAY_VALS.length ? 2 * treeIdx + 2 : null;
  const parentIdx = treeIdx > 0 ? Math.floor((treeIdx - 1) / 2) : null;

  return (
    <ReadinessLayout
      topicNumber={1}
      badgeText="LINEAR SEARCH · INDIRECT RECURSION · TREE ARRAY INDEXING"
      title="Foundational Mechanics:"
      highlightWord="Linear Search, Recursion Forms & Tree Arrays"
      subtitle="Master Linear & Sentinel Search preconditions, Direct vs Indirect Recursion prototypes in C, and 0-indexed Binary Tree array formulas (`2i+1`, `2i+2`) before diving into advanced structures."
      rules={[
        { title: "Linear vs Binary Search", detail: "Unsorted array / Linked List -> Linear Search O(N). Sorted Random-Access Array -> Binary Search O(log N)." },
        { title: "Forward Prototypes in C", detail: "Indirect recursion `A() -> B() -> A()` requires declaring `void funcB(...)` above `funcA`." },
        { title: "Implicit Tree Formulas", detail: "Left = `2i + 1`, Right = `2i + 2`, Parent = `(i - 1) / 2` powers Heaps and Segment Trees." },
      ]}
      codeTitle="linear_search_and_indirect_recursion.c"
      cCode={C_CODE}
      faqTitle="Topic 1 Mastery Check"
      faqSubtitle="Verify Linear Search trade-offs, Indirect Recursion, and Binary Tree array indexing"
      questions={QUESTIONS}
      noteTitle="Core Foundations Note: Linear Search & Tree Array Formula"
      noteText={NOTE}
      noteFileName="DSA_Topic1_CoreFoundations.txt"
      teacherTopic="Linear Search, Recursion Taxonomy & Tree Indexing"
      mentorAdvice="Click any array index in the Binary Tree Index Calculator below to verify how `2i+1`, `2i+2`, and `(i-1)/2` jump between parent and children without a single pointer!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-teal-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-teal-400" /> Linear Search Scanner (Unsorted Array)
          </h2>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {[42, 25, 33, 99].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setTarget(v)}
                className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${
                  target === v ? "bg-teal-500 text-slate-950 border-teal-300" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                Find {v}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 max-w-2xl font-mono text-xs">
          {ARRAY_VALS.map((val, idx) => {
            const visited = matchIdx === -1 ? true : idx <= matchIdx;
            const hit = idx === matchIdx;
            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-center ${
                  hit
                    ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold"
                    : visited
                    ? "bg-sky-950/50 border-sky-500/40 text-sky-200"
                    : "bg-slate-950 border-slate-800 text-slate-500"
                }`}
              >
                <div className="text-[10px] text-slate-400">i={idx}</div>
                <div className="text-sm font-bold text-white">{val}</div>
              </div>
            );
          })}
        </div>
        <div className="text-xs font-mono text-amber-300">
          {matchIdx !== -1
            ? `HIT at index ${matchIdx} after ${comparisons} comparison(s)! Binary Search CANNOT run without sorting first.`
            : `MISS (${target} not present): checked all ${comparisons} elements -> returned -1.`}
        </div>
      </section>

      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-sky-400" /> 0-Indexed Binary Tree Array Mapper (`left = 2i+1`, `right = 2i+2`)
        </h2>
        <div className="flex flex-wrap gap-2">
          {ARRAY_VALS.map((val, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setTreeIdx(idx)}
              className={`px-3 py-2 rounded-xl border font-mono text-xs cursor-pointer ${
                idx === treeIdx
                  ? "bg-sky-500 text-slate-950 border-sky-300 font-bold"
                  : idx === leftIdx || idx === rightIdx
                  ? "bg-emerald-950/50 border-emerald-400 text-emerald-200"
                  : idx === parentIdx
                  ? "bg-amber-950/50 border-amber-400 text-amber-200"
                  : "bg-slate-950 border-slate-800 text-slate-400"
              }`}
            >
              idx[{idx}] = {val}
            </button>
          ))}
        </div>
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs flex flex-wrap gap-4">
          <span className="text-sky-300">Selected i = <strong>{treeIdx}</strong> ({ARRAY_VALS[treeIdx]})</span>
          <span className="text-amber-300">Parent (i-1)/2 = <strong>{parentIdx === null ? "ROOT (None)" : `idx[${parentIdx}] (${ARRAY_VALS[parentIdx]})`}</strong></span>
          <span className="text-emerald-300">Left 2i+1 = <strong>{leftIdx === null ? "NULL" : `idx[${leftIdx}] (${ARRAY_VALS[leftIdx]})`}</strong></span>
          <span className="text-emerald-300">Right 2i+2 = <strong>{rightIdx === null ? "NULL" : `idx[${rightIdx}] (${ARRAY_VALS[rightIdx]})`}</strong></span>
        </div>
      </section>
    </ReadinessLayout>
  );
}
