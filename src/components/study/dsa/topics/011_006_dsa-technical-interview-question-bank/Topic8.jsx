import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC8_INTERVIEW_QS } from "./interviewBankPart3";
import { EXTRA_TOPIC8_QS } from "./interviewBankExtra";
import { HardDrive } from "lucide-react";

const ALL_T8 = [...TOPIC8_INTERVIEW_QS, ...EXTRA_TOPIC8_QS];

const C_CODE = `#include <stdio.h>

struct Unaligned { char c; double d; int i; }; // 24 Bytes (wasted holes!)
struct PackedMax { double d; int i; char c; }; // 16 Bytes (largest to smallest!)

int cmpSafe(const void *a, const void *b) {
    int va = *(const int *)a, vb = *(const int *)b;
    return (va > vb) - (va < vb); // Zero signed subtraction overflow!
}`;

const NOTE = `DSA INTERVIEW ROUND 8: C MEMORY, STRUCT ALIGNMENT & POINTER BUGS
- Struct Padding: Order fields largest-to-smallest (double -> int -> char) to minimize CPU alignment holes.
- Memory Leak vs Dangling Pointer: Leak loses all pointers to live heap memory; Dangling points to freed/popped memory!
- const Rules (Right-to-Left): const int *p (read-only value) vs int * const p (fixed address).
- Double Pointers (**headRef): Required in C ONLY when re-aiming the caller's pointer itself (Node **ref).
- Shallow vs Deep Copy: Copying pointer-owning structs shares heap pointers unless nodes are freshly malloc()'d!`;

export default function Topic8() {
  return (
    <InterviewChapterLayout
      topicNumber={8}
      badgeText={`${ALL_T8.length} INTERVIEW Q&AS · STRUCT PADDING · LEAKS · CONST · SHALLOW COPY`}
      title="C Memory & Pointer Debugging:"
      highlightWord="Struct Alignment, Leaks, Dangling Pointers & Const"
      subtitle="Crack C-specific DSA questions cleanly: 64-bit byte alignment (`24B` vs `16B`), pass-by-value `Node **`, const pointer syntax, shallow vs deep struct copies, and safe `qsort` comparators."
      questions={ALL_T8}
      cCode={C_CODE}
      codeTitle="struct_alignment_and_safe_qsort.c"
      noteTitle="DSA Interview Sheet 8: C Memory & Pointer Debugging"
      noteText={NOTE}
      noteFileName="DSA_Interview_8_CMemoryPointers.txt"
      teacherTopic="C Memory Layout & Pointer Debugging Interviews"
      mentorAdvice="When asked struct size on 64-bit C, draw the exact byte offsets (`0, +8, +16`) and remember trailing alignment up to a multiple of the largest field!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-amber-400" /> Whiteboard Byte Map: <code className="font-mono text-rose-300">24B</code> Unaligned vs <code className="font-mono text-emerald-300">16B</code> Sorted Struct
        </h2>
        <div className="space-y-2 font-mono text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-rose-500/30 text-slate-200">
            struct A &#123; char c; double d; int i; &#125;: [c:1B] <span className="text-rose-400">[pad:7B]</span> [double d:8B] [int i:4B] <span className="text-rose-400">[tail:4B]</span> = <strong className="text-rose-300">24 Bytes</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 text-slate-200">
            struct B &#123; double d; int i; char c; &#125;: [double d:8B] [int i:4B] [c:1B] <span className="text-amber-300">[tail:3B]</span> = <strong className="text-emerald-300">16 Bytes (Saved 33%!)</strong>
          </div>
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
