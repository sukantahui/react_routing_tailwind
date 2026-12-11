// GATE CSE Data Structures Question Sets: Sets 17 to 20 (20 GATE Qs per set = 80 Qs)

export const DS_SETS_17_TO_20 = [
  // =========================================================================
  // SET 17: Heap Ops — Extract, Decrease-Key, d-ary Heaps & K-Way Merge
  // =========================================================================
  {
    setIndex: 16,
    title: "Set 17: Heap Ops — Extract, Decrease-Key, d-ary Heaps & K-Way Merge",
    subtitle: "Covers HeapSort traces, Indexed Priority Queues (decreaseKey), d-ary heap branching tradeoffs, k-way merge, and Fibonacci heaps.",
    checklist: [
      "HeapSort partial execution traces & arbitrary index deletion (`O(log n)`)",
      "`d`-ary heap parent/child index math (`floor((i-1)/d)`) & insert vs extractMin balance",
      "K-way sorted merge (`O(N log k)`), Running Median dual-heaps, and Fibonacci Heap bounds",
    ],
    traps: [
      "Increasing `d` in a `d`-ary heap makes `decreaseKey`/`insert` faster (`O(log_d N)`) but slows `extractMin` (`O(d log_d N)` comparisons!).",
      "Indexed Binary Heap maintains an auxiliary `pos[id]` lookup table so Dijkstra/Prim can run `decreaseKey(v)` in `O(log V)` without `O(V)` linear scan.",
    ],
    questions: [
      {
        id: "ds-s17-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE HeapSort Intermediate Trace",
        syllabusTopic: "Array State After K Extractions",
        question: "Given a valid Max-Heap `[50, 40, 30, 10, 20, 25, 15]`, run `3` iterations of **HeapSort** (each iteration swaps root `A[0]` with last heap slot and calls `maxHeapify(0)` on remaining elements). What is `A[0] + A[4] + A[6]` right after the 3rd iteration?",
        answer: 105,
        explanation: "Iter 1 fixes `50` at `[6]`: `[40,20,30,10,15,25 | 50]`. Iter 2 fixes `40` at `[5]`: `[30,20,25,10,15 | 40,50]`. Iter 3 swaps `30` (`[0]`) with `15` (`[4]`) and sifts `15` down (`25` > `20`): `[25,20,15,10 | 30,40,50]`. `A[0] + A[4] + A[6] = 25 + 30 + 50 = 105`."
      },
      {
        id: "ds-s17-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE d-ary Heap Complexity Tradeoff",
        syllabusTopic: "Optimal d for Dense Dijkstra/Prim",
        question: "In a `0`-indexed `d`-ary Min-Heap of `N` elements, what are the worst-case comparison complexities for `(insert / decreaseKey, extractMin)` respectively?",
        options: [
          "`(O(d log_d N), O(log_d N))`",
          "`(O(log_d N), O(d log_d N))`",
          "`(O(1), O(log N))`",
          "`(O(log N), O(d))`"
        ],
        answer: 1,
        explanation: "Bubbling up inspects 1 parent per level (`O(log_d N)`), whereas sifting down scans all `d` children at every level (`O(d log_d N)`)."
      },
      {
        id: "ds-s17-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE 4-ary Heap Indexing",
        syllabusTopic: "0-Indexed 4-ary Parent & Child",
        question: "In a `0`-indexed `4`-ary heap stored in array `H[0..99]`, what is `(parent index of node 23) + (first left-most child index of node 5)`?",
        answer: 26,
        explanation: "For `0`-indexed `d`-ary (`d=4`): children of `i` sit at `4i+1 .. 4i+4`, parent is `floor((i - 1)/4)`. `parent(23) = floor(22 / 4) = 5`; `firstChild(5) = 4*5 + 1 = 21`. `5 + 21 = 26`."
      },
      {
        id: "ds-s17-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Priority Queue Variants",
        syllabusTopic: "Binary, Binomial & Fibonacci Heaps",
        question: "Which asymptotic time bounds are TRUE across classic Priority Queue implementations?",
        options: [
          "Fibonacci Heap supports amortized `O(1)` `insert` and `O(1)` `decreaseKey`, with `O(log n)` amortized `extractMin`",
          "Binomial Heap merges two `n`-element heaps in `O(log n)` worst-case time",
          "Binary Heap merges two `n`-element array heaps in `O(n)` (`BuildHeap`) vs `O(log n)` in Binomial/Fibonacci heaps",
          "Fibonacci Heap supports `extractMin()` in `O(1)` worst-case time"
        ],
        answer: [0, 1, 2],
        explanation: "In Fibonacci Heaps, `extractMin()` consolidates root degree buckets and takes `O(log n)` amortized (`O(n)` worst-case)."
      },
      {
        id: "ds-s17-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE K-Way Merge Complexity",
        syllabusTopic: "Merging k Sorted Lists via Min-Heap",
        question: "Merging `k` already-sorted arrays totaling `N` elements into one sorted array of size `N` using a size-`k` Min-Heap takes optimal time and auxiliary heap space:",
        options: [
          "Time `O(N * k)`, Space `O(k)`",
          "Time `O(N log k)`, Space `O(k)`",
          "Time `O(N log N)`, Space `O(k)`",
          "Time `O(k log N)`, Space `O(N)`"
        ],
        answer: 1,
        explanation: "The Min-Heap holds 1 frontier element from each of the `k` lists (`O(k)` space), performing `N` `extractMin`/`insert` pairs at `O(log k)` each -> `O(N log k)`."
      },
      {
        id: "ds-s17-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decrease-Key Bubble Up",
        syllabusTopic: "Min-Heap decreaseKey Trace",
        question: "Given Min-Heap `[5, 12, 8, 25, 30, 14, 18]` (`0`-indexed), call `decreaseKey(idx=4, newVal=3)` (reducing `30` down to `3` and percolating up). At what `0`-based index does `3` land, and how many swaps occurred (`final_idx * 10 + swaps`)?",
        answer: 2,
        explanation: "`idx=4` (`3`) swaps with `parent(4) = 1` (`12`, swap #1), then swaps with `parent(1) = 0` (`5`, swap #2). It stops at `idx = 0` after `2` swaps -> `0*10 + 2 = 2`."
      },
      {
        id: "ds-s17-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Arbitrary Delete at Index i",
        syllabusTopic: "Why Both Percolate Up & Down Might Trigger",
        question: "To delete an item at arbitrary index `i` from a Max-Heap in `O(log n)` cleanly WITHOUT using `-infinity` sentinel keys, you replace `A[i] = A[--heapSize]` and then:",
        options: [
          "Always call `maxHeapify(i)` downward only",
          "If `i > 0 && A[i] > A[parent(i)]`, bubble `A[i]` UP; otherwise call `maxHeapify(i)` downward",
          "Always bubble UP to root",
          "Rebuild the entire heap in `O(n)`"
        ],
        answer: 1,
        explanation: "The borrowed tail item `A[heapSize-1]` may exceed `A[parent(i)]` (needing sift-UP) OR be smaller than `A[i]`'s children (needing sift-DOWN)."
      },
      {
        id: "ds-s17-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Stream Running Median Dual-Heap",
        syllabusTopic: "Max-Heap Left + Min-Heap Right",
        question: "Maintain a stream's median using `maxHeap` (lower half) and `minHeap` (upper half), balanced so `0 <= maxHeap.size - minHeap.size <= 1`. Process `[15, 2, 8, 20, 10, 5, 12]`. After inserting all 7 numbers, what is `maxHeap.top() + minHeap.top()`?",
        answer: 22,
        explanation: "Sorted `[2, 5, 8, 10, 12, 15, 20]` splits as `maxHeap = {2, 5, 8, 10}` (`top = 10`) and `minHeap = {12, 15, 20}` (`top = 12`). `10 + 12 = 22`."
      },
      {
        id: "ds-s17-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Indexed Heap in Dijkstra",
        syllabusTopic: "Eliminating O(V) Vertex Search",
        question: "Why do `O((V + E) log V)` implementations of Dijkstra/Prim use an **Indexed Priority Queue** (`pos[vertex]`) instead of a bare textbook Binary Heap?",
        options: [
          "`extractMin` becomes `O(1)`",
          "`pos[v]` maps vertex ID `v` to its current heap slot in `O(1)` so `decreaseKey(v, newDist)` can start percolating up immediately in `O(log V)`",
          "It allows negative edge weights",
          "It stores the adjacency matrix inside the heap"
        ],
        answer: 1,
        explanation: "Without `pos[v]`, locating vertex `v` inside the heap array to lower its key takes `O(V)` linear scan, degrading Dijkstra to `O(V * E)`!"
      },
      {
        id: "ds-s17-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Huffman / Connect Ropes Min Cost",
        syllabusTopic: "Greedy Min-Heap Rope Merging",
        question: "Ropes of lengths `[4, 3, 2, 6, 8]` must be tied into one rope (cost of joining lengths `a` and `b` equals `a + b`). Using a Min-Heap greedily, what is the MINIMUM total connection cost?",
        answer: 51,
        explanation: "Pop `2+3=5` (heap `[4,5,6,8]`, cost `5`); pop `4+5=9` (`[6,8,9]`, `+9=14`); pop `6+8=14` (`[9,14]`, `+14=28`); pop `9+14=23` (`+23=51`). Total = `51`."
      },
      {
        id: "ds-s17-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Heap Applications",
        syllabusTopic: "Top-K, Nearly Sorted Arrays & Medians",
        question: "Which algorithmic problems are solved optimally using Binary Heaps?",
        options: [
          "Sorting a `k`-nearly-sorted array (every item sits <= `k` steps from its sorted slot) in `O(n log k)` using a size-`(k+1)` Min-Heap",
          "Computing streaming Running Median in `O(log n)` per insertion and `O(1)` query",
          "Greedy CPU task scheduling / Dijkstra shortest paths",
          "Finding exact predecessor `max(x < target)` in `O(log n)` time"
        ],
        answer: [0, 1, 2],
        explanation: "Heaps do NOT order subtrees left-to-right like BSTs, so arbitrary predecessor/successor queries take `Theta(n)` worst-case in a heap."
      },
      {
        id: "ds-s17-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binomial Heap Tree Counts",
        syllabusTopic: "Binary Representation of Size N",
        question: "A **Binomial Heap** containing exact `N = 29` elements consists of which collection of Binomial Trees `B_k`?",
        options: [
          "`B_4, B_3, B_2`",
          "`B_4, B_3, B_2, B_0` (`16 + 8 + 4 + 1 = 29`)",
          "`B_5, B_1`",
          "`29` copies of `B_0`"
        ],
        answer: 1,
        explanation: "`29 = 11101_2 = 2^4 + 2^3 + 2^2 + 2^0`, matching set bits (`B_4, B_3, B_2, B_0`)."
      },
      {
        id: "ds-s17-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Insert Bubble-Up Comparison Count",
        syllabusTopic: "Worst-Case Compares in Heap Insert",
        question: "In a Binary Min-Heap currently containing `n = 1000` elements, inserting a brand-new element smaller than the current root bubbles up through how many parent comparisons before settling at index `0`?",
        answer: 9,
        explanation: "The newly added `1001`-st element (`1`-indexed `1001`) lies at depth `floor(log2(1001)) = 9`, requiring strictly `9` parent comparisons upward to reach root `1`."
      },
      {
        id: "ds-s17-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Min-Max Double-Ended Priority Queue",
        syllabusTopic: "O(1) Both Min & Max Access",
        question: "Which heap-array variant stores elements in a single Complete Binary Tree array while enabling BOTH `findMin()` AND `findMax()` in `O(1)` and deletion of either in `O(log n)`?",
        options: [
          "Standard Max-Heap",
          "**Min-Max Heap** (nodes at even depths `<=` descendants; odd depths `>=` descendants)",
          "Symmetric Linked List",
          "Skewed Binary Tree"
        ],
        answer: 1,
        explanation: "A Min-Max Heap keeps global min at root (depth 0) and global max among root's `<= 2` children (depth 1), supporting both extrema in `O(1)`."
      },
      {
        id: "ds-s17-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Range of Heap Sizes for Binomial Heap",
        syllabusTopic: "Number of Trees in N=43",
        question: "How many distinct Binomial Trees (`B_k`) exist inside a Binomial Heap storing `N = 43` keys?",
        answer: 4,
        explanation: "`43 = 32 + 8 + 2 + 1 = 101011_2`, which has `4` set bits (`B_5, B_3, B_1, B_0`)."
      },
      {
        id: "ds-s17-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Soft/Lazy Deletion in Binary Heap",
        syllabusTopic: "Stale-Entry Tombstones on Priority Queue",
        question: "In competitive/systems Dijkstra without `pos[v]` (`std::priority_queue`), pushing duplicate `(newDist, v)` pairs and skipping popped entries where `dist > currentBest[v]` increases worst-case heap size to:",
        options: [
          "`O(V)` always",
          "`O(E)` (still yielding `O(E log E) = O(E log V)` total time for connected graphs!)",
          "`O(V^2 log V)`",
          "`O(2^V)`"
        ],
        answer: 1,
        explanation: "Each relaxation of an edge pushes at most 1 pair (`<= E` items in heap), and `O(log E) = O(log V^2) = O(log V)`!"
      },
      {
        id: "ds-s17-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pairing / K-Nearly Sorted Array",
        syllabusTopic: "Heap Size for k-Sorted Array",
        question: "To sort an array of `100` integers where every element starts at most `k = 4` indices away from its final sorted position using a single Min-Heap pass, what MINIMUM fixed capacity must the Min-Heap maintain initially (`k + 1`)?",
        answer: 5,
        explanation: "The smallest element must sit among indices `[0..k] = [0..4]`, requiring `k + 1 = 5` items in the initial Min-Heap."
      },
      {
        id: "ds-s17-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Why Leftist / Skew Heaps Exist",
        syllabusTopic: "Fast Pointer-Based Mergeable Heaps",
        question: "Unlike array-based Binary Heaps (`O(n + m)` merge), **Leftist Trees** and **Skew Heaps** achieve `O(log n)` merge (`meld`) by:",
        options: [
          "Maintaining right-heavy arrays",
          "Keeping the **right spine short** (`npl(left) >= npl(right)` / unconditional swaps along right paths) so merging right spines traverses `O(log n)` nodes",
          "Sorting keys using BST rules",
          "Disallowing deletions"
        ],
        answer: 1,
        explanation: "Shortening the right path length (`O(log n)`) lets two pointer-based heap trees merge along their right spines in `O(log n)`."
      },
      {
        id: "ds-s17-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Binomial Tree B4 Node & Edge Count",
        syllabusTopic: "Structure of Order-k Binomial Tree",
        question: "A single Binomial Tree of order `4` (`B_4`) contains `16` nodes. What is `(degree of root) + (height of tree) + (total edges)` of `B_4`?",
        answer: 23,
        explanation: "In `B_k`: root degree `= k = 4`, tree height `= k = 4`, edges `= 2^k - 1 = 15`. Sum = `4 + 4 + 15 = 23`."
      },
      {
        id: "ds-s17-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Heap Complexity Review",
        syllabusTopic: "Binary, Indexed & Leftist Bounds",
        question: "Which heap complexity statements are TRUE?",
        options: [
          "Building an `n`-element Binary Heap from an unsorted array takes `Theta(n)` time",
          "Extracting ALL `n` items one-by-one from a Binary Heap takes `Theta(n log n)` time total",
          "Extracting only the top `k` smallest elements using a Min-Heap built in-place takes `O(n + k log n)` time",
          "Searching for an arbitrary unsorted key inside a Binary Max-Heap takes `O(log n)` worst-case time"
        ],
        answer: [0, 1, 2],
        explanation: "Binary heaps only guarantee vertical parent-child dominance, so searching for an arbitrary element requires `Theta(n)` worst-case scan."
      }
    ]
  },

  // =========================================================================
  // SET 18: Hashing — Chaining, Linear/Quadratic Probing & Double Hashing
  // =========================================================================
  {
    setIndex: 17,
    title: "Set 18: Hashing — Chaining, Linear/Quadratic Probing & Double Hashing",
    subtitle: "Covers collision resolution, load factor expectations, tombstones, double hashing constraints, Cuckoo hashing, and Bloom filters.",
    checklist: [
      "Separate chaining expected probe bounds `alpha` (unsuccessful) & `1 + alpha/2` (successful)",
      "Open addressing (`alpha < 1`): Linear Clustering vs Quadratic vs Double Hashing (`gcd(h2, m) = 1`)",
      "Tombstone `DELETED` semantics & Cuckoo Hashing / Bloom Filter tradeoffs",
    ],
    traps: [
      "In Double Hashing `h(k, i) = (h1(k) + i * h2(k)) mod m`, `h2(k)` MUST NEVER evaluate to `0` AND must be coprime to `m`!",
      "In Open Addressing deletion, setting a deleted slot back to `EMPTY` breaks searches for keys probed past it — MUST mark `DELETED` (tombstone)!",
    ],
    questions: [
      {
        id: "ds-s18-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expected Unsuccessful Open-Addressing Probes",
        syllabusTopic: "Uniform Hashing Bound 1 / (1 - alpha)",
        question: "An open-addressed hash table of `1000` slots holds `750` keys (`load factor alpha = 0.75`) under ideal Uniform Hashing assumptions. What is the expected number of probes (`1 / (1 - alpha)`) for an **unsuccessful** search?",
        answer: 4,
        explanation: "`E[unsuccessful] = 1 / (1 - 0.75) = 1 / 0.25 = 4` probes."
      },
      {
        id: "ds-s18-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Double Hashing Requirement",
        syllabusTopic: "Avoiding Infinite Probe Loops",
        question: "In Double Hashing `h(k, i) = (h1(k) + i * h2(k)) mod m`, why is it essential that `h2(k)` NEVER evaluates to `0` and satisfies `gcd(h2(k), m) == 1`?",
        options: [
          "To keep keys sorted inside buckets",
          "Because `h2(k) = 0` probes the exact same colliding slot infinitely, and `gcd(h2, m) > 1` restricts probing to only `m / gcd` slots (missing empty slots!)",
          "To force load factor `alpha > 1`",
          "To shrink key integer width"
        ],
        answer: 1,
        explanation: "A non-zero step coprime to `m` guarantees visiting a full permutation of all `m` table indices (`0..m-1`) before repeating."
      },
      {
        id: "ds-s18-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Quadratic Probing Trace",
        syllabusTopic: "Slot Index Calculation mod 11",
        question: "A hash table of size `m = 11` (`0..10`) uses Quadratic Probing `h(k, i) = (k mod 11 + i^2) mod 11` (`i = 0, 1, 2, ...`). Insert keys `10, 22, 31, 4, 15, 28, 17, 88` in order (`10->10, 22->0, 31->9, 4->4, 15%11=4(collide->5), 28%11=6, 17%11=6(collide->7), ...`). At which slot index is the final key `88` stored?",
        answer: 1,
        explanation: "Existing occupied: `10` (`10`), `22` (`0`), `31` (`9`), `4` (`4`), `15` (`4->5`), `28` (`6`), `17` (`6->7`). Now `88 % 11 = 0`: `i=0 -> 0` (taken by `22`); `i=1 -> (0 + 1) % 11 = 1` (free!) -> slot `1`!"
      },
      {
        id: "ds-s18-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Hashing Collision Mechanisms",
        syllabusTopic: "Chaining vs Open Addressing",
        question: "Which comparisons between **Separate Chaining** and **Open Addressing** are TRUE?",
        options: [
          "Separate Chaining works gracefully even when load factor `alpha > 1`, whereas Open Addressing strictly requires `alpha <= 1` (`< 1` practically)",
          "Open Addressing avoids pointer memory overhead (`next`) and achieves better CPU cache locality for small values",
          "Deleting from an Open-Addressed table must insert a `DELETED` tombstone rather than `EMPTY` so search chains stay unbroken",
          "Linear Probing is completely immune to Primary Clustering"
        ],
        answer: [0, 1, 2],
        explanation: "Linear Probing (`+1` step) notably suffers from **Primary Clustering** (long contiguous runs grow disproportionately fast!)."
      },
      {
        id: "ds-s18-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Double Hashing Trace",
        syllabusTopic: "Slot Probe Sequence",
        question: "Given table size `m = 7`, `h1(k) = k mod 7`, and `h2(k) = 1 + (k mod 5)`, where does key `k = 18` first check (`i = 0`) and on collision probe next (`i = 1`, `i = 2`)?",
        options: [
          "`4, 1, 5`",
          "`4, 2, 0`",
          "`4, 5, 6`",
          "`3, 6, 2`"
        ],
        answer: 0,
        explanation: "`h1(18) = 18 % 7 = 4`. `h2(18) = 1 + (18 % 5) = 1 + 3 = 4`. Probes: `i=0 -> 4`, `i=1 -> (4+4)%7 = 1`, `i=2 -> (4+8)%7 = 5` -> `4, 1, 5`!"
      },
      {
        id: "ds-s18-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Separate Chaining Expected Time",
        syllabusTopic: "Successful Search Cost Formula",
        question: "A separate-chaining hash table of `m = 200` buckets holds `n = 800` keys under Uniform Hashing (`alpha = 4`). What is the expected number of keys examined during a **successful** search (`1 + alpha / 2`, ignoring tie constant details)?",
        answer: 3,
        explanation: "With uniform bucket length `alpha = 800 / 200 = 4`, expected probes in successful search = `1 + alpha / 2 = 1 + 2 = 3` (actually `1 + (n-1)/(2m) approx 3`)."
      },
      {
        id: "ds-s18-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Primary vs Secondary Clustering",
        syllabusTopic: "Quadratic Probing Limitation",
        question: "How does **Quadratic Probing** improve on Linear Probing, and what remaining clustering issue persists?",
        options: [
          "Eliminates Primary Clustering cleanly, YET keys sharing the EXACT same initial hash `h1(k)` still follow the identical probe path (**Secondary Clustering**)",
          "Eliminates both Primary and Secondary clustering completely",
          "Replaces modulo with XOR",
          "Allows `alpha > 2`"
        ],
        answer: 0,
        explanation: "Because offset `+ i^2` depends only on `i` and not key `k`, equal `h1` values trace identical offsets (Secondary Clustering); Double Hashing eliminates both."
      },
      {
        id: "ds-s18-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Linear Probing Total Probes",
        syllabusTopic: "Counting Cumulative Probes on Insert",
        question: "Insert `[12, 22, 32, 42, 13]` in order into an empty `m = 10` table (`h(k) = k mod 10`) using Linear Probing. Count 1 probe per slot checked until placing each key. What is the TOTAL number of probes across all `5` insertions?",
        answer: 14,
        explanation: "`12->2` (`1`), `22` (`2,3` -> `2`), `32` (`2,3,4` -> `3`), `42` (`2,3,4,5` -> `4`), and `13` (`3,4,5,6` -> `4` probes!). Total = `1 + 2 + 3 + 4 + 4 = 14`."
      },
      {
        id: "ds-s18-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Quadratic Probing Table Size Condition",
        syllabusTopic: "Guaranteed Slot Reachability",
        question: "With Quadratic Probing `(h(k) + i^2) mod m` (`0 <= i <= (m-1)/2`), when `m` is an odd **prime** and load factor `alpha < 0.5`, how many distinct slots are guaranteed to be reachable?",
        options: [
          "At most 2 slots",
          "Strictly at least `(m + 1) / 2` distinct slots (so any insertion under `alpha < 0.5` is ALWAYS guaranteed to succeed!)",
          "Only `sqrt(m)` slots",
          "Cannot probe past index `m/4`"
        ],
        answer: 1,
        explanation: "By number theory (`i^2 mod p`), the first `(p + 1) / 2` quadratic probes visit `(p + 1) / 2` completely distinct residues when `p` is prime!"
      },
      {
        id: "ds-s18-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Birthday Paradox Hash Collisions",
        syllabusTopic: "Probability Pairs With m Slots",
        question: "Into a hash table of `m = 365` buckets (`uniform` hashing), how many pairs of keys out of `k = 20` inserted keys are possible pairs `(k choose 2)` checked by Birthday Paradox expectation (`20*19/2`)?",
        answer: 190,
        explanation: "`C(20, 2) = 20 * 19 / 2 = 190` pairs (`E[collisions] = 190 / 365 approx 0.52`)."
      },
      {
        id: "ds-s18-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Modern Hashing Variants",
        syllabusTopic: "Bloom Filters, Cuckoo & Universal Hashing",
        question: "Which advanced hashing statements are TRUE?",
        options: [
          "A **Bloom Filter** NEVER produces False Negatives (if bit is 0, element is definitely absent), though it CAN produce False Positives",
          "**Cuckoo Hashing** achieves `O(1)` **worst-case** lookup time by checking just 2 deterministic table positions `h1(x)` and `h2(x)`",
          "**Universal Hashing** chooses the hash function at random from a family `H` so no adversary can craft an `O(n)` worst-case collision input ahead of time",
          "Deleting an item from a standard binary Bloom Filter simply clears its `k` bit positions to `0` safely"
        ],
        answer: [0, 1, 2],
        explanation: "Clearing bits in a standard Bloom filter corrupts overlapping other items sharing those bits, breaking zero-false-negatives (requires Counting Bloom Filter)."
      },
      {
        id: "ds-s18-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Linear Probing Deletion Without Rehash",
        syllabusTopic: "Backward Shift vs Tombstone",
        question: "In Linear Probing, excessive `DELETED` tombstones degrade search speed back to `O(n)` even when live `alpha` is low. Besides periodic rehashing, which operation reclaims deleted holes safely without tombstones?",
        options: [
          "Setting slot directly to `NULL` only",
          "Scanning forward and shifting subsequent cluster elements backward whenever their home hash lies cyclic-before the empty hole",
          "Reversing the hash table",
          "Replacing slot with `-1` integer value"
        ],
        answer: 1,
        explanation: "Knuth's deletion shifts back elements whose ideal slot `<= hole` (modulo wraparound), preserving search invariants with zero tombstones."
      },
      {
        id: "ds-s18-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Longest Chain Expectation",
        syllabusTopic: "Dividing Keys by Prime m",
        question: "Keys `{10, 21, 32, 43, 54, 15, 26}` are inserted via Separate Chaining into `m = 11` buckets using `h(k) = k mod 11`. What is the length of the LONGEST linked-list chain in the table?",
        answer: 5,
        explanation: "`10, 21, 32, 43, 54` all leave remainder `10` mod `11` (`5` items in bucket `10`), while `15, 26` hash to `4` (`2` items). Longest chain length = `5`."
      },
      {
        id: "ds-s18-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Amortized Dynamic Hash Rehashing",
        syllabusTopic: "Why Rehashing Keeps O(1) Insert",
        question: "When an open-addressed hash table doubles its capacity (`m -> 2m`) and rehashes all `n` entries whenever load factor exceeds `0.75`, insertion achieves:",
        options: [
          "`O(1)` worst-case time per insertion",
          "`O(1)` amortized time (`O(n)` single worst-case rehash)",
          "`O(log n)` amortized time",
          "`O(n)` amortized time"
        ],
        answer: 1,
        explanation: "Doubling intervals space `Omega(m)` cheap `O(1)` inserts between `O(m)` rehashes -> `O(1)` amortized!"
      },
      {
        id: "ds-s18-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hash Collision Pairs Under Given Buckets",
        syllabusTopic: "Counting Pairs Colliding in Exact Partition",
        question: "A hash table of `4` buckets ends up containing bucket sizes `[3, 1, 2, 0]` (`6` total keys). How many unordered pairs of keys `{x, y}` collided (landed in the same bucket)?",
        answer: 4,
        explanation: "Collision pairs per bucket: `C(3, 2) + C(1, 2) + C(2, 2) + C(0, 2) = 3 + 0 + 1 + 0 = 4` colliding pairs."
      },
      {
        id: "ds-s18-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE String Polynomial Rolling Hash",
        syllabusTopic: "Anagram Weakness of ASCII Sum",
        question: "Why is summing raw ASCII codes `sum(s[i]) mod m` a poor string hash function compared to polynomial rolling hash `(sum s[i] * p^i) mod m`?",
        options: [
          "ASCII sum runs in `O(n^2)`",
          "ASCII sum ignores character positions, causing ALL anagrams (`\"listen\"`, `\"silent\"`, `\"enlist\"`) to collide identically",
          "ASCII codes exceed 64 bits",
          "Rolling hash cannot compute mod `m`"
        ],
        answer: 1,
        explanation: "Addition commutes, so anagrams collide 100% under unweighted sum; multiplying by prime powers `p^i` makes hash order-sensitive."
      },
      {
        id: "ds-s18-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Consistent Hashing Virtual Nodes",
        syllabusTopic: "Keys Remapped When Adding Server",
        question: "In **Consistent Hashing** around a ring of `K = 1000` keys shared evenly across `4` servers (`250` keys/server), a 5th server joins uniformly. Approximately how many keys move (`K / N_new`) instead of `~1000` under naive `hash(k) % N`?",
        answer: 200,
        explanation: "Consistent hashing relocates only keys assigned to the new server (`1000 / 5 = 200` keys) rather than reshuffling the entire ring."
      },
      {
        id: "ds-s18-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Good Choice of Table Size m",
        syllabusTopic: "Why Prime m Beats Power-of-2",
        question: "Why does `h(k) = k mod m` commonly prefer `m` to be a **prime number** far from powers of `2` instead of `m = 2^r`?",
        options: [
          "Division by prime is faster in hardware",
          "`k mod 2^r` discards all upper bits and hashes strictly on the lowest `r` bits (catastrophic if keys share alignments/suffixes like `4`-byte pointers or even numbers!), whereas prime `m` mixes all bits",
          "Powers of 2 break linear probing",
          "Primes double bucket storage"
        ],
        answer: 1,
        explanation: "`k mod 2^r` only inspects the low `r` bits (`0b...00` for aligned pointers skips 75% of buckets!). Prime moduli depend on every bit of `k`."
      },
      {
        id: "ds-s18-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Open Addressing Empty Slots Left",
        syllabusTopic: "Max Capacity Before Rehash at 0.75",
        question: "A dynamic open-addressed hash table of `m = 128` slots triggers resizing immediately when inserting pushes load factor strictly above `0.75` (`> 75%`). What is the MAXIMUM number of keys it holds BEFORE needing a resize (`floor(0.75 * 128)`)?",
        answer: 96,
        explanation: "`0.75 * 128 = 96` keys (`96 / 128 = 0.75`). The 97th key pushes `alpha > 0.75` and triggers doubling."
      },
      {
        id: "ds-s18-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Hashing Theorems & Security",
        syllabusTopic: "Load Factor, Cryptographic & Tombstones",
        question: "Which hashing statements are TRUE?",
        options: [
          "Universal hashing achieves `O(1)` expected lookup even under adversarial input keys",
          "Ignoring deleted tombstones when calling `INSERT` (never overwriting `DELETED`) causes premature table full failures even when live load is near `0`",
          "Perfect hashing builds a static dictionary with `O(1)` worst-case lookup and `O(n)` space using two levels of hash tables",
          "Separate chaining can NEVER exceed `O(1)` worst-case chain length for any non-adversarial key set"
        ],
        answer: [0, 1, 2],
        explanation: "By balls-into-bins bounds, `n` random insertions into `n` buckets still produces maximum chain length `Theta(log n / log log n)` (and `Theta(n)` worst-case if collisions align)."
      }
    ]
  },

  // =========================================================================
  // SET 19: Graph Representations (Matrix, Adj List) & BFS/DFS Trees
  // =========================================================================
  {
    setIndex: 18,
    title: "Set 19: Graph Representations, BFS/DFS Trees, Cycles & Bridges",
    subtitle: "Covers directed/undirected edge classifications (Tree/Back/Forward/Cross), bipartite BFS, Kosaraju SCCs, and Tarjan bridges.",
    checklist: [
      "Adjacency Matrix vs Adjacency List vs CSR edge-iteration costs",
      "Undirected DFS (Tree + Back ONLY) vs Directed DFS (Back edge <=> Cycle)",
      "BFS Bipartite test (no odd cycles), Tarjan `low[]` bridges & Topological Sort",
    ],
    traps: [
      "An UNDIRECTED graph DFS tree NEVER contains Forward or Cross edges — ONLY Tree and Back edges!",
      "Finding in-degree of vertex `u` in an Adjacency Matrix takes `O(V)`, vs `O(V + E)` in an out-edge-only Adjacency List!",
    ],
    questions: [
      {
        id: "ds-s19-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DFS Edge Types Undirected vs Directed",
        syllabusTopic: "Absent Edge Categories in Undirected DFS",
        question: "When running Depth-First Search (DFS) on a simple **undirected** graph, which types of edges can NEVER appear in the DFS spanning forest?",
        options: [
          "Tree edges and Back edges",
          "Forward edges and Cross edges",
          "Back edges only",
          "Tree edges only"
        ],
        answer: 1,
        explanation: "Because edges are bidirectional, any edge connecting two non-ancestor subtrees (cross) or to an already-visited descendant (forward) would have been explored first from the earlier-finished endpoint as a Back edge from the descendant!"
      },
      {
        id: "ds-s19-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Forest Component Bounds",
        syllabusTopic: "Min vs Max Connected Components",
        question: "An undirected simple graph `G` has `V = 20` vertices and `E = 15` edges. Compute `(MAX_components - MIN_components)` where `MIN` and `MAX` are the smallest and largest possible numbers of connected components in `G`:",
        answer: 10,
        explanation: "Minimum components (`acyclic/maximally spread`): `V - E = 20 - 15 = 5` (tree/forest). Maximum components (pack all `15` edges into smallest clique `C(6, 2) = 15`): `1` `K_6` component + `14` isolated vertices = `15` components! `15 - 5 = 10`."
      },
      {
        id: "ds-s19-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Directed Acyclic Edge Count",
        syllabusTopic: "Max Edges Without Cycle (DAG)",
        question: "What is the **MAXIMUM** number of directed edges in a simple Directed Acyclic Graph (DAG) on `V = 10` vertices (with zero self-loops or parallel edges)?",
        answer: 45,
        explanation: "Order vertices `1..10` topologically and orient every unordered pair `(i < j)` forward `i -> j`: `C(10, 2) = 10 * 9 / 2 = 45` edges!"
      },
      {
        id: "ds-s19-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Graph Traversal Properties",
        syllabusTopic: "BFS, DFS & Bipartite Testing",
        question: "Which BFS/DFS structural theorems are TRUE?",
        options: [
          "A directed graph contains a directed cycle IF AND ONLY IF a DFS produces at least one Back edge (to a currently GRAY active ancestor)",
          "An undirected graph is Bipartite IF AND ONLY IF it contains NO odd-length cycle (detectable in `O(V + E)` via 2-color BFS)",
          "In a simple connected undirected graph of `V` vertices, BFS visits every vertex and tree edge (`V - 1`) in `O(V + E)` using an Adjacency List",
          "Reversing finishing times of DFS works for Topological Sorting EVEN when the directed graph contains cycles"
        ],
        answer: [0, 1, 2],
        explanation: "Topological order does NOT exist for any directed graph containing a cycle."
      },
      {
        id: "ds-s19-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Articulation Point & Bridge Rule",
        syllabusTopic: "Tarjan low[] vs disc[] Condition",
        question: "During undirected DFS (`disc[u]` = discovery time, `low[v]` = earliest `disc` reachable from `v`'s subtree via <= 1 back edge), a DFS tree edge `(u, v)` is a **Bridge** (cut-edge) if and only if:",
        options: [
          "`low[v] >= disc[u]`",
          "`low[v] > disc[u]`",
          "`low[v] < disc[u]`",
          "`disc[v] == low[u]`"
        ],
        answer: 1,
        explanation: "`low[v] > disc[u]` means NO node inside `v`'s entire subtree has a back edge reaching `u` OR any ancestor above `u`, so cutting `(u, v)` disconnects `v`'s subtree! (Note `>=` detects Articulation Points, NOT strictly Bridges because `== disc[u]` still connects back to `u`!)."
      },
      {
        id: "ds-s19-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adj List Space in Undirected Graph",
        syllabusTopic: "Counting Total List Nodes",
        question: "An undirected simple graph with `V = 12` vertices and `E = 25` edges is stored in an Adjacency List (`12` head pointers + linked list edge nodes, where each undirected edge creates 2 half-edge nodes). How many linked-list edge nodes are allocated total?",
        answer: 50,
        explanation: "Undirected handshaking stores `2 * |E| = 2 * 25 = 50` adjacency-list entries."
      },
      {
        id: "ds-s19-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE In-Degree Complexity Contrast",
        syllabusTopic: "Adjacency Matrix vs Out-Edge Adj List",
        question: "For a directed graph `(V, E)` where ONLY outgoing neighbors are stored in an Adjacency List vs a `V x V` Adjacency Matrix, computing the **in-degree** of a SINGLE given vertex `x` takes `(Adj Matrix, Out-Adj List)` time:",
        options: [
          "`(O(1), O(1))`",
          "`(O(V), O(V + E))`",
          "`(O(V^2), O(E))`",
          "`(O(V), O(deg_out(x)))`"
        ],
        answer: 1,
        explanation: "Matrix checks the single column `x` (`O(V)` rows); an out-only Adjacency List must scan ALL `V` vertices and `E` edges (`O(V + E)`) to count occurrences of `x`."
      },
      {
        id: "ds-s19-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DFS Discovery & Finish Intervals",
        syllabusTopic: "Parenthesis Theorem Subtree Size",
        question: "During DFS on a directed graph, vertex `u` has `[disc[u], finish[u]] = [3, 14]`. How many nodes belong to the DFS subtree rooted at `u` (including `u` itself)?",
        answer: 6,
        explanation: "Each node enters once (`+1`) and finishes once (`+1`), spanning `(finish - disc + 1) / 2 = (14 - 3 + 1) / 2 = 12 / 2 = 6` vertices!"
      },
      {
        id: "ds-s19-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Kosaraju SCC Second Pass",
        syllabusTopic: "Why Transpose Graph G^T",
        question: "In Kosaraju's `O(V + E)` Strongly Connected Components (SCC) algorithm, after running Pass 1 DFS on `G` to sort vertices by decreasing `finish` time, why does Pass 2 run DFS on the **transpose graph `G^T`** instead of `G`?",
        options: [
          "To count bipartite cycles",
          "The highest finish-time vertex lies in a source SCC of `G` (a **sink SCC in `G^T`**), ensuring DFS on `G^T` traps itself cleanly inside that single SCC without spilling out",
          "Reversing edges shrinks adjacency list memory",
          "`G^T` removes all self-loops"
        ],
        answer: 1,
        explanation: "Because `finish` order reverses the condensation DAG, running DFS on `G^T` isolates sink components of `G^T` cleanly one SCC at a time!"
      },
      {
        id: "ds-s19-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Kahn's Topological Sort Trace",
        syllabusTopic: "Smallest-ID Tie Break Selection",
        question: "A 5-vertex DAG (`1..5`) has directed edges `{1->3, 2->3, 3->4, 3->5, 4->5}`. Run Kahn's BFS topological sort always picking the **smallest-numbered** zero-indegree vertex next. What 5-digit sequence (`v1 v2 v3 v4 v5`) is emitted?",
        answer: 12345,
        explanation: "Initially indegree=0: `{1, 2}` -> pick `1`, pick `2`; now `3` drops to 0 -> pick `3`; `4` drops to 0 (`5` still has indegree 1 from `4`) -> pick `4`; pick `5` -> `12345`."
      },
      {
        id: "ds-s19-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Matrix Powers & Connectivity",
        syllabusTopic: "A^k Entries and Universal Sink",
        question: "Let `A` be the `V x V` boolean/0-1 adjacency matrix of a directed graph `G`. Which properties are TRUE?",
        options: [
          "Entry `(i, j)` of `A^k` counts the exact number of walks of length `k` from vertex `i` to vertex `j`",
          "A **Universal Sink** (`in-degree = V - 1`, `out-degree = 0`) can be detected from `A` in `O(V)` time without scanning all `V^2` entries",
          "For an undirected graph, `A` is always symmetric (`A = A^T`)",
          "Finding a Universal Sink from `A` strictly requires `Omega(V^2)` time"
        ],
        answer: [0, 1, 2],
        explanation: "Eliminating row `i` if `A[i][j] == 1` or col `j` if `A[i][j] == 0` walks 1 step right/down per probe (`2V` checks) + `2V` verification -> `O(V)` time!"
      },
      {
        id: "ds-s19-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cross-Edge Level Property in BFS",
        syllabusTopic: "Undirected vs Directed BFS Levels",
        question: "For any undirected graph explored via BFS from source `s`, every non-tree edge `(u, v)` connects vertices whose BFS distances satisfy:",
        options: [
          "`dist[u] == dist[v]` ALWAYS",
          "`|dist[u] - dist[v]| <= 1` (`0` or `1` difference; edge at same depth or 1 adjacent level)",
          "`|dist[u] - dist[v]| >= 2`",
          "Can differ arbitrarily"
        ],
        answer: 1,
        explanation: "If `u` was popped first (`dist[u]`), `v` is discovered at `dist <= dist[u] + 1`, bounding any undirected edge across levels by at most `1`."
      },
      {
        id: "ds-s19-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Disconnected Complete Components",
        syllabusTopic: "Maximum Edges in Disconnected Graph",
        question: "What is the **MAXIMUM** possible number of edges in a simple **disconnected** undirected graph on `V = 12` vertices?",
        answer: 55,
        explanation: "Splitting into `K_{V-1}` and 1 isolated vertex maximizes edges without connecting: `C(11, 2) = 11 * 10 / 2 = 55` edges!"
      },
      {
        id: "ds-s19-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Longest Path in a DAG",
        syllabusTopic: "O(V + E) Relaxation Order",
        question: "Unlike general graphs (NP-Hard), finding the **Longest Directed Path** in a weighted Directed Acyclic Graph (DAG) takes `O(V + E)` time by:",
        options: [
          "Running Dijkstra with negated weights directly",
          "Processing vertices in **Topological Order** and relaxing outgoing edges (`max`) in one pass",
          "Running Kruskal's MST",
          "Squaring the adjacency matrix"
        ],
        answer: 1,
        explanation: "Topological DP evaluates predecessors before successors, solving shortest OR longest paths cleanly even with negative weights in `O(V + E)`!"
      },
      {
        id: "ds-s19-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Complete Bipartite Graph Edges",
        syllabusTopic: "K_{6, 9} Degree Sum",
        question: "In the complete bipartite graph `K_{6, 9}` (`6 + 9 = 15` vertices), what is the sum of degrees of ALL `15` vertices?",
        answer: 108,
        explanation: "Number of edges `|E| = 6 * 9 = 54`. By Handshaking Lemma, sum of all degrees = `2 * |E| = 2 * 54 = 108`."
      },
      {
        id: "ds-s19-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cycle Check in Undirected vs Directed",
        syllabusTopic: "Why 'Parent Skip' Fails in Directed",
        question: "While DFS detects an undirected cycle by checking any `neighbor != parent` that is visited, why does this simple rule **FAIL** (`false positive`) on a Directed Acyclic Graph like `1 -> 2, 1 -> 3, 2 -> 3`?",
        options: [
          "Forward/Cross edges hit an already-finished (`BLACK`) vertex `3` that is NOT on the active recursion stack (`GRAY`), falsely looking cyclic unless you track 3 colors",
          "Directed graphs lack `parent` pointers",
          "DFS skips vertex `3`",
          "DAGs always contain self-loops"
        ],
        answer: 0,
        explanation: "Visiting a `BLACK` (finished) node in a DAG (`2 -> 3` after `1 -> 3` finished) is a Cross/Forward edge — ONLY hitting a `GRAY` active ancestor indicates a directed cycle!"
      },
      {
        id: "ds-s19-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Spanning Trees in Tree vs K4",
        syllabusTopic: "Cayley's Formula n^(n-2)",
        question: "Using Cayley's formula, how many distinct **labeled spanning trees** exist in the complete graph `K_5` (`5` vertices)?",
        answer: 125,
        explanation: "By Cayley's Theorem, `K_n` has `n^(n - 2)` labeled spanning trees: `5^(5 - 2) = 5^3 = 125`."
      },
      {
        id: "ds-s19-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sparse vs Dense Storage Selection",
        syllabusTopic: "Dense m ~ V^2 Matrix Preference",
        question: "For a dense graph with `V = 1000` vertices and `E = 450,000` undirected edges storing `1`-bit unweighted connectivity, which structure uses LESS memory?",
        options: [
          "Adjacency List (`2 * 450,000` 64-bit node structs ~ `14.4 MB`)",
          "Packed bitset Adjacency Matrix (`1000 * 1000` bits ~ `125 KB`, or byte matrix `1 MB`) with `O(1)` edge queries",
          "Edge-list arrays of tuples taking `30 MB`",
          "They use identical memory"
        ],
        answer: 1,
        explanation: "On dense graphs (`|E| = Theta(V^2)`), a compact bit/byte Adjacency Matrix beats pointer-heavy linked lists by an order of magnitude!"
      },
      {
        id: "ds-s19-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Condensing SCC DAG",
        syllabusTopic: "Number of SCCs in Weak Chain of Cycles",
        question: "Directed graph `G` consists of two disjoint directed 3-cycles (`1->2->3->1` and `4->5->6->4`) linked by TWO directed edges (`3->4` and `2->5`). How many Strongly Connected Components (SCCs) does `G` contain?",
        answer: 2,
        explanation: "All bridges go strictly from `{1,2,3}` to `{4,5,6}` with ZERO edges returning from `{4,5,6}` back to `{1,2,3}` -> exact `2` SCCs."
      },
      {
        id: "ds-s19-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Graph Algorithms & DS Summary",
        syllabusTopic: "Shortest Path, SCC & Bipartite Links",
        question: "Which graph data-structure & traversal invariants are TRUE?",
        options: [
          "Every tree on `V >= 2` vertices is Bipartite (2-colorable) and contains zero cycles",
          "DFS produces a Spanning Forest of an undirected graph in `O(V + E)` time",
          "Topological Sort exists for a directed graph iff it is a DAG",
          "BFS guarantees finding shortest weighted paths even when edge weights vary arbitrarily positive"
        ],
        answer: [0, 1, 2],
        explanation: "Standard BFS finds shortest **unweighted** hop-count paths; arbitrary positive weights require Dijkstra."
      }
    ]
  },

  // =========================================================================
  // SET 20: Disjoint-Set (Union-Find), Tries & Full GATE DS Mock
  // =========================================================================
  {
    setIndex: 19,
    title: "Set 20: Disjoint-Set (Union-Find), Tries & Full GATE DS Mock",
    subtitle: "Covers Union by Rank + Path Compression, Prefix Tries vs Radix Trees, Segment/Fenwick Trees, and full-syllabus DS synthesis.",
    checklist: [
      "Disjoint-Set `O(alpha(n))` with Path Compression + Union by Rank/Size",
      "Prefix Trie vs Compact Radix (Patricia) Tree space-time bounds",
      "Segment Trees (`4N`), Fenwick BIT (`i & -i`), and full DS cross-topic problems",
    ],
    traps: [
      "Path compression ONLY alters `parent[]` during `find()`, flattening traversed chains to point straight to the representative root.",
      "With Union-by-Rank ALONE (no path compression), height is strictly bounded at `<= floor(log2 n)` (`O(log n)` worst-case).",
    ],
    questions: [
      {
        id: "ds-s20-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Union by Size Trace",
        syllabusTopic: "Negative-Size Parent Array",
        question: "Disjoint-Set uses negative values in `parent[1..8]` to track `-size` of roots (`parent[i] = -1` initially). Union by Size attaches the smaller tree's root under the larger tree's root (ties attach higher-numbered root under lower-numbered root). Execute: `Union(1,2)`, `Union(3,4)`, `Union(5,6)`, `Union(1,3)`, `Union(5,7)`, `Union(1,5)`. What is `-parent[find(7)]` (size of merged component) AND `find(7)` -> enter `find(7) * 10 + size`?",
        answer: 17,
        explanation: "`U(1,2)`->root `1`(size 2); `U(3,4)`->root `3`(2); `U(5,6)`->root `5`(2); `U(1,3)`->tie attaches `3->1` (root `1`, size 4); `U(5,7)`->root `5`(3); `U(1,5)`->`size(1)=4 > size(5)=3`, attaches `5->1` (root `1`, size `4 + 3 = 7`!). Thus `find(7) = 1`, `size = 7` -> `1*10 + 7 = 17`!"
      },
      {
        id: "ds-s20-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DSU Path Compression Proof",
        syllabusTopic: "Single-Optimization vs Combined Complexity",
        question: "Compare (I) **Union by Rank alone** vs (II) **Union by Rank + Path Compression** over `m` operations on `n` elements (`m >= n`):",
        options: [
          "(I) takes `O(m log n)`, while (II) drops to `O(m * alpha(n))` (`~O(m)` practically)",
          "Both take `Theta(m n)` worst-case",
          "(II) drops `find` to `O(1)` strictly worst-case",
          "Path compression maintains exact true tree heights in `rank[]`"
        ],
        answer: 0,
        explanation: "`alpha(n) <= 4` for all universe-scale inputs (`n <= 10^80`), whereas Union-by-Rank alone builds height up to `log2 n`."
      },
      {
        id: "ds-s20-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Prefix Trie Node Count",
        syllabusTopic: "Counting Shared Prefix Nodes",
        question: "Insert the 5 strings `{\"cat\", \"car\", \"card\", \"dog\", \"dot\"}` into an initially empty Prefix Trie (counting the root node plus 1 node per shared character step). How many TOTAL nodes exist in the Trie?",
        answer: 10,
        explanation: "Root (1) + `c -> a -> {t, r -> d}` (`5` nodes) + `d -> o -> {g, t}` (`4` nodes) = `1 + 5 + 4 = 10` nodes."
      },
      {
        id: "ds-s20-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Segment Tree & Fenwick BIT",
        syllabusTopic: "Range Query Data Structures",
        question: "Which statements about **Fenwick Trees (BIT)** and **Segment Trees** on an `N`-element array are TRUE?",
        options: [
          "A Fenwick Tree uses exact `N` (1-indexed `1..N`) extra ints and handles point-update + prefix-sum in `O(log N)` using `i += (i & -i)` and `i -= (i & -i)`",
          "A Segment Tree handles general associative range queries (like `range min/max/gcd`) in `O(log N)` using `<= 4N` array size, which a plain prefix-XOR Fenwick Tree CANNOT invert directly",
          "Iterative Segment Tree build from raw leaves runs in `Theta(N)` bottom-up",
          "Updating a single leaf element in a Segment Tree modifies `Theta(N)` internal nodes"
        ],
        answer: [0, 1, 2],
        explanation: "A single point update updates only 1 ancestor per tree level -> `O(log N)` internal nodes, NOT `Theta(N)`."
      },
      {
        id: "ds-s20-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Compressed Trie (Radix Tree)",
        syllabusTopic: "Edge Compression String Storage",
        question: "How does a **Compressed Trie (Radix / Patricia Tree)** eliminate long sparse memory chains found in standard Tries?",
        options: [
          "Hashes characters into integers",
          "Merges every non-branching 1-child path of characters into a single multi-character edge substring, bounding total internal nodes to `<= k - 1` for `k` keys",
          "Replaces pointers with DFS stacks",
          "Limits string length to 8"
        ],
        answer: 1,
        explanation: "Collapsing unary paths bounds total internal branching nodes strictly by number of strings (`< k`), independent of string lengths!"
      },
      {
        id: "ds-s20-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Union-By-Rank Maximum Height",
        syllabusTopic: "Exact Binomial-Style Tree Rank",
        question: "Under Union-by-Rank WITHOUT Path Compression on `64` elements (`rank = 0` initially), what is the MAXIMUM rank (height) any tree root can ever achieve?",
        answer: 6,
        explanation: "A tree of rank `r` contains at least `2^r` nodes -> for `N = 64`, `r <= floor(log2(64)) = 6`."
      },
      {
        id: "ds-s20-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Fenwick BIT Parent Step",
        syllabusTopic: "Isolating Lowest Set Bit Step",
        question: "In a `1`-indexed Fenwick Tree (Binary Indexed Tree), to **query prefix sum `1..13` (`13 = 1101_2`)**, you sum `BIT[i]` stepping `i -= (i & -i)`. Which indices `i` are visited in sequence?",
        options: [
          "`13 -> 12 -> 8 -> STOP` (`0`)",
          "`13 -> 14 -> 16 -> STOP`",
          "`13 -> 11 -> 7 -> STOP`",
          "`13 -> 6 -> 3 -> 1`"
        ],
        answer: 0,
        explanation: "`13` (`1101`) clears LSB `1` -> `12` (`1100`), clears `4` -> `8` (`1000`), clears `8` -> `0` (`3` additions!)."
      },
      {
        id: "ds-s20-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Kruskal Cycle Detection via DSU",
        syllabusTopic: "Edges Rejected While Building MST",
        question: "Run Kruskal's MST on a connected graph of `V = 15` vertices and `E = 42` edges using Union-Find. How many candidate edges are **rejected** because `find(u) == find(v)` (or skipped remaining after finishing the `V - 1` tree edges)?",
        answer: 28,
        explanation: "An MST selects exact `V - 1 = 14` edges, leaving `42 - 14 = 28` non-MST edges rejected/unneeded."
      },
      {
        id: "ds-s20-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock: Trie vs Balanced BST Lookup",
        syllabusTopic: "Key Length L vs Dictionary N",
        question: "Searching a string of length `L` across a dictionary of `N` strings in a standard Trie (`alphabet sigma = 26`) takes worst-case time vs a Red-Black Tree:",
        options: [
          "Trie `O(L)` independent of `N`, vs RBT `O(L log N)` (since string comparison costs `O(L)` per node!)",
          "Trie `O(N log L)`, vs RBT `O(log N)`",
          "Trie `O(log L)`, vs RBT `O(L)`",
          "Both take `O(N)`"
        ],
        answer: 0,
        explanation: "Tries resolve 1 character per hop in `O(L)` (with `O(sigma)` alphabet factor), beating `O(L log N)` string comparisons in balanced trees for huge `N`!"
      },
      {
        id: "ds-s20-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Array Representation Max-Heap + BST Synthesis",
        syllabusTopic: "Number of Leaf + Degree-1 Nodes",
        question: "Insert keys `[15, 8, 22, 4, 12, 18, 25, 2, 10, 14]` into an initially empty BST. Compute `(height of BST) * 10 + (total leaf nodes)` (`root` at height `0`):",
        answer: 35,
        explanation: "Depth 0: `15`; depth 1: `8, 22`; depth 2: `4, 12, 18, 25`; depth 3: `2, 10, 14`. Height = `3`. Leaves = `{2, 10, 14, 18, 25}` (`5` leaves). `3 * 10 + 5 = 35`."
      },
      {
        id: "ds-s20-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock: Complexity Match Across DS",
        syllabusTopic: "Cross-Topic Time Complexity Audit",
        question: "Which **worst-case** time complexity claims are TRUE?",
        options: [
          "Lookup in a Cuckoo Hash Table: `O(1)` worst-case",
          "Search in an `n`-node Red-Black Tree or AVL Tree: `O(log n)` worst-case",
          "Bottom-up `BuildMaxHeap` on `n` elements: `O(n)` worst-case",
          "Hash Map (chaining) `search` on `n` adversarial inputs with fixed `m` buckets: `O(1)` worst-case"
        ],
        answer: [0, 1, 2],
        explanation: "Adversarial collisions force separate chaining into a single length-`n` linked list (`Theta(n)` worst-case)."
      },
      {
        id: "ds-s20-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock: DSU Rank Stability Under Compression",
        syllabusTopic: "Why 'rank' Is Upper Bound Only",
        question: "Why is `rank[root]` in Union-Find called an **upper bound** on subtree height rather than the exact current height when Path Compression is enabled?",
        options: [
          "`rank` doubles on `find()`",
          "Path compression reduces actual node depths by reattaching grandchildren directly to `root` WITHOUT decrementing `rank`",
          "Ranks count edges to leaves strictly",
          "Ranks can become negative on compression"
        ],
        answer: 1,
        explanation: "Recomputing true height after path compression would ruin `O(alpha(n))` speed, so `rank` stays frozen as a monotonic upper bound on height."
      },
      {
        id: "ds-s20-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Segment Tree Internal Nodes",
        syllabusTopic: "Total Nodes for N = 16 Leaf Array",
        question: "An exact power-of-2 array (`N = 16` elements) builds a Segment Tree where leaves store the `16` array items and each internal node aggregates its 2 children. How many **total nodes** exist in this Segment Tree?",
        answer: 31,
        explanation: "Leaves = `16`, internal aggregate nodes = `16 - 1 = 15`. Total = `2*16 - 1 = 31` nodes."
      },
      {
        id: "ds-s20-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock: LRU Cache Data Structures",
        syllabusTopic: "Hash Map + Doubly Linked List Justification",
        question: "What happens if an LRU Cache uses a **Singly** Linked List instead of a **Doubly** Linked List alongside the Hash Map?",
        options: [
          "Still `O(1)` cleanly",
          "Evicting or promoting a middle hit node located by hash lookup degrades from `O(1)` to `O(capacity)` because its predecessor pointer is unknown",
          "Hash map stops working",
          "Queue flips to LIFO"
        ],
        answer: 1,
        explanation: "Without `prev`, unlinking an arbitrary cached node requires traversing from `head` (`O(C)`)."
      },
      {
        id: "ds-s20-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Stack + Queue Hybrid Trace",
        syllabusTopic: "Reversing First K Elements of Queue",
        question: "Queue `Q = [10, 20, 30, 40, 50, 60]` (`front = 10`) reverses its first `k = 4` elements using a Stack (`push 4 items, pop back to Q, then rotate remaining 2 items front-to-back`). What is the sum `(Q[0]*10 + Q[3])` of the resulting queue (`0`-indexed)?",
        answer: 410,
        explanation: "Push `10,20,30,40` -> Q is `[50, 60]`; pop back -> `[50, 60, 40, 30, 20, 10]`; rotate `2` items (`50, 60`) to rear -> final `Q = [40, 30, 20, 10, 50, 60]`. `Q[0] = 40`, `Q[3] = 10`. `40*10 + 10 = 410`!"
      },
      {
        id: "ds-s20-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock: Suffix Tree / Trie Application",
        syllabusTopic: "Pattern Matching in O(M)",
        question: "Building a **Suffix Trie / Suffix Tree** on a fixed text `T` of length `N` enables testing whether ANY pattern `P` of length `M` occurs as a substring in time:",
        options: [
          "`O(N + M)` per query",
          "`O(M)` per query (walking `M` characters from root down the compressed Suffix Tree, independent of `N`!)",
          "`O(N log M)` per query",
          "`O(M^2)` per query"
        ],
        answer: 1,
        explanation: "Every substring of `T` is a prefix of some suffix of `T`, reducing substring search directly to a `O(M)` root-down walk!"
      },
      {
        id: "ds-s20-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Postfix + Tree Height Link",
        syllabusTopic: "Evaluating Tree Depth of RPN",
        question: "Convert Postfix `a b + c d * + e -` into an Expression Tree (where binary operators take two subtrees and `height = 1 + max(hL, hR)`, leaf operand height = `0`). What is the height of the root node (`-`)?",
        answer: 3,
        explanation: "`(a+b)` height 1, `(c*d)` height 1 -> `(a+b)+(c*d)` height `2` -> `(... ) - e` has `1 + max(2, 0) = 3`!"
      },
      {
        id: "ds-s20-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock: Choosing Best Data Structure",
        syllabusTopic: "Requirement-to-Structure Matching",
        question: "Which single data structure supports BOTH **exact point lookup** (`O(log n)` worst-case) AND **`k`-th smallest / range rank queries** (`O(log n)` worst-case) cleanly under dynamic insertions and deletions?",
        options: [
          "Hash Table",
          "Order-Statistic Balanced BST (Red-Black / AVL augmented with subtree `size`)",
          "Binary Max-Heap",
          "Standard Stack"
        ],
        answer: 1,
        explanation: "Hash tables lose order, and heaps cannot answer `k`-th smallest in `O(log n)`; an augmented Order-Statistic RB/AVL tree handles all in `O(log n)`!"
      },
      {
        id: "ds-s20-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock: Disjoint Set Components After Edges",
        syllabusTopic: "Counting Cycles via Union-Find",
        question: "Process `8` undirected edges sequentially on `6` isolated vertices `{1..6}`: `(1,2), (2,3), (1,3), (4,5), (5,6), (4,6), (3,4), (1,6)`. How many edges detect `find(u) == find(v)` (i.e., form a cycle when inspected)?",
        answer: 3,
        explanation: "`(1,3)` closes `{1,2,3}` (cycle #1); `(4,6)` closes `{4,5,6}` (cycle #2); `(3,4)` connects the 2 components cleanly; `(1,6)` closes a cycle across `{1..6}` (cycle #3). Total = `3` cyclic edges."
      },
      {
        id: "ds-s20-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Comprehensive DS Capstone",
        syllabusTopic: "Full Syllabus Verification",
        question: "Which foundational GATE Data Structures invariants hold unconditionally?",
        options: [
          "In ANY non-empty binary tree, leaf count equals degree-2 node count `+ 1` (`n0 = n2 + 1`)",
          "Stack + Queue together can simulate arbitrary BFS/DFS graph traversals in `O(V + E)`",
          "B+ Trees chain all leaf pages sequentially and isolate satellite data pointers to leaves, maximizing internal node branching",
          "Every Complete Binary Tree of `n` nodes is a valid Binary Search Tree"
        ],
        answer: [0, 1, 2],
        explanation: "Heap ordering (`parent >= child`) differs fundamentally from BST ordering (`left < root < right`); completeness never implies BST ordering."
      }
    ]
  }
];
