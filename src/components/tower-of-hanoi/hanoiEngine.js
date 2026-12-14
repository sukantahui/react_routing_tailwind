// Deterministic Recursion Step Engine, Optimal BFS Manual Hint Solver, Rules, FAQs & C Code
// for Tower of Hanoi Algorithm Visualizer

export const HANOI_PSEUDOCODE = [
  "1. void hanoi(int n, char src, char aux, char dst) {",
  "2.   if (n == 1) { move(1, src, dst); return; } // Base Case",
  "3.   hanoi(n - 1, src, dst, aux);               // Subproblem 1: top n-1 to Aux",
  "4.   move(n, src, dst);                         // Move bottom disk n to Target",
  "5.   hanoi(n - 1, aux, src, dst);               // Subproblem 2: top n-1 to Target",
  "6. }",
];

export const HANOI_RULES = [
  {
    title: "Move Only One Disk Per Turn",
    detail:
      "You may lift and relocate strictly one single disk at a time — never pick up a multi-disk sub-stack together.",
  },
  {
    title: "Only Topmost Disk Is Accessible",
    detail:
      "Each peg behaves like a strict LIFO Stack: only the topmost disk on a peg can be removed or placed.",
  },
  {
    title: "Golden Size Rule (Larger NEVER on Smaller)",
    detail:
      "A larger disk can NEVER sit on top of a smaller disk! Either the target peg is empty, or top(target) > movingDisk.",
  },
  {
    title: "Exact Optimal Recurrence: T(n) = 2^n - 1",
    detail:
      "Solving n disks requires solving (n - 1) twice plus 1 move for disk n: T(n) = 2·T(n - 1) + 1 = 2^n - 1 moves minimum!",
  },
];

export const HANOI_C_CODE = `// Tower of Hanoi in C (Classic Exponential Recursion)
// Time: O(2^n) | Exact Moves: (2^n - 1) | Aux Space: O(n) Call Stack
#include <stdio.h>

long moveCount = 0;

void towerOfHanoi(int n, char src, char aux, char dst) {
    if (n == 1) {
        printf("Move %ld: Disk 1 from %c -> %c\\n", ++moveCount, src, dst);
        return;
    }
    // Step 1: Move top (n - 1) disks out of the way to Auxiliary peg
    towerOfHanoi(n - 1, src, dst, aux);

    // Step 2: Move largest disk n straight to Destination peg
    printf("Move %ld: Disk %d from %c -> %c\\n", ++moveCount, n, src, dst);

    // Step 3: Move (n - 1) disks from Auxiliary peg onto Destination peg
    towerOfHanoi(n - 1, aux, src, dst);
}

int main(void) {
    int n = 3; // Yields (2^3 - 1) = 7 optimal moves
    towerOfHanoi(n, 'A', 'B', 'C');
    printf("Total Minimum Moves = %ld\\n", moveCount);
    return 0;
}`;

export const HANOI_WORKED_TABLE = [
  { move: 0, disk: "—", action: "Initial Setup", pegs: "A:[3,2,1]  B:[]  C:[]", phase: "Start (n = 3, A → C)" },
  { move: 1, disk: "Disk 1", action: "A → C", pegs: "A:[3,2]  B:[]  C:[1]", phase: "Base step inside hanoi(2, A→B)" },
  { move: 2, disk: "Disk 2", action: "A → B", pegs: "A:[3]  B:[2]  C:[1]", phase: "Subproblem 1 freeing Disk 3" },
  { move: 3, disk: "Disk 1", action: "C → B", pegs: "A:[3]  B:[2,1]  C:[]", phase: "Top 2 disks cleared onto Aux B!" },
  { move: 4, disk: "Disk 3", action: "A → C", pegs: "A:[]  B:[2,1]  C:[3]", phase: "Largest Disk 3 hits Target C!" },
  { move: 5, disk: "Disk 1", action: "B → A", pegs: "A:[1]  B:[2]  C:[3]", phase: "Subproblem 2 clearing Aux B" },
  { move: 6, disk: "Disk 2", action: "B → C", pegs: "A:[1]  B:[]  C:[3,2]", phase: "Move Disk 2 onto Disk 3" },
  { move: 7, disk: "Disk 1", action: "A → C", pegs: "A:[]  B:[]  C:[3,2,1]", phase: "Complete in 2^3 - 1 = 7 moves!" },
];

export const HANOI_GROWTH_ROWS = [
  { n: 1, moves: "1", stackDepth: "1 frame", durationAt1Sec: "1 second" },
  { n: 3, moves: "7", stackDepth: "3 frames", durationAt1Sec: "7 seconds" },
  { n: 4, moves: "15", stackDepth: "4 frames", durationAt1Sec: "15 seconds" },
  { n: 5, moves: "31", stackDepth: "5 frames", durationAt1Sec: "31 seconds" },
  { n: 7, moves: "127", stackDepth: "7 frames", durationAt1Sec: "2.1 minutes" },
  { n: 10, moves: "1,023", stackDepth: "10 frames", durationAt1Sec: "~17 minutes" },
  { n: 20, moves: "1,048,575", stackDepth: "20 frames", durationAt1Sec: "~12.1 days" },
  { n: 64, moves: "18,446,744,073,709,551,615", stackDepth: "64 frames", durationAt1Sec: "~585 billion years!" },
];

export const HANOI_FAQS = [
  {
    id: 1,
    level: "basic",
    question: "Why is the minimum number of moves for n disks always 2^n - 1?",
    shortAnswer: "To free the largest disk n, you must first move (n - 1) disks to Aux (T(n-1) moves), move disk n once (+1), then move (n - 1) disks from Aux to Target (+T(n-1)), solving T(n) = 2T(n-1) + 1 = 2^n - 1.",
    explanation: "Base case T(1) = 1 matches 2^1 - 1 = 1; induction proves T(n) = 2(2^(n-1) - 1) + 1 = 2^n - 1.",
    hint: "Doubling + 1 recurrence.",
  },
  {
    id: 2,
    level: "moderate",
    question: "What is the Space Complexity of recursive Tower of Hanoi — O(2^n) or O(n)?",
    shortAnswer: "O(n)! Even though Time Complexity is exponential O(2^n), maximum recursion Call Stack depth at any instant equals only the disk count n.",
    explanation: "The left subtree finishes and pops its frames completely before the right recursive branch reuses the exact same stack memory.",
    hint: "Height of the recursion tree = n.",
  },
  {
    id: 3,
    level: "basic",
    question: "What happens if an empty target peg receives Disk 3, and then someone tries placing Disk 4 onto it?",
    shortAnswer: "ILLEGAL MOVE! The Golden Size Rule forbids placing any larger disk (4) atop any smaller disk (3).",
    explanation: "A disk can only rest on an empty peg OR a strictly larger disk.",
    hint: "Larger never goes on smaller.",
  },
  {
    id: 4,
    level: "moderate",
    question: "Notice Disk 1 moves in a repeating rhythm — which moves does Disk 1 make for odd vs even moves?",
    shortAnswer: "Disk 1 moves on EVERY ODD-numbered move (Move 1, 3, 5, 7, ...), cycling pegs clockwise or counter-clockwise depending on whether n is odd or even!",
    explanation: "This cyclic parity pattern gives the famous iterative (non-recursive) O(1)-space Tower of Hanoi algorithm!",
    hint: "Odd moves = Disk 1!",
  },
  {
    id: 5,
    level: "basic",
    question: "Which Auxiliary Peg gets used if Source = A and Destination = C?",
    shortAnswer: "Peg B! Whatever peg is neither Source nor Destination automatically serves as the temporary staging Auxiliary peg.",
    explanation: "Each recursive level swaps the roles of (src, aux, dst) cleanly.",
    hint: "The remaining third peg.",
  },
  {
    id: 6,
    level: "moderate",
    question: "For 64 golden disks moved once per second, roughly how long does 2^64 - 1 moves take?",
    shortAnswer: "Over 584 billion years (~42x the current age of the universe!) — demonstrating why O(2^n) algorithms hit computational walls fast.",
    explanation: "Even at 1 billion CPU operations per second, 2^64 / 10^9 seconds is still ~585 years!",
    hint: "Exponential growth 2^64.",
  },
];

export function clonePegs(pegs) {
  return { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] };
}

export function createInitialPegs(n, sourcePeg = "A") {
  const pegs = { A: [], B: [], C: [] };
  for (let d = n; d >= 1; d--) pegs[sourcePeg].push(d);
  return pegs;
}

export function getAuxPeg(src, dst) {
  return ["A", "B", "C"].find((p) => p !== src && p !== dst) || "B";
}

export function isValidHanoiMove(pegs, fromPeg, toPeg) {
  if (!pegs[fromPeg]?.length) {
    return { ok: false, reason: `Peg ${fromPeg} is empty — select a peg with at least one disk.` };
  }
  if (fromPeg === toPeg) {
    return { ok: false, reason: "Source and destination peg are the same." };
  }
  const moving = pegs[fromPeg][pegs[fromPeg].length - 1];
  const destTop = pegs[toPeg].length > 0 ? pegs[toPeg][pegs[toPeg].length - 1] : Infinity;
  if (moving > destTop) {
    return {
      ok: false,
      reason: `Rule Violated: Cannot place larger Disk ${moving} on top of smaller Disk ${destTop} on Peg ${toPeg}!`,
    };
  }
  return { ok: true, movingDisk: moving };
}

export function applyHanoiMove(pegs, fromPeg, toPeg) {
  const next = clonePegs(pegs);
  const disk = next[fromPeg].pop();
  next[toPeg].push(disk);
  return { nextPegs: next, disk };
}

export function isHanoiSolved(pegs, n, destPeg = "C") {
  return pegs[destPeg]?.length === n;
}

/**
 * Computes exact shortest optimal next move from ANY legal peg configuration using BFS
 * (3^n <= 2,187 states for n <= 7 finishes instantaneously in <2ms).
 */
export function suggestNextHanoiMove(startPegs, n, destPeg = "C") {
  if (isHanoiSolved(startPegs, n, destPeg)) return null;

  const encode = (p) => {
    const pos = Array(n + 1);
    for (const pegName of ["A", "B", "C"]) {
      for (const disk of p[pegName]) pos[disk] = pegName;
    }
    return pos.slice(1).join("");
  };

  const targetKey = destPeg.repeat(n);
  const startKey = encode(startPegs);
  if (startKey === targetKey) return null;

  const queue = [{ pegs: startPegs, firstMove: null }];
  const visited = new Set([startKey]);

  while (queue.length > 0) {
    const { pegs, firstMove } = queue.shift();
    for (const from of ["A", "B", "C"]) {
      if (pegs[from].length === 0) continue;
      for (const to of ["A", "B", "C"]) {
        if (from === to) continue;
        const check = isValidHanoiMove(pegs, from, to);
        if (!check.ok) continue;

        const { nextPegs, disk } = applyHanoiMove(pegs, from, to);
        const key = encode(nextPegs);
        if (visited.has(key)) continue;
        visited.add(key);

        const moveInfo = firstMove || {
          from,
          to,
          disk,
          reason: `Move top Disk ${disk} from Peg ${from} → Peg ${to} (shortest optimal path to Peg ${destPeg}).`,
        };
        if (key === targetKey) return moveInfo;
        queue.push({ pegs: nextPegs, firstMove: moveInfo });
      }
    }
  }
  return null;
}

export function generateHanoiSteps(n, srcPeg = "A", dstPeg = "C") {
  const auxPeg = getAuxPeg(srcPeg, dstPeg);
  const pegs = createInitialPegs(n, srcPeg);
  const totalMoves = Math.pow(2, n) - 1;
  const steps = [];
  let moveCounter = 0;

  steps.push({
    moveNum: 0,
    totalMoves,
    pegs: clonePegs(pegs),
    movedDisk: null,
    fromPeg: null,
    toPeg: null,
    activeLine: 1,
    callStack: [`hanoi(${n}, ${srcPeg}, ${auxPeg}, ${dstPeg})`],
    title: `Initial State: ${n} Disk${n === 1 ? "" : "s"} Stacked on Peg ${srcPeg}`,
    ruleApplied: `Optimal Target: 2^${n} - 1 = ${totalMoves} moves (${srcPeg} → ${dstPeg} via ${auxPeg})`,
    explanation: `All ${n} disks start in ascending order (largest bottom, smallest top) on Peg ${srcPeg}. Goal: rebuild exact tower on Peg ${dstPeg}.`,
  });

  function solve(k, src, aux, dst, stackFrames) {
    const myLabel = `hanoi(${k}, ${src}→${dst} via ${aux})`;
    const activeFrames = [...stackFrames, myLabel];

    if (k === 1) {
      pegs[dst].push(pegs[src].pop());
      moveCounter++;
      steps.push({
        moveNum: moveCounter,
        totalMoves,
        pegs: clonePegs(pegs),
        movedDisk: 1,
        fromPeg: src,
        toPeg: dst,
        activeLine: 2,
        callStack: activeFrames,
        title: `Move #${moveCounter}: Disk 1 (${src} → ${dst})`,
        ruleApplied: "Base Case (n == 1): Direct legal single-disk move",
        explanation: `Base case reached in ${myLabel}: move smallest Disk 1 cleanly from top of Peg ${src} to Peg ${dst}.`,
      });
      return;
    }

    // Subproblem 1: Move top (k - 1) disks from src -> aux using dst
    solve(k - 1, src, dst, aux, [...stackFrames, `${myLabel} [Step 1: clear ${k - 1} to ${aux}]`]);

    // Move disk k from src -> dst
    const moving = pegs[src].pop();
    pegs[dst].push(moving);
    moveCounter++;
    steps.push({
      moveNum: moveCounter,
      totalMoves,
      pegs: clonePegs(pegs),
      movedDisk: moving,
      fromPeg: src,
      toPeg: dst,
      activeLine: 4,
      callStack: [...stackFrames, `${myLabel} [Base Step: move Disk ${moving}]`],
      title: `Move #${moveCounter}: Disk ${moving} (${src} → ${dst})`,
      ruleApplied: `Golden Rule Check: ${moving} > top(${dst}) or ${dst} empty ✓`,
      explanation: `Subproblem 1 cleared the top ${k - 1} disks onto Peg ${aux}. Now Disk ${moving} is exposed on Peg ${src} and moves straight to Peg ${dst}!`,
    });

    // Subproblem 2: Move top (k - 1) disks from aux -> dst using src
    solve(k - 1, aux, src, dst, [...stackFrames, `${myLabel} [Step 3: move ${k - 1} from ${aux}→${dst}]`]);
  }

  solve(n, srcPeg, auxPeg, dstPeg, []);

  steps.push({
    moveNum: totalMoves,
    totalMoves,
    pegs: clonePegs(pegs),
    movedDisk: null,
    fromPeg: null,
    toPeg: null,
    activeLine: 6,
    callStack: ["(Call stack unwound — empty!)"],
    title: `Complete! All ${n} Disks Rebuilt on Peg ${dstPeg} in ${totalMoves} Moves`,
    ruleApplied: `Exact Recurrence Verified: 2^${n} - 1 = ${totalMoves} moves`,
    explanation: `Recursion finished cleanly with maximum stack depth O(${n}) frames and zero rule violations.`,
  });

  return steps;
}
