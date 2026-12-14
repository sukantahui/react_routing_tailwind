// Deterministic step-snapshot engine, manual hint solver, walkthroughs, rules, FAQs, and C code
// for Pancake Sorting Algorithm Visualizer

export const PANCAKE_PRESETS = {
  classic: {
    id: "classic",
    label: "Classic Mixed",
    values: [5, 2, 7, 1, 6, 3, 4],
    desc: "Balanced 7-pancake stack showcasing 1-flip & 2-flip rounds.",
  },
  reverse: {
    id: "reverse",
    label: "1-Flip Reverse",
    values: [7, 6, 5, 4, 3, 2, 1],
    desc: "Largest is already at Top (index 0) — a SINGLE flip(6) sorts all 7!",
  },
  alternating: {
    id: "alternating",
    label: "Alternating Zig-Zag",
    values: [4, 7, 2, 6, 1, 5, 3],
    desc: "Interleaved sizes exercising repeated max-to-top + max-to-bottom flips.",
  },
  sorted: {
    id: "sorted",
    label: "Already Sorted (0 Flips)",
    values: [1, 2, 3, 4, 5, 6],
    desc: "Every pancake is already in place — skips all flips cleanly.",
  },
};

export const PANCAKE_PSEUDOCODE = [
  "1. for currSize = n down to 2:",
  "2.   maxIdx = indexOfExtreme(arr, 0, currSize - 1)",
  "3.   if maxIdx == currSize - 1: continue  // Already sorted at bottom",
  "4.   if maxIdx != 0:",
  "5.     flip(arr, maxIdx)                 // Flip 1: lift extreme to Top (idx 0)",
  "6.   flip(arr, currSize - 1)             // Flip 2: drop extreme into bottom slot",
  "7. // flip(arr, k): reverse arr[0..k] in-place using two pointers",
];

export const PANCAKE_RULES = [
  {
    title: "Only One Legal Move: Prefix Reversal flip(k)",
    detail:
      "Unlike Selection Sort, you CANNOT swap two random items! A spatula enters under index k and reverses the ENTIRE top slice arr[0..k] at once.",
  },
  {
    title: "The Two-Flip Round Strategy (Selection Sort Cousin)",
    detail:
      "Round currSize wants the extreme pancake at bottom index (currSize - 1). Flip 1 (flip(maxIdx)) lifts it to Top (idx 0); Flip 2 (flip(currSize - 1)) drops it into place!",
  },
  {
    title: "Two Built-In Flip Shortcuts",
    detail:
      "If extreme is ALREADY at index 0 -> skip Flip 1 (1 flip total!). If extreme is ALREADY at (currSize - 1) -> skip BOTH flips (0 flips!).",
  },
  {
    title: "2n - 3 Worst-Case Flip Guarantee",
    detail:
      "For n >= 2, the first (n - 2) rounds take at most 2 flips each, and the last round (2 items) takes at most 1 flip: 2(n - 2) + 1 = 2n - 3 max flips!",
  },
];

export const PANCAKE_C_CODE = `// Pancake Sorting in C (In-Place Prefix Reversals)
// Time: O(n^2) | Space: O(1) | Max Flips: <= 2n - 3
#include <stdio.h>

void flip(int arr[], int k) {
    int left = 0, right = k;
    while (left < right) {
        int tmp = arr[left];
        arr[left] = arr[right];
        arr[right] = tmp;
        left++;
        right--;
    }
}

int findMaxIndex(int arr[], int n) {
    int maxIdx = 0;
    for (int i = 1; i < n; i++) {
        if (arr[i] > arr[maxIdx]) maxIdx = i;
    }
    return maxIdx;
}

int pancakeSort(int arr[], int n) {
    int flips = 0;
    for (int currSize = n; currSize > 1; currSize--) {
        int maxIdx = findMaxIndex(arr, currSize);
        if (maxIdx != currSize - 1) {
            if (maxIdx != 0) {
                flip(arr, maxIdx);     // Flip 1: move max to top (index 0)
                flips++;
            }
            flip(arr, currSize - 1);   // Flip 2: move max to bottom
            flips++;
        }
    }
    return flips;
}

int main(void) {
    int stack[] = {5, 2, 7, 1, 6, 3, 4};
    int n = sizeof(stack) / sizeof(stack[0]);
    int totalFlips = pancakeSort(stack, n);
    printf("Sorted in %d flips: ", totalFlips);
    for (int i = 0; i < n; i++) printf("%d ", stack[i]);
    return 0;
}`;

export const PANCAKE_WORKED_WALKTHROUGH = [
  { round: "Start", stack: "[3, 5, 2, 1, 4]", move: "—", why: "Find max in [0..4]: 5 is at index 1 (needs slot 4)." },
  { round: "1a", stack: "[5, 3, 2, 1, 4]", move: "flip(1)", why: "Reverse [3, 5] -> lifts 5 cleanly to Top (index 0)." },
  { round: "1b", stack: "[4, 1, 2, 3, 5]", move: "flip(4)", why: "Reverse [0..4] -> drops 5 into locked slot [4]!" },
  { round: "2a", stack: "[4, 1, 2, 3 | 5]", move: "Skip Flip 1", why: "Max of [0..3] is 4, already at index 0!" },
  { round: "2b", stack: "[3, 2, 1 | 4, 5]", move: "flip(3)", why: "Reverse [0..3] -> drops 4 into locked slot [3]!" },
  { round: "3", stack: "[1, 2 | 3, 4, 5]", move: "flip(2)", why: "Max 3 already at Top [0] -> single flip(2) locks 3, AND 1,2 fall sorted! Done in 4 flips." },
];

export const PANCAKE_BOUND_ROWS = [
  { n: 2, standardMax: 1, gatesMax: 5, selectionSwaps: 1, note: "2 items need at most 1 flip" },
  { n: 4, standardMax: 5, gatesMax: 8, selectionSwaps: 3, note: "2(2)+1 = 5 flips upper bound" },
  { n: 5, standardMax: 7, gatesMax: 10, selectionSwaps: 4, note: "Exact worst case for n=5 is 5 (strict < 7)" },
  { n: 7, standardMax: 11, gatesMax: 13, selectionSwaps: 6, note: "Classic 7-pancake bound <= 11 flips" },
  { n: 10, standardMax: 17, gatesMax: 18, selectionSwaps: 9, note: "Standard 2n-3 gives 17 flips max" },
];

export const PANCAKE_FAQS = [
  {
    id: 1,
    level: "basic",
    question: "How is Pancake Sorting related to Selection Sort?",
    shortAnswer: "It IS Selection Sort adapted for prefix-only reversals: both find the max of [0..currSize-1] each round, but Selection Sort uses 1 direct swap while Pancake Sort uses <= 2 prefix flips.",
    explanation: "Instead of swapping arr[maxIdx] with arr[currSize-1], flipping twice routes through index 0 (Top).",
    hint: "Max to Top -> Top to Bottom.",
  },
  {
    id: 2,
    level: "moderate",
    question: "Why is the worst-case time complexity O(n^2) even though total flips are only O(n)?",
    shortAnswer: "Each of the (n - 1) rounds takes O(currSize) comparisons to find maxIdx AND O(currSize) element moves inside flip(k), summing to O(n^2).",
    explanation: "Even if you knew maxIdx in O(1), physically flipping ~n/2 elements n times is still Theta(n^2) moves.",
    hint: "Sum of 1 + 2 + ... + n = n(n+1)/2.",
  },
  {
    id: 3,
    level: "moderate",
    question: "Can Binary Search reduce Pancake Sort's flip count or time complexity?",
    shortAnswer: "Look up the classic variant! Because arr[0..currSize-1] is UNSORTED, finding max takes O(n) — though you can flip an Insertion-Sort sorted prefix with Binary Search to cut comparisons to O(n log n), reversals still keep total time O(n^2)!",
    explanation: "Wait: minimizing flips is distinct from minimizing time — finding the exact minimum flip sequence for any stack is actually NP-hard!",
    hint: "Prefix reversal still touches O(k) elements.",
  },
  {
    id: 4,
    level: "basic",
    question: "Why does the standard algorithm use at most 2n - 3 flips instead of 2n flips?",
    shortAnswer: "The first (n - 2) rounds cost <= 2 flips each, and the final round (only 2 elements left at [0, 1]) needs at most 1 flip: 2(n - 2) + 1 = 2n - 3.",
    explanation: "Once the largest (n - 2) pancakes sit at the bottom, indices [0, 1] are either already sorted (0 flips) or reversed (1 flip).",
    hint: "Final pair needs <= 1 flip.",
  },
  {
    id: 5,
    level: "basic",
    question: "What input takes 1 single flip to sort completely in Ascending mode?",
    shortAnswer: "A completely descending / reverse-sorted stack (e.g. [7, 6, 5, 4, 3, 2, 1])!",
    explanation: "One flip(n - 1) reverses the entire stack into [1, 2, 3, 4, 5, 6, 7] in one move.",
    hint: "Flip once under the bottom pancake.",
  },
  {
    id: 6,
    level: "moderate",
    question: "What is the 'Burnt Pancake Problem'?",
    shortAnswer: "A harder variant where every pancake is burnt on ONE side and must end up sorted AND burnt-side DOWN!",
    explanation: "Each flip reverses BOTH stack order AND top/bottom orientation — directly modeling signed genome inversions in bioinformatics.",
    hint: "Orientation matters (+ / -).",
  },
];

export function flipPrefix(arr, k) {
  const next = [...arr];
  let l = 0;
  let r = k;
  while (l < r) {
    const tmp = next[l];
    next[l] = next[r];
    next[r] = tmp;
    l++;
    r--;
  }
  return next;
}

export function isStackSorted(arr, order = "asc") {
  for (let i = 1; i < arr.length; i++) {
    if (order === "asc" && arr[i] < arr[i - 1]) return false;
    if (order === "desc" && arr[i] > arr[i - 1]) return false;
  }
  return true;
}

function findExtremeIdx(arr, limit, order) {
  let idx = 0;
  for (let i = 1; i < limit; i++) {
    if (order === "asc" ? arr[i] > arr[idx] : arr[i] < arr[idx]) {
      idx = i;
    }
  }
  return idx;
}

/**
 * Compute optimal next single manual flip(k) from any user-reached state.
 */
export function suggestNextManualFlip(arr, order = "asc") {
  const n = arr.length;
  for (let currSize = n; currSize > 1; currSize--) {
    const extIdx = findExtremeIdx(arr, currSize, order);
    if (extIdx === currSize - 1) continue;
    const val = arr[extIdx];
    const word = order === "asc" ? "largest" : "smallest";
    if (extIdx !== 0) {
      return {
        k: extIdx,
        reason: `Click flip(${extIdx}) on Size ${val}: brings the ${word} unsorted pancake to Top [0] first!`,
      };
    }
    return {
      k: currSize - 1,
      reason: `Size ${val} is on Top [0]! Click flip(${currSize - 1}) to drop it cleanly into bottom slot [${currSize - 1}].`,
    };
  }
  return null;
}

export function generatePancakeSteps(initialValues, order = "asc") {
  const arr = [...initialValues];
  const n = arr.length;
  if (n === 0) return [];

  const targetWord = order === "asc" ? "largest" : "smallest";
  const steps = [];
  let flips = 0;
  const totalRounds = Math.max(1, n - 1);

  steps.push({
    phase: "init",
    roundNum: 0,
    totalRounds,
    stack: [...arr],
    currSize: n,
    targetIdx: null,
    spatulaIdx: null,
    beforePrefix: null,
    afterPrefix: null,
    flipsCount: 0,
    activeLine: 1,
    title: `Initial Stack (${n} Pancakes · Max Bound <= ${Math.max(0, 2 * n - 3)} Flips)`,
    ruleApplied: `Goal: Sort ${targetWord} pancakes into bottom slots [${n - 1}..1]`,
    explanation: `Only legal operation is flip(k), reversing top slice [0..k]. We will place one extreme pancake per round from bottom [${n - 1}] upward.`,
  });

  for (let currSize = n; currSize > 1; currSize--) {
    const roundNum = n - currSize + 1;
    const targetIdx = findExtremeIdx(arr, currSize, order);
    const val = arr[targetIdx];

    steps.push({
      phase: "scan_max",
      roundNum,
      totalRounds,
      stack: [...arr],
      currSize,
      targetIdx,
      spatulaIdx: null,
      beforePrefix: null,
      afterPrefix: null,
      flipsCount: flips,
      activeLine: 2,
      title: `Round ${roundNum}/${totalRounds}: Target Slot [${currSize - 1}] → Found ${targetWord} = ${val} at [${targetIdx}]`,
      ruleApplied: `Linear Scan [0..${currSize - 1}] (${currSize} checks)`,
      explanation: `Scanning only the unsorted top [0..${currSize - 1}], the ${targetWord} pancake is Size ${val} at index ${targetIdx}. We want it at bottom index ${currSize - 1}.`,
    });

    if (targetIdx === currSize - 1) {
      steps.push({
        phase: "skip_already_bottom",
        roundNum,
        totalRounds,
        stack: [...arr],
        currSize: currSize - 1,
        targetIdx: currSize - 1,
        spatulaIdx: null,
        beforePrefix: null,
        afterPrefix: null,
        flipsCount: flips,
        activeLine: 3,
        title: `Round ${roundNum}: Shortcut! Size ${val} Already at Slot [${currSize - 1}]`,
        ruleApplied: "Shortcut Rule: 0 flips needed — lock bottom immediately",
        explanation: `Because Size ${val} already rests at index ${currSize - 1}, both flips are skipped! Locked [${currSize - 1}..${n - 1}].`,
      });
      continue;
    }

    if (targetIdx !== 0) {
      const before1 = arr.slice(0, targetIdx + 1);
      const after1 = [...before1].reverse();

      steps.push({
        phase: "prepare_flip1",
        roundNum,
        totalRounds,
        stack: [...arr],
        currSize,
        targetIdx,
        spatulaIdx: targetIdx,
        beforePrefix: before1,
        afterPrefix: after1,
        flipsCount: flips,
        activeLine: 5,
        title: `Round ${roundNum} · Flip 1 Spatula at k=${targetIdx} (Lift ${val} to Top [0])`,
        ruleApplied: `Flip 1 Rule: Reverse [0..${targetIdx}] so ${val} lands at index 0`,
        explanation: `Before: [${before1.join(", ")}] -> Spatula flip(${targetIdx}) reverses this prefix into [${after1.join(", ")}].`,
      });

      const flipped1 = flipPrefix(arr, targetIdx);
      for (let i = 0; i <= targetIdx; i++) arr[i] = flipped1[i];
      flips++;

      steps.push({
        phase: "flip_to_top",
        roundNum,
        totalRounds,
        stack: [...arr],
        currSize,
        targetIdx: 0,
        spatulaIdx: targetIdx,
        beforePrefix: before1,
        afterPrefix: after1,
        flipsCount: flips,
        activeLine: 5,
        title: `Flip #${flips} Executed: Size ${val} Now at Top [0]!`,
        ruleApplied: `Reversed [0..${targetIdx}] (${targetIdx + 1} pancakes flipped)`,
        explanation: `Size ${val} moved cleanly to Top index 0! Next flip drops it all the way down to target slot [${currSize - 1}].`,
      });
    } else {
      steps.push({
        phase: "skip_already_top",
        roundNum,
        totalRounds,
        stack: [...arr],
        currSize,
        targetIdx: 0,
        spatulaIdx: null,
        beforePrefix: null,
        afterPrefix: null,
        flipsCount: flips,
        activeLine: 4,
        title: `Round ${roundNum}: Skip Flip 1 — Size ${val} Already on Top [0]`,
        ruleApplied: "Shortcut Rule: maxIdx == 0 skips Flip 1 (1 flip round!)",
        explanation: `Size ${val} is already sitting at Top [0], saving a flip! Only Flip 2 is needed to drop it to [${currSize - 1}].`,
      });
    }

    const before2 = arr.slice(0, currSize);
    const after2 = [...before2].reverse();

    steps.push({
      phase: "prepare_flip2",
      roundNum,
      totalRounds,
      stack: [...arr],
      currSize,
      targetIdx: 0,
      spatulaIdx: currSize - 1,
      beforePrefix: before2,
      afterPrefix: after2,
      flipsCount: flips,
      activeLine: 6,
      title: `Round ${roundNum} · Flip 2 Spatula at k=${currSize - 1} (Drop ${val} to Slot [${currSize - 1}])`,
      ruleApplied: `Flip 2 Rule: Reverse [0..${currSize - 1}] drops Top [0] straight to [${currSize - 1}]`,
      explanation: `Before: [${before2.join(", ")}] -> Spatula flip(${currSize - 1}) reverses entire unsorted slice into [${after2.join(", ")}].`,
    });

    const flipped2 = flipPrefix(arr, currSize - 1);
    for (let i = 0; i < currSize; i++) arr[i] = flipped2[i];
    flips++;

    steps.push({
      phase: "flip_to_bottom",
      roundNum,
      totalRounds,
      stack: [...arr],
      currSize: currSize - 1,
      targetIdx: currSize - 1,
      spatulaIdx: currSize - 1,
      beforePrefix: before2,
      afterPrefix: after2,
      flipsCount: flips,
      activeLine: 6,
      title: `Flip #${flips} Done: Locked Size ${val} at Slot [${currSize - 1}]`,
      ruleApplied: `Locked [${currSize - 1}..${n - 1}] permanently`,
      explanation: `Size ${val} landed safely at index ${currSize - 1} and is now locked! Remaining unsorted top: [0..${currSize - 2}].`,
    });
  }

  steps.push({
    phase: "done",
    roundNum: totalRounds,
    totalRounds,
    stack: [...arr],
    currSize: 0,
    targetIdx: null,
    spatulaIdx: null,
    beforePrefix: null,
    afterPrefix: null,
    flipsCount: flips,
    activeLine: 7,
    title: `Sorted Completely in ${flips} Flip${flips === 1 ? "" : "s"}!`,
    ruleApplied: `Bound Verified: ${flips} <= 2(${n}) - 3 = ${Math.max(0, 2 * n - 3)} flips`,
    explanation: `Final ${order === "asc" ? "ascending" : "descending"} stack: [${arr.join(", ")}] sorted in-place with zero extra array memory.`,
  });

  return steps;
}
