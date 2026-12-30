import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC5_INTERVIEW_QS } from "./interviewBankPart3";
import { EXTRA_TOPIC5_QS } from "./interviewBankExtra";
import { Type } from "lucide-react";

const ALL_T5 = [...TOPIC5_INTERVIEW_QS, ...EXTRA_TOPIC5_QS];

const C_CODE = `#include <stdio.h>
#include <string.h>

void computeLPS(const char *pat, int m, int lps[]) {
    int len = 0;
    lps[0] = 0;
    for (int i = 1; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len != 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
}`;

const NOTE = `DSA INTERVIEW ROUND 5: STRINGS, TRIES & PATTERN MATCHING
- KMP LPS: lps[j-1] stores longest proper prefix == suffix so text pointer i NEVER moves backward (O(N+M)).
- Rabin-Karp: Rolling Hash shifts in O(1); always add +prime before modulo if subtraction turns negative in C.
- Trie vs HashMap: Tries answer startsWith(prefix) in O(L) regardless of word count; HashMap scans all keys!
- Palindromes: Expand-Around-Center checks odd (i, i) AND even (i, i+1) centers in O(N^2) time, O(1) space.
- C Strings: Cache strlen(s) BEFORE loops — calling strlen(s) inside a for condition turns O(N) into O(N^2)!`;

export default function Topic5() {
  return (
    <InterviewChapterLayout
      topicNumber={5}
      badgeText={`${ALL_T5.length} INTERVIEW Q&AS · KMP · RABIN-KARP · TRIES · WORD BREAK`}
      title="String & Trie Interviews:"
      highlightWord="KMP, Rolling Hash, Prefix Trees & C Strings"
      subtitle="Explain clearly why KMP never steps backward, why Tries crush Hash Maps on autocomplete, how Rolling Hash slides in O(1), and why `strlen()` inside C loops costs O(N^2)."
      questions={ALL_T5}
      cCode={C_CODE}
      codeTitle="kmp_lps_table_builder.c"
      noteTitle="DSA Interview Sheet 5: Strings & Tries"
      noteText={NOTE}
      noteFileName="DSA_Interview_5_StringsTries.txt"
      teacherTopic="Strings, Tries & Pattern Matching Interviews"
      mentorAdvice="Always trace `lps[]` on pattern `'ABABC'` (`[0, 0, 1, 2, 0]`) — string questions become easy once you show how `j` falls back while `i` never retreats!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Type className="w-5 h-5 text-sky-400" /> Whiteboard Trace: KMP LPS Array for <code className="font-mono text-sky-300">&quot;ABABC&quot;</code>
        </h2>
        <div className="grid grid-cols-5 gap-2 max-w-md font-mono text-xs text-center">
          {[
            { ch: "A", lps: 0 },
            { ch: "B", lps: 0 },
            { ch: "A", lps: 1 },
            { ch: "B", lps: 2 },
            { ch: "C", lps: 0 },
          ].map((c, i) => (
            <div key={i} className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 space-y-1">
              <div className="text-slate-400 text-[10px]">pat[{i}]</div>
              <div className="text-base font-bold text-white">{c.ch}</div>
              <div className="text-emerald-300 font-bold">lps={c.lps}</div>
            </div>
          ))}
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
