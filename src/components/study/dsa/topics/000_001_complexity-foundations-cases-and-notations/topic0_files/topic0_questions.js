const questions = [
  {
    id: 1,
    question: "What is the key difference between Total Space Complexity and Auxiliary Space Complexity?",
    options: [
      "Total Space includes Input Space plus Auxiliary Space, whereas Auxiliary Space counts ONLY extra temporary memory used during execution",
      "Auxiliary Space counts CPU instructions while Total Space counts RAM bytes",
      "Total Space ignores heap `malloc` allocations",
      "They are identical whenever an algorithm uses loops"
    ],
    answer: "Total Space includes Input Space plus Auxiliary Space, whereas Auxiliary Space counts ONLY extra temporary memory used during execution",
    explanation: "When comparing algorithms operating on an input array of size N, both already consume O(N) input memory; Auxiliary Space measures the true extra memory overhead (buffers + stack frames)."
  },
  {
    id: 2,
    question: "Why does Time Complexity measure abstract 'operation growth vs N' instead of execution milliseconds?",
    options: [
      "Because wall-clock time depends on CPU speed, compiler flags, OS load, and RAM speed, whereas operation growth is hardware-independent",
      "Because C programs cannot measure time with `clock()`",
      "Because every operation in C takes exactly 1 nanosecond",
      "Because Big-O only works for Python programs"
    ],
    answer: "Because wall-clock time depends on CPU speed, compiler flags, OS load, and RAM speed, whereas operation growth is hardware-independent",
    explanation: "Running O(N^2) on a supercomputer vs O(N log N) on a laptop shows hardware affects constants, while algorithmic growth determines scalability as N becomes huge."
  },
  {
    id: 3,
    question: "In the two-pointer in-place array reversal `while (l < r) swap(arr[l++], arr[r--])`, what are Time Complexity and Auxiliary Space Complexity?",
    options: [
      "Time = O(N), Auxiliary Space = O(1)",
      "Time = O(1), Auxiliary Space = O(N)",
      "Time = O(N^2), Auxiliary Space = O(1)",
      "Time = O(N), Auxiliary Space = O(N)"
    ],
    answer: "Time = O(N), Auxiliary Space = O(1)",
    explanation: "The loop performs N/2 swaps (O(N) time) and allocates only fixed local variables `l`, `r`, `temp` (O(1) auxiliary space)."
  },
  {
    id: 4,
    question: "A recursive C function calls itself `n` times in a linear chain (`f(n-1)`) using NO arrays and NO `malloc()`. What is its Auxiliary Space Complexity?",
    options: [
      "O(N) because N stack frames exist simultaneously on the call stack",
      "O(1) because no heap memory was allocated",
      "O(0) because variables are inside registers",
      "O(log N)"
    ],
    answer: "O(N) because N stack frames exist simultaneously on the call stack",
    explanation: "Every active recursive call reserves return address, parameters, and saved registers on the call stack until base case unwinds."
  },
  {
    id: 5,
    question: "What does it mean for a sorting algorithm like Heap Sort or Insertion Sort to be strictly 'in-place'?",
    options: [
      "It rearranges elements within the input array using only O(1) extra auxiliary space (not counting O(log N) in textbook relaxed definitions)",
      "It finishes in O(1) time",
      "It requires duplicating the array with `malloc`",
      "It cannot touch negative integers"
    ],
    answer: "It rearranges elements within the input array using only O(1) extra auxiliary space (not counting O(log N) in textbook relaxed definitions)",
    explanation: "Heap Sort and Insertion Sort need only a constant number of index and swap variables regardless of array size N."
  },
  {
    id: 6,
    question: "If a single stack frame in C consumes 48 bytes and recursive DFS reaches depth 100,000 on an unbalanced tree, approximately how much stack space is consumed?",
    options: [
      "~4.8 MB — risking a Stack Overflow crash on default 1 MB–8 MB thread stacks",
      "48 bytes total because tail calls always auto-collapse",
      "480 bytes",
      "0 bytes because pointers live on the heap"
    ],
    answer: "~4.8 MB — risking a Stack Overflow crash on default 1 MB–8 MB thread stacks",
    explanation: "Windows default stack size is often 1 MB and Linux is typically 8 MB; linear recursion of depth 100k+ can easily crash without converting to an iterative heap stack."
  },
  {
    id: 7,
    question: "What is the Auxiliary Space Complexity of iterative Binary Search on a sorted array of N elements?",
    options: [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    answer: "O(1)",
    explanation: "Iterative Binary Search reuses three fixed variables (`low`, `high`, `mid`) across every loop iteration, whereas recursive Binary Search uses O(log N) call-stack frames."
  },
  {
    id: 8,
    question: "Why is standard top-down Merge Sort classified as O(N) Auxiliary Space even though no single frame allocates N inside `mergeSort` directly?",
    options: [
      "Merging two subarrays requires a temporary buffer proportional to N (`malloc` at most N elements simultaneously across active merges)",
      "The recursion tree has N levels deep",
      "Integers grow to N bits during merging",
      "Because Merge Sort copies every pointer twice per comparison"
    ],
    answer: "Merging two subarrays requires a temporary buffer proportional to N (`malloc` at most N elements simultaneously across active merges)",
    explanation: "The final merge step copies/merges up to N elements in a temporary buffer, giving O(N) auxiliary space (dominating the O(log N) call stack)."
  },
  {
    id: 9,
    question: "Given an N x N matrix passed as input, an algorithm allocates an extra row array `rowSum[N]` and outputs `rowSum`. What are Input Space and Auxiliary Space?",
    options: [
      "Input Space = O(N^2), Auxiliary Space = O(N)",
      "Input Space = O(N), Auxiliary Space = O(N^2)",
      "Both are O(1)",
      "Input Space = O(N^2), Auxiliary Space = O(1)"
    ],
    answer: "Input Space = O(N^2), Auxiliary Space = O(N)",
    explanation: "Storing the N x N matrix takes N^2 cells (input space), while the helper `rowSum` buffer uses N extra cells (auxiliary space)."
  },
  {
    id: 10,
    question: "Does freeing memory inside a loop (`malloc` inside iteration followed immediately by `free` before the next iteration) make peak Auxiliary Space O(N * bufferSize) or O(bufferSize)?",
    options: [
      "O(bufferSize), because Memory Space Complexity measures PEAK simultaneous memory alive at any moment in time",
      "O(N * bufferSize), because `malloc` counts cumulative historical allocations",
      "O(N^2) because heap fragmentation doubles allocations",
      "O(0)"
    ],
    answer: "O(bufferSize), because Memory Space Complexity measures PEAK simultaneous memory alive at any moment in time",
    explanation: "Unlike Time (which accumulates sequentially over steps), Space is reusable! Memory freed in step `i` is available in step `i + 1`, so peak live footprint governs Space Complexity."
  },
  {
    id: 11,
    question: "Consider `int f(int n)` making TWO recursive calls sequentially: `a = f(n-1); b = f(n-1); return a + b;` (naive recursion). What is its Time Complexity vs Space Complexity?",
    options: [
      "Time = O(2^n), Auxiliary Space = O(n)",
      "Time = O(2^n), Auxiliary Space = O(2^n)",
      "Time = O(n), Auxiliary Space = O(n)",
      "Time = O(n^2), Auxiliary Space = O(1)"
    ],
    answer: "Time = O(2^n), Auxiliary Space = O(n)",
    explanation: "Although 2^n calls execute over time, the first `f(n-1)` branch finishes and frees its stack frames BEFORE the second `f(n-1)` branch runs! Peak call-stack depth at any instant is only N."
  },
  {
    id: 12,
    question: "How does Memoization (Top-Down Dynamic Programming) typically trade Space Complexity for Time Complexity?",
    options: [
      "It spends extra Auxiliary Space (`dp[N]` table) to store subproblem answers, shrinking exponential Time O(2^n) down to polynomial Time (e.g., O(N))",
      "It eliminates all arrays to reduce Time to O(1)",
      "It increases Time to save CPU cache",
      "It runs slower but prints less output"
    ],
    answer: "It spends extra Auxiliary Space (`dp[N]` table) to store subproblem answers, shrinking exponential Time O(2^n) down to polynomial Time (e.g., O(N))",
    explanation: "Caching subproblem states trades O(N) or O(N^2) RAM to avoid recomputing overlapping branches millions of times."
  },
  {
    id: 13,
    question: "What is the Space Complexity of a 64-bit pointer variable `int *p` vs a fixed array `int fixed[100]` inside a C function?",
    options: [
      "Both contribute O(1) constant space because their byte sizes (8 bytes and 400 bytes) do NOT depend on input size N",
      "`int fixed[100]` is O(100) while `int *p` is O(N)",
      "Pointers are O(N) automatically",
      "Fixed arrays are O(log N)"
    ],
    answer: "Both contribute O(1) constant space because their byte sizes (8 bytes and 400 bytes) do NOT depend on input size N",
    explanation: "Any constant byte size independent of `N` simplifies to `O(1)` asymptotically."
  },
  {
    id: 14,
    question: "Why can storing a Graph of V vertices and E sparse edges in an Adjacency Matrix fail Memory Limit Exceeded (MLE) when V = 100,000?",
    options: [
      "An Adjacency Matrix requires O(V^2) space (~10^10 cells ≈ 40 GB), whereas an Adjacency List uses O(V + E) space (~few MB)",
      "Adjacency Matrices take O(V!) bytes",
      "Graphs cannot have 100,000 vertices in C",
      "Adjacency Lists allocate 0 bytes"
    ],
    answer: "An Adjacency Matrix requires O(V^2) space (~10^10 cells ≈ 40 GB), whereas an Adjacency List uses O(V + E) space (~few MB)",
    explanation: "Quadratic O(V^2) memory exceeds standard RAM limits once V >= ~15,000, making O(V + E) representation essential."
  },
  {
    id: 15,
    question: "When summing `int a[N]` using `for(int i=0; i<N; i++) sum += a[i];`, what are Total Space and Auxiliary Space?",
    options: [
      "Total Space = O(N), Auxiliary Space = O(1)",
      "Total Space = O(1), Auxiliary Space = O(1)",
      "Total Space = O(N), Auxiliary Space = O(N)",
      "Total Space = O(N^2), Auxiliary Space = O(1)"
    ],
    answer: "Total Space = O(N), Auxiliary Space = O(1)",
    explanation: "The array `a` takes O(N) input space; the function itself uses only `i` and `sum` (O(1) extra memory)."
  },
  {
    id: 16,
    question: "Which statement correctly links Big-O Space Complexity to Garbage Collection / C manual memory management?",
    options: [
      "Leaking heap memory inside a loop turns expected O(1) auxiliary space into unbounded O(N) live memory until crash",
      "Calling `free()` doubles Time Complexity",
      "C compilers automatically free arrays allocated via `malloc` at loop end",
      "Heap memory does not count toward Space Complexity"
    ],
    answer: "Leaking heap memory inside a loop turns expected O(1) auxiliary space into unbounded O(N) live memory until crash",
    explanation: "Memory not freed remains resident in RAM, increasing live space usage linearly with iterations."
  },
  {
    id: 17,
    question: "In the RAM (Random Access Machine) computation model, which assumption lets Time Complexity ignore hardware quirks?",
    options: [
      "Each primitive operation (+, -, *, array access, branch) takes 1 unit step, and memory accesses take uniform O(1) time",
      "All programs execute in parallel on infinite cores",
      "Multiplication of two 1,000,000-digit numbers takes 1 step",
      "Sorting takes 1 step regardless of N"
    ],
    answer: "Each primitive operation (+, -, *, array access, branch) takes 1 unit step, and memory accesses take uniform O(1) time",
    explanation: "The RAM model counts simple machine-word instructions uniformly as O(1) per instruction."
  },
  {
    id: 18,
    question: "What happens to Space Complexity when replacing a recursive DFS on a graph with an explicit `visited[]` array and explicit stack?",
    options: [
      "Both require O(V) auxiliary space, but the explicit heap stack safely avoids OS thread Call-Stack Overflow",
      "The explicit stack uses O(1) space",
      "The recursive version uses O(1) space",
      "Explicit stack raises Time Complexity to O(V^2)"
    ],
    answer: "Both require O(V) auxiliary space, but the explicit heap stack safely avoids OS thread Call-Stack Overflow",
    explanation: "Heap size can scale up to gigabytes safely while thread call stacks are tiny (a few megabytes)."
  },
  {
    id: 19,
    question: "Can an algorithm run in O(N^2) Time Complexity while using ONLY O(1) Auxiliary Space?",
    options: [
      "Yes — Bubble Sort, Selection Sort, and naive nested-loop All-Pairs checks take O(N^2) time and O(1) extra space",
      "No — Time Complexity can never exceed Space Complexity",
      "Only if N < 10",
      "Only using dynamic arrays"
    ],
    answer: "Yes — Bubble Sort, Selection Sort, and naive nested-loop All-Pairs checks take O(N^2) time and O(1) extra space",
    explanation: "Time is cumulative across loops, whereas Space can be overwritten/reused every iteration (`i`, `j`, `temp`), so Time >= Space is extremely common!"
  },
  {
    id: 20,
    question: "Can a deterministic sequential algorithm meaningfully use MORE Space Complexity than Time Complexity (e.g., O(N^2) space allocated in O(N) time)?",
    options: [
      "No — initializing or writing every cell of S units of allocated memory itself requires at least Omega(S) time! (Unless uninitialized OS pages are counted separately)",
      "Yes — `malloc` initializes 1 TB to zero in O(1) time",
      "Always — Space is always >= Time",
      "Yes, whenever recursion is used"
    ],
    answer: "No — initializing or writing every cell of S units of allocated memory itself requires at least Omega(S) time! (Unless uninitialized OS pages are counted separately)",
    explanation: "A classical Turing/RAM machine touches at most 1 memory cell per time step, so used Space S(n) <= Time T(n) in standard complexity theory."
  },
  {
    id: 21,
    question: "What is the Space Complexity of a Frequency Array `freq[26]` used to check if two strings of length N are anagrams?",
    options: [
      "O(1) constant auxiliary space (26 fixed ASCII alphabet slots regardless of string length N)",
      "O(N) space",
      "O(26^N) space",
      "O(N log N) space"
    ],
    answer: "O(1) constant auxiliary space (26 fixed ASCII alphabet slots regardless of string length N)",
    explanation: "Because alphabet size 26 is a constant independent of N, `int freq[26]` stays O(1) extra space even for 10-million-character strings."
  },
  {
    id: 22,
    question: "Why does Morris Inorder Traversal drop Binary Tree traversal Auxiliary Space from O(h) down to O(1)?",
    options: [
      "It temporarily rewires existing unused leaf NULL `right` pointers as return threads instead of allocating stack frames",
      "It deletes tree nodes as it visits them",
      "It sorts values in place",
      "It only traverses the root node"
    ],
    answer: "It temporarily rewires existing unused leaf NULL `right` pointers as return threads instead of allocating stack frames",
    explanation: "By reusing existing NULL pointer memory inside tree nodes, zero extra stack or heap memory is allocated."
  },
  {
    id: 23,
    question: "In C, why does `calloc(n, sizeof(int))` often take O(N) real initialization cost compared to `malloc`, while asymptotically both remain O(N) space?",
    options: [
      "`calloc` zeros all `n * sizeof(int)` bytes before returning, ensuring deterministic zero bits across O(N) space",
      "`calloc` uses O(N^2) extra bytes for safety",
      "`malloc` only allocates O(1) bytes even when passed N",
      "`calloc` allocates memory on the CPU L1 cache permanently"
    ],
    answer: "`calloc` zeros all `n * sizeof(int)` bytes before returning, ensuring deterministic zero bits across O(N) space",
    explanation: "Both reserve `4N` bytes for N 32-bit ints (O(N) space), with `calloc` performing zero-initialization."
  },
  {
    id: 24,
    question: "Suppose an algorithm converts a Singly Linked List of N nodes into an Array of N pointers for O(1) binary search. What are Time and Auxiliary Space?",
    options: [
      "Time = O(N) build + O(log N) search -> O(N); Auxiliary Space = O(N) for the pointer array",
      "Time = O(log N), Auxiliary Space = O(1)",
      "Time = O(N^2), Auxiliary Space = O(1)",
      "Time = O(1), Auxiliary Space = O(N^2)"
    ],
    answer: "Time = O(N) build + O(log N) search -> O(N); Auxiliary Space = O(N) for the pointer array",
    explanation: "Creating the auxiliary pointer index trades O(N) extra space to turn random access from O(N) traversal into O(1)."
  },
  {
    id: 25,
    question: "Which sorting algorithm guarantees O(N log N) worst-case Time AND O(1) Auxiliary Space simultaneously?",
    options: [
      "Heap Sort",
      "Merge Sort",
      "Quick Sort",
      "Counting Sort"
    ],
    answer: "Heap Sort",
    explanation: "Merge Sort needs O(N) buffer; Quick Sort degrades to O(N^2) time and O(N) stack; Heap Sort guarantees O(N log N) time + O(1) auxiliary space via iterative sift-down."
  },
  {
    id: 26,
    question: "If you pass a 10 MB struct by VALUE (`void process(BigStruct s)`) into a C function vs passing by pointer (`const BigStruct *s`), how does Auxiliary Space per call change?",
    options: [
      "Pass-by-value copies all 10 MB onto the call stack per call (easily crashing recursion!), whereas pass-by-pointer copies only 8 bytes",
      "Pass-by-value shares the original memory with zero copy",
      "Pointers copy 10 MB onto the heap",
      "C converts all structs > 1 KB to pass-by-pointer automatically"
    ],
    answer: "Pass-by-value copies all 10 MB onto the call stack per call (easily crashing recursion!), whereas pass-by-pointer copies only 8 bytes",
    explanation: "C copies value parameters onto the stack frame; passing large structs or arrays by pointer avoids O(structSize) stack duplication and O(structSize) copy time."
  },
  {
    id: 27,
    question: "In competitive programming / interviews, if a problem allows 256 MB memory limit, roughly how many 32-bit `int` elements can fit safely in an auxiliary array?",
    options: [
      "Roughly 64 million `int`s (256 MB / 4 bytes = 67,108,864 ints, minus overhead ~ 50-60 million)",
      "256 million `int`s",
      "1 million `int`s",
      "4 billion `int`s"
    ],
    answer: "Roughly 64 million `int`s (256 MB / 4 bytes = 67,108,864 ints, minus overhead ~ 50-60 million)",
    explanation: "Knowing physical byte budgets (`4 bytes * N` for `int`, `8 bytes * N` for `long long`) translates abstract O(N) or O(N^2) space into exact RAM limits."
  },
  {
    id: 28,
    question: "An iterative function allocates a 2D DP array `dp[2][N]` instead of `dp[N][N]` using a rolling-row trick. How does Space Complexity change?",
    options: [
      "Auxiliary Space drops dramatically from O(N^2) down to O(N) while preserving the same Time Complexity",
      "Time drops from O(N^2) to O(1)",
      "Space increases to O(2^N)",
      "Both Time and Space become O(1)"
    ],
    answer: "Auxiliary Space drops dramatically from O(N^2) down to O(N) while preserving the same Time Complexity",
    explanation: "When row `i` only depends on row `i - 1`, retaining just two rows shrinks memory quadratically from N^2 to 2N."
  },
  {
    id: 29,
    question: "Why does Tail-Call Optimization (TCO) matter for Space Complexity when supported by GCC `-O2`?",
    options: [
      "A true tail-recursive function can reuse the current stack frame instead of pushing N new frames, turning O(N) stack space into O(1)",
      "TCO eliminates Time Complexity completely",
      "TCO automatically parallelizes loops across threads",
      "TCO allocates frames on disk instead of RAM"
    ],
    answer: "A true tail-recursive function can reuse the current stack frame instead of pushing N new frames, turning O(N) stack space into O(1)",
    explanation: "If nothing remains after the recursive call (`return helper(...)`), the compiler jumps instead of pushing a return frame — though C does not guarantee TCO under `-O0`."
  },
  {
    id: 30,
    question: "Which summary accurately pairs Time Complexity and Auxiliary Space Complexity?",
    options: [
      "Time Complexity = rate of operation growth with N; Auxiliary Space = peak temporary extra memory (variables + heap buffers + active call stack) beyond the input",
      "Time Complexity = CPU clock speed; Space Complexity = hard drive capacity",
      "Time Complexity applies only to sorting; Space applies only to linked lists",
      "Both are measured purely by counting lines of source code"
    ],
    answer: "Time Complexity = rate of operation growth with N; Auxiliary Space = peak temporary extra memory (variables + heap buffers + active call stack) beyond the input",
    explanation: "Measuring operation growth and peak extra memory gives hardware-independent clarity across algorithms."
  }
];

export default questions;
