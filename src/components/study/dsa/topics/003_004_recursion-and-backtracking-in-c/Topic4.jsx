import React, { useMemo, useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { Crown, RotateCcw, SkipBack, SkipForward } from "lucide-react";

const C_CODE = `#include <stdio.h>
#define MAXN 10

int colUsed[MAXN], d1Used[2 * MAXN], d2Used[2 * MAXN];
int board[MAXN];

void solveNQueens(int r, int n, int *solCount) {
    if (r == n) {
        (*solCount)++;
        printf("Solution #%d: [ ", *solCount);
        for (int i = 0; i < n; i++) printf("%d ", board[i]);
        printf("]\\n");
        return;
    }
    for (int c = 0; c < n; c++) {
        int d1 = r - c + (n - 1); // Main diagonal ID (\`)
        int d2 = r + c;           // Anti-diagonal ID (/)
        if (!colUsed[c] && !d1Used[d1] && !d2Used[d2]) {
            board[r] = c;
            colUsed[c] = d1Used[d1] = d2Used[d2] = 1; // CHOOSE (O(1) mark!)
            solveNQueens(r + 1, n, solCount);
            colUsed[c] = d1Used[d1] = d2Used[d2] = 0; // UNDO (Backtrack!)
        }
    }
}

int main(void) {
    int sols = 0;
    solveNQueens(0, 4, &sols);
    printf("Total 4-Queen Solutions = %d\\n", sols);
    return 0;
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "How does `d1 = r - c + (n - 1)` identify every top-left-to-bottom-right diagonal in O(1) time?",
    shortAnswer: "Moving down-right adds +1 to both `r` and `c`, so `r - c` stays constant across the entire diagonal; adding `(n - 1)` shifts negative indices cleanly >= 0.",
    explanation: "Instead of looping upward along diagonals inside `isSafe()` in O(N), storing `colUsed[c]`, `d1Used[r-c+n-1]`, and `d2Used[r+c]` validates safety in O(1)!",
  },
  {
    level: "basic",
    question: "Why can `solveNQueens(r, n)` skip checking same-row collisions altogether?",
    shortAnswer: "Because each recursive depth `r` places strictly ONE queen in row `r` before recursing to `r + 1`.",
    explanation: "Row uniqueness is guaranteed by the recursion structure itself (`row r -> row r+1`), pruning 99% of invalid `N^N` combinations early!",
  },
  {
    level: "basic",
    question: "How many valid N-Queens solutions exist for `N = 4`, `N = 5`, and `N = 8`?",
    shortAnswer: "N = 4 has 2 solutions; N = 5 has 10; N = 8 has 92.",
    explanation: "Wait: for `N = 2` and `N = 3`, ZERO valid placements exist because diagonals cover the remaining cells.",
  },
];

const NOTE = `RECURSION TOPIC 4: N-QUEENS & O(1) DIAGONAL ARRAYS
- Place 1 Queen per row (r = 0..n-1), eliminating horizontal conflict checks automatically.
- Columns: colUsed[c]
- Main Diagonals (\\): d1Used[r - c + n - 1] (index range 0..2n-2)
- Anti Diagonals (/): d2Used[r + c] (index range 0..2n-2)
- Mark all 3 before solveNQueens(r+1), unmark all 3 after return!`;

function traceNQueens(n) {
  const col = Array(n).fill(false);
  const d1 = Array(2 * n).fill(false);
  const d2 = Array(2 * n).fill(false);
  const pos = Array(n).fill(-1);
  const frames = [];
  const sols = [];
  const MAX_FRAMES = 55;

  const solve = (r) => {
    if (frames.length >= MAX_FRAMES) return;
    if (r === n) {
      sols.push([...pos]);
      frames.push({
        pos: [...pos], tryCell: null, conflict: null, solved: true,
        msg: `SOLUTION #${sols.length} FOUND: Columns [${pos.join(", ")}] — backtracking to find more!`,
      });
      return;
    }
    for (let c = 0; c < n; c++) {
      if (frames.length >= MAX_FRAMES) break;
      const k1 = r - c + (n - 1);
      const k2 = r + c;
      if (col[c] || d1[k1] || d2[k2]) {
        const why = col[c] ? `Col ${c}` : d1[k1] ? `Main-Diag (r-c)` : `Anti-Diag (r+c)`;
        frames.push({
          pos: [...pos], tryCell: [r, c], conflict: why,
          msg: `Pruned (${r},${c}): conflicts on ${why}! Skipping entire subtree.`,
        });
      } else {
        pos[r] = c;
        col[c] = d1[k1] = d2[k2] = true;
        frames.push({
          pos: [...pos], tryCell: [r, c], conflict: null,
          msg: `Placed Q at (${r},${c}) cleanly -> recursing to Row ${r + 1}.`,
        });
        solve(r + 1);
        pos[r] = -1;
        col[c] = d1[k1] = d2[k2] = false;
      }
    }
  };
  solve(0);
  return { frames, sols };
}

export default function Topic4() {
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);
  const trace = useMemo(() => traceNQueens(n), [n]);
  const cur = trace.frames[Math.min(step, trace.frames.length - 1)];

  return (
    <RecursionLayout
      topicNumber={4}
      badgeText="CONSTRAINT PRUNING · O(1) DIAGONALS · N-QUEENS"
      title="Constraint Backtracking:"
      highlightWord="N-Queens & Diagonal Arrays"
      subtitle="Watch branch-and-bound pruning chop off dead subtrees immediately using constant-time Column and Diagonal lookup arrays."
      rules={[
        { title: "1 Queen Per Row", detail: "Advancing recursion parameter `r + 1` removes row checks from the algorithm completely." },
        { title: "O(1) Safety Check", detail: "Check `col[c]`, `d1[r-c+n-1]`, and `d2[r+c]` instead of scanning the chessboard!" },
        { title: "Early Branch Pruning", detail: "Whenever a placement fails safety, the entire subtree beneath it is pruned without recursing." },
      ]}
      codeTitle="n_queens_diagonal_pruning.c"
      cCode={C_CODE}
      faqTitle="Topic 4 Mastery Check"
      faqSubtitle="Verify Diagonal formulas, O(1) bit/array tracking, and pruning power"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 4: N-Queens Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic4_NQueens.txt"
      teacherTopic="N-Queens & Diagonal Pruning"
      mentorAdvice="Memorize the two diagonal expressions `r + c` and `r - c + (n - 1)`. Every diagonal matrix problem from N-Queens to Bishop attacks reuses those exact formulas!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-400" /> Interactive {n}-Queens Pruning Simulator
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {[4, 5, 6].map((nv) => (
              <button
                key={nv}
                type="button"
                onClick={() => { setN(nv); setStep(0); }}
                className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${n === nv ? "bg-sky-600 border-sky-400 text-white" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                N = {nv}
              </button>
            ))}
            <button type="button" onClick={() => setStep(0)} className="p-1.5 rounded-lg bg-slate-800 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))} className="px-3 py-1 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={step >= trace.frames.length - 1} onClick={() => setStep((s) => Math.min(trace.frames.length - 1, s + 1))} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-sky-300">{step + 1}/{trace.frames.length}</span>
          </div>
        </div>

        <div className={`p-3.5 rounded-xl border font-mono text-xs ${cur.solved ? "bg-emerald-950/50 border-emerald-500 text-emerald-300" : cur.conflict ? "bg-rose-950/50 border-rose-500/50 text-rose-300" : "bg-slate-950 border-slate-800 text-sky-300"}`}>
          {cur.msg}
        </div>

        <div
          className="grid gap-1 max-w-[300px] mx-auto bg-slate-950 p-3 rounded-2xl border border-slate-800"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: n }).map((_, r) =>
            Array.from({ length: n }).map((__, c) => {
              const hasQ = cur.pos[r] === c;
              const isTry = cur.tryCell && cur.tryCell[0] === r && cur.tryCell[1] === c;
              const isDark = (r + c) % 2 === 1;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`aspect-square rounded-lg flex items-center justify-center font-bold text-sm border ${
                    hasQ
                      ? "bg-emerald-500/25 border-emerald-400 text-amber-300"
                      : isTry && cur.conflict
                      ? "bg-rose-600/40 border-rose-400 text-rose-200"
                      : isDark
                      ? "bg-slate-900 border-slate-800 text-slate-600"
                      : "bg-slate-800/40 border-slate-800 text-slate-600"
                  }`}
                >
                  {hasQ ? "♛" : isTry && cur.conflict ? "✕" : ""}
                </div>
              );
            })
          )}
        </div>
      </section>
    </RecursionLayout>
  );
}
