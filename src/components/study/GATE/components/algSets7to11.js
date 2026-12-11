// GATE CSE Algorithms Question Sets: Sets 7 to 11 (20 GATE Qs per set = 100 Qs)

export const ALG_SETS_7_TO_11 = [
  // =========================================================================
  // SET 7: QuickSort Partitioning, Randomized Analysis & QuickSelect
  // =========================================================================
  {
    setIndex: 6,
    title: "Set 7: QuickSort Partitioning, Randomized Bounds & QuickSelect",
    subtitle: "Covers Lomuto vs Hoare partitioning, tail-call O(log n) stack guarantee, randomized indicator expectation, and 3-way Dutch Flag.",
    checklist: [
      "Lomuto vs Hoare partitioning behavior on sorted & all-duplicate inputs",
      "Expected comparison proof `2 / (j - i + 1)` & `O(n log n)` average runtime",
      "Smaller-side-first recursion + tail-loop keeping stack strictly `O(log n)`",
    ],
    traps: [
      "On an all-equal array (`[5, 5, ..., 5]`), Lomuto produces maximally skewed `(n-1, 0)` splits (`Theta(n^2)`), whereas Hoare splits evenly `(n/2, n/2)` (`Theta(n log n)`)!",
      "QuickSort is NOT stable in-place, requires `O(log n)` expected stack space (`O(n)` naive worst-case without smaller-first tail recursion).",
    ],
    questions: [
      {
        id: "alg-s7-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Lomuto Partition Trace",
        syllabusTopic: "Pivot Final Position Index",
        question: "Execute standard CLRS Lomuto partition (`pivot = A[high] = 70`, `i = -1`, scanning `j = 0..5` incrementing `i` & swapping `A[i] <-> A[j]` whenever `A[j] <= 70`, then swapping `A[i+1] <-> A[6]`) on `A = [10, 80, 30, 90, 40, 50, 70]`. At which `0`-based index does pivot `70` land?",
        answer: 4,
        explanation: "Items `<= 70` in `A[0..5]` are `10, 30, 40, 50` (`4` elements), placing `70` cleanly into `A[4]` (`[10, 30, 40, 50, 70, 90, 80]`)."
      },
      {
        id: "alg-s7-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Duplicate Keys in Lomuto vs Hoare",
        syllabusTopic: "All-Equal Array Complexity",
        question: "Given an array of `n` **identical** elements (`A = [7, 7, ..., 7]`), compare the tight runtime of deterministic `(Lomuto-pivot QuickSort, Hoare-pivot QuickSort)`:",
        options: [
          "`(Theta(n log n), Theta(n log n))`",
          "`(Theta(n^2), Theta(n log n))`",
          "`(Theta(n), Theta(n log n))`",
          "`(Theta(n^2), Theta(n^2))`"
        ],
        answer: 1,
        explanation: "Lomuto advances `i` past all `<= pivot` elements, partitioning `[n-1]` vs `[]` (`Theta(n^2)`). Hoare stops BOTH pointers on equality and swaps, meeting right at `mid` (`Theta(n log n)`)!"
      },
      {
        id: "alg-s7-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE QuickSort Worst-Case Comparisons",
        syllabusTopic: "Max Compares for n=15",
        question: "What is the MAXIMUM possible number of element comparisons executed by deterministic last-element-pivot QuickSort on an already-sorted array of `n = 15` distinct elements (where partitioning a size-`k` subarray performs `k - 1` comparisons)?",
        answer: 105,
        explanation: "Skewed partitions do `14 + 13 + ... + 1 = 15 * 14 / 2 = 105` comparisons."
      },
      {
        id: "alg-s7-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE QuickSort Engineering & Proofs",
        syllabusTopic: "Stack Depth, Pivots & Stability",
        question: "Which statements about **QuickSort** are TRUE?",
        options: [
          "Always recurring on the SMALLER partition first and iterating (`tail call`) on the larger partition limits stack space strictly to `O(log n)` even in worst-case `O(n^2)` time",
          "Even if a partition always splits `9 : 1` (`T(n) = T(n/10) + T(9n/10) + Theta(n)`), total QuickSort runtime stays `Theta(n log n)`",
          "Randomized pivot selection ensures `O(n log n)` expected runtime on EVERY input array (eliminating deterministic bad permutations)",
          "Standard in-place Hoare QuickSort is a **stable** sort"
        ],
        answer: [0, 1, 2],
        explanation: "Standard QuickSort swaps elements across arbitrary distances around the pivot and is NOT stable."
      },
      {
        id: "alg-s7-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Randomized Indicator Expectation",
        syllabusTopic: "Exact Pair Comparison Probability",
        question: "In **Randomized QuickSort** on `n` distinct sorted keys `z_1 < z_2 < ... < z_n`, what is the exact probability that keys `z_2` and `z_7` are directly compared against each other during the run?",
        options: ["`1 / 2`", "`1 / 3` (`2 / (7 - 2 + 1)`)", "`1 / 6`", "`2 / n`"],
        answer: 1,
        explanation: "Keys `z_i` and `z_j` are compared iff the first pivot chosen from `[z_i .. z_j]` is either `z_i` or `z_j`, giving probability `2 / (j - i + 1) = 2 / 6 = 1/3`!"
      },
      {
        id: "alg-s7-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE QuickSort Asymmetric Tree Height",
        syllabusTopic: "99:1 Split Recurrence Bound",
        question: "QuickSort consistently splits `9:1` (`T(n) = T(n/10) + T(9n/10) + c*n`)? Actually test exact small trace: suppose an array of `16` items uses **ideal median pivot** every time (`1` partition of `n` uses `n - 1` comparisons, splits into `7` and `8` -> total comparisons = `15 + (6 + 7) + ...`). What exact total number of comparisons occur if every partition of size `k` does `k - 1` comparisons across `n = 7` items with perfect middle splits (`7 -> 3 + 3 -> 1+1 + 1+1`)?",
        answer: 10,
        explanation: "Level 0: `7 - 1 = 6` comparisons (leaves two size-3 parts). Level 1: `2 * (3 - 1) = 4` comparisons (leaves size-1 parts, 0 checks). Total = `6 + 4 = 10`."
      },
      {
        id: "alg-s7-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE 3-Way Dutch National Flag QuickSort",
        syllabusTopic: "Handling Heavy Duplicate Inputs",
        question: "Why does **3-way partitioning** (`< pivot`, `== pivot`, `> pivot`) transform QuickSort from `O(n log n)` down to `O(n)` when there are only `O(1)` distinct key values?",
        options: [
          "Uses Counting Sort array",
          "All elements equal to the pivot cluster into the middle block and are **excluded completely** from both recursive calls",
          "Picks minimum as pivot always",
          "Eliminates swaps completely"
        ],
        answer: 1,
        explanation: "Excluding the middle `== pivot` band shrinks total recursion levels strictly by the count of distinct keys (`O(n * k) = O(n)` for constant `k`)."
      },
      {
        id: "alg-s7-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Stack Frame Limit in Naive vs Tail QuickSort",
        syllabusTopic: "Depth Reduction on Worst-Case n=500",
        question: "On a pathological worst-case input of `n = 500` elements (`(n-1, 0)` splits), naive 2-call recursive QuickSort reaches stack depth `500`. Using smaller-first + tail-iteration (`while`), what is the MAXIMUM stack recursion depth reached on that SAME worst-case input (`0` elements on smaller side -> `1` active frame!)?",
        answer: 1,
        explanation: "The smaller partition has `0` elements (immediate base return), so `while` loops in-place inside `1` single call frame (`O(1)` depth here, `<= log2(500)` overall)!"
      },
      {
        id: "alg-s7-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dual-Pivot QuickSort (Java)",
        syllabusTopic: "Why Java Arrays.sort Uses Dual-Pivot",
        question: "Why does **Dual-Pivot QuickSort** (Yaroslavskiy, splitting into `3` segments with pivots `P1 <= P2`) outperform classic 1-pivot QuickSort empirically on modern CPUs despite performing slightly more comparisons?",
        options: [
          "It runs in `O(n)` time",
          "Decreasing recursion depth by `log_3` reduces total RAM scanned/cache misses across memory hierarchy (`~0.8x` data transfers!)",
          "It eliminates worst-case `O(n^2)` cleanly",
          "It makes sorting stable"
        ],
        answer: 1,
        explanation: "Each pass touches RAM elements once across 2 pivots (fewer cache line misses total across `log_3 n` levels vs `log_2 n`)."
      },
      {
        id: "alg-s7-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE QuickSelect Partition Trace",
        syllabusTopic: "Finding 3rd Smallest via Pivot",
        question: "To find the `3`-rd smallest (`0`-indexed `target = 2`) in `[45, 12, 78, 23, 56, 34, 67]`, pass 1 uses Lomuto with `pivot = 67` (`places 67 at index 5`), pass 2 recurs on left `[45, 12, 34, 23, 56]` with `pivot = 56` (`places 56 at index 4`), pass 3 recurs with `pivot = 23`! How many elements strictly `< 23` move left of `23` (`[12]`) placing `23` at `A[1]`, and what element is the `3`-rd smallest?",
        answer: 34,
        explanation: "Sorted order is `[12, 23, 34, 45, 56, 67, 78]`; `3`-rd smallest (`1`-indexed) is `34`."
      },
      {
        id: "alg-s7-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Median-of-Three Pivot Pitfall",
        syllabusTopic: "Deterministic Adversary Inputs",
        question: "Regarding Median-of-Three QuickSort (`pivot = median(A[low], A[mid], A[high])`), which statements are TRUE?",
        options: [
          "Sorted and reverse-sorted arrays split evenly near `n / 2` (`Theta(n log n)` instead of `Theta(n^2)`!)",
          "Because pivot choice remains deterministic, a **killer adversary** can still construct `O(n^2)` inputs",
          "Using Median-of-Three completely replaces the need for Insertion Sort small-subarray cutoffs (FALSE — tiny arrays `<= 16` still benefit from Insertion Sort)",
          "IntroSort prevents `O(n^2)` worst-case by switching to **HeapSort** when recursion depth exceeds `2 * log2(n)`"
        ],
        answer: [0, 1, 3],
        explanation: "C++ `std::sort` uses IntroSort (`QuickSort + HeapSort fallback + InsertionSort cutoff`) to combine `O(n log n)` worst-case with fast QuickSort constants."
      },
      {
        id: "alg-s7-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Best-Case QuickSort Input",
        syllabusTopic: "When Already Sorted Hits Worst Case vs Balanced",
        question: "If a QuickSort implementation ALWAYS chooses the **exact middle element** `A[(low + high) / 2]` as pivot without shuffling, how fast does it sort an already-sorted array?",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n^2)", "Theta(log n)"],
        answer: 1,
        explanation: "Picking `mid` on an already-sorted array produces perfect `n/2` splits at every level -> `Theta(n log n)`!"
      },
      {
        id: "alg-s7-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Identifying Pivot After One Partition",
        syllabusTopic: "Valid Pivot Count in Array",
        question: "In an unsorted array `[14, 7, 19, 22, 35, 31, 40]`, an element could have been a **valid QuickSort pivot** just partitioned if ALL elements to its left are `<=` it AND ALL elements to its right are `>=` it. How many elements satisfy this condition?",
        answer: 3,
        explanation: "Check left-max <= x <= right-min: `14` (right min `7 < 14` NO), `7` (left max `14 > 7` NO), `19` (`max(14,7)=14 <= 19 <= min(22..40)=22` **YES**!), `22` (`19 <= 22 <= 31` **YES**!), `35` (right `31 < 35` NO), `31` (left `35 > 31` NO), `40` (`35 <= 40` **YES**!). Count = `3` (`19, 22, 40`)."
      },
      {
        id: "alg-s7-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Worst-Case Even-Depth Check",
        syllabusTopic: "Why QuickSort Beats Merge Sort in Practice",
        question: "Why does Randomized QuickSort usually outperform Merge Sort in-memory on primitive integer arrays despite identical `Theta(n log n)` average complexity?",
        options: [
          "QuickSort performs strictly fewer comparisons than Merge Sort",
          "In-place sequential partition scanning exhibits superior spatial cache locality and requires ZERO `O(n)` scratch array allocations",
          "QuickSort avoids recursion completely",
          "QuickSort runs in `O(n)` average time"
        ],
        answer: 1,
        explanation: "Merge Sort actually makes slightly *fewer* comparisons, yet QuickSort's tight sequential in-place loop wins via L1/L2 cache efficiency."
      },
      {
        id: "alg-s7-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hoare Partition Final Return Value",
        syllabusTopic: "First Split Index Trace",
        question: "Run CLRS Hoare partition (`pivot = A[0] = 5`, `i = -1, j = 6`, increment `i` while `A[i] < 5`, decrement `j` while `A[j] > 5`, swap while `i < j`) on `A = [5, 3, 8, 4, 2, 7]`. What index `j` is returned on the stopping cross (`i >= j`)?",
        answer: 2,
        explanation: "Trace: `i=0 (5>=5), j=4 (2<=5)` swaps `[2,3,8,4,5,7]`; `i=2 (8>=5), j=3 (4<=5)` swaps `[2,3,4,8,5,7]`; next `i=3, j=2` crosses (`i >= j`) returning `j = 2` (partitioning `[2,3,4]` and `[8,5,7]`)."
      },
      {
        id: "alg-s7-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Lower Bound Uniqueness in QuickSort",
        syllabusTopic: "Subproblem Independence",
        question: "Unlike Merge Sort (`divide` is `O(1)`, `combine` is `O(n)`), in QuickSort the heavy `Theta(n)` work occurs during which phase?",
        options: [
          "The **Divide (Partition)** step (`combine` is a trivial `O(1)` no-op!)",
          "The Combine step",
          "After both subproblems finish",
          "Only at base leaves"
        ],
        answer: 0,
        explanation: "Partitioning rearranges elements around the pivot BEFORE recursion, making the post-recursion combine step `O(1)`!"
      },
      {
        id: "alg-s7-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Two-Item Partition Recurrence",
        syllabusTopic: "Total Expected Pair Compares N=4",
        question: "For `n = 3` distinct elements, the expected number of comparisons in Randomized QuickSort is `sum_{1 <= i < j <= 3} 2 / (j - i + 1) = E`. What exact integer is `3 * E`?",
        answer: 8,
        explanation: "Pairs `(1,2): 2/2=1`, `(2,3): 2/2=1`, `(1,3): 2/3`. `E = 8/3`, so `3 * E = 8`!"
      },
      {
        id: "alg-s7-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE QuickSort on Linked Lists",
        syllabusTopic: "Head Pivot Advantages on Singly Lists",
        question: "Can QuickSort execute on a Singly Linked List in `O(1)` auxiliary node space (`O(log n)` stack)?",
        options: [
          "Yes — partition into `< pivot`, `== pivot`, `> pivot` sublists by relinking existing `next` pointers sequentially",
          "Impossible because Hoare needs backward `j--`",
          "Takes `O(n^3)` minimum on lists",
          "Breaks `O(n log n)` average completely"
        ],
        answer: 0,
        explanation: "Partitioning via sequential forward `next` buckets (`<`, `=`, `>`) avoids backward `j--` completely, though Merge Sort remains safer (`O(n log n)` guaranteed)."
      },
      {
        id: "alg-s7-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Nuts and Bolts Matching",
        syllabusTopic: "Cross-Comparison Partitioning",
        question: "Given `n = 5` matching nuts & bolts (`no direct nut-nut or bolt-bolt comparisons allowed`), randomized QuickSort-matching runs worst-case when each chosen nut matches the extrema, partitioning `k` bolts in `k` cross-checks plus partitioning `k-1` remaining nuts in `k-1` checks (`k` shrinks `5 -> 4 -> 3 -> 2 -> 1`). How many total cross-comparisons occur (`(5+4) + (4+3) + (3+2) + (2+1)`)?",
        answer: 24,
        explanation: "`(5 + 4) + (4 + 3) + (3 + 2) + (2 + 1) = 9 + 7 + 5 + 3 = 24` comparisons."
      },
      {
        id: "alg-s7-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE QuickSort Comprehensive Review",
        syllabusTopic: "Comparing Partition Schemes & Bounds",
        question: "Which QuickSort statements are TRUE?",
        options: [
          "Worst-case time of deterministic unshuffled QuickSort is `Theta(n^2)`",
          "Hoare partitioning averages ~`3x` fewer element swaps than Lomuto partitioning",
          "Tail-call elimination on the larger subarray guarantees `O(log n)` stack space",
          "Adding a single random pivot step guarantees `O(n log n)` **strict worst-case** (zero probability of `n^2`)"
        ],
        answer: [0, 1, 2],
        explanation: "Randomization guarantees `O(n log n)` **expected** runtime; a theoretical `O(n^2)` worst case remains with exponentially tiny `(1/n!)`-scale probability."
      }
    ]
  },

  // =========================================================================
  // SET 8: Linear-Time Sorting (Counting, Radix, Bucket) & Lower Bounds
  // =========================================================================
  {
    setIndex: 7,
    title: "Set 8: Linear-Time Sorting & Comparison Lower Bounds",
    subtitle: "Covers Counting Sort stability, Radix Sort base tuning (`O(d(n+b))`), Bucket Sort expected bounds, and omega(n log n) decision trees.",
    checklist: [
      "Counting Sort `O(n + k)` & why scanning input BACKWARD enforces stability",
      "Radix Sort on `[0, n^d - 1]` with base `b = n` achieving `Theta(d n)` linear sort",
      "Information-theoretic lower bounds for sorting, merging & partial orders",
    ],
    traps: [
      "Counting Sort loses **stability** if you iterate `A[0..n-1]` FORWARD when filling `output[]` (it reverses equal keys!). Always loop `i = n - 1` DOWN TO `0`!",
      "Radix Sort MUST use a **stable** sub-sort (like Counting Sort) at each digit pass — using unstable QuickSort corrupts lower digits!",
    ],
    questions: [
      {
        id: "alg-s8-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Radix Sort Sub-Sort Mandate",
        syllabusTopic: "Why Digit Sort Must Be Stable",
        question: "LSD Radix Sort sorts `d`-digit numbers from least-significant digit to most-significant digit. If you replace Counting Sort with an **unstable** `O(n)` in-place partition at each digit, what fails?",
        options: [
          "Runtime increases to `O(2^n)`",
          "Sorting higher digits scrambles relative order previously established by lower digits when keys share the current higher digit",
          "Negative numbers cannot be shifted",
          "Counting array overflows"
        ],
        answer: 1,
        explanation: "For `(25, 21)`, pass 1 puts `21` before `25`. Pass 2 sees tie `2 == 2`: ONLY a stable sort keeps `21` before `25`!"
      },
      {
        id: "alg-s8-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Radix Sort Base-n Tuning",
        syllabusTopic: "Optimal Bits-Per-Pass Speedup",
        question: "Sorting `n = 65536` (`2^16`) unsigned `64`-bit integers using LSD Radix Sort choosing radix `b = n = 2^16` (each digit = `16` bits) executes how many linear Counting-Sort passes across all `64` bits?",
        answer: 4,
        explanation: "`64 / log2(65536) = 64 / 16 = 4` passes (`O(4 * (n + n)) = O(n)`!)."
      },
      {
        id: "alg-s8-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decision Tree Minimum Height",
        syllabusTopic: "Stirling Exact Leaves for n = 6",
        question: "Using the information-theoretic decision tree bound `h >= ceil(log2(n!))`, what is the exact minimum worst-case number of comparisons ANY comparison-based sort needs on `n = 6` arbitrary elements (`6! = 720`)?",
        answer: 10,
        explanation: "`6! = 720`. Since `2^9 = 512 < 720 <= 1024 = 2^10`, minimum worst-case height is `10`."
      },
      {
        id: "alg-s8-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Linear Sort Complexities",
        syllabusTopic: "Counting, Radix & Bucket Tradeoffs",
        question: "Which statements about non-comparison sorting algorithms are TRUE?",
        options: [
          "Counting Sort on `n` integers in `{0..k}` runs in `Theta(n + k)` time and `Theta(n + k)` auxiliary space",
          "LSD Radix Sort on integers in `{0..n^3 - 1}` runs in `Theta(n)` worst-case time when using base `b = n`",
          "Bucket Sort runs in `O(n)` **expected** time on uniformly distributed reals in `[0, 1)`, degrading to `O(n^2)` if all cluster into 1 bucket (with Insertion Sort)",
          "Counting Sort beats `Omega(n log n)` ONLY by using faster comparison instructions"
        ],
        answer: [0, 1, 2],
        explanation: "Counting/Radix/Bucket beat `n log n` because they **do NOT rely purely on `<` / `>` element comparisons**, instead indexing directly via key digits/values!"
      },
      {
        id: "alg-s8-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counting Sort Stability Loop",
        syllabusTopic: "Backward Pass Placement",
        question: "In Counting Sort, after building cumulative prefix counts `C[0..k]`, why do we iterate the input array **`i = n - 1` down to `0`** when placing `B[--C[A[i]]] = A[i]`?",
        options: [
          "To save `O(k)` memory",
          "So that rightmost duplicates claim higher positions first (`--C`), keeping earlier copies to their left (**stability**)",
          "To reverse the output order",
          "Cache prefetching works only backward"
        ],
        answer: 1,
        explanation: "Because `C[v]` initially points to the LAST slot of value `v` and decrements on each write, scanning right-to-left places rightmost occurrences into rightmost slots!"
      },
      {
        id: "alg-s8-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Restricted Distinct Values Lower Bound",
        syllabusTopic: "Sorting n Keys With <= k Distinct Values",
        question: "What is the tight information-theoretic comparison lower bound `ceil(log2(ways))` when sorting the 6-element multiset `{1, 1, 2, 2, 3, 3}` (knowing exact multiplicities `2, 2, 2` gives `6! / (2! 2! 2!) = 90` distinct permutations)?",
        answer: 7,
        explanation: "Multiset permutations of `{1,1,2,2,3,3}` = `6! / (2! 2! 2!) = 720 / 8 = 90`. `2^6 = 64 < 90 <= 128 = 2^7` => at least `7` comparisons!"
      },
      {
        id: "alg-s8-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sorting n^2 Bounded Keys Trap",
        syllabusTopic: "n Integers in [1 .. 2^n]",
        question: "Suppose we have `n` integers each bounded in range `[0 .. 2^n - 1]`. Does Radix Sort (`base = n`) sort them in `O(n)` time?",
        options: [
          "Yes, always `O(n)`",
          "NO — bit-length is `n` bits (`d = n / log2 n` digits of base `n`), making Radix Sort take `Theta(n^2 / log n)`!",
          "Counting Sort takes `O(n)`",
          "Takes `O(n log n)` automatically"
        ],
        answer: 1,
        explanation: "`d = log_n(2^n) = n / log2(n)` passes × `n` work per pass = `Theta(n^2 / log n)` (WORSE than `O(n log n)` comparison sorts when integers are `n`-bit!)."
      },
      {
        id: "alg-s8-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pigeonhole Sort / Small Range Prefix Array",
        syllabusTopic: "Cumulative Bucket Position Lookup",
        question: "Counting Sort runs on `[3, 1, 4, 1, 3, 2, 1, 4]` (`n = 8`, values in `1..4`). After accumulating prefix counts `C[1..4]`, what value sits in `C[3]` (representing the `1`-indexed ending slot of all `<= 3` elements)?",
        answer: 6,
        explanation: "Counts: `1:3, 2:1, 3:2, 4:2`. Prefix sums: `C[1]=3`, `C[2]=4`, `C[3]=6`, `C[4]=8`."
      },
      {
        id: "alg-s8-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Lower Bound Merging Two Sorted Lists",
        syllabusTopic: "Exact Leaf Count C(m+n, m)",
        question: "Any comparison algorithm that merges two sorted lists of equal length `n` (`2n` elements total) requires at least how many worst-case comparisons?",
        options: ["`O(log n)`", "`2n - 1` (`Theta(n)` via `log2(C(2n, n)) approx 2n`)", "`n log n`", "`n / 2`"],
        answer: 1,
        explanation: "`C(2n, n) approx 4^n / sqrt(pi n)` interleavings give decision tree height `>= log2(C(2n, n)) = 2n - O(log n)` (tight adversary gives `2n - 1`)."
      },
      {
        id: "alg-s8-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MSD Radix Sort Prefix Pass",
        syllabusTopic: "Comparing 3-Digit Decimals Pass 1",
        question: "During **MSD** (Most-Significant-Digit first) Radix Sort on 3-digit strings `[\"412\", \"198\", \"405\", \"120\", \"310\", \"499\"]`, the first bucket pass (`hundreds` digit) groups keys into buckets `0..9`. How many non-empty buckets require recursive sub-sorting (bucket size `>= 2`)?",
        answer: 2,
        explanation: "Hundreds buckets: `1 -> {198, 120}` (size 2, recur), `3 -> {310}` (size 1, done!), `4 -> {412, 405, 499}` (size 3, recur). Only `2` buckets need recursion!"
      },
      {
        id: "alg-s8-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sorting Negative Integers & Strings",
        syllabusTopic: "Handling Signed & Variable-Length Keys",
        question: "Which techniques adapt linear-time sorting cleanly?",
        options: [
          "Counting Sort handles negative integers in `[minVal .. maxVal]` by shifting indices via `key - minVal` (`k = maxVal - minVal + 1`)",
          "Signed 32-bit floats/ints can be sorted via bitwise Radix Sort by flipping the sign bit (and inverting remaining bits for negative IEEE floats!)",
          "Variable-length strings total length `L` sort in `O(L + sigma)` using **MSD Radix Sort / Trie traversal**",
          "LSD Radix Sort natively handles varying-length English strings in `O(1)` passes without right-padding"
        ],
        answer: [0, 1, 2],
        explanation: "LSD requires equalizing lengths (padding shorter strings on the right); MSD handles variable-length prefixes natively."
      },
      {
        id: "alg-s8-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE O(n) Sort Under Distinct Range Limit",
        syllabusTopic: "In-Place Boolean / Bit-Vector Sort",
        question: "Sorting `n = 1,000,000` **distinct** integers all known to lie inside `[0 .. 8,000,000)` using ONLY `1 MB` of extra RAM (`8 * 10^6` bits!) is cleanly achieved in `O(n + U)` via:",
        options: [
          "Merge Sort scratch buffer (`4 MB` exceeds limit)",
          "A single-bit **Bitset / Bitmap** array (`8,000,000` bits = `1 MB`), marking `bit[x] = 1` then scanning bits sequentially!",
          "32-bit `int count[8M]` (`32 MB` exceeds limit)",
          "Insertion Sort"
        ],
        answer: 1,
        explanation: "Bentley's classic *Programming Pearls* bit-vector sort handles distinct range-bounded keys in exact `1 MB`!"
      },
      {
        id: "alg-s8-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Comparisons via Adversary",
        syllabusTopic: "Minimum Checks for n = 5 Exact Bound",
        question: "Standard Ford-Johnson (Merge-Insertion) sorts `n = 5` elements in the exact optimal number of comparisons matching `ceil(log2(5!))`. What is that exact minimum worst-case comparison count?",
        answer: 7,
        explanation: "`ceil(log2(120)) = 7`, and Ford-Johnson achieves sorting any 5 items in exact `7` comparisons (`2` pairs + compare maxes + insert 2 items via binary search of 3 items = `2+1+2+2 = 7`)!"
      },
      {
        id: "alg-s8-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Bucket Sort Uniform Assumption Failure",
        syllabusTopic: "Worst-Case Distribution Skew",
        question: "Bucket Sort divides `[0, 1)` into `n` equal intervals. What input causes Bucket Sort (with Insertion Sort per bucket) to degrade to `Theta(n^2)`?",
        options: [
          "Uniformly random values in `[0, 1)`",
          "All `n` numbers fall inside ONE single tiny sub-interval `[0, 1/n)` in reverse order",
          "Exactly 1 number per bucket",
          "Alternating small/large keys"
        ],
        answer: 1,
        explanation: "Clustering all `n` values into 1 bucket turns it into Insertion Sort of size `n` (`Theta(n^2)`), fixable to `O(n log n)` worst-case by using MergeSort per bucket."
      },
      {
        id: "alg-s8-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sorting Within-k-Blocks Complexity",
        syllabusTopic: "Sort n/k Independent Blocks of Size k",
        question: "An `n = 100`-element array consists of `25` consecutive blocks of `4` items each where EVERY element in block `i` is smaller than every element in block `i + 1` (each 4-item block internally unsorted). Optimal total worst-case comparisons across all `25` blocks independently (`25 * 5`) is:",
        answer: 125,
        explanation: "Each size-4 block needs `ceil(log2(24)) = 5` comparisons (`Ford-Johnson`/`Merge`: 5 compares sort 4 keys!). `25 * 5 = 125` comparisons total."
      },
      {
        id: "alg-s8-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE External K-Way Sort vs In-Memory Radix",
        syllabusTopic: "Does Radix Sort Avoid Disk Passes?",
        question: "For `n` elements fitting in RAM, why is QuickSort (`O(n log n)`) STILL often chosen over Counting/Radix Sort when sorting **arbitrary 64-bit strings or custom structs**?",
        options: [
          "Counting Sort allocates massive `O(k)` arrays proportional to key universe (`2^64` impossible!), while Radix requires multiple cache-unfriendly bucket passes on large payloads",
          "QuickSort runs in `O(n)`",
          "Counting Sort cannot handle integers",
          "Radix Sort breaks on equal keys"
        ],
        answer: 0,
        explanation: "When key universe `k >> n` (e.g. arbitrary 64-bit ints/doubles/strings with tiny `n`), comparison sorts scale solely by `n` without `O(k)` allocation."
      },
      {
        id: "alg-s8-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Finding Duplicate Check Using Sorting vs Hashing",
        syllabusTopic: "Binary Decision Tree Leaves for Unique vs Duplicate",
        question: "For `n = 4` distinct elements, how many total leaves does ANY valid comparison-based sorting decision tree contain at minimum (`4!`)?",
        answer: 24,
        explanation: "Every permutation corresponds to at least 1 leaf -> minimum `4! = 24` leaves."
      },
      {
        id: "alg-s8-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Element Uniqueness Decision Tree",
        syllabusTopic: "Ben-Or Algebraic Decision Bound",
        question: "Even just deciding whether `n` arbitrary real numbers are **all distinct** (Element Uniqueness problem) under algebraic comparisons requires `Omega(n log n)` worst-case time because:",
        options: [
          "Duplicates force `O(n^2)` swaps",
          "The YES-regions partition `R^n` into `n!` disconnected components (`n!` topological regions), forcing decision tree height `>= log2(n!)`",
          "Arrays must be copied first",
          "Because Hashing is `O(n^2)`"
        ],
        answer: 1,
        explanation: "By Ben-Or's theorem, `n!` connected components in the algebraic comparison tree enforces `Omega(n log n)` height (note hashing solves it in `O(n)` expected!)."
      },
      {
        id: "alg-s8-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Sort Memory Sizing",
        syllabusTopic: "Bytes Needed for Counting Sort",
        question: "Run Counting Sort on `n = 1000` values in range `[0 .. 499]` (`k = 500`) using `4`-byte `int` arrays for `input[1000]`, `output[1000]`, and `count[500]`. Total bytes allocated across all `3` arrays?",
        answer: 10000,
        explanation: "`(1000 + 1000 + 500) * 4 = 2500 * 4 = 10000` bytes."
      },
      {
        id: "alg-s8-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Lower Bounds & Linear Sorts Check",
        syllabusTopic: "Tight Bounds Across Variants",
        question: "Which asymptotic statements are TRUE?",
        options: [
          "Every comparison-based sorting algorithm takes `Omega(n log n)` comparisons in BOTH worst-case and average-case",
          "Finding `max` AND `min` together uses strictly `O(n)` comparisons (beats `n log n`)",
          "LSD Radix Sort with Counting Sort runs stably in `O(d(n + b))` time",
          "Counting Sort is always strictly in-place using `O(1)` auxiliary RAM"
        ],
        answer: [0, 1, 2],
        explanation: "Standard Counting Sort requires `Theta(n + k)` extra memory for `count[]` and `output[]` buffers."
      }
    ]
  },

  // =========================================================================
  // SET 9: Greedy Strategy — Activity Selection, Intervals & Fractional Knapsack
  // =========================================================================
  {
    setIndex: 8,
    title: "Set 9: Greedy Strategy — Intervals, Platforms & Fractional Knapsack",
    subtitle: "Covers Activity Selection proofs, Interval Partitioning (Min Platforms), Fractional vs 0/1 Knapsack, and Greedy failure cases.",
    checklist: [
      "Activity Selection (`Earliest Finish Time` vs failing `Start/Shortest` heuristics)",
      "Interval Partitioning (`Min Rooms / Platforms` = max overlapping intervals via sweep)",
      "Fractional Knapsack `O(n log n)` (or `O(n)` via QuickSelect) vs 0/1 counterexamples",
    ],
    traps: [
      "Weighted Interval Scheduling (each interval has arbitrary profit `v_i`) CANNOT be solved by Greedy — it requires Dynamic Programming (`O(n log n)`)!",
      "Minimum coins for change with arbitrary denominations like `{1, 3, 4}` fails Greedy on target `6` (`4+1+1 = 3` coins vs optimal `3+3 = 2` coins!).",
    ],
    questions: [
      {
        id: "alg-s9-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Activity Selection Trace",
        syllabusTopic: "Maximum Non-Overlapping Intervals",
        question: "Given activities `(start, finish)`: `(1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (6,10), (8,11), (8,12), (2,14), (12,16)`. Using the optimal Greedy strategy (Earliest Finish Time), what is the MAXIMUM number of mutually compatible activities?",
        answer: 4,
        explanation: "Greedy selects: `(1,4)`, skips `(3,5),(0,6)`, picks `(5,7)`, skips `(3,9),(5,9),(6,10)`, picks `(8,11)`, skips `(8,12),(2,14)`, picks `(12,16)` -> `4` activities!"
      },
      {
        id: "alg-s9-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Why Earliest Finish Beats Shortest",
        syllabusTopic: "Counterexample to Heuristic Greedy",
        question: "Which single counterexample disproves choosing **Shortest Duration `(finish - start)`** first in unweighted Activity Selection?",
        options: [
          "`(1, 5), (5, 10)`",
          "`(0, 5), (4, 6), (5, 10)` (picking shortest `(4, 6)` blocks BOTH `(0, 5)` and `(5, 10)`, yielding 1 instead of 2!)",
          "`(0, 2), (2, 4), (4, 6)`",
          "Shortest duration is actually ALWAYS optimal"
        ],
        answer: 1,
        explanation: "A short middle interval `(4, 6)` bridging `(0, 5)` and `(5, 10)` traps the shortest-duration greedy choice to only 1 activity instead of 2."
      },
      {
        id: "alg-s9-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Fractional vs 0/1 Knapsack",
        syllabusTopic: "Greedy Value Ratio Calculation",
        question: "Knapsack capacity is `W = 50`. Three items have `(weight, value)`: `I1(10, 60)`, `I2(20, 100)`, `I3(30, 120)`. Compute `Opt_Fractional - Opt_0_1` (difference between optimal Fractional Knapsack value and optimal `0/1` Knapsack value):",
        answer: 20,
        explanation: "Ratios: `I1=6, I2=5, I3=4`. Fractional takes `I1(60) + I2(100) + 20/30 * I3(80) = 240`. `0/1` best is `I2(100) + I3(120) = 220` (`I1+I2=160`). Difference = `240 - 220 = 20`!"
      },
      {
        id: "alg-s9-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Interval Scheduling & Matroids",
        syllabusTopic: "Greedy Correctness Classification",
        question: "Which optimization problems are ALWAYS solved optimally by a **Greedy** algorithm?",
        options: [
          "Unweighted Activity Selection (maximizing count via Earliest Finish Time)",
          "Fractional Knapsack (sorting by `value / weight` descending)",
          "Minimum Number of Platforms / Rooms for fixed-time intervals (Interval Partitioning)",
          "Weighted Activity Selection (maximizing total profit `sum(v_i)` across non-overlapping intervals)"
        ],
        answer: [0, 1, 2],
        explanation: "Arbitrary item profits break Earliest-Finish Greedy (must use Dynamic Programming over `lastNonConflicting(i)`!)."
      },
      {
        id: "alg-s9-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Railway Platforms",
        syllabusTopic: "Interval Partitioning Sweep",
        question: "Six trains arrive and depart at times: `[9:00-9:10, 9:40-12:00, 9:50-11:20, 11:00-11:30, 15:00-19:00, 18:00-20:00]`. What is the MINIMUM number of platforms required so no train waits?",
        answer: 3,
        explanation: "At `11:05`, three trains (`9:40-12:00`, `9:50-11:20`, `11:00-11:30`) overlap simultaneously -> `3` platforms needed."
      },
      {
        id: "alg-s9-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Linear-Time Fractional Knapsack",
        syllabusTopic: "O(n) Weighted Median Method",
        question: "Standard Greedy Fractional Knapsack sorts by `value / weight` in `O(n log n)`. How can Fractional Knapsack actually be solved in **`O(n)` worst-case time**?",
        options: [
          "Counting Sort on floats",
          "Using BFPRT `O(n)` Weighted-Median selection to binary-prune items above/below capacity without full sorting!",
          "Dynamic Programming",
          "HeapSort"
        ],
        answer: 1,
        explanation: "Finding the median `value/weight` ratio in `O(n)`, testing the upper half's total weight, and discarding half the items per step yields `T(n) = T(n/2) + O(n) = O(n)`!"
      },
      {
        id: "alg-s9-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimizing Maximum Lateness",
        syllabusTopic: "Earliest Deadline First (EDF)",
        question: "Three single-machine jobs arrive at `t = 0` with `(processing_time, deadline)`: `J1(3, 4)`, `J2(4, 5)`, `J3(2, 7)`. Using optimal Earliest Deadline First (EDF) scheduling without preemption, what is the MINIMUM possible maximum lateness `max(0, completion - deadline)`?",
        answer: 2,
        explanation: "EDF order `J1(0..3, d=4 -> L=0)`, `J2(3..7, d=5 -> L=2)`, `J3(7..9, d=7 -> L=2)` minimizes max lateness at `2`."
      },
      {
        id: "alg-s9-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Greedy Coin Change Failure",
        syllabusTopic: "Canonical vs Non-Canonical Denominations",
        question: "Given coin denominations `{1, 5, 10, 12, 25}` (non-canonical due to `12`) and target `20`, what `(Greedy count, Optimal DP count)` pair arises?",
        options: [
          "`(5, 2)` (`12 + 5 + 1 + 1 + 1 = 5` greedy vs `10 + 10 = 2` optimal!)",
          "`(3, 2)`",
          "`(2, 2)` (Greedy stays optimal)",
          "`(4, 3)`"
        ],
        answer: 0,
        explanation: "Greedy picks `12` (`<= 20`), then `5 + 1 + 1 + 1 = 5` coins total, whereas DP uses `10 + 10 = 2` coins."
      },
      {
        id: "alg-s9-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Jump Game Greedy Reach",
        syllabusTopic: "Minimum Jumps to Array End",
        question: "Starting at index `0` of `A = [2, 3, 1, 1, 4, 2, 1]` (max jump length from `i` is `A[i]`), what is the MINIMUM number of jumps needed to reach the last index (`6`)?",
        answer: 3,
        explanation: "`0 -> 1` (since `0..2` farthest next reach is `1 + 3 = 4`), `1 -> 4`, `4 -> 6` (`4 + 4 >= 6`). Total `3` jumps!"
      },
      {
        id: "alg-s9-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Shortest Processing Time (SPT) Completion",
        syllabusTopic: "Minimizing Sum of Completion Times",
        question: "Four independent jobs with processing durations `[8, 3, 5, 2]` run sequentially on 1 CPU starting at `t = 0`. What is the **MINIMUM possible sum of completion times** (`C1 + C2 + C3 + C4`) across all job orderings?",
        answer: 35,
        explanation: "SPT orders shortest first `[2, 3, 5, 8]`: completions `2`, `2+3=5`, `5+5=10`, `10+8=18`. Sum = `2 + 5 + 10 + 18 = 35`."
      },
      {
        id: "alg-s9-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Interval Problems Complexity",
        syllabusTopic: "Merge, Overlap & Stabbing Points",
        question: "Which Greedy interval facts (`n` intervals) are TRUE?",
        options: [
          "Merging all overlapping intervals runs in `O(n log n)` by sorting on `start` time",
          "Finding minimum number of stabbing points (arrows) to burst all intervals sorts by `finish` time and stabs at each unburst interval's end (`O(n log n)`)",
          "Greedy Exchange Argument proves optimality by transforming any assumed optimal solution into the greedy solution step-by-step without degrading cost",
          "Activity Selection takes `O(n log n)` even when activities are ALREADY pre-sorted by finish time"
        ],
        answer: [0, 1, 2],
        explanation: "When intervals are pre-sorted by finish time, the single greedy scan runs in `Theta(n)` linear time!"
      },
      {
        id: "alg-s9-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Assign Cookies / Bipartite Greedy",
        syllabusTopic: "Sorted Two-Pointer Greedy Matching",
        question: "To satisfy maximum greedy children (`greed g[]`) using cookies (`sizes s[]`, each child gets at most 1 cookie `s[j] >= g[i]`): sorting both arrays and matching smallest `s[j]` to current smallest `g[i]` works optimally via:",
        options: [
          "Max-flow only",
          "Exchange argument (`never waste a larger cookie on an easy child when a smaller sufficient cookie exists`)",
          "NP-hard backtracking",
          "Dynamic Programming `O(2^n)`"
        ],
        answer: 1,
        explanation: "Saving bigger cookies for greedier children dominates strictly in `O(n log n + m log m)`."
      },
      {
        id: "alg-s9-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Arrows to Burst Balloons",
        syllabusTopic: "Interval Stabbing Exact Count",
        question: "Horizontal balloons span X-intervals `[10,16], [2,8], [1,6], [7,12]`. Shooting vertical arrows at `x` bursts any balloon containing `x` (`start <= x <= end`). What MINIMUM number of arrows bursts ALL 4 balloons?",
        answer: 2,
        explanation: "Sort by end: `[1,6]` (shoot `x=6`, bursts `[1,6]` and `[2,8]`), `[7,12]` (shoot `x=12`, bursts `[7,12]` and `[10,16]`) -> `2` arrows!"
      },
      {
        id: "alg-s9-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Offline Caching (Belady OPT)",
        syllabusTopic: "Farthest-in-Future Eviction",
        question: "Knowing the entire future page-reference sequence ahead of time, Belady's Optimal Greedy cache replacement policy evicts the cached page whose:",
        options: [
          "Most recent access occurred earliest (LRU)",
          "Next future reference lies **farthest** in the future (or never appears again)",
          "Frequency count so far is lowest (LFU)",
          "Page ID is largest"
        ],
        answer: 1,
        explanation: "Farthest-in-future maximizes time until the next unavoidable miss (provably optimal offline!)."
      },
      {
        id: "alg-s9-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximize Array Sum After K Negations",
        syllabusTopic: "Greedy Min-Flip Trace",
        question: "Given `A = [-4, -2, -1, 3, 5]`, you MUST perform exact `k = 4` sign flips (`A[i] = -A[i]`, may flip same index multiple times). What is the MAXIMUM possible final sum?",
        answer: 13,
        explanation: "Flip `-4 -> 4`, `-2 -> 2`, `-1 -> 1` (`3` flips used -> `[4, 2, 1, 3, 5]`, sum `15`), `1` flip remains -> flip smallest `1 -> -1` -> `[4, 2, -1, 3, 5]`. Max sum = `4 + 2 - 1 + 3 + 5 = 13`!"
      },
      {
        id: "alg-s9-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Greedy Choice vs DP",
        syllabusTopic: "Optimal Substructure vs Overlapping",
        question: "How does the Greedy paradigm fundamentally differ from Dynamic Programming?",
        options: [
          "Greedy has no optimal substructure",
          "Greedy commits to a single locally best choice BEFORE solving remaining subproblems (`top-down`), whereas DP solves subproblems bottom-up (`or memoized`) across ALL valid choices",
          "DP never uses arrays",
          "Greedy always outperforms DP"
        ],
        answer: 1,
        explanation: "Both rely on Optimal Substructure; Greedy additionally requires the **Greedy-Choice Property** so making one local optimal pick never needs revisiting."
      },
      {
        id: "alg-s9-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Boats Limit Weight",
        syllabusTopic: "Two-Pointer Heaviest+Lightest Pairing",
        question: "People weights `[3, 2, 2, 1, 4]` cross a river in boats carrying at most **2 people** with max weight `limit = 5`. What is the MINIMUM number of boats required?",
        answer: 3,
        explanation: "Pair heaviest+lightest (`[1, 4]` = 5 -> boat 1; `[2, 3]` = 5 -> boat 2; `[2]` -> boat 3) = `3` boats."
      },
      {
        id: "alg-s9-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Candy Distribution / 2-Pass Greedy",
        syllabusTopic: "Left-to-Right + Right-to-Left Constraints",
        question: "Children with ratings `R[0..n-1]` must each get `>= 1` candy, and any child with a higher rating than an adjacent neighbor gets strictly more candies than that neighbor. Two greedy passes (`L->R` enforcing `R[i] > R[i-1]`, then `R->L` taking `max(candies[i], candies[i+1]+1)`) run in:",
        options: ["`O(n log n)`", "`O(n)` time, `O(n)` space", "`O(n^2)`", "`O(1)` time"],
        answer: 1,
        explanation: "Forward pass satisfies all left-neighbor constraints, backward pass fixes right-neighbor constraints in linear `Theta(n)` time!"
      },
      {
        id: "alg-s9-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Fractional Knapsack Pure Trace",
        syllabusTopic: "Exact Fractional Profit",
        question: "Items `(w, v)`: `(10, 40), (20, 100), (15, 60)` with capacity `W = 35`. What maximum profit is achievable in Fractional Knapsack?",
        answer: 160,
        explanation: "Ratios: `4, 5, 4`. Take full `(20, 100)` (rem `15`), take full `(15, 60)` (rem `0`). Total = `100 + 60 = 160`."
      },
      {
        id: "alg-s9-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Greedy Counterexamples Summary",
        syllabusTopic: "When Greedy Fails",
        question: "For which problems can naive Greedy FAIL to find the global optimum?",
        options: [
          "`0/1` Knapsack (greedy by value/weight ratio)",
          "Travelling Salesman Problem (Nearest-Neighbor heuristic)",
          "Coin Change on arbitrary denominations (`{1, 3, 4}` for amount `6`)",
          "Optimal Merge Pattern of sorted files (always merging two smallest)"
        ],
        answer: [0, 1, 2],
        explanation: "Optimal Merge Pattern (Huffman merging) IS always globally optimal via Greedy!"
      }
    ]
  },

  // =========================================================================
  // SET 10: Greedy Huffman Codes & Job Sequencing With Deadlines
  // =========================================================================
  {
    setIndex: 9,
    title: "Set 10: Greedy Huffman Coding & Job Sequencing With Deadlines",
    subtitle: "Covers Optimal Merge Pattern costs, Huffman codeword bitlengths, Kraft-McMillan prefix constraints, and DSU-accelerated Job Sequencing.",
    checklist: [
      "Optimal Merge Pattern (`sum of merge sizes` = Weighted External Path Length)",
      "Huffman tie-breaking, codeword bit bounds & fixed-length compression ratio",
      "Job Sequencing with Deadlines `O(n^2)` -> `O(n log n)` via Union-Find slots",
    ],
    traps: [
      "Different tie-breaking during Huffman tree merges can change INDIVIDUAL codeword lengths, yet ALWAYS yields the EXACT same total minimum weighted path cost!",
      "If all `n` frequencies are equal (`1/n` each), Huffman generates balanced depths (`floor(log2 n)` or `ceil(log2 n)`), whereas Fibonacci frequencies produce maximally skewed depth `n - 1`!",
    ],
    questions: [
      {
        id: "alg-s10-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Optimal Merge Pattern Total Cost",
        syllabusTopic: "2-Way File Merging Cost",
        question: "Five sorted files have record counts `[5, 10, 20, 30, 30]`. Merging two files of sizes `a` and `b` costs `a + b` record moves. What is the MINIMUM total move cost to merge all `5` files into one?",
        answer: 205,
        explanation: "Greedy merges: `(5+10=15)` [cost 15] -> `(15+20=35)` [+35=50] -> `(30+30=60)` [+60=110] -> `(35+60=95)` [+95=205]."
      },
      {
        id: "alg-s10-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Huffman Tie-Break Invariance",
        syllabusTopic: "Total Cost vs Individual Lengths",
        question: "When constructing a Huffman tree for symbols whose merged weights occasionally tie with other available weights, breaking ties differently:",
        options: [
          "Can produce two distinct trees with different total weighted path costs",
          "Can alter individual symbol codeword lengths, yet BOTH trees always yield the **exact same minimum total weighted cost**",
          "Fails prefix-freeness",
          "Degrades runtime to `O(n^2)`"
        ],
        answer: 1,
        explanation: "Every valid Huffman tie-break preserves the greedy exchange optimality, fixing global `sum(f_i * l_i)` cleanly even when variance of codeword lengths differs."
      },
      {
        id: "alg-s10-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Fixed vs Huffman Bit Savings",
        syllabusTopic: "Compression Bit Count",
        question: "A `100`-character message uses 4 symbols `{A:50, B:25, C:15, D:10}`. Fixed-length binary uses `2` bits/char (`200` bits total). How many bits are SAVED by using optimal Huffman variable-length prefix coding?",
        answer: 25,
        explanation: "Huffman merges `(10,15)->25`, `(25,25)->50`, `(50,50)->100`: code lengths `A:1, B:2, C:3, D:3`. Huffman bits = `50*1 + 25*2 + 15*3 + 10*3 = 175`. Savings = `200 - 175 = 25` bits!"
      },
      {
        id: "alg-s10-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Huffman Structural Invariants",
        syllabusTopic: "Siblings, Depths & Kraft Inequality",
        question: "Which Huffman optimality properties hold for any alphabet size `n >= 2`?",
        options: [
          "The two least frequent symbols can ALWAYS be placed at maximum depth as **sibling** leaves",
          "Higher-frequency symbols can never strictly sit deeper than strictly lower-frequency symbols (`f_x > f_y => l_x <= l_y`)",
          "Codeword lengths satisfy Kraft's equality `sum_{i=1}^{n} 2^(-l_i) = 1` cleanly (full binary tree)",
          "A single character appearing > 50% of the time gets a `2`-bit codeword minimum"
        ],
        answer: [0, 1, 2],
        explanation: "Any frequency strictly dominating remaining sum merges last as a direct child of root, receiving a **`1`-bit** codeword!"
      },
      {
        id: "alg-s10-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Disjoint-Set Job Sequencing",
        syllabusTopic: "Speeding Up Slot Search From n^2 to n log n",
        question: "Using naive backward linear scan to schedule `n` jobs (`deadlines <= n`) takes `O(n^2)` worst-case. How does **Union-Find** optimize slot lookup to near-`O(n log n)` total?",
        options: [
          "Sort by deadline first",
          "Maintain `parent[t]` pointing to the latest available free time slot `<= t`, uniting filled slot `s` with `s - 1` upon assignment",
          "Use Dynamic Programming table",
          "Replace deadlines with 1"
        ],
        answer: 1,
        explanation: "`find(min(n, deadline))` locates the exact free slot in `O(alpha(n))`, then `Union(slot - 1, slot)` marks it consumed (`O(n log n)` dominated by profit sorting!)."
      },
      {
        id: "alg-s10-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Job Sequencing Maximum Profit & Job Count",
        syllabusTopic: "Deadline Slot Scheduling Numerical",
        question: "Jobs `(deadline, profit)`: `J1(2, 100), J2(1, 19), J3(2, 27), J4(1, 25), J5(3, 15)`. Schedule unit-duration jobs from `t = 0` onward to maximize profit. What is `max_profit + count_of_scheduled_jobs`?",
        answer: 145,
        explanation: "Sort descending profit: `J1(2,100)->slot 2`, `J3(2,27)->slot 1`, `J4(1,25)` full, `J2(1,19)` full, `J5(3,15)->slot 3`. Profit = `100 + 27 + 15 = 142`, jobs = `3`. `142 + 3 = 145`!"
      },
      {
        id: "alg-s10-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Longest Possible Huffman Code Condition",
        syllabusTopic: "When Does Max Length Reach n - 1?",
        question: "When constructing a Huffman code over `n` symbols with cumulative sorted frequencies `f_1 <= f_2 <= ... <= f_n`, if `f_k >= sum_{i=1}^{k-1} f_i` holds (or Fibonacci weights), the tree becomes:",
        options: [
          "Perfectly balanced height `log2 n`",
          "Maximally skewed depth `n - 1` (`1, 2, 3, ..., n-1, n-1` bits)",
          "Flat 1-level tree",
          "Invalid"
        ],
        answer: 1,
        explanation: "Whenever combined lower weights never surpass the next single frequency (e.g. `1, 1, 2, 4, 8, ...` or Fibonacci), the tree chains vertically to depth `n - 1`!"
      },
      {
        id: "alg-s10-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoding Prefix Bitstream",
        syllabusTopic: "Exact Character Length Decoded",
        question: "Using prefix dictionary `A: 0`, `B: 10`, `C: 110`, `D: 111`, decode the bitstream `1100101110100110`. How many characters are in the decoded message?",
        answer: 8,
        explanation: "Parse prefix-free tokens: `110`(C) | `0`(A) | `10`(B) | `111`(D) | `0`(A) | `10`(B) | `0`(A) | `110`(C) -> `CABDABAC` (`8` chars)!"
      },
      {
        id: "alg-s10-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Variable Processing Time Job Deadlines",
        syllabusTopic: "Unit Time vs General Duration NP-Hardness",
        question: "Job Sequencing with profits and deadlines runs in polynomial `O(n log n)` time when all jobs take `1` unit time (`p_i = 1`). When jobs have **arbitrary non-unit durations `p_i`**, maximizing profit becomes:",
        options: [
          "Still `O(n log n)` Greedy",
          "**NP-Hard** (generalizing Knapsack / Partition!)",
          "`O(n)` via Radix Sort",
          "`O(log n)`"
        ],
        answer: 1,
        explanation: "Even with a single deadline `D` for all jobs, variable durations with profits reduce straight from 0/1 Knapsack (NP-Hard!)."
      },
      {
        id: "alg-s10-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Ternary Huffman Dummy Node Check",
        syllabusTopic: "3-Way Merge Zero-Padding Rule",
        question: "When constructing an optimal **ternary (3-ary)** Huffman tree over `8` real symbols (each merge pops 3 minimum weights), how many dummy `0`-frequency leaves must be appended first so every internal node has exact degree `3` (`k = 3`, requiring `(n - 1) mod (k - 1) == 0`, i.e., `(8 + d - 1) mod 2 == 0`)?",
        answer: 1,
        explanation: "With `k = 3`, total leaves must satisfy `n_total = 1 (mod 2)`. For `n = 8` (even), add `1` dummy `0`-weight leaf (`9 = 1 (mod 2)`), yielding exact 3-way merges `9 -> 7 -> 5 -> 3 -> 1`!"
      },
      {
        id: "alg-s10-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Huffman vs Fixed Coding Bounds",
        syllabusTopic: "Entropy & Equal Probability",
        question: "Which coding theory & Huffman statements are TRUE?",
        options: [
          "Every Huffman tree of `n = 8` equal-frequency symbols yields uniform `3`-bit codewords for all `8` symbols",
          "According to Shannon's source coding theorem, average Huffman bits per symbol lies within `[H, H + 1)` where `H` is Shannon entropy",
          "Huffman coding minimizes expected codeword length symbol-by-symbol (ignoring multi-symbol arithmetic coding)",
          "Any prefix-free code CANNOT be uniquely decoded without comma delimiters"
        ],
        answer: [0, 1, 2],
        explanation: "Prefix-free codes are **instantaneously (uniquely) decodable** left-to-right with zero delimiter symbols!"
      },
      {
        id: "alg-s10-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE 3-Way Optimal Merge Cost Formula",
        syllabusTopic: "Merging 3 Sorted Files at Once",
        question: "Files of sizes `[4, 8, 10, 12, 16]` merge via a `3`-way combiner (cost = sum of merged sizes; `(n-1) mod 2 == 0` holds cleanly for `n = 5` with ZERO dummies!). Merging smallest 3 then remaining gives optimal cost:",
        options: ["72", "84", "96", "100"],
        answer: 0,
        explanation: "First 3-merge `{4, 8, 10}` -> size `22` (cost `22`). Remaining `{12, 16, 22}` -> merge size `50` (cost `+50`). Total cost = `22 + 50 = 72`!"
      },
      {
        id: "alg-s10-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Kraft Inequality Verification",
        syllabusTopic: "Remaining Capacity for Prefix Symbols",
        question: "A binary prefix code assigns 2-bit codewords to two symbols (`2` symbols of length 2) and 3-bit codewords to two symbols (`2` symbols of length 3). How many MORE `4`-bit codewords can still be added without violating prefix-freeness (`2 * 2^(-2) + 2 * 2^(-3) + k * 2^(-4) <= 1`)?",
        answer: 4,
        explanation: "`2*(1/4) + 2*(1/8) = 0.5 + 0.25 = 0.75`. Remaining probability budget `0.25 = k / 16 => k = 4`."
      },
      {
        id: "alg-s10-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Huffman Encoding Speed",
        syllabusTopic: "Priority Queue Ops Count",
        question: "Building a Huffman tree for `n` distinct characters using a Binary Min-Heap executes `BuildMinHeap` (`O(n)`) plus how many `(2 extractMin + 1 insert)` heap rounds?",
        options: ["n", "n - 1", "2n", "n log n"],
        answer: 1,
        explanation: "Each round shrinks active forest count by `1`, terminating after `n - 1` merges (`O(n log n)` total)."
      },
      {
        id: "alg-s10-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Greedy Job Sequencing With Penalty",
        syllabusTopic: "Minimum Total Penalty of Missed Deadlines",
        question: "Six unit-time jobs have `(deadline, penalty_if_late)`: `J1(4, 70), J2(2, 60), J3(4, 50), J4(3, 40), J5(1, 30), J6(4, 20)`. By greedily scheduling highest-penalty jobs before their deadlines, what is the **MINIMUM possible total penalty** incurred by missed jobs?",
        answer: 50,
        explanation: "Sort penalties desc: `J1(d=4)->slot 4`, `J2(d=2)->slot 2`, `J3(d=4)->slot 3`, `J4(d=3)->slot 1`. Slots `1..4` are now full! Remaining `J5(30)` and `J6(20)` run late -> min total penalty = `30 + 20 = 50`!"
      },
      {
        id: "alg-s10-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Prefix vs Uniquely Decodable",
        syllabusTopic: "Suffix Codes vs Prefix Codes",
        question: "Given codewords `{0, 01, 11}`, is this code prefix-free? Is `{1, 10, 110}`?",
        options: [
          "`{0, 01, 11}` is NOT prefix-free (`0` is prefix of `01`), AND `{1, 10, 110}` is NOT prefix-free (`1` is prefix of `10` and `110`!)",
          "Both are prefix-free",
          "Neither is uniquely decodable",
          "`{0, 01, 11}` is prefix-free"
        ],
        answer: 0,
        explanation: "Prefix-freeness requires zero codeword to start another (`0` starts `01`, `1` starts `10` -> neither is prefix-free, though `{0, 01, 11}` IS uniquely decodable backward!)."
      },
      {
        id: "alg-s10-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Average Weighted Path Length",
        syllabusTopic: "Huffman With Frequencies Multiples of 5",
        question: "Frequencies for 5 characters are `[5, 10, 15, 25, 45]`. Compute the exact minimum weighted path length `sum(f_i * l_i)`:",
        answer: 200,
        explanation: "Merges: `(5,10)->15`, `(15,15)->30`, `(25,30)->55`, `(45,55)->100`. Depths: `45(1), 25(2), 15(3), 5(4), 10(4)`. Cost = `45*1 + 25*2 + 15*3 + (5+10)*4 = 45 + 50 + 45 + 60 = 200`!"
      },
      {
        id: "alg-s10-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Huffman Adaptive vs Static",
        syllabusTopic: "Two-Pass Requirement & Header",
        question: "Why does classic static Huffman compression require **2 passes** over an input stream (or sending the tree/frequency table inside the compressed header)?",
        options: [
          "First pass encrypts, second compresses",
          "Pass 1 counts global symbol frequencies to construct the tree; Pass 2 encodes tokens AND decoder needs the tree metadata to invert bits",
          "Pass 2 decompresses automatically",
          "Heaps cannot run in 1 pass"
        ],
        answer: 1,
        explanation: "Static Huffman needs full frequency counts upfront before emitting bit `0/1` codes (unlike one-pass Adaptive/Vitter Huffman or LZ77)."
      },
      {
        id: "alg-s10-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Maximum Deadline Slot Bound",
        syllabusTopic: "Deadlines Exceeding N Jobs",
        question: "We have `n = 6` unit-time jobs with deadlines `[2, 100, 1, 50, 2, 100]`. At most how many jobs can be scheduled before deadline `t <= max_deadline`?",
        answer: 6,
        explanation: "`n = 6` unit jobs need at most slots `1..6` even if deadlines reach `100` (`min(n, max_d) = 6`, placing `d=1` in 1, `d=2` in 2, and `50/100` in slots `3..6`)."
      },
      {
        id: "alg-s10-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Greedy Huffman & Scheduling Check",
        syllabusTopic: "Summary Invariants",
        question: "Which statements about Huffman & Job Sequencing are TRUE?",
        options: [
          "Every internal node in a binary Huffman tree has degree exact `2` (never 1)",
          "Optimal Merge Pattern cost equals the exact sum of ALL newly created merged intermediate file sizes",
          "In Unit-Time Job Sequencing, always preferring highest-profit jobs first and putting each in the LATEST free slot `<= deadline` is globally optimal",
          "Huffman coding assigns shorter codes to LESS frequent symbols to save space"
        ],
        answer: [0, 1, 2],
        explanation: "Huffman assigns shortest codewords to the **most** frequent symbols and longest codewords to rarest symbols."
      }
    ]
  },

  // =========================================================================
  // SET 11: Minimum Spanning Trees — Prim's, Kruskal's & Cut/Cycle Proofs
  // =========================================================================
  {
    setIndex: 10,
    title: "Set 11: Minimum Spanning Trees — Prim, Kruskal & Cut/Cycle Properties",
    subtitle: "Covers MST weight calculation, Cut/Cycle theorems, uniqueness with equal weights, second-best MST, and edge transformations.",
    checklist: [
      "Kruskal's `O(E log E)` (or `O(V+E)` for `{1, 2}` weights) vs Prim's `O((V+E) log V)` / `O(E + V log V)`",
      "Distinct weights => unique MST; equal weights => uniqueness depends on cycle/cut tie positions",
      "MST monotonicity under positive monotone functions (`w^2`, `c*w`) vs `+c` shortest path pitfall",
    ],
    traps: [
      "Distinct edge weights is **SUFFICIENT** for a unique MST, NOT **NECESSARY** (a tree graph itself has a unique MST even if all edges have weight `5`!).",
      "Adding `+10` to EVERY edge weight preserves ALL MSTs (`same V-1 edges everywhere!`), even though it CAN break Dijkstra shortest paths!",
    ],
    questions: [
      {
        id: "alg-s11-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Explicit Graph MST Weight",
        syllabusTopic: "Kruskal / Prim Edge Weight Trace",
        question: "Consider connected undirected graph on `6` vertices `{A, B, C, D, E, F}` with edges: `AB:4, AC:2, BC:1, BD:5, CD:8, CE:10, DE:2, DF:6, EF:3`. What is the exact total weight of its **Minimum Spanning Tree**?",
        answer: 13,
        explanation: "Kruskal picks `BC(1)`, `AC(2)`, `DE(2)`, `EF(3)` (skips `AB(4)` cycle), then `BD(5)` connecting the components. Total weight = `1 + 2 + 2 + 3 + 5 = 13`."
      },
      {
        id: "alg-s11-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Distinct Weights Sufficiency vs Necessity",
        syllabusTopic: "Unique MST Condition Nuance",
        question: "Let `G` be a connected weighted undirected graph. Which statement regarding uniqueness of `G`'s Minimum Spanning Tree is TRUE?",
        options: [
          "`G` has a unique MST IF AND ONLY IF all edge weights in `G` are distinct",
          "Distinct edge weights is **sufficient** (not necessary) for a unique MST — even graphs with repeated weights can have a unique MST",
          "Equal weights ALWAYS create multiple MSTs",
          "A unique MST only exists when `G` is planar"
        ],
        answer: 1,
        explanation: "Counterexample for necessity: `K_3` with edges `1, 1, 5` has a unique MST `{1, 1}` despite duplicate weight `1` (or any tree with equal weights!)."
      },
      {
        id: "alg-s11-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MST Weight Shift Invariance",
        syllabusTopic: "Adding Constant +C to Every Edge",
        question: "An MST of a connected graph `G` with `12` vertices has total weight `85`. Every edge weight `w(e)` in `G` is transformed to `w'(e) = 2 * w(e) + 10`. What is the NEW Minimum Spanning Tree weight of `G'`?",
        answer: 280,
        explanation: "Any spanning tree on `12` vertices has exact `11` edges, so positive affine scaling `2w + 10` preserves the exact optimal tree: `2 * 85 + 11 * 10 = 170 + 110 = 280`!"
      },
      {
        id: "alg-s11-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Prim vs Kruskal Complexities",
        syllabusTopic: "Choosing Optimal MST by Graph Density",
        question: "Which MST complexity statements are TRUE (`|V| = n`, `|E| = m`)?",
        options: [
          "Unsorted-array Prim's runs in `O(n^2)`, making it faster than `O(m log m)` Kruskal's on very **dense** graphs (`m ~ n^2`)",
          "Fibonacci-Heap Prim's achieves `O(m + n log n)` amortized time",
          "If all edge weights in `G` are ONLY `{1, 2}`, Kruskal's can execute in `O(n + m)` (`Counting Sort` partitions weight-1 edges then weight-2 edges cleanly with Union-Find!)",
          "Kruskal's algorithm requires edge weights to be strictly positive (fails on negative edge weights)"
        ],
        answer: [0, 1, 2],
        explanation: "Both Prim's AND Kruskal's work cleanly on graphs containing **negative edge weights** (greedy order relies strictly on relative comparisons!)."
      },
      {
        id: "alg-s11-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Bottleneck Spanning Tree Theorem",
        syllabusTopic: "Minimax Edge Weight Tree",
        question: "A **Minimum Bottleneck Spanning Tree (MBST)** minimizes the weight of the single heaviest edge in the spanning tree. How does every MST relate to an MBST?",
        options: [
          "Every MBST is necessarily an MST",
          "Every **MST** is ALWAYS a valid **MBST** (though not every MBST is an MST!)",
          "They never match unless `E = V`",
          "MBST takes `O(2^V)` time"
        ],
        answer: 1,
        explanation: "If another spanning tree had strictly smaller max-edge weight than an MST, replacing a heavy cycle edge with its smaller edge would lower the MST weight — contradiction!"
      },
      {
        id: "alg-s11-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Second-Best Minimum Spanning Tree",
        syllabusTopic: "Edge Swap Difference Weight",
        question: "Using the graph from Set 11 Q1 (`AB:4, AC:2, BC:1, BD:5, CD:8, CE:10, DE:2, DF:6, EF:3`), MST has weight `13` (`{BC:1, AC:2, DE:2, EF:3, BD:5}`). Replacing 1 MST edge with 1 non-MST edge creates the **Second-Best MST**. What is the total weight of this Second-Best Spanning Tree?",
        answer: 15,
        explanation: "Evaluating cycle replacements: adding `AB(4)` drops `AC(2)` (`13 - 2 + 4 = 15`); adding `DF(6)` drops `EF(3)` (`16`); `CD(8)` drops `BD(5)` (`16`); `CE(10)` drops `BD(5)` (`18`). Second-Best MST weight = `15`."
      },
      {
        id: "alg-s11-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Lightest & Heaviest Unique Edges",
        syllabusTopic: "Always-In vs Conditional MST Inclusion",
        question: "In a connected graph `G` (`V >= 3`) with **distinct** edge weights, let `e_min` be the globally lightest edge and `e_2nd` be the second lightest edge. Are `e_min` and `e_2nd` BOTH guaranteed to belong to `G`'s unique MST?",
        options: [
          "Only `e_min` is guaranteed; `e_2nd` might not be",
          "**YES** — BOTH `e_min` and `e_2nd` MUST belong to the unique MST (no cycle can have length `< 3`, so `e_2nd` cannot be the heaviest edge of any cycle!)",
          "Neither is guaranteed",
          "Also `e_3rd` is always guaranteed (`e_3rd` can form a triangle with `e_min, e_2nd`!)"
        ],
        answer: 1,
        explanation: "Every simple cycle has `>= 3` edges, so neither the 1st-lightest nor 2nd-lightest edge can ever be the heaviest edge of a cycle (`e_3rd` CAN be excluded if `e1, e2, e3` form a triangle!)."
      },
      {
        id: "alg-s11-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Deleting MST Edge & Cut Reconnect",
        syllabusTopic: "Count of MSTs After Weight Ties",
        question: "Consider a `4`-vertex cycle graph (`1-2-3-4-1`) where ALL `4` outer cycle edges `(1,2), (2,3), (3,4), (4,1)` have weight `3`, plus diagonal chord `(1,3)` of weight `10`. How many **distinct Minimum Spanning Trees** does this graph have?",
        answer: 4,
        explanation: "Choosing any `3` out of the `4` weight-3 cycle edges forms a minimum spanning tree of weight `9` (`C(4, 3) = 4` distinct MSTs); chord `(1,3)` is strictly heavier (`10`) and never chosen."
      },
      {
        id: "alg-s11-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Maximum Spanning Tree Algorithm",
        syllabusTopic: "Negating Edge Weights / Reverse Kruskal",
        question: "How can Kruskal's algorithm find a **Maximum Spanning Tree** (maximizing sum of edge weights) of any weighted connected undirected graph?",
        options: [
          "Invert positive weights to `1 / w(e)`",
          "Sort edges in **descending** order of `w(e)` (equivalently negate `w(e) -> -w(e)` and run standard MST!)",
          "Run Floyd-Warshall",
          "Impossible for graphs with cycles"
        ],
        answer: 1,
        explanation: "Every spanning tree has exact `V - 1` edges, so `w(e) -> -w(e)` directly maps `min` to `max` cleanly without reciprocal distortion."
      },
      {
        id: "alg-s11-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Prim Order of Vertex Discovery",
        syllabusTopic: "Exact MST Total of K_4 Grid",
        question: "A `4`-vertex complete graph `K_4` has edges `1-2: 10`, `1-3: 6`, `1-4: 5`, `2-4: 15`, `3-4: 4`, plus `2-3: 12`. Starting Prim's from vertex `1`, what is the total weight of the MST (`4` vertices -> `3` edges)?",
        answer: 19,
        explanation: "From `1`: pick cheapest `1-4` (`5`). From `{1, 4}`: pick `4-3` (`4`). From `{1, 4, 3}`: cheapest to `2` is `1-2` (`10`)! Total = `5 + 4 + 10 = 19`."
      },
      {
        id: "alg-s11-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE MST Edge Updates & Dynamic Maintenance",
        syllabusTopic: "Decrease Non-Tree Edge vs Increase Tree Edge",
        question: "Suppose `T` is a known MST of `G` with distinct edge weights. Which dynamic updates require updating `T` ONLY via a single local path/cut check?",
        options: [
          "Decreasing weight of a **tree** edge `e in T` keeps `T` 100% optimal (`0` changes needed!)",
          "Increasing weight of a **non-tree** edge `e not in T` keeps `T` 100% optimal (`0` changes needed!)",
          "Decreasing weight of a **non-tree** edge `e = (u, v)` can break `T` ONLY if `w_new(e)` becomes smaller than the max-weight edge on the `u-to-v` tree path inside `T`",
          "Increasing weight of any tree edge `e` ALWAYS disconnects the graph"
        ],
        answer: [0, 1, 2],
        explanation: "Increasing a tree edge's weight may trigger replacement by the lightest cross-cut non-tree edge (`Cycle/Cut` check in `O(V + E)`), without disconnecting `G`."
      },
      {
        id: "alg-s11-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Prim vs Dijkstra Similarity & Divergence",
        syllabusTopic: "Shortest Path Tree != MST Trap",
        question: "Why can Prim's MST rooted at `s` differ from Dijkstra's Shortest-Path Tree rooted at `s` (`triangle s-a: 5, s-b: 5, a-b: 2`)?",
        options: [
          "Dijkstra picks closest **cumulative `dist[s -> u]`**, whereas Prim picks lightest **single connecting edge `w(T, u)`** regardless of distance from `s`",
          "Prim uses FIFO queue",
          "Dijkstra rejects triangles",
          "MST allows directed edges"
        ],
        answer: 0,
        explanation: "In triangle `s-a:5, s-b:5, a-b:2`: Dijkstra includes `s-a` and `s-b` (weight `10` total, `dist=5` each), while Prim takes `s-a` and `a-b` (`7` total, `dist(s,b) = 7 > 5`!)."
      },
      {
        id: "alg-s11-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boruvka's Algorithm Rounds",
        syllabusTopic: "Parallel Component Halving Max Phases",
        question: "Borůvka's MST algorithm simultaneously adds each component's lightest outgoing edge in every phase (`halving components >= 2x per round`). Starting with `V = 1000` vertices, AT MOST how many Borůvka phases (`floor(log2 1000)`) are needed to merge down to `1` MST?",
        answer: 9,
        explanation: "`1000 -> <=500 -> <=250 -> <=125 -> <=62 -> <=31 -> <=15 -> <=7 -> <=3 -> 1` -> at most `floor(log2(1000)) = 9` phases (`2^9 = 512 <= 1000 < 1024`)!"
      },
      {
        id: "alg-s11-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Verifying an MST in Linear Time",
        syllabusTopic: "Cycle Property Check",
        question: "Can a randomized (or Komlós) algorithm **verify** whether a given candidate spanning tree `T` is truly a Minimum Spanning Tree faster than `O(E log V)`?",
        options: [
          "Yes — Dixon-Rauch-Tarjan checks `T` in **`O(V + E)` linear time** without sorting all `E` edges!",
          "Impossible faster than `Omega(E log V)`",
          "Verification requires building ALL spanning trees",
          "Takes `O(V^3)` Floyd-Warshall"
        ],
        answer: 0,
        explanation: "Verifying whether every non-tree edge exceeds its tree-path maximum can be computed in `O(V + E)` deterministic time (used in Karger-Klein-Tarjan's `O(E)` expected randomized MST!)."
      },
      {
        id: "alg-s11-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Forest Minimum Feedback Edge Set",
        syllabusTopic: "Kruskal With Cycle-Breaking",
        question: "Given a weighted connected graph `G` with `V = 10` vertices and `E = 18` edges whose total edge weight across all `18` edges equals `100`, suppose `G`'s Maximum Spanning Tree has weight `72`. Removing a **minimum-weight set of edges** to make `G` acyclic leaves a tree of weight `72`. What is the minimum total weight of edges removed?",
        answer: 28,
        explanation: "Minimum Feedback Edge Set weight = `total_weight - MaxST_weight = 100 - 72 = 28`!"
      },
      {
        id: "alg-s11-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Kruskal Early Termination",
        syllabusTopic: "Stopping Once V - 1 Edges Selected",
        question: "In Kruskal's algorithm on a connected graph (`V` vertices, `E` sorted edges), when can the main loop terminate early before scanning the rest of `E`?",
        options: [
          "As soon as `V / 2` edges are added",
          "Immediately upon accepting the `(V - 1)`-st MST edge",
          "When `E` reaches weight `0`",
          "Never — must inspect all `E` edges"
        ],
        answer: 1,
        explanation: "Once `V - 1` cycle-free edges are added, all vertices share a single component and every further edge forms a cycle."
      },
      {
        id: "alg-s11-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Spanning Tree vs SPT Difference",
        syllabusTopic: "MST Weight on Weighted Cube Edges",
        question: "Consider `4` vertices `{0,1,2,3}` with `w(0,1)=5, w(0,2)=5, w(1,2)=2, w(2,3)=4, w(1,3)=10`. Compute `(Dijkstra SPT total edge weight from 0) - (MST total edge weight)`:",
        answer: 3,
        explanation: "Dijkstra SPT from `0` picks `0-1(5)`, `0-2(5)`, `2-3(4)` -> total edge weight `14`. MST picks `1-2(2)`, `2-3(4)`, `0-1(5)` -> total weight `11`. `14 - 11 = 3`."
      },
      {
        id: "alg-s11-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cycle Property Proof",
        syllabusTopic: "Excluding Strictly Heaviest Cycle Edge",
        question: "Suppose edge `e` is the **strictly heaviest** edge inside some simple cycle `C` of connected graph `G`. Can `e` EVER belong to ANY Minimum Spanning Tree of `G`?",
        options: [
          "Yes, if `G` has negative weights",
          "**NO** — deleting `e` splits `T` into two cuts bridged by at least one lighter edge `e' in C`, strictly reducing `T`'s weight (contradiction!)",
          "Only if `e` bridges two cliques",
          "Yes, if Prim starts at `e`"
        ],
        answer: 1,
        explanation: "Reverse-delete / Cycle Property guarantees a strictly heaviest edge on any cycle can never appear in any MST."
      },
      {
        id: "alg-s11-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Minimum Spanning Forest Components",
        syllabusTopic: "Kruskal on Disconnected Graphs",
        question: "Running Kruskal's algorithm completely across a **disconnected** graph of `V = 25` vertices divided into `4` connected components produces a Minimum Spanning Forest containing how many total edges?",
        answer: 21,
        explanation: "A spanning forest of `V` vertices across `c` components always has exact `V - c = 25 - 4 = 21` edges."
      },
      {
        id: "alg-s11-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE MST Edge Transformation Invariants",
        syllabusTopic: "Preserving MST Under Weight Maps",
        question: "Let all edge weights in `G` be strictly positive (`w(e) > 0`). Replacing EVERY weight `w(e)` with which transformed value GUARANTEES the exact same set of MSTs?",
        options: [
          "`w'(e) = w(e) + 100` (all spanning trees have `V - 1` edges, constant offset adds `+100*(V - 1)` uniformly!)",
          "`w'(e) = 3 * w(e)`",
          "`w'(e) = (w(e))^2` (strictly increasing for positive weights, preserving Kruskal's edge rank order!)",
          "`w'(e) = w(e)` replaced by `1 / w(e)`"
        ],
        answer: [0, 1, 2],
        explanation: "`1 / w(e)` reverses edge ordering completely (turning MST into Max-cost edge preference, violating Kruskal order!)."
      }
    ]
  }
];
