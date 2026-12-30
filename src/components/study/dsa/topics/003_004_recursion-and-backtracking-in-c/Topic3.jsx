import React, { useMemo, useState } from "react";
import { RecursionLayout } from "./recursionShared";
import { Navigation, RotateCcw, SkipBack, SkipForward } from "lucide-react";

const C_CODE = `#include <stdio.h>
#define N 4

const int dr[] = {1, 0, 0, -1}; // D, L, R, U (lexicographical order!)
const int dc[] = {0, -1, 1, 0};
const char dirChar[] = "DLRU";

void solveMaze(int maze[N][N], int vis[N][N], int r, int c, char path[], int len) {
    if (r == N - 1 && c == N - 1) {
        path[len] = '\\0';
        printf("Path: %s\\n", path);
        return;
    }
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < N && nc >= 0 && nc < N && maze[nr][nc] == 1 && !vis[nr][nc]) {
            vis[nr][nc] = 1;                 // 1. Mark Visited (Choose)
            path[len] = dirChar[d];
            solveMaze(maze, vis, nr, nc, path, len + 1); // 2. Explore
            vis[nr][nc] = 0;                 // 3. Unmark (Backtrack!)
        }
    }
}

int main(void) {
    int maze[N][N] = {
        {1, 0, 0, 0},
        {1, 1, 0, 1},
        {1, 1, 0, 0},
        {0, 1, 1, 1}
    };
    int vis[N][N] = {{1, 0}};
    char path[32];
    solveMaze(maze, vis, 0, 0, path, 0);
    return 0;
}`;

const QUESTIONS = [
  {
    level: "basic",
    question: "Why MUST `solveMaze()` reset `vis[nr][nc] = 0` after returning from the recursive call?",
    shortAnswer: "To allow DIFFERENT valid paths to reuse cell `(nr, nc)` after backtracking from a dead end or finishing one route.",
    explanation: "Unlike BFS/DFS reachability (which visits each cell once forever), all-paths Backtracking only blocks cells currently on the ACTIVE call-stack path.",
  },
  {
    level: "moderate",
    question: "How do `dr/dc = {D, L, R, U}` produce sorted lexicographical paths (`DDRDRR`) automatically without sorting afterward?",
    shortAnswer: "Because the character order `'D' < 'L' < 'R' < 'U'` is explored alphabetically at every cell.",
    explanation: "Trying branches in strict ASCII order `'D'`, `'L'`, `'R'`, `'U'` guarantees paths print in sorted alphabetical sequence.",
  },
  {
    level: "advanced",
    question: "What is the worst-case time complexity of finding all 4-way paths in an open `N x N` Rat Maze?",
    shortAnswer: "O(3^(N^2)) worst-case time, with O(N^2) recursion stack space.",
    explanation: "From every cell (except the cell we just came from), up to 3 unvisited directions remain open across `N^2` grid cells.",
  },
];

const NOTE = `RECURSION TOPIC 3: RAT IN A MAZE (4-WAY GRID BACKTRACKING)
- Direction arrays dr[]={1,0,0,-1}, dc[]={0,-1,1,0} match "DLRU" in alphabetical order.
- Mark vis[nr][nc] = 1 BEFORE recursion; reset vis[nr][nc] = 0 AFTER recursion!
- Forgetting to unmark vis[nr][nc] misses alternative routes through shared corridor intersections.`;

const PRESETS = {
  classic: [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [1, 1, 0, 0],
    [0, 1, 1, 1],
  ],
  branching: [
    [1, 1, 1, 0],
    [1, 0, 1, 1],
    [1, 1, 0, 1],
    [0, 1, 1, 1],
  ],
  deadend: [
    [1, 1, 1, 1],
    [1, 0, 0, 0],
    [1, 1, 1, 0],
    [0, 0, 1, 1],
  ],
};

function traceMazeSolver(grid) {
  const N = 4;
  const dirs = [
    { dr: 1, dc: 0, ch: "D" },
    { dr: 0, dc: -1, ch: "L" },
    { dr: 0, dc: 1, ch: "R" },
    { dr: -1, dc: 0, ch: "U" },
  ];
  const vis = Array.from({ length: N }, () => Array(N).fill(false));
  const frames = [];
  const foundPaths = [];
  const MAX_FRAMES = 45;

  vis[0][0] = true;
  frames.push({ r: 0, c: 0, path: "", vis: vis.map((row) => [...row]), msg: "Start at (0,0). Marked visited[0][0] = 1." });

  const dfs = (r, c, path) => {
    if (frames.length >= MAX_FRAMES) return;
    if (r === N - 1 && c === N - 1) {
      foundPaths.push(path);
      frames.push({
        r, c, path, vis: vis.map((row) => [...row]), found: true,
        msg: `GOAL REACHED! Recorded valid path "${path}" -> unwinding to search alternatives.`,
      });
      return;
    }
    for (const { dr, dc, ch } of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < N && nc >= 0 && nc < N && grid[nr][nc] === 1 && !vis[nr][nc]) {
        vis[nr][nc] = true;
        if (frames.length < MAX_FRAMES) {
          frames.push({
            r: nr, c: nc, path: path + ch, vis: vis.map((row) => [...row]),
            msg: `Step '${ch}' to (${nr},${nc}). Path so far: "${path + ch}"`,
          });
        }
        dfs(nr, nc, path + ch);
        vis[nr][nc] = false;
        if (frames.length < MAX_FRAMES) {
          frames.push({
            r, c, path, vis: vis.map((row) => [...row]), backtrack: true,
            msg: `Backtrack from (${nr},${nc}) -> reset vis[${nr}][${nc}] = 0 at (${r},${c}).`,
          });
        }
      }
    }
  };

  dfs(0, 0, "");
  return { frames, foundPaths };
}

export default function Topic3() {
  const [grid, setGrid] = useState(PRESETS.classic);
  const [step, setStep] = useState(0);
  const trace = useMemo(() => traceMazeSolver(grid), [grid]);
  const cur = trace.frames[Math.min(step, trace.frames.length - 1)];

  const toggleCell = (r, c) => {
    if ((r === 0 && c === 0) || (r === 3 && c === 3)) return;
    setGrid((g) => g.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? (v ? 0 : 1) : v))));
    setStep(0);
  };

  return (
    <RecursionLayout
      topicNumber={3}
      badgeText="GRID BACKTRACKING · D-L-R-U · VISITED CLEANUP"
      title="Grid Backtracking:"
      highlightWord="Rat in a Maze (4-Way)"
      subtitle="Explore 4-directional grid traversal using delta arrays (`dr`, `dc`), dead-end detection, and backtracking `vis[r][c] = 0` restoration."
      rules={[
        { title: "D -> L -> R -> U Order", detail: "Trying Down, Left, Right, Up yields lexicographically sorted solution strings naturally." },
        { title: "Cycle Guard vis[][]", detail: "Without `vis[nr][nc]`, a rat could loop infinitely between two open cells: Right -> Left -> Right." },
        { title: "Unmark After Return", detail: "Reset `vis[nr][nc] = 0` right after the recursive call so alternate routes can cross that junction." },
      ]}
      codeTitle="rat_in_a_maze_4way.c"
      cCode={C_CODE}
      faqTitle="Topic 3 Mastery Check"
      faqSubtitle="Verify 4-way bounds, visited restoration, and path counts"
      questions={QUESTIONS}
      noteTitle="Recursion Topic 3: Rat in a Maze Study Note"
      noteText={NOTE}
      noteFileName="Recursion_Topic3_RatInMaze.txt"
      teacherTopic="Rat in a Maze 4-Way Backtracking"
      mentorAdvice="Click any middle grid tile below to toggle a wall (0) or open corridor (1), then step through how the solver backtracks out of dead ends!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-sky-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-sky-400" /> Interactive 4×4 Rat in a Maze Stepper
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {Object.keys(PRESETS).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => { setGrid(PRESETS[key]); setStep(0); }}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 capitalize font-semibold cursor-pointer"
              >
                {key}
              </button>
            ))}
            <button type="button" onClick={() => setStep(0)} className="p-1.5 rounded-lg bg-slate-800 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))} className="px-3 py-1 rounded-lg bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={step >= trace.frames.length - 1} onClick={() => setStep((s) => Math.min(trace.frames.length - 1, s + 1))} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-sky-300">{step + 1}/{trace.frames.length}</span>
          </div>
        </div>

        <div className={`p-3.5 rounded-xl border font-mono text-xs ${cur.found ? "bg-emerald-950/50 border-emerald-500/50 text-emerald-300" : cur.backtrack ? "bg-amber-950/40 border-amber-500/40 text-amber-300" : "bg-slate-950 border-slate-800 text-sky-300"}`}>
          {cur.msg}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="grid grid-cols-4 gap-2 max-w-[260px] mx-auto w-full">
            {grid.map((row, r) =>
              row.map((val, c) => {
                const isCur = cur.r === r && cur.c === c;
                const isVis = cur.vis[r][c];
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => toggleCell(r, c)}
                    className={`aspect-square rounded-xl border text-xs font-mono font-bold transition cursor-pointer flex flex-col items-center justify-center ${
                      val === 0
                        ? "bg-rose-950/60 border-rose-500/40 text-rose-300"
                        : isCur
                        ? "bg-amber-400 border-white text-slate-950 scale-105 shadow-lg"
                        : isVis
                        ? "bg-emerald-500/25 border-emerald-400 text-emerald-200"
                        : "bg-slate-950 border-slate-700 text-slate-300 hover:border-sky-400"
                    }`}
                  >
                    <span>{r === 0 && c === 0 ? "START" : r === 3 && c === 3 ? "GOAL" : val === 0 ? "WALL" : `(${r},${c})`}</span>
                    {isCur && <span className="text-[10px]">RAT</span>}
                  </button>
                );
              })
            )}
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3 text-xs font-mono">
            <div className="text-slate-400 font-sans font-bold uppercase tracking-wider text-[11px]">Valid Paths Discovered</div>
            {trace.foundPaths.length === 0 ? (
              <div className="text-rose-400">No path reaches (3,3) in current maze! Open tiles to fix.</div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {trace.foundPaths.map((p, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
                    {i + 1}. {p}
                  </span>
                ))}
              </div>
            )}
            <div className="text-[11px] text-slate-400 font-sans pt-1">
              Tip: Click any interior cell to toggle a wall (`0`) or corridor (`1`) dynamically!
            </div>
          </div>
        </div>
      </section>
    </RecursionLayout>
  );
}
