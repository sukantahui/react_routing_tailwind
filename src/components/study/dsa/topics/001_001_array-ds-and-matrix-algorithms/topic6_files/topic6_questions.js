const questions = [
  {
    "id": 1,
    "question": "In C, why is `arr[i]` strictly equivalent to both `*(arr + i)` and `i[arr]`?",
    "options": [
      "Because the ISO C standard defines `E1[E2]` as `(*((E1) + (E2)))`, and pointer-integer addition is commutative",
      "Because the C compiler internally converts all arrays into linked lists at compile time",
      "Because `i[arr]` only works when `i` is a pointer variable",
      "Because C reverses operand order for all binary operators"
    ],
    "answer": "Because the ISO C standard defines `E1[E2]` as `(*((E1) + (E2)))`, and pointer-integer addition is commutative",
    "explanation": "Array subscripting in C is pure syntactic sugar for pointer arithmetic: `arr[i]` expands to `*(arr + i)`, and `i[arr]` expands to `*(i + arr)`, which resolves to the exact same physical byte address."
  },
  {
    "id": 2,
    "question": "Suppose an `int arr[5]` (where `sizeof(int) == 4`) starts at physical RAM address `0x2000`. What is the exact byte address of `arr[3]` (`arr + 3`)?",
    "options": [
      "`0x200C` (`0x2000 + 3 * 4 = 0x2000 + 12` bytes)",
      "`0x2003` (`0x2000 + 3` bytes)",
      "`0x2018` (`0x2000 + 3 * 8` bytes)",
      "`0x2008` (`0x2000 + 2 * 4` bytes)"
    ],
    "answer": "`0x200C` (`0x2000 + 3 * 4 = 0x2000 + 12` bytes)",
    "explanation": "Pointer arithmetic automatically scales the integer offset `i` by `sizeof(DataType)`: `Base + 3 * 4 = 0x2000 + 12 = 0x200C` in hexadecimal."
  },
  {
    "id": 3,
    "question": "Given `int arr[6]` starting at `0x1000` (4-byte `int`), how do `arr + 1` and `&arr + 1` differ?",
    "options": [
      "`arr + 1` evaluates to `0x1004` (advances by 1 `int`), whereas `&arr + 1` evaluates to `0x1018` (advances by the entire 24-byte array)",
      "`arr + 1` and `&arr + 1` both evaluate to `0x1004`",
      "`&arr + 1` causes a compilation error because `&` cannot be applied to an array name",
      "`arr + 1` advances by 24 bytes and `&arr + 1` advances by 4 bytes"
    ],
    "answer": "`arr + 1` evaluates to `0x1004` (advances by 1 `int`), whereas `&arr + 1` evaluates to `0x1018` (advances by the entire 24-byte array)",
    "explanation": "`arr` decays to `int *` (stride = 4 bytes), whereas `&arr` has type `int (*)[6]` (pointer to the whole 6-int block, stride = 6 * 4 = 24 = `0x18` bytes)."
  },
  {
    "id": 4,
    "question": "If you pass an array `int data[100]` to a function `void process(int arr[])`, what does `sizeof(arr)` evaluate to on a 64-bit system?",
    "options": [
      "8 bytes (the size of an `int *` pointer), because the array parameter decays to a pointer",
      "400 bytes (`100 * sizeof(int)`)",
      "4 bytes (the size of a single `int`)",
      "0 bytes because unsized `[]` has no allocated storage"
    ],
    "answer": "8 bytes (the size of an `int *` pointer), because the array parameter decays to a pointer",
    "explanation": "In C, an array passed to a function decays to a pointer to its first element. Therefore, you must always pass the array length `size_t n` as a separate parameter."
  },
  {
    "id": 5,
    "question": "Given `int arr[] = {10, 20, 30, 40};`, why does `*arr + 2` evaluate to `12` instead of `30`?",
    "options": [
      "Dereference `*` has higher precedence than `+`, so `*arr + 2` parses as `(*arr) + 2 = 10 + 2 = 12`",
      "Because `arr` is 1-indexed during pointer addition",
      "Because `*arr` returns the index of the first element",
      "Because `2` is added to the last element before dereferencing"
    ],
    "answer": "Dereference `*` has higher precedence than `+`, so `*arr + 2` parses as `(*arr) + 2 = 10 + 2 = 12`",
    "explanation": "To access the element at index 2 (`30`), parentheses are mandatory: `*(arr + 2)`. Without parentheses, `*arr` yields `arr[0]` (`10`) and then adds `2`."
  },
  {
    "id": 6,
    "question": "Why does a Dynamic Array (Vector) double its capacity (`capacity * 2`) on overflow instead of growing by a fixed constant like `+1` or `+10`?",
    "options": [
      "Geometric doubling keeps total copy work across N insertions at `O(N)`, yielding `O(1)` amortized cost per `push_back`, whereas linear growth costs `O(N^2)` total (`O(N)` amortized)",
      "Because `realloc()` in C rejects any size that is not a power of 2",
      "Because geometric doubling avoids using heap memory altogether",
      "Because linear growth causes integer overflow on 64-bit CPUs"
    ],
    "answer": "Geometric doubling keeps total copy work across N insertions at `O(N)`, yielding `O(1)` amortized cost per `push_back`, whereas linear growth costs `O(N^2)` total (`O(N)` amortized)",
    "explanation": "Copying `1 + 2 + 4 + ... + N/2 = N - 1` elements across `N` pushes gives `(2N - 1) / N ≈ O(1)` amortized time per insertion, whereas `+C` growth copies `C + 2C + ... + N = O(N^2)` elements."
  },
  {
    "id": 7,
    "question": "What happens if `realloc()` fails (returns `NULL`) in the statement `vec->data = realloc(vec->data, new_cap * sizeof(int));`?",
    "options": [
      "`vec->data` is overwritten with `NULL`, permanently losing the address of the original heap buffer and causing an immediate memory leak",
      "`realloc()` automatically frees `vec->data` before returning `NULL`, so no memory leaks",
      "The operating system automatically doubles swap space and retries the statement",
      "`vec->data` keeps pointing to the old block safely"
    ],
    "answer": "`vec->data` is overwritten with `NULL`, permanently losing the address of the original heap buffer and causing an immediate memory leak",
    "explanation": "The ANSI/ISO C standard guarantees that if `realloc()` returns `NULL`, the original block is untouched and NOT freed. Always capture the return value in `int *temp = realloc(...)` first."
  },
  {
    "id": 8,
    "question": "What is the key behavioral difference between `malloc(n * sizeof(int))` and `calloc(n, sizeof(int))` when allocating an array?",
    "options": [
      "`malloc()` leaves heap bytes uninitialized (garbage values), whereas `calloc()` zero-initializes all allocated bytes (`0x00`) and checks for `n * size` multiplication overflow",
      "`calloc()` allocates on the stack while `malloc()` allocates on the heap",
      "`malloc()` automatically frees memory at function exit while `calloc()` does not",
      "`calloc()` can resize an existing pointer just like `realloc()`"
    ],
    "answer": "`malloc()` leaves heap bytes uninitialized (garbage values), whereas `calloc()` zero-initializes all allocated bytes (`0x00`) and checks for `n * size` multiplication overflow",
    "explanation": "Use `calloc()` for frequency tables or prefix-sum grids that require zero-initialization, and `malloc()` when you will immediately overwrite every slot."
  },
  {
    "id": 9,
    "question": "Why should a dynamic array shrink its capacity by half only when `size <= capacity / 4` (hysteresis) instead of at `size <= capacity / 2`?",
    "options": [
      "To prevent buffer thrashing (`O(N)` reallocations on every alternating push/pop right at the `50%` boundary)",
      "Because C's `realloc()` cannot reduce a memory block by less than 75%",
      "Because `capacity / 2` causes a division-by-zero error when `capacity` is even",
      "To guarantee that unused slots are always filled with zeros"
    ],
    "answer": "To prevent buffer thrashing (`O(N)` reallocations on every alternating push/pop right at the `50%` boundary)",
    "explanation": "If you double at 100% and halve at 50%, pushing and popping repeatedly at the 50% threshold triggers `O(N)` realloc copies on every operation. Shrinking at 25% maintains `O(1)` amortized cost."
  },
  {
    "id": 10,
    "question": "When tearing down a `Vector *vec` struct (`{ int *data; size_t size; size_t cap; }`), what is the strictly correct deallocation sequence?",
    "options": [
      "Call `free(vec->data); vec->data = NULL;` first, and only then call `free(vec); vec = NULL;`",
      "Call `free(vec);` first, and then call `free(vec->data);`",
      "Call `free(vec);` alone; C automatically frees inner struct pointers",
      "Call `realloc(vec->data, 0);` without freeing `vec`"
    ],
    "answer": "Call `free(vec->data); vec->data = NULL;` first, and only then call `free(vec); vec = NULL;`",
    "explanation": "Freeing `vec` first makes `vec->data` a use-after-free read and risks leaking the inner array. Always tear down inner heap buffers before freeing the outer struct, and neutralize pointers to `NULL`."
  },
  {
    "id": 11,
    "question": "In C (Row-Major order), what is the physical RAM address of `mat[i][j]` for a matrix with `R` rows and `C` columns of type `T`?",
    "options": [
      "`Base + ((i * C + j) * sizeof(T))`",
      "`Base + ((j * R + i) * sizeof(T))`",
      "`Base + ((i * R + j) * sizeof(T))`",
      "`Base + ((i + j) * sizeof(T))`"
    ],
    "answer": "`Base + ((i * C + j) * sizeof(T))`",
    "explanation": "C stores 2D arrays row by row. Reaching row `i` skips `i` full rows of `C` elements (`i * C`), and adding column `j` lands on the exact element offset."
  },
  {
    "id": 12,
    "question": "In Column-Major order (used by Fortran, MATLAB, and Julia), what is the 1D offset formula for `mat[i][j]` in an `R x C` matrix?",
    "options": [
      "`Base + ((j * R + i) * sizeof(T))`",
      "`Base + ((i * C + j) * sizeof(T))`",
      "`Base + ((j * C + i) * sizeof(T))`",
      "`Base + ((i * j) * sizeof(T))`"
    ],
    "answer": "`Base + ((j * R + i) * sizeof(T))`",
    "explanation": "Column-Major order stores each column contiguously. Reaching column `j` skips `j` full columns of `R` elements (`j * R`), plus row offset `i`."
  },
  {
    "id": 13,
    "question": "Why does row-wise traversal (`for i -> for j -> mat[i][j]`) run significantly faster in C than column-wise traversal (`for j -> for i -> mat[i][j]`) on large matrices?",
    "options": [
      "Row-wise traversal accesses contiguous elements (stride 1), maximizing 64-byte CPU L1 cache-line hits, whereas column-wise jumps by `C * sizeof(T)` bytes and causes frequent cache misses",
      "Because C uses Column-Major layout internally for `for j` loops",
      "Because the outer loop index `i` is always cached in GPU memory",
      "Because column-wise loops execute `R * C * 2` iterations instead of `R * C`"
    ],
    "answer": "Row-wise traversal accesses contiguous elements (stride 1), maximizing 64-byte CPU L1 cache-line hits, whereas column-wise jumps by `C * sizeof(T)` bytes and causes frequent cache misses",
    "explanation": "A single 64-byte cache line holds 16 contiguous `int`s. Sequential row reads utilize all 16 integers per fetch, while large column strides discard most of the fetched cache line."
  },
  {
    "id": 14,
    "question": "What is the memory layout advantage of allocating a dynamic `R x C` matrix as a flat 1D buffer (`malloc(R * C * sizeof(int))` indexed via `mat[i * C + j]`) over `int **mat` with `R` separate row `malloc` calls?",
    "options": [
      "The flat 1D buffer is 100% contiguous in RAM (better cache locality, single `malloc`/`free`, no pointer-chasing), whereas `int **mat` scatters rows across the heap",
      "`int **mat` is always faster because it avoids multiplication `i * C`",
      "A flat 1D buffer automatically resizes rows when columns overflow",
      "`int **mat` uses stack memory instead of heap memory"
    ],
    "answer": "The flat 1D buffer is 100% contiguous in RAM (better cache locality, single `malloc`/`free`, no pointer-chasing), whereas `int **mat` scatters rows across the heap",
    "explanation": "Flat contiguous allocation eliminates `R` extra pointer indirections and `R + 1` heap allocator headers, keeping row-to-row transitions cache-friendly and cleanup to one `free(mat)`."
  },
  {
    "id": 15,
    "question": "For `int mat[3][4]`, what is the pointer expression equivalent to `mat[i][j]`, and how many bytes does `mat + 1` advance?",
    "options": [
      "`*(*(mat + i) + j)`, and `mat + 1` advances by `16` bytes (one full row of 4 `int`s)",
      "`*(mat + i + j)`, and `mat + 1` advances by `4` bytes",
      "`**(mat + i * j)`, and `mat + 1` advances by `12` bytes",
      "`*mat[i] + j`, and `mat + 1` advances by `48` bytes"
    ],
    "answer": "`*(*(mat + i) + j)`, and `mat + 1` advances by `16` bytes (one full row of 4 `int`s)",
    "explanation": "`mat` decays to `int (*)[4]` (pointer to a 4-int row). Therefore `mat + 1` steps forward by `4 * 4 = 16` bytes, and dereferencing twice via `*(*(mat + i) + j)` reads `mat[i][j]`."
  },
  {
    "id": 16,
    "question": "In the 3-Tuple (COO) sparse matrix representation `Term triplet[]` (`{ row, col, val }`), what is stored at `triplet[0]` and when does it save RAM over a dense `M x N` `int` matrix?",
    "options": [
      "`triplet[0]` stores `{ M, N, K }` (rows, cols, non-zero count), and COO saves RAM whenever `3 * (K + 1) < M * N`",
      "`triplet[0]` stores the largest element in the matrix, and COO always saves RAM for any `K`",
      "`triplet[0]` stores `{ 0, 0, 0 }` as a sentinel, and COO saves RAM whenever `K < M + N`",
      "`triplet[0]` stores the memory address of row 0, and COO saves RAM only for square matrices"
    ],
    "answer": "`triplet[0]` stores `{ M, N, K }` (rows, cols, non-zero count), and COO saves RAM whenever `3 * (K + 1) < M * N`",
    "explanation": "Each `Term` holds 3 `int`s, so `K` non-zero entries plus 1 header record take `3 * (K + 1)` integers. It beats dense `M * N` storage strictly when `3 * (K + 1) < M * N` (roughly `< 33%` density)."
  },
  {
    "id": 17,
    "question": "How does Fast Transpose of a 3-Tuple sparse matrix reduce time complexity from `O(Cols * K)` down to `O(Cols + K)`?",
    "options": [
      "It precomputes column counts in `total[Cols]` and prefix-sum write offsets in `starting_pos[Cols]`, placing each entry directly in a single pass over `K` non-zeros",
      "It runs QuickSort on the dense 2D matrix before compressing it",
      "It skips zero-valued columns by deleting them from `triplet[0]`",
      "It converts the 3-Tuple array into an `int **` jagged array"
    ],
    "answer": "It precomputes column counts in `total[Cols]` and prefix-sum write offsets in `starting_pos[Cols]`, placing each entry directly in a single pass over `K` non-zeros",
    "explanation": "Instead of scanning all `K` triplets `Cols` separate times, Fast Transpose uses `total[c]` and `starting_pos[c]` (a bucket/counting-sort pass) to jump straight to each output slot in `O(Cols + K)` time."
  },
  {
    "id": 18,
    "question": "In Compressed Sparse Row (CSR) format for an `M x N` matrix with `K` non-zeros, what are the sizes and roles of `values[]`, `col_index[]`, and `row_ptr[]`?",
    "options": [
      "`values[K]` and `col_index[K]` store non-zero values and their columns, while `row_ptr[M + 1]` stores the starting offset of each row (with `row_ptr[M] == K`)",
      "`values[M * N]`, `col_index[M]`, and `row_ptr[N]` store all elements including zeros",
      "`values[K]`, `col_index[N]`, and `row_ptr[K]` store column-major coordinates",
      "`values[K]` and `row_ptr[M]` only, because CSR omits column indices"
    ],
    "answer": "`values[K]` and `col_index[K]` store non-zero values and their columns, while `row_ptr[M + 1]` stores the starting offset of each row (with `row_ptr[M] == K`)",
    "explanation": "Row `i`'s non-zero elements live strictly in slice `row_ptr[i] .. row_ptr[i + 1] - 1`, making `row_ptr[M] == K` a clean sentinel and enabling `O(K)` Sparse Matrix-Vector Multiplication (SpMV)."
  },
  {
    "id": 19,
    "question": "What is the time complexity of Sparse Matrix-Vector Multiplication (`Y = A * X`) when matrix `A` (`M x N` with `K` non-zeros) is stored in CSR format?",
    "options": [
      "`O(M + K)` (proportional to the rows plus non-zero count `NNZ`, avoiding all zero multiplications)",
      "`O(M * N)` (still visits every zero cell)",
      "`O(K^2)` (requires nested scans per non-zero)",
      "`O(M * N * K)`"
    ],
    "answer": "`O(M + K)` (proportional to the rows plus non-zero count `NNZ`, avoiding all zero multiplications)",
    "explanation": "For each of the `M` rows, CSR iterates strictly over `row_ptr[i]` to `row_ptr[i + 1] - 1`, touching each of the `K` non-zero entries exactly once."
  },
  {
    "id": 20,
    "question": "In a sparse matrix with `1000 x 1000` cells (`4 MB` dense) and `5,000` non-zero integers (`0.5%` density), roughly how much memory does 3-Tuple (COO) storage take compared to dense?",
    "options": [
      "About `60 KB` (`5,001 * 12` bytes), saving over `98%` of RAM",
      "About `2 MB` (always half of dense storage)",
      "About `12 MB` (3x larger than dense storage)",
      "Exactly `20 KB` (`5,000 * 4` bytes)"
    ],
    "answer": "About `60 KB` (`5,001 * 12` bytes), saving over `98%` of RAM",
    "explanation": "Dense storage needs `1,000,000 * 4 = 4,000,000` bytes (`~3.81 MB`). COO needs `(5000 + 1) * 3 * 4 = 60,012` bytes (`~58.6 KB`), reducing RAM usage by ~98.5%."
  },
  {
    "id": 21,
    "question": "In the 3-Step Reversal Algorithm for rotating an array of length `N` right by `K` positions in-place (`O(N)` time, `O(1)` space), what is the mandatory first step before reversing?",
    "options": [
      "Normalize `k = k % n` (after checking `n > 0`) so rotations larger than `N` wrap safely within array bounds",
      "Sort the array in ascending order using `qsort()`",
      "Allocate a temporary array of size `K` using `malloc()`",
      "Reverse only the middle element `arr[n / 2]`"
    ],
    "answer": "Normalize `k = k % n` (after checking `n > 0`) so rotations larger than `N` wrap safely within array bounds",
    "explanation": "If `k >= n`, slicing `[0 .. k-1]` without `k = k % n` reads out of bounds! After normalizing, reverse `[0 .. n-1]`, then `[0 .. k-1]`, then `[k .. n-1]`."
  },
  {
    "id": 22,
    "question": "When transposing an `N x N` square matrix in-place, why must the inner loop start at `j = i + 1` instead of `j = 0`?",
    "options": [
      "Starting at `j = 0` visits every off-diagonal pair `(i, j)` and `(j, i)` twice, swapping elements and then swapping them straight back to the original matrix",
      "Starting at `j = 0` causes an out-of-bounds memory crash at `i = 0`",
      "Because elements on the main diagonal `matrix[i][i]` cannot be read in C",
      "Because `j = i + 1` converts the matrix into Column-Major order automatically"
    ],
    "answer": "Starting at `j = 0` visits every off-diagonal pair `(i, j)` and `(j, i)` twice, swapping elements and then swapping them straight back to the original matrix",
    "explanation": "Restricting `j` to `[i + 1 .. N - 1]` touches only the upper triangle once and leaves the invariant main diagonal (`i == j`) untouched."
  },
  {
    "id": 23,
    "question": "How can an `N x N` matrix be rotated `90 degrees clockwise` in-place in `O(N^2)` time and `O(1)` auxiliary space?",
    "options": [
      "First transpose the matrix in-place (`swap(mat[i][j], mat[j][i])` for `j > i`), then reverse every row horizontally left-to-right",
      "First reverse the main diagonal, then multiply all elements by `-1`",
      "Transpose the matrix twice in a row",
      "Swap `mat[i][j]` with `mat[N - 1 - i][N - 1 - j]` (which actually rotates 180 degrees)"
    ],
    "answer": "First transpose the matrix in-place (`swap(mat[i][j], mat[j][i])` for `j > i`), then reverse every row horizontally left-to-right",
    "explanation": "Transposing maps `(i, j) -> (j, i)` and horizontal row reversal maps `(j, i) -> (j, N - 1 - i)`, which is the exact mathematical 90-degree clockwise coordinate transform."
  },
  {
    "id": 24,
    "question": "In Dijkstra's Dutch National Flag 3-way partitioning (`0s`, `1s`, `2s` with `low`, `mid`, `high`), why do we NOT increment `mid` after swapping `arr[mid]` (`2`) with `arr[high]`?",
    "options": [
      "Because the element swapped in from `arr[high]` is unexamined (it could be `0`, `1`, or `2`), so `mid` must inspect it on the next iteration",
      "Because `arr[high]` is always guaranteed to be `0`",
      "Because `mid` only moves backward when `high` decreases",
      "Because incrementing `mid` would skip `low` and cause an infinite loop"
    ],
    "answer": "Because the element swapped in from `arr[high]` is unexamined (it could be `0`, `1`, or `2`), so `mid` must inspect it on the next iteration",
    "explanation": "Everything to the left of `mid` is already partitioned (`0`s and `1`s), so swapping with `low` brings a known `1` into `mid`. Elements at `high` have not been scanned yet, so only `high--` executes."
  },
  {
    "id": 25,
    "question": "Using a 1-indexed 2D Prefix Sum table `P` (where `P[i][j]` holds the sum of submatrix `(1,1)` to `(i,j)`), which Inclusion-Exclusion formula computes any rectangular submatrix sum `(r1, c1)` to `(r2, c2)` in `O(1)` time?",
    "options": [
      "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`",
      "`P[r2][c2] - P[r1][c1]`",
      "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] - P[r1 - 1][c1 - 1]`",
      "`P[r2][c2] + P[r1 - 1][c1 - 1]`"
    ],
    "answer": "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`",
    "explanation": "Subtracting the top strip `P[r1-1][c2]` and left strip `P[r2][c1-1]` removes the top-left overlap `P[r1-1][c1-1]` twice, so adding `P[r1-1][c1-1]` back restores the exact sum in `O(1)` time."
  }
];

export default questions;
