import { ALL_INTERVIEW_QS_FULL } from "./interviewBankPart3";

// Extra mature-teacher questions bringing EVERY chapter (Topics 1..8) up to 8-10 curated questions (80 total!)
export const EXTRA_TOPIC1_QS = [
  {
    id: "tr-9",
    level: "Medium",
    company: "Amazon / Microsoft",
    pattern: "Binary Trees · LCA",
    q: "How does Lowest Common Ancestor (LCA) differ between a **Binary Search Tree** (`O(H)`) and a **General Binary Tree** (`O(N)`)?",
    short: "In a BST, compare both target keys `p, q` against `root->val` and descend left or right in one `O(H)` path until `p` and `q` split on opposite sides (that split node is the LCA!). A general Binary Tree has no ordering, so you must post-order search BOTH subtrees (`O(N)`).",
    detail:
      "Compare them cleanly:\n1. **BST LCA (`O(H)` time, `O(1)` iterative space):** If `p < root->val && q < root->val`, both sit in the left subtree -> `root = root->left`. If both are larger -> `root = root->right`. The first node where `p <= root->val <= q` (they diverge, or one equals `root`) is the LCA!\n2. **General Binary Tree (`O(N)`):** Return `root` if `root == NULL || root == p || root == q`. Ask `left` and `right`; if BOTH return non-NULL, `root` is the LCA; otherwise return whichever child is non-NULL.",
    trap: "Remember in General BT LCA: returning `root` as soon as `root == p` assumes BOTH `p` and `q` actually exist in the tree — clarify that precondition with your interviewer!",
    complexity: "BST O(H) · General BT O(N)",
  },
  {
    id: "tr-10",
    level: "Easy",
    company: "TCS / Wipro / Flipkart",
    pattern: "Binary Trees · Level Order",
    q: "How do you print a Binary Tree Level-by-Level or Zigzag (`BFS`) with a single Queue?",
    short: "At the start of each level loop, read `levelSize = queueSize` BEFORE dequeuing! Looping strictly `levelSize` times groups every node of that exact depth into one row before moving down.",
    detail:
      "Trace tree `1 -> [2, 3]`, `2 -> [4, 5]`:\n1. Enqueue `1`. Level 0 starts with `levelSize = 1`: pop `1`, push children `2, 3` -> end level 0 cleanly (`[1]`).\n2. Now Queue holds `[2, 3]` -> lock `levelSize = 2`! Pop `2` (push `4, 5`) and pop `3` -> stop right after `2` pops -> end level 1 cleanly (`[2, 3]`)!\n3. For **Zigzag Level Order**, fill row index `leftToRight ? i : (levelSize - 1 - i)` without reversing the queue itself!",
    trap: "Calling `queueSize()` inside the `for` loop condition instead of caching `levelSize` mixes nodes from the next level into the current level!",
    complexity: "O(N) Time · O(W) Max Width Queue Space",
  },
];

export const EXTRA_TOPIC2_QS = [
  {
    id: "gr-7",
    level: "Medium",
    company: "Amazon / Google",
    pattern: "Graphs · Topological Sort",
    q: "How does Kahn's Algorithm compute Topological Sort using a Queue, and when does Topological Sort NOT exist?",
    short: "Track how many incoming arrows (`indegree[]`) point into each vertex. Enqueue all `0`-indegree tasks first, pop one at a time, and decrement neighbors' in-degrees — enqueueing any neighbor that drops to `0`. Only **DAGs (Directed Acyclic Graphs)** have a Topological Order!",
    detail:
      "Think of university course prerequisites:\n1. Courses with `indegree == 0` have ZERO unmet prerequisites -> push them into Queue.\n2. Pop course `u`, append `u` to `topoOrder[]`, and for every unlocked course `u -> v`, run `indegree[v]--`. If `indegree[v] == 0`, push `v`.\n3. After the queue empties: if `topoCount < V`, a circular dependency prevented remaining courses from hitting `0` -> Cycle Detected!",
    trap: "Forgetting `topoCount < V` misses isolated cycles in graphs that still had some `0`-indegree nodes elsewhere!",
    complexity: "O(V + E) Time · O(V) In-Degree + Queue",
  },
  {
    id: "gr-8",
    level: "Medium",
    company: "Microsoft / Uber",
    pattern: "Graphs · Shortest Paths",
    q: "When should you use **0-1 BFS** (`O(V + E)`) instead of standard Dijkstra (`O(E log V)`)?",
    short: "Whenever every edge weight in the graph is strictly `0` or `1`. Pushing `0`-weight transitions to the **FRONT** of a Deque and `1`-weight transitions to the **BACK** keeps distances sorted without needing a Priority Queue!",
    detail:
      "Look at why the Deque invariant stays valid:\n- At any instant, every node waiting inside the Deque sits either at distance `d` or `d + 1`.\n- Pop `u` (`dist[u] = d`) from the front.\n- Crossing a `0`-cost edge gives `dist = d` (push to **FRONT** so same-distance `d` nodes still process first!).\n- Crossing a `1`-cost edge gives `dist = d + 1` (push to **BACK** cleanly behind `d`!).\nClassic interview application: minimum grid cell wall-breaks (`0` = open road, `1` = break wall).",
    trap: "You MUST relax and push onto the Deque whenever `dist[u] + w < dist[v]` (strictly better distance), NOT just `visited[v] == 0` — because a `1`-cost edge might visit `v` first and a `0`-cost edge can beat it later!",
    complexity: "O(V + E) Time · O(V) Deque Space",
  },
];

export const EXTRA_TOPIC3_QS = [
  {
    id: "alg-7",
    level: "Easy",
    company: "Amazon / TCS Digital",
    pattern: "Arrays · Kadane / DP",
    q: "Walk through Kadane's Maximum Subarray DP — what happens when ALL array numbers are negative?",
    short: "At index `i`, decide greedily/DP: either extend the previous subarray (`currSum + a[i]`) OR start fresh at `a[i]` (`currSum = max(a[i], currSum + a[i])`), then update `bestSum = max(bestSum, currSum)`.",
    detail:
      "Trace `a = [-5, -2, -8]` cleanly:\n1. Initialize `currSum = a[0] = -5`, `bestSum = a[0] = -5` (**NEVER** initialize `bestSum = 0`!).\n2. At `-2`: `max(-2, -5 + (-2)) = -2` -> starting fresh at `-2` beats dragging `-5` along! Update `bestSum = max(-5, -2) = -2`.\n3. At `-8`: `max(-8, -2 + (-8)) = -8` -> `bestSum` stays `-2`.\nResult for all-negative input is `-2` (single largest element), NOT `0`!",
    trap: "Initializing `bestSum = 0` or resetting `if (currSum < 0) currSum = 0` BEFORE updating `bestSum` wrongly outputs `0` on `[-5, -2, -8]`!",
    complexity: "O(N) Time · O(1) Space",
  },
  {
    id: "alg-8",
    level: "Hard",
    company: "Google / Flipkart",
    pattern: "DP · Interval MCM",
    q: "Why does Matrix Chain Multiplication (`Interval DP`) iterate by **chain length `len = 2 .. N`** instead of simple row-by-row `i = 0 .. N`?",
    short: "Computing `dp[i][j]` combines sub-intervals `[i..k]` and `[k+1..j]` that sit BOTH below (`k+1 > i`) and to the left (`k < j`). Looping by increasing interval length guarantees every shorter range is solved BEFORE longer ranges ask for it!",
    detail:
      "Trace `4` matrices (`A * B * C * D`):\n- Base cases (`len = 1`): single matrix takes `dp[i][i] = 0` multiplications.\n- Compute all `len = 2` pairs (`AB, BC, CD`).\n- Compute all `len = 3` triples (`ABC, BCD`) splitting at `k` (`(AB)C` vs `A(BC)`).\n- Finally compute `len = 4` (`ABCD`) adding `dims[i-1] * dims[k] * dims[j]` merge multiplication cost.\nTotal cost: `O(N^3)` time, `O(N^2)` table.",
    trap: "Writing `i = 0..n, j = i..n` in standard row order reads uninitialized `dp[k+1][j]` from rows further down that haven't been computed yet!",
    complexity: "O(N^3) Time · O(N^2) Space",
  },
];

export const EXTRA_TOPIC4_QS = [
  {
    id: "srt-6",
    level: "Medium",
    company: "Microsoft / Uber",
    pattern: "Searching · Rotated Array",
    q: "How does Binary Search find a target in a Rotated Sorted Array (`[4, 5, 6, 7, 0, 1, 2]`) in `O(log N)`?",
    short: "At any `mid`, at least ONE of the two halves (`[low..mid]` or `[mid..high]`) is guaranteed normally sorted! Check `arr[low] <= arr[mid]` to identify the sorted half, see if `target` sits inside that clean range, and discard the other half.",
    detail:
      "Trace `arr = [4, 5, 6, 7, 0, 1, 2]`, `target = 0`:\n1. `low = 0 (4), high = 6 (2), mid = 3 (7)`. Notice `arr[0] <= arr[3]` (`4 <= 7`) -> LEFT half `[4, 5, 6, 7]` is sorted!\n2. Is `0` between `4` and `7`? NO (`4 <= 0 <= 7` is false) -> discard left (`low = mid + 1 = 4`).\n3. Now `[0, 1, 2]` -> standard Binary Search hits `0` cleanly!",
    trap: "If **duplicate elements** are allowed (`[1, 0, 1, 1, 1]`), `arr[low] == arr[mid] == arr[high]` hides which half is sorted — shrink edges `low++; high--;` in that edge tie (worst case degrades to `O(N)`).",
    complexity: "Distinct O(log N) · Duplicates Worst O(N)",
  },
  {
    id: "srt-7",
    level: "Easy",
    company: "Infosys / Wipro / Adobe",
    pattern: "Amortized vs Worst Case",
    q: "Explain the clear difference between **Average Case**, **Amortized Complexity**, and **Best/Worst Case**.",
    short: "**Worst Case** bounds ANY single bad input; **Average Case** averages over random inputs (expected behavior); **Amortized** guarantees the average cost per operation over ANY worst-case sequence of `N` consecutive operations!",
    detail:
      "Remember these crystal-clear C examples:\n- **QuickSort:** `O(N log N)` Expected/Average Case over random inputs, yet an adversary can feed sorted input every time to trigger `O(N^2)` Worst Case.\n- **Dynamic Array Push (`2x realloc`):** There is NO 'random luck' needed — even an adversary calling `pushBack()` `N` times in a row NEVER exceeds `< 2N` copies total, guaranteeing **Amortized `O(1)`** even though an occasional push takes `O(N)`.",
    trap: "Never call Dynamic Array `realloc` 'Average Case `O(1)`' — Average Case depends on probability of inputs, whereas Amortized guarantees the sequence bound deterministically!",
    complexity: "Deterministic Amortized Guarantee",
  },
];

export const EXTRA_TOPIC5_QS = [
  {
    id: "str-7",
    level: "Easy",
    company: "TCS / Zoho / Amazon",
    pattern: "Strings · Anagrams & Sliding Window",
    q: "How do you check Anagrams or find All Anagram Substrings in `O(N)` time without sorting strings (`O(N log N)`)?",
    short: "Keep a fixed `int freq[26] = {0}` count array! Increment for string `A`, decrement for string `B`, and confirm every slot equals `0` (`O(N)` time, `O(1)` space for fixed 26 lowercase letters).",
    detail:
      "To find **all Anagram starting indices** of pattern `P` (length `M`) inside `T` (length `N`):\n1. Count `need[26]` for `P`, and slide a fixed window of size `M` across `T` maintaining `win[26]`.\n2. At each step `i >= M`, add `T[i]`, remove `T[i - M]`, and compare the `26` integers (`O(26) = O(1)` per slide -> `O(N)` total!).",
    trap: "Remember ASCII offsets: lowercase `'a'..'z'` maps via `ch - 'a'`, NOT raw ASCII indices up to `25`!",
    complexity: "O(N) Time · O(1) Alphabet Space (26 ints)",
  },
  {
    id: "str-8",
    level: "Medium",
    company: "Google / Flipkart",
    pattern: "Strings · Trie Word Break",
    q: "Why does `Word Break` (`s = \"leetcode\"`, `dict = [\"leet\", \"code\"]`) fail with simple Greedy matching and require DP?",
    short: "Greedy picks the shortest or longest prefix match blindly — for example matching `\"cats\"` in `\"catsandog\"` (`dict = [\"cat\", \"cats\", \"and\", \"sand\", \"dog\"]`) leaves `\"andog\"` unbreakable, whereas backtracking/DP splits cleanly at `\"cat\" + \"sand\" + ...`.",
    detail:
      "Use `dp[i]` meaning prefix `s[0..i-1]` can be segmented cleanly (`dp[0] = true`). For each `i = 1..n`, check `j < i` where `dp[j]` is true and `s[j..i-1]` exists in Trie/HashSet -> set `dp[i] = true; break;`.",
    trap: "Backtracking without memoizing failed start indices (`memo[start]`) blows up to `O(2^N)` on inputs like `'aaaaaaaab'`!",
    complexity: "O(N^2) DP + Trie · O(N) Space",
  },
];

export const EXTRA_TOPIC6_QS = [
  {
    id: "bit-6",
    level: "Medium",
    company: "Nvidia / Qualcomm / Amazon",
    pattern: "Bitwise · Reverse & Overflow",
    q: "How do you reverse all 32 bits of an unsigned integer, and what bug happens with **Little-Endian vs Big-Endian** interviews?",
    short: "Loop `32` iterations: shift `res = (res << 1) | (n & 1U); n >>= 1;` (`O(1)` 32 cycles). Endianness only controls multi-byte ordering IN RAM (Least Significant Byte at lowest address on x86 Little-Endian vs Big-Endian in Network TCP/IP), NOT bit order inside a register!",
    detail:
      "Checking Endianness in 3 lines of C:\n`unsigned int x = 1; char *c = (char *)&x;`\n- If `*c == 1`, lowest byte holds `0x01` -> **Little-Endian** (Intel/ARM default).\n- If `*c == 0`, highest byte holds `0x01` at lowest address -> **Big-Endian**.",
    trap: "Wait: reversing bits stops ONLY after all 32 steps, NOT `while (n)` — if `n = 1`, stopping early outputs `1` instead of `0x80000000`!",
    complexity: "O(32) = O(1) Constant Time",
  },
  {
    id: "bit-7",
    level: "Medium",
    company: "Microsoft / Google",
    pattern: "Bitwise · Modulo & Single Number II",
    q: "How do you find the ONE unique element when every other number appears **THREE times** (`O(N)` time, `O(1)` space)?",
    short: "For each bit position `b = 0..31`, count how many array numbers have bit `b` set! Every number appearing 3 times adds a multiple of `3`, so `sumBits % 3` recovers exact bits of the unique number!",
    detail:
      "Trace `[5, 5, 5, 2]` (`5 = 101`, `2 = 010`):\n- Bit `0` count = `1 + 1 + 1 + 0 = 3` -> `3 % 3 = 0`\n- Bit `1` count = `0 + 0 + 0 + 1 = 1` -> `1 % 3 = 1`\n- Bit `2` count = `1 + 1 + 1 + 0 = 3` -> `3 % 3 = 0`\nReassemble `010` -> **`2`**!\nIn C, cast bit masks cleanly as `uint32_t` (`1U << b`) so bit `31` handles negative integers without Undefined Behavior.",
    trap: "Counting with `(num >> b) & 1` handles negative 32-bit integers cleanly ONLY if you reconstruct using `uint32_t ans = 0; if (sum % 3) ans |= (1U << b);`!",
    complexity: "O(32 * N) = O(N) Time · O(1) Space",
  },
];

export const EXTRA_TOPIC7_QS = [
  {
    id: "adv-7",
    level: "Hard",
    company: "Google / Amazon",
    pattern: "Graphs · Tarjan & Bridges",
    q: "Explain **discovery time `tin[u]`** vs **low-link `low[u]`** in Tarjan's Bridge / SCC algorithm — what makes `(u, v)` a Bridge?",
    short: "`tin[u]` records when DFS first entered `u`. `low[u]` tracks the earliest ancestor (`smallest tin`) reachable from `u`'s subtree using at most ONE back-edge. Edge `(u, v)` is a Bridge iff `low[v] > tin[u]` — meaning `v`'s subtree has ZERO back-edges escaping above `u`!",
    detail:
      "Contrast Tree Edge vs Back Edge updates carefully:\n- When visiting unvisited child `v`: recurse `dfs(v, u)`, then update `low[u] = min(low[u], low[v])` (inherit child's best escape!).\n- When hitting already-visited `v != parent` (Back Edge): update `low[u] = min(low[u], tin[v])` (NOT `low[v]`!).\n- If `low[v] > tin[u]`, severing `(u, v)` disconnects `v`'s whole component (`Bridge / Critical Connection`)!",
    trap: "In **Articulation Points** (`low[v] >= tin[u]` AND `parent != -1`), root is a special case (`root` is an articulation point iff it has `>= 2` independent DFS tree children!).",
    complexity: "O(V + E) Single DFS Pass",
  },
  {
    id: "adv-8",
    level: "Medium",
    company: "Microsoft / Uber",
    pattern: "Segment Tree vs BIT",
    q: "How do you decide in 15 seconds between a **Fenwick Tree (BIT)** and a **Segment Tree** in an interview?",
    short: "Use **Fenwick Tree** whenever you only need point updates + invertible prefix queries (`Sum`, `XOR`) — 10 lines of code and `N` memory. Use **Segment Tree** whenever queries combine non-invertible ops (`Range Min`, `Range Max`, `GCD`) or need **Range Updates (Lazy Propagation)**.",
    detail:
      "Why Fenwick Tree CANNOT directly answer arbitrary Range Minimum `[L..R]`:\n- Prefix sums invert cleanly via subtraction: `sum(L, R) = pref(R) - pref(L - 1)`.\n- Minimum does NOT invert! Knowing `min(0..R) = 2` and `min(0..L-1) = 2` cannot tell you `min(L..R)`!\nA Segment Tree splits `[L..R]` cleanly into `<= 2 * log N` disjoint segment nodes and combines `min(leftRes, rightRes)` without subtraction.",
    trap: "Mentioning non-invertibility (`min/max/gcd` cannot subtract prefix `[0..L-1]`) immediately demonstrates true algorithmic maturity.",
    complexity: "Both: O(log N) Query & Update",
  },
];

export const EXTRA_TOPIC8_QS = [
  {
    id: "mem-6",
    level: "Easy",
    company: "TCS / Infosys / Cisco",
    pattern: "C Pointers · Const Rules",
    q: "Explain the difference between `const int *p` vs `int * const p` in C function parameters.",
    short: "Read pointers **right-to-left**: `const int *p` is a pointer to a constant `int` (you CANNOT change `*p`, you CAN move `p++`). `int * const p` is a constant pointer to an `int` (you CANNOT redirect `p++`, you CAN edit `*p = 99`).",
    detail:
      "Why mature C DSA libraries write `void printList(const Node *head)`:\n- `const Node *curr` guarantees to any caller that `printList()` will NEVER accidentally overwrite `curr->data = 0` or corrupt `curr->next` while walking the list (`curr = curr->next` still compiles cleanly!).",
    trap: "Remember `const` sits either left or right of `Node`: `(const Node *)` protects the node contents; `(Node * const)` freezes the address variable itself.",
    complexity: "Compile-time Safety · Zero Runtime Overhead",
  },
  {
    id: "mem-7",
    level: "Medium",
    company: "Embedded / Intel / Oracle",
    pattern: "C Memory · Deep vs Shallow Copy",
    q: "If `struct List { Node *head; }` is copied as `List copy = orig;`, why does freeing `copy` crash `orig`?",
    short: "Struct assignment in C performs a **Shallow Byte-for-Byte Copy** — `copy.head` receives the EXACT same heap address as `orig.head` instead of cloning new heap nodes! Freeing `copy`'s chain leaves `orig.head` pointing at freed heap memory (**Double Free / Dangling Pointer**).",
    detail:
      "Whenever a C struct owns heap pointers (`Node *head`, `int *arr`, `char *str`), a true independent clone MUST walk every item, call fresh `malloc()` for new heap copies (**Deep Copy**), and keep two separate cleanup calls `freeList(&orig)` and `freeList(&copy)`.",
    trap: "The exact same bug happens with `memcpy(&b, &a, sizeof(List))` on pointer-owning structs!",
    complexity: "Deep Copy: O(N) Time & Space",
  },
];

export const MERGED_INTERVIEW_QS = {
  0: null, // Topic 0 already has 12 Qs!
  1: EXTRA_TOPIC1_QS,
  2: EXTRA_TOPIC2_QS,
  3: EXTRA_TOPIC3_QS,
  4: EXTRA_TOPIC4_QS,
  5: EXTRA_TOPIC5_QS,
  6: EXTRA_TOPIC6_QS,
  7: EXTRA_TOPIC7_QS,
  8: EXTRA_TOPIC8_QS,
};

export const ALL_INTERVIEW_QS_MASTER = [
  ...ALL_INTERVIEW_QS_FULL,
  ...EXTRA_TOPIC1_QS,
  ...EXTRA_TOPIC2_QS,
  ...EXTRA_TOPIC3_QS,
  ...EXTRA_TOPIC4_QS,
  ...EXTRA_TOPIC5_QS,
  ...EXTRA_TOPIC6_QS,
  ...EXTRA_TOPIC7_QS,
  ...EXTRA_TOPIC8_QS,
];
