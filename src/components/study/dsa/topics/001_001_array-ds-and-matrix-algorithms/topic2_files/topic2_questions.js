const questions = [
  {
    id: 1,
    question: "How is a 2D array stored inside physical computer RAM?",
    options: [
      "As a flat, linear 1D sequence of contiguous bytes mapped by an offset formula",
      "As a physical 2D grid of silicon rows and columns dedicated to each matrix",
      "As a binary search tree of row pointers",
      "Inside the CPU registers exclusively"
    ],
    answer: "As a flat, linear 1D sequence of contiguous bytes mapped by an offset formula",
    explanation: "Main memory (RAM) is strictly one-dimensional, addressed linearly from 0 upwards. Compilers flatten 2D coordinates (row, col) into a 1D offset."
  },
  {
    id: 2,
    question: "Which memory layout order do C, C++, Java, and Python (NumPy default) use for 2D arrays?",
    options: [
      "Row-Major order",
      "Column-Major order",
      "Diagonal-Major order",
      "Hilbert-Curve order"
    ],
    answer: "Row-Major order",
    explanation: "C, C++, Java, and NumPy (by default) store elements row by row (Row-Major), placing mat[0][0], mat[0][1], mat[0][2]... adjacently in RAM."
  },
  {
    id: 3,
    question: "Which languages or environments famously store 2D matrices in Column-Major order by default?",
    options: [
      "Fortran, MATLAB, R, and Julia",
      "C, C++, and Rust",
      "JavaScript and Python lists",
      "SQL tables and JSON"
    ],
    answer: "Fortran, MATLAB, R, and Julia",
    explanation: "Scientific computing languages like Fortran, MATLAB, R, and Julia pack Column 0 consecutively before Column 1 (Column-Major order)."
  },
  {
    id: 4,
    question: "Given a 0-indexed matrix with R rows and C columns in Row-Major order, what is the 1D flat index for element (r, c)?",
    options: [
      "(r * C) + c",
      "(c * R) + r",
      "(r * R) + c",
      "(c * C) + r"
    ],
    answer: "(r * C) + c",
    explanation: "To reach row r, you must skip r complete rows, each containing C elements, and then move c steps across the current row: r * C + c."
  },
  {
    id: 5,
    question: "Given a 0-indexed matrix with R rows and C columns in Column-Major order, what is the 1D flat index for element (r, c)?",
    options: [
      "(c * R) + r",
      "(r * C) + c",
      "(r * R) + c",
      "(c * C) + r"
    ],
    answer: "(c * R) + r",
    explanation: "In Column-Major order, each complete column holds R elements. To reach column c, you skip c * R elements, then step r down the column: c * R + r."
  },
  {
    id: 6,
    question: "An int matrix `mat[3][4]` starts at Base address 1000, with `sizeof(int) = 4` bytes. What is the byte address of `mat[2][1]` in Row-Major order?",
    options: [
      "1036",
      "1020",
      "1028",
      "1040"
    ],
    answer: "1036",
    explanation: "Flat index = (2 * 4) + 1 = 9. Byte address = 1000 + 9 * 4 = 1036."
  },
  {
    id: 7,
    question: "Using the same 3 x 4 int matrix (`Base = 1000`, `sizeof(int) = 4`), what is the byte address of `mat[2][1]` if stored in Column-Major order?",
    options: [
      "1020",
      "1036",
      "1024",
      "1012"
    ],
    answer: "1020",
    explanation: "In Column-Major, R = 3. Flat index = (1 * 3) + 2 = 5. Byte address = 1000 + 5 * 4 = 1020."
  },
  {
    id: 8,
    question: "Why does C require you to specify the column size when passing a 2D array to a function, such as `void print(int m[][4], int rows)`?",
    options: [
      "Because Row-Major offset `r * C + c` needs C (number of columns) at compile time to step from one row to the next",
      "Because C only allows 4 columns in any 2D array",
      "Because the number of rows R is used in the Row-Major formula",
      "Because C converts 2D arrays into linked lists without C"
    ],
    answer: "Because Row-Major offset `r * C + c` needs C (number of columns) at compile time to step from one row to the next",
    explanation: "Notice R does not appear in `(r * C) + c`! The compiler needs C to know how many elements constitute one row stride."
  },
  {
    id: 9,
    question: "For a 1-indexed array `A[1..10][1..20]` stored in Row-Major order with `Base = 2000` and element size `2` bytes, what is the address of `A[3][5]`?",
    options: [
      "2088",
      "2130",
      "2068",
      "2090"
    ],
    answer: "2088",
    explanation: "With lower bounds Lr=1, Lc=1 and C=20: offset = ((3 - 1) * 20 + (5 - 1)) = 40 + 4 = 44 elements. Address = 2000 + 44 * 2 = 2088."
  },
  {
    id: 10,
    question: "What is the typical size of a single L1/L2 CPU cache line on modern x86-64 and ARM64 processors?",
    options: [
      "64 bytes",
      "4 bytes",
      "1 kilobyte",
      "1 megabyte"
    ],
    answer: "64 bytes",
    explanation: "Modern CPUs fetch memory from RAM into L1/L2 caches in fixed chunks called cache lines, almost universally 64 bytes wide (16 standard 4-byte ints)."
  },
  {
    id: 11,
    question: "When your C program reads `mat[0][0]` (a 4-byte int) from RAM for the first time, what does the memory controller actually load into the L1 cache?",
    options: [
      "An entire 64-byte cache line containing `mat[0][0]` and up to 15 neighboring elements",
      "Only the exact 4 bytes of `mat[0][0]`",
      "The entire 2D matrix regardless of size",
      "Only the diagonal elements of the matrix"
    ],
    answer: "An entire 64-byte cache line containing `mat[0][0]` and up to 15 neighboring elements",
    explanation: "Hardware fetches an entire 64-byte aligned block (cache line) on a cache miss, betting on spatial locality so the next 15 adjacent ints are already in L1."
  },
  {
    id: 12,
    question: "Which nested loop order is dramatically faster for summing a large `int mat[2048][2048]` in C?",
    options: [
      "Outer loop `r` (rows), inner loop `c` (cols): `sum += mat[r][c]`",
      "Outer loop `c` (cols), inner loop `r` (rows): `sum += mat[r][c]`",
      "Both execute at the exact same speed because both are O(N^2)",
      "Accessing random (r, c) coordinates in a while loop"
    ],
    answer: "Outer loop `r` (rows), inner loop `c` (cols): `sum += mat[r][c]`",
    explanation: "In C, `mat[r][c]` with `c` in the inner loop walks with stride 1 (4 bytes), hitting L1 cache 15 out of 16 times and letting the hardware prefetcher stream ahead."
  },
  {
    id: 13,
    question: "In C, if `mat` is `2048 x 2048` ints, what is the byte stride between `mat[0][0]` and `mat[1][0]` when traversing column-first?",
    options: [
      "8192 bytes (2048 * 4)",
      "4 bytes",
      "64 bytes",
      "2048 bytes"
    ],
    answer: "8192 bytes (2048 * 4)",
    explanation: "Moving from row 0 to row 1 in the same column skips an entire row of 2048 integers = 2048 * 4 = 8192 bytes, jumping far past the 64-byte cache line."
  },
  {
    id: 14,
    question: "What type of locality does sequential row-wise traversal exploit in a Row-Major array?",
    options: [
      "Spatial locality",
      "Network locality",
      "Random entropy",
      "Stack overflow locality"
    ],
    answer: "Spatial locality",
    explanation: "Spatial locality means accessing memory addresses physically close to recently accessed addresses—matching how 64-byte cache lines bundle neighbors together."
  },
  {
    id: 15,
    question: "What happens if you traverse a large 2D array with a Column-Major loop in C (`c` outer, `r` inner)?",
    options: [
      "Nearly every inner-loop read causes an L1 cache miss because each step jumps past the loaded 64-byte cache line",
      "The compiler automatically converts RAM into column-major hardware",
      "It uses half as much RAM",
      "It produces incorrect arithmetic sums"
    ],
    answer: "Nearly every inner-loop read causes an L1 cache miss because each step jumps past the loaded 64-byte cache line",
    explanation: "Each read loads 64 bytes (16 ints along the row), uses only 1 int, and discards/evicts the rest before jumping thousands of bytes to the next row."
  },
  {
    id: 16,
    question: "How does a 3D array `A[P][R][C]` map to a flat index `(p, r, c)` in Row-Major order?",
    options: [
      "(p * R * C) + (r * C) + c",
      "(c * P * R) + (r * P) + p",
      "(p * R) + (r * C) + c",
      "p + r + c"
    ],
    answer: "(p * R * C) + (r * C) + c",
    explanation: "Each 2D plane has `R * C` elements, and each row within a plane has `C` elements. So plane `p` skips `p * R * C`, row `r` skips `r * C`, plus `c`."
  },
  {
    id: 17,
    question: "In standard `i-j-k` matrix multiplication (`C[i][j] += A[i][k] * B[k][j]`), why is `B[k][j]` a cache bottleneck in C?",
    options: [
      "Because `k` is the innermost loop variable, `B[k][j]` steps down a column with huge row strides on every iteration",
      "Because `A[i][k]` is never stored in memory",
      "Because multiplication cannot use L1 cache",
      "Because `C[i][j]` moves diagonally"
    ],
    answer: "Because `k` is the innermost loop variable, `B[k][j]` steps down a column with huge row strides on every iteration",
    explanation: "In `i-j-k` order, `k` increments fastest, so `B[k][j]` jumps row by row (`C * 4` bytes per step). Reordering to `i-k-j` makes `B[k][j]` and `C[i][j]` both sweep sequentially by `j`!"
  },
  {
    id: 18,
    question: "What is 'Cache Blocking' (Loop Tiling) in matrix algorithms like transpose or matrix multiplication?",
    options: [
      "Splitting matrices into small sub-blocks (e.g., 32 x 32) that fit entirely inside L1 cache so reused elements stay hot",
      "Disabling L1 and L2 caches in BIOS to save power",
      "Padding every integer to 64 bytes",
      "Storing matrices on disk instead of RAM"
    ],
    answer: "Splitting matrices into small sub-blocks (e.g., 32 x 32) that fit entirely inside L1 cache so reused elements stay hot",
    explanation: "By working on small tiles whose footprint fits in L1 cache, both row-wise and column-wise accesses inside a tile hit L1 instead of evicting lines back to RAM."
  },
  {
    id: 19,
    question: "Why is allocating a dynamic 2D matrix as one flat block `int *m = malloc(R * C * sizeof(int))` often better than `int **rows` (array of row pointers)?",
    options: [
      "One contiguous block gives a single pointer dereference, guaranteed cross-row spatial locality, and only one `free()` call",
      "Because `int **rows` cannot store negative numbers",
      "Because `malloc(R * C * sizeof(int))` runs on the GPU automatically",
      "Because `int **rows` is forbidden by the C standard"
    ],
    answer: "One contiguous block gives a single pointer dereference, guaranteed cross-row spatial locality, and only one `free()` call",
    explanation: "An array of `R` separate `malloc` calls scatters rows across the heap and forces two memory lookups per access (`rows[r]` then `[c]`), whereas a flat 1D buffer is contiguous."
  },
  {
    id: 20,
    question: "In a `5 x 6` matrix stored in Row-Major order, which elements sit immediately before and after `mat[1][5]` in physical RAM?",
    options: [
      "Before: `mat[1][4]`; After: `mat[2][0]`",
      "Before: `mat[0][5]`; After: `mat[2][5]`",
      "Before: `mat[1][4]`; After: `mat[1][0]`",
      "Before: `mat[0][0]`; After: `mat[2][1]`"
    ],
    answer: "Before: `mat[1][4]`; After: `mat[2][0]`",
    explanation: "`mat[1][5]` is the last element of row 1 (index 1*6+5 = 11). Index 10 is `mat[1][4]` and index 12 is the start of row 2, `mat[2][0]`."
  },
  {
    id: 21,
    question: "In a `5 x 6` matrix stored in Column-Major order, which element immediately follows `mat[4][0]` in physical RAM?",
    options: [
      "`mat[0][1]`",
      "`mat[4][1]`",
      "`mat[0][0]`",
      "`mat[3][0]`"
    ],
    answer: "`mat[0][1]`",
    explanation: "With R=5 rows, `mat[4][0]` is the bottom of Column 0 (flat index 4). Immediately after Column 0 ends, Column 1 begins at `mat[0][1]` (flat index 5)."
  },
  {
    id: 22,
    question: "How many 8-byte `double` elements fit inside a single 64-byte CPU cache line?",
    options: [
      "8 doubles",
      "16 doubles",
      "4 doubles",
      "64 doubles"
    ],
    answer: "8 doubles",
    explanation: "64 bytes / 8 bytes per double = 8 doubles per cache line. Thus sequential traversal hits 7 out of 8 reads after 1 miss."
  },
  {
    id: 23,
    question: "For which indices in a square `N x N` matrix (where N > 1) are the Row-Major flat index and Column-Major flat index guaranteed to be identical?",
    options: [
      "Main diagonal elements where `r == c`",
      "Anti-diagonal elements where `r + c == N - 1`",
      "All elements in Row 0",
      "No elements ever match"
    ],
    answer: "Main diagonal elements where `r == c`",
    explanation: "When `R == C == N` and `r == c`, Row-Major gives `r * N + r` and Column-Major gives `r * N + r`—exact same flat index!"
  },
  {
    id: 24,
    question: "What is the time complexity of reading `mat[r][c]` using the mapping formula `Base + ((r * C) + c) * sizeof(type)`?",
    options: [
      "O(1) constant time",
      "O(r + c) linear time",
      "O(R * C) quadratic time",
      "O(log(R * C)) logarithmic time"
    ],
    answer: "O(1) constant time",
    explanation: "Calculating `Base + ((r * C) + c) * w` requires only one multiply-add and one scale—always O(1) regardless of matrix size."
  },
  {
    id: 25,
    question: "Why can power-of-2 row widths (like `mat[2048][2048]`) make column-wise traversal even slower than `mat[2049][2049]`?",
    options: [
      "Power-of-2 strides map every row's column element to the exact same L1/L2 cache set, causing severe conflict misses (cache thrashing)",
      "Because odd numbers are stored in ROM instead of RAM",
      "Because C forbids arrays whose dimension is a power of 2",
      "Because 2049 elements fit inside 64 bytes"
    ],
    answer: "Power-of-2 strides map every row's column element to the exact same L1/L2 cache set, causing severe conflict misses (cache thrashing)",
    explanation: "Set-associative caches use lower/middle address bits as the set index. A stride of 8192 bytes (2^13) repeatedly lands in the same few cache sets, evicting useful lines prematurely."
  }
];

export default questions;
