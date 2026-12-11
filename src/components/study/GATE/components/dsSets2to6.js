// GATE CSE Data Structures Question Sets: Sets 2 to 6 (20 GATE Qs per set = 100 Qs)

export const DS_SETS_2_TO_6 = [
  // =========================================================================
  // SET 2: Dynamic Arrays, Amortized Doubling & Sparse Matrices
  // =========================================================================
  {
    setIndex: 1,
    title: "Set 2: Dynamic Arrays, Amortized Doubling & Sparse Matrices",
    subtitle: "Covers dynamic table doubling/shrinking, amortized accounting, triangular/band/Toeplitz storage, and CSR sparse representations.",
    checklist: [
      "Dynamic array capacity doubling/shrinking & amortized O(1) proof",
      "Row-major / column-major formulas for triangular, symmetric & tridiagonal matrices",
      "COO 3-tuple and CSR sparse matrix memory & access analysis",
    ],
    traps: [
      "Shrinking immediately at < 50% load causes O(n) thrashing at the boundary; shrink only when load <= 25%.",
      "Toeplitz n x n matrix only needs 2n - 1 scalars, while tridiagonal needs 3n - 2 entries.",
    ],
    questions: [
      {
        id: "ds-s2-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Amortized Analysis",
        syllabusTopic: "Dynamic Array Doubling Cost",
        question: "A dynamic array starts empty with capacity `1` (`n = 0`) and doubles capacity (`cap *= 2`) only when inserting into a full array. Counting 1 write for appending a new element plus `cap_old` copies whenever resizing occurs, how many TOTAL element writes occur across `17` consecutive appends?",
        answer: 48,
        explanation: "Each append performs 1 write (`17`). Resizes trigger before items #2, #3, #5, #9, #17 copying `1 + 2 + 4 + 8 + 16 = 31` old elements. Total = `17 + 31 = 48` writes."
      },
      {
        id: "ds-s2-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Triangular Matrix Layout",
        syllabusTopic: "Lower Triangular Row-Major Mapping",
        question: "A 0-indexed `n x n` lower-triangular matrix (`A[i][j] = 0` for `i < j`) stores only entries `i >= j` row-major in a 1D array `B[0..]`. What is the index of `A[i][j]` in `B`?",
        options: [
          "`i*(i + 1)/2 + j`",
          "`j*(j + 1)/2 + i`",
          "`i*n + j`",
          "`i*(i - 1)/2 + j`"
        ],
        answer: 0,
        explanation: "Rows `0..i-1` hold `1 + 2 + ... + i = i*(i + 1)/2` elements, followed by offset `j` in row `i`."
      },
      {
        id: "ds-s2-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Upper Triangular Addressing",
        syllabusTopic: "1D Compressed Row-Major Index",
        question: "A 0-indexed `10 x 10` upper-triangular matrix (`i <= j`) stores its non-zero positions row-by-row sequentially in `B[0..54]`. At what 0-based index in `B` is `A[3][7]` stored?",
        answer: 31,
        explanation: "Row 0 has 10, row 1 has 9, row 2 has 8 (`27` elements). In row 3 (`j` starts at `3`), `A[3][7]` sits at offset `7 - 3 = 4`. Index = `27 + 4 = 31`."
      },
      {
        id: "ds-s2-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sparse Formats",
        syllabusTopic: "COO vs CSR Storage",
        question: "Regarding Sparse Matrix representations (COO 3-tuple `<row, col, val>` and Compressed Sparse Row `CSR`), which statements are TRUE?",
        options: [
          "COO saves memory over an `R x C` dense array when `nnz` (non-zeros) is small relative to `R * C`",
          "CSR compresses row indices into an `(R + 1)`-entry `row_ptr` array, enabling `O(1)` lookup of any row's non-zero slice",
          "Looking up arbitrary `M[i][j]` in an unsorted COO list takes `O(1)` worst-case time",
          "Transposing a sparse matrix in COO format swaps `row` and `col` of every triplet"
        ],
        answer: [0, 1, 3],
        explanation: "An unsorted COO triplet list requires `O(nnz)` linear scan to look up an arbitrary `(i, j)` coordinate."
      },
      {
        id: "ds-s2-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Fixed-Step Resizing",
        syllabusTopic: "Constant vs Geometric Growth",
        question: "If a dynamic array grows by a **constant** `K = 100` slots each time it overflows instead of doubling, inserting `n` elements from empty takes total time:",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n^2)", "Theta(2^n)"],
        answer: 2,
        explanation: "Copying sizes `100 + 200 + ... + n` sums to `Theta(n^2 / K) = Theta(n^2)` (`Theta(n)` amortized per insertion)."
      },
      {
        id: "ds-s2-q6",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Tridiagonal Matrix",
        syllabusTopic: "Band Element Count",
        question: "How many non-zero band positions exist in a `50 x 50` tridiagonal matrix (`|i - j| <= 1`)?",
        answer: 148,
        explanation: "A `n x n` tridiagonal matrix stores `3n - 2` entries: `3(50) - 2 = 148`."
      },
      {
        id: "ds-s2-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Column-Major Lower Triangular",
        syllabusTopic: "Index Calculation",
        question: "For an `n x n` 0-indexed lower-triangular matrix (`i >= j`) stored **column-major** in 1D array `B[0..]`, which formula gives the index of `A[i][j]`?",
        options: [
          "`j*n - j*(j - 1)/2 + (i - j)`",
          "`j*n + i`",
          "`i*(i + 1)/2 + j`",
          "`j*(j + 1)/2 + i`"
        ],
        answer: 0,
        explanation: "Columns `0..j-1` hold `n + (n-1) + ... + (n-j+1) = j*n - j*(j-1)/2` entries, plus `(i - j)` within column `j`."
      },
      {
        id: "ds-s2-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Symmetric Matrix Compression",
        syllabusTopic: "Bytes Saved vs Dense Array",
        question: "A `12 x 12` symmetric matrix (`A[i][j] = A[j][i]`) of `4`-byte ints stores only its lower triangle (`i >= j`) instead of the full `144`-entry array. How many **bytes** of memory are saved?",
        answer: 264,
        explanation: "Stored entries = `12 * 13 / 2 = 78`. Saved entries = `144 - 78 = 66`. Bytes saved = `66 * 4 = 264`."
      },
      {
        id: "ds-s2-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Band Matrix Counting",
        syllabusTopic: "Pentadiagonal Non-Zeros",
        question: "An `n x n` pentadiagonal matrix satisfies `A[i][j] = 0` whenever `|i - j| > 2` (assume `n >= 3`). Maximum number of band entries is:",
        options: ["5n - 2", "5n - 4", "5n - 6", "4n - 4"],
        answer: 2,
        explanation: "Diagonal widths: `n` + `2*(n - 1)` + `2*(n - 2)` = `5n - 6`."
      },
      {
        id: "ds-s2-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Potential Method Doubling",
        syllabusTopic: "Delta Phi Amortized Cost",
        question: "Using potential function `Phi = 2 * size - capacity`, a dynamic array at `size = 16, capacity = 16` appends its 17th element, doubling capacity to `32` (`actual cost = 17`). What is the amortized cost `c_hat = actual + (Phi_new - Phi_old)`?",
        answer: 3,
        explanation: "`Phi_old = 2(16)-16 = 16`. `Phi_new = 2(17)-32 = 2`. `c_hat = 17 + (2 - 16) = 3` (`O(1)`!)."
      },
      {
        id: "ds-s2-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Array Layout & Thrashing",
        syllabusTopic: "Memory Access & Shrink Factor",
        question: "Which array design statements are TRUE?",
        options: [
          "Row-wise iteration (`j` inner) over `A[i][j]` exploits CPU cache spatial locality in C",
          "For 0-indexed `A[R][C]`, row-major linear offset is `i * C + j`",
          "Shrinking capacity in half immediately at `< 50%` load allows alternating push/pop thrashing (`Theta(n)` per op)",
          "Column-major layout stores elements of the same row consecutively in RAM"
        ],
        answer: [0, 1, 2],
        explanation: "Column-major places consecutive elements of the *same column* adjacent in memory, not the same row."
      },
      {
        id: "ds-s2-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Rotated Array Search",
        syllabusTopic: "Binary Search on Cyclic Shift",
        question: "Finding the minimum element in a strictly ascending array of `n` elements rotated an unknown number of times (`[15, 18, 2, 3, 6, 12]`) takes optimal worst-case time:",
        options: ["Theta(1)", "Theta(log n)", "Theta(sqrt(n))", "Theta(n)"],
        answer: 1,
        explanation: "Comparing `A[mid]` with `A[high]` halves the search space each iteration in `Theta(log n)` time."
      },
      {
        id: "ds-s2-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE CSR Memory Size",
        syllabusTopic: "CSR Array Byte Footprint",
        question: "A `1000 x 1000` sparse matrix with `400` non-zero `double` (`8` B) entries is stored in CSR using `4`-byte ints for `col_idx` and `row_ptr`. What is total CSR memory size in bytes?",
        answer: 8804,
        explanation: "`values`: `400*8 = 3200`; `col_idx`: `400*4 = 1600`; `row_ptr` (`rows + 1 = 1001` ints): `1001*4 = 4004`. Total = `8804` bytes."
      },
      {
        id: "ds-s2-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Prefix Sums",
        syllabusTopic: "Static Range Sum Queries",
        question: "With a precomputed prefix-sum array `P[0..n]`, each static range sum query `sum(L..R)` is answered in:",
        options: ["O(1)", "O(log n)", "O(sqrt(n))", "O(n)"],
        answer: 0,
        explanation: "`P[R + 1] - P[L]` returns any subarray sum in constant `O(1)` time."
      },
      {
        id: "ds-s2-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Toeplitz Matrix Storage",
        syllabusTopic: "Diagonal-Constant Parameters",
        question: "Every left-to-right descending diagonal in a `25 x 25` Toeplitz matrix holds a constant value (`T[i][j] = T[i - 1][j - 1]`). What is the minimum number of scalars needed to store it?",
        answer: 49,
        explanation: "Unique diagonals = first row (`25`) + first column excluding `(0,0)` (`24`) = `2*25 - 1 = 49`."
      },
      {
        id: "ds-s2-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sparse Fast Transpose",
        syllabusTopic: "O(cols + nnz) Two-Array Bucket",
        question: "How does the Fast Transpose algorithm transpose an `R x C` COO sparse matrix (`nnz` terms) in `O(C + nnz)` time instead of `O(C * nnz)`?",
        options: [
          "Uses quicksort on every element",
          "Counts column frequencies (`rowTerms`) and computes prefix starting positions (`startingPos`) for direct 1-pass placement",
          "Converts to dense `R x C` RAM matrix first",
          "Uses binary search per column"
        ],
        answer: 1,
        explanation: "Counting occurrences per column and accumulating prefix sums lets each element jump straight to its transposed index in `O(C + nnz)`."
      },
      {
        id: "ds-s2-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Difference Array Updates",
        syllabusTopic: "O(1) Range Addition",
        question: "An initially zero array `A[0..5]` applies 3 range-adds via a difference array: `add(1, 3, +5)`, `add(2, 4, +3)`, `add(0, 2, +2)`. After reconstructing `A`, what is `A[2]`?",
        answer: 10,
        explanation: "Index `2` lies inside `[1,3]`, `[2,4]`, and `[0,2]`, accumulating `5 + 3 + 2 = 10`."
      },
      {
        id: "ds-s2-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Two-Sorted Merge Bound",
        syllabusTopic: "Worst-Case Merge Comparisons",
        question: "What is the exact worst-case number of element comparisons needed to merge two sorted arrays of sizes `m` and `n`?",
        options: ["min(m, n)", "m + n - 1", "m + n", "m * n"],
        answer: 1,
        explanation: "Each comparison places at least 1 element into output; only when the last item from each array remains interleaved do `m + n - 1` comparisons occur."
      },
      {
        id: "ds-s2-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Dynamic Shrink Threshold",
        syllabusTopic: "Quarter-Load Contraction",
        question: "A dynamic array at `capacity = 32, size = 32` shrinks its capacity in half whenever `size <= capacity / 4` after a `pop()`. Starting from `size = 32`, after popping `24` elements (`size = 8`), what is the current capacity?",
        answer: 16,
        explanation: "Size drops from `32` to `8`, triggering `8 <= 32 / 4`, which halves capacity from `32` down to `16`."
      },
      {
        id: "ds-s2-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Array Algorithmic Bounds",
        syllabusTopic: "Kadane, Fenwick & Median",
        question: "Which array complexity statements are TRUE?",
        options: [
          "Kadane's algorithm finds the maximum contiguous subarray sum in `O(n)` time and `O(1)` space",
          "Point-update + prefix-sum queries require `O(log n)` time per op using Fenwick (BIT) or Segment Trees",
          "Two-pointer search solves 2-Sum on a sorted array in `O(n)` time and `O(1)` extra space",
          "Finding the median of two equal-size (`n`) sorted arrays requires `Omega(n)` time"
        ],
        answer: [0, 1, 2],
        explanation: "Binary-partitioning the two sorted arrays finds the median in `O(log n)` time, faster than `Omega(n)`."
      }
    ]
  },

  // =========================================================================
  // SET 3: Singly Linked Lists, Fast/Slow Pointers & Reversal
  // =========================================================================
  {
    setIndex: 2,
    title: "Set 3: Singly Linked Lists, Fast/Slow Pointers & Reversal",
    subtitle: "Covers pointer-rewiring reversal, Floyd's cycle detection proof, sorted list merge, middle node, and Y-intersection.",
    checklist: [
      "Iterative 3-pointer vs recursive O(n)-stack singly list reversal",
      "Floyd's tortoise-hare cycle detection & exact cycle entry proof",
      "Deleting a non-tail node given only its node pointer in O(1)",
    ],
    traps: [
      "Reversing a singly list iteratively needs 3 pointers (`prev, curr, next`) in O(1) space; recursive reversal uses O(n) stack.",
      "Floyd's fast pointer moves 2 steps/iter -> difference is 1 step/iter, guaranteeing collision inside any cycle.",
    ],
    questions: [
      {
        id: "ds-s3-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Iterative List Reversal",
        syllabusTopic: "Trace Pointer Updates",
        question: "Consider singly linked list `1 -> 2 -> 3 -> 4 -> NULL`. The standard loop runs (`next = curr->next; curr->next = prev; prev = curr; curr = next;`) until `curr == NULL`. After `2` loop iterations, what is `prev->val * 10 + curr->val`?",
        answer: 23,
        explanation: "After iter 1: `prev = 1`, `curr = 2`. After iter 2: `prev = 2`, `curr = 3`. `2 * 10 + 3 = 23`."
      },
      {
        id: "ds-s3-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE O(1) Arbitrary Node Delete",
        syllabusTopic: "Missing Head Pointer Trick",
        question: "Given ONLY a pointer `p` to an interior (non-tail) node of a singly linked list (`head` is unknown), how can `*p` be logically removed from the list in `O(1)` time?",
        options: [
          "Impossible in `O(1)`; requires scanning from `head`",
          "Copy `p->next->data` into `p->data`, set `tmp = p->next`, update `p->next = tmp->next`, and `free(tmp)`",
          "Set `p = NULL` directly",
          "Traverse to tail first"
        ],
        answer: 1,
        explanation: "Stealing the successor node's value and unlinking the successor avoids needing `p`'s predecessor pointer (fails only if `p` is the last node)."
      },
      {
        id: "ds-s3-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Floyd Cycle Entry Proof",
        syllabusTopic: "Fast/Slow Meeting Distance",
        question: "A singly linked list has a straight stem of `L = 6` edges leading into a directed cycle of `C = 8` edges (`node 6` enters cycle `6->7->...->13->6`). Starting `slow` and `fast` at `node 0` (`slow` moves 1 edge, `fast` moves 2 edges per step), after how many steps do they FIRST meet at `t > 0`?",
        answer: 8,
        explanation: "They must be inside the cycle (`t >= 6`) and satisfy `t = 0 (mod 8)`. Smallest `t >= 6` divisible by `8` is `t = 8` (both at step-2 inside cycle = `node 8`!)."
      },
      {
        id: "ds-s3-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Singly Linked List Complexities",
        syllabusTopic: "Head vs Tail Operation Costs",
        question: "Given a singly linked list of `n` nodes storing ONLY a `head` pointer, which operations run in `O(1)` worst-case time?",
        options: [
          "Insert a new node at the front (`head`)",
          "Delete the first node (`head`)",
          "Insert directly AFTER a given node pointer `p`",
          "Delete the last node of the list"
        ],
        answer: [0, 1, 2],
        explanation: "Deleting the last node requires knowing its predecessor, taking `Theta(n)` traversal from `head`."
      },
      {
        id: "ds-s3-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Recursive Reversal Trace",
        syllabusTopic: "Pointer Reversal Correctness",
        question: "In standard recursive reversal `Node *rev(Node *h)`: when `h->next != NULL`, `Node *rest = rev(h->next);` runs. Which two lines complete the link reversal cleanly?",
        options: [
          "`h->next->next = h; h->next = NULL; return rest;`",
          "`h->next = rest; rest->next = h; return h;`",
          "`rest->next = h; h->next = NULL; return rest;`",
          "`h->next = NULL; return h;`"
        ],
        answer: 0,
        explanation: "`h->next` is still the tail of the reversed `rest` sublist! Pointing `h->next->next = h` attaches `h` to its end, and `h->next = NULL` breaks the old forward link."
      },
      {
        id: "ds-s3-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sorted Linked List Merge",
        syllabusTopic: "Auxiliary Node Allocation",
        question: "Using optimal **in-place** pointer splicing to merge two sorted singly linked lists of lengths `12` and `15` into one sorted list, how many new heap nodes are allocated (excluding at most 1 temporary dummy stack header)?",
        answer: 0,
        explanation: "Merging two existing linked lists simply re-links their `next` pointers in `O(1)` extra space (`0` heap nodes allocated)."
      },
      {
        id: "ds-s3-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Y-Intersection of Two Lists",
        syllabusTopic: "O(m+n) Time, O(1) Space Method",
        question: "Two singly linked lists of unknown lengths `m` and `n` merge cleanly into a common tail (Y-shape). What is the optimal complexity to find the **first shared node**?",
        options: [
          "Time `O(m * n)`, Space `O(1)`",
          "Time `O(m + n)`, Space `O(1)` via two-pointer difference or wrap-around `pA = pA ? pA->next : headB`",
          "Time `O(m log n)`, Space `O(1)`",
          "Cannot be found without modifying node fields"
        ],
        answer: 1,
        explanation: "Switching each pointer to the other list's head upon reaching `NULL` equalizes path length to `m + n`, colliding at the merge node in `O(m + n)` time and `O(1)` space."
      },
      {
        id: "ds-s3-q8",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Middle Node Tortoise-Hare",
        syllabusTopic: "Even-Length Right-Middle Stop",
        question: "In list `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> NULL`, `slow = head; fast = head; while (fast != NULL && fast->next != NULL) { slow = slow->next; fast = fast->next->next; }`. What value does `slow->data` hold when the loop stops?",
        answer: 40,
        explanation: "Start `(10, 10)` -> iter1 `(20, 30)` -> iter2 `(30, 50)` -> iter3 `(40, NULL)`. Loop stops with `slow` at `40`."
      },
      {
        id: "ds-s3-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Linked List vs Array",
        syllabusTopic: "Cache & Random Access Tradeoff",
        question: "Why is Binary Search inefficient on a sorted singly linked list compared to a sorted array?",
        options: [
          "Singly linked lists cannot store duplicates",
          "Accessing the middle element at each step lacks `O(1)` random access and takes `O(n)` traversal, giving `Theta(n)` overall time",
          "Node pointers cannot be compared",
          "Mid-point arithmetic overflows"
        ],
        answer: 1,
        explanation: "Even though only `O(log n)` comparisons occur, finding midpoints costs `n/2 + n/4 + ... = Theta(n)` pointer hops."
      },
      {
        id: "ds-s3-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE GATE-Style Rearrange Trace",
        syllabusTopic: "Alternating Odd-Even Pointer Trace",
        question: "Given list `10 -> 20 -> 30 -> 40 -> 50 -> NULL`: what does `fun(head)` print (enter digits without spaces)?",
        code: `void fun(struct Node *p) {
    if (!p) return;
    printf("%d", p->val);
    if (p->next) fun(p->next->next);
    printf("%d", p->val);
}`,
        answer: 103050503010,
        explanation: "Pre-order jumps 2 steps (`10, 30, 50`); post-order unwinds (`50, 30, 10`) -> `103050503010`."
      },
      {
        id: "ds-s3-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Palindrome Linked List",
        syllabusTopic: "O(1) Auxiliary Space Verification",
        question: "Which steps perform an `O(n)` time, `O(1)` auxiliary space palindrome check on a singly linked list?",
        options: [
          "Locate the middle using fast/slow pointers",
          "Iteratively reverse the second half in-place",
          "Compare the first half and reversed second half node-by-node (optionally restoring second half afterward)",
          "Copy all node values into a dynamically allocated array of length `n`"
        ],
        answer: [0, 1, 2],
        explanation: "Copying into an array takes `O(n)` space; reversing the second half in-place keeps auxiliary space `O(1)`."
      },
      {
        id: "ds-s3-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Kth Node From End",
        syllabusTopic: "Single-Pass Two-Pointer Offset",
        question: "To find the `k`-th node from the end of a singly linked list in ONE pass without knowing length `n`, advance pointer `lead` by `k` steps, then advance `lead` and `follow` together until `lead == NULL`. When `lead` stops, `follow` points to:",
        options: [
          "The `(k-1)`-th node from end",
          "The exact `k`-th node from end",
          "The `(k+1)`-th node from end",
          "The head of the list"
        ],
        answer: 1,
        explanation: "Maintaining a fixed gap of `k` edges places `follow` at distance `k` behind `NULL`, which is the `k`-th node from the end."
      },
      {
        id: "ds-s3-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sorted Duplicate Removal",
        syllabusTopic: "Remaining Node Count",
        question: "A sorted linked list `[1, 1, 2, 3, 3, 3, 4, 5, 5]` runs deduplication removing extra occurrences of duplicates (`if (cur->val == cur->next->val) skip else advance`). How many `free()` calls occur?",
        answer: 4,
        explanation: "`9` initial nodes reduce to `5` distinct values (`1,2,3,4,5`), freeing `9 - 5 = 4` duplicate nodes."
      },
      {
        id: "ds-s3-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Move Last to Front",
        syllabusTopic: "GATE 2010 Pointer Bug Trace",
        question: "In the classic `move_to_front(Node **head_ref)` snippet `q = NULL; p = *head_ref; while (p->next != NULL) { q = p; p = p->next; }`, after the loop finishes:",
        options: [
          "`q` points to tail and `p` is NULL",
          "`p` points to last node and `q` points to second-last node (assuming length >= 2)",
          "`q` points to head and `p` points to tail",
          "Infinite loop occurs"
        ],
        answer: 1,
        explanation: "`q` trails `p` by one node, so when `p->next == NULL`, `p` is the tail and `q` is its immediate predecessor (`q->next = NULL; p->next = *head_ref; *head_ref = p;`)."
      },
      {
        id: "ds-s3-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Loop Length Measurement",
        syllabusTopic: "Cycle Counting Inside Floyd",
        question: "Once `slow` and `fast` collide inside a singly linked list cycle, `fast` freezes while `slow` steps forward 1 node at a time counting steps until `slow == fast` again (`1->2->3->4->5->2`). What count is produced?",
        answer: 4,
        explanation: "The cycle contains `4` nodes (`2 -> 3 -> 4 -> 5 -> 2`), so walking once around returns `4`."
      },
      {
        id: "ds-s3-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Recursive Print Reverse",
        syllabusTopic: "Stack vs Pointer Mutation",
        question: "Suppose `void pRev(Node *h) { if (!h) return; pRev(h->next); printf(\"%d \", h->val); }` runs on a list of `n` nodes. What are its Time and Auxiliary Space complexities?",
        options: [
          "`O(n)` time, `O(1)` space",
          "`O(n)` time, `O(n)` call-stack space",
          "`O(n^2)` time, `O(n)` space",
          "`O(log n)` time, `O(log n)` space"
        ],
        answer: 1,
        explanation: "Every node incurs 1 call (`n` total stack frames deep), using `Theta(n)` time and `Theta(n)` stack space."
      },
      {
        id: "ds-s3-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Group Reverse (k=2)",
        syllabusTopic: "Pairwise Node Swap Rewiring",
        question: "Singly list `1 -> 2 -> 3 -> 4 -> 5 -> 6` reverses nodes in contiguous groups of size `k = 2`. What is `head->val * 100 + head->next->next->val * 10 + head->next->next->next->next->next->val`?",
        answer: 245,
        explanation: "Reversed list is `2 -> 1 -> 4 -> 3 -> 6 -> 5`. Positions 1, 3, 6 are `2, 4, 5` -> `2*100 + 4*10 + 5 = 245`."
      },
      {
        id: "ds-s3-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Merge Sort on Linked Lists",
        syllabusTopic: "Why Merge Sort Over Quicksort for LL",
        question: "Why is **Merge Sort** generally preferred over array-style in-place Quicksort for sorting Singly Linked Lists?",
        options: [
          "Merge Sort allocates `O(n)` extra node copies on linked lists",
          "Splitting at midpoint (`slow/fast`) and merging sequentially require zero random access and achieve `O(n log n)` worst-case in `O(log n)` stack space (only `O(1)` extra pointers per merge)",
          "Linked lists cannot hold integer keys",
          "Quicksort runs in `O(n^3)` on linked lists"
        ],
        answer: 1,
        explanation: "Linked list merging works via sequential `next` pointer relinking (`O(1)` auxiliary space per level, `O(log n)` recursion depth) and remains `O(n log n)` worst-case."
      },
      {
        id: "ds-s3-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Node Space Overhead",
        syllabusTopic: "64-Bit Pointer Storage Fraction",
        question: "On a 64-bit platform (`sizeof(int) = 4`, `sizeof(pointer) = 8` with struct natural padding), how many bytes does each `struct Node { int data; struct Node *next; };` occupy?",
        answer: 16,
        explanation: "`data` takes 4 bytes (`0..3`), `4` padding bytes (`4..7`) align `*next` to 8 (`8..15`) -> `16` bytes/node (`75%` pointer+padding overhead!)."
      },
      {
        id: "ds-s3-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Linked List Subtle Pitfalls",
        syllabusTopic: "Dummy Head, Cycles & Free Loops",
        question: "Which singly linked list implementation facts are TRUE?",
        options: [
          "Using a sentinel/dummy header node eliminates special-case `head == NULL` checks during insertions/deletions at front",
          "Reading `p = p->next;` AFTER calling `free(p);` triggers Use-After-Free Undefined Behavior (save `nxt = p->next` BEFORE freeing `p`)",
          "If a linked list contains a cycle, a standard `while (p != NULL) p = p->next;` loop never terminates",
          "Inserting at index `k` (`0 <= k <= n`) always executes in `O(1)` time"
        ],
        answer: [0, 1, 2],
        explanation: "Reaching index `k` in a singly linked list takes `O(k)` (`O(n)` worst-case) traversal."
      }
    ]
  },

  // =========================================================================
  // SET 4: Doubly & Circular Linked Lists, XOR Lists & Memory Pools
  // =========================================================================
  {
    setIndex: 3,
    title: "Set 4: Doubly & Circular Linked Lists, XOR Lists & Memory Pools",
    subtitle: "Covers DLL 4-pointer splice/delete, last-pointer Circular Lists, XOR memory-efficient DLLs, Josephus elimination, and Skip Lists.",
    checklist: [
      "Exact pointer rewrites in Doubly Linked List insertion and O(1) node deletion",
      "Single tail pointer Circular Linked List giving O(1) front/back insertion",
      "XOR linked list (`npx = prev XOR next`), Josephus CLL, and Skip List expected bounds",
    ],
    traps: [
      "Deleting a given node pointer `p` in `O(1)` works for ALL nodes (even tail!) in a Doubly Linked List, unlike Singly Linked Lists.",
      "Circular Linked List using `tail` instead of `head` gives `O(1)` access to BOTH ends (`tail->next` is head!).",
    ],
    questions: [
      {
        id: "ds-s4-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE DLL Pointer Modification Count",
        syllabusTopic: "Doubly Linked Middle Insertion",
        question: "Inserting a new node `newNode` directly **after** an interior node `p` (where `p->next != NULL`) in a non-circular Doubly Linked List modifies how many `next` and `prev` pointer fields total (counting fields on `newNode`, `p`, and `p->next`)?",
        answer: 4,
        explanation: "4 pointer writes: `newNode->next = p->next`, `newNode->prev = p`, `p->next->prev = newNode`, `p->next = newNode`."
      },
      {
        id: "ds-s4-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Optimal Circular Pointer",
        syllabusTopic: "Head vs Last Pointer Design",
        question: "If a Circular Singly Linked List maintains ONLY ONE external pointer, pointing it to which node allows BOTH **insert-at-front** and **insert-at-back** in `O(1)` time?",
        options: [
          "The first node (`head`)",
          "The last node (`tail`), since `tail->next` is `head`",
          "The middle node",
          "Impossible with just one pointer"
        ],
        answer: 1,
        explanation: "With `last`: insert front splices at `last->next`; insert back splices at `last->next` and updates `last = newNode` — both strictly `O(1)`!"
      },
      {
        id: "ds-s4-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Josephus Circular Elimination",
        syllabusTopic: "CLL Simulation J(7, 3)",
        question: "Seven people numbered `1` through `7` sit in a circle (`1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 1`). Starting at `1` and eliminating every `3`-rd person (`3` dies first, then `6`, etc.), which person's number survives last?",
        answer: 4,
        explanation: "Elimination order: `3, 6, 2, 7, 5, 1`. Remaining survivor is `4` (`J(7, 3) = 4`)."
      },
      {
        id: "ds-s4-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE XOR Linked Lists",
        syllabusTopic: "Space-Optimized Bidirectional Traversal",
        question: "In an **XOR Doubly Linked List**, each node stores `npx = addr(prev) XOR addr(next)`. Which statements are TRUE?",
        options: [
          "Pointer memory per node shrinks from 2 pointers down to 1 integer-width `npx` field",
          "Moving from `curr` given predecessor `prev` computes `next = curr->npx XOR prev`",
          "Given ONLY the address of an arbitrary middle node `p` (with neither its neighbor nor head/tail), you can step forward in `O(1)`",
          "Standard C/C++ conservative garbage collectors may fail to trace `npx`-encoded pointers directly"
        ],
        answer: [0, 1, 3],
        explanation: "From a lone interior node `p`, you cannot extract `next` without knowing `prev` first; you must traverse from `head` (`prev = 0`) or `tail` (`next = 0`)."
      },
      {
        id: "ds-s4-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE DLL vs SLL Deletion",
        syllabusTopic: "Given Only Pointer p (Possibly Tail)",
        question: "If pointer `p` is guaranteed to point to SOME node in the list (possibly the head OR the last node), what is the worst-case time complexity to delete node `*p` in `(Singly LL, Doubly LL)`?",
        options: [
          "`(O(1), O(1))`",
          "`(O(n), O(1))`",
          "`(O(1), O(n))`",
          "`(O(n), O(n))`"
        ],
        answer: 1,
        explanation: "In SLL, if `p` is the tail, the `O(1)` copy-successor trick fails and requires `O(n)` scan from `head`. In DLL, `p->prev` gives the predecessor in `O(1)` always."
      },
      {
        id: "ds-s4-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE XOR Linked List Trace",
        syllabusTopic: "Computing npx Values",
        question: "Three nodes sit at decimal addresses: `A = 100`, `B = 200`, `C = 300` forming `A <-> B <-> C` (`NULL = 0`). What decimal value is stored in `B.npx` (`100 XOR 300`)?",
        answer: 328,
        explanation: "`100 = 0b001100100`, `300 = 0b100101100`. Bitwise XOR: `100 ^ 300 = 0b101001000 = 256 + 64 + 8 = 328`."
      },
      {
        id: "ds-s4-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Doubly Circular Reversal",
        syllabusTopic: "Swapping prev & next Fields",
        question: "To reverse a non-empty Doubly Linked List in-place (`head <-> ... <-> tail`), iterating each node and swapping `node->prev <-> node->next` must update `head` afterward to:",
        options: [
          "`NULL`",
          "`old_tail` (last node whose new `prev` is now `NULL`)",
          "`old_head->prev`",
          "No `head` update needed"
        ],
        answer: 1,
        explanation: "Swapping `prev` and `next` inside every node flips traversal direction cleanly; `head` must simply be repointed to the old tail (the last processed node)."
      },
      {
        id: "ds-s4-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Circular List Split Count",
        syllabusTopic: "Counting Nodes in Circular Ring",
        question: "A circular singly linked list has `9` nodes (`n1 -> n2 -> ... -> n9 -> n1`). Splitting it into two circular halves using `slow` (1 step) and `fast` (`fast->next != head && fast->next->next != head`) yields half-lists of sizes `5` and `4`. How many edges do `slow` and `fast` traverse TOGETHER (`slow` steps)?",
        answer: 4,
        explanation: "From `n1`: step 1 `(n2, n3)`, step 2 `(n3, n5)`, step 3 `(n4, n7)`, step 4 `(n5, n9)`. Now `fast->next == n1` stops! `slow` took `4` steps ending at `n5` (end of 5-node first half)."
      },
      {
        id: "ds-s4-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE LRU Cache Implementation",
        syllabusTopic: "Hash Map + Doubly Linked List",
        question: "An `O(1)`-per-operation LRU Cache (`get` and `put`) combines a Hash Map with which linked structure so arbitrary cache nodes can be promoted to MRU or evicted from LRU in `O(1)`?",
        options: [
          "Singly Linked List",
          "Doubly Linked List",
          "XOR Linked List",
          "Binary Search Tree"
        ],
        answer: 1,
        explanation: "Given a node pointer from the hash map, detaching it from the middle requires `O(1)` access to BOTH `prev` and `next`, requiring a Doubly Linked List."
      },
      {
        id: "ds-s4-q10",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Sentinel Circular DLL",
        syllabusTopic: "Empty Sentinel Self-Links",
        question: "In a circular doubly linked list with a dummy `sentinel` node (`sentinel->next == sentinel && sentinel->prev == sentinel` when empty), how many total `NULL` pointers exist inside the entire `10`-element list?",
        answer: 0,
        explanation: "Circular sentinel lists close every `next` and `prev` back onto adjacent nodes or `sentinel`, containing `0` `NULL` pointers."
      },
      {
        id: "ds-s4-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Skip Lists & Unrolled Lists",
        syllabusTopic: "Expected Time & Cache Behavior",
        question: "Which statements about Skip Lists and Unrolled Linked Lists are TRUE?",
        options: [
          "A randomized Skip List (`p = 0.5`) supports search, insert, and delete in `O(log n)` **expected** time",
          "Worst-case search time in a randomized Skip List can degrade to `Theta(n)` (with negligible probability)",
          "An Unrolled Linked List stores small arrays of multiple elements inside each node to improve CPU cache locality and cut pointer overhead",
          "A Skip List uses less total pointer memory than a Singly Linked List"
        ],
        answer: [0, 1, 2],
        explanation: "Skip List nodes hold ~2 forward pointers on average (coin flips `p = 0.5`), exceeding a Singly Linked List's 1 pointer/node."
      },
      {
        id: "ds-s4-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Concatenating Two Circular Lists",
        syllabusTopic: "O(1) Tail-Pointer Merge",
        question: "Given `tail1` and `tail2` of two non-empty Circular Singly Linked Lists `L1` and `L2`, joining `L2` directly after `L1` into one circular list takes:",
        options: [
          "`O(1)` time by swapping `tail1->next` and `tail2->next` and returning `tail2`",
          "`O(n)` time scanning `L1`",
          "`O(m + n)` time",
          "Cannot be merged without a doubly linked list"
        ],
        answer: 0,
        explanation: "`temp = tail1->next` (`head1`); `tail1->next = tail2->next` (`head2`); `tail2->next = temp`; return `tail2` (`O(1)`!)."
      },
      {
        id: "ds-s4-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Unrolled Linked List Capacity",
        syllabusTopic: "Node Count Calculation",
        question: "An Unrolled Linked List stores up to `B = 8` integers per node and enforces at least `ceil(B/2) = 4` integers in every non-final node (no underflow). What is the **MAXIMUM** number of nodes needed to store `100` integers?",
        answer: 25,
        explanation: "Each node holds at least `4` integers -> at most `floor(100 / 4) = 25` nodes."
      },
      {
        id: "ds-s4-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Circular Browser / OS Queue",
        syllabusTopic: "Round-Robin Scheduling Ring",
        question: "Why do OS Round-Robin ready queues and multiplayer turn rings often use Circular Linked Lists?",
        options: [
          "To binary-search processes by PID in `O(log n)`",
          "Advancing `curr = curr->next` wraps from tail to head natively in `O(1)` without null-pointer resets",
          "To eliminate dynamic allocation",
          "To prevent context switches"
        ],
        answer: 1,
        explanation: "Closing tail back to head lets a single `curr = curr->next` step cycle seamlessly forever."
      },
      {
        id: "ds-s4-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Polynomial Addition List",
        syllabusTopic: "Merged Non-Zero Terms Count",
        question: "Polynomial `P(x)` has `5` terms `{x^8, x^5, x^3, x^1, x^0}` and `Q(x)` has `4` terms `{x^7, -x^5, x^2, x^0}` (`+1` and `+2` at `x^0`). Adding `P + Q` represented as sorted linked lists leaves how many non-zero terms?",
        answer: 6,
        explanation: "`x^5` cancels (`1 + (-1) = 0`), while `x^0` combines (`1 + 2 = 3`). Surviving exponents: `{8, 7, 3, 2, 1, 0}` -> `6` non-zero terms."
      },
      {
        id: "ds-s4-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Intrusive List container_of",
        syllabusTopic: "Linux Kernel list_head Macro",
        question: "In Linux kernel's circular DLL (`struct list_head { struct list_head *next, *prev; };` embedded inside user structs), how is the enclosing parent struct pointer recovered from a `list_head *ptr`?",
        options: [
          "Subtracting `(size_t)&(((type *)0)->member)` (i.e., `offsetof`) from `(char *)ptr`",
          "Requiring every node to hold a `void *parent` back-pointer",
          "Linear search across heap slabs",
          "Casting `(type *)ptr` directly even if `member` is not first"
        ],
        answer: 0,
        explanation: "`container_of` subtracts `offsetof(type, member)` from the member pointer address to recover the outer struct in `O(1)`."
      },
      {
        id: "ds-s4-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE DLL Deletion Pointer Writes",
        syllabusTopic: "Interior Node Unlink Writes",
        question: "Deleting a middle node `p` (`p->prev != NULL && p->next != NULL`) from a Doubly Linked List requires modifying how many pointer fields in its neighboring nodes before `free(p)`?",
        answer: 2,
        explanation: "Only 2 neighbor links change: `p->prev->next = p->next;` and `p->next->prev = p->prev;`."
      },
      {
        id: "ds-s4-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Circular List Empty Test",
        syllabusTopic: "Termination Guard Difference",
        question: "When printing all elements of a non-empty Circular Singly Linked List starting at `head`, what `do-while` guard stops cleanly after printing every node exactly once?",
        options: [
          "`while (p != NULL);`",
          "`while (p->next != NULL);`",
          "`while (p != head);` after `p = p->next;`",
          "`while (p->next != head);` before printing"
        ],
        answer: 2,
        explanation: "Print `p->data`, advance `p = p->next`, and loop `while (p != head);` — a `while (p != head)` loop before moving would execute 0 times!"
      },
      {
        id: "ds-s4-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Arena Free-List Pointer Pool",
        syllabusTopic: "2D Array-Backed Linked List",
        question: "An array-backed DLL of fixed capacity `64` replaces `next` and `prev` 8-byte pointers with `1`-byte `int8_t` array indices (`-1` = null). Total link bytes saved per node compared to 64-bit native pointers (`16` bytes/node)?",
        answer: 14,
        explanation: "Two 64-bit pointers use `16` bytes vs two `1`-byte indices (`2` bytes) -> `14` bytes saved per node."
      },
      {
        id: "ds-s4-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Linked List Taxonomy",
        syllabusTopic: "Comparing SLL, DLL & CLL",
        question: "Which structural comparisons across SLL, DLL, and CLL are TRUE?",
        options: [
          "A Circular DLL lets you jump from `head` to `tail` in `O(1)` via `head->prev`",
          "Inserting before an arbitrary given node `p` takes `O(1)` in a DLL vs `O(n)` in a SLL",
          "Reversing a DLL preserves the invariant that both forward and backward chains stay valid",
          "A SLL always uses strictly MORE memory per node than an equivalent DLL"
        ],
        answer: [0, 1, 2],
        explanation: "SLL stores 1 pointer/node vs DLL's 2 pointers/node, so SLL uses LESS memory per node."
      }
    ]
  },

  // =========================================================================
  // SET 5: Stacks, Push/Pop Validation & Multiple Stacks in One Array
  // =========================================================================
  {
    setIndex: 4,
    title: "Set 5: Stacks, Push/Pop Validation & Multiple Stacks in One Array",
    subtitle: "Covers dual-growing stacks, k-stacks in one array, O(1) Min-Stack, stack sorting, and monotonic Next Greater Element.",
    checklist: [
      "Full condition `top1 + 1 == top2` for 2 stacks sharing array `[0..N-1]`",
      "Auxiliary Min-Stack & O(1) difference encoding (`2*x - min`)",
      "Monotonic stack amortized O(n) for Stock Span & Next Greater Element",
    ],
    traps: [
      "An element enters and leaves a monotonic stack at most ONCE -> loop inside loop is still `O(n)` total, NOT `O(n^2)`!",
      "`2*x - min` Min-Stack trick uses O(1) extra space, whereas auxiliary min-stack uses O(n) worst-case space.",
    ],
    questions: [
      {
        id: "ds-s5-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Two Stacks One Array",
        syllabusTopic: "Combined Capacity Bound",
        question: "Two stacks `S1` (growing upward from `0`) and `S2` (growing downward from `49`) share `int arr[50]`. Currently `top1 = 18` (`0..18` used) and `top2 = 25` (`25..49` used). How many MORE total pushes (into either stack) can still succeed before overflow?",
        answer: 6,
        explanation: "Free slots occupy indices `19..24`: `25 - 18 - 1 = 6` empty positions remain."
      },
      {
        id: "ds-s5-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE O(1) Min-Stack Auxiliary",
        syllabusTopic: "Handling Duplicate Minimums",
        question: "An O(1) `getMin()` Min-Stack pushes `[5, 3, 7, 3, 2, 2]` onto main stack `M`. To avoid pushing duplicate minima every time, auxiliary min-stack `A` pushes `x` only if `A.empty() || x <= A.top()`. If you mistakenly used strict `<` instead of `<=`, what bug occurs when popping the second `2`?",
        options: [
          "`getMin()` overflows int",
          "Popping the top `2` removes the ONLY `2` from `A`, causing `getMin()` to wrongly report `3` while another `2` remains on `M`",
          "`A` runs out of capacity",
          "Nothing breaks; `<` works identically"
        ],
        answer: 1,
        explanation: "With `<`, duplicate `2` isn't pushed onto `A`; popping one `2` strips `2` from `A` prematurely even though the earlier `2` is still inside `M`."
      },
      {
        id: "ds-s5-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Monotonic Stack Complexity Trace",
        syllabusTopic: "Total Pops Over Array Scan",
        question: "Using a monotonic decreasing stack to compute Next Greater Element left-to-right on `[4, 2, 1, 5, 3, 6]`, elements smaller than the current item are popped upon push. How many TOTAL `pop()` operations occur across the entire array scan?",
        answer: 5,
        explanation: "`4` (push), `2` (push), `1` (push); `5` pops `1, 2, 4` (`3` pops); `3` (push); `6` pops `3, 5` (`2` pops). Total pops = `5` (`6` still stays on stack)."
      },
      {
        id: "ds-s5-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Stack Representations",
        syllabusTopic: "Array vs Linked Implementation",
        question: "Which stack implementation facts are TRUE?",
        options: [
          "Linked-list stack (`head` as top) performs both `push` and `pop` in `O(1)` worst-case time",
          "In an `O(1)` Min-Stack using `2*x - oldMin` encoding, popping a value `< curMin` reveals the pushed flag and recovers `oldMin = 2*curMin - poppedVal`",
          "Sharing 1 array between 2 opposite-growing stacks never wastes free capacity until BOTH stacks' combined count hits `N`",
          "Dividing an array of size `N` rigidly into `k` equal partitions `N/k` prevents any stack from overflowing before total items reach `N`"
        ],
        answer: [0, 1, 2],
        explanation: "Fixed `N/k` slicing overflows whenever ONE stack grows past `N/k` even if other stacks are empty!"
      },
      {
        id: "ds-s5-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Stack Sorting Lower Bound",
        syllabusTopic: "Sorting 1 Stack Using 1 Aux Stack",
        question: "Sorting an arbitrary stack of `n` elements in ascending order using ONLY one auxiliary stack (and `O(1)` temp vars) takes worst-case time:",
        options: ["Theta(n)", "Theta(n log n)", "Theta(n^2)", "Theta(2^n)"],
        answer: 2,
        explanation: "Insertion-sort movement shuttling elements between the two stacks can shuttle up to `i` elements on the `i`-th insertion -> `Theta(n^2)`."
      },
      {
        id: "ds-s5-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Min-Stack Difference Trick",
        syllabusTopic: "Tracing Encoded Stack Top",
        question: "A constant-space Min-Stack (`curMin`) pushes `5` (`curMin=5, top=5`), pushes `8` (`top=8`), then pushes `2` (since `2 < 5`, pushes `2*2 - 5 = -1` and sets `curMin = 2`), then pushes `4` (`top=4`). What is `encodedTop + curMin` right after `push(4)`?",
        answer: 6,
        explanation: "After `push(4)`, `4 >= curMin (2)` so raw `4` is pushed (`top = 4`) and `curMin` stays `2`. `4 + 2 = 6`."
      },
      {
        id: "ds-s5-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Empty Stack Check",
        syllabusTopic: "0-Indexed top = -1 Convention",
        question: "For a stack in `S[0..MAX-1]` initialized with `top = -1`, how many elements are in the stack when `top == MAX - 1`?",
        options: ["MAX - 1", "MAX", "MAX + 1", "0"],
        answer: 1,
        explanation: "Indices `0` through `MAX - 1` contain `MAX` elements (full stack condition)."
      },
      {
        id: "ds-s5-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Stock Span Computation",
        syllabusTopic: "Consecutive Days <= Price",
        question: "Daily stock prices are `[100, 80, 60, 70, 60, 75, 85]`. Using a monotonic stack, what is the sum of the Stock Spans of ALL 7 days (`span[i]` = max consecutive days immediately ending at `i` with `price <= price[i]`)?",
        answer: 16,
        explanation: "Spans: `100->1`, `80->1`, `60->1`, `70->2`, `60->1`, `75->4` (`60,70,60,75`), `85->6` (`80,60,70,60,75,85`). Total = `1 + 1 + 1 + 2 + 1 + 4 + 6 = 16`."
      },
      {
        id: "ds-s5-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE k-Stacks Space-Time",
        syllabusTopic: "k Stacks in One Array Overhead",
        question: "To implement `k` independent stacks dynamically sharing ONE array `arr[N]` in `O(1)` per push/pop without wasted empty partition holes, the standard solution uses:",
        options: [
          "Rehashing whenever any partition fills",
          "Three arrays: `top[k]`, `next[N]` (chaining per-stack items & free list), and `free` index",
          "Doubling `arr` on every single push",
          "Circular shifting of middle stacks on push"
        ],
        answer: 1,
        explanation: "`next[N]` acts as an in-array linked index chain for both every active stack and the free-slot pool, giving `O(1)` push/pop."
      },
      {
        id: "ds-s5-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Min-Stack Pop Recovery",
        syllabusTopic: "Recovering Old Minimum",
        question: "A `2*x - min` Min-Stack currently has `curMin = 3` and pops the sentinel value `-2` (which is `< curMin`). What was the previous minimum `oldMin` restored after popping?",
        answer: 8,
        explanation: "`oldMin = 2 * curMin - popped = 2 * 3 - (-2) = 6 + 2 = 8` (check: pushing `x=3` when `min=8` stored `2*3 - 8 = -2`!)."
      },
      {
        id: "ds-s5-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE System Applications of Stack",
        syllabusTopic: "Compiler, Browser & DFS Uses",
        question: "Which classic systems mechanisms directly depend on LIFO Stack semantics?",
        options: [
          "Managing function call activation records and return addresses",
          "Iterative Depth-First Search (DFS) on graphs and Backtracking",
          "Syntax checking balanced brackets/XML tags and Undo history",
          "OS Round-Robin Ready Queue fairness scheduling"
        ],
        answer: [0, 1, 2],
        explanation: "Round-Robin Ready Queue requires FIFO Queue ordering so waiting processes aren't starved."
      },
      {
        id: "ds-s5-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Largest Histogram Rectangle",
        syllabusTopic: "Monotonic Increasing Stack",
        question: "What is the tightest worst-case time complexity to compute the Largest Rectangle Area in a histogram of `n` bars using a monotonic increasing stack?",
        options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"],
        answer: 1,
        explanation: "Every bar index is pushed once and popped at most once, bounding area evaluations across `n` bars to `Theta(n)`."
      },
      {
        id: "ds-s5-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Histogram Rectangle Numerical",
        syllabusTopic: "Bar Heights [2, 1, 5, 6, 2, 3]",
        question: "Given histogram bar heights `[2, 1, 5, 6, 2, 3]` (each width `1`), what is the MAXIMUM rectangular area under the histogram?",
        answer: 10,
        explanation: "Bars `5` and `6` (width `2`) form a `5 x 2 = 10` rectangle (exceeding `2x4=8`, `1x6=6`, `6x1=6`)."
      },
      {
        id: "ds-s5-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequence Push/Pop Height",
        syllabusTopic: "Valid Trace Peak Stack Size",
        question: "Starting empty, operations `P, P, O, P, P, P, O, O, P, O` (`P`=push, `O`=pop) execute. What was the PEAK height reached by the stack?",
        options: ["3", "4", "5", "6"],
        answer: 1,
        explanation: "Heights: `1, 2, 1, 2, 3, 4, 3, 2, 3, 2` -> peak height `4`."
      },
      {
        id: "ds-s5-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Postfix Stack Peak Depth",
        syllabusTopic: "Max Stack Elements During Eval",
        question: "Evaluating `3 4 + 2 5 * 6 2 / - +` left-to-right pushes operands and pops 2 / pushes 1 on each binary operator. What is the MAXIMUM number of numbers simultaneously on the stack?",
        answer: 4,
        explanation: "Trace stack sizes: `3(1), 4(2), +(1: [7]), 2(2: [7,2]), 5(3: [7,2,5]), *(2: [7,10]), 6(3), 2(4: [7,10,6,2]), /(3), -(2), +(1)` -> peak depth = `4`."
      },
      {
        id: "ds-s5-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Reverse Stack Recursively",
        syllabusTopic: "No Extra Data Structure Complexity",
        question: "Reversing a stack of `n` elements strictly in-place using only recursion (`insertAtBottom()` helper, zero explicit auxiliary loops/stacks) takes time:",
        options: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"],
        answer: 2,
        explanation: "Each of the `n` pops calls `insertAtBottom()`, which pops/re-pushes up to `O(n)` items -> `Theta(n^2)` time and `Theta(n)` call-stack space."
      },
      {
        id: "ds-s5-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Celebrity Problem Stack",
        syllabusTopic: "Minimum Eliminating Checks",
        question: "To identify if a celebrity (known by all `n - 1` others, knows nobody) exists among `n = 20` people using stack pair-elimination (`if (knows(A,B)) discard A else discard B`) plus verification, how many comparisons does ONLY the elimination phase take?",
        answer: 19,
        explanation: "Each `knows(A, B)` query eliminates strictly 1 candidate from `20` candidates down to `1` survivor -> `n - 1 = 19` checks."
      },
      {
        id: "ds-s5-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Tail Call Elimination",
        syllabusTopic: "Why Stack Doesn't Grow",
        question: "Why does converting a **tail-recursive** C function into an iterative loop eliminate `O(n)` call-stack growth?",
        options: [
          "Because heap nodes replace local variables",
          "Because no work remains after the recursive call, allowing the compiler/loop to overwrite the single current frame's variables in `O(1)` space",
          "Because tail calls run on the GPU",
          "Because static variables move to disk"
        ],
        answer: 1,
        explanation: "With zero pending post-call operations, returning directly from the tail call needs no saved return frame."
      },
      {
        id: "ds-s5-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Daily Temperatures Stack",
        syllabusTopic: "Index Distance Sum",
        question: "Given temperatures `[73, 74, 75, 71, 69, 72, 76, 73]`, `wait[i]` is the number of days after day `i` until a strictly warmer temperature (`0` if none). What is `wait[0] + wait[2] + wait[3] + wait[4]`?",
        answer: 8,
        explanation: "`73->74` (`wait[0]=1`), `75->76` (`wait[2]=4`: idx 6-2), `71->72` (`wait[3]=2`: idx 5-3), `69->72` (`wait[4]=1`: idx 5-4). `1 + 4 + 2 + 1 = 8`."
      },
      {
        id: "ds-s5-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Stack Sorting Permutations",
        syllabusTopic: "231 Avoidance & Catalan Bounds",
        question: "Which statements about stack-sortable permutations of `{1, 2, ..., n}` are TRUE?",
        options: [
          "The number of permutations obtainable from `1, 2, ..., n` via a single stack equals the `n`-th Catalan number `C_n`",
          "For `n = 4`, exactly `14` permutations are stack-realizable (out of `24` total)",
          "A permutation is unobtainable iff it contains a `3-1-2` subsequence pattern (`c ... a ... b` with `a < b < c`)",
          "For `n = 3`, all `6` permutations are stack-realizable"
        ],
        answer: [0, 1, 2],
        explanation: "For `n = 3`, `C_3 = 5` permutations are realizable — specifically `3, 1, 2` is impossible (`3..1..2`)."
      }
    ]
  },

  // =========================================================================
  // SET 6: Infix, Prefix & Postfix Conversions, Precedence & Evaluation
  // =========================================================================
  {
    setIndex: 5,
    title: "Set 6: Infix, Prefix & Postfix Conversions, Precedence & Evaluation",
    subtitle: "Covers Shunting-Yard stack traces, right-associative ^, prefix evaluation, parenthesis reconstruction, and operand-operator bounds.",
    checklist: [
      "Right-associativity of exponentiation `^` vs left-associativity of `+ - * /`",
      "Right-to-left Prefix evaluation vs left-to-right Postfix evaluation",
      "Operator-stack maximum size and valid expression invariants",
    ],
    traps: [
      "Infix `a ^ b ^ c` evaluates right-to-left as `a ^ (b ^ c)`, giving Postfix `a b c ^ ^`, NOT `a b ^ c ^`!",
      "In Prefix evaluation, scan RIGHT-to-LEFT: the FIRST popped item becomes the LEFT operand (`op1 - op2`), opposite to Postfix!",
    ],
    questions: [
      {
        id: "ds-s6-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Prefix Right-to-Left Evaluation",
        syllabusTopic: "Prefix Expression Trace",
        question: "Evaluate the **prefix** expression `- + * 4 3 / 18 3 ^ 2 3` (where `^` is integer exponentiation). What integer value results?",
        answer: 10,
        explanation: "Scan right-to-left: `^ 2 3 = 8`, `/ 18 3 = 6`, `* 4 3 = 12`, `+ 12 6 = 18`, `- 18 8 = 10`."
      },
      {
        id: "ds-s6-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Right-Associative ^ Shunting Yard",
        syllabusTopic: "Infix with Repeated Exponentiation",
        question: "Convert `A + B ^ C ^ D - E * F` to **Postfix** (`^` is right-associative and highest precedence; `* /` above `+ -`).",
        options: [
          "A B C ^ D ^ + E F * -",
          "A B C D ^ ^ + E F * -",
          "A B C D ^ ^ E F * - +",
          "A B + C D ^ ^ E F * -"
        ],
        answer: 1,
        explanation: "Because `^` is right-associative, the second `^` pushes onto the stack WITHOUT popping the first `^`, emitting `C D ^ ^` -> `A B C D ^ ^ + E F * -`."
      },
      {
        id: "ds-s6-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Shunting-Yard Operator Stack Peak",
        syllabusTopic: "Operator Stack Height Trace",
        question: "When converting `(A + B * C) ^ (D - E / F)` to postfix using Dijkstra's Shunting-Yard operator stack (`(` stays pushed until matching `)`), what is the MAXIMUM number of characters simultaneously on the operator stack?",
        answer: 4,
        explanation: "Stack heights step through `(`, `+`, `*` (peak 3), then `)` empties it; next `^`, `(`, `-`, `/` reaches peak height `4`."
      },
      {
        id: "ds-s6-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Expression Tree & Notations",
        syllabusTopic: "Structural Properties of Polish Notation",
        question: "Which properties hold for valid fully parenthesized / Polish arithmetic expressions with binary operators?",
        options: [
          "Postfix and Prefix expressions require ZERO parentheses to parse unambiguously (for fixed arities)",
          "If a binary-operator postfix expression contains `k` operators, it contains exactly `k + 1` operands",
          "Every proper non-empty prefix of a valid Postfix expression has `(operands seen) > (operators seen)`? Wait carefully: for `3 4 +` (`3` has 1>0, `3 4` has 2>0 -> YES!)",
          "Reversing a valid Postfix expression produces the exact valid Prefix expression"
        ],
        answer: [0, 1, 2],
        explanation: "Reversing postfix flips operands' left-to-right order (`A B -` reversed is `- B A`, which evaluates `B - A` instead of `A - B`!). True Infix->Prefix reverses infix (swapping parens), runs postfix, then reverses result."
      },
      {
        id: "ds-s6-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Commutative Subtraction",
        syllabusTopic: "Postfix Operand Order Trap",
        question: "Evaluate the postfix expression `10 3 - 2 5 - * 4 +`:",
        options: ["-17", "25", "-25", "17"],
        answer: 0,
        explanation: "`10 - 3 = 7`; `2 - 5 = -3`; `7 * (-3) = -21`; `-21 + 4 = -17`."
      },
      {
        id: "ds-s6-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Reversed Precedence Evaluation",
        syllabusTopic: "Infix to Postfix with Custom Precedence",
        question: "Suppose operator `+` has **higher** precedence than `*`, and both associate left-to-right (`2 * 3 + 4 * 5` evaluates `+` first). What integer value does `2 * 3 + 4 * 5 + 1` produce under this custom precedence?",
        answer: 84,
        explanation: "Additions run first: `3 + 4 = 7` and `5 + 1 = 6`. Then left-to-right `*`: `(2 * 7) * 6 = 14 * 6 = 84`!"
      },
      {
        id: "ds-s6-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Infix to Prefix Conversion",
        syllabusTopic: "Correct Prefix of Standard Expression",
        question: "Convert `(A - B / C) * (D * E - F)` into **Prefix** (Polish) notation:",
        options: [
          "`* - A / B C - * D E F`",
          "`* - / A B C - * D E F`",
          "`- * A / B C * D E - F`",
          "`* A - / B C D * E - F`"
        ],
        answer: 0,
        explanation: "Left factor `A - (B/C)` -> `- A / B C`. Right factor `(D*E) - F` -> `- * D E F`. Product `* - A / B C - * D E F`."
      },
      {
        id: "ds-s6-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Postfix to Minimal Infix Parens",
        syllabusTopic: "Necessary Parentheses Count",
        question: "Reconstruct the infix expression from postfix `A B + C D - * E /` using standard C precedence (`* /` over `+ -`). What is the MINIMUM number of parenthesis **pairs** needed to preserve the exact evaluation tree?",
        answer: 2,
        explanation: "Tree is `((A + B) * (C - D)) / E`. `*` and `/` tie left-to-right so outer `(...)` is unnecessary (`(A + B) * (C - D) / E` suffices), requiring `2` parenthesis pairs."
      },
      {
        id: "ds-s6-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Invalid Postfix Detection",
        syllabusTopic: "Scanning Valid RPN Streams",
        question: "Which token sequence CANNOT be a valid binary-operator postfix expression?",
        options: [
          "`5 6 7 + *`",
          "`5 + 6 7 *`",
          "`5 6 + 7 *`",
          "`5 6 7 8 + - *`"
        ],
        answer: 1,
        explanation: "`5 + ...` encounters `+` with only 1 operand on the stack (`5`), triggering stack underflow."
      },
      {
        id: "ds-s6-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Stack Pop Sequence Sum",
        syllabusTopic: "Modulo & Div Arithmetic",
        question: "Evaluate the postfix expression `20 3 % 4 + 2 ^ 15 3 / -` (integer division, `^` = exponentiation):",
        answer: 31,
        explanation: "`20 % 3 = 2`; `2 + 4 = 6`; `6 ^ 2 = 36`; `15 / 3 = 5`; `36 - 5 = 31`."
      },
      {
        id: "ds-s6-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Left-to-Right vs Right-to-Left Rules",
        syllabusTopic: "Operator Associativity in Stack Parsing",
        question: "During Shunting-Yard Infix -> Postfix conversion, when incoming operator `op` meets stack-top operator `topOp` of **EQUAL precedence**, which actions are TRUE?",
        options: [
          "If `op` is left-associative (`+`, `-`, `*`, `/`), pop `topOp` to output BEFORE pushing `op`",
          "If `op` is right-associative (`^`, `=`), push `op` onto the stack WITHOUT popping `topOp`",
          "Closing parenthesis `)` pops all operators down to matching `(`, discarding both parentheses",
          "Opening parenthesis `(` pops existing `+` and `*` operators off the stack"
        ],
        answer: [0, 1, 2],
        explanation: "`(` always pushes onto the stack acting as a temporary floor without popping earlier operators."
      },
      {
        id: "ds-s6-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Balanced Brackets Minimum Reversals",
        syllabusTopic: "Stack Cleanup Cost",
        question: "After cancelling all matched `{}` pairs in an even-length bracket string using a stack, `m` remaining `}`s and `n` remaining `{`s are left (`}}{{` gives `m=2, n=2`). Minimum bracket reversals to balance the whole string equals:",
        options: [
          "`m + n`",
          "`ceil(m / 2) + ceil(n / 2)`",
          "`floor((m + n) / 2)`",
          "`max(m, n)`"
        ],
        answer: 1,
        explanation: "Every unmatched pair `}}` or `{{` takes 1 flip (`ceil(m/2)` + `ceil(n/2)`), and an odd-odd boundary `}{` flips BOTH (`(m+1)/2 + (n+1)/2`), cleanly captured by `ceil(m/2) + ceil(n/2)`."
      },
      {
        id: "ds-s6-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Prefix to Postfix Length / Value",
        syllabusTopic: "Direct Recursive Translation",
        question: "Convert prefix `* + 3 5 - 9 2` to postfix (`3 5 + 9 2 - *`) and evaluate it. What integer results?",
        answer: 56,
        explanation: "`(3 + 5) * (9 - 2) = 8 * 7 = 56`."
      },
      {
        id: "ds-s6-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Expression Tree Height",
        syllabusTopic: "Balanced vs Skewed Tree",
        question: "What are the traversals of an **Expression Tree** (internal nodes = operators, leaves = operands) that produce `(Prefix, Infix, Postfix)` respectively?",
        options: [
          "(Preorder, Inorder, Postorder)",
          "(Inorder, Preorder, Postorder)",
          "(Postorder, Inorder, Preorder)",
          "(Level-order, Preorder, Postorder)"
        ],
        answer: 0,
        explanation: "Preorder = root-left-right (Prefix); Inorder = left-root-right (Infix, with parentheses); Postorder = left-right-root (Postfix)."
      },
      {
        id: "ds-s6-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Bracket Reversals Numerical",
        syllabusTopic: "Unbalanced String {{{}}{{{}}",
        question: "What is the MINIMUM number of `{` <-> `}` flips needed to balance `}{{}}{{{` (length `8`)?",
        answer: 3,
        explanation: "Stack cancels `{}` at indices 2–3 (`{{}` -> `{`), leaves `}{{{` (`m = 1` closing `}`, `n = 3` opening `{`). Cost = `ceil(1/2) + ceil(3/2) = 1 + 2 = 3`."
      },
      {
        id: "ds-s6-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Redundant Parentheses Check",
        syllabusTopic: "Zero-Operator Parenthesis Detection",
        question: "How does a single-pass stack algorithm detect **redundant parentheses** such as `((a + b))` or `(a)`?",
        options: [
          "Counts total pairs vs length",
          "On seeing `)`, pops until `(` and checks if at least one operator (`+ - * / ^`) was popped between them — if ZERO operators were popped, those parentheses are redundant",
          "Checks if string starts with `(`",
          "Requires building an AVL tree"
        ],
        answer: 1,
        explanation: "Inside `((a+b))`, the inner `)` pops `+, b, a`, leaving the outer `)` with zero operators directly inside its own pair!"
      },
      {
        id: "ds-s6-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Stack Infix Direct Eval",
        syllabusTopic: "Two-Stack Shunting Evaluator",
        question: "Evaluating `(3 + 5 * 2) - (18 / (4 - 1))` using operator & operand stacks returns what integer?",
        answer: 7,
        explanation: "`3 + 10 = 13`; `18 / 3 = 6`; `13 - 6 = 7`."
      },
      {
        id: "ds-s6-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Multi-Digit Postfix Parsing",
        syllabusTopic: "Delimiter Necessity in RPN",
        question: "Why must multi-digit integer postfix streams (like `12 3 +` vs `1 23 +`) separate consecutive operands with whitespace/delimiters?",
        options: [
          "Otherwise `123+` is ambiguous between `12 + 3 = 15` and `1 + 23 = 24`",
          "Postfix requires binary encoding",
          "Spaces replace `*` operators",
          "Stacks cannot push multi-digit ints"
        ],
        answer: 0,
        explanation: "Without token separators, adjacent digit operands merge into a single integer token."
      },
      {
        id: "ds-s6-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Modulo & Exponentiation RPN",
        syllabusTopic: "Nested Right-Heavy Evaluation",
        question: "Evaluate the postfix expression `2 3 2 ^ ^ 10 %` (where `^` is integer power):",
        answer: 2,
        explanation: "Inside postfix: `3 2 ^ = 3^2 = 9`; then `2 9 ^ = 2^9 = 512`; finally `512 % 10 = 2`!"
      },
      {
        id: "ds-s6-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Compiler Expression Parsing",
        syllabusTopic: "Postfix Advantages & Prefix Properties",
        question: "Which statements about Polish notations in compilers and calculators are TRUE?",
        options: [
          "Postfix evaluation uses ONLY one operand stack and a single left-to-right pass with zero precedence tables at runtime",
          "Every unary operator (e.g., unary minus) requires a distinct token from binary `-` before converting to RPN",
          "Right-associative operators require reversing the tie-break rule (`<` instead of `<=`) when popping from the operator stack",
          "Every valid Prefix expression must start with an operand"
        ],
        answer: [0, 1, 2],
        explanation: "A valid non-trivial Prefix expression starts with the root **operator**, never an operand (it ends with an operand)."
      }
    ]
  }
];
