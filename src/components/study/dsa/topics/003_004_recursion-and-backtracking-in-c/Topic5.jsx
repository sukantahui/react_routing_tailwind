import React, { useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { Grid3X3, Eye, EyeOff } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdbool.h>

bool isSafeSudoku(int b[9][9], int r, int c, int d) {
    int br = (r / 3) * 3, bc = (c / 3) * 3;
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == d) return false;                  // Row check
        if (b[i][c] == d) return false;                  // Column check
        if (b[br + i / 3][bc + i % 3] == d) return false;// 3x3 Box check!
    }
    return true;
}

bool solveSudoku(int b[9][9]) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (b[r][c] == 0) {
                for (int d = 1; d <= 9; d++) {
                    if (isSafeSudoku(b, r, c, d)) {
                        b[r][c] = d;
                        if (solveSudoku(b)) return true; // Early return on first valid grid
                        b[r][c] = 0;                     // Backtrack empty cell
                    }
                }
                return false; // Trigger backtrack to previous cell!
            }
        }
    }
    return true; // All 81 cells filled validly!
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "What does `b[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3]` iterate over in Sudoku backtracking?",
    shortAnswer: "All 9 cells of the exact `3x3` sub-box containing `(r, c)` inside a single `0..8` loop.",
    explanation: "`(r / 3) * 3` snaps any row index `0..8` down to box top row `0, 3, 6`, and `i / 3` & `i % 3` visit all 3x3 offsets in one clean loop.",
  },
  {
    level: "basic",
    question: "In Combination Sum (target = T with sorted candidates), when can you use `break` instead of `continue`?",
    shortAnswer: "As soon as `candidates[i] > rem`, because sorting guarantees every later candidate also exceeds `rem`!",
    explanation: "Sorted order + `if (candidates[i] > rem) break;` cuts exponential branches dramatically without changing output.",
  },
  {
    level: "moderate",
    question: "Why does `solveSudoku` return `bool` instead of `void`?",
    shortAnswer: "So that once one valid solved 9x9 board is found (`return true`), all caller stack frames immediately unwind without overwriting the solution with `b[r][c] = 0`!",
    explanation: "Compare with N-Queens (where `void` finds ALL solutions); `bool` stops on the FIRST valid assignment.",
  },
];

const NOTE = `RECURSION TOPIC 5: SUDOKU 3x3 BOX INDEXING & PRUNING DRILLS
- Single-loop 3x3 box scan: rBox = 3*(r/3) + i/3, cBox = 3*(c/3) + i%3 for i = 0..8.
- Return bool in Backtracking when you want ONLY ONE valid solution (preserving filled cells).
- Use break in Combination Sum on sorted candidates when candidate[i] > remainingTarget.`;

const DRILLS = [
  {
    title: "Drill 1: Call Stack Max Depth of Binary Tree DFS",
    prompt: "A binary tree has 1,023 nodes and height 9. What is the maximum active Recursion Call Stack depth during Preorder DFS?",
    ans: "10 stack frames (height + 1). Even with 1,023 total calls, finished left-subtree frames pop before right branches run, giving O(h) = O(log N) memory.",
  },
  {
    title: "Drill 2: Sudoku Box Anchor Coordinates",
    prompt: "Given cell `(r = 7, c = 5)` in a 9×9 Sudoku grid, what are the top-left corner `(br, bc)` and all 9 cells of its 3×3 sub-box?",
    ans: "`br = (7 / 3) * 3 = 6`, `bc = (5 / 3) * 3 = 3`. The box spans rows `6..8` and cols `3..5`!",
  },
  {
    title: "Drill 3: Combination Sum Deduplication",
    prompt: "In Combination Sum II (`[1, 1, 2, 5]`, target `3`), how do you avoid generating `[1, 2]` TWICE without using a HashSet?",
    ans: "Sort first, then inside the `for (i = start; i < n; i++)` loop add `if (i > start && arr[i] == arr[i - 1]) continue;` so duplicate siblings at the same tree depth are skipped while allowing `[1, 1]` vertically!",
  },
  {
    title: "Drill 4: Missing Backtrack Undo Bug",
    prompt: "You modify `path` before recursion and pass `solve(idx + 1)` without popping. What symptom shows up in stdout?",
    ans: "Wait-state corruption: previously visited elements leak into subsequent subsets/permutations, yielding oversized junk sequences.",
  },
];

export default function Topic5() {
  const [cell, setCell] = useState({ r: 4, c: 7 });
  const [openDrills, setOpenDrills] = useState({});
  const br = Math.floor(cell.r / 3) * 3;
  const bc = Math.floor(cell.c / 3) * 3;

  return (
    <RecursionLayout
      topicNumber={5}
      badgeText="SUDOKU BOX MATH · SORT-PRUNE · EXAM DRILLS"
      title="Constraint Synthesis:"
      highlightWord="Sudoku 3×3 Pruning & Exam Drills"
      subtitle="Master the integer division formula that locks onto any 3×3 Sudoku box in O(1), early return vs all-solutions backtracking, and 4 classic trace drills."
      rules={[
        { title: "Box Formula (r/3)*3", detail: "Integer division truncates `r=0..8` cleanly into box anchors `{0, 3, 6}` without look-up tables." },
        { title: "First vs All Solutions", detail: "Return `bool` and propagate `true` to keep one solution intact; return `void` to collect every solution." },
        { title: "Skip Same-Level Dupes", detail: "Sorting + `i > start && arr[i] == arr[i-1]` eliminates duplicate combinations in O(1) space." },
      ]}
      codeTitle="sudoku_solver_and_pruning.c"
      cCode={C_CODE}
      faqTitle="Topic 5 Mastery Check"
      faqSubtitle="Verify box indexing, early-exit bool backtracking, and duplicate pruning"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 5: Sudoku & Pruning Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic5_SudokuDrills.txt"
      teacherTopic="Sudoku Backtracking & Exam Drills"
      mentorAdvice="Click any cell in the 9×9 Sudoku grid below to watch the formula `3*(r/3), 3*(c/3)` highlight its exact Row, Column, and 3×3 Sub-box constraints!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-5 shadow-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Grid3X3 className="w-5 h-5 text-sky-400" /> Interactive 9×9 Sudoku Constraint Inspector
        </h2>
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300">
          Selected Cell ({cell.r}, {cell.c}) -&gt; Row {cell.r} · Col {cell.c} · Box Anchor (br = {br}, bc = {bc}) = Rows {br}..{br + 2}, Cols {bc}..{bc + 2}
        </div>
        <div className="grid grid-cols-9 gap-1 max-w-[340px] mx-auto bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 9 }).map((__, c) => {
              const isSelected = r === cell.r && c === cell.c;
              const inBox = r >= br && r < br + 3 && c >= bc && c < bc + 3;
              const inCross = r === cell.r || c === cell.c;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => setCell({ r, c })}
                  className={`aspect-square rounded text-[10px] font-mono font-bold cursor-pointer border ${
                    isSelected
                      ? "bg-amber-400 text-slate-950 border-white"
                      : inBox
                      ? "bg-sky-500/25 text-sky-200 border-sky-400/50"
                      : inCross
                      ? "bg-indigo-500/20 text-indigo-200 border-indigo-400/40"
                      : "bg-slate-900 text-slate-500 border-slate-800"
                  }`}
                >
                  {r},{c}
                </button>
              );
            })
          )}
        </div>
      </section>

      <section className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white">Pen-and-Paper Backtracking Drills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DRILLS.map((d, i) => {
            const shown = !!openDrills[i];
            return (
              <div key={i} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2.5">
                <div className="text-xs font-bold text-emerald-400">{d.title}</div>
                <p className="text-xs text-slate-200 leading-relaxed">{d.prompt}</p>
                <button
                  type="button"
                  onClick={() => setOpenDrills((o) => ({ ...o, [i]: !o[i] }))}
                  className="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {shown ? "Hide Solution" : "Reveal Solution"}
                </button>
                {shown && (
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                    {d.ans}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </RecursionLayout>
  );
}
