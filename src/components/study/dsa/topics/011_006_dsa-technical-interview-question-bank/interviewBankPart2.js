import {
  TOPIC0_INTERVIEW_QS,
  TOPIC1_INTERVIEW_QS,
  TOPIC2_INTERVIEW_QS,
} from "./interviewBankPart1";

export const TOPIC3_INTERVIEW_QS = [
  {
    id: "alg-1",
    level: "Medium",
    company: "Amazon / Microsoft",
    pattern: "Recursion · Call Stack",
    q: "Naive recursive Fibonacci `fib(n)` runs in `O(2^n)` time. How much Call Stack Space does it use — `O(2^n)` or `O(n)`?",
    short: "Only `O(n)` stack space! Although the recursion tree has `~2^n` total nodes, C executes one path at a time — finished stack frames pop off memory completely before sibling branches ever start.",
    detail:
      "Think of walking through a family tree one branch at a time:\n1. **Time Complexity** counts EVERY call frame created during the whole execution (~`2^n` boxes).\n2. **Space Complexity** measures the TALLEST stack of simultaneously open function frames at any single instant.\n3. When `fib(5)` calls `fib(4) -> fib(3) -> fib(2) -> fib(1)`, the call stack holds `5` active frames. Once the left chain finishes and returns, those frames are **destroyed/popped** off the stack before `fib(3)` ever begins on the right!\n4. Therefore, peak live stack memory never exceeds tree height `N` (`O(N)`).",
    trap: "Almost half of candidates mistakenly answer `O(2^n)` space because they confuse the total number of calls in the tree with maximum stack depth.",
    complexity: "Time O(2^N) · Auxiliary Stack Space O(N)",
  },
  {
    id: "alg-2",
    level: "Medium",
    company: "Google / Flipkart",
    pattern: "Backtracking · Pruning",
    q: "How does N-Queens check whether a chessboard square `(r, c)` is attacked on any diagonal in `O(1)` time?",
    short: "Instead of looping across the board each time, notice that along every `\\` main diagonal the value `(r - c)` is constant, and along every `/` anti-diagonal `(r + c)` is constant — letting us track used columns and diagonals in three simple boolean arrays.",
    detail:
      "Look at indices on a 4×4 board:\n1. **Same Column:** Track `colUsed[c]`.\n2. **Main Diagonal (`\\`):** Step from `(0,0) -> (1,1) -> (2,2)`. Notice `r - c` stays `0` everywhere! To handle negative values like `(0,3)` (`r - c = -3`), simply shift by `(n - 1)`: **`d1 = r - c + (n - 1)`**.\n3. **Anti-Diagonal (`/`):** Step from `(0,3) -> (1,2) -> (2,1) -> (3,0)`. Notice **`d2 = r + c`** stays `3` everywhere!\n4. When placing a queen at `(r, c)`, mark all 3 arrays `= 1`, recurse to row `r + 1`, and immediately reset all 3 back to `0` upon returning (Backtrack).",
    trap: "Forgetting to reset one of the 3 arrays (`colUsed`, `d1Used`, `d2Used`) after the recursive return corrupts every remaining search branch.",
    complexity: "O(N!) Time · O(N) Auxiliary Space",
  },
  {
    id: "alg-3",
    level: "Medium",
    company: "Goldman Sachs / Uber",
    pattern: "Greedy vs DP",
    q: "When does Greedy Coin Change FAIL, and why does Fractional Knapsack work greedily while 0/1 Knapsack requires DP?",
    short: "Greedy makes the best-looking immediate choice without looking ahead. It breaks whenever items cannot be divided (leaving dead leftover capacity) or when denominations don't align neatly (like coins `[1, 3, 4]` for target `6`).",
    detail:
      "Always test a Greedy hypothesis with a tiny 3-item counterexample:\n1. **Coin Trap:** Coins = `[1, 3, 4]`, Target = `6`. Greedy grabs largest coin `4`, leaving `2 -> 4 + 1 + 1` (**3 coins**). Dynamic Programming evaluates all remainders and finds `3 + 3` (**2 coins**!).\n2. **Knapsack Divergence (`Cap = 50`):** Items `(wt=10, val=60, 6/kg)`, `(20, 100, 5/kg)`, `(30, 120, 4/kg)`. If slicing is allowed (**Fractional**), taking `10 + 20 + 2/3 of 30` fills `50kg` cleanly for `$240` — Greedy wins!\n3. If items must be taken whole (**0/1 Knapsack**), Greedy grabs `10 + 20` (`$160`, wasting `20kg`), missing the optimal whole pair `20 + 30 = $220` found by DP!",
    trap: "Be careful with **Weighted Interval Scheduling** too: if jobs pay different profits, sorting by Earliest Finish Time fails — weights force switching from Greedy to DP + Binary Search.",
    complexity: "Greedy O(N log N) · 0/1 DP O(N * W)",
  },
  {
    id: "alg-4",
    level: "Medium",
    company: "Amazon / Adobe",
    pattern: "DP · Knapsack Loops",
    q: "In 1D DP, why does 0/1 Knapsack loop capacity BACKWARD while Unbounded Coin Change swaps combinations vs permutations by loop order?",
    short: "Looping capacity backward in `1D` 0/1 Knapsack reads the PREVIOUS item's row before it gets overwritten (at most 1 use per item). Looping `coins` outer before `amount` locks coins into one fixed ordering so `(1+2)` and `(2+1)` aren't counted twice.",
    detail:
      "Understand what the `dp[w]` cell holds at the moment you update it:\n1. **0/1 Knapsack (`w = W` down to `wt[i]`):** Because `w - wt[i] < w`, iterating `w` **downward** guarantees `dp[w - wt[i]]` still holds the OLD answer *before* item `i` was considered — ensuring item `i` is used at most once!\n2. **Unbounded (`w = wt[i]` up to `W`):** Iterating **upward** lets `dp[w - wt[i]]` already contain item `i`, allowing unlimited copies.\n3. **Combinations vs Permutations:** Put `for coin` OUTSIDE (`for amount` inside) for Combinations (`1+2 == 2+1` -> 1 way); put `for amount` OUTSIDE (`for coin` inside) for Ordered Permutations (`1+2` vs `2+1` -> 2 ways).",
    trap: "Running a forward `w` loop in 1D 0/1 Knapsack is a classic bug — it silently lets the same single item be reused multiple times!",
    complexity: "O(N * Target) Time · O(Target) Space",
  },
  {
    id: "alg-5",
    level: "Hard",
    company: "Google / Atlassian",
    pattern: "DP · Binary Search",
    q: "How does Longest Increasing Subsequence (LIS) improve from `O(N^2)` to `O(N log N)` — and why isn't `tails[]` the actual sequence?",
    short: "Store `tails[k] = smallest possible ending value` of ANY increasing subsequence of length `k + 1`. Because `tails[]` always stays sorted, Binary Search places each incoming number in `O(log N)` — preserving exact LIS LENGTH even when lower elements overwrite earlier slots.",
    detail:
      "Trace `arr = [2, 5, 1]`:\n1. After `2, 5`: `tails = [2, 5]` (best end for length 1 is `2`; best end for length 2 is `5`).\n2. Now `1` arrives! `1` cannot extend `5`, yet starting a length-1 sequence ending in `1` is strictly BETTER for future numbers than ending in `2`, so Binary Search (`lower_bound`) overwrites `tails[0] = 1` -> `tails = [1, 5]`.\n3. Notice `[1, 5]` did NOT appear in `[2, 5, 1]` in left-to-right order! However, the length of `tails` (`2`) remains 100% exact because `5` STILL records that a valid length-2 increasing sequence already existed (`2, 5`).",
    trap: "For **strictly** increasing subsequences, search with `lower_bound` (`>=`) rather than `upper_bound` (`>`), so duplicates replace themselves instead of extending `tails`!",
    complexity: "O(N log N) Time · O(N) Space",
  },
  {
    id: "alg-6",
    level: "Medium",
    company: "Microsoft / ByteDance",
    pattern: "DP · Strings & Grids",
    q: "Why do 2D String DP tables (`LCS` and `Edit Distance`) use dimensions `[n + 1][m + 1]` instead of `[n][m]`?",
    short: "Row `0` and Column `0` represent the **empty prefix (`''`)**, giving natural base cases without messy `if (i == 0 || j == 0)` index checks inside every loop step.",
    detail:
      "Look at **Edit Distance** converting `word1` (length `n`) into `word2` (length `m`):\n1. `dp[i][j]` means: min edits to turn first `i` chars of `word1` into first `j` chars of `word2`.\n2. When `i == 0` (empty string -> `j` chars), base case is clearly `dp[0][j] = j` insertions.\n3. When `j == 0` (`i` chars -> empty string), base case is clearly `dp[i][0] = i` deletions.\n4. Inside the loop (`1..n`, `1..m`), matching characters read `dp[i-1][j-1]` safely because `i >= 1, j >= 1` never reaches `-1`!",
    trap: "If you compress 2D DP down to a single 1D row `dp[0..m]`, save `prevDiag = dp[j]` BEFORE overwriting `dp[j]`, because the next column (`j+1`) needs the old upper-left corner!",
    complexity: "O(N * M) Time · O(min(N, M)) Optimized Space",
  },
];

export const TOPIC4_INTERVIEW_QS = [
  {
    id: "srt-1",
    level: "Medium",
    company: "Amazon / Google",
    pattern: "Binary Search",
    q: "Why write `mid = low + (high - low) / 2` instead of `(low + high) / 2`, and when do we use `low <= high` vs `low < high`?",
    short: "`low + (high - low) / 2` avoids signed integer overflow when `low` and `high` are both large. Use `low <= high` to find an exact value, and `low < high` (`high = mid`) to narrow down cleanly to a boundary like Lower Bound.",
    detail:
      "1. **Overflow Bug:** In 32-bit C `int`, `INT_MAX` is `~2.14 billion`. If `low = 1.5B` and `high = 2.0B`, `(low + high)` becomes `3.5B` — overflowing negative and crashing `arr[mid]`! Subtracting `(high - low)` first stays safely inside bounds.\n2. **Boundary Style (`low < high`):** When finding the first `true` value in `[F, F, F, T, T]` (used in Lower Bound and Binary Search on Answer Space like `Book Allocation`), setting `if (ok(mid)) high = mid; else low = mid + 1;` keeps `mid` alive as a candidate until `low == high` converges right on the first `T`.",
    trap: "Never write `low = mid` with floor division `mid = low + (high - low) / 2`! When `low = 4, high = 5`, `mid` becomes `4` (`low` stays `4` forever -> Infinite Loop!).",
    complexity: "O(log N) Exact · O(N log Range) Answer Space",
  },
  {
    id: "srt-2",
    level: "Medium",
    company: "Flipkart / Oracle",
    pattern: "Sorting · QuickSort",
    q: "Why does basic QuickSort slow down to `O(N^2)` on an ALREADY SORTED array, and how does IntroSort prevent it?",
    short: "Picking the first or last element as pivot on sorted data splits `N` elements unevenly into `0` and `N - 1` every step (`N + (N-1) + ... = O(N^2)`). Production **IntroSort** (`std::sort`) switches to HeapSort automatically if recursion grows deeper than `2 * log2(N)`.",
    detail:
      "Three simple fixes eliminate QuickSort's worst case:\n1. **Randomized / Median-of-Three Pivot:** Picks the median of `(arr[low], arr[mid], arr[high])`, guaranteeing balanced splits on sorted or reverse-sorted inputs.\n2. **Tail-Call Recursion on Smaller Side:** Always recurse on the smaller partition first and loop iteratively on the larger one — bounding stack space strictly to `O(log N)`.\n3. **IntroSort (`Introspective Sort`):** Runs QuickSort for cache speed, monitors depth (`depthLimit = 2 * log2(N)`), falls back to HeapSort if bad pivots occur, and uses Insertion Sort on subarrays `<= 16` elements.",
    trap: "Do NOT tell an interviewer QuickSort uses `O(1)` space — its recursion call stack uses `O(log N)` auxiliary space on average (and `O(N)` unguarded worst-case!).",
    complexity: "Avg O(N log N) · IntroSort Worst O(N log N)",
  },
  {
    id: "srt-3",
    level: "Medium",
    company: "Microsoft / Bloomberg",
    pattern: "Sorting · Merge Sort",
    q: "Why is Merge Sort preferred for Linked Lists, while QuickSort usually beats Merge Sort on contiguous Arrays?",
    short: "QuickSort relies on fast random `O(1)` index jumps and tight L1 cache memory (which arrays provide, not scattered heap nodes). Merge Sort merges Linked Lists simply by flipping `next` pointers in `O(1)` extra space without needing an `O(N)` temporary buffer!",
    detail:
      "1. **Arrays favor QuickSort:** Sequential scanning inside partition stays inside CPU L1 cache lines and sorts in-place without allocating a giant `temp[N]` array.\n2. **Linked Lists favor Merge Sort:** Split the list in half using Floyd's `slow`/`fast` pointers, recursively sort both halves, and weave sorted pointers together (`O(N log N)` guaranteed worst-case, **Stable**, and zero `malloc` needed during merge!).\n3. **External Sorting:** Merge Sort (`k`-way merge via Min-Heap) also sorts multi-gigabyte disk files larger than physical RAM cleanly.",
    trap: "Remember: Array Merge Sort needs `O(N)` extra buffer memory (`temp[]`), whereas Linked List Merge Sort uses only `O(log N)` recursion stack memory.",
    complexity: "O(N log N) Guaranteed · Stable",
  },
  {
    id: "srt-4",
    level: "Easy",
    company: "TCS / Accenture / Zoho",
    pattern: "Sorting Stability",
    q: "What does Sorting Stability mean, which algorithms preserve it, and why does Counting Sort iterate backward?",
    short: "A **Stable Sort** keeps equal-valued items in the exact relative order they originally appeared. **Stable:** Insertion, Bubble, Merge, Counting, Radix, TimSort. **Unstable:** Selection, Quick, Heap, Shell Sort.",
    detail:
      "Suppose an Excel sheet is already sorted alphabetically by **Student Name**, and now you sort by **Grade**:\n- A **Stable Sort** keeps `[Alice (A), Bob (A)]` in alphabetical order automatically.\n- An **Unstable Sort** like Selection Sort on `[5a, 5b, 2]` swaps `5a` past `5b` right into slot `2`, scrambling ties (`[2, 5b, 5a]`).\n- **Counting Sort's Backward Pass:** `prefixCount[val]` tells the *last* slot reserved for `val`. Walking `i = N - 1` down to `0` drops the rightmost tie into the highest reserved index, preserving exact stability (critical when Radix Sort sorts digit-by-digit!).",
    trap: "If you iterate forward (`i = 0` to `N-1`) when placing items in Counting Sort, Counting Sort loses Stability and **Radix Sort breaks completely**!",
    complexity: "Counting O(N + K) · Radix O(D * (N + B))",
  },
  {
    id: "srt-5",
    level: "Medium",
    company: "Google / Amazon",
    pattern: "Complexity Theory",
    q: "Why is `0/1` Knapsack (`O(N * W)`) called Pseudo-Polynomial rather than true Polynomial Time (`P`), and what does `NP` mean?",
    short: "`O(N * W)` looks polynomial in `W`, yet `W` is just a number written in `b = log2(W)` binary bits — so as input bits grow, runtime grows as `2^b` (exponential in bit length!). And `NP` means **verifiable** quickly in polynomial time, NOT 'Not Polynomial'.",
    detail:
      "Clarify these three interview favorites simply:\n1. **Pseudo-Polynomial (`O(N * W)`):** Passing `W = 100` vs `W = 10^9` adds only `20` extra input bits in memory, yet the DP table suddenly grows from `100` cells to `1,000,000,000` cells!\n2. **`P` (Polynomial):** Solvable cleanly in `O(n^k)` steps (Binary Search, Dijkstra, Sorting).\n3. **`NP` (Nondeterministic Polynomial):** Given a candidate solution (e.g., a Sudoku grid or TSP tour), you can **verify** it quickly in `O(n^k)` steps.\n4. **`NP-Complete`:** The hardest problems inside `NP` (like 3-SAT and Subset Sum) — solve any one in `P`, and all of `NP` collapses into `P`.",
    trap: "Never say `NP` stands for 'Non-Polynomial' — every problem in `P` is automatically inside `NP` too!",
    complexity: "P subset-eq NP · Pseudo-Poly O(N * 2^bits)",
  },
];

export const ALL_INTERVIEW_QS = [
  ...TOPIC0_INTERVIEW_QS,
  ...TOPIC1_INTERVIEW_QS,
  ...TOPIC2_INTERVIEW_QS,
  ...TOPIC3_INTERVIEW_QS,
  ...TOPIC4_INTERVIEW_QS,
];
