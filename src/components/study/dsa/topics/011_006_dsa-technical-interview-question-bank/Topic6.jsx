import React, { useState } from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC6_INTERVIEW_QS } from "./interviewBankPart3";
import { EXTRA_TOPIC6_QS } from "./interviewBankExtra";
import { Binary } from "lucide-react";

const ALL_T6 = [...TOPIC6_INTERVIEW_QS, ...EXTRA_TOPIC6_QS];

const C_CODE = `#include <stdio.h>
#include <stdint.h>

// Find unique element when every other element appears 3 times (O(N), O(1))
int singleNumberIII_triples(const int arr[], int n) {
    uint32_t ans = 0;
    for (int b = 0; b < 32; b++) {
        int sum = 0;
        for (int i = 0; i < n; i++)
            sum += (((uint32_t)arr[i] >> b) & 1U);
        if (sum % 3 != 0) ans |= (1U << b);
    }
    return (int)ans;
}`;

const NOTE = `DSA INTERVIEW ROUND 6: BIT MANIPULATION & BITMASKS
- Single Unique XOR: x^x = 0, x^0 = x; for TWO uniques split by lowest differing bit unsigned diff = xorAll & (~xorAll + 1u).
- n & (n - 1): Clears the lowest set 1-bit -> Power of Two (n > 0 && !(n & (n - 1))), Brian Kernighan popcount.
- Subset Bitmask: Mask 0..(1<<n)-1 tests (mask & (1U << i)) — use unsigned 1U/1ULL in C!
- Modulo-3 Bit Sum: Count each bit column mod 3 in uint32_t to find single non-triplet in O(N) time, O(1) space.`;

export default function Topic6() {
  const [val, setVal] = useState(12);
  const bin = (n) => (n >>> 0).toString(2).padStart(6, "0");
  const cleared = val & (val - 1);

  return (
    <InterviewChapterLayout
      topicNumber={6}
      badgeText={`${ALL_T6.length} INTERVIEW Q&AS · XOR · KERNIGHAN · BITMASKS · ENDIANNESS`}
      title="Bit Manipulation Interviews:"
      highlightWord="XOR Splitting, Bit Hacks & Signed Shift Traps"
      subtitle="Master binary intuition cleanly: how `n & (n - 1)` strips the rightmost `1`, splitting two unique XOR numbers, bit-modulo 3 counting, and C unsigned shift safety."
      questions={ALL_T6}
      cCode={C_CODE}
      codeTitle="single_number_triples_bit_count.c"
      noteTitle="DSA Interview Sheet 6: Bit Manipulation"
      noteText={NOTE}
      noteFileName="DSA_Interview_6_BitManipulation.txt"
      teacherTopic="Bit Manipulation & Bitmasks Interviews"
      mentorAdvice="Toggle `12`, `8`, `10`, or `7` in the binary inspector below to watch `n & (n - 1)` wipe out ONLY the lowest set `1` bit!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Binary className="w-5 h-5 text-sky-400" /> Interactive Bit Inspector: <code className="font-mono text-sky-300">n &amp; (n - 1)</code>
          </h2>
          <div className="flex gap-1.5 text-xs font-mono">
            {[7, 8, 10, 12, 16].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setVal(n)}
                className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                  val === n ? "bg-sky-500 text-slate-950 border-sky-300" : "bg-slate-950 border-slate-700 text-slate-300"
                }`}
              >
                n = {n}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs space-y-1.5">
          <div>  n     = {bin(val)} ({val})</div>
          <div>  n - 1 = {bin(val - 1)} ({val - 1})</div>
          <div className="text-emerald-300 font-bold border-t border-slate-800 pt-1">
            n &amp; (n-1) = {bin(cleared)} ({cleared}) {cleared === 0 ? "-> POWER OF 2!" : "-> Lowest 1 cleared"}
          </div>
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
