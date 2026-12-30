import React, { useState } from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC0_INTERVIEW_QS } from "./interviewBankPart1";
import { Cpu } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

// Classic whiteboard: Dutch National Flag O(N) one-pass 0/1/2 sort in C
void sortColors(int a[], int n) {
    int low = 0, mid = 0, high = n - 1;
    while (mid <= high) {
        if (a[mid] == 0) {
            int t = a[low]; a[low] = a[mid]; a[mid] = t;
            low++; mid++;
        } else if (a[mid] == 1) {
            mid++;
        } else {
            int t = a[mid]; a[mid] = a[high]; a[high] = t;
            high--; // Do NOT advance mid until swapped incoming item is checked!
        }
    }
}`;

const NOTE = `DSA INTERVIEW ROUND 0: ARRAYS, LINKED LISTS, STACKS & QUEUES
- Pointer Math: arr[i] == *(arr + i) == i[arr]; sizeof(arr) != sizeof(ptr).
- Dynamic Array: 2x realloc doubling = Amortized O(1) push; check temp ptr before overwriting!
- Dutch Flag: Never increment mid++ after swapping arr[mid] with arr[high].
- Subarray Sum w/ Negatives: Prefix Sum + HashMap (seed map[0] = 1).
- Singly Linked List (head + tail): O(1) Head & Tail insert; keep tail synced on tail delete & reversal.
- Floyd Cycle: Reset entry = head, step both 1x to hit Loop Start S.
- LRU Cache: HashMap + Doubly Linked List w/ dummyHead & dummyTail = O(1) get/put.`;

export default function Topic0() {
  const [idx, setIdx] = useState(2);
  const vals = [10, 20, 30, 40];
  const base = 0x1000;
  const addrHex = `0x${(base + idx * 4).toString(16).toUpperCase()}`;

  return (
    <InterviewChapterLayout
      topicNumber={0}
      badgeText="12 INTERVIEW Q&AS · WHITEBOARD VISUAL · RUNNABLE C LAB"
      title="Linear DS Interviews:"
      highlightWord="Arrays, C Pointers, Linked Lists & Stacks/Queues"
      subtitle="Master the exact whiteboard and C pointer questions interviewers ask across Arrays, Prefix Sums, Floyd Cycle Proofs, LRU Cache, Monotonic Stacks, and Circular Queues."
      questions={TOPIC0_INTERVIEW_QS}
      cCode={C_CODE}
      codeTitle="dutch_national_flag_whiteboard.c"
      noteTitle="DSA Interview Sheet 0: Linear Data Structures"
      noteText={NOTE}
      noteFileName="DSA_Interview_0_LinearDS.txt"
      teacherTopic="Linear DSA Technical Interviews"
      mentorAdvice="Always mention BOTH Time & Space complexity and state boundary guards (empty list, negative numbers, realloc NULL check) before writing C code!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-sky-400" /> Whiteboard Visual: Why <code className="font-mono text-sky-300">arr[{idx}] == *(arr + {idx}) == {idx}[arr]</code>
          </h2>
          <div className="flex gap-1.5 text-xs font-mono">
            {vals.map((v, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer font-bold ${
                  idx === i ? "bg-sky-500 text-slate-950 border-sky-300" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                i = {i}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 640 120" className="w-full max-h-[145px] bg-slate-950 border border-slate-800 rounded-2xl">
          {vals.map((v, i) => {
            const x = 40 + i * 145;
            const active = i === idx;
            const cellAddr = `0x${(base + i * 4).toString(16).toUpperCase()}`;
            return (
              <g key={i} transform={`translate(${x}, 22)`}>
                <rect
                  width="125"
                  height="64"
                  rx="12"
                  fill={active ? "#0c4a6e" : "#0f172a"}
                  stroke={active ? "#38bdf8" : "#334155"}
                  strokeWidth={active ? "2.5" : "1.5"}
                />
                <text x="62" y="18" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  {cellAddr} (+{i * 4}B)
                </text>
                <text x="62" y="42" textAnchor="middle" fill="#ffffff" fontSize="16" fontFamily="monospace" fontWeight="bold">
                  {v}
                </text>
                <text x="62" y="57" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  arr[{i}] / {i}[arr]
                </text>
              </g>
            );
          })}
        </svg>
        <div className="text-xs font-mono text-emerald-300 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2">
          Compiler Translation: arr[{idx}] -&gt; *(0x1000 + {idx} * 4 bytes) -&gt; read RAM at {addrHex} = <strong>{vals[idx]}</strong>
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
