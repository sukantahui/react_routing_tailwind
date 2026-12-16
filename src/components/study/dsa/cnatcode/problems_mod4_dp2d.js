// CnatCode Module 4 Track B — 16 Grid DP, 0/1 Knapsack & String 2D DP Problems (011_004)
const MOD4 = "011_004_cnatcode-dynamic-programming-and-greedy";

export const PROBLEMS_MOD4_DP2D = [
  {
    slug: "unique-paths-grid",
    moduleSlug: MOD4,
    title: "Unique Paths (2D Grid Combinatorial DP)",
    trackTag: "CNAT Code · 2D Grid Counting DP",
    difficulty: "Medium",
    pattern: "dp[c] += dp[c - 1] (1D Compressed Grid)",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "65%",
    fnName: "uniquePathsGrid",
    compareMode: "exact",
    statement: "A robot starts at top-left corner (0, 0) of an m x n grid and can ONLY move either DOWN or RIGHT per step. Return total unique paths reaching bottom-right corner (m - 1, n - 1).",
    examples: [
      { input: "m = 3, n = 7", output: "28", explanation: "Needs 2 downs and 6 rights across C(8, 2) = 28 arrangements." },
      { input: "m = 3, n = 2", output: "3", explanation: "R-D-D, D-R-D, D-D-R." },
    ],
    constraints: ["1 <= m, n <= 100"],
    hints: [
      "Every cell (r, c) can ONLY be entered from top (r - 1, c) or left (r, c - 1).",
      "Compress space from O(m * n) to a single 1D row dp[n] = 1: sweeping row by row adds dp[c] += dp[c - 1]!",
    ],
    approaches: {
      brute: { name: "DFS Right/Down Paths", time: "O(2^(m+n))", space: "O(m+n)", summary: "Exponential branching." },
      optimal: { name: "1D Rolling Row DP (or nCr)", time: "O(m * n)", space: "O(n)", summary: "First row filled with 1s; update columns left-to-right per row." },
      pitfall: "Multiplying factorials naively overflows integer bounds even at m=15, whereas DP sums stay bounded cleanly!",
    },
    dryRun: {
      title: "m = 3, n = 3",
      columns: ["Row r", "dp Grid Row [c=0,1,2]", "Formula"],
      steps: [
        ["r = 0", "[1, 1, 1]", "Only straight right"],
        ["r = 1", "[1, 2, 3]", "dp[c] += dp[c-1]"],
        ["r = 2", "[1, 3, 6]", "Return 6 paths!"],
      ],
    },
    starter: {
      javascript: `function uniquePathsGrid(m, n) {\n  \n}`,
      c: `int uniquePathsGrid(int m, int n) { return 1; }`,
      python: `def unique_paths_grid(m: int, n: int) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function uniquePathsGrid(m, n) {
  const dp = new Array(n).fill(1);
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[c] += dp[c - 1];
    }
  }
  return dp[n - 1];
}`,
      c: `#include <stdlib.h>
int uniquePathsGrid(int m, int n) {
    int* dp = (int*)malloc(sizeof(int) * n);
    for (int c = 0; c < n; c++) dp[c] = 1;
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
      python: `def unique_paths_grid(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: [3, 7], expected: 28, inputDisplay: "m=3, n=7" },
      { label: "Sample 2", args: [3, 2], expected: 3, inputDisplay: "m=3, n=2" },
      { label: "1x5 Line", args: [1, 5], expected: 1, inputDisplay: "m=1, n=5" },
      { label: "3x3 Square", args: [3, 3], expected: 6, inputDisplay: "m=3, n=3", hidden: true },
      { label: "7x3 Transpose", args: [7, 3], expected: 28, inputDisplay: "m=7, n=3", hidden: true },
      { label: "10x10 Grid", args: [10, 10], expected: 48620, inputDisplay: "m=10, n=10", hidden: true },
    ],
    mcq: {
      question: "In dp[c] += dp[c - 1], what do dp[c] BEFORE update and dp[c - 1] AFTER update represent?",
      options: [
        "Old dp[c] holds cell (r - 1, c) from top; updated dp[c - 1] holds cell (r, c - 1) from left!",
        "Both hold current row sums",
        "Old dp[c] is diagonal cell",
        "dp[c - 1] skips obstacle cells",
      ],
      answer: "Old dp[c] holds cell (r - 1, c) from top; updated dp[c - 1] holds cell (r, c - 1) from left!",
      explanation: "Left-to-right scanning automatically fetches fresh left neighbor alongside previous row's upper neighbor in O(n) RAM!",
    },
  },
  {
    slug: "unique-paths-with-obstacles",
    moduleSlug: MOD4,
    title: "Unique Paths II (Obstacle Grid DP)",
    trackTag: "CNAT Code · Blocked Cell Grid DP",
    difficulty: "Medium",
    pattern: "Zero Out dp[c] = 0 Whenever grid[r][c] === 1",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "43%",
    fnName: "uniquePathsObstacles",
    compareMode: "exact",
    statement: "Given an m x n integer array obstacleGrid where obstacle = 1 and open space = 0, return total unique Down/Right paths from top-left (0, 0) to bottom-right (m - 1, n - 1).",
    examples: [
      { input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]", output: "2", explanation: "Center wall forces strictly Top-Right or Left-Bottom perimeter." },
      { input: "obstacleGrid = [[0,1],[0,0]]", output: "1", explanation: "Must walk down then right." },
    ],
    constraints: ["1 <= m, n <= 100", "Grid contains 0 or 1."],
    hints: [
      "Start dp[0] = obstacleGrid[0][0] === 1 ? 0 : 1! Notice if top-left OR any cell in row 0 / col 0 hits an obstacle, ALL cells behind it become 0 (unreachable!).",
      "Inside the loop: whenever grid[r][c] === 1, reset dp[c] = 0 immediately; else add dp[c] += dp[c - 1] (when c > 0)!",
    ],
    approaches: {
      brute: { name: "Backtracking DFS", time: "O(2^(m+n))", space: "O(m+n)", summary: "Exponential without memo." },
      optimal: { name: "1D Rolling Blocked Grid DP", time: "O(m * n)", space: "O(n)", summary: "Zero out blocked cells cleanly even in column 0!" },
      pitfall: "Forgetting to zero dp[0] when column 0 hits a rock lets paths walk straight through walls down col 0!",
    },
    dryRun: {
      title: "grid = [[0,0,0],[0,1,0],[0,0,0]]",
      columns: ["Row", "dp Row Values", "Blocked Reset?"],
      steps: [
        ["r = 0", "[1, 1, 1]", "None"],
        ["r = 1", "[1, 0, 1]", "(1,1)=1 resets dp[1]=0!"],
        ["r = 2", "[1, 1, 2]", "dp[2] sums top(1)+left(1)=2"],
      ],
    },
    starter: {
      javascript: `function uniquePathsObstacles(obstacleGrid) {\n  \n}`,
      c: `int uniquePathsObstacles(int** grid, int m, int* cols) { return 0; }`,
      python: `def unique_paths_obstacles(obstacle_grid: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function uniquePathsObstacles(obstacleGrid) {
  const cols = obstacleGrid[0].length;
  const dp = new Array(cols).fill(0);
  dp[0] = obstacleGrid[0][0] === 0 ? 1 : 0;
  for (const row of obstacleGrid) {
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  }
  return dp[cols - 1];
}`,
      c: `#include <stdlib.h>
int uniquePathsObstacles(int** grid, int m, int* cols) {
    int n = cols[0];
    int* dp = (int*)calloc(n, sizeof(int));
    dp[0] = (grid[0][0] == 0) ? 1 : 0;
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 1) dp[c] = 0;
            else if (c > 0) dp[c] += dp[c - 1];
        }
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
      python: `def unique_paths_obstacles(obstacle_grid: list[list[int]]) -> int:
    cols = len(obstacle_grid[0])
    dp = [0] * cols
    dp[0] = 1 if obstacle_grid[0][0] == 0 else 0
    for row in obstacle_grid:
        for c in range(cols):
            if row[c] == 1:
                dp[c] = 0
            elif c > 0:
                dp[c] += dp[c - 1]
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: 2, inputDisplay: "3x3 center block -> 2" },
      { label: "Sample 2", args: [[[0, 1], [0, 0]]], expected: 1, inputDisplay: "2x2 top-right rock -> 1" },
      { label: "Start Blocked", args: [[[1, 0], [0, 0]]], expected: 0, inputDisplay: "start blocked -> 0" },
      { label: "End Blocked", args: [[[0, 0], [0, 1]]], expected: 0, inputDisplay: "end blocked -> 0", hidden: true },
      { label: "Diagonal Wall", args: [[[0, 1], [1, 0]]], expected: 0, inputDisplay: "both corridors sealed -> 0", hidden: true },
      { label: "No Obstacles 3x3", args: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]], expected: 6, inputDisplay: "clear 3x3 -> 6", hidden: true },
    ],
    mcq: {
      question: "Why does for (c = 0; c < cols; c++) start at column 0 instead of 1?",
      options: [
        "If an obstacle sits inside column 0 later down (grid[r][0] === 1), dp[0] MUST drop permanently to 0!",
        "Because column 0 allows diagonal moves",
        "To add paths from right to left",
        "Because first row starts at 0",
      ],
      answer: "If an obstacle sits inside column 0 later down (grid[r][0] === 1), dp[0] MUST drop permanently to 0!",
      explanation: "Checking c === 0 lets row[0] === 1 clamp dp[0] = 0 so nothing propagates past a blocked first column!",
    },
  },
  {
    slug: "minimum-path-sum-grid",
    moduleSlug: MOD4,
    title: "Minimum Path Sum (Weighted Grid DP)",
    trackTag: "CNAT Code · Shortest Weighted Grid Path",
    difficulty: "Medium",
    pattern: "dp[c] = grid[r][c] + min(top dp[c], left dp[c-1])",
    companies: ["Amazon", "Google", "Goldman Sachs"],
    acceptance: "65%",
    fnName: "minPathSumGrid",
    compareMode: "exact",
    statement: "Given an m x n grid filled with non-negative integers, find a path from top-left (0, 0) to bottom-right (m - 1, n - 1) moving ONLY Down or Right that minimizes the sum of all visited cells. Return that minimum sum.",
    examples: [
      { input: "grid = [[1,3,1],[1,5,1],[4,2,1]]", output: "7", explanation: "Path 1 -> 3 -> 1 -> 1 -> 1 sums to 7." },
      { input: "grid = [[1,2,3],[4,5,6]]", output: "12", explanation: "1 -> 2 -> 3 -> 6 sums to 12." },
    ],
    constraints: ["1 <= m, n <= 200", "0 <= grid[i][j] <= 200"],
    hints: [
      "Top row can ONLY come from the left; leftmost column can ONLY come from above!",
      "Seed a 1D row dp with prefix sum of row 0, then for every later row update dp[0] += grid[r][0] and dp[c] = grid[r][c] + min(dp[c], dp[c - 1])!",
    ],
    approaches: {
      brute: { name: "Dijkstra on DAG / DFS", time: "O(MN log MN)", space: "O(MN)", summary: "Overkill priority queue for monotonic Down/Right grid." },
      optimal: { name: "O(N)-Space 1D Rolling Grid DP", time: "O(M * N)", space: "O(N)", summary: "Linear-scan recurrence beats Dijkstra log overhead cleanly." },
      pitfall: "Forgetting to read dp[0] unconditionally for row > 0 corrupts column 0 with Infinity!",
    },
    dryRun: {
      title: "grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]",
      columns: ["Row", "dp Row [c=0,1,2]"],
      steps: [
        ["r = 0", "[1, 4, 5]"],
        ["r = 1", "[2, 7, 6]"],
        ["r = 2", "[6, 8, 7] -> Ans = 7!"],
      ],
    },
    starter: {
      javascript: `function minPathSumGrid(grid) {\n  \n}`,
      c: `int minPathSumGrid(int** grid, int m, int* cols) { return 0; }`,
      python: `def min_path_sum_grid(grid: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minPathSumGrid(grid) {
  const m = grid.length, n = grid[0].length;
  const dp = [...grid[0]];
  for (let c = 1; c < n; c++) dp[c] += dp[c - 1];
  for (let r = 1; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
    }
  }
  return dp[n - 1];
}`,
      c: `#include <stdlib.h>
int minPathSumGrid(int** grid, int m, int* cols) {
    int n = cols[0];
    int* dp = (int*)malloc(sizeof(int) * n);
    dp[0] = grid[0][0];
    for (int c = 1; c < n; c++) dp[c] = dp[c - 1] + grid[0][c];
    for (int r = 1; r < m; r++) {
        dp[0] += grid[r][0];
        for (int c = 1; c < n; c++) {
            int best = (dp[c] < dp[c - 1]) ? dp[c] : dp[c - 1];
            dp[c] = grid[r][c] + best;
        }
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
      python: `def min_path_sum_grid(grid: list[list[int]]) -> int:
    dp = list(grid[0])
    for c in range(1, len(dp)):
        dp[c] += dp[c - 1]
    for row in grid[1:]:
        dp[0] += row[0]
        for c in range(1, len(dp)):
            dp[c] = row[c] + min(dp[c], dp[c - 1])
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], expected: 7, inputDisplay: "3x3 -> 7" },
      { label: "Sample 2", args: [[[1, 2, 3], [4, 5, 6]]], expected: 12, inputDisplay: "2x3 -> 12" },
      { label: "1x1 Cell", args: [[[9]]], expected: 9, inputDisplay: "[[9]] -> 9" },
      { label: "Single Row", args: [[[2, 4, 6]]], expected: 12, inputDisplay: "[[2,4,6]] -> 12", hidden: true },
      { label: "Single Col", args: [[[5], [3], [2]]], expected: 10, inputDisplay: "[[5],[3],[2]] -> 10", hidden: true },
      { label: "Zero Detour", args: [[[1, 100, 1], [0, 0, 0], [100, 100, 1]]], expected: 2, inputDisplay: "free zero bridge -> 2", hidden: true },
    ],
    mcq: {
      question: "Why can't Dijkstra break DP here—and why is DP strictly faster?",
      options: [
        "Right/Down grid is a topological DAG with zero cycles, so single row sweep finishes in O(MN) vs Dijkstra O(MN log MN) heap",
        "Dijkstra only supports negative weights",
        "DP skips interior nodes",
        "Because grid values are sorted",
      ],
      answer: "Right/Down grid is a topological DAG with zero cycles, so single row sweep finishes in O(MN) vs Dijkstra O(MN log MN) heap",
      explanation: "Acyclic grids have built-in topological row/col order, eliminating priority queues completely!",
    },
  },
  {
    slug: "triangle-minimum-path-sum",
    moduleSlug: MOD4,
    title: "Triangle Minimum Path Sum (Bottom-Up Collapse DP)",
    trackTag: "CNAT Code · Bottom-Up Triangle DP",
    difficulty: "Medium",
    pattern: "dp[i] = row[i] + min(dp[i], dp[i+1]) Walking Up",
    companies: ["Amazon", "Google", "Apple"],
    acceptance: "58%",
    fnName: "minimumTotalTriangle",
    compareMode: "exact",
    statement: "Given a triangle array of rows (row 0 has 1 integer, row 1 has 2, ...), step downward from row r index i ONLY to index i or i + 1 on row r + 1. Return the minimum path sum from apex top to base bottom in O(rows) space.",
    examples: [
      { input: "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]", output: "11", explanation: "2 + 3 + 5 + 1 = 11." },
      { input: "triangle = [[-10]]", output: "-10", explanation: "Apex alone." },
    ],
    constraints: ["1 <= triangle.length <= 200", "Negatives ARE possible!"],
    hints: [
      "Think UPSIDE DOWN! Instead of growing bounds downward (edge checks on i=0 and i=rowEnd), start at the BOTTOM row dp = [...triangle[last]]!",
      "For each row r moving upward (n - 2 .. 0), update dp[i] = triangle[r][i] + min(dp[i], dp[i + 1])—dp[0] finishes holding the exact minimum total cleanly!",
    ],
    approaches: {
      brute: { name: "Top-Down DFS Without Memo", time: "O(2^R)", space: "O(R)", summary: "Exponential." },
      optimal: { name: "Bottom-Up Collapse 1D DP", time: "O(R^2)", space: "O(R)", summary: "Zero out-of-bounds checks; shrinks cleanly toward apex dp[0]." },
      pitfall: "Greedy minimum per step downward (3 vs 4) misses big traps hiding two rows below!",
    },
    dryRun: {
      title: "[[2],[3,4],[6,5,7],[4,1,8,3]] bottom -> top",
      columns: ["Row r", "Collapsed dp[]"],
      steps: [
        ["r=3 (base)", "[4, 1, 8, 3]"],
        ["r=2", "[6+1, 5+1, 7+3] = [7, 6, 10]"],
        ["r=1 -> r=0", "[9, 10] -> [2 + 9] = 11!"],
      ],
    },
    starter: {
      javascript: `function minimumTotalTriangle(triangle) {\n  \n}`,
      c: `int minimumTotalTriangle(int** triangle, int rows, int* colSizes) { return 0; }`,
      python: `def minimum_total_triangle(triangle: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minimumTotalTriangle(triangle) {
  const dp = [...triangle[triangle.length - 1]];
  for (let r = triangle.length - 2; r >= 0; r--) {
    for (let c = 0; c <= r; c++) {
      dp[c] = triangle[r][c] + Math.min(dp[c], dp[c + 1]);
    }
  }
  return dp[0];
}`,
      c: `#include <stdlib.h>
#include <string.h>
int minimumTotalTriangle(int** triangle, int rows, int* colSizes) {
    (void)colSizes;
    int* dp = (int*)malloc(sizeof(int) * rows);
    memcpy(dp, triangle[rows - 1], sizeof(int) * rows);
    for (int r = rows - 2; r >= 0; r--) {
        for (int c = 0; c <= r; c++) {
            int best = (dp[c] < dp[c + 1]) ? dp[c] : dp[c + 1];
            dp[c] = triangle[r][c] + best;
        }
    }
    int ans = dp[0];
    free(dp);
    return ans;
}`,
      python: `def minimum_total_triangle(triangle: list[list[int]]) -> int:
    dp = list(triangle[-1])
    for r in range(len(triangle) - 2, -1, -1):
        for c in range(r + 1):
            dp[c] = triangle[r][c] + min(dp[c], dp[c + 1])
    return dp[0]`,
    },
    testCases: [
      { label: "Sample 1", args: [[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]], expected: 11, inputDisplay: "4-row triangle -> 11" },
      { label: "Sample 2", args: [[[-10]]], expected: -10, inputDisplay: "[[-10]] -> -10" },
      { label: "Anti Greedy Deep", args: [[[-1], [2, 3], [1, -1, -3]]], expected: -1, inputDisplay: "top=-1, right path=-1 beats left!" },
      { label: "All Zeros", args: [[[0], [0, 0], [0, 0, 0]]], expected: 0, inputDisplay: "all zeros -> 0", hidden: true },
      { label: "Negative Ladder", args: [[[-1], [-2, -3], [-4, -5, -6]]], expected: -10, inputDisplay: "negatives -> -10", hidden: true },
      { label: "Two Rows", args: [[[5], [10, 2]]], expected: 7, inputDisplay: "[[5],[10,2]] -> 7", hidden: true },
    ],
    mcq: {
      question: "Why is bottom-up DP strictly cleaner than top-down iteration for Triangle?",
      options: [
        "Bottom-up needs zero boundary checks (c and c+1 ALWAYS exist!) and reads left-to-right safely reusing 1D dp[]",
        "Bottom rows always sum smaller",
        "Top-down cannot handle negative values",
        "Bottom-up saves O(R^2) time",
      ],
      answer: "Bottom-up needs zero boundary checks (c and c+1 ALWAYS exist!) and reads left-to-right safely reusing 1D dp[]",
      explanation: "Because row r+1 has one extra column, dp[c] and dp[c+1] exist unconditionally cleanly!",
    },
  },
  {
    slug: "minimum-falling-path-sum",
    moduleSlug: MOD4,
    title: "Minimum Falling Path Sum (3-Neighbor Downward DP)",
    trackTag: "CNAT Code · 3-Column Transition Grid DP",
    difficulty: "Medium",
    pattern: "dp[c] = cell + min(leftUp, up, rightUp)",
    companies: ["Google", "Meta", "Goldman Sachs"],
    acceptance: "60%",
    fnName: "minFallingPathSum",
    compareMode: "exact",
    statement: "Given an n x n matrix of integers (positive or negative), a falling path begins at ANY column in row 0 and picks row-by-row an element whose column differs by at most 1 (c - 1, c, or c + 1). Return the minimum falling path sum.",
    examples: [
      { input: "matrix = [[2,1,3],[6,5,4],[7,8,9]]", output: "13", explanation: "1 -> 5 -> 7 or 1 -> 4 -> 8 both equal 13." },
      { input: "matrix = [[-19,57],[-40,-5]]", output: "-59", explanation: "-19 + -40 = -59." },
    ],
    constraints: ["1 <= n <= 100", "-100 <= matrix[r][c] <= 100"],
    hints: [
      "When compressing a row with left/up/right dependencies (c-1, c, c+1), update into a fresh next array (not in-place!) so c-1 isn't overwritten prematurely!",
      "Seed dp = [...matrix[0]]; for each subsequent row compute next[c] = row[c] + min(up, upLeft, upRight), returning min(...dp) at the end!",
    ],
    approaches: {
      brute: { name: "Try Starting Every Col + 3^n DFS", time: "O(n * 3^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "Double-Buffered 1D Row DP", time: "O(n^2)", space: "O(n)", summary: "Reads previous row dp safely building next row in O(n) RAM." },
      pitfall: "Updating dp[c] IN-PLACE overwrites old dp[c] BEFORE column c + 1 reads dp[c] as its upper-left neighbor!",
    },
    dryRun: {
      title: "matrix = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]",
      columns: ["Row r", "dp[0..2]", "Row Min"],
      steps: [
        ["0", "[2, 1, 3]", "1"],
        ["1", "[6+1=7, 5+1=6, 4+1=5]", "5"],
        ["2", "[7+6=13, 8+5=13, 9+5=14]", "13!"],
      ],
    },
    starter: {
      javascript: `function minFallingPathSum(matrix) {\n  \n}`,
      c: `int minFallingPathSum(int** matrix, int n, int* cols) { return 0; }`,
      python: `def min_falling_path_sum(matrix: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minFallingPathSum(matrix) {
  const n = matrix.length;
  let dp = [...matrix[0]];
  for (let r = 1; r < n; r++) {
    const next = new Array(n);
    for (let c = 0; c < n; c++) {
      let best = dp[c];
      if (c > 0) best = Math.min(best, dp[c - 1]);
      if (c + 1 < n) best = Math.min(best, dp[c + 1]);
      next[c] = matrix[r][c] + best;
    }
    dp = next;
  }
  return Math.min(...dp);
}`,
      c: `#include <stdlib.h>
#include <string.h>
int minFallingPathSum(int** matrix, int n, int* cols) {
    (void)cols;
    int* dp = (int*)malloc(sizeof(int) * n);
    int* next = (int*)malloc(sizeof(int) * n);
    memcpy(dp, matrix[0], sizeof(int) * n);
    for (int r = 1; r < n; r++) {
        for (int c = 0; c < n; c++) {
            int best = dp[c];
            if (c > 0 && dp[c - 1] < best) best = dp[c - 1];
            if (c + 1 < n && dp[c + 1] < best) best = dp[c + 1];
            next[c] = matrix[r][c] + best;
        }
        memcpy(dp, next, sizeof(int) * n);
    }
    int ans = dp[0];
    for (int c = 1; c < n; c++) if (dp[c] < ans) ans = dp[c];
    free(dp); free(next);
    return ans;
}`,
      python: `def min_falling_path_sum(matrix: list[list[int]]) -> int:
    n = len(matrix)
    dp = list(matrix[0])
    for r in range(1, n):
        nxt = [0] * n
        for c in range(n):
            best = dp[c]
            if c > 0: best = min(best, dp[c - 1])
            if c + 1 < n: best = min(best, dp[c + 1])
            nxt[c] = matrix[r][c] + best
        dp = nxt
    return min(dp)`,
    },
    testCases: [
      { label: "Sample 1", args: [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]], expected: 13, inputDisplay: "3x3 positive -> 13" },
      { label: "Sample 2", args: [[[-19, 57], [-40, -5]]], expected: -59, inputDisplay: "2x2 negatives -> -59" },
      { label: "1x1 Cell", args: [[[-48]]], expected: -48, inputDisplay: "[[-48]] -> -48" },
      { label: "Diagonal Jump", args: [[[10, 10, 1], [10, 1, 10], [1, 10, 10]]], expected: 3, inputDisplay: "diagonal 1+1+1=3", hidden: true },
      { label: "Zeros", args: [[[0, 5], [5, 0]]], expected: 0, inputDisplay: "0->0 = 0", hidden: true },
      { label: "Vertical Straight", args: [[[1, 9, 9], [1, 9, 9], [1, 9, 9]]], expected: 3, inputDisplay: "col 0 straight -> 3", hidden: true },
    ],
    mcq: {
      question: "Why does double-buffering (next array) prevent subtle bugs here unlike Unique Paths?",
      options: [
        "Unique Paths only reads dp[c] and dp[c-1]; Falling Path also depends on diagonal dp[c-1] AND dp[c+1], so modifying dp[c] in-place corrupts c+1!",
        "Falling path can wrap columns",
        "Because numbers are negative",
        "next runs faster in V8",
      ],
      answer: "Unique Paths only reads dp[c] and dp[c-1]; Falling Path also depends on diagonal dp[c-1] AND dp[c+1], so modifying dp[c] in-place corrupts c+1!",
      explanation: "Whenever a 1D row transition depends on top-left (r-1, c-1), read previous row separately or save prevDiag explicitly!",
    },
  },
  {
    slug: "maximal-square-area",
    moduleSlug: MOD4,
    title: "Maximal Square Area (2D Corner Minimum DP)",
    trackTag: "CNAT Code · Up-Left-Diag Bottleneck DP",
    difficulty: "Medium",
    pattern: "dp[r][c] = 1 + min(up, left, diag)",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "48%",
    fnName: "maximalSquareArea",
    compareMode: "exact",
    statement: "Given an m x n binary matrix filled with string '0' and '1', find the largest SQUARE containing ONLY '1's and return its AREA (maxSide * maxSide).",
    examples: [
      { input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]', output: "4", explanation: "Max square is 2 x 2 = 4." },
      { input: 'matrix = [["0","1"],["1","0"]]', output: "1", explanation: "Isolated single '1's give 1 x 1 = 1." },
    ],
    constraints: ["1 <= m, n <= 300", "Characters '0' or '1'."],
    hints: [
      "Let dp[r][c] be the SIDE LENGTH of the largest all-'1' square whose BOTTOM-RIGHT corner sits at (r, c)!",
      "For a cell with '1' to complete a square of side k, its TOP neighbor, LEFT neighbor, AND TOP-LEFT diagonal neighbor must ALL extend at least k - 1 -> 1 + min(up, left, topLeft)!",
    ],
    approaches: {
      brute: { name: "Expand Squares From Each '1'", time: "O(MN * min(M,N)^2)", space: "O(1)", summary: "Nested radius checks." },
      optimal: { name: "1D Compressed DP + prevDiag", time: "O(M * N)", space: "O(N)", summary: "Tracks maxSide across cells; returns maxSide * maxSide." },
      pitfall: "Returning maxSide instead of maxSide * maxSide area!",
    },
    dryRun: {
      title: "[[1,1,1],[1,1,1],[1,1,1]] -> side lengths",
      columns: ["Row", "dp Row [0..2]", "maxSide"],
      steps: [
        ["r=0", "[1, 1, 1]", "1"],
        ["r=1", "[1, 2, 2]", "2"],
        ["r=2", "[1, 2, 3]", "3 -> Area = 3*3 = 9!"],
      ],
    },
    starter: {
      javascript: `function maximalSquareArea(matrix) {\n  \n}`,
      c: `int maximalSquareArea(char** matrix, int m, int* cols) { return 0; }`,
      python: `def maximal_square_area(matrix: list[list[str]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maximalSquareArea(matrix) {
  const m = matrix.length, n = matrix[0].length;
  const dp = new Int32Array(n + 1);
  let maxSide = 0, prevDiag = 0;
  for (let r = 1; r <= m; r++) {
    prevDiag = 0;
    for (let c = 1; c <= n; c++) {
      const temp = dp[c];
      if (matrix[r - 1][c - 1] === "1") {
        dp[c] = 1 + Math.min(dp[c], dp[c - 1], prevDiag);
        if (dp[c] > maxSide) maxSide = dp[c];
      } else {
        dp[c] = 0;
      }
      prevDiag = temp;
    }
  }
  return maxSide * maxSide;
}`,
      c: `#include <stdlib.h>
int maximalSquareArea(char** matrix, int m, int* cols) {
    int n = cols[0], maxSide = 0;
    int* dp = (int*)calloc(n + 1, sizeof(int));
    for (int r = 1; r <= m; r++) {
        int prevDiag = 0;
        for (int c = 1; c <= n; c++) {
            int temp = dp[c];
            if (matrix[r - 1][c - 1] == '1') {
                int a = dp[c], b = dp[c - 1];
                int mn = (a < b) ? a : b;
                if (prevDiag < mn) mn = prevDiag;
                dp[c] = 1 + mn;
                if (dp[c] > maxSide) maxSide = dp[c];
            } else {
                dp[c] = 0;
            }
            prevDiag = temp;
        }
    }
    free(dp);
    return maxSide * maxSide;
}`,
      python: `def maximal_square_area(matrix: list[list[str]]) -> int:
    m, n = len(matrix), len(matrix[0])
    dp = [0] * (n + 1)
    max_side = 0
    for r in range(1, m + 1):
        prev_diag = 0
        for c in range(1, n + 1):
            temp = dp[c]
            if matrix[r - 1][c - 1] == "1":
                dp[c] = 1 + min(dp[c], dp[c - 1], prev_diag)
                if dp[c] > max_side:
                    max_side = dp[c]
            else:
                dp[c] = 0
            prev_diag = temp
    return max_side * max_side`,
    },
    testCases: [
      { label: "Sample 1", args: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]], expected: 4, inputDisplay: "4x5 -> 2x2 = 4" },
      { label: "Sample 2", args: [[["0", "1"], ["1", "0"]]], expected: 1, inputDisplay: "2x2 diagonal -> 1" },
      { label: "All Zeros", args: [[["0"]]], expected: 0, inputDisplay: '[["0"]] -> 0' },
      { label: "Full 3x3", args: [[["1", "1", "1"], ["1", "1", "1"], ["1", "1", "1"]]], expected: 9, inputDisplay: "3x3 ones -> 9", hidden: true },
      { label: "Thin Strip", args: [[["1", "1", "1", "1"]]], expected: 1, inputDisplay: "1x4 strip -> max square 1", hidden: true },
      { label: "Missing Corner", args: [[["1", "1", "1"], ["1", "1", "1"], ["1", "1", "0"]]], expected: 4, inputDisplay: "3x3 missing corner -> 4", hidden: true },
    ],
    mcq: {
      question: "Why does prevDiag (temp before dp[c] overwrites) preserve O(n) space without extra next array?",
      options: [
        "Saving dp[c] BEFORE overwriting supplies exact (r-1, c-1) diagonal value cleanly when loop moves to c+1!",
        "Diagonals are symmetric",
        "Because zeros reset prevDiag",
        "To square values incrementally",
      ],
      answer: "Saving dp[c] BEFORE overwriting supplies exact (r-1, c-1) diagonal value cleanly when loop moves to c+1!",
      explanation: "Classic 1D rolling DP trick: saving old dp[c] into temp passes previous row's value right into prevDiag!",
    },
  },
  {
    slug: "dungeon-game-reverse-dp",
    moduleSlug: MOD4,
    title: "Dungeon Game (Bottom-Right Reverse Survival DP)",
    trackTag: "CNAT Code · Hard Backward HP Grid DP",
    difficulty: "Hard",
    pattern: "dp[r][c] = max(1, min(right, down) - dungeon[r][c])",
    companies: ["Google", "Meta", "Microsoft"],
    acceptance: "39%",
    fnName: "calculateMinimumHP",
    compareMode: "exact",
    statement: "Knight begins at top-left (0, 0) rescuing princess at bottom-right (m - 1, n - 1), moving ONLY Right or Down. Negative room values drain HP, positive values heal HP. Knight dies immediately if HP ever hits <= 0. Return the MINIMUM initial HP (> 0) guaranteeing safe rescue.",
    examples: [
      { input: "dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]", output: "7", explanation: "Route (0,0)->(0,1)->(0,2)->(1,2)->(2,2) survives cleanly starting at 7 HP!" },
      { input: "dungeon = [[0]]", output: "1", explanation: "Starts strictly > 0 so minimum initial HP is 1." },
    ],
    constraints: ["1 <= m, n <= 200", "-1000 <= dungeon[i][j] <= 1000"],
    hints: [
      "Forward DP fails because choosing between higher current HP vs smaller initial deficit creates conflicting objectives!",
      "Work BACKWARDS from Princess (m-1, n-1) to Knight (0, 0)! Let dp[r][c] = min HP needed BEFORE entering room (r, c): need = min(dp[r+1][c], dp[r][c+1]) - dungeon[r][c], clamped at max(1, need)!",
    ],
    approaches: {
      brute: { name: "Binary Search Start HP + Reachability", time: "O(MN log H)", space: "O(MN)", summary: "Works cleanly too." },
      optimal: { name: "Reverse Bottom-Right to Top-Left 1D DP", time: "O(M * N)", space: "O(N)", summary: "Reverse direction eliminates future-gain ambiguity cleanly in one pass." },
      pitfall: "Computing forward DP fails when greedy higher-HP paths can't compensate for needing higher initial HP earlier!",
    },
    dryRun: {
      title: "[[-2,-3,3], [-5,-10,1], [10,30,-5]] reverse bottom-right",
      columns: ["Room (r, c)", "Min Exit Need", "minHP = max(1, need - val)"],
      steps: [
        ["(2, 2) val=-5", "1", "max(1, 1 - (-5)) = 6"],
        ["(1, 2)=1, (0, 2)=3", "6 -> 5", "max(1, 6-1)=5 -> max(1, 5-3)=2"],
        ["(0, 1)=-3, (0, 0)=-2", "2 -> 5", "5 - (-2) = 7!"],
      ],
    },
    starter: {
      javascript: `function calculateMinimumHP(dungeon) {\n  \n}`,
      c: `int calculateMinimumHP(int** dungeon, int m, int* cols) { return 1; }`,
      python: `def calculate_minimum_hp(dungeon: list[list[int]]) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function calculateMinimumHP(dungeon) {
  const m = dungeon.length, n = dungeon[0].length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[n - 1] = 1;
  for (let r = m - 1; r >= 0; r--) {
    for (let c = n - 1; c >= 0; c--) {
      const need = Math.min(dp[c], dp[c + 1]) - dungeon[r][c];
      dp[c] = Math.max(1, need);
    }
  }
  return dp[0];
}`,
      c: `#include <stdlib.h>
int calculateMinimumHP(int** dungeon, int m, int* cols) {
    int n = cols[0];
    int* dp = (int*)malloc(sizeof(int) * (n + 1));
    for (int c = 0; c <= n; c++) dp[c] = 1000000000;
    dp[n - 1] = 1;
    for (int r = m - 1; r >= 0; r--) {
        for (int c = n - 1; c >= 0; c--) {
            int nextNeed = (dp[c] < dp[c + 1]) ? dp[c] : dp[c + 1];
            int need = nextNeed - dungeon[r][c];
            dp[c] = (need > 1) ? need : 1;
        }
    }
    int ans = dp[0];
    free(dp);
    return ans;
}`,
      python: `def calculate_minimum_hp(dungeon: list[list[int]]) -> int:
    m, n = len(dungeon), len(dungeon[0])
    dp = [float("inf")] * (n + 1)
    dp[n - 1] = 1
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            need = min(dp[c], dp[c + 1]) - dungeon[r][c]
            dp[c] = max(1, need)
    return dp[0]`,
    },
    testCases: [
      { label: "Sample 1", args: [[[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]], expected: 7, inputDisplay: "3x3 classic -> 7" },
      { label: "Sample 2", args: [[[0]]], expected: 1, inputDisplay: "[[0]] -> 1" },
      { label: "Pure Healing", args: [[[100]]], expected: 1, inputDisplay: "[[100]] -> 1" },
      { label: "Single Trap", args: [[[-10]]], expected: 11, inputDisplay: "[[-10]] -> 11", hidden: true },
      { label: "Heal Unused Past", args: [[[1, -3, 3], [0, -2, 0], [-3, -3, -3]]], expected: 3, inputDisplay: "heal before drain -> 3", hidden: true },
      { label: "Linear Drain", args: [[[-2, -5, -1]]], expected: 9, inputDisplay: "[[-2,-5,-1]] -> 9", hidden: true },
    ],
    mcq: {
      question: "Why clamp dp[c] = Math.max(1, need) whenever a room holds huge healing (e.g. +100)?",
      options: [
        "Even with surplus healing inside a room, the knight STILL must enter THAT room alive with at least 1 HP beforehand!",
        "Healing rooms remove 1 HP",
        "Minimum HP starts at 0",
        "Princess requires negative HP",
      ],
      answer: "Even with surplus healing inside a room, the knight STILL must enter THAT room alive with at least 1 HP beforehand!",
      explanation: "Negative required HP means surplus healing inside the room, yet entering ANY room alive requires >= 1 HP!",
    },
  },
  {
    slug: "longest-common-subsequence",
    moduleSlug: MOD4,
    title: "Longest Common Subsequence (LCS 2D DP)",
    trackTag: "CNAT Code · Foundational 2-String DP",
    difficulty: "Medium",
    pattern: "a==b ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "58%",
    fnName: "longestCommonSubseq",
    compareMode: "exact",
    statement: "Given two strings text1 and text2, return the length of their Longest Common Subsequence (deleting zero or more characters cleanly without reordering). Return 0 if none exists.",
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: '"ace" sits in both strings cleanly.' },
      { input: 'text1 = "abc", text2 = "def"', output: "0", explanation: "Zero shared letters." },
    ],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    hints: [
      "Compare prefixes text1[0..i) and text2[0..j)!",
      "If last chars match (text1[i-1] === text2[j-1]): dp[j] = 1 + prevDiag! Else take max(dp[j], dp[j - 1])!",
    ],
    approaches: {
      brute: { name: "All Subsequences Match", time: "O(2^m * n)", space: "O(m)", summary: "Exponential." },
      optimal: { name: "O(min(m, n))-Space Rolling 2D LCS", time: "O(m * n)", space: "O(n)", summary: "Row sweep tracking prevDiag cleanly." },
      pitfall: "Forgetting to store temp = dp[j] into prevDiag before mutating dp[j] corrupts diagonal increments!",
    },
    dryRun: {
      title: 'text1 = "abcde", text2 = "ace"',
      columns: ["Prefix text1", "dp over text2 ['','a','c','e']"],
      steps: [
        ['"a"', "[0, 1, 1, 1]"],
        ['"ab", "abc"', "[0, 1, 2, 2]"],
        ['"abcd", "abcde"', "[0, 1, 2, 3] -> Ans = 3!"],
      ],
    },
    starter: {
      javascript: `function longestCommonSubseq(text1, text2) {\n  \n}`,
      c: `int longestCommonSubseq(char* text1, char* text2) { return 0; }`,
      python: `def longest_common_subseq(text1: str, text2: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function longestCommonSubseq(text1, text2) {
  if (text1.length < text2.length) [text1, text2] = [text2, text1];
  const m = text1.length, n = text2.length;
  const dp = new Int32Array(n + 1);
  for (let i = 1; i <= m; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (text1[i - 1] === text2[j - 1]) dp[j] = 1 + prevDiag;
      else dp[j] = Math.max(dp[j], dp[j - 1]);
      prevDiag = temp;
    }
  }
  return dp[n];
}`,
      c: `#include <stdlib.h>
#include <string.h>
int longestCommonSubseq(char* text1, char* text2) {
    int m = strlen(text1), n = strlen(text2);
    int* dp = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        int prevDiag = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (text1[i - 1] == text2[j - 1]) dp[j] = 1 + prevDiag;
            else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
            prevDiag = temp;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def longest_common_subseq(text1: str, text2: str) -> int:
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    dp = [0] * (len(text2) + 1)
    for c1 in text1:
        prev_diag = 0
        for j, c2 in enumerate(text2, 1):
            temp = dp[j]
            if c1 == c2:
                dp[j] = 1 + prev_diag
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = temp
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: ["abcde", "ace"], expected: 3, inputDisplay: 't1="abcde", t2="ace"' },
      { label: "Sample 2", args: ["abc", "def"], expected: 0, inputDisplay: 't1="abc", t2="def"' },
      { label: "Identical", args: ["abc", "abc"], expected: 3, inputDisplay: 't1="abc", t2="abc"' },
      { label: "One Letter Match", args: ["bsbininm", "jmjkbkjkv"], expected: 1, inputDisplay: 't1="bsbininm", t2="jmjkbkjkv"', hidden: true },
      { label: "Interleaved Swap", args: ["oxcpqrsvwf", "shmtulqrypy"], expected: 2, inputDisplay: "shared 'qr' -> 2", hidden: true },
      { label: "Empty-Like 1x1", args: ["a", "a"], expected: 1, inputDisplay: 't1="a", t2="a"', hidden: true },
    ],
    mcq: {
      question: "Swapping text1 and text2 if text1.length < text2.length keeps extra array space bounded cleanly at what?",
      options: ["O(min(m, n))", "O(m * n)", "O(m + n)", "O(1)"],
      answer: "O(min(m, n))",
      explanation: "Allocating dp along the shorter string minimizes cache footprint even on asymmetric string sizes!",
    },
  },
  {
    slug: "uncrossed-lines-lcs",
    moduleSlug: MOD4,
    title: "Uncrossed Lines (Geometric Disguised LCS)",
    trackTag: "CNAT Code · Disguised LCS Matching",
    difficulty: "Medium",
    pattern: "Non-Intersecting Chords === LCS(nums1, nums2)",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "64%",
    fnName: "maxUncrossedLines",
    compareMode: "exact",
    statement: "You write integers nums1 along a top horizontal line and nums2 along a bottom line. You may draw straight lines connecting equal numbers nums1[i] === nums2[j] so NO two lines intersect (not even at endpoints). Return maximum connecting lines.",
    examples: [
      { input: "nums1 = [1, 4, 2], nums2 = [1, 2, 4]", output: "2", explanation: "Connect 1-1 and either 4-4 OR 2-2 (connecting both crosses!)." },
      { input: "nums1 = [2, 5, 1, 2, 5], nums2 = [10, 5, 2, 1, 5, 2]", output: "3", explanation: "Max non-crossing equal sequence is [5, 2, 2] or [5, 1, 5]? Notice [5, 1, 5]? Wait: 5@1->5@1, 1@2->1@3, 2@3 or 5@4->5@4 -> 3 lines!" },
    ],
    constraints: ["1 <= nums1.length, nums2.length <= 500", "1 <= nums[i] <= 2000"],
    hints: [
      "Draw any two lines (i1 -> j1) and (i2 -> j2): they DO NOT cross iff indices preserve strict order (i1 < i2 AND j1 < j2)!",
      "Connecting matching elements strictly in increasing order on BOTH arrays is word-for-word Longest Common Subsequence!",
    ],
    approaches: {
      brute: { name: "Backtrack Non-Crossing Pairs", time: "Exponential", space: "O(n)", summary: "Slow." },
      optimal: { name: "LCS Table Over Two Integer Arrays", time: "O(m * n)", space: "O(n)", summary: "Exact LCS logic applied directly to integer values." },
      pitfall: "Trying greedy nearest match fails [1,4,2] vs [1,2,4] cleanly handled by LCS DP.",
    },
    dryRun: {
      title: "nums1 = [1, 4, 2], nums2 = [1, 2, 4]",
      columns: ["Prefix nums1", "dp over nums2 ['',1,2,4]"],
      steps: [
        ["[1]", "[0, 1, 1, 1]"],
        ["[1, 4]", "[0, 1, 1, 2]"],
        ["[1, 4, 2]", "[0, 1, 2, 2] -> Max 2 lines!"],
      ],
    },
    starter: {
      javascript: `function maxUncrossedLines(nums1, nums2) {\n  \n}`,
      c: `int maxUncrossedLines(int* nums1, int m, int* nums2, int n) { return 0; }`,
      python: `def max_uncrossed_lines(nums1: list[int], nums2: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function maxUncrossedLines(nums1, nums2) {
  const dp = new Int32Array(nums2.length + 1);
  for (let i = 1; i <= nums1.length; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= nums2.length; j++) {
      const temp = dp[j];
      if (nums1[i - 1] === nums2[j - 1]) dp[j] = 1 + prevDiag;
      else dp[j] = Math.max(dp[j], dp[j - 1]);
      prevDiag = temp;
    }
  }
  return dp[nums2.length];
}`,
      c: `#include <stdlib.h>
int maxUncrossedLines(int* nums1, int m, int* nums2, int n) {
    int* dp = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        int prevDiag = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (nums1[i - 1] == nums2[j - 1]) dp[j] = 1 + prevDiag;
            else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
            prevDiag = temp;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def max_uncrossed_lines(nums1: list[int], nums2: list[int]) -> int:
    dp = [0] * (len(nums2) + 1)
    for a in nums1:
        prev_diag = 0
        for j, b in enumerate(nums2, 1):
            temp = dp[j]
            if a == b:
                dp[j] = 1 + prev_diag
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = temp
    return dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 4, 2], [1, 2, 4]], expected: 2, inputDisplay: "[1,4,2] vs [1,2,4]" },
      { label: "Sample 2", args: [[2, 5, 1, 2, 5], [10, 5, 2, 1, 5, 2]], expected: 3, inputDisplay: "3 uncrossed matches" },
      { label: "Reversed Equal", args: [[1, 3, 7, 1, 7, 5], [1, 9, 2, 5, 1]], expected: 2, inputDisplay: "[1,3,7,1,7,5] vs [1,9,2,5,1]" },
      { label: "Zero Match", args: [[1, 2], [3, 4]], expected: 0, inputDisplay: "disjoint -> 0", hidden: true },
      { label: "All Same", args: [[5, 5, 5], [5, 5]], expected: 2, inputDisplay: "duplicates -> min len 2", hidden: true },
      { label: "Single Hit", args: [[8], [8]], expected: 1, inputDisplay: "[8] vs [8]", hidden: true },
    ],
    mcq: {
      question: "Why does sharing an endpoint (two lines meeting at the same element) also get ruled out cleanly by LCS?",
      options: [
        "Strict (i-1, j-1) diagonal progression advances BOTH pointers once a match is paired, preventing element reuse!",
        "Equal values cannot be adjacent",
        "Line endpoints move backward",
        "Because dp starts at 1",
      ],
      answer: "Strict (i-1, j-1) diagonal progression advances BOTH pointers once a match is paired, preventing element reuse!",
      explanation: "Stepping to (i-1, j-1) mirrors one-to-one subsequence indexing directly!",
    },
  },
  {
    slug: "delete-operation-two-strings",
    moduleSlug: MOD4,
    title: "Delete Operation for Two Strings (via LCS)",
    trackTag: "CNAT Code · LCS Transformation",
    difficulty: "Medium",
    pattern: "m + n - 2 * LCS(word1, word2)",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "63%",
    fnName: "minDistanceDeleteTwo",
    compareMode: "exact",
    statement: "Given two strings word1 and word2, return the MINIMUM number of steps (each step deletes ONE character from either word1 or word2) required to make word1 and word2 identical.",
    examples: [
      { input: 'word1 = "sea", word2 = "eat"', output: "2", explanation: 'Delete "s" from "sea" and "t" from "eat" leaving shared LCS "ea".' },
      { input: 'word1 = "cnat", word2 = "cat"', output: "1", explanation: 'Delete "n" from "cnat" -> 1 step.' },
    ],
    constraints: ["1 <= word1.length, word2.length <= 500"],
    hints: [
      "What characters survive in BOTH strings after minimum deletions? Their LONGEST Common Subsequence!",
      "Every character NOT inside the LCS must be deleted: total deletions = word1.length + word2.length - 2 * LCS(word1, word2)!",
    ],
    approaches: {
      brute: { name: "BFS Deleting Characters", time: "Exponential", space: "O(m+n)", summary: "Redundant string states." },
      optimal: { name: "LCS Length Subtraction", time: "O(m * n)", space: "O(n)", summary: "Compute LCS once and return m + n - 2 * lcs." },
      pitfall: "Forgetting that EVERY kept LCS character stays in BOTH words (hence subtracting 2 * lcs, not lcs)!",
    },
    dryRun: {
      title: 'word1 = "sea" (3), word2 = "eat" (3)',
      columns: ["Metric", "Value", "Calculation"],
      steps: [
        ["LCS('sea', 'eat')", '2 ("ea")', "Keep 2 chars in each"],
        ["Delete from sea", "3 - 2 = 1 ('s')", "1 step"],
        ["Delete from eat", "3 - 2 = 1 ('t')", "Total 3 + 3 - 2*2 = 2!"],
      ],
    },
    starter: {
      javascript: `function minDistanceDeleteTwo(word1, word2) {\n  \n}`,
      c: `int minDistanceDeleteTwo(char* word1, char* word2) { return 0; }`,
      python: `def min_distance_delete_two(word1: str, word2: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function minDistanceDeleteTwo(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = new Int32Array(n + 1);
  for (let i = 1; i <= m; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (word1[i - 1] === word2[j - 1]) dp[j] = 1 + prevDiag;
      else dp[j] = Math.max(dp[j], dp[j - 1]);
      prevDiag = temp;
    }
  }
  return m + n - 2 * dp[n];
}`,
      c: `#include <stdlib.h>
#include <string.h>
int minDistanceDeleteTwo(char* word1, char* word2) {
    int m = strlen(word1), n = strlen(word2);
    int* dp = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= m; i++) {
        int prevDiag = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (word1[i - 1] == word2[j - 1]) dp[j] = 1 + prevDiag;
            else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
            prevDiag = temp;
        }
    }
    int lcs = dp[n];
    free(dp);
    return m + n - 2 * lcs;
}`,
      python: `def min_distance_delete_two(word1: str, word2: str) -> int:
    dp = [0] * (len(word2) + 1)
    for c1 in word1:
        prev_diag = 0
        for j, c2 in enumerate(word2, 1):
            temp = dp[j]
            if c1 == c2:
                dp[j] = 1 + prev_diag
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = temp
    return len(word1) + len(word2) - 2 * dp[-1]`,
    },
    testCases: [
      { label: "Sample 1", args: ["sea", "eat"], expected: 2, inputDisplay: 'w1="sea", w2="eat"' },
      { label: "Sample 2", args: ["cnat", "cat"], expected: 1, inputDisplay: 'w1="cnat", w2="cat"' },
      { label: "Already Same", args: ["code", "code"], expected: 0, inputDisplay: 'w1="code", w2="code"' },
      { label: "Disjoint", args: ["abc", "xyz"], expected: 6, inputDisplay: 'w1="abc", w2="xyz"', hidden: true },
      { label: "Delete All Prefix", args: ["mart", "karma"], expected: 5, inputDisplay: 'w1="mart", w2="karma" ("ar")', hidden: true },
      { label: "Single Char", args: ["a", "b"], expected: 2, inputDisplay: 'w1="a", w2="b"', hidden: true },
    ],
    mcq: {
      question: "What is the key difference between Edit Distance (#150) and this problem?",
      options: [
        "Only DELETIONS are allowed (no character replacements/insertions counted separately), making m + n - 2*LCS exact!",
        "Substitutions cost 0",
        "Words must match length",
        "Deletions happen from front only",
      ],
      answer: "Only DELETIONS are allowed (no character replacements/insertions counted separately), making m + n - 2*LCS exact!",
      explanation: "With replace banned, deleting into Longest Common Subsequence is uniquely optimal!",
    },
  },
  {
    slug: "distinct-subsequences-count",
    moduleSlug: MOD4,
    title: "Distinct Subsequences (Reverse-Col String Counting DP)",
    trackTag: "CNAT Code · Hard Combinatorial String DP",
    difficulty: "Hard",
    pattern: "if s[i]==t[j]: dp[j] += dp[j-1] (Reverse j Loop!)",
    companies: ["Google", "Meta", "Bloomberg"],
    acceptance: "48%",
    fnName: "numDistinctSubseq",
    compareMode: "exact",
    statement: "Given two strings s and t, return the NUMBER OF DISTINCT index subsequences of s which equal string t.",
    examples: [
      { input: 's = "rabbbit", t = "rabbit"', output: "3", explanation: "Any 2 of the 3 'b's in rabbbit form 'rabbit' (C(3, 2) = 3)." },
      { input: 's = "babgbag", t = "bag"', output: "5", explanation: "5 index subsets spell 'bag'." },
    ],
    constraints: ["1 <= s.length, t.length <= 1000", "Answer fits cleanly inside 64-bit safe integers."],
    hints: [
      "In 2D: if s[i] === t[j], we can EITHER match s[i] against t[j] (dp[i-1][j-1]) OR skip s[i] (dp[i-1][j]) -> dp[i][j] = dp[i-1][j] + dp[i-1][j-1]!",
      "Compress to 1D row dp[0..t.length] with dp[0] = 1! Notice walking j BACKWARD from t.length down to 1 avoids needing prevDiag (dp[j - 1] is STILL row i - 1!)!",
    ],
    approaches: {
      brute: { name: "Choose Index Combinations", time: "O(2^|s|)", space: "O(|t|)", summary: "Exponential." },
      optimal: { name: "Reverse-Column 1D String Counting DP", time: "O(|s| * |t|)", space: "O(|t|)", summary: "Single 1D array updated right-to-left seamlessly per character of s." },
      pitfall: "Scanning j forward 1..|t| in 1D uses the ALREADY updated dp[j - 1] from the SAME character s[i], overcounting!",
    },
    dryRun: {
      title: 's = "rabbbit", t = "rabbit"',
      columns: ["Char of s", "dp['', r, a, b, b, i, t]"],
      steps: [
        ['Init -> "r" -> "a"', "[1, 1, 1, 0, 0, 0, 0]"],
        ['"b", "b", "b"', "[1, 1, 1, 1->2->3, 0->1->3, 0, 0]"],
        ['"i", "t"', "[1, 1, 1, 3, 3, 3, 3] -> 3!"],
      ],
    },
    starter: {
      javascript: `function numDistinctSubseq(s, t) {\n  \n}`,
      c: `int numDistinctSubseq(char* s, char* t) { return 0; }`,
      python: `def num_distinct_subseq(s: str, t: str) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function numDistinctSubseq(s, t) {
  const m = s.length, n = t.length;
  const dp = new Float64Array(n + 1);
  dp[0] = 1;
  for (let i = 0; i < m; i++) {
    for (let j = n; j >= 1; j--) {
      if (s[i] === t[j - 1]) dp[j] += dp[j - 1];
    }
  }
  return dp[n];
}`,
      c: `#include <stdlib.h>
#include <string.h>
int numDistinctSubseq(char* s, char* t) {
    int m = strlen(s), n = strlen(t);
    unsigned long long* dp = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    dp[0] = 1;
    for (int i = 0; i < m; i++) {
        for (int j = n; j >= 1; j--) {
            if (s[i] == t[j - 1]) dp[j] += dp[j - 1];
        }
    }
    int ans = (int)dp[n];
    free(dp);
    return ans;
}`,
      python: `def num_distinct_subseq(s: str, t: str) -> int:
    n = len(t)
    dp = [1] + [0] * n
    for ch in s:
        for j in range(n, 0, -1):
            if ch == t[j - 1]:
                dp[j] += dp[j - 1]
    return dp[n]`,
    },
    testCases: [
      { label: "Sample 1", args: ["rabbbit", "rabbit"], expected: 3, inputDisplay: 's="rabbbit", t="rabbit"' },
      { label: "Sample 2", args: ["babgbag", "bag"], expected: 5, inputDisplay: 's="babgbag", t="bag"' },
      { label: "Shorter Source", args: ["ab", "abc"], expected: 0, inputDisplay: 's="ab", t="abc"' },
      { label: "All Same", args: ["aaaa", "aa"], expected: 6, inputDisplay: 's="aaaa", t="aa" (C(4,2)=6)', hidden: true },
      { label: "Exact Single", args: ["cnat", "cnat"], expected: 1, inputDisplay: 's="cnat", t="cnat"', hidden: true },
      { label: "Zero Match", args: ["xyz", "a"], expected: 0, inputDisplay: 's="xyz", t="a"', hidden: true },
    ],
    mcq: {
      question: "Why MUST the inner loop iterate backward j = n down to 1 just like 0/1 Knapsack?",
      options: [
        "Each character s[i] can match at most ONE position of t, so dp[j - 1] must retain its previous-row value!",
        "Strings are evaluated right-to-left",
        "Forward loops multiply instead of add",
        "To reverse target t",
      ],
      answer: "Each character s[i] can match at most ONE position of t, so dp[j - 1] must retain its previous-row value!",
      explanation: "Without reverse-j ordering, 'a' in s would cascade through 'aa' in t using the SAME character twice!",
    },
  },
  {
    slug: "interleaving-string-dp",
    moduleSlug: MOD4,
    title: "Interleaving String (2D Dual-Prefix Boolean DP)",
    trackTag: "CNAT Code · Alternating Prefix Grid DP",
    difficulty: "Medium",
    pattern: "dp[i][j] = fromUp(s1) || fromLeft(s2)",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "41%",
    fnName: "isInterleaveStrings",
    compareMode: "exact",
    statement: "Given three strings s1, s2, and s3, return true iff s3 can be formed by weaving (interleaving) ALL characters of s1 and s2 together while preserving the internal left-to-right order of characters within s1 and within s2.",
    examples: [
      { input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"', output: "true", explanation: "Weaves chunks cleanly in valid order." },
      { input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbbaccc"', output: "false", explanation: "Order constraints cannot place trailing 'c' before remaining 'b'." },
    ],
    constraints: ["0 <= s1.length, s2.length <= 100", "0 <= s3.length <= 200"],
    hints: [
      "First check length equality: if s1.length + s2.length !== s3.length return false immediately!",
      "At prefix lengths (i, j), the current target character in s3 is deterministically s3[i + j - 1]! Either extend vertically (dp[i-1][j] && s1[i-1] === s3[i+j-1]) OR horizontally (dp[i][j-1] && s2[j-1] === s3[i+j-1])!",
    ],
    approaches: {
      brute: { name: "DFS Matching Next s1 or s2", time: "O(2^(m+n))", space: "O(m+n)", summary: "Exponential overlap when both chars tie." },
      optimal: { name: "1D Compressed Grid Boolean DP", time: "O(m * n)", space: "O(n)", summary: "Tracks valid weave frontier across rows seamlessly." },
      pitfall: "Forgetting length mismatch guard (s1.length + s2.length !== s3.length) gives false positives or index drift!",
    },
    dryRun: {
      title: 's1="ab", s2="bc", s3="babc"',
      columns: ["i (s1 prefix)", "dp Row over s2 ['', b, bc]"],
      steps: [
        ['i=0 ("")', "[true, true('b'), false]"],
        ['i=1 ("a")', "[false, true('ba'), true('bab')?]"],
        ['i=2 ("ab")', "[false, ..., true('babc')] -> true!"],
      ],
    },
    starter: {
      javascript: `function isInterleaveStrings(s1, s2, s3) {\n  \n}`,
      c: `#include <stdbool.h>\nbool isInterleaveStrings(char* s1, char* s2, char* s3) { return false; }`,
      python: `def is_interleave_strings(s1: str, s2: str, s3: str) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function isInterleaveStrings(s1, s2, s3) {
  const m = s1.length, n = s2.length;
  if (m + n !== s3.length) return false;
  const dp = new Array(n + 1).fill(false);
  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      if (i === 0 && j === 0) dp[j] = true;
      else if (i === 0) dp[j] = dp[j - 1] && s2[j - 1] === s3[j - 1];
      else if (j === 0) dp[j] = dp[j] && s1[i - 1] === s3[i - 1];
      else {
        const ch = s3[i + j - 1];
        dp[j] = (dp[j] && s1[i - 1] === ch) || (dp[j - 1] && s2[j - 1] === ch);
      }
    }
  }
  return dp[n];
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
bool isInterleaveStrings(char* s1, char* s2, char* s3) {
    int m = strlen(s1), n = strlen(s2);
    if (m + n != (int)strlen(s3)) return false;
    bool* dp = (bool*)calloc(n + 1, sizeof(bool));
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 && j == 0) dp[j] = true;
            else if (i == 0) dp[j] = dp[j - 1] && s2[j - 1] == s3[j - 1];
            else if (j == 0) dp[j] = dp[j] && s1[i - 1] == s3[i - 1];
            else {
                char c = s3[i + j - 1];
                dp[j] = (dp[j] && s1[i - 1] == c) || (dp[j - 1] && s2[j - 1] == c);
            }
        }
    }
    bool ans = dp[n];
    free(dp);
    return ans;
}`,
      python: `def is_interleave_strings(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [False] * (n + 1)
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 and j == 0:
                dp[j] = True
            elif i == 0:
                dp[j] = dp[j - 1] and s2[j - 1] == s3[j - 1]
            elif j == 0:
                dp[j] = dp[j] and s1[i - 1] == s3[i - 1]
            else:
                ch = s3[i + j - 1]
                dp[j] = (dp[j] and s1[i - 1] == ch) or (dp[j - 1] and s2[j - 1] == ch)
    return dp[n]`,
    },
    testCases: [
      { label: "Sample 1", args: ["aabcc", "dbbca", "aadbbcbcac"], expected: true, inputDisplay: "valid weave -> true" },
      { label: "Sample 2", args: ["aabcc", "dbbca", "aadbbbaccc"], expected: false, inputDisplay: "invalid order -> false" },
      { label: "All Empty", args: ["", "", ""], expected: true, inputDisplay: '"" + "" = ""' },
      { label: "Length Mismatch", args: ["a", "b", "abc"], expected: false, inputDisplay: "len mismatch -> false", hidden: true },
      { label: "Ambiguous Shared Char", args: ["ab", "ac", "aabc"], expected: true, inputDisplay: '"ab" + "ac" -> "aabc"', hidden: true },
      { label: "Empty s1", args: ["", "xyz", "xyz"], expected: true, inputDisplay: '"" + "xyz" = "xyz"', hidden: true },
    ],
    mcq: {
      question: "Why can s3[i + j - 1] be computed cleanly from (i, j) without needing a 3rd DP dimension k?",
      options: [
        "Every step consumes 1 character from EITHER s1 OR s2, so matching prefixes (i, j) ALWAYS aligns with exact index i + j in s3",
        "s3 is shorter than s1 + s2",
        "s1 and s2 alternate strictly 1-by-1",
        "Strings are sorted",
      ],
      answer: "Every step consumes 1 character from EITHER s1 OR s2, so matching prefixes (i, j) ALWAYS aligns with exact index i + j in s3",
      explanation: "Since k = i + j is an invariant conservation law, state collapses cleanly from 3D (i,j,k) to 2D (i,j) (and 1D row)!",
    },
  },
  {
    slug: "partition-equal-subset-sum",
    moduleSlug: MOD4,
    title: "Partition Equal Subset Sum (0/1 Subset Knapsack)",
    trackTag: "CNAT Code · 0/1 Knapsack Subset DP",
    difficulty: "Medium",
    pattern: "dp[s] |= dp[s - x] (Reverse s Loop!)",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "47%",
    fnName: "canPartitionEqualSum",
    compareMode: "exact",
    statement: "Given a positive integer array nums, return true if you can partition nums into TWO subsets such that the sum of elements in both subsets is EQUAL.",
    examples: [
      { input: "nums = [1, 5, 11, 5]", output: "true", explanation: "[1, 5, 5] and [11] both sum to 11." },
      { input: "nums = [1, 2, 3, 5]", output: "false", explanation: "Total sum 11 is odd—impossible to halve equally." },
    ],
    constraints: ["1 <= nums.length <= 200", "1 <= nums[i] <= 100"],
    hints: [
      "If total sum is ODD (sum % 2 !== 0), equal integer split is mathematically impossible -> return false right away!",
      "Otherwise run 0/1 Subset Sum targeting half = sum / 2: for each x in nums, iterate s BACKWARDS from half down to x setting dp[s] = dp[s] || dp[s - x]!",
    ],
    approaches: {
      brute: { name: "Try Both Halves Recursion", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "1D 0/1 Knapsack Boolean Array", time: "O(n * target)", space: "O(target)", summary: "Reverse inner sum loop ensures each item is used AT MOST once." },
      pitfall: "Forward inner loop (s = x .. half) reuses the same number nums[i] multiple times, falsely passing [1, 2, 5] (1 + 1 + 2 = 4)!",
    },
    dryRun: {
      title: "nums = [1, 5, 11, 5], total = 22 -> target = 11",
      columns: ["Add Item x", "New Reachable Sums <= 11"],
      steps: [
        ["Init", "{0}"],
        ["1 -> 5", "{0, 1} -> {0, 1, 5, 6}"],
        ["11 -> 5", "hits 11! (true!)"],
      ],
    },
    starter: {
      javascript: `function canPartitionEqualSum(nums) {\n  \n}`,
      c: `#include <stdbool.h>\nbool canPartitionEqualSum(int* nums, int n) { return false; }`,
      python: `def can_partition_equal_sum(nums: list[int]) -> bool:\n    return False`,
    },
    solution: {
      javascript: `function canPartitionEqualSum(nums) {
  let total = 0;
  for (const x of nums) total += x;
  if (total & 1) return false;
  const half = total / 2;
  const dp = new Uint8Array(half + 1);
  dp[0] = 1;
  for (const x of nums) {
    for (let s = half; s >= x; s--) {
      if (dp[s - x]) dp[s] = 1;
    }
    if (dp[half]) return true;
  }
  return dp[half] === 1;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
bool canPartitionEqualSum(int* nums, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    if (total & 1) return false;
    int half = total / 2;
    char* dp = (char*)calloc(half + 1, 1);
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        int x = nums[i];
        for (int s = half; s >= x; s--) {
            if (dp[s - x]) dp[s] = 1;
        }
        if (dp[half]) { free(dp); return true; }
    }
    bool ans = dp[half];
    free(dp);
    return ans;
}`,
      python: `def can_partition_equal_sum(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    dp = 1
    for x in nums:
        dp |= (dp << x)
    return bool((dp >> half) & 1)`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 5, 11, 5]], expected: true, inputDisplay: "nums=[1,5,11,5]" },
      { label: "Sample 2", args: [[1, 2, 3, 5]], expected: false, inputDisplay: "nums=[1,2,3,5]" },
      { label: "Forward Bug Trap", args: [[1, 2, 5]], expected: false, inputDisplay: "nums=[1,2,5] (cannot reuse 1!)" },
      { label: "Equal Pair", args: [[4, 4]], expected: true, inputDisplay: "nums=[4,4]", hidden: true },
      { label: "Single Item", args: [[10]], expected: false, inputDisplay: "nums=[10]", hidden: true },
      { label: "Symmetric Four", args: [[2, 2, 1, 5]], expected: true, inputDisplay: "nums=[2,2,1,5] (5=5)", hidden: true },
    ],
    mcq: {
      question: "Look at the Python bitset trick dp |= (dp << x): what does bit k in integer dp represent?",
      options: [
        "Exact boolean flag whether subset sum k is reachable—shifting left by x computes EVERY new s + x in a single CPU bit op!",
        "Frequency of x",
        "Product of subsets",
        "Remaining capacity",
      ],
      answer: "Exact boolean flag whether subset sum k is reachable—shifting left by x computes EVERY new s + x in a single CPU bit op!",
      explanation: "Bitset DP speeds up Boolean 0/1 Knapsack by 32x–64x word-level parallelism!",
    },
  },
  {
    slug: "target-sum-assign-signs",
    moduleSlug: MOD4,
    title: "Target Sum (+/- Expression Ways -> Subset Count)",
    trackTag: "CNAT Code · Algebraic Subset Count DP",
    difficulty: "Medium",
    pattern: "Count Subsets Summing to (total + target) / 2",
    companies: ["Meta", "Amazon", "Google"],
    acceptance: "49%",
    fnName: "findTargetSumWays",
    compareMode: "exact",
    statement: "Given non-negative integer array nums and integer target, place either '+' or '-' before EVERY integer in nums and concatenate into an expression evaluating strictly to target. Return how many different sign assignments achieve target.",
    examples: [
      { input: "nums = [1, 1, 1, 1, 1], target = 3", output: "5", explanation: "Put '-' on any 1 of the 5 ones (4 - 1 = 3) -> 5 ways." },
      { input: "nums = [1], target = 1", output: "1", explanation: "Only +1 works." },
    ],
    constraints: ["1 <= nums.length <= 20", "0 <= nums[i] <= 1000", "Zeros double sign ways seamlessly!"],
    hints: [
      "Split numbers into positive-signed group P and negative-signed group N: sum(P) - sum(N) = target and sum(P) + sum(N) = totalSum!",
      "Add the two equations: sum(P) = (totalSum + target) / 2! If totalSum < |target| OR (totalSum + target) is ODD -> 0 ways! Otherwise count subsets summing to P cleanly with 0/1 Knapsack!",
    ],
    approaches: {
      brute: { name: "Try + / - Recursion", time: "O(2^n)", space: "O(n)", summary: "Exponential." },
      optimal: { name: "0/1 Subset Sum Counter", time: "O(n * P)", space: "O(P)", summary: "Loops x even including x === 0 (s = P down to 0 naturally doubles counts when x=0!)." },
      pitfall: "Forgetting zeros inside nums ([0, 0, 0, 1], target=1 has 2^3 = 8 ways!) or checking totalSum < Math.abs(target)!",
    },
    dryRun: {
      title: "nums = [1, 1, 1, 1, 1], target = 3 -> P = (5+3)/2 = 4",
      columns: ["Item #", "dp Counts [0..4]"],
      steps: [
        ["Init", "[1, 0, 0, 0, 0]"],
        ["After 3 ones", "[1, 3, 3, 1, 0]"],
        ["After 5th one", "[1, 5, 10, 10, 5] -> dp[4] = 5!"],
      ],
    },
    starter: {
      javascript: `function findTargetSumWays(nums, target) {\n  \n}`,
      c: `int findTargetSumWays(int* nums, int n, int target) { return 0; }`,
      python: `def find_target_sum_ways(nums: list[int], target: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function findTargetSumWays(nums, target) {
  let total = 0;
  for (const x of nums) total += x;
  if (Math.abs(target) > total || ((total + target) & 1)) return 0;
  const p = (total + target) / 2;
  const dp = new Int32Array(p + 1);
  dp[0] = 1;
  for (const x of nums) {
    for (let s = p; s >= x; s--) {
      dp[s] += dp[s - x];
    }
  }
  return dp[p];
}`,
      c: `#include <stdlib.h>
int findTargetSumWays(int* nums, int n, int target) {
    int total = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    if (target > total || target < -total || ((total + target) & 1)) return 0;
    int p = (total + target) / 2;
    int* dp = (int*)calloc(p + 1, sizeof(int));
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = p; s >= nums[i]; s--) dp[s] += dp[s - nums[i]];
    }
    int ans = dp[p];
    free(dp);
    return ans;
}`,
      python: `def find_target_sum_ways(nums: list[int], target: int) -> int:
    total = sum(nums)
    if abs(target) > total or (total + target) % 2:
        return 0
    p = (total + target) // 2
    dp = [0] * (p + 1)
    dp[0] = 1
    for x in nums:
        for s in range(p, x - 1, -1):
            dp[s] += dp[s - x]
    return dp[p]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 1, 1, 1], 3], expected: 5, inputDisplay: "five 1s, target=3 -> 5" },
      { label: "Sample 2", args: [[1], 1], expected: 1, inputDisplay: "[1], target=1" },
      { label: "Zeros Double Ways", args: [[0, 0, 1], 1], expected: 4, inputDisplay: "[0,0,1], target=1 -> 4 ways" },
      { label: "Impossible Odd", args: [[1, 2], 2], expected: 0, inputDisplay: "[1,2], target=2 -> 0", hidden: true },
      { label: "Negative Target", args: [[1, 2, 1], -2], expected: 2, inputDisplay: "[1,2,1], target=-2", hidden: true },
      { label: "Target Zero", args: [[1, 1], 0], expected: 2, inputDisplay: "[1,1], target=0", hidden: true },
    ],
    mcq: {
      question: "How does for (s = p; s >= x; s--) dp[s] += dp[s - x] naturally double counts for x === 0?",
      options: [
        "When x = 0, dp[s] += dp[s - 0] sets dp[s] *= 2 directly (+0 or -0 doubles ways cleanly!)",
        "Zeros are skipped",
        "It adds 2 only at s = 0",
        "Negative targets use subtraction",
      ],
      answer: "When x = 0, dp[s] += dp[s - 0] sets dp[s] *= 2 directly (+0 or -0 doubles ways cleanly!)",
      explanation: "Because s >= x reaches s = 0 when x = 0, every existing count automatically multiplies by 2!",
    },
  },
  {
    slug: "coin-change-ii-combinations",
    moduleSlug: MOD4,
    title: "Coin Change II (Unordered Combinations DP)",
    trackTag: "CNAT Code · Unbounded Coin-Outer DP",
    difficulty: "Medium",
    pattern: "Coins Outer Loop, Amount Forward Loop",
    companies: ["Amazon", "Google", "Bloomberg"],
    acceptance: "65%",
    fnName: "changeWaysUnordered",
    compareMode: "exact",
    statement: "Given integer amount and an array of distinct coin denominations coins (unlimited supply), return total NUMBER OF COMBINATIONS making up amount (order does NOT matter: 1+2 and 2+1 count as ONE combination!).",
    examples: [
      { input: "amount = 5, coins = [1, 2, 5]", output: "4", explanation: "5, 2+2+1, 2+1+1+1, 1+1+1+1+1." },
      { input: "amount = 3, coins = [2]", output: "0", explanation: "Cannot make 3 cleanly." },
    ],
    constraints: ["1 <= coins.length <= 300", "0 <= amount <= 5000"],
    hints: [
      "Put coins OUTSIDE and amount a = coin..amount FORWARD inside!",
      "Why FORWARD instead of reverse? Unlimited coin supply reuses fresh dp[a - coin] multiple times; putting coins outer locks coin ordering so 2+1 never duplicates 1+2!",
    ],
    approaches: {
      brute: { name: "Recursive Index + Coin Pick", time: "Exponential", space: "O(amount)", summary: "Slow." },
      optimal: { name: "Coins-Outer Forward 1D Unbounded DP", time: "O(C * amount)", space: "O(amount)", summary: "Base dp[0] = 1; update dp[a] += dp[a - coin] per coin." },
      pitfall: "Putting amount in the OUTER loop counts permutations (like 1+2 AND 2+1), double counting!",
    },
    dryRun: {
      title: "amount = 5, coins = [1, 2, 5]",
      columns: ["After Coin", "dp[0..5]"],
      steps: [
        ["coin 1", "[1, 1, 1, 1, 1, 1]"],
        ["coin 2", "[1, 1, 2, 2, 3, 3]"],
        ["coin 5", "[1, 1, 2, 2, 3, 4] -> 4 ways!"],
      ],
    },
    starter: {
      javascript: `function changeWaysUnordered(amount, coins) {\n  \n}`,
      c: `int changeWaysUnordered(int amount, int* coins, int n) { return 0; }`,
      python: `def change_ways_unordered(amount: int, coins: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function changeWaysUnordered(amount, coins) {
  const dp = new Int32Array(amount + 1);
  dp[0] = 1;
  for (const c of coins) {
    for (let a = c; a <= amount; a++) {
      dp[a] += dp[a - c];
    }
  }
  return dp[amount];
}`,
      c: `#include <stdlib.h>
int changeWaysUnordered(int amount, int* coins, int n) {
    int* dp = (int*)calloc(amount + 1, sizeof(int));
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int a = coins[i]; a <= amount; a++) dp[a] += dp[a - coins[i]];
    }
    int ans = dp[amount];
    free(dp);
    return ans;
}`,
      python: `def change_ways_unordered(amount: int, coins: list[int]) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`,
    },
    testCases: [
      { label: "Sample 1", args: [5, [1, 2, 5]], expected: 4, inputDisplay: "amt=5, coins=[1,2,5]" },
      { label: "Sample 2", args: [3, [2]], expected: 0, inputDisplay: "amt=3, coins=[2]" },
      { label: "Amount Zero", args: [0, [1, 2]], expected: 1, inputDisplay: "amt=0 -> 1 empty way" },
      { label: "Single Coin Exact", args: [10, [10]], expected: 1, inputDisplay: "amt=10, coins=[10]", hidden: true },
      { label: "Unordered Order", args: [4, [1, 2]], expected: 3, inputDisplay: "amt=4, coins=[1,2] (3 not 5)", hidden: true },
      { label: "Larger 10", args: [10, [2, 3, 5]], expected: 4, inputDisplay: "amt=10, coins=[2,3,5]", hidden: true },
    ],
    mcq: {
      question: "Compare ALL 3 Knapsack/Coin loops: what distinguishes 0/1 Knapsack, Unbounded Combinations, and Ordered Permutations?",
      options: [
        "0/1 = items outer + reverse cap; Combinations = items outer + forward cap; Permutations = cap outer + items inner!",
        "All three reverse loops",
        "Combinations use subtraction",
        "Permutations cannot allow 0",
      ],
      answer: "0/1 = items outer + reverse cap; Combinations = items outer + forward cap; Permutations = cap outer + items inner!",
      explanation: "Mastering that exact 3-line loop matrix solves nearly every coin/knapsack counting problem!",
    },
  },
  {
    slug: "last-stone-weight-ii",
    moduleSlug: MOD4,
    title: "Last Stone Weight II (Minimize Two-Group Difference Knapsack)",
    trackTag: "CNAT Code · Closest-Half 0/1 Knapsack",
    difficulty: "Medium",
    pattern: "total - 2 * maxReachableSubset(<= total / 2)",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "56%",
    fnName: "lastStoneWeightII",
    compareMode: "exact",
    statement: "You have stones with weights stones[i]. Any round you pick two stones x <= y and smash them: if x == y both vanish; else x vanishes and y drops to y - x. Return the SMALLEST possible weight of the 1 leftover stone (0 if none remain).",
    examples: [
      { input: "stones = [2, 7, 4, 1, 8, 1]", output: "1", explanation: "Partition cleanly as {2,4,1,1} (8) vs {7,8} (15)? Better: {2,7,1,1} (11) vs {4,8} (12) -> 12 - 11 = 1!" },
      { input: "stones = [31, 26, 33, 21, 40]", output: "5", explanation: "{33, 40} = 73 vs {31, 26, 21} = 78 -> difference = 5." },
    ],
    constraints: ["1 <= stones.length <= 30", "1 <= stones[i] <= 100"],
    hints: [
      "Smashing stones repeatedly (|a - b|) boils algebraically down to assigning + or - signs maximizing cancellation between two groups!",
      "Minimize totalSum - 2 * S where S is the largest achievable 0/1 subset sum <= floor(totalSum / 2)!",
    ],
    approaches: {
      brute: { name: "Simulate Pairwise Smashing Branches", time: "Exponential", space: "O(n)", summary: "Greedy heaviest-pair fails [31,26,33,21,40] (9 vs 5)!" },
      optimal: { name: "Bounded 0/1 Knapsack Closest to Half", time: "O(n * sum)", space: "O(sum)", summary: "Find largest reachable s <= half; return total - 2 * maxS." },
      pitfall: "Using a Max-Heap greedily (which solves Last Stone Weight I, fixed heaviest picks!) picks suboptimal pairings here!",
    },
    dryRun: {
      title: "stones = [2, 7, 4, 1, 8, 1], total = 23, half = 11",
      columns: ["Target Cap", "Max Reachable Subset <= 11", "Remainder total - 2*s"],
      steps: [
        ["half = 11", "S = 11 ({7, 4})", "23 - 2(11) = 1!"],
      ],
    },
    starter: {
      javascript: `function lastStoneWeightII(stones) {\n  \n}`,
      c: `int lastStoneWeightII(int* stones, int n) { return 0; }`,
      python: `def last_stone_weight_ii(stones: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function lastStoneWeightII(stones) {
  let total = 0;
  for (const w of stones) total += w;
  const half = total >> 1;
  const dp = new Uint8Array(half + 1);
  dp[0] = 1;
  let maxS = 0;
  for (const w of stones) {
    for (let s = half; s >= w; s--) {
      if (dp[s - w]) {
        dp[s] = 1;
        if (s > maxS) maxS = s;
      }
    }
  }
  return total - 2 * maxS;
}`,
      c: `#include <stdlib.h>
int lastStoneWeightII(int* stones, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += stones[i];
    int half = total / 2, maxS = 0;
    char* dp = (char*)calloc(half + 1, 1);
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        int w = stones[i];
        for (int s = half; s >= w; s--) {
            if (dp[s - w]) { dp[s] = 1; if (s > maxS) maxS = s; }
        }
    }
    free(dp);
    return total - 2 * maxS;
}`,
      python: `def last_stone_weight_ii(stones: list[int]) -> int:
    total = sum(stones)
    half = total // 2
    dp = 1
    for w in stones:
        dp |= (dp << w)
    for s in range(half, -1, -1):
        if (dp >> s) & 1:
            return total - 2 * s
    return total`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 7, 4, 1, 8, 1]], expected: 1, inputDisplay: "stones=[2,7,4,1,8,1]" },
      { label: "Sample 2 Anti-Heap", args: [[31, 26, 33, 21, 40]], expected: 5, inputDisplay: "[31,26,33,21,40] -> 5" },
      { label: "Perfect Zero", args: [[1, 2, 3]], expected: 0, inputDisplay: "[1,2,3] -> 0" },
      { label: "Single Stone", args: [[17]], expected: 17, inputDisplay: "[17] -> 17", hidden: true },
      { label: "Heavy Dominates", args: [[1, 1, 10]], expected: 8, inputDisplay: "[1,1,10] -> 8", hidden: true },
      { label: "Equal Pair", args: [[6, 6]], expected: 0, inputDisplay: "[6,6] -> 0", hidden: true },
    ],
    mcq: {
      question: "Why does Max-Heap Greedy smashing fail [31, 26, 33, 21, 40] while DP wins?",
      options: [
        "Smashing arbitrary choices allows +{31,26,21} - {33,40} = 5 whereas greedy smashing forces largest two first (40-33=7), yielding worse remainder 9",
        "Heaps cannot sort integers",
        "Odd counts double weights",
        "Stones merge instead of subtract",
      ],
      answer: "Smashing arbitrary choices allows +{31,26,21} - {33,40} = 5 whereas greedy smashing forces largest two first (40-33=7), yielding worse remainder 9",
      explanation: "With freedom to pick ANY pairs, minimizing difference equals 0/1 Balanced Partitioning!",
    },
  },
];
