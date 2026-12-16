// CNAT Code DSA Problem Bank — Part 3 (Module 5: Problems #21–#25)
export const PROBLEMS_PART_3 = [
  // =========================================================================
  // MODULE 5: Graphs, Intervals, Backtracking & Hard Binary Search (011_005)
  // =========================================================================
  {
    id: 21,
    slug: "merge-intervals",
    moduleSlug: "011_005_cnatcode-graphs-trees-and-backtracking",
    topicIndex: 0,
    title: "Merge Intervals",
    trackTag: "CNAT Code #21 · Sort & Interval Merge",
    difficulty: "Medium",
    pattern: "Sort by Start + Linear Merge",
    companies: ["Meta", "Google", "Bloomberg"],
    acceptance: "48%",
    fnName: "mergeIntervals",
    compareMode: "exact",
    statement:
      "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return an array of non-overlapping intervals covering all input ranges.",
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "[1,3] and [2,6] overlap since 2 <= 3." },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]", explanation: "Touching endpoints (4 == 4) ARE considered overlapping!" },
    ],
    constraints: ["1 <= intervals.length <= 10^4", "0 <= start_i <= end_i <= 10^4"],
    hints: [
      "Sort intervals by start time ascending ('intervals.sort((a, b) => a[0] - b[0])').",
      "Keep merged array. If next[0] <= last[1], merge via 'last[1] = Math.max(last[1], next[1])' — watch out for nested intervals like '[1, 10]' + '[2, 5]'!",
    ],
    approaches: {
      brute: { name: "Connected Overlap Graph", time: "O(n^2)", space: "O(n^2)", summary: "Build adjacency list of overlaps." },
      optimal: { name: "Sort + Greedy Sweep", time: "O(n log n)", space: "O(n)", summary: "Sorting guarantees any overlapping interval starts right after the current tail." },
      pitfall: "Setting 'last[1] = next[1]' blindly shrinks '[1, 10]' into '[1, 5]' when '[2, 5]' sits inside it!",
    },
    dryRun: {
      title: "[[1,4], [2,3], [4,6]]",
      columns: ["Interval", "last[1]", "Overlap? (start <= last[1])", "Merged Output"],
      steps: [
        ["[1,4]", "-", "init", "[[1,4]]"],
        ["[2,3]", "4", "2 <= 4 (Yes!) max(4, 3)=4", "[[1,4]]"],
        ["[4,6]", "4", "4 <= 4 (Yes!) max(4, 6)=6", "[[1,6]]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function mergeIntervals(intervals) {
  
}`,
      c: `// Sort intervals by start[0] with qsort, then push/extend active merged tail!`,
      python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = []
    return merged`,
    },
    solution: {
      javascript: `function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [[...intervals[0]]];
  for (let i = 1; i < intervals.length; i++) {
    const cur = intervals[i];
    const last = res[res.length - 1];
    if (cur[0] <= last[1]) {
      last[1] = Math.max(last[1], cur[1]);
    } else {
      res.push([...cur]);
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
typedef struct { int s, e; } Pair;
int cmpPair(const void* a, const void* b) {
    return ((const Pair*)a)->s - ((const Pair*)b)->s;
}
int mergePairs(Pair* arr, int n, Pair* out) {
    qsort(arr, n, sizeof(Pair), cmpPair);
    int k = 0; out[0] = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i].s <= out[k].e) {
            if (arr[i].e > out[k].e) out[k].e = arr[i].e;
        } else out[++k] = arr[i];
    }
    return k + 1;
}`,
      python: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    res = [intervals[0][:]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]:
            res[-1][1] = max(res[-1][1], e)
        else:
            res.append([s, e])
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]], inputDisplay: "[[1,3],[2,6],[8,10],[15,18]]" },
      { label: "Touching Endpoints", args: [[[1, 4], [4, 5]]], expected: [[1, 5]], inputDisplay: "[[1,4],[4,5]]" },
      { label: "Unsorted + Nested", args: [[[1, 10], [2, 5], [0, 0]]], expected: [[0, 0], [1, 10]], inputDisplay: "[[1,10],[2,5],[0,0]]" },
      { label: "Reverse Input", args: [[[6, 8], [1, 9], [2, 4], [4, 7]]], expected: [[1, 9]], inputDisplay: "[[6,8],[1,9],[2,4],[4,7]]", hidden: true },
      { label: "Single", args: [[[5, 7]]], expected: [[5, 7]], inputDisplay: "[[5,7]]", hidden: true },
      { label: "Disjoint", args: [[[1, 2], [3, 4], [5, 6]]], expected: [[1, 2], [3, 4], [5, 6]], inputDisplay: "[[1,2],[3,4],[5,6]]", hidden: true },
    ],
    mcq: {
      question: "After sorting by 'start', if 'cur = [2, 4]' meets 'last = [1, 10]', why must we write 'last[1] = Math.max(last[1], cur[1])'?",
      options: [
        "Because 'cur' lies completely inside 'last'; without Math.max, 'last[1]' would shrink from 10 down to 4!",
        "Because intervals must have equal lengths",
        "Because sorting only orders end times",
        "To sort output descending",
      ],
      answer: "Because 'cur' lies completely inside 'last'; without Math.max, 'last[1]' would shrink from 10 down to 4!",
      explanation: "Taking Math.max(last[1], cur[1]) guarantees the merged interval never loses right coverage.",
    },
  },
  {
    id: 22,
    slug: "number-of-islands",
    moduleSlug: "011_005_cnatcode-graphs-trees-and-backtracking",
    topicIndex: 1,
    title: "Number of Islands (Grid Graph Flood Fill)",
    trackTag: "CNAT Code #22 · Grid DFS/BFS",
    difficulty: "Medium",
    pattern: "Connected Components Flood Fill",
    companies: ["Amazon", "Google", "Microsoft"],
    acceptance: "60%",
    fnName: "numIslands",
    compareMode: "exact",
    statement:
      "Given an m x n 2D grid where '1' represents land and '0' represents water, return the total number of distinct islands (4-directionally connected horizontal/vertical land masses).",
    examples: [
      {
        input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
        output: "1",
        explanation: "All '1' cells connect orthogonally into 1 single island.",
      },
      {
        input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        output: "3",
        explanation: "Diagonal neighbors do NOT merge islands — yielding 3 separate islands.",
      },
    ],
    constraints: ["1 <= m, n <= 300", "grid[i][j] is '0' or '1'."],
    hints: [
      "Whenever you find unvisited land ''1'', increment 'islands++' and launch DFS/BFS sinking all connected ''1'' neighbors to ''0'' (or marking visited).",
      "Sink/mark cells IMMEDIATELY when pushing onto a BFS queue (not when popping!) to avoid pushing the same cell multiple times!",
    ],
    approaches: {
      brute: { name: "Repeated Union-Find", time: "O(mn * alpha)", space: "O(mn)", summary: "DSU works too, though DFS/BFS is simpler." },
      optimal: { name: "DFS / BFS Flood Fill", time: "O(R * C)", space: "O(R * C)", summary: "Visit every cell O(1) times sinking components on discovery." },
      pitfall: "In iterative BFS, marking visited upon dequeue instead of enqueue inserts exponential duplicate queue items -> Memory Limit / Time Limit Exceeded!",
    },
    dryRun: {
      title: "3x3 Grid with Diagonal Islands",
      columns: ["Scan Cell", "Value", "Action", "Islands"],
      steps: [
        ["(0,0)", "'1'", "count=1, sink (0,0)-(0,1)-(1,0)", "1"],
        ["(0,2)..(2,1)", "'0'", "water/sunk -> skip", "1"],
        ["(2,2)", "'1'", "count=2, sink (2,2)", "2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {string[][]} grid
 * @return {number}
 */
function numIslands(grid) {
  
}`,
      c: `void dfs(char** g, int R, int C, int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, R, C, r + 1, c);
    dfs(g, R, C, r - 1, c);
    dfs(g, R, C, r, c + 1);
    dfs(g, R, C, r, c - 1);
}`,
      python: `def num_islands(grid: list[list[str]]) -> int:
    R, C = len(grid), len(grid[0])
    count = 0
    return count`,
    },
    solution: {
      javascript: `function numIslands(grid) {
  const R = grid.length, C = grid[0].length;
  let count = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === "1") {
        count++;
        grid[r][c] = "0";
        const q = [[r, c]];
        for (let head = 0; head < q.length; head++) {
          const [cr, cc] = q[head];
          for (const [dr, dc] of dirs) {
            const nr = cr + dr, nc = cc + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === "1") {
              grid[nr][nc] = "0";
              q.push([nr, nc]);
            }
          }
        }
      }
    }
  }
  return count;
}`,
      c: `void sink(char** g, int R, int C, int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != '1') return;
    g[r][c] = '0';
    sink(g, R, C, r + 1, c); sink(g, R, C, r - 1, c);
    sink(g, R, C, r, c + 1); sink(g, R, C, r, c - 1);
}
int numIslands(char** g, int R, int C) {
    int count = 0;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            if (g[r][c] == '1') { count++; sink(g, R, C, r, c); }
    return count;
}`,
      python: `from collections import deque
def num_islands(grid: list[list[str]]) -> int:
    R, C = len(grid), len(grid[0])
    count = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "1":
                count += 1
                grid[r][c] = "0"
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == "1":
                            grid[nr][nc] = "0"
                            q.append((nr, nc))
    return count`,
    },
    testCases: [
      { label: "Single Big Island", args: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expected: 1, inputDisplay: "4x5 connected land" },
      { label: "Three Islands (Diagonal)", args: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expected: 3, inputDisplay: "4x5 three separate masses" },
      { label: "All Water", args: [[["0","0"],["0","0"]]], expected: 0, inputDisplay: "2x2 zeros" },
      { label: "Checkerboard", args: [[["1","0","1"],["0","1","0"],["1","0","1"]]], expected: 5, inputDisplay: "3x3 checkerboard (5 diagonal islands)", hidden: true },
      { label: "All Land", args: [[["1","1"],["1","1"]]], expected: 1, inputDisplay: "2x2 ones", hidden: true },
      { label: "Snake Corridor", args: [[["1","0","1","1"],["1","1","0","1"]]], expected: 2, inputDisplay: "2x4 two disjoint paths", hidden: true },
    ],
    mcq: {
      question: "Using iterative BFS on a 300x300 all-land grid, why MUST you mark 'grid[nr][nc] = '0'' BEFORE 'queue.push([nr, nc])'?",
      options: [
        "So adjacent cells already waiting in the queue don't enqueue the exact same neighbor cell redundantly (preventing O(2^n) queue blowup!)",
        "Because DFS doesn't work in 2D arrays",
        "Because diagonal cells also need to be cleared",
        "To avoid integer overflow in coordinates",
      ],
      answer: "So adjacent cells already waiting in the queue don't enqueue the exact same neighbor cell redundantly (preventing O(2^n) queue blowup!)",
      explanation: "Marking upon push guarantees each cell enters the queue at most once!",
    },
  },
  {
    id: 23,
    slug: "subsets-power-set",
    moduleSlug: "011_005_cnatcode-graphs-trees-and-backtracking",
    topicIndex: 2,
    title: "Subsets (Power Set Backtracking)",
    trackTag: "CNAT Code #23 · Backtracking Tree",
    difficulty: "Medium",
    pattern: "Choose / Skip DFS Backtracking",
    companies: ["Meta", "Amazon", "Apple"],
    acceptance: "79%",
    fnName: "subsets",
    compareMode: "unordered-nested",
    statement:
      "Given an integer array nums of UNIQUE elements, return ALL possible subsets (the power set, 2^n subsets including empty set []) in any order without duplicates.",
    examples: [
      { input: "nums = [1, 2, 3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]", explanation: "8 subsets total (2^3)." },
      { input: "nums = [0]", output: "[[],[0]]", explanation: "2^1 = 2 subsets." },
    ],
    constraints: ["1 <= nums.length <= 10", "-10 <= nums[i] <= 10", "All numbers in nums are UNIQUE."],
    hints: [
      "At index 'idx', either INCLUDE 'nums[idx]' ('path.push(...)', recurse, 'path.pop()') OR SKIP 'nums[idx]' (recurse 'idx + 1').",
      "Push a SNAPSHOT copy ('[...path]') when hitting 'idx === nums.length', NEVER push the mutable 'path' reference directly!",
    ],
    approaches: {
      brute: { name: "Bitmask Enumeration", time: "O(n * 2^n)", space: "O(n * 2^n)", summary: "Loop mask = 0..(1<<n)-1 extracting set bits." },
      optimal: { name: "DFS Backtracking Tree", time: "O(n * 2^n)", space: "O(n) stack", summary: "Clean recursive Include/Exclude or Lexicographic Pick template." },
      pitfall: "Writing 'res.push(path)' instead of 'res.push([...path])' pushes 8 references to the exact same mutated array ending empty '[[],[],[],...]'!",
    },
    dryRun: {
      title: "nums = [1, 2]",
      columns: ["Call", "Decision", "path", "Recorded"],
      steps: [
        ["dfs(0)", "skip 1, skip 2", "[]", "[]"],
        ["dfs(0)", "skip 1, pick 2", "[2]", "[2]"],
        ["dfs(0)", "pick 1, skip 2", "[1]", "[1]"],
        ["dfs(0)", "pick 1, pick 2", "[1, 2]", "[1, 2]"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function subsets(nums) {
  
}`,
      c: `// Bitmask loop 0..(1<<n)-1 or DFS backtrack passing path[] and depth`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    return res`,
    },
    solution: {
      javascript: `function subsets(nums) {
  const res = [];
  const path = [];
  function dfs(i) {
    if (i === nums.length) {
      res.push([...path]);
      return;
    }
    dfs(i + 1);
    path.push(nums[i]);
    dfs(i + 1);
    path.pop();
  }
  dfs(0);
  return res;
}`,
      c: `// Iterate mask from 0 to (1 << n) - 1; include nums[j] whenever (mask >> j) & 1`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    def dfs(i):
        if i == len(nums):
            res.append(path[:])
            return
        dfs(i + 1)
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
    dfs(0)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 2, 3]], expected: [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]], inputDisplay: "nums=[1,2,3]" },
      { label: "Single Item", args: [[0]], expected: [[],[0]], inputDisplay: "nums=[0]" },
      { label: "Two Items", args: [[4, 9]], expected: [[],[4],[9],[4,9]], inputDisplay: "nums=[4,9]" },
      { label: "Negative Values", args: [[-1, 5]], expected: [[],[-1],[5],[-1,5]], inputDisplay: "nums=[-1,5]", hidden: true },
      { label: "Four Items (16)", args: [[1, 2, 3, 4]], expected: [[],[1],[2],[3],[4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4],[1,2,3],[1,2,4],[1,3,4],[2,3,4],[1,2,3,4]], inputDisplay: "nums=[1,2,3,4]", hidden: true },
      { label: "Negative Single", args: [[-7]], expected: [[],[-7]], inputDisplay: "nums=[-7]", hidden: true },
    ],
    mcq: {
      question: "What bug occurs if you write 'res.push(path)' instead of 'res.push([...path])' inside backtracking?",
      options: [
        "Every entry in res shares the same mutable array reference, leaving all subsets empty '[[],[],...]' after backtracking pops everything!",
        "It prints elements in descending order",
        "It triggers Stack Overflow immediately",
        "It forgets the empty subset",
      ],
      answer: "Every entry in res shares the same mutable array reference, leaving all subsets empty '[[],[],...]' after backtracking pops everything!",
      explanation: "Cloning ('[...path]' / 'path[:]') snapshots the current subset state at leaf time.",
    },
  },
  {
    id: 24,
    slug: "course-schedule-topological-sort",
    moduleSlug: "011_005_cnatcode-graphs-trees-and-backtracking",
    topicIndex: 3,
    title: "Course Schedule (Directed Cycle / Topo Sort)",
    trackTag: "CNAT Code #24 · Kahn's BFS Topological Sort",
    difficulty: "Medium",
    pattern: "DAG Indegree BFS (Kahn's)",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "47%",
    fnName: "canFinishCourses",
    compareMode: "exact",
    statement:
      "There are numCourses courses labeled 0..numCourses-1. Prerequisites pair [a, b] means you MUST take course b BEFORE course a. Return true if it is possible to finish ALL courses (no circular dependency cycle), or false otherwise.",
    examples: [
      { input: "numCourses = 2, prerequisites = [[1, 0]]", output: "true", explanation: "Take course 0 first, then course 1." },
      { input: "numCourses = 2, prerequisites = [[1, 0], [0, 1]]", output: "false", explanation: "0 <-> 1 forms a cycle; neither can start with indegree 0!" },
    ],
    constraints: ["1 <= numCourses <= 2000", "0 <= prerequisites.length <= 5000"],
    hints: [
      "Build adjacency edges 'b -> a' and track 'indegree[a]++' for each prerequisite '[a, b]'.",
      "Push every node with 'indegree === 0' into a queue. Repeatedly pop node 'u', increment 'taken++', decrement neighbors' indegree, and enqueue any reaching '0'. Valid iff 'taken === numCourses'!",
    ],
    approaches: {
      brute: { name: "Naive BFS Cycle Per Node", time: "O(V*(V+E))", space: "O(V+E)", summary: "Slower repeated traversals." },
      optimal: { name: "Kahn's Indegree Queue (BFS)", time: "O(V + E)", space: "O(V + E)", summary: "Linear-time DAG topological ordering verification." },
      pitfall: "Reversing edge direction ('a -> b' vs 'b -> a' doesn't break cycle detection, wait!) — actually using 2-color 'visited' instead of 3-color '(unvisited, visiting, visited)' in DFS breaks directed DAG diamond graphs!",
    },
    dryRun: {
      title: "numCourses=4, prereqs=[[1,0],[2,0],[3,1],[3,2]]",
      columns: ["Queue Pop", "taken", "Decr Neighbors", "Ready Zero-Indegree"],
      steps: [
        ["init", "0", "indegree=[0,1,1,2]", "q=[0]"],
        ["0", "1", "indegree[1]=0, [2]=0", "q=[1, 2]"],
        ["1, 2", "3", "indegree[3]: 2->1->0", "q=[3]"],
        ["3", "4 == numCourses!", "done", "Return true"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
function canFinishCourses(numCourses, prerequisites) {
  
}`,
      c: `#include <stdbool.h>
// Build CSR/adjacency list + indegree[], enqueue indegree==0, decrement neighbors in BFS!`,
      python: `from collections import deque
def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    return True`,
    },
    solution: {
      javascript: `function canFinishCourses(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) {
    if (indeg[i] === 0) q.push(i);
  }
  let taken = 0;
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    taken++;
    for (const v of adj[u]) {
      indeg[v]--;
      if (indeg[v] === 0) q.push(v);
    }
  }
  return taken === numCourses;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
// Standard Kahn BFS using indeg[0..n-1] and queue[0..n-1]: returns taken == numCourses`,
      python: `from collections import deque
def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    adj = [[] for _ in range(num_courses)]
    indeg = [0] * num_courses
    for c, p in prerequisites:
        adj[p].append(c)
        indeg[c] += 1
    q = deque(i for i in range(num_courses) if indeg[i] == 0)
    taken = 0
    while q:
        u = q.popleft()
        taken += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return taken == num_courses`,
    },
    testCases: [
      { label: "Sample 1 (Valid)", args: [2, [[1, 0]]], expected: true, inputDisplay: "n=2, [[1,0]]" },
      { label: "Sample 2 (2-Cycle)", args: [2, [[1, 0], [0, 1]]], expected: false, inputDisplay: "n=2, [[1,0],[0,1]]" },
      { label: "Diamond DAG", args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: true, inputDisplay: "n=4 diamond" },
      { label: "Self Loop", args: [3, [[1, 1]]], expected: false, inputDisplay: "n=3, [[1,1]]", hidden: true },
      { label: "No Prereqs", args: [5, []], expected: true, inputDisplay: "n=5, []", hidden: true },
      { label: "Disconnected + 3-Cycle", args: [5, [[1, 0], [3, 2], [4, 3], [2, 4]]], expected: false, inputDisplay: "n=5 with hidden 2-3-4 cycle", hidden: true },
    ],
    mcq: {
      question: "In a DAG with diamond paths '0->1, 0->2, 1->3, 2->3', why does a 2-state DFS ('visited' boolean only) give a FALSE cycle alarm?",
      options: [
        "When visiting 3 again from node 2 AFTER finishing branch 1, node 3 is already done — NOT still active on the current recursion call stack!",
        "Because diamonds always contain a cycle",
        "Because BFS cannot detect cycles in DAGs",
        "Because adjacency lists must be sorted",
      ],
      answer: "When visiting 3 again from node 2 AFTER finishing branch 1, node 3 is already done — NOT still active on the current recursion call stack!",
      explanation: "Directed DFS needs 3 states ('0=unvisited, 1=on-stack/visiting, 2=done'), whereas Kahn's Indegree BFS handles diamonds automatically!",
    },
  },
  {
    id: 25,
    slug: "median-of-two-sorted-arrays",
    moduleSlug: "011_005_cnatcode-graphs-trees-and-backtracking",
    topicIndex: 4,
    title: "Median of Two Sorted Arrays",
    trackTag: "CNAT Code #25 · Hard Binary Partition",
    difficulty: "Hard",
    pattern: "Binary Search on Smaller Partition",
    companies: ["Google", "Meta", "Goldman Sachs"],
    acceptance: "41%",
    fnName: "findMedianSortedArrays",
    compareMode: "exact",
    statement:
      "Given two sorted arrays nums1 and nums2 of sizes m and n respectively, return the median of the combined sorted sequence in strictly O(log(min(m, n))) time complexity.",
    examples: [
      { input: "nums1 = [1, 3], nums2 = [2]", output: "2", explanation: "Merged [1, 2, 3] -> median = 2." },
      { input: "nums1 = [1, 2], nums2 = [3, 4]", output: "2.5", explanation: "Merged [1, 2, 3, 4] -> (2 + 3) / 2 = 2.5." },
    ],
    constraints: ["0 <= m, n <= 1000", "1 <= m + n <= 2000"],
    hints: [
      "Binary search ONLY on the smaller array 'A'! Pick cut 'i' in 'A', then cut 'j = Math.floor((m + n + 1) / 2) - i' in 'B' so left partition always has exact half size.",
      "Use '-Infinity' when 'i === 0' or 'j === 0', and '+Infinity' when 'i === m' or 'j === n'. Valid cut iff 'Aleft <= Bright' AND 'Bleft <= Aright'!",
    ],
    approaches: {
      brute: { name: "Two-Pointer Merge", time: "O(m + n)", space: "O(1) or O(m+n)", summary: "Fails strict O(log(min(m,n))) constraint." },
      optimal: { name: "Binary Search Partition", time: "O(log min(m, n))", space: "O(1)", summary: "Find exact left-half split boundary across both arrays simultaneously." },
      pitfall: "Forgetting to swap 'nums1, nums2' when 'nums1.length > nums2.length' causes negative out-of-bounds 'j' indices!",
    },
    dryRun: {
      title: "nums1 = [1, 3], nums2 = [2] (swap so A=[2], B=[1,3])",
      columns: ["i (in A)", "j (2 - i in B)", "Aleft / Aright", "Bleft / Bright", "Valid Cut?"],
      steps: [
        ["0", "2", "-Inf / 2", "3 / +Inf", "Bleft(3) > Aright(2) -> i too small, lo=1"],
        ["1", "1", "2 / +Inf", "1 / 3", "2<=3 & 1<=+Inf -> Valid! Odd total => max(2,1) = 2"],
      ],
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function findMedianSortedArrays(nums1, nums2) {
  
}`,
      c: `#include <limits.h>
double findMedianSortedArrays(int* A, int m, int* B, int n) {
    if (m > n) return findMedianSortedArrays(B, n, A, m);
    // Binary search i in 0..m with j = (m + n + 1) / 2 - i
    return 0.0;
}`,
      python: `def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    return 0.0`,
    },
    solution: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {
  let A = nums1, B = nums2;
  if (A.length > B.length) [A, B] = [B, A];
  const m = A.length, n = B.length;
  const half = Math.floor((m + n + 1) / 2);
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2);
    const j = half - i;
    const aL = i > 0 ? A[i - 1] : -Infinity;
    const aR = i < m ? A[i] : Infinity;
    const bL = j > 0 ? B[j - 1] : -Infinity;
    const bR = j < n ? B[j] : Infinity;
    if (aL <= bR && bL <= aR) {
      if ((m + n) % 2 === 1) return Math.max(aL, bL);
      return (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    } else if (aL > bR) {
      hi = i - 1;
    } else {
      lo = i + 1;
    }
  }
  return 0;
}`,
      c: `#include <limits.h>
double findMedianSortedArrays(int* A, int m, int* B, int n) {
    if (m > n) return findMedianSortedArrays(B, n, A, m);
    int half = (m + n + 1) / 2, lo = 0, hi = m;
    while (lo <= hi) {
        int i = (lo + hi) / 2, j = half - i;
        int aL = i > 0 ? A[i-1] : INT_MIN, aR = i < m ? A[i] : INT_MAX;
        int bL = j > 0 ? B[j-1] : INT_MIN, bR = j < n ? B[j] : INT_MAX;
        if (aL <= bR && bL <= aR) {
            int maxL = aL > bL ? aL : bL;
            if ((m + n) % 2) return (double)maxL;
            int minR = aR < bR ? aR : bR;
            return (maxL + minR) / 2.0;
        } else if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return 0.0;
}`,
      python: `def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    A, B = nums1, nums2
    if len(A) > len(B):
        A, B = B, A
    m, n = len(A), len(B)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        aL = A[i - 1] if i > 0 else float("-inf")
        aR = A[i] if i < m else float("inf")
        bL = B[j - 1] if j > 0 else float("-inf")
        bR = B[j] if j < n else float("inf")
        if aL <= bR and bL <= aR:
            if (m + n) % 2:
                return float(max(aL, bL))
            return (max(aL, bL) + min(aR, bR)) / 2.0
        elif aL > bR:
            hi = i - 1
        else:
            lo = i + 1
    return 0.0`,
    },
    testCases: [
      { label: "Sample 1 (Odd)", args: [[1, 3], [2]], expected: 2, inputDisplay: "nums1=[1,3], nums2=[2]" },
      { label: "Sample 2 (Even)", args: [[1, 2], [3, 4]], expected: 2.5, inputDisplay: "nums1=[1,2], nums2=[3,4]" },
      { label: "One Empty", args: [[], [1, 2, 3, 4, 5]], expected: 3, inputDisplay: "nums1=[], nums2=[1,2,3,4,5]" },
      { label: "First Empty Even", args: [[], [10, 20]], expected: 15, inputDisplay: "nums1=[], nums2=[10,20]", hidden: true },
      { label: "Disjoint", args: [[100, 200], [1, 2, 3]], expected: 3, inputDisplay: "nums1=[100,200], nums2=[1,2,3]", hidden: true },
      { label: "Negative Range", args: [[-5, 3, 6], [-2, 4, 9]], expected: 3.5, inputDisplay: "nums1=[-5,3,6], nums2=[-2,4,9]", hidden: true },
    ],
    mcq: {
      question: "Why do we ALWAYS binary-search the SHORTER array 'A' ('len(A) <= len(B)')?",
      options: [
        "Guarantees complement index 'j = half - i' always stays within valid '[0..len(B)]', AND minimizes search cost to O(log(min(m, n)))",
        "Because B must contain positive numbers only",
        "Because odd-length medians must sit in A",
        "Because A is unsorted",
      ],
      answer: "Guarantees complement index 'j = half - i' always stays within valid '[0..len(B)]', AND minimizes search cost to O(log(min(m, n)))",
      explanation: "If m > n and i = 0, half = (m+n+1)//2 could exceed n, causing j out-of-bounds!",
    },
  },
];
