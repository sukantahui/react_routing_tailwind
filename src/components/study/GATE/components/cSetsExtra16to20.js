// 15 additional GATE-standard questions (q6..q20) per set for C Sets 16–20 (75 new Qs).
// Combined with cSetsPart2.js (5 Qs/set) => 20 GATE Questions per Set (100 Qs total across Sets 16–20).

export const C_EXTRA_16_TO_20 = {
  // =========================================================================
  // SET 16 EXTRA (q6..q20): Strings, char* vs char[] & string.h
  // =========================================================================
  15: [
    {
      id: "c-s16-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Classic String Pointer Offset",
      syllabusTopic: "ASCII Arithmetic + strlen",
      question: "What integer is returned by `strlen` below?",
      code: `char s[] = "GATE2027";
char *p = s;
printf("%zu", strlen(p + p[3] - p[1]));`,
      answer: 4,
      explanation: "`p[3] = 'E'` (69) and `p[1] = 'A'` (65), so `p + 69 - 65 = p + 4`, pointing to `\"2027\"` whose `strlen` is `4`."
    },
    {
      id: "c-s16-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Classic Reverse Trap",
      syllabusTopic: "p[0] = p[strlen(p)] Bug",
      question: "What does the following C snippet print?",
      code: `char p[] = "gate2027";
char c[20];
int i, j = strlen(p);
for (i = 0; i < j; i++)
    c[i] = p[j - i];
printf("%s", c);`,
      options: ["7202etag", "Nothing (empty string / null byte at start)", "gate2027", "Compilation error"],
      answer: 1,
      explanation: "At `i = 0`, `c[0] = p[8] = '\\0'` (the null terminator of `p`!). Placing `'\\0'` at index 0 makes `printf(\"%s\", c)` stop immediately and print nothing."
    },
    {
      id: "c-s16-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Embedded NUL Literal",
      syllabusTopic: "strlen vs sizeof on \\0 String",
      question: "What integer is printed below?",
      code: `char s[] = "ABCD\\0EFG";
printf("%zu", strlen(s) + sizeof(s));`,
      answer: 13,
      explanation: "`strlen(s)` stops at the explicit `'\\0'` (`4`), while `sizeof(s)` includes all characters plus the implicit trailing `'\\0'` (`9` bytes). `4 + 9 = 13`."
    },
    {
      id: "c-s16-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE char * vs char[]",
      syllabusTopic: "String Literal Storage Rules",
      question: "Compare `char *p = \"GATE\";` and `char a[] = \"GATE\";`. Which statements are TRUE?",
      options: [
        "Executing `p[0] = 'M';` invokes Undefined Behavior because string literals may sit in read-only memory",
        "Executing `a[0] = 'M';` is legal because `a` holds a modifiable array copy",
        "`sizeof(a)` equals `5`, whereas `sizeof(p)` equals the system's pointer width",
        "Executing `p = \"NEW\";` fails to compile"
      ],
      answer: [0, 1, 2],
      explanation: "`p` itself is a mutable pointer variable, so `p = \"NEW\";` is legal (it is the literal contents `*p` that cannot be mutated; `a` is modifiable contents, unassignable name)."
    },
    {
      id: "c-s16-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer vs Content Equality",
      syllabusTopic: "Comparing char Arrays",
      question: "For `char a[] = \"gate\"; char b[] = \"gate\";`, what does `printf(\"%d %d\", a == b, strcmp(a, b) == 0);` print?",
      options: ["1 1", "0 1", "1 0", "0 0"],
      answer: 1,
      explanation: "`a` and `b` are two distinct stack arrays at different addresses (`a == b` is `0`), whereas `strcmp` compares characters lexicographically (`strcmp == 0` -> `1`)."
    },
    {
      id: "c-s16-q11",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE strchr Pointer Math",
      syllabusTopic: "First Character Match Index",
      question: "What integer is printed below?",
      code: `char str[] = "ABRACADABRA";
char *pos = strchr(str, 'C');
printf("%td", pos - str);`,
      answer: 4,
      explanation: "`strchr` finds the first `'C'` at index `4` (`0:A, 1:B, 2:R, 3:A, 4:C`). `pos - str = 4`."
    },
    {
      id: "c-s16-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE strncpy Termination Trap",
      syllabusTopic: "Buffer Safety in string.h",
      question: "When copying a source string `src` of length `10` into `char dst[5];` using `strncpy(dst, src, sizeof(dst));`, which critical bug occurs?",
      options: [
        "`strncpy` overflows past `dst[4]`",
        "`dst` will NOT be null-terminated (`'\\0'`), making later `strlen(dst)` or `%s` unsafe",
        "`strncpy` writes `'\\0'` at `dst[0]`",
        "`strncpy` pads left zeros"
      ],
      answer: 1,
      explanation: "By C99 spec, when `strlen(src) >= n`, `strncpy(dst, src, n)` copies exactly `n` characters without appending a null terminator!"
    },
    {
      id: "c-s16-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer Swap Call-by-Value",
      syllabusTopic: "Swapping char * Arguments",
      question: "What is printed after `swap_fail(s1, s2)` runs?",
      code: `void swap_fail(char *x, char *y) {
    char *t = x; x = y; y = t;
}
int main() {
    char *s1 = "Hi", *s2 = "Bye";
    swap_fail(s1, s2);
    printf("%s %s", s1, s2);
}`,
      options: ["Bye Hi", "Hi Bye", "Hi Hi", "Segmentation fault"],
      answer: 1,
      explanation: "C passes `s1` and `s2` by value; `swap_fail` swaps only local copies `x` and `y`. `main()` still prints `Hi Bye`."
    },
    {
      id: "c-s16-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE String ASCII Accumulator",
      syllabusTopic: "Pointer Loop Over char[]",
      question: "What integer is stored in `acc` after the loop ends?",
      code: `char s[] = "ACEG";
char *p = s;
int acc = 0;
while (*p) {
    acc += (*p - 'A');
    p++;
}`,
      answer: 12,
      explanation: "Offsets from `'A'`: `'A'->0`, `'C'->2`, `'E'->4`, `'G'->6`. Sum = `0 + 2 + 4 + 6 = 12`."
    },
    {
      id: "c-s16-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE string.h Contract",
      syllabusTopic: "C99 Library Semantics",
      question: "Which statements about `<string.h>` functions are TRUE?",
      options: [
        "`strlen(s)` returns character count excluding the terminating `'\\0'`",
        "`strcpy(dst, src)` copies characters up to and including `'\\0'`",
        "`strncpy(dst, src, n)` guarantees `dst[n - 1] == '\\0'` even if `strlen(src) >= n`",
        "Calling `strlen` on a character array lacking a `'\\0'` triggers out-of-bounds reading (UB)"
      ],
      answer: [0, 1, 3],
      explanation: "`strncpy` leaves `dst` unterminated when `src` is at least `n` bytes long. Always ensure manual `dst[n-1] = '\\0'` if needed."
    },
    {
      id: "c-s16-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Recursive String Stride",
      syllabusTopic: "Character Skipping Recursion",
      question: "What is printed by `pick(\"ABCDEF\")`?",
      code: `void pick(const char *s) {
    if (s[0] == '\\0' || s[1] == '\\0') return;
    putchar(s[1]);
    pick(s + 2);
}`,
      options: ["ACE", "BDF", "FDB", "ABCDEF"],
      answer: 1,
      explanation: "`s = \"ABCDEF\"` prints `s[1]='B'`; `s+2 = \"CDEF\"` prints `'D'`; `s+4 = \"EF\"` prints `'F'`; `s+6 = \"\"` stops -> `BDF`."
    },
    {
      id: "c-s16-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Fixed Buffer Size vs Length",
      syllabusTopic: "sizeof vs strlen Contrast",
      question: "Given `char a[5] = \"AB\";`, what is `sizeof(a) * 10 + strlen(a)`?",
      answer: 52,
      explanation: "`sizeof(a) = 5` (declared array byte length) and `strlen(a) = 2`. `5 * 10 + 2 = 52`."
    },
    {
      id: "c-s16-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE strstr Edge Case",
      syllabusTopic: "Empty Needle Contract",
      question: "According to ISO C99, what does `strstr(\"hello\", \"\")` return?",
      options: ["NULL", "Pointer to the `'h'` at the start of `\"hello\"`", "Pointer to the `'\\0'` at the end", "Undefined behavior"],
      answer: 1,
      explanation: "ISO C99 states if the needle is a zero-length string, `strstr(haystack, \"\")` returns `haystack` (pointer to `'h'`)."
    },
    {
      id: "c-s16-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Binary String Parser",
      syllabusTopic: "Horner's Method on String",
      question: "What integer is stored in `v`?",
      code: `char s[] = "1101";
int v = 0;
for (char *p = s; *p; p++)
    v = v * 2 + (*p - '0');`,
      answer: 13,
      explanation: "`v` builds binary `1 -> 3 -> 6 -> 13` (`1101_2 = 13`)."
    },
    {
      id: "c-s16-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Character Array Initialization",
      syllabusTopic: "NUL Termination Edge Cases",
      question: "Which statements are TRUE?",
      options: [
        "`char s[] = \"hi\";` gives `sizeof(s) == 3`",
        "`char s[2] = \"hi\";` is valid C with `sizeof(s) == 2` and no `'\\0'`",
        "`char s[] = {'h', 'i'};` gives `sizeof(s) == 2` with no `'\\0'`",
        "Passing `char s[] = {'h', 'i'};` to `strlen(s)` is guaranteed to return `2`"
      ],
      answer: [0, 1, 2],
      explanation: "An array initialized with `{'h', 'i'}` or truncated `char s[2] = \"hi\"` has NO trailing `'\\0'`, so `strlen(s)` reads past array bounds (UB)."
    }
  ],

  // =========================================================================
  // SET 17 EXTRA (q6..q20): Pointers, Pointer Arithmetic & (*p)[N] vs *p[N]
  // =========================================================================
  16: [
    {
      id: "c-s17-q6",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Iconic Triple Pointer Trace",
      syllabusTopic: "GATE 2010 char*** Style",
      question: "What exact string is printed?",
      code: `char *c[] = {"GATES", "QUIZ", "TESTS", "SCORE"};
char **cp[] = {c + 3, c + 2, c + 1, c};
char ***cpp = cp;
cpp++;
printf("%s", *--*++cpp + 3);`,
      options: ["ES", "TS", "RE", "Z"],
      answer: 0,
      explanation: "`cpp++` moves `cpp` to `&cp[1]`. Inside `printf`, `++cpp` moves `cpp` to `&cp[2]`. `*cpp` is `cp[2]` (`c+1`). `--cp[2]` changes it to `c`. `*c` is `c[0] = \"GATES\"`, and `+ 3` skips `\"GAT\"`, printing `\"ES\"`."
    },
    {
      id: "c-s17-q7",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Array of Pointers Index",
      syllabusTopic: "int **pp Multi-Dereference",
      question: "What integer is printed below?",
      code: `int a[] = {10, 20, 30, 40, 50};
int *p[] = {a, a + 1, a + 2, a + 3, a + 4};
int **pp = p;
pp++;
printf("%d", *(*pp + 2) + **(pp + 2));`,
      answer: 80,
      explanation: "`pp` points to `&p[1]` (`*pp = a + 1`). `*(*pp + 2) = *(a + 3) = 40`. `**(pp + 2) = *(p[3]) = *(a + 3) = 40`. Sum = `80`."
    },
    {
      id: "c-s17-q8",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Valid Pointer Operations",
      syllabusTopic: "Allowed C99 Arithmetic",
      question: "Given `int a[10], *p = &a[2], *q = &a[7];`, which operations are VALID in C99?",
      options: [
        "`q - p`",
        "`p < q`",
        "`p + q`",
        "`q - 3`"
      ],
      answer: [0, 1, 3],
      explanation: "Subtracting or comparing pointers into the same array and offsetting a pointer by an integer are legal; adding two pointers (`p + q`) is a compile-time error."
    },
    {
      id: "c-s17-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE const Pointer Placement",
      syllabusTopic: "Pointer vs Pointee Constness",
      question: "Given `int x = 1, y = 2;`, which statements COMPILE without error?",
      options: [
        "`const int *p = &x; p = &y;`",
        "`int * const q = &x; *q = 5;`",
        "`const int *p = &x; *p = 5;`",
        "`int * const q = &x; q = &y;`"
      ],
      answer: [0, 1],
      explanation: "`const int *p` is a mutable pointer to const `int` (`p = &y` ok, `*p = 5` illegal). `int * const q` is a constant pointer to mutable `int` (`*q = 5` ok, `q = &y` illegal)."
    },
    {
      id: "c-s17-q10",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Little-Endian Byte View",
      syllabusTopic: "unsigned char * Type Inspection",
      question: "On a little-endian machine (`sizeof(int) = 4`), what integer is printed below?",
      code: `int x = 0x12345678;
unsigned char *p = (unsigned char *)&x;
printf("%d", p[0] + p[1]);`,
      answer: 206,
      explanation: "Little-endian stores LSB first: `p[0] = 0x78 = 120`, `p[1] = 0x56 = 86`. `120 + 86 = 206`."
    },
    {
      id: "c-s17-q11",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Deref Copy vs Pointer Alias",
      syllabusTopic: "*p = *q Semantics",
      question: "Given `int a = 5, b = 10, *p = &a, *q = &b; *p = *q;`, what is the state afterward?",
      options: [
        "`a == 10, b == 10`, and `p == q` is `1`",
        "`a == 10, b == 10`, and `p == q` is `0`",
        "`a == 5, b == 10`, and `p == q` is `1`",
        "`a == 5, b == 5`, and `p == q` is `0`"
      ],
      answer: 1,
      explanation: "`*p = *q` copies `b`'s value (`10`) into `a` without changing where `p` or `q` point (`&a != &b`)."
    },
    {
      id: "c-s17-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Increment Deref Trace",
      syllabusTopic: "*++p and (*p)++",
      question: "What does `printf(\"%d %d %d\", x, y, a[1]);` print?",
      code: `int a[] = {10, 20, 30};
int *p = a;
int x = *++p;
int y = (*p)++;`,
      options: ["20 20 21", "11 20 20", "20 21 21", "10 20 21"],
      answer: 0,
      explanation: "`*++p` advances `p` to `&a[1]` and reads `x = 20`. `(*p)++` reads `a[1]` (`y = 20`) and increments `a[1]` to `21`."
    },
    {
      id: "c-s17-q13",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Pointer Scaling Bytes",
      syllabusTopic: "double * Byte Span",
      question: "Given `sizeof(double) = 8`, if `p` is a `double *` pointing to address `1000`, how many bytes separate `(p - 2)` and `(p + 5)`?",
      answer: 56,
      explanation: "Distance = `(5 - (-2))` doubles = `7 * 8 = 56` bytes."
    },
    {
      id: "c-s17-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Reverse Pointer Scan",
      syllabusTopic: "Safe Backward Loop",
      question: "What value is stored in `s`?",
      code: `int a[] = {3, 6, 9, 12, 15};
int *p = a + 4, s = 0;
while (p > a) {
    s += *p;
    p -= 2;
}`,
      answer: 24,
      explanation: "`p` starts at `a+4` (`15`), steps to `a+2` (`9`), then reaches `a` (`p > a` false, stops safely inside bounds). `15 + 9 = 24`."
    },
    {
      id: "c-s17-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Precedence in Declarations",
      syllabusTopic: "Right-Left / Spiral Parsing",
      question: "Which declaration-to-meaning interpretations are **CORRECT**?",
      options: [
        "`int (*p)[5];` -> `p` is a pointer to an array of 5 ints",
        "`int *p[5];` -> `p` is an array of 5 pointers to int",
        "`const char *p;` -> `p` is a mutable pointer to constant `char`",
        "`int *p(int);` -> `p` is a pointer to a function taking `int`"
      ],
      answer: [0, 1, 2],
      explanation: "`int *p(int);` declares a FUNCTION `p` returning `int *` (missing parentheses around `(*p)` needed for a function pointer)."
    },
    {
      id: "c-s17-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer Order UB",
      syllabusTopic: "Relational Comparison Across Objects",
      question: "Given `int x = 1, y = 2;`, what does the C99 standard say about `( &x < &y )`?",
      options: [
        "Always evaluates to `1` since `x` was declared before `y`",
        "Always evaluates to `0`",
        "Undefined Behavior (relational `<` is defined only within the same array/struct)",
        "Compilation error"
      ],
      answer: 2,
      explanation: "Equality (`==`, `!=`) works on any pointers, but ordering comparisons (`<`, `>`) on pointers to distinct unarrayed objects invoke Undefined Behavior in C."
    },
    {
      id: "c-s17-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Pointer Array Indirection",
      syllabusTopic: "*arr[i] Lookup",
      question: "What integer is printed below?",
      code: `int x = 1, y = 2, z = 3;
int *arr[] = {&z, &x, &y};
printf("%d", *arr[0] * 100 + *arr[1] * 10 + *arr[2]);`,
      answer: 312,
      explanation: "`*arr[0] = z = 3`, `*arr[1] = x = 1`, `*arr[2] = y = 2` -> `312`."
    },
    {
      id: "c-s17-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Address/Dereference Cancel",
      syllabusTopic: "*&*& Identity",
      question: "Given `int a = 10, *p = &a;`, what does `*&*&a` evaluate to?",
      options: ["Address of a", "10", "Address of p", "Compilation error"],
      answer: 1,
      explanation: "`&a` yields `int *`; `*(&a)` returns `a`; repeating yields lvalue `a`, whose value is `10`."
    },
    {
      id: "c-s17-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Post-Increment Array Copy",
      syllabusTopic: "*d++ = *s++ Idiom",
      question: "What is `dst[1] + dst[3]` after the loop finishes?",
      code: `int src[] = {4, 8, 12, 16}, dst[4] = {0};
int *s = src, *d = dst;
for (int i = 0; i < 3; i++)
    *d++ = *s++ + 1;
printf("%d", dst[1] + dst[3]);`,
      answer: 9,
      explanation: "Loop writes `dst[0]=5, dst[1]=9, dst[2]=13`; `dst[3]` remains `0`. `9 + 0 = 9`."
    },
    {
      id: "c-s17-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Pointer Invariants",
      syllabusTopic: "Bounds, NULL & Arithmetic",
      question: "Which statements about C99 pointers are TRUE?",
      options: [
        "`p - q` is only defined when `p` and `q` point into the same array (or one-past-end)",
        "Computing `arr + N` (one-past-end) is valid, though dereferencing `*(arr + N)` is UB",
        "Dereferencing a `NULL` pointer invokes Undefined Behavior",
        "`p + q` (adding two pointers) returns the midpoint address"
      ],
      answer: [0, 1, 2],
      explanation: "Adding two pointers is forbidden in C. Same-array subtraction, one-past-end formation without dereference, and NULL-deref UB are standard rules."
    }
  ],

  // =========================================================================
  // SET 18 EXTRA (q6..q20): Function Pointers, void* & malloc/calloc/free
  // =========================================================================
  17: [
    {
      id: "c-s18-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Function Pointer Table",
      syllabusTopic: "ops[i](...) Dispatch",
      question: "What integer is printed below?",
      code: `int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int main() {
    int (*ops[])(int, int) = {add, sub, mul};
    printf("%d", ops[2](ops[0](3, 4), ops[1](9, 4)));
}`,
      answer: 35,
      explanation: "`ops[0](3,4) = 7`, `ops[1](9,4) = 5`, `ops[2](7, 5) = 7 * 5 = 35`."
    },
    {
      id: "c-s18-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE ISO C void* Arithmetic",
      syllabusTopic: "Constraint Violation on void*",
      question: "Under strict ISO C99 (`-pedantic-errors`), what happens when executing `void *p = malloc(16); p = p + 1;`?",
      options: [
        "Advances `p` by 1 byte cleanly under ISO C99",
        "Advances `p` by `sizeof(int)` bytes",
        "Compile-time error: arithmetic on `void *` is illegal because `void` has incomplete/no size",
        "Frees 1 byte from heap"
      ],
      answer: 2,
      explanation: "Standard ISO C forbids pointer arithmetic on `void *` because `sizeof(void)` is undefined (cast to `char *` first; note GCC only permits it as a non-standard extension)."
    },
    {
      id: "c-s18-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE calloc Zero-Init",
      syllabusTopic: "calloc vs malloc Memory State",
      question: "What integer is printed if `calloc` succeeds?",
      code: `int *p = calloc(5, sizeof(int));
p[0] = 10;
p[2] = 30;
printf("%d", p[0] + p[2] + p[4]);
free(p);`,
      answer: 40,
      explanation: "`calloc` zero-initializes all allocated bytes (`p[4] == 0`), giving `10 + 30 + 0 = 40`."
    },
    {
      id: "c-s18-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Dynamic Memory Rules",
      syllabusTopic: "free(), Double-Free & NULL",
      question: "Which statements about `<stdlib.h>` heap management in C99 are TRUE?",
      options: [
        "Calling `free(NULL)` is guaranteed to do nothing safely (a no-op)",
        "Calling `free(p)` twice on the same heap pointer invokes Undefined Behavior",
        "`malloc` returns uninitialized bytes, whereas `calloc` zeros allocated bytes",
        "Calling `free(p)` automatically resets the caller's pointer `p` to `NULL`"
      ],
      answer: [0, 1, 2],
      explanation: "`free(p)` passes `p` by value and cannot set `p` to `NULL`; callers must set `p = NULL;` manually to avoid dangling references."
    },
    {
      id: "c-s18-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Spiral Function Pointer Return",
      syllabusTopic: "int (*foo(int))(char *)",
      question: "What does `int (*foo(int a))(char *);` declare?",
      options: [
        "A pointer to a function returning `int *`",
        "A function taking `int` and returning a pointer to a function taking `char *` and returning `int`",
        "An array of function pointers",
        "A syntax error in C99"
      ],
      answer: 1,
      explanation: "Inside-out: `foo(int a)` is a function returning `*` to a function `(char *)` returning `int`."
    },
    {
      id: "c-s18-q11",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE qsort Callback Design",
      syllabusTopic: "Generic const void * Parameters",
      question: "Why does the `<stdlib.h>` comparator for `qsort` have signature `int cmp(const void *a, const void *b)`?",
      options: [
        "Because `qsort` only sorts strings",
        "To let a single sorting implementation compare elements of arbitrary type using raw `const void *` byte pointers",
        "Because C forbids returning integers from comparators",
        "So `qsort` can directly execute arithmetic on `void *`"
      ],
      answer: 1,
      explanation: "Using `const void *` makes `qsort` type-agnostic; the comparator casts `a` and `b` back to the element pointer type cleanly."
    },
    {
      id: "c-s18-q12",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Memory Leak Accounting",
      syllabusTopic: "Heap Leak Tracking",
      question: "If every allocation succeeds, how many bytes remain leaked (allocated without `free`) after this loop finishes?",
      code: `for (int i = 0; i < 10; i++) {
    int *p = malloc(100);
    if (i % 2 == 0) free(p);
}`,
      answer: 500,
      explanation: "Blocks are freed only for `i = 0, 2, 4, 6, 8` (5 blocks), leaving the 5 odd-iteration blocks (`5 * 100 = 500` bytes) leaked."
    },
    {
      id: "c-s18-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Leak vs Use-After-Free",
      syllabusTopic: "Heap Hazard Classification",
      question: "Code A executes `p = malloc(16); p = malloc(16);` without calling `free`. Code B executes `p = malloc(16); free(p); *p = 5;`. Code A and Code B exhibit respectively:",
      options: [
        "Dangling pointer and Stack overflow",
        "Memory leak and Dangling pointer (Use-after-free)",
        "Use-after-free and Memory leak",
        "Double free and Null dereference"
      ],
      answer: 1,
      explanation: "Overwriting `p` loses the first allocation (memory leak); dereferencing `p` after `free(p)` is a use-after-free dangling pointer bug."
    },
    {
      id: "c-s18-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Higher-Order Callback",
      syllabusTopic: "Composed Callback Invocation",
      question: "What integer is printed by `apply(3, step)`?",
      code: `int apply(int x, int (*fn)(int)) {
    return fn(fn(x));
}
int step(int n) { return 2 * n + 1; }
int main() {
    printf("%d", apply(3, step));
}`,
      answer: 15,
      explanation: "`step(3) = 7`, then `step(7) = 15`."
    },
    {
      id: "c-s18-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Function Pointer Rules",
      syllabusTopic: "C99 Calling & Conversion",
      question: "Which statements about function pointers in C99 are TRUE?",
      options: [
        "`fp(x)` and `(*fp)(x)` invoke the function identically",
        "`&func` and `func` both convert to the function pointer address",
        "Incrementing a function pointer (`fp++`) moves to the next function in memory cleanly",
        "`qsort` accepts a function pointer comparator argument"
      ],
      answer: [0, 1, 3],
      explanation: "Pointer arithmetic (`fp++`) on function pointers is illegal in standard C."
    },
    {
      id: "c-s18-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE realloc Failure Pitfall",
      syllabusTopic: "Preserving Original Block on NULL",
      question: "If `realloc(ptr, 1024)` FAILS due to low memory and returns `NULL`, what is the state of the original memory block `ptr`?",
      options: [
        "Original block was already freed by `realloc`",
        "Original block remains untouched and NOT freed; assigning directly `ptr = realloc(ptr, ...)` leaks it",
        "Original block shrinks to 0 bytes",
        "`realloc` exits the process automatically"
      ],
      answer: 1,
      explanation: "On failure, `realloc` returns `NULL` and leaves the existing block allocated. Always capture into a temporary pointer `tmp = realloc(ptr, ...)` first."
    },
    {
      id: "c-s18-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Casting void * Back",
      syllabusTopic: "Type-Safe Offset After Cast",
      question: "What integer is printed below?",
      code: `int a[] = {10, 20, 30, 40};
void *vp = a;
vp = (int *)vp + 2;
printf("%d", *(int *)vp);`,
      answer: 30,
      explanation: "Casting `vp` to `int *` and adding `2` points to `a[2] = 30`."
    },
    {
      id: "c-s18-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE C vs C++ malloc Cast",
      syllabusTopic: "Implicit void * Conversion",
      question: "In standard C99 (`<stdlib.h>` included), why do many C style guides prefer `int *p = malloc(10 * sizeof *p);` without an `(int *)` cast?",
      options: [
        "Casting `malloc` is a syntax error in C99",
        "`void *` implicitly converts to any object pointer in C, and omitting the cast avoids hiding a missing `<stdlib.h>` warning in legacy C",
        "Without a cast `malloc` calls `calloc` automatically",
        "Casting reduces heap allocation size"
      ],
      answer: 1,
      explanation: "In C (unlike C++), `void *` converts implicitly to any data pointer; `sizeof *p` also stays type-safe across refactors."
    },
    {
      id: "c-s18-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Function Pointer Array Size",
      syllabusTopic: "sizeof Array of Fn Ptrs",
      question: "On a 64-bit platform (`sizeof(void *) = 8`), what does `sizeof(fp)` evaluate to for `int (*fp[2])(int);`?",
      answer: 16,
      explanation: "`fp` is an array of 2 function pointers (`2 * 8 = 16` bytes)."
    },
    {
      id: "c-s18-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Heap Lifecycle Semantics",
      syllabusTopic: "malloc(0) & Scope Lifetime",
      question: "Which statements about heap allocations in C99 are TRUE?",
      options: [
        "Heap memory remains valid across function returns until passed to `free()` or process exit",
        "`malloc(0)` returns either `NULL` or a unique pointer that may safely be passed to `free()`, though never dereferenced",
        "`free(&local_int)` shrinks the stack safely",
        "`malloc(n * sizeof(*p))` avoids repeating the pointed-to type name"
      ],
      answer: [0, 1, 3],
      explanation: "Passing stack addresses (`&local_int`) to `free()` causes immediate Undefined Behavior / heap corruption."
    }
  ],

  // =========================================================================
  // SET 19 EXTRA (q6..q20): Structures, Alignment Padding & Bit-Fields
  // =========================================================================
  18: [
    {
      id: "c-s19-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Struct Alignment Padding",
      syllabusTopic: "Unordered Fields sizeof",
      question: "On a 64-bit platform with natural alignment (`char`=1, `int`=4, `double`=8), what is `sizeof(struct S)`?",
      code: `struct S {
    char a;
    int b;
    char c;
    double d;
    char e;
};`,
      answer: 32,
      explanation: "`a` (0), pad (1..3), `b` (4..7), `c` (8), pad (9..15), `d` (16..23), `e` (24), tail pad (25..31 to multiple of 8) -> `32` bytes."
    },
    {
      id: "c-s19-q7",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Padding Optimization",
      syllabusTopic: "Minimal Reordered sizeof",
      question: "If the exact same five fields of `struct S` (`double d; int b; char a, c, e;`) are reordered to minimize padding (`char`=1, `int`=4, `double`=8), what is the minimum possible `sizeof(struct S)`?",
      answer: 16,
      explanation: "`d` (0..7), `b` (8..11), `a` (12), `c` (13), `e` (14), 1 tail pad byte (15) -> `16` bytes (50% reduction!)."
    },
    {
      id: "c-s19-q8",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Zero-Width Bit-Field",
      syllabusTopic: "Bit-Field Unit Boundary",
      question: "Given 4-byte `unsigned int`, what is the purpose and effect of `unsigned int : 0;` inside `struct BF { unsigned int a : 3; unsigned int : 0; unsigned int b : 5; };`?",
      options: [
        "Syntax error: width must be > 0",
        "Forces subsequent bit-field `b` to align at the start of the next `unsigned int` storage unit (`sizeof = 8`)",
        "Packs `a` and `b` tightly into 1 byte",
        "Clears all bits in `a` to zero"
      ],
      answer: 1,
      explanation: "An unnamed zero-width bit-field forbids packing the next field into the current storage unit, making `b` start at offset 4 (`sizeof = 8`)."
    },
    {
      id: "c-s19-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Struct Operations",
      syllabusTopic: "Assign, Compare & offsetof",
      question: "Which statements about C99 `struct` values `s1` and `s2` are TRUE?",
      options: [
        "`s2 = s1;` performs a member-by-member shallow copy",
        "`s1 == s2` fails to compile in C (structs cannot be compared with `==`)",
        "`offsetof(struct S, field)` from `<stddef.h>` returns the constant byte offset of `field`",
        "C structs allow member methods inside their body like `void print() {}`"
      ],
      answer: [0, 1, 2],
      explanation: "C structs do not support member functions (use function pointers or standalone functions taking `struct S *`)."
    },
    {
      id: "c-s19-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Shallow Pointer Copy",
      syllabusTopic: "Struct Pointer Aliasing",
      question: "Given `struct Box { char *buf; } a = {strdup(\"hi\")}, b = a; b.buf[0] = 'X';`, what does `printf(\"%s\", a.buf);` output?",
      options: ["hi", "Xi", "Empty string", "Compilation error"],
      answer: 1,
      explanation: "Struct assignment `b = a` copies the pointer value `buf`, so both structs point to the exact same heap string (`a.buf` becomes `\"Xi\"`)."
    },
    {
      id: "c-s19-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE C99 Flexible Array Member",
      syllabusTopic: "sizeof Flexible Struct",
      question: "On a 32-bit `int` platform (`sizeof(int) = 4`), what does `sizeof(struct Packet)` return?",
      code: `struct Packet {
    int len;
    char payload[];
};`,
      answer: 4,
      explanation: "C99 ignores the flexible array member (`payload[]`) when computing `sizeof(struct Packet)`, yielding `4`."
    },
    {
      id: "c-s19-q12",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Nested Struct Alignment",
      syllabusTopic: "Inner Alignment Not 8",
      question: "Assuming `char`=1 and `int`=4 with natural alignment, what is `sizeof(struct Outer)`?",
      code: `struct Inner { char c; int x; };
struct Outer { char tag; struct Inner in; };`,
      answer: 12,
      explanation: "`struct Inner` takes 8 bytes with alignment `max(1, 4) = 4`. In `Outer`, `tag` at 0 is padded to offset `4` (`in` at 4..11) -> total `12` bytes."
    },
    {
      id: "c-s19-q13",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE C99 Designated Struct Init",
      syllabusTopic: "Partial Member Defaults",
      question: "What is `p.x + p.y + p.z` for `struct P { int x, y, z; } p = {.z = 9, .x = 4};`?",
      answer: 13,
      explanation: "Omitted designated fields default to `0` (`p.y = 0`), giving `4 + 0 + 9 = 13`."
    },
    {
      id: "c-s19-q14",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Signed Bit-Field Overflow",
      syllabusTopic: "2-Bit Signed 2's Complement",
      question: "In 2's complement representation, what does `struct B { signed int x : 2; } b = {3}; printf(\"%d\", b.x);` typically print?",
      options: ["3", "1", "-1", "0"],
      answer: 2,
      explanation: "`3` in binary ends in `11_2`. Stored in a 2-bit `signed int` field (range `[-2, 1]`), bit pattern `11_2` represents `-1`."
    },
    {
      id: "c-s19-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Bit-Field Constraints",
      syllabusTopic: "Address & sizeof Restrictions",
      question: "Which operations are **ILLEGAL** (compile errors) on a struct bit-field `s.bits` in C99?",
      options: [
        "`&s.bits` (taking its address)",
        "Declaring an array of bit-fields (`int b[4] : 2;`)",
        "`sizeof(s.bits)`",
        "Reading/assigning `s.bits` in arithmetic expressions"
      ],
      answer: [0, 1, 2],
      explanation: "Bit-fields are not byte-addressable, so unary `&`, arrays of bit-fields, and `sizeof` on a bit-field are forbidden."
    },
    {
      id: "c-s19-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Struct Array Pointer Advance",
      syllabusTopic: "ptr->field & Pointer Deref",
      question: "What integer is printed below?",
      code: `struct Node { int v; int *p; };
int x = 10, y = 20;
struct Node a[] = {{1, &x}, {2, &y}};
struct Node *ptr = a;
ptr++;
printf("%d", ptr->v * 10 + *(ptr->p));`,
      answer: 40,
      explanation: "`ptr++` advances to `a[1]`. `ptr->v = 2` and `*(ptr->p) = y = 20`. `2 * 10 + 20 = 40`."
    },
    {
      id: "c-s19-q17",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Pass-by-Value Struct",
      syllabusTopic: "Caller Isolation",
      question: "If `void mod(struct S s) { s.val = 99; }` is called as `mod(obj);` where `obj.val == 5`, what is `obj.val` afterward?",
      options: ["99", "5", "0", "Undefined"],
      answer: 1,
      explanation: "C passes structs strictly by value (copying the entire struct), leaving caller's `obj.val == 5` untouched."
    },
    {
      id: "c-s19-q18",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Offset + sizeof Numerical",
      syllabusTopic: "Natural Alignment 1/2/4",
      question: "Assuming `char`=1, `short`=2, `int`=4 with natural alignment, what is `offsetof(struct D, c) + sizeof(struct D)`?",
      code: `struct D {
    short a;
    char b;
    int c;
    short d;
};`,
      answer: 16,
      explanation: "`a` (0..1), `b` (2), 1-byte pad (3), `c` starts at offset `4` (4..7), `d` (8..9), 2-byte tail pad (10..11) -> `sizeof = 12`. `4 + 12 = 16`."
    },
    {
      id: "c-s19-q19",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Returning Wrapped Arrays",
      syllabusTopic: "Array-in-Struct Idiom",
      question: "Can a C function return a struct `struct Wrap { int a[5]; }` directly by value (`struct Wrap make(void)`)?",
      options: [
        "No, arrays cannot be inside structs",
        "No, returning structs containing arrays fails compilation",
        "Yes, wrapping a fixed-size array inside a `struct` lets it be copied on assignment and function return",
        "Only if compiled with `-std=c++11`"
      ],
      answer: 2,
      explanation: "While bare arrays cannot be assigned or returned by value, a fixed array embedded inside a `struct` IS copied by value."
    },
    {
      id: "c-s19-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Layout Guarantees",
      syllabusTopic: "Order, Padding & memcmp",
      question: "Which C99 guarantees about struct memory layout are TRUE?",
      options: [
        "Members reside in memory strictly in ascending declaration order (no compiler reordering)",
        "The offset of the very first struct member (`offsetof(S, first)`) is always `0`",
        "`memcmp(&s1, &s2, sizeof(s1))` is always reliable even when structs contain unzeroed padding bytes",
        "Padding may be inserted between members and after the last member"
      ],
      answer: [0, 1, 3],
      explanation: "`memcmp` compares indeterminate padding bytes too and can return non-zero even when all named fields match!"
    }
  ],

  // =========================================================================
  // SET 20 EXTRA (q6..q20): Unions, Enums, Self-Referential Structs & Mock
  // =========================================================================
  19: [
    {
      id: "c-s20-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE GATE-2016 Style Union Size",
      syllabusTopic: "Union + Nested Struct + Array Padding",
      question: "Assuming `char`=1, `short`=2, `int`=4 with natural alignment, what is `sizeof(union U)`?",
      code: `union U {
    struct {
        short a;
        char b;
    } s;
    int arr[3];
    char name[13];
};`,
      answer: 16,
      explanation: "Member sizes: `s` = 4 (align 2), `arr` = 12 (align 4), `name` = 13 (align 1). Union needs at least 13 bytes rounded up to max alignment `4` -> `16` bytes."
    },
    {
      id: "c-s20-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Union Memory Overlay",
      syllabusTopic: "Endian Byte Extraction",
      question: "On a little-endian machine (`sizeof(int) = 4`), what does `d.bytes[0]` print?",
      code: `union Data {
    int i;
    unsigned char bytes[4];
} d;
d.i = 0x01020304;
printf("%d", d.bytes[0]);`,
      options: ["1", "2", "4", "Undefined compile error"],
      answer: 2,
      explanation: "Little-endian places the least-significant byte (`0x04 = 4`) at the lowest offset `bytes[0]`."
    },
    {
      id: "c-s20-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Enum Sequential Calculation",
      syllabusTopic: "Custom + Dependent Enum Values",
      question: "What is `A + B + C + D + E_VAL`?",
      code: `enum E { A = 3, B, C = 1, D, E_VAL = B + D };`,
      answer: 16,
      explanation: "`A=3`, `B=4`, `C=1`, `D=2`, `E_VAL = 4 + 2 = 6`. Sum = `3 + 4 + 1 + 2 + 6 = 16`."
    },
    {
      id: "c-s20-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Union & Enum Rules",
      syllabusTopic: "Shared Offset & Self-Ref",
      question: "Which statements are TRUE in C99?",
      options: [
        "Every member of a `union` starts at byte offset `0`",
        "Reading a union member different from the last one written interprets the underlying representation bytes in C99",
        "Two enumerators inside the same `enum` may legally share the same integer constant value",
        "A self-referential struct can contain `struct Node next;` directly by value"
      ],
      answer: [0, 1, 2],
      explanation: "Direct `struct Node next;` would have infinite recursive size; self-referential structures must use a pointer (`struct Node *next;`)."
    },
    {
      id: "c-s20-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Linked List Recursion Trace",
      syllabusTopic: "Recursive List Guard p && p->next",
      question: "Given a singly linked list `10 -> 20 -> 30 -> NULL`, what does `move(head)` print?",
      code: `struct Node { int v; struct Node *next; };
void move(struct Node *p) {
    if (p && p->next) {
        move(p->next);
        printf("%d ", p->v);
    }
}`,
      options: ["10 20 30", "30 20 10", "20 10", "10 20"],
      answer: 2,
      explanation: "`move(30)` sees `p->next == NULL` and returns immediately without printing. Unwinding prints `20` then `10` -> `20 10`."
    },
    {
      id: "c-s20-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE GATE-2010 rearrange() List",
      syllabusTopic: "Pairwise Swapping List Values",
      question: "Given list `1 -> 2 -> 3 -> 4 -> NULL`, after running `rearrange(head)`, what is `head->v * 100 + head->next->next->v`?",
      code: `void rearrange(struct Node *head) {
    struct Node *p = head;
    while (p && p->next) {
        int t = p->v;
        p->v = p->next->v;
        p->next->v = t;
        p = p->next->next;
    }
}`,
      answer: 204,
      explanation: "Pairwise swaps convert `1->2->3->4` to `2->1->4->3`. `head->v = 2` and 3rd node's `v = 4` -> `204`."
    },
    {
      id: "c-s20-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE typedef vs #define Trap",
      syllabusTopic: "Pointer Declaration Pitfall",
      question: "Given `#define PINT int *` and `typedef int * pint;`, what are the types of `b` in `PINT a, b;` vs `y` in `pint x, y;`?",
      options: [
        "`b` is `int *`, `y` is `int *`",
        "`b` is `int`, `y` is `int *`",
        "`b` is `int *`, `y` is `int`",
        "Both fail to compile"
      ],
      answer: 1,
      explanation: "`PINT a, b;` preprocesses to `int * a, b;` making `b` a plain `int`! `typedef` defines an atomic type alias, making both `x` and `y` `int *`."
    },
    {
      id: "c-s20-q13",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Negative Enum Auto-Increment",
      syllabusTopic: "Zero, Positive & Negative Constants",
      question: "What is `F0 + F2 + F4` for `enum Flag { F0, F1 = 10, F2, F3 = -2, F4 };`?",
      answer: 10,
      explanation: "`F0 = 0`, `F1 = 10`, `F2 = 11`, `F3 = -2`, `F4 = -1`. `0 + 11 + (-1) = 10`."
    },
    {
      id: "c-s20-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Full Mock Synthesis",
      syllabusTopic: "Static + Recursion + Strings",
      question: "What integer is printed by `main()`?",
      code: `int fun(char *s) {
    static int k = 0;
    if (!*s) return k;
    k += (*s == 'A' || *s == 'E') ? 2 : 1;
    return fun(s + 1);
}
int main() {
    int x = fun("GATE");
    int y = fun("CS");
    printf("%d", x + y);
}`,
      answer: 14,
      explanation: "`fun(\"GATE\")` adds `1+2+1+2 = 6` into `k`, returning `x = 6`. `fun(\"CS\")` resumes `k=6`, adding `1+1 = 2`, returning `y = 8`. `6 + 8 = 14`."
    },
    {
      id: "c-s20-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Final C99 Validity Check",
      syllabusTopic: "Typedef, Enum & Function Pointers",
      question: "Which constructs compile cleanly as valid standard C99?",
      options: [
        "`int (*fp)(int, int) = NULL;`",
        "`typedef struct Node *NodePtr;` written BEFORE `struct Node { int v; NodePtr next; };`",
        "`enum Mode { A = 1, B = 2 };`",
        "`enum FloatEnum { PI = 3.14 };`"
      ],
      answer: [0, 1, 2],
      explanation: "C allows pointer-to-incomplete-tag typedefs (`typedef struct Node *NodePtr;`) before defining `struct Node`, and `NULL` converts to function pointers. Enumerators MUST be integers, never floats."
    },
    {
      id: "c-s20-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Mutual Struct References",
      syllabusTopic: "Forward Tag Declaration",
      question: "Suppose `struct A` needs field `struct B *b;` and `struct B` needs field `struct A *a;`. How do you compile both cleanly in C?",
      options: [
        "Impossible without `void *`",
        "Write incomplete forward declaration `struct B;` before defining `struct A`, then define `struct B`",
        "Nest `struct B` directly inside `struct A`",
        "Use `extern struct B;`"
      ],
      answer: 1,
      explanation: "An incomplete tag declaration `struct B;` introduces the tag so pointers `struct B *b;` can be declared inside `struct A` before `struct B` is complete."
    },
    {
      id: "c-s20-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Union Designated + Byte Write",
      syllabusTopic: "Little-Endian Overlay Reconstruction",
      question: "On a little-endian 32-bit `unsigned int` platform, what decimal integer is `x.u`?",
      code: `union V { unsigned int u; unsigned char c[4]; } x = {.u = 0};
x.c[0] = 5;
x.c[1] = 1;
printf("%u", x.u);`,
      answer: 261,
      explanation: "`{.u = 0}` zeroes all 4 bytes. Writing `c[0] = 5` and `c[1] = 1` sets value `5 + 1 * 256 = 261`."
    },
    {
      id: "c-s20-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Complex Spiral Declaration",
      syllabusTopic: "Array of Pointers to Function Returning char*",
      question: "What does `char *(*(*p)[5])(int);` declare?",
      options: [
        "`p` is an array of 5 functions returning `char *`",
        "`p` is a pointer to an array of 5 pointers to functions taking `int` and returning `char *`",
        "`p` is a function returning a 5-element array of strings",
        "`p` is a pointer to `char *` array of length 5"
      ],
      answer: 1,
      explanation: "Reading inside-out: `(*p)` pointer -> `[5]` array of 5 -> `*` pointers -> `(int)` functions taking `int` -> returning `char *`."
    },
    {
      id: "c-s20-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Tree Struct Depth Sum",
      syllabusTopic: "Self-Referential Tree Evaluation",
      question: "For tree nodes `root(10)` with left child `n1(4)` (whose right child is `n3(2)`) and right child `n2(5)`, what does `calc(root, 1)` return?",
      code: `struct T { int x; struct T *l, *r; };
int calc(struct T *t, int d) {
    if (!t) return 0;
    return d * t->x + calc(t->l, d + 1) + calc(t->r, d + 1);
}`,
      answer: 34,
      explanation: "Depth 1: `1*10 = 10`. Depth 2: `2*4 + 2*5 = 18`. Depth 3: `3*2 = 6`. Total = `10 + 18 + 6 = 34`."
    },
    {
      id: "c-s20-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C Language Comprehensive Mock",
      syllabusTopic: "Full C Syllabus Synthesis",
      question: "Which core C99 principles are TRUE?",
      options: [
        "C passes all function arguments — including pointers — strictly by value",
        "`malloc` returns uninitialized bytes on the heap, whereas `static` variables are zero-initialized if not explicitly initialized",
        "`sizeof` evaluates types at compile time for non-VLA expressions without executing side effects inside its operand",
        "The size of a `union` is always the sum of all its members' sizes"
      ],
      answer: [0, 1, 2],
      explanation: "A `union`'s size accommodates its single largest member (rounded for alignment), NOT the sum of all members."
    }
  ]
};
