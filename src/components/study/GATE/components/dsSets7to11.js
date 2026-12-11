// GATE CSE Data Structures Question Sets: Sets 7 to 11 (20 GATE Qs per set = 100 Qs)

export const DS_SETS_7_TO_11 = [
  // =========================================================================
  // SET 7: Stack Applications — Parentheses, Spans, Permutations & 2-Stack Queue
  // =========================================================================
  {
    setIndex: 6,
    title: "Set 7: Stack Applications — Parentheses, Spans & Two-Stack Queues",
    subtitle: "Covers bracket validation depth, Catalan permutation counts, stack/queue simulations, Hanoi call trees, and Undo/Redo state.",
    checklist: [
      "Amortized O(1) Queue using two stacks (`S_in`, `S_out`)",
      "Stack using two queues & Tower of Hanoi call recursion depth",
      "Catalan stack-permutation filtering (`3-1-2` forbidden pattern)",
    ],
    traps: [
      "A single stack can generate `C_n = C(2n,n)/(n+1)` permutations, NOT all `n!` permutations.",
      "Emulating a Stack using 2 Queues makes either `push()` OR `pop()` take `Theta(n)` — NEVER both `O(1)`!",
    ],
    questions: [
      {
        id: "ds-s7-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Catalan Stack Permutations",
        syllabusTopic: "Counting Output Permutations",
        question: "Input numbers `1, 2, 3, 4, 5, 6` arrive in order at a stack. How many distinct `6`-element output permutations CAN be produced?",
        answer: 132,
        explanation: "Catalan number `C_6 = C(12, 6) / 7 = 924 / 7 = 132`."
      },
      {
        id: "ds-s7-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Two-Stack Queue Amortized Proof",
        syllabusTopic: "Potential Analysis of Enqueue/Dequeue",
        question: "When implementing a Queue using `S_in` (`enqueue` pushes onto `S_in`) and `S_out` (`dequeue` transfers `S_in -> S_out` only when `S_out` is empty, then pops `S_out`), why is `dequeue()` `O(1)` **amortized** despite `Theta(n)` worst-case?",
        options: [
          "Each element is pushed to `S_in` once, popped/moved to `S_out` at most once, and popped from `S_out` once (total <= 4 stack ops per element)",
          "`S_in` clears in hardware `O(1)` cycles",
          "`S_out` uses a hash table internally",
          "Transfers occur on every `enqueue()`"
        ],
        answer: 0,
        explanation: "Assigning 2 credits upon `enqueue` pays for its future pop from `S_in` and push to `S_out`, bounding every sequence of `m` ops to `O(m)`."
      },
      {
        id: "ds-s7-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bracket Nesting Depth",
        syllabusTopic: "Peak Depth Calculation",
        question: "What is the MAXIMUM balanced nesting depth of `(()(()))()(())`?",
        answer: 3,
        explanation: "Scanning `(` (+1) and `)` (-1): depths `1, 2, 1, 2, 3, 2, 1, 0, 1, 0, 1, 2, 1, 0` -> maximum depth is `3`."
      },
      {
        id: "ds-s7-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Stack vs Queue Simulation",
        syllabusTopic: "Two-Queue Stack Tradeoffs",
        question: "When simulating a LIFO Stack using ONLY two FIFO Queues `Q1, Q2`, which statements are TRUE?",
        options: [
          "If `push()` is `O(1)` (`enqueue` onto `Q1`), then `pop()` must cycle `n - 1` items to `Q2` taking `Theta(n)` time",
          "If `pop()` is `O(1)`, then `push()` must rotate previous elements behind the newcomer taking `Theta(n)` time",
          "Both `push()` and `pop()` can simultaneously achieve `O(1)` worst-case time using two queues",
          "A single queue of size `n` can rotate `n - 1` elements behind the newly enqueued item to make `pop()` `O(1)`"
        ],
        answer: [0, 1, 3],
        explanation: "At least one of `push` or `pop` must pay `Theta(n)` to invert FIFO into LIFO."
      },
      {
        id: "ds-s7-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Impossible Stack Output",
        syllabusTopic: "3-1-2 Pattern Check",
        question: "Which output sequence CANNOT be produced by pushing `1, 2, 3, 4, 5` in ascending order onto a single stack?",
        options: [
          "`3, 2, 1, 5, 4`",
          "`4, 5, 3, 2, 1`",
          "`4, 2, 3, 5, 1`",
          "`2, 3, 5, 4, 1`"
        ],
        answer: 2,
        explanation: "In `4, 2, 3, 5, 1`, after popping `4`, elements `{1, 2, 3}` are inside the stack with `3` above `2`, so `2` cannot pop before `3` (`4..2..3` pattern)."
      },
      {
        id: "ds-s7-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Tower of Hanoi Moves",
        syllabusTopic: "Explicit Stack Frame Calls",
        question: "Solving Tower of Hanoi for `n = 6` disks executes `H(n) = 2 H(n - 1) + 1` disk moves (`H(1) = 1`). How many disk moves occur in total?",
        answer: 63,
        explanation: "Total moves = `2^6 - 1 = 64 - 1 = 63`."
      },
      {
        id: "ds-s7-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Longest Valid Parentheses",
        syllabusTopic: "Index-Stack Contiguous Span",
        question: "What is the length of the LONGEST contiguous valid (well-formed) bracket substring inside `\")()())((())\"`?",
        options: ["2", "4", "6", "8"],
        answer: 1,
        explanation: "Substring `\"()()\"` at indices `1..4` has length `4`, and `\"(())\"` at indices `7..10` also has length `4`. Unmatched `)` at index `5` and `(` at index `6` prevent joining them -> max length `4`."
      },
      {
        id: "ds-s7-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Asteroid Collision Simulation",
        syllabusTopic: "Left-Right Stack Annihilation",
        question: "Asteroids `[5, 10, -5, 8, -12, 6, 3]` move horizontally (`+` right, `-` left, size = `|val|`). When opposite-moving asteroids collide (`+` meets `-`), the smaller explodes (or both if equal). How many asteroids survive in total after all collisions settle?",
        answer: 3,
        explanation: "`10` destroys `-5` -> stack `[5, 10, 8]`. Incoming `-12` destroys `8`, `10`, and `5`, remaining moving left. `6` and `3` then move right untouched -> `[-12, 6, 3]` (`3` survivors)."
      },
      {
        id: "ds-s7-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Minimum Swaps to Balance",
        syllabusTopic: "Undo/Redo Dual Stack Design",
        question: "A text editor uses an `undo` stack and a `redo` stack. Whenever a user performs an undo followed immediately by typing a **brand-new** character action `X`, what must happen to the `redo` stack?",
        options: [
          "`redo` is pushed onto `undo`",
          "`redo` is cleared (emptied) so timelines stay branching-free",
          "`redo` pops once and discards X",
          "Both stacks swap pointers"
        ],
        answer: 1,
        explanation: "A new edit creates a fresh timeline branch, invalidating previously undone forward states on `redo`."
      },
      {
        id: "ds-s7-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Trapping Rain Water via Stack",
        syllabusTopic: "Elevation Map Bars",
        question: "Given elevation map `[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]` (each bar width `1`), how many TOTAL units of water are trapped using monotonic bounded valleys?",
        answer: 6,
        explanation: "Classic LeetCode/GATE bar problem: trapped water above indices `2 (1), 4 (1), 5 (2), 6 (1), 9 (1)` sums to `1 + 1 + 2 + 1 + 1 = 6`."
      },
      {
        id: "ds-s7-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Two-Stack Queue Operations",
        syllabusTopic: "Correctness & State Inspection",
        question: "Consider Queue `Q` backed by `S_in` and `S_out`. Which statements are TRUE?",
        options: [
          "The current queue size ALWAYS equals `S_in.size() + S_out.size()`",
          "`Q.peek()` reads `S_out.top()` (after transferring `S_in -> S_out` only if `S_out` is empty)",
          "Transferring `S_in` to `S_out` even while `S_out` is NON-empty corrupts FIFO order",
          "`dequeue()` always takes `O(1)` worst-case time"
        ],
        answer: [0, 1, 2],
        explanation: "Dumping `S_in` onto a non-empty `S_out` buries older items underneath newer ones! `dequeue()` is `O(n)` worst-case (`O(1)` amortized)."
      },
      {
        id: "ds-s7-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Next Smaller Element",
        syllabusTopic: "Monotonic Increasing Stack",
        question: "To compute the **Next Smaller Element to the Right** for each entry of `A[0..n-1]` in a single left-to-right `O(n)` pass, what kind of stack must you maintain?",
        options: [
          "Monotonically non-decreasing stack (smallest at bottom, largest on top)",
          "Monotonically decreasing stack",
          "FIFO Circular Queue",
          "Sorted Min-Heap"
        ],
        answer: 0,
        explanation: "Keeping waiting indices in increasing height order lets an incoming smaller value immediately pop and resolve all larger waiting predecessors."
      },
      {
        id: "ds-s7-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adjacent Duplicate Cancellation",
        syllabusTopic: "Recursive String Stack Collapse",
        question: "Repeatedly deleting adjacent equal pairs from `\"abbacaac\"` using a stack (`push` if top != char else `pop`) leaves a final string of what length?",
        answer: 0,
        explanation: "`a`->`ab`->`abb`(pop `b`: `a`)->`aa`(pop `a`: empty)->`c`->`ca`->`caa`(pop `a`: `c`)->`cc`(pop `c`: `\"\"`) -> final length `0`!"
      },
      {
        id: "ds-s7-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decode Bracket Repeat String",
        syllabusTopic: "Nested Pattern Stack Trace",
        question: "Evaluating nested repeat encoding `\"2[a3[b]]\"` using count & string stacks expands to length:",
        options: ["6", "8", "10", "12"],
        answer: 1,
        explanation: "`3[b]` -> `bbb`; `a` + `bbb` -> `abbb` (len 4); `2[abbb]` -> `abbbabbb` (len `8`)."
      },
      {
        id: "ds-s7-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Simplify Unix Path Stack",
        syllabusTopic: "Directory Traversal Normalization",
        question: "Simplifying Unix path `\"/home/user/../docs/./gate/../../etc/./\"` with a segment stack (`\"..\"` pops, `\".\"` skips) leaves how many directory components on the stack (not counting root `/`)?",
        answer: 2,
        explanation: "`home` -> `home,user` -> `home` (`..`) -> `home,docs` -> `.` skip -> `home,docs,gate` -> `..` (`home,docs`) -> `..` (`home`) -> `home,etc` -> `.` skip. Components = `[home, etc]` -> `2`."
      },
      {
        id: "ds-s7-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Maximum Frequency Stack",
        syllabusTopic: "Frequency-Bucket Stack Design",
        question: "A `FreqStack` pops the most frequent element (breaking ties toward most recently pushed) in `O(1)` per `push`/`pop`. Which auxiliary structures achieve `O(1)` worst-case time?",
        options: [
          "Single balanced BST",
          "`freq` Hash Map (`val -> count`) + `group` Hash Map (`count -> Stack`) + `maxFreq` tracker",
          "Unsorted array with linear scan",
          "Priority queue taking `O(log n)`"
        ],
        answer: 1,
        explanation: "Appending each value to `group[freq[val]]` preserves exact recency tie-breaking at every frequency tier in `O(1)`!"
      },
      {
        id: "ds-s7-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Push/Pop Interleave Trace",
        syllabusTopic: "Sum of Popped Elements",
        question: "Push sequence `1, 2, 3, 4, 5` is processed by executing: `push(1), push(2), pop(), push(3), push(4), pop(), pop(), push(5), pop()`. What is `p1*1000 + p2*100 + p3*10 + p4` where `p1..p4` are the 4 popped numbers in order?",
        answer: 2435,
        explanation: "Pops: `2` (p1), then `4` (p2), then `3` (p3), then `5` (p4) -> `2435` (`1` remains on stack)."
      },
      {
        id: "ds-s7-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Iterative DFS Frame",
        syllabusTopic: "Simulated Call Stack Memory",
        question: "Why can recursive DFS throw a StackOverflowError on a `10^6`-node linear chain while iterative DFS using `std::stack` (or heap list) succeeds?",
        options: [
          "Iterative DFS visits fewer vertices",
          "Process OS call stack is capped (~1–8 MB), whereas heap-allocated explicit stack scales up to gigabytes of RAM",
          "Iterative DFS runs in `O(log n)` time",
          "Heap stacks ignore visited[] arrays"
        ],
        answer: 1,
        explanation: "Moving state off the fixed-size thread call stack onto dynamic heap memory handles arbitrarily deep linear chains safely."
      },
      {
        id: "ds-s7-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Remove K Digits Smallest",
        syllabusTopic: "Monotonic Stack Greedy Digit Removal",
        question: "Given numeric string `\"1432219\"`, remove exactly `k = 3` digits while keeping relative order to obtain the SMALLEST possible decimal integer. What integer results?",
        answer: 1219,
        explanation: "Monotonic increasing stack pops `4` (at `3`), `3` (at `2`), `2` (at `1`) — using all `3` removals — leaving `1219`."
      },
      {
        id: "ds-s7-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Multi-Type Bracket Verification",
        syllabusTopic: "(), {}, [] Stack Checker",
        question: "Which bracket strings pass a standard `()`, `{}`, `[]` stack validator?",
        options: [
          "`{[()]}`",
          "`[](){}`",
          "`[(])`",
          "`(([]){})`"
        ],
        answer: [0, 1, 3],
        explanation: "`[(])` attempts to close `[` with `)` while `(` sits beneath `[` (`[` was closed prematurely? Actually `[` pushed, `(` pushed, `]` fails to match top `(`!)."
      }
    ]
  },

  // =========================================================================
  // SET 8: Linear Queues, Circular Queues, Deques & Monotonic Deque
  // =========================================================================
  {
    setIndex: 7,
    title: "Set 8: Linear Queues, Circular Queues, Deques & Monotonic Deques",
    subtitle: "Covers circular modulo arithmetic, queue size formulas, input/output-restricted deques, and O(n) sliding-window extrema.",
    checklist: [
      "Circular array queue `front`, `rear`, capacity `N` vs `N - 1` modulo arithmetic",
      "Double-Ended Queue (Deque) variants and realizable output permutations",
      "Monotonic Deque O(n) sliding window maximum/minimum",
    ],
    traps: [
      "In an `N`-slot circular queue with `rear` and `front` (`(rear+1)%N == front`), total stored count is `(rear - front + N) % N`.",
      "An Output-Restricted Deque (insert both ends, delete front only) can produce MORE permutations than a Stack AND more than a Queue!",
    ],
    questions: [
      {
        id: "ds-s8-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Circular Queue Occupancy",
        syllabusTopic: "Modulo Count Formula",
        question: "A circular queue array of size `N = 16` (`0..15`, 1 empty sentinel slot) currently has `front = 11` and `rear = 4` (where `front` points to the slot BEFORE first item, and `rear` points AT last item). How many elements are currently stored?",
        answer: 9,
        explanation: "`count = (rear - front + N) % N = (4 - 11 + 16) % 16 = 9` elements (indices `12,13,14,15,0,1,2,3,4`)."
      },
      {
        id: "ds-s8-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Linear Queue Flaw",
        syllabusTopic: "False Overflow Anomaly",
        question: "Why does a naive non-circular array queue (`front++, rear++`) fail in practice even after dequeuing early items?",
        options: [
          "Dequeuing takes `O(n)` to shift",
          "Once `rear == MAX - 1`, `enqueue()` reports Queue Full even though freed slots `[0..front]` sit idle at the front",
          "Pointers wrap into negative RAM",
          "FIFO order flips to LIFO"
        ],
        answer: 1,
        explanation: "Rightward drift exhausts indices `0..MAX-1` permanently unless either `O(n)` shifting or circular modulo wraparound is used."
      },
      {
        id: "ds-s8-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sliding Window Maximum Sum",
        syllabusTopic: "Monotonic Decreasing Deque Trace",
        question: "Using a sliding window of size `k = 3` across `A = [1, 3, -1, -3, 5, 3, 6, 7]`, compute `max(window)` at every position (`6` windows total). What is the SUM of all `6` window maximums?",
        answer: 29,
        explanation: "Windows maxes: `[1,3,-1]->3`, `[3,-1,-3]->3`, `[-1,-3,5]->5`, `[-3,5,3]->5`, `[5,3,6]->6`, `[3,6,7]->7`. Sum = `3 + 3 + 5 + 5 + 6 + 7 = 29`."
      },
      {
        id: "ds-s8-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Deque Variants & Uses",
        syllabusTopic: "Input vs Output Restricted Deque",
        question: "Which statements about Double-Ended Queues (Deques) are TRUE?",
        options: [
          "A Deque implemented with a Doubly Linked List supports push/pop at BOTH front and back in `O(1)` time",
          "An Input-Restricted Deque allows insertions at only ONE end while permitting deletions at BOTH ends",
          "Work-stealing thread schedulers push/pop own tasks at bottom (LIFO) while idle threads steal from top (FIFO) via a Deque",
          "A Deque cannot simulate a standard FIFO Queue"
        ],
        answer: [0, 1, 2],
        explanation: "Inserting at `rear` and deleting at `front` on a Deque trivially realizes a standard FIFO Queue."
      },
      {
        id: "ds-s8-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sliding Window Complexity",
        syllabusTopic: "Monotonic Deque vs BST/Heap",
        question: "For an array of length `n` and arbitrary window `k` (`1 <= k <= n`), finding ALL `n - k + 1` sliding-window maximums using a Monotonic Deque runs in optimal worst-case time:",
        options: ["O(n * k)", "O(n log k)", "O(n)", "O(k^2)"],
        answer: 2,
        explanation: "Each element index enters the back of the deque once and leaves (from front or back) at most once -> `Theta(n)` total regardless of `k`!"
      },
      {
        id: "ds-s8-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Circular Queue Wrap Indices",
        syllabusTopic: "Enqueue/Dequeue Step Trace",
        question: "An empty circular queue `Q[0..5]` (sentinel-slot style, starts `front = 0, rear = 0`) executes `enq(A), enq(B), enq(C), enq(D), deq(), deq(), enq(E), enq(F)`. What are final `(front + rear * 10)`?",
        answer: 2,
        explanation: "4 enqueues set `rear = 4, front = 0`; 2 dequeues set `front = 2`; `enq(E)` sets `rear = 5`; `enq(F)` wraps `rear = (5 + 1) % 6 = 0`. Thus `2 + 0*10 = 2`."
      },
      {
        id: "ds-s8-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Queue Using 1 Pointer Circular List",
        syllabusTopic: "Tail-Only Linked Queue",
        question: "A FIFO queue using a Circular Singly Linked List maintains ONLY ONE pointer `rear`. How are `enqueue(x)` and `dequeue()` implemented in `O(1)`?",
        options: [
          "Cannot do `enqueue` without `head`",
          "`enqueue` inserts right after `rear` and sets `rear = newNode`; `dequeue` removes `rear->next`",
          "`enqueue` removes `rear`, `dequeue` inserts after `rear`",
          "`dequeue` traverses full circle in `O(n)`"
        ],
        answer: 1,
        explanation: "`rear->next` is always `front` in a Circular SLL, making both ends accessible in `O(1)` via a single `rear` pointer!"
      },
      {
        id: "ds-s8-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Full-Capacity Flag Circular Queue",
        syllabusTopic: "Exact N-Item Storage with Size Counter",
        question: "Instead of wasting 1 slot, a circular array queue `Q[0..7]` tracks `count` (`0..8`) alongside `front = 5`. If the queue holds `count = 6` items (`front` points AT the first element), at what index `rear` (`0..7`) is the NEXT incoming item written (`Q[rear]`)?",
        answer: 3,
        explanation: "Occupied indices: `5, 6, 7, 0, 1, 2` (6 items). Next free write slot = `(front + count) % 8 = (5 + 6) % 8 = 11 % 8 = 3`."
      },
      {
        id: "ds-s8-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Deque Output Permutation Test",
        syllabusTopic: "Input-Restricted Deque (1,2,3,4)",
        question: "With input stream `1, 2, 3, 4` pushed ONLY at the rear of an **Input-Restricted Deque** (can pop from front OR rear), which output permutation is STILL **IMPOSSIBLE** (`1,2,3,4` has how many bad ones — check which option fails!)?",
        options: [
          "`4, 1, 3, 2`",
          "`4, 2, 1, 3`",
          "`3, 1, 4, 2`",
          "`1, 4, 3, 2`"
        ],
        answer: 1,
        explanation: "In an Input-Restricted Deque (insert rear only, delete both ends), `4, 1, 3, 2`, `3, 1, 4, 2`, and `1, 4, 3, 2` are all valid; `4, 2, 1, 3` traps `2` between `1` and `3` (`[1, 2, 3]`) after `4` pops, making `2` unreachable from either end."
      },
      {
        id: "ds-s8-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE BFS Distance Queue Trace",
        syllabusTopic: "Shortest Path Queue Pops",
        question: "Run BFS from vertex `0` on an unweighted undirected path graph `0 - 1 - 2 - 3 - 4 - 5` with an extra shortcut edge `1 - 4`. What is the sum of shortest-path hop distances `dist[1] + dist[3] + dist[4] + dist[5]` from `0`?",
        answer: 9,
        explanation: "`dist[0]=0`, `dist[1]=1`. From `1` BFS discovers `2` (`dist=2`) and `4` (`dist=2`). From `2` discovers `3` (`dist=3`), from `4` discovers `5` (`dist=3`). Sum = `1 + 3 + 2 + 3 = 9`."
      },
      {
        id: "ds-s8-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Priority Queue Implementations",
        syllabusTopic: "Complexity Comparison Table",
        question: "Comparing implementations of a Max-Priority Queue holding `n` items, which worst-case complexities are TRUE?",
        options: [
          "Unsorted Array/List: `insert = O(1)`, `extractMax = O(n)`",
          "Sorted Array: `insert = O(n)`, `extractMax = O(1)` (if max is at end)",
          "Binary Max-Heap: `insert = O(log n)`, `extractMax = O(log n)`, `findMax = O(1)`",
          "Sorted Singly Linked List: `insert = O(1)`, `extractMax = O(1)`"
        ],
        answer: [0, 1, 2],
        explanation: "Inserting into a sorted singly linked list must traverse `O(n)` nodes to locate sorted position."
      },
      {
        id: "ds-s8-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Ring Buffer Concurrency",
        syllabusTopic: "Single-Producer Single-Consumer SPSC",
        question: "Why can a fixed-size Circular Ring Buffer act as a lock-free queue between ONE Producer thread and ONE Consumer thread?",
        options: [
          "Producer exclusively writes `rear` (and array slots before advancing `rear`), while Consumer exclusively advances `front` after reading",
          "Mutexes are compiled out automatically",
          "Threads pause each other's clocks",
          "Ring buffers use recursion"
        ],
        answer: 0,
        explanation: "Ownership separation (`tail/write` owned only by Producer, `head/read` owned only by Consumer) avoids write-write contention with proper memory barriers."
      },
      {
        id: "ds-s8-q13",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Interleave Half-Queue",
        syllabusTopic: "Binary Stream Generator Queue",
        question: "Starting a BFS binary-string queue with `\"1\"`, repeatedly dequeue `s`, print it, then enqueue `s + \"0\"` and `s + \"1\"`. What is the decimal value of the `6`-th printed binary string?",
        answer: 6,
        explanation: "Printed strings are `1` (1), `10` (2), `11` (3), `100` (4), `101` (5), `110` (6) -> decimal `6`!"
      },
      {
        id: "ds-s8-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Bounded Queue Enqueue Guard",
        syllabusTopic: "Order of Pointer Update vs Write",
        question: "In a circular array queue `Q[0..N-1]` starting empty with `front = 0, rear = 0`, if `enqueue(x)` writes `Q[rear] = x` BEFORE updating `rear = (rear + 1) % N`, how many total items can safely fill the array WITHOUT a separate counter if empty is `front == rear`?",
        options: ["N", "N - 1", "N / 2", "N + 1"],
        answer: 1,
        explanation: "Reserving 1 empty sentinel slot distinguishes full (`(rear + 1) % N == front`) from empty (`rear == front`), leaving capacity `N - 1`."
      },
      {
        id: "ds-s8-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Deque Output Permutation Count",
        syllabusTopic: "Restricted Deque Combinatorics",
        question: "Using an Input-Restricted Deque (enqueue at rear only; pop from front OR rear) on sequential input `1, 2, 3, 4`, exactly `2` permutations out of `24` (`4, 2, 1, 3` and `4, 2, 3, 1`) CANNOT be produced. How many distinct `4`-element permutations CAN be generated?",
        answer: 22,
        explanation: "`4! = 24` minus the `2` impossible permutations (`4,2,1,3` and `4,2,3,1`) gives `22` realizable permutations."
      },
      {
        id: "ds-s8-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE First Negative in Window",
        syllabusTopic: "FIFO Queue Sliding Window",
        question: "To find the **first negative integer** in every contiguous subarray of size `k` in `O(n)` time and `O(k)` space, what should the auxiliary FIFO queue store?",
        options: [
          "All `k` window values sorted",
          "ONLY the indices of negative numbers inside the current window (evicting `front` when `front <= i - k`)",
          "Running product of window",
          "Max positive values only"
        ],
        answer: 1,
        explanation: "Because negative elements stay ordered by index, `A[Q.front()]` directly gives the first negative in `O(1)` once expired indices `<= i - k` are dequeued."
      },
      {
        id: "ds-s8-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Circular Gas Station Tour",
        syllabusTopic: "Circular Queue Prefix Balance",
        question: "Five petrol pumps arranged in a circle have `(gas, cost)` pairs starting from index `0`: `0:(1, 2)`, `1:(2, 3)`, `2:(3, 4)`, `3:(4, 5)`, `4:(6, 1)`. Starting with an empty tank, at which pump index (`0..4`) can a truck start and complete the entire circular tour?",
        answer: 4,
        explanation: "Net deltas: `-1, -1, -1, -1, +5` (total `+1 >= 0`). Only starting at index `4` builds `+5` surplus to clear the four `-1` deficits (`5-1-1-1-1 = 1 >= 0`)."
      },
      {
        id: "ds-s8-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Circular Queue Reverse",
        syllabusTopic: "Queue Reversal Using Stack",
        question: "Reversing a queue of `n` items using an auxiliary stack (dequeue all to stack, pop all back to queue) runs in:",
        options: ["Time `O(n log n)`, Space `O(1)`", "Time `O(n)`, Space `O(n)`", "Time `O(n^2)`, Space `O(1)`", "Time `O(n)`, Space `O(log n)`"],
        answer: 1,
        explanation: "`n` dequeues + `n` pushes + `n` pops + `n` enqueues = `Theta(n)` time and `Theta(n)` auxiliary stack space."
      },
      {
        id: "ds-s8-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Monotonic Queue Pops",
        syllabusTopic: "Max Sliding Window Push/Pop Ops",
        question: "Trace a monotonic decreasing deque computing max in window `k = 2` on `[10, 5, 8, 2, 1]`. Each incoming element pops all strictly smaller (or equal) elements from back before pushing itself. How many items remain in the deque right after processing the last index (`1`)?",
        answer: 2,
        explanation: "`10`->`[10]`, `5`->`[10,5]` (drop `10` at window slide `[5,8]`, `8` pops `5`->`[8]`), `2`->`[8,2]` (drop `8` at `[2,1]`), `1`->`[2,1]`. Remaining indices (`2, 1`) = `2` items."
      },
      {
        id: "ds-s8-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Queue Use Cases in Systems",
        syllabusTopic: "BFS, Buffers & Asynchronous Schedulers",
        question: "Which scenarios require FIFO Queue / Deque properties?",
        options: [
          "Level-order traversal and shortest-path computation in unweighted graphs (BFS)",
          "Network packet router FIFO / Priority queues & print spoolers",
          "LRU Cache / Sliding-Window Extrema (Deque)",
          "Tracking nested subroutine return addresses on a call stack"
        ],
        answer: [0, 1, 2],
        explanation: "Subroutine call/return requires LIFO Stack semantics (`main -> f -> g` unwinds `g -> f -> main`)."
      }
    ]
  },

  // =========================================================================
  // SET 9: Binary Trees — Properties, Nodes, Height, Strict & Complete Trees
  // =========================================================================
  {
    setIndex: 8,
    title: "Set 9: Binary Trees — Properties, Nodes, Height, Strict & Complete Trees",
    subtitle: "Covers strict/complete/perfect binary tree invariants, n0 = n2 + 1 proofs, array mapping gaps, diameter, and path lengths.",
    checklist: [
      "Leaf vs degree-2 node invariant `n0 = n2 + 1` (independent of degree-1 count `n1`!)",
      "Min/max nodes for height `h` & height bounds for Complete Binary Trees",
      "Labeled vs unlabeled tree counts (`C_n` vs `n! * C_n`) and internal/external path lengths",
    ],
    traps: [
      "Adding degree-1 nodes NEVER alters `n0 - n2 = 1`: even with `100` degree-1 nodes, `leaf nodes = degree-2 nodes + 1`!",
      "Storing a skewed binary tree of `n` nodes in a flat 1D heap-style array requires `2^n - 1` slots (`O(2^n)` space!).",
    ],
    questions: [
      {
        id: "ds-s9-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Classic Leaf-vs-Degree2 Invariant",
        syllabusTopic: "n0 = n2 + 1 Proof",
        question: "A non-empty binary tree has `15` nodes of degree `1` (exactly 1 child) and `24` nodes of degree `2` (exactly 2 children). How many **leaf nodes** (degree `0`) does it have?",
        answer: 25,
        explanation: "Edge-handshaking proves `n0 = n2 + 1` regardless of `n1`: `n0 = 24 + 1 = 25` leaves!"
      },
      {
        id: "ds-s9-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Complete Binary Tree Leaves",
        syllabusTopic: "Internal vs Leaf Split",
        question: "A Complete Binary Tree contains `n = 100` nodes (`1`-indexed `1..100`). How many of those `100` nodes are **leaf nodes**?",
        options: ["49", "50", "51", "64"],
        answer: 1,
        explanation: "For a 1-indexed Complete Binary Tree, leaves reside at indices `floor(n/2) + 1` through `n` -> `ceil(100 / 2) = 50` leaves!"
      },
      {
        id: "ds-s9-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Skewed Array Representation Waste",
        syllabusTopic: "Exponential Array Sizing",
        question: "A strictly right-skewed binary tree has `8` nodes (`1 -> 2 -> 4 -> 8 -> ...`, height `7` with root at index `1`). Using `1`-indexed complete-array node indexing (`left=2i, right=2i+1`), what is the index of the `8`-th node?",
        answer: 255,
        explanation: "Right children map `i -> 2i + 1`: `1 -> 3 -> 7 -> 15 -> 31 -> 63 -> 127 -> 255` (`2^8 - 1 = 255`)."
      },
      {
        id: "ds-s9-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Binary Tree Taxonomy",
        syllabusTopic: "Strict vs Complete vs Perfect",
        question: "Which definitions/properties of binary trees (using edge-height `h >= 0`) are TRUE?",
        options: [
          "Every node in a Strict (Full) Binary Tree has strictly `0` or `2` children (`n = 2*I + 1`)",
          "A Perfect Binary Tree of height `h` has exact node count `2^(h+1) - 1`",
          "A Complete Binary Tree with `N` nodes always has height `floor(log2(N))`",
          "A Strict Binary Tree is always a Complete Binary Tree"
        ],
        answer: [0, 1, 2],
        explanation: "A lopsided tree where one branch stops at depth 1 and the other goes to depth 10 with 2 children at every internal node is Strict/Full, NOT Complete!"
      },
      {
        id: "ds-s9-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Labeled vs Unlabeled Trees",
        syllabusTopic: "Number of Labeled Binary Trees",
        question: "How many **labeled** binary trees can be formed using `n = 3` distinct labels `{A, B, C}`?",
        options: ["5", "6", "15", "30"],
        answer: 3,
        explanation: "Unlabeled binary trees = `C_3 = 5`. Each structure admits `3! = 6` distinct node labelings -> `5 * 6 = 30`."
      },
      {
        id: "ds-s9-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Null Pointer Count",
        syllabusTopic: "Links Inside n-Node Binary Tree",
        question: "A binary tree has `45` nodes, each holding `left` and `right` child pointers. How many child pointer fields contain `NULL`?",
        answer: 46,
        explanation: "`2n = 90` total child fields minus `n - 1 = 44` occupied tree edges leaves `n + 1 = 46` `NULL` pointers."
      },
      {
        id: "ds-s9-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Tree Diameter Complexity",
        syllabusTopic: "O(n) Bottom-Up vs O(n^2) Naive",
        question: "Computing the exact **Diameter** (longest path in edges between any two nodes) of an arbitrary `n`-node binary tree takes what optimal worst-case time?",
        options: [
          "`O(n^2)` (evaluating leftHeight + rightHeight recursively at each node)",
          "`O(n log n)`",
          "`O(n)` in a single bottom-up DFS returning `(height, maxDiameter)`",
          "`O(log n)`"
        ],
        answer: 2,
        explanation: "Computing height alongside tracking `max(diameter, hL + hR + 2)` in one postorder DFS avoids redundant `height()` recomputations (`Theta(n)`)."
      },
      {
        id: "ds-s9-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Internal vs External Path Length",
        syllabusTopic: "E = I + 2n Proof",
        question: "In an extended binary tree with `n = 10` internal nodes, the sum of depths of all internal nodes (Internal Path Length `I`) equals `23`. What is the External Path Length `E` (sum of depths of all `n + 1 = 11` external leaves)?",
        answer: 43,
        explanation: "By induction on extended binary trees, `E = I + 2*n = 23 + 2*(10) = 43`."
      },
      {
        id: "ds-s9-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Tree Height Extremes",
        syllabusTopic: "Height of N=63 Binary Tree",
        question: "What are the `(minimum, maximum)` possible edge-heights of a binary tree containing `N = 63` nodes?",
        options: ["(5, 62)", "(6, 62)", "(5, 63)", "(6, 63)"],
        answer: 0,
        explanation: "Minimum height = `floor(log2(63)) = 5` (Perfect `2^6 - 1`); maximum height = `63 - 1 = 62` (Skewed chain)."
      },
      {
        id: "ds-s9-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Tree Recursion Sum",
        syllabusTopic: "GATE 2016 Node Counter Trace",
        question: "In the C function `int count(Node *t) { if (!t) return 0; if (!t->l && !t->r) return 0; return 1 + count(t->l) + count(t->r); }`, if the tree has `19` total nodes and `7` leaf nodes, what does `count(root)` return?",
        answer: 12,
        explanation: "It counts non-leaf (internal) nodes: `19 - 7 = 12`."
      },
      {
        id: "ds-s9-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Complete Binary Tree Facts",
        syllabusTopic: "0-Indexed Child/Parent Formulas",
        question: "In a `0`-indexed array `T[0..N-1]` storing a Complete Binary Tree (`N >= 4`), which index relations hold?",
        options: [
          "Left child of node `i` is `2*i + 1`",
          "Right child of node `i` is `2*i + 2`",
          "Parent of node `i > 0` is `floor((i - 1) / 2)`",
          "In a Complete Binary Tree, at most `2` nodes can have degree `1`"
        ],
        answer: [0, 1, 2],
        explanation: "A Complete Binary Tree has at most **ONE** node of degree `1` (occurring iff `N` is even!)."
      },
      {
        id: "ds-s9-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE LCA in Arbitrary Binary Tree",
        syllabusTopic: "Single-Pass O(n) Postorder",
        question: "Finding the Lowest Common Ancestor (LCA) of two nodes `u` and `v` in an unsorted general binary tree (`n` nodes, no parent pointers) requires optimal time and space:",
        options: [
          "Time `O(log n)`, Space `O(1)`",
          "Time `O(n)`, Space `O(h)` via single postorder recursion returning matching subtree hits",
          "Time `O(n^2)`, Space `O(n)`",
          "Impossible without BST ordering"
        ],
        answer: 1,
        explanation: "If left and right recursive calls both return non-NULL, the current node is the LCA (`O(n)` time, `O(h)` stack)."
      },
      {
        id: "ds-s9-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sum of Nodes at Depth k",
        syllabusTopic: "Perfect Binary Tree Geometric Sum",
        question: "Every node in a Perfect Binary Tree of edge-height `3` (`15` nodes) holds the integer value `(depth + 1)` (`root = 1`, depth 1 nodes = `2`, depth 2 = `3`, depth 3 = `4`). What is the sum of values of ALL `15` nodes?",
        answer: 49,
        explanation: "`1*1 + 2*2 + 4*3 + 8*4 = 1 + 4 + 12 + 32 = 49`."
      },
      {
        id: "ds-s9-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mirror / Tree Isomorphism",
        syllabusTopic: "Flipping Left & Right Pointers",
        question: "If tree `T'` is the exact mirror image of binary tree `T` (`l <-> r` swapped at every node), which traversal relationship ALWAYS holds?",
        options: [
          "`Preorder(T') == Postorder(T)`",
          "`Inorder(T') == reverse(Inorder(T))`",
          "`Postorder(T') == Inorder(T)`",
          "`Preorder(T') == Preorder(T)`"
        ],
        answer: 1,
        explanation: "Inorder visits `Left, Root, Right`; in the mirror `T'`, it visits `Right, Root, Left`, which is the exact reverse of `Inorder(T)`! (Preorder of `T'` equals *reverse of Postorder(T)*)."
      },
      {
        id: "ds-s9-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Parity Degree-1 in Complete Tree",
        syllabusTopic: "Even vs Odd Node Count",
        question: "Consider two Complete Binary Trees: `T1` has `100` nodes and `T2` has `101` nodes. What is `degree1(T1) + degree1(T2)` (sum of nodes with exact 1 child across both)?",
        answer: 1,
        explanation: "Every Complete Binary Tree has `1` node of degree-1 when `N` is even (`N = 100` -> node `50` has left child `100` only) and `0` nodes of degree-1 when `N` is odd (`N = 101`) -> `1 + 0 = 1`."
      },
      {
        id: "ds-s9-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Tree from General Tree",
        syllabusTopic: "First-Child / Next-Sibling Encoding",
        question: "Using the **Left-Child Right-Sibling** encoding to convert a general forest of `n` nodes into a single binary tree, how are children and siblings represented?",
        options: [
          "`left` points to leftmost child; `right` points to next right sibling (or root of next forest tree)",
          "`left` stores parent; `right` stores child",
          "Requires `k`-element child arrays inside every node",
          "Destroys parent-child hierarchy"
        ],
        answer: 0,
        explanation: "Every `k`-ary tree maps bijectively onto a binary tree via `firstChild` (`left`) and `nextSibling` (`right`), saving memory over `k`-slot arrays."
      },
      {
        id: "ds-s9-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Max Nodes in Binary Tree",
        syllabusTopic: "Nodes at Level d",
        question: "A binary tree has `6` levels (`depth 0` to `depth 5`). What is the MAXIMUM number of nodes on `depth 5` alone?",
        answer: 32,
        explanation: "At depth `k` (`root = 0`), a binary tree has at most `2^k` nodes: `2^5 = 32`."
      },
      {
        id: "ds-s9-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Tree Height Balance",
        syllabusTopic: "O(n) Check vs O(n log n)",
        question: "Checking whether an arbitrary `n`-node binary tree is height-balanced (`|hL - hR| <= 1` at ALL nodes) can be done in what optimal time?",
        options: [
          "`O(n)` using bottom-up DFS returning `-1` immediately upon unbalance",
          "`O(n log n)` minimum",
          "`O(n^2)` minimum",
          "`O(log n)`"
        ],
        answer: 0,
        explanation: "Bottom-up postorder DFS returns actual height if balanced or `-1` poison sentinel if unbalanced, running in `Theta(n)`!"
      },
      {
        id: "ds-s9-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Complete Tree Node Range",
        syllabusTopic: "Nodes at Last Level",
        question: "A Complete Binary Tree has `50` nodes (`1..50`). How many nodes sit at the **deepest** level (depth `5`, where `2^5 = 32` is index 32)?",
        answer: 19,
        explanation: "Levels `0..4` hold `2^5 - 1 = 31` nodes (`1..31`). Deepest level `5` holds `50 - 31 = 19` nodes (`32..50`)."
      },
      {
        id: "ds-s9-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE General Binary Tree Proofs",
        syllabusTopic: "Edges, Leaves & Path Formulas",
        question: "Which general properties hold for EVERY finite non-empty binary tree with `N` nodes?",
        options: [
          "Exact number of edges is `N - 1`",
          "Number of leaf nodes (`degree 0`) minus number of full internal nodes (`degree 2`) is always `+1`",
          "Number of `NULL` pointers equals `N + 1`",
          "All leaves must lie on the same depth"
        ],
        answer: [0, 1, 2],
        explanation: "Arbitrary binary trees can have leaves at vastly different depths."
      }
    ]
  },

  // =========================================================================
  // SET 10: Tree Traversals & Unique Binary Tree Reconstruction
  // =========================================================================
  {
    setIndex: 9,
    title: "Set 10: Tree Traversals & Unique Binary Tree Reconstruction",
    subtitle: "Covers Preorder/Inorder/Postorder/Level-order traces, unique tree reconstruction theorems, and strict Pre+Post reconstruction.",
    checklist: [
      "Unique reconstruction from (Pre + In) and (Post + In)",
      "Why (Pre + Post) fails generally yet succeeds uniquely for Strict Binary Trees",
      "Same Preorder & Postorder permutations count vs Mirror equality",
    ],
    traps: [
      "Preorder + Postorder CANNOT uniquely identify a node with 1 child (could be left OR right child!).",
      "Number of distinct unlabeled binary trees sharing a given Preorder `1..n` is the Catalan number `C_n` (equals valid Inorder sequences!).",
    ],
    questions: [
      {
        id: "ds-s10-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Preorder + Inorder -> Postorder",
        syllabusTopic: "Classic Unique Tree Reconstruction",
        question: "A binary tree has Preorder `A B D E C F G` and Inorder `D B E A F C G`. What is its **Postorder** traversal?",
        options: [
          "D E B F G C A",
          "D E B G F C A",
          "E D B F G C A",
          "D B E F G C A"
        ],
        answer: 0,
        explanation: "Root `A`; left Inorder `D B E` (`B` root, leaves `D, E` -> post `D E B`); right Inorder `F C G` (`C` root, leaves `F, G` -> post `F G C`); final Postorder: `D E B F G C A`."
      },
      {
        id: "ds-s10-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pre + Post Ambiguity Rule",
        syllabusTopic: "When Preorder + Postorder Is Unique",
        question: "A pair `(Preorder, Postorder)` does NOT uniquely define an arbitrary binary tree. Which extra structural condition GUARANTEES uniqueness from ONLY `(Preorder, Postorder)`?",
        options: [
          "The tree is a Binary Search Tree with unknown comparator",
          "Every internal node has **strictly 2 children** (Strict / Full Binary Tree)",
          "The tree has even height",
          "All leaves have equal depth"
        ],
        answer: 1,
        explanation: "Ambiguity occurs ONLY on single-child nodes (`L` vs `R`); in a Strict Binary Tree every non-leaf has both `L` and `R`, pinning the boundary between left and right subtrees!"
      },
      {
        id: "ds-s10-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Postorder + Inorder Root Depth Sum",
        syllabusTopic: "Reconstructing Node Heights",
        question: "A binary tree has Inorder `[4, 2, 5, 1, 6, 3]` and Postorder `[4, 5, 2, 6, 3, 1]`. Compute `depth(4) + depth(6)` (`depth(root) = 0`):",
        answer: 4,
        explanation: "Root `1`; left `{4,2,5}` (`post=4,5,2` -> `2` parent of `4,5` -> `depth(4) = 2`); right `{6,3}` (`post=6,3` -> `3` has left child `6` -> `depth(6) = 2`). `2 + 2 = 4`."
      },
      {
        id: "ds-s10-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Unique Reconstruction Pairs",
        syllabusTopic: "Traversal Completeness",
        question: "Assuming all node labels are distinct, which combinations ALWAYS allow **unique** reconstruction of an arbitrary binary tree?",
        options: [
          "Preorder + Inorder",
          "Postorder + Inorder",
          "Level-order + Inorder",
          "Preorder + Level-order"
        ],
        answer: [0, 1, 2],
        explanation: "Any root-identifying traversal (`Pre`, `Post`, or `Level-order`) paired with `Inorder` splits left vs right subtrees cleanly. `Pre + Level` lacks left/right split for single-child parents."
      },
      {
        id: "ds-s10-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Identical Preorder & Postorder?",
        syllabusTopic: "When Can Pre == Post / Reverse?",
        question: "For an `n`-node binary tree (`n >= 2`), when does **Inorder equal Preorder**?",
        options: [
          "When the tree has NO left children (strictly right-skewed chain)",
          "When the tree has NO right children (left-skewed)",
          "Whenever it is Perfect",
          "Never for `n >= 2`"
        ],
        answer: 0,
        explanation: "`Root-Left-Right` equals `Left-Root-Right` everywhere iff every `Left` subtree is empty!"
      },
      {
        id: "ds-s10-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Stack Pop Inorder Count",
        syllabusTopic: "Binary Trees With Given Preorder",
        question: "How many distinct unlabeled binary trees have the exact Preorder traversal `1, 2, 3, 4, 5`?",
        answer: 42,
        explanation: "Each binary tree shape on 5 nodes admits a unique preorder labeling `1..5` (and unique stack-poppable inorder), giving `C_5 = 42`."
      },
      {
        id: "ds-s10-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Level-Order + Inorder Reconstruction",
        syllabusTopic: "Identifying Leaves",
        question: "Given Level-order `1, 2, 3, 4, 5, 6` and Inorder `4, 2, 5, 1, 6, 3`, what are the children of node `3`?",
        options: [
          "Left = `6`, Right = `NULL`",
          "Left = `NULL`, Right = `6`",
          "Left = `5`, Right = `6`",
          "`3` is a leaf"
        ],
        answer: 0,
        explanation: "Root `1`; right Inorder slice `{6, 3}` has `3` before `6` in level-order, so `3` is root of right subtree and `6` sits to the LEFT of `3` in Inorder!"
      },
      {
        id: "ds-s10-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Strict Tree Pre + Post Reconstruction",
        syllabusTopic: "Unique Strict Binary Tree Leaves",
        question: "A **Strict (Full)** binary tree (`0` or `2` children everywhere) has Preorder `1, 2, 4, 5, 3, 6, 7` and Postorder `4, 5, 2, 6, 7, 3, 1`. What is the sum of its leaf node labels?",
        answer: 22,
        explanation: "Leaves appear together without intervening children: `{4, 5, 6, 7}` (`4 + 5 + 6 + 7 = 22`)."
      },
      {
        id: "ds-s10-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Boundary & Zigzag Traversals",
        syllabusTopic: "Iterative Preorder Order Trap",
        question: "When implementing **Iterative Preorder** traversal (`Root, Left, Right`) using an explicit LIFO stack, in what order must you push children of popped node `curr`?",
        options: [
          "Push `curr->left`, then `curr->right`",
          "Push `curr->right` FIRST, then `curr->left`",
          "Push only `curr->right`",
          "Either order yields identical output"
        ],
        answer: 1,
        explanation: "Because a stack reverses push order (`LIFO`), pushing `right` first ensures `left` pops and visits BEFORE `right`!"
      },
      {
        id: "ds-s10-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Vertical Sum Calculation",
        syllabusTopic: "Column Horizontal Distance HD",
        question: "In the binary tree (`root=10` at `HD=0`; `10->left=5`, `10->right=15`; `5->right=8`, `15->left=12`), nodes sharing horizontal column `HD` sum together. What is the vertical sum of column `HD = 0`?",
        answer: 30,
        explanation: "`10` (`HD=0`), `8 = 5->right` (`-1 + 1 = 0`), `12 = 15->left` (`+1 - 1 = 0`). Sum = `10 + 8 + 12 = 30`."
      },
      {
        id: "ds-s10-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Traversal Equivalence Conditions",
        syllabusTopic: "Pre/In/Post Coincidences",
        question: "Which statements about tree traversal sequences (`n >= 2` nodes) are TRUE?",
        options: [
          "`Inorder == Postorder` iff every node has an empty right subtree (left-skewed)",
          "`Preorder == reverse(Postorder)` iff every node has at most 1 child (single path chain)",
          "`Preorder == Postorder` for a tree of `2` nodes",
          "Breadth-First Level-Order visits nodes in non-decreasing order of depth from root"
        ],
        answer: [0, 1, 3],
        explanation: "For `n >= 2`, the root appears FIRST in Preorder and LAST in Postorder, so `Preorder` and `Postorder` can NEVER be equal for `n >= 2`!"
      },
      {
        id: "ds-s10-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Reconstruction Complexity",
        syllabusTopic: "O(n) HashMap vs O(n^2) Linear Search",
        question: "Reconstructing an `n`-node binary tree from `Preorder` and `Inorder` arrays takes `O(n^2)` worst-case if scanning `Inorder` linearly for root, and optimizes to `O(n)` using:",
        options: [
          "Bubble sort on Inorder",
          "A Hash Map caching `inorder_value -> index` before recursion",
          "Threaded pointers during scan",
          "Level-order heapification"
        ],
        answer: 1,
        explanation: "Precomputing `idxMap[val]` gives `O(1)` root splits per call -> `O(n)` overall reconstruction!"
      },
      {
        id: "ds-s10-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pre+Post Pairs Counting Trees",
        syllabusTopic: "Ambiguous Tree Multiplicity",
        question: "How many **distinct** labeled binary trees share BOTH Preorder `A B C` AND Postorder `C B A`?",
        answer: 4,
        explanation: "`A` is root with 1 child `B` (`L` or `R`: 2 choices); `B` is parent of single leaf `C` (`L` or `R`: 2 choices). `2 * 2 = 4` distinct trees!"
      },
      {
        id: "ds-s10-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Two-Stack Iterative Postorder",
        syllabusTopic: "Reverse Preorder Trick",
        question: "Popping `root`, pushing `left` then `right` onto `S1`, and moving popped items to `S2` yields Postorder when popping `S2` because:",
        options: [
          "`S1` generates `Root, Right, Left`, whose exact reverse in `S2` is `Left, Right, Root` (Postorder!)",
          "`S2` performs BFS",
          "It reverses Inorder twice",
          "`S1` sorts values"
        ],
        answer: 0,
        explanation: "`reverse(Root -> Right -> Left) == Left -> Right -> Root`, giving exact Postorder in `O(n)` time!"
      },
      {
        id: "ds-s10-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Zigzag Level Order Value",
        syllabusTopic: "Alternating Direction Sum",
        question: "In a Perfect Binary Tree of 7 nodes filled level-by-level top-to-bottom (`level 0: [1]`, `level 1: [2, 3]`, `level 2: [4, 5, 6, 7]`), Spiral (Zigzag) traversal visits level 0 L->R (`1`), level 1 R->L (`3, 2`), level 2 L->R (`4, 5, 6, 7`). What is the `4`-th visited node?",
        answer: 4,
        explanation: "Sequence: `1, 3, 2, 4, 5, 6, 7`. The 4th element is `4`."
      },
      {
        id: "ds-s10-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Leaves in Preorder of BST",
        syllabusTopic: "Stack Root-Pruning Property",
        question: "Why can a **Binary Search Tree** be reconstructed uniquely from **Preorder ALONE** (without Inorder)?",
        options: [
          "Because sorting Preorder immediately produces Inorder in a BST (`O(n log n)`), or a monotonic bound `(min, max)` reconstructs in `O(n)`",
          "Because BSTs are always balanced",
          "Because Preorder contains leaf markers",
          "Actually BSTs cannot be reconstructed from Preorder alone"
        ],
        answer: 0,
        explanation: "Any BST's Inorder is strictly sorted ascending, so Preorder + sorted(Preorder) reconstructs the BST uniquely (`O(n)` using `(low, high)` bounds!)."
      },
      {
        id: "ds-s10-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bottom-Up Level Order",
        syllabusTopic: "Evaluating Level 2 First",
        question: "Given Preorder `[10, 20, 40, 50, 30]` and Inorder `[40, 20, 50, 10, 30]`, compute `(leftLeafSum) - (rightSubtreeSum)` where `leftLeafSum` adds leaves strictly inside root's left subtree:",
        answer: 60,
        explanation: "Root `10`. Left subtree has `20` with children `40, 50` (leaves `40 + 50 = 90`). Right subtree is `{30}` (sum `30`). `90 - 30 = 60`."
      },
      {
        id: "ds-s10-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Serializing Null Markers",
        syllabusTopic: "Single Traversal With Sentinel",
        question: "Including `#` sentinel markers for every `NULL` child inside a **single** traversal enables unique reconstruction of ANY binary tree for:",
        options: [
          "Preorder (`1 2 # # 3 # #`) OR Postorder (`# # 2 # # 3 1`)",
          "Inorder ONLY (`# 2 # 1 # 3 #`)",
          "Level-order fails even with `#`",
          "None — 2 traversals are always needed"
        ],
        answer: 0,
        explanation: "`#`-augmented Preorder, Postorder, and Level-order uniquely encode any binary tree; `#`-augmented Inorder fails (symmetric `# A # B #` is ambiguous!)."
      },
      {
        id: "ds-s10-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE # Sentinel Count in Serialized Tree",
        syllabusTopic: "Total Tokens in Preorder Serialization",
        question: "An `n = 12`-node binary tree is serialized in Preorder by emitting each node value plus a `#` token for every `NULL` pointer. How many total tokens (`node values + #'s`) appear in the output stream?",
        answer: 25,
        explanation: "`12` real node tokens + `n + 1 = 13` `NULL` `#` tokens = `2n + 1 = 25` total tokens."
      },
      {
        id: "ds-s10-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Traversal Auxiliary Space",
        syllabusTopic: "Worst-Case Stack vs Queue Memory",
        question: "Comparing memory footprints on an `n`-node binary tree, which worst-case auxiliary space bounds are TRUE?",
        options: [
          "Recursive DFS (`Pre/In/Post`) uses `O(n)` worst-case stack space (skewed tree) and `O(log n)` on balanced trees",
          "BFS Level-Order queue uses `O(n)` worst-case space (up to `(n + 1) / 2` leaves in a Complete Binary Tree)",
          "Right-threaded / Morris traversal performs Inorder in `O(1)` auxiliary space",
          "BFS Level-Order uses `O(log n)` worst-case queue space on a Perfect Binary Tree"
        ],
        answer: [0, 1, 2],
        explanation: "On a Perfect tree, the bottom level holds `(n + 1) / 2 = Theta(n)` nodes simultaneously in the BFS queue!"
      }
    ]
  },

  // =========================================================================
  // SET 11: Threaded Binary Trees, Morris Traversal & Expression Trees
  // =========================================================================
  {
    setIndex: 10,
    title: "Set 11: Threaded Binary Trees, Morris Traversal & Expression Trees",
    subtitle: "Covers Morris O(1)-space O(n)-time Inorder traversal, one-way/two-way threaded nodes, expression ASTs, and Huffman binary trees.",
    checklist: [
      "Morris Inorder traversal via temporary predecessor thread + clean restoration",
      "Right-threaded vs Double-threaded NULL link conversion & `rthread` flags",
      "Expression Trees & Huffman Optimal Prefix Trees (`2n - 1` nodes)",
    ],
    traps: [
      "Morris traversal mutates `predecessor->right` temporarily, YET restores every link back to `NULL` before returning!",
      "Each tree edge is visited at most `3` times in Morris Traversal -> guaranteed `Theta(n)` time, NOT `O(n log n)`!",
    ],
    questions: [
      {
        id: "ds-s11-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Double-Threaded Binary Tree",
        syllabusTopic: "Remaining NULL Pointers (No Header)",
        question: "A standard `50`-node binary tree (`n = 50`) converts EVERY possible `NULL` child pointer into an inorder predecessor/successor thread WITHOUT using a dummy header node. How many pointers still remain `NULL`?",
        answer: 2,
        explanation: "The leftmost node in Inorder has NO inorder predecessor (`left = NULL`), and the rightmost node has NO inorder successor (`right = NULL`). All other `n - 1` NULLs become threads, leaving `2` `NULL`s."
      },
      {
        id: "ds-s11-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Morris Inorder Traversal Mechanism",
        syllabusTopic: "Temporary Predecessor Linking",
        question: "During **Morris Inorder Traversal** (`O(n)` time, `O(1)` space), when visiting node `curr` with `curr->left != NULL`, what pointer link is created and later reverted?",
        options: [
          "The rightmost node `pred` of `curr->left` links `pred->right = curr`, and upon second encounter resets `pred->right = NULL`",
          "`curr->left` connects directly to `curr->right`",
          "`curr` links to global root",
          "Every leaf links to root permanently"
        ],
        answer: 0,
        explanation: "Setting `pred->right = curr` provides a return bridge back up to `curr` after finishing the left subtree, then cleans up `pred->right = NULL` before stepping right."
      },
      {
        id: "ds-s11-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Huffman Tree Edge/Node Cost",
        syllabusTopic: "Total Nodes & Weighted Path Length",
        question: "Five symbols have frequencies `{5, 9, 12, 13, 16}`. Build an optimal Huffman binary tree. What is the total weighted external path length `sum(freq_i * depth_i)` (`root depth = 0`)?",
        answer: 124,
        explanation: "Merge `(5,9)->14`, `(12,13)->25`, `(14,16)->30`, `(25,30)->55`. Depths: `12, 13, 16` sit at depth `2` (`2*41 = 82`), and `5, 9` sit at depth `3` (`3*14 = 42`). Total = `82 + 42 = 124`."
      },
      {
        id: "ds-s11-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Morris & Threaded Properties",
        syllabusTopic: "Time/Space Bounds & Mutation Safety",
        question: "Which statements regarding Threaded Binary Trees and Morris Traversal are TRUE?",
        options: [
          "Morris Inorder Traversal runs in `Theta(n)` worst-case time because each edge is traversed at most 3 times",
          "A right-threaded node needs a 1-bit flag `rthread` to distinguish a real right-child link from an inorder-successor thread",
          "Adding a dummy header node allows even the leftmost `left` and rightmost `right` threads to point back to the dummy node (`0` NULLs)",
          "Morris Traversal permanently corrupts the tree's `right` pointers after completion"
        ],
        answer: [0, 1, 2],
        explanation: "Morris Traversal explicitly removes every temporary thread (`pred->right = NULL`) during the second pass through `pred`, leaving the original tree untouched."
      },
      {
        id: "ds-s11-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Threaded Inorder Successor Loop",
        syllabusTopic: "Advancing Without Recursion",
        question: "In a right-threaded binary tree (where `node->rthread == true` means `node->right` points to its inorder successor), given current node `p`, how do you step to `inorderSuccessor(p)` in `O(h)` total per tree (`O(1)` amortized)?",
        options: [
          "If `p->rthread`, return `p->right`; else jump `p = p->right` and follow `left` down while `!p->lthread` (or `p->left != NULL`)",
          "Always return `p->right` unconditionally",
          "Climb to root every time",
          "Follow `p->left` down regardless of `rthread`"
        ],
        answer: 0,
        explanation: "A thread jumps straight to the successor in `O(1)`; a real right child enters the right subtree and walks down its left spine to find its minimum node."
      },
      {
        id: "ds-s11-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expression Tree Evaluation",
        syllabusTopic: "Bottom-Up Operator Evaluation",
        question: "An Expression Tree has root `/`, left child `*` (children `+` (`3, 5`) and `-` (`9, 2`)), and right child `+` (`4, 3`). What integer does the tree evaluate to?",
        answer: 8,
        explanation: "Left child = `(3 + 5) * (9 - 2) = 8 * 7 = 56`. Right child = `4 + 3 = 7`. Root `/` = `56 / 7 = 8`."
      },
      {
        id: "ds-s11-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Huffman Optimal Prefix Proof",
        syllabusTopic: "Full Binary Tree Property",
        question: "Every optimal Huffman coding tree for `n >= 2` distinct symbols is guaranteed to be:",
        options: [
          "A Complete Binary Tree with balanced heights",
          "A Strict (Full) Binary Tree with `2n - 1` total nodes (zero degree-1 nodes)",
          "A Binary Search Tree ordered alphabetically",
          "Skewed regardless of frequencies"
        ],
        answer: 1,
        explanation: "An optimal prefix code never keeps a single-child internal node (contracting it shortens all descendant codewords without hurting prefix-freeness!), so internal nodes = `n - 1` -> `2n - 1` total nodes."
      },
      {
        id: "ds-s11-q8",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Single-Threaded Threads Count",
        syllabusTopic: "Right-Only Threading",
        question: "In a **right-only** threaded binary tree (no dummy header) of `30` nodes, suppose `11` nodes have a real right child. How many nodes hold a **right thread** (`rthread == true`, excluding the rightmost node whose `right` stays `NULL`)?",
        answer: 18,
        explanation: "Out of `30` `right` fields: `11` are real right children, `1` is the rightmost node (`NULL`), leaving `30 - 11 - 1 = 18` right threads!"
      },
      {
        id: "ds-s11-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Huffman Sorted-Queue O(n)",
        syllabusTopic: "Two-Queue Linear Build",
        question: "If symbol frequencies `f_1 <= f_2 <= ... <= f_n` are **already sorted**, how fast can a Huffman tree be built without using a Min-Heap?",
        options: [
          "`Theta(n log n)` minimum",
          "`Theta(n)` using TWO FIFO queues (`Q1` for sorted leaves, `Q2` for combined internal nodes in non-decreasing order)",
          "`Theta(n^2)`",
          "`Theta(n log log n)`"
        ],
        answer: 1,
        explanation: "Each merged internal sum is monotonic non-decreasing, so peeking the front of `Q1` and `Q2` yields each minimum in `O(1)` -> `Theta(n)` total!"
      },
      {
        id: "ds-s11-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Expression Tree Node Count",
        syllabusTopic: "Binary Operators + Leaves",
        question: "An Expression Tree represents an arithmetic formula containing `14` binary operators (`+ - * /`) and `3` unary minus operators (`-x`). How many TOTAL nodes (operators + operand leaves) are in the Expression Tree (`14` binary ops -> `15` leaves)?",
        answer: 32,
        explanation: "`14` binary ops require `14 + 1 = 15` leaf operands (unary ops keep total leaf count unchanged!). Total nodes = `14 (binary) + 3 (unary) + 15 (leaves) = 32`!"
      },
      {
        id: "ds-s11-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Concurrency & Morris Caveats",
        syllabusTopic: "Thread-Safety & Read-Only Memory",
        question: "Why might **Morris Traversal** be unsuitable compared to stack/threaded traversal in certain environments?",
        options: [
          "Morris temporarily mutates tree pointers during traversal, causing data races if multiple reader threads traverse concurrently",
          "Morris fails on trees placed in read-only memory segments",
          "It requires parent pointers inside every struct node",
          "Threaded trees can traverse concurrently read-only without mutating links"
        ],
        answer: [0, 1, 3],
        explanation: "Morris uses ZERO parent pointers; its main drawback is transient mutation of child pointers (unsafe for read-only/concurrent readers)."
      },
      {
        id: "ds-s11-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Converting Tree to Threaded Insertion",
        syllabusTopic: "Inserting New Left Child in Threaded Tree",
        question: "When inserting a new node `L` as the left child of a leaf-like node `P` (where `P->lthread == true` initially) in a double-threaded binary tree, what must `L->left` and `L->right` be set to?",
        options: [
          "`L->left = P->left` (old inorder pred), `L->right = P` (inorder succ), both flagged as threads",
          "Both set to `NULL`",
          "`L->left = P`, `L->right = P->right`",
          "Requires rebuilding all threads in `O(n)`"
        ],
        answer: 0,
        explanation: "`L` inherits `P`'s old inorder predecessor thread in `L->left`, sets `L->right` thread to `P`, then updates `P->left = L` (`P->lthread = false`) in `O(1)`!"
      },
      {
        id: "ds-s11-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Morris Link Traversal Count",
        syllabusTopic: "Edge Crossings in Balanced 3-Node Tree",
        question: "In Morris Inorder Traversal on a 3-node full tree (`root=2, left=1, right=3`), how many `curr` node pointer transitions (`2 -> 1 -> 2 -> 3 -> NULL`) occur before the traversal loop terminates?",
        answer: 4,
        explanation: "Trace: start `curr=2` -> move to `curr=1` (1) -> follow thread to `curr=2` (2) -> move to `curr=3` (3) -> move to `curr=NULL` (4). Total = `4` transitions."
      },
      {
        id: "ds-s11-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Postfix Tree Space Elimination",
        syllabusTopic: "Morris Preorder vs Morris Postorder",
        question: "How is `O(1)`-space **Morris Preorder** traversal obtained from Morris Inorder?",
        options: [
          "Emit/print `curr->val` the FIRST time we link `pred->right = curr` (BEFORE descending left) instead of upon returning from the thread",
          "Impossible in `O(1)` space",
          "Print only at `curr->right == NULL`",
          "Reverse left and right pointers permanently"
        ],
        answer: 0,
        explanation: "Visiting `curr` right before descending left (`pred->right = curr`) outputs `Root -> Left -> Right` (Preorder) in `O(n)` time and `O(1)` space!"
      },
      {
        id: "ds-s11-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Huffman Max Codeword Length",
        syllabusTopic: "Fibonacci Frequency Worst Case",
        question: "Five symbols have Fibonacci-like frequencies `{1, 1, 2, 3, 5}`. What is the **longest** codeword bit-length assigned by an optimal Huffman tree?",
        answer: 4,
        explanation: "`(1,1)->2`, `(2,2)->4`, `(4,3)->7`, `(7,5)->12`: the two `1`s sit at maximum depth `n - 1 = 4` bits!"
      },
      {
        id: "ds-s11-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Expression Evaluation Order",
        syllabusTopic: "Short-Circuit Logic AST",
        question: "Evaluating a Boolean Expression Tree (`AND`, `OR`, `NOT`, leaf vars) with short-circuit semantics mirrors:",
        options: [
          "Computing BOTH children unconditionally in Postorder",
          "Evaluating `left` child first and skipping `right` recursion entirely if `op == AND && !leftVal` or `op == OR && leftVal`",
          "Level-order evaluation",
          "Computing `right` child before `left`"
        ],
        answer: 1,
        explanation: "Short-circuit Boolean trees evaluate left-first and prune the right subtree whenever the left outcome decides the gate."
      },
      {
        id: "ds-s11-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bit-Cost of Encoded Message",
        syllabusTopic: "Huffman Compressed Bits",
        question: "Characters `A:45, B:13, C:12, D:16, E:9, F:5` (total `100` chars, standard CLRS example) are Huffman-encoded (`A`:1b, `C`:3b, `B`:3b, `F`:4b, `E`:4b, `D`:3b). How many TOTAL compressed bits represent all `100` characters?",
        answer: 224,
        explanation: "`45*1 + 13*3 + 12*3 + 16*3 + 9*4 + 5*4 = 45 + 39 + 36 + 48 + 36 + 20 = 224` bits."
      },
      {
        id: "ds-s11-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Postorder Serialization Reconstruction",
        syllabusTopic: "AST vs Unbalanced Brackets",
        question: "Why do compilers prefer ASTs (Abstract Syntax Trees) over raw Concrete Parse Trees for arithmetic/expression code generation?",
        options: [
          "ASTs drop redundant grouping tokens (`(`, `)`) and intermediate grammar chain rules (`E -> T -> F`) while preserving exact semantic nesting",
          "ASTs remove operators and keep only operands",
          "ASTs allow cycles",
          "Concrete parse trees use `O(1)` space"
        ],
        answer: 0,
        explanation: "ASTs keep operators as internal nodes and operands as leaves, yielding compact trees ready for DAG/3AC emission."
      },
      {
        id: "ds-s11-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Double-Threaded Node Extra Bits",
        syllabusTopic: "Total Boolean Flags in 25 Nodes",
        question: "A double-threaded binary tree of `25` nodes adds two 1-bit flags (`lthread`, `rthread`) to each node. How many total thread-flag bits are stored across all `25` nodes?",
        answer: 50,
        explanation: "`2` boolean flags per node × `25` nodes = `50` bits."
      },
      {
        id: "ds-s11-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Huffman & Threaded Trees Synthesis",
        syllabusTopic: "Coding Optimality & Space Bounds",
        question: "Which structural properties hold?",
        options: [
          "No Huffman codeword is a prefix of any other Huffman codeword (instantaneous decodability)",
          "Morris Traversal achieves `O(1)` auxiliary space even without extra `lthread/rthread` fields inside struct nodes",
          "The weighted external path length of a Huffman tree is optimal among all prefix-free binary codes for those weights",
          "Double-threaded binary trees eliminate the need for recursion stack during Inorder traversal"
        ],
        answer: [0, 1, 2, 3],
        explanation: "All four properties are foundational theorems of Prefix Coding, Morris Traversal, and Threaded Trees."
      }
    ]
  }
];
