// ============================================================================
// cSetsPart2.js - Segment 1 · Module 1: C Programming (Question Sets 11 to 20)
// 50 unique, GATE CSE calibrated MCQ / MSQ / NAT questions with full traces
// ============================================================================

import { C_SET_TITLES } from "./cSetsPart1.js";

export const C_SETS_11_TO_20 = [
  // SET 11
  {
    title: C_SET_TITLES[10],
    subtitle: "auto, static, extern & register lifetime, BSS zero-init, and linkage rules.",
    checklist: ["Module 4: C Storage Classes, Internal/External Linkage & Memory Segments"],
    traps: ["Uninitialized global & `static` variables start at 0; `auto` starts at garbage.", "`&x` is illegal on `register` variables."],
    questions: [
      {
        id: "c-s11-q1", qType: "NAT", marks: 2, yearTag: "GATE Static For-Loop", syllabusTopic: "Static Persistence",
        question: "What integer value of `sum` is printed below?",
        code: `int r(void) {\n    static int num = 7;\n    return num--;\n}\nint main(void) {\n    int sum = 0;\n    for (r(); r(); r()) sum += r();\n    printf("%d", sum);\n    return 0;\n}`,
        answer: 7,
        explanation: "Init r()=7(num=6); Cond1 r()=6(5); Body1 +=5(4); Inc1 r()=4(3); Cond2 r()=3(2); Body2 +=2(1); Inc2 r()=1(0); Cond3 r()=0 exits -> sum = 5 + 2 = 7.",
      },
      {
        id: "c-s11-q2", qType: "MSQ", marks: 2, yearTag: "GATE Storage Class MSQ", syllabusTopic: "Keyword Rules",
        question: "Which statements regarding C storage classes are TRUE? (Choose ALL that apply)",
        options: [
          "Static local variables retain values across multiple calls to the function.",
          "File-scope `static` prevents another `.c` file from linking that variable via `extern`.",
          "You can apply `&` address-of to a `register` variable in ISO C.",
          "An uninitialized static variable defaults to 0.",
        ],
        answer: [0, 1, 3],
        explanation: "(C) is false: taking the address `&r` of a `register` variable is illegal in C.",
      },
      {
        id: "c-s11-q3", qType: "MCQ", marks: 1, yearTag: "GATE Init Rule", syllabusTopic: "Constant Initializers",
        question: "Why does `static int y = x;` fail to compile when `x` is a non-constant local `int`?",
        options: [
          "`static` variables require compile-time constant initializers in C",
          "`static` variables cannot hold integers",
          "`x` must be `extern`",
          "`static` variables must be uninitialized",
        ],
        answer: 0,
        explanation: "Because static storage is initialized before `main()` runs, initializers for static-duration objects must be constant expressions.",
      },
      {
        id: "c-s11-q4", qType: "NAT", marks: 1, yearTag: "GATE Static Accumulator", syllabusTopic: "Loop Counter Retention",
        question: "What does the following snippet print?",
        code: `int step(int k) {\n    static int acc = 2;\n    acc += k;\n    return acc;\n}\nint main(void) {\n    int a = step(1);\n    int b = step(2);\n    int c = step(3);\n    printf("%d", a + b + c);\n    return 0;\n}`,
        answer: 16,
        explanation: "Sequential calls accumulate static `acc`: `step(1)` returns `3`, `step(2)` returns `5`, `step(3)` returns `8`. `3 + 5 + 8 = 16`.",
      },
      {
        id: "c-s11-q5", qType: "MCQ", marks: 1, yearTag: "GATE Segment Mapping", syllabusTopic: "Memory Layout",
        question: "Where is an explicitly initialized global variable `int g = 42;` stored in a typical C process memory layout?",
        options: ["Stack", "Heap", "Initialized Data Segment (.data)", "Uninitialized BSS Segment"],
        answer: 2,
        explanation: "Non-zero initialized globals & statics live in `.data`; zero/uninitialized ones live in `.bss`.",
      },
    ],
  },
  // SET 12
  {
    title: C_SET_TITLES[11],
    subtitle: "Tracing static variables inside single and multi-branch recursive C functions.",
    checklist: ["Module 4: Static Variables in Recursion"],
    traps: ["Static state updates BEFORE a recursive call affect ALL deeper frames AND stay mutated when unwinding!"],
    questions: [
      {
        id: "c-s12-q1", qType: "NAT", marks: 2, yearTag: "GATE 2015 Classic", syllabusTopic: "Static in Linear Recursion",
        question: "What integer is returned by `f(1)`?",
        code: `int f(int n) {\n    static int i = 1;\n    if (n >= 5) return n;\n    n = n + i;\n    i++;\n    return f(n);\n}`,
        answer: 7,
        explanation: "f(1, i=1)->f(2, i=2)->f(4, i=3)->f(7, i=4) -> returns 7.",
      },
      {
        id: "c-s12-q2", qType: "NAT", marks: 2, yearTag: "GATE 2017 Set-1", syllabusTopic: "Static Bit Counter",
        question: "What integer output is printed?",
        code: `int total(int v) {\n    static int count = 0;\n    while (v) { count += v & 1; v >>= 1; }\n    return count;\n}\nint main(void) {\n    int x = 0;\n    for (int i = 5; i > 0; i--) x += total(i);\n    printf("%d", x);\n    return 0;\n}`,
        answer: 23,
        explanation: "Running set-bit sum: 2 + 3 + 5 + 6 + 7 = 23.",
      },
      {
        id: "c-s12-q3", qType: "NAT", marks: 2, yearTag: "GATE Recursive Unwind Digits", syllabusTopic: "Post-Call Static Print",
        question: "What 9-digit integer output is printed by `count(3);`?",
        code: `void count(int n) {\n    static int d = 1;\n    printf("%d%d", n, d);\n    d++;\n    if (n > 1) count(n - 1);\n    printf("%d", d);\n}`,
        answer: 312213444,
        explanation: "Downward: `31`, `22`, `13` (d reaches 4). Unwinding all 3 frames prints `4`, `4`, `4` -> `312213444`.",
      },
      {
        id: "c-s12-q4", qType: "NAT", marks: 2, yearTag: "GATE 2016 Style Static", syllabusTopic: "Double Call Recursion",
        question: "What integer does `g(4)` return?",
        code: `int g(int n) {\n    static int s = 0;\n    if (n <= 0) return s;\n    s += n;\n    return g(n - 2);\n}`,
        answer: 6,
        explanation: "g(4): s=4 -> g(2): s=6 -> g(0): returns s = 6.",
      },
      {
        id: "c-s12-q5", qType: "NAT", marks: 2, yearTag: "GATE Post-Order Static Mutate", syllabusTopic: "Tail vs Non-Tail Static",
        question: "What integer is returned by `h(3)`?",
        code: `int h(int n) {\n    static int x = 1;\n    if (n == 0) return 0;\n    x++;\n    int r = h(n - 1);\n    return r + x;\n}`,
        answer: 12,
        explanation: "Calls h(3)->h(2)->h(1)->h(0) bump `x` 3 times from 1 to `4` BEFORE any return! Unwinding adds `x=4` three times: `0 + 4 + 4 + 4 = 12`!",
      },
    ],
  },
  // SET 13
  {
    title: C_SET_TITLES[12],
    subtitle: "Activation record frames, pre-order vs post-order prints, and recursive recurrences.",
    checklist: ["Module 4: Recursive Tree Expansion, Stack Depth & Tail Recursion"],
    traps: ["Statements AFTER recursive calls stay suspended until child frames return!"],
    questions: [
      {
        id: "c-s13-q1", qType: "NAT", marks: 2, yearTag: "GATE Recursion Recurrence", syllabusTopic: "Catalan-Like Loop Recursion",
        question: "What integer value is returned by `fun(5)`?",
        code: `int fun(int n) {\n    int x = 1;\n    if (n == 1) return x;\n    for (int k = 1; k < n; ++k)\n        x += fun(k) * fun(n - k);\n    return x;\n}`,
        answer: 51,
        explanation: "fun(1)=1, fun(2)=2, fun(3)=5, fun(4)=15, fun(5)=51.",
      },
      {
        id: "c-s13-q2", qType: "MCQ", marks: 2, yearTag: "GATE Mutual Recursion / Unwind", syllabusTopic: "Pre vs Post Print",
        question: "What does `f(4)` print?",
        code: `void f(int n) {\n    if (n <= 0) return;\n    printf("%d", n);\n    f(n - 2);\n    printf("%d", n);\n}`,
        options: ["424", "4224", "2442", "4422"],
        answer: 1,
        explanation: "f(4) prints 4, calls f(2) [prints 2, calls f(0), prints 2], prints 4 -> `4224`.",
      },
      {
        id: "c-s13-q3", qType: "NAT", marks: 2, yearTag: "GATE Binary Tree Recursion Calls", syllabusTopic: "Total Function Calls",
        question: "How many total times is `fib(int n)` called (including the initial call) when evaluating `fib(4)`?",
        code: `int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}`,
        answer: 9,
        explanation: "Call tree nodes: fib(4)->[fib(3)->[fib(2)->[1,0], 1], fib(2)->[1,0]] -> 1 + 5 + 3 = 9 calls.",
      },
      {
        id: "c-s13-q4", qType: "NAT", marks: 1, yearTag: "GATE Binary Representation Recursion", syllabusTopic: "n / 2 Trace",
        question: "What integer digits are printed by `pr(13)`?",
        code: `void pr(int n) {\n    if (n == 0) return;\n    pr(n / 2);\n    printf("%d", n % 2);\n}`,
        answer: 1101,
        explanation: "`pr(13)` prints the binary representation of 13 in correct MSB-to-LSB order: `1101`.",
      },
      {
        id: "c-s13-q5", qType: "NAT", marks: 2, yearTag: "GATE McCarthy-Style Nested Recursion", syllabusTopic: "Nested Call",
        question: "What value returns from `mc(95)`?",
        code: `int mc(int n) {\n    if (n > 100) return n - 10;\n    return mc(mc(n + 11));\n}`,
        answer: 91,
        explanation: "McCarthy 91 function returns `91` for every integer `n <= 100`!",
      },
    ],
  },
  // SET 14
  {
    title: C_SET_TITLES[13],
    subtitle: "1D array decay, commutative indexing a[i] == i[a], and sizeof inside functions.",
    checklist: ["Module 5: 1D Arrays, Pointer Decay & Commutative Indexing"],
    traps: ["`sizeof(arr)` returns pointer size inside functions (`int f(int a[])`).", "`2[arr]` is 100% valid C meaning `*(2 + arr)` == `arr[2]`."],
    questions: [
      {
        id: "c-s14-q1", qType: "NAT", marks: 2, yearTag: "GATE sizeof Decay", syllabusTopic: "Array Decay",
        question: "On a 64-bit platform (`int = 4B`, `pointer = 8B`), what integer prints?",
        code: `int check(int b[]) { return (int)sizeof(b); }\nint main(void) {\n    int a[5] = {1,2,3,4,5};\n    printf("%d", (int)sizeof(a) + check(a));\n    return 0;\n}`,
        answer: 28,
        explanation: "`sizeof(a)` in `main` = `20`; `sizeof(b)` in `check` = `8` -> `20 + 8 = 28`.",
      },
      {
        id: "c-s14-q2", qType: "NAT", marks: 1, yearTag: "GATE Commutative Index", syllabusTopic: "i[arr] Idiom",
        question: "Given `int arr[] = {3, 7, 11, 15, 19};`, what integer prints for `printf(\"%d\", 3[arr] + *(arr + 1));`?",
        answer: 22,
        explanation: "`3[arr]` = `arr[3] = 15`. `*(arr + 1)` = `arr[1] = 7`. `15 + 7 = 22`.",
      },
      {
        id: "c-s14-q3", qType: "MSQ", marks: 2, yearTag: "GATE Array Base MSQ", syllabusTopic: "Type of &arr vs arr",
        question: "Given `int arr[10];`, which expressions have type `int *` pointing to `arr[0]`? (Choose ALL that apply)",
        options: ["arr", "&arr[0]", "&arr", "arr + 0"],
        answer: [0, 1, 3],
        explanation: "`&arr` has type `int (*)[10]` (pointer to whole array), NOT `int *`.",
      },
      {
        id: "c-s14-q4", qType: "NAT", marks: 2, yearTag: "GATE Partial Initialization", syllabusTopic: "Zero-Fill Guarantee",
        question: "Given `int a[6] = {4, 9};`, what integer does `a[0] + a[3] + a[5]` equal?",
        answer: 4,
        explanation: "Providing fewer initializers sets remaining elements (`a[2]..a[5]`) to `0`. `4 + 0 + 0 = 4`.",
      },
      {
        id: "c-s14-q5", qType: "NAT", marks: 2, yearTag: "GATE Linear Search / Reverse", syllabusTopic: "Array Trace",
        question: "After running this reversal swap loop, what is `a[1] * 10 + a[4]`?",
        code: `int a[] = {2, 4, 6, 8, 10, 12};\nfor (int i = 0; i < 3; i++) {\n    int t = a[i]; a[i] = a[5 - i]; a[5 - i] = t;\n}`,
        answer: 104,
        explanation: "Reversed array = `{12, 10, 8, 6, 4, 2}`. `a[1] = 10`, `a[4] = 4` -> `10 * 10 + 4 = 104`.",
      },
    ],
  },
  // SET 15
  {
    title: C_SET_TITLES[14],
    subtitle: "2D/3D array row-major mapping, *(*(a+i)+j), and multi-D parameter syntax.",
    checklist: ["Module 5: 2D Arrays, Row-Major Address Formula & Parameters"],
    traps: ["Passing `int a[][4]` must specify inner column width `[4]`."],
    questions: [
      {
        id: "c-s15-q1", qType: "NAT", marks: 2, yearTag: "GATE 2D Dereference", syllabusTopic: "0[a][1] + *(*(a+1)+2)",
        question: "Given `int a[2][3] = {{1, 2, 3}, {4, 5, 6}};`, what integer prints for `*(*(a + 1) + 2) + 0[a][1]`?",
        answer: 8,
        explanation: "`a[1][2] = 6` + `a[0][1] = 2` = `8`.",
      },
      {
        id: "c-s15-q2", qType: "NAT", marks: 2, yearTag: "GATE Row-Major Formula", syllabusTopic: "Physical Byte Address",
        question: "Matrix `int M[10][8]` (`sizeof(int) = 4`) is stored row-major starting at base address `2000`. What is the byte address of `M[3][5]`?",
        answer: 2116,
        explanation: "Offset = `3 * 8 + 5 = 29` elements. Address = `2000 + 29 * 4 = 2000 + 116 = 2116`.",
      },
      {
        id: "c-s15-q3", qType: "MCQ", marks: 1, yearTag: "GATE 2D Parameter Passing", syllabusTopic: "Function Signature",
        question: "Which function parameter declaration is INVALID in C for receiving `int mat[3][4]`?",
        options: ["void f(int a[3][4])", "void f(int a[][4])", "void f(int (*a)[4])", "void f(int a[][])"],
        answer: 3,
        explanation: "In C multidimensional arrays, only the FIRST dimension may be omitted; all inner dimensions (`[4]`) are needed for stride calculation.",
      },
      {
        id: "c-s15-q4", qType: "NAT", marks: 2, yearTag: "GATE 2D Pointer Step", syllabusTopic: "(*(p+1))[0]",
        question: "Given `int m[2][3] = {{5, 10, 15}, {20, 25, 30}}; int (*p)[3] = m;`, what integer is `(*(p + 1))[0] + *(*p + 2)`?",
        answer: 35,
        explanation: "20 + 15 = 35.",
      },
      {
        id: "c-s15-q5", qType: "NAT", marks: 1, yearTag: "GATE 3D Array Size", syllabusTopic: "Total Bytes",
        question: "Assuming `short = 2 bytes`, what is `sizeof(a)` for `short a[2][3][4];` (in bytes)?",
        answer: 48,
        explanation: "2 * 3 * 4 * 2 bytes = 48 bytes.",
      },
    ],
  },
  // SET 16
  {
    title: C_SET_TITLES[15],
    subtitle: "Null-terminated strings, char* literal immutability, and string.h functions.",
    checklist: ["Module 5: Character Arrays vs String Literals, strlen/strcpy/strcmp"],
    traps: ["`strlen` counts up to first `'\\0'`, excluding `'\\0'`; `sizeof` counts all bytes including `'\\0'`!"],
    questions: [
      {
        id: "c-s16-q1", qType: "MCQ", marks: 2, yearTag: "GATE 2011 String Trick", syllabusTopic: "ASCII Arithmetic on Pointers",
        question: "What string is printed by `char c[] = \"GATE2027\"; char *p = c; printf(\"%s\", p + p[3] - p[1]);`?",
        options: ["2027", "E2027", "027", "ATE2027"],
        answer: 0,
        explanation: "p[3]='E' (69), p[1]='A' (65) -> p + 4 -> starts at index 4 (`'2'`) -> `2027`.",
      },
      {
        id: "c-s16-q2", qType: "NAT", marks: 1, yearTag: "GATE Embedded NUL", syllabusTopic: "sizeof vs strlen",
        question: "What integer prints for `char s[] = \"GATE\\0CS\"; printf(\"%zu\", sizeof(s) + strlen(s));`?",
        answer: 12,
        explanation: "`sizeof(s) = 8`, `strlen(s) = 4` -> `8 + 4 = 12`.",
      },
      {
        id: "c-s16-q3", qType: "MSQ", marks: 2, yearTag: "GATE String Literal MSQ", syllabusTopic: "char * vs char[]",
        question: "Which statements correctly compare `char s1[] = \"CS\";` and `char *s2 = \"CS\";`? (Choose ALL that apply)",
        options: [
          "Modifying `s1[0] = 'D';` is well-defined in ISO C.",
          "Modifying `s2[0] = 'D';` triggers Undefined Behavior (often SIGSEGV) because string literals live in read-only memory.",
          "On 64-bit platforms, `sizeof(s1)` is 3 while `sizeof(s2)` is 8.",
          "`s1 = \"IT\";` compiles validly in C.",
        ],
        answer: [0, 1, 2],
        explanation: "(D) is FALSE: an array name `s1` is NOT a modifiable lvalue (`s1 = ...` is a compile error); pointer `s2 = \"IT\";` is valid.",
      },
      {
        id: "c-s16-q4", qType: "MCQ", marks: 1, yearTag: "GATE strcmp Return", syllabusTopic: "Lexicographical Compare",
        question: "What is guaranteed about the return value of `strcmp(\"apple\", \"banana\")`?",
        options: ["Exactly 0", "A negative integer (< 0)", "A positive integer (> 0)", "10"],
        answer: 1,
        explanation: "`'a' < 'b'` so `strcmp` returns a negative integer (`< 0`).",
      },
      {
        id: "c-s16-q5", qType: "NAT", marks: 2, yearTag: "GATE Pointer String Length", syllabusTopic: "while (*p++) Trace",
        question: "What integer prints?",
        code: `char *p = "ABCDE";\nchar *q = p;\nwhile (*q) q++;\nprintf("%ld", (long)(q - p));`,
        answer: 5,
        explanation: "`q` advances to point at terminating `'\\0'` at index 5 -> `q - p = 5`.",
      },
    ],
  },
  // SET 17
  {
    title: C_SET_TITLES[16],
    subtitle: "Pointer arithmetic, (*p)[N] vs *p[N], double pointers (**pp), and *p++ vs (*p)++.",
    checklist: ["Module 6: Pointer Types, Scale Factor, Pointer-to-Pointer & Priority"],
    traps: ["`[]` binds tighter than `*` in declarations."],
    questions: [
      {
        id: "c-s17-q1", qType: "NAT", marks: 2, yearTag: "GATE Pointer Difference", syllabusTopic: "Element Distance",
        question: "Given `int arr[] = {10,20,30,40,50,60}; int *p1 = &arr[1], *p2 = arr + 5;`, what integer is `(long)(p2 - p1)`?",
        answer: 4,
        explanation: "Difference in array elements = 5 - 1 = 4.",
      },
      {
        id: "c-s17-q2", qType: "MCQ", marks: 2, yearTag: "GATE Dereference Precedence", syllabusTopic: "*p++ vs (*p)++",
        question: "Given `int a[] = {10, 20, 30}; int *p = a; int x = *p++; int y = (*p)++;`, what does `printf(\"%d %d %d\", x, y, a[1]);` print?",
        options: ["10 20 20", "10 20 21", "11 20 21", "20 20 21"],
        answer: 1,
        explanation: "`x = 10` (p moves to &a[1]); `y = 20` and `a[1]` increments to `21` -> `10 20 21`.",
      },
      {
        id: "c-s17-q3", qType: "MCQ", marks: 1, yearTag: "GATE Declaration", syllabusTopic: "int *p[3] vs int (*p)[3]",
        question: "Which statement accurately describes `int (*p)[3];` vs `int *q[3];`?",
        options: [
          "`p` is an array of 3 pointers; `q` is a pointer to an array of 3 ints",
          "`p` is a pointer to an array of 3 ints; `q` is an array of 3 int pointers",
          "Both declare identical types",
          "Both declare function pointers",
        ],
        answer: 1,
        explanation: "Parentheses in `(*p)` force `p` to be a pointer first; in `q[3]`, `[]` binds tighter making `q` an array of 3 pointers.",
      },
      {
        id: "c-s17-q4", qType: "NAT", marks: 2, yearTag: "GATE Double Pointer Mutate", syllabusTopic: "int **pp",
        question: "What integer is printed?",
        code: `int x = 10, y = 25;\nint *p = &x;\nint **pp = &p;\n*pp = &y;\n**pp += 5;\nprintf("%d", x + y);`,
        answer: 40,
        explanation: "`*pp = &y` redirects `p` to point at `y`. `**pp += 5` adds 5 to `y` (`y = 30`). `x` stays 10 -> `10 + 30 = 40`.",
      },
      {
        id: "c-s17-q5", qType: "MCQ", marks: 1, yearTag: "GATE Array of String Pointers", syllabusTopic: "char *a[] Trace",
        question: "Given `char *arr[] = {\"GATE\", \"CS\", \"2027\"};`, what does `printf(\"%c\", *(*(arr + 2) + 1));` print?",
        options: ["2", "0", "A", "S"],
        answer: 1,
        explanation: "`*(arr + 2)` = `\"2027\"`; adding 1 points to index 1 character `'0'`.",
      },
    ],
  },
  // SET 18
  {
    title: C_SET_TITLES[17],
    subtitle: "Function pointers, void* casting rules, malloc/calloc/realloc, and heap safety.",
    checklist: ["Module 6: Function Pointers, Generic void* & Dynamic Memory"],
    traps: ["You CANNOT dereference or do pointer arithmetic on `void *` directly in standard ISO C without casting!"],
    questions: [
      {
        id: "c-s18-q1", qType: "NAT", marks: 2, yearTag: "GATE Function Pointer Call", syllabusTopic: "int (*fp)(int)",
        question: "What integer prints when invoking the function pointer below?",
        code: `int sq(int n) { return n * n; }\nint main(void) {\n    int (*fp)(int) = sq;\n    printf("%d", fp(6) + (*fp)(3));\n    return 0;\n}`,
        answer: 45,
        explanation: "`fp(6) = 36`, `(*fp)(3) = 9`. `36 + 9 = 45`.",
      },
      {
        id: "c-s18-q2", qType: "MSQ", marks: 2, yearTag: "GATE Heap Allocation MSQ", syllabusTopic: "malloc / calloc / free",
        question: "Which statements about dynamic allocation in `<stdlib.h>` are TRUE? (Choose ALL that apply)",
        options: [
          "`calloc` zeroes allocated bytes; `malloc` leaves uninitialized contents.",
          "`free(NULL);` is safe and performs no operation in ISO C.",
          "Calling `realloc(ptr, new_size)` can relocate the block to a new address, invalidating old pointers to the block.",
          "`void *` can be dereferenced directly without casting (`*vptr`).",
        ],
        answer: [0, 1, 2],
        explanation: "(D) is FALSE: ISO C forbids dereferencing `void *` directly.",
      },
      {
        id: "c-s18-q3", qType: "MCQ", marks: 1, yearTag: "GATE Dangling Pointer Bug", syllabusTopic: "Returning Local Stack Address",
        question: "Why is returning `&x` from `int* bad(void) { int x = 10; return &x; }` dangerous?",
        options: [
          "`x` cannot have its address taken",
          "`x` lives in the stack frame that is destroyed upon return, creating a dangling pointer",
          "`malloc` must be called inside `main` only",
          "`int*` cannot store addresses of `int`",
        ],
        answer: 1,
        explanation: "Automatic local variable `x` goes out of lifetime when `bad()` returns; dereferencing `&x` causes Undefined Behavior.",
      },
      {
        id: "c-s18-q4", qType: "MCQ", marks: 1, yearTag: "GATE Function Pointer Type", syllabusTopic: "Declaration Parsing",
        question: "What does `int (*fn)(int, int);` declare?",
        options: [
          "Function returning int*",
          "Pointer to a function taking two ints and returning int",
          "Array of 2 ints",
          "Struct pointer",
        ],
        answer: 1,
        explanation: "Parentheses bind `*` to `fn` -> function pointer.",
      },
      {
        id: "c-s18-q5", qType: "NAT", marks: 2, yearTag: "GATE Dynamic 1D Allocation", syllabusTopic: "malloc Indexing",
        question: "If `int *p = (int *)malloc(4 * sizeof(int));` holds `{2, 4, 6, 8}`, what is `*(p + 2) * p[1]`?",
        answer: 24,
        explanation: "`p[2] = 6` and `p[1] = 4` -> `6 * 4 = 24`.",
      },
    ],
  },
  // SET 19
  {
    title: C_SET_TITLES[18],
    subtitle: "Struct padding & alignment optimization, bit-fields, and typedef declarations.",
    checklist: ["Module 7: Structure Memory Padding, Greedy Alignment & Bit-Fields"],
    traps: ["Natural alignment pads EACH member AND rounds total struct size up to max member alignment!"],
    questions: [
      {
        id: "c-s19-q1", qType: "NAT", marks: 2, yearTag: "GATE Natural Alignment", syllabusTopic: "Struct Padding",
        question: "With 64-bit natural alignment (`char=1`, `double=8`), what does `sizeof(struct Data)` equal (bytes)?",
        code: `struct Data { char a; double b; char c; };`,
        answer: 24,
        explanation: "`a` at 0 + 7 pad + `b` at 8..15 + `c` at 16 + 7 tail pad = 24 bytes.",
      },
      {
        id: "c-s19-q2", qType: "NAT", marks: 2, yearTag: "GATE Reordered Struct Size", syllabusTopic: "Minimal Padding",
        question: "Now reorder fields of `struct DataOpt { double b; char a; char c; };`. What is `sizeof(struct DataOpt)` (bytes)?",
        answer: 16,
        explanation: "`double b` (0..7), `char a` (8), `char c` (9), plus 6 tail padding bytes to reach next multiple of 8 = `16` bytes!",
      },
      {
        id: "c-s19-q3", qType: "MSQ", marks: 2, yearTag: "GATE Struct Operations MSQ", syllabusTopic: "Allowed Struct Ops",
        question: "Which operations are VALID in ISO C for `struct Point s1, s2;`? (Choose ALL that apply)",
        options: ["s1 = s2;", "s1 == s2", "Passing s1 by value", "Returning a struct by value"],
        answer: [0, 2, 3],
        explanation: "`==` on structs is forbidden in C because padding bytes are indeterminate.",
      },
      {
        id: "c-s19-q4", qType: "MCQ", marks: 1, yearTag: "GATE Arrow vs Dot", syllabusTopic: "Pointer to Struct Precedence",
        question: "Given `struct Node { int v; int *p; } *ptr;` pointing to `{5, &z}` (`z=10`), what does `++*ptr->p` evaluate to?",
        options: ["6", "10", "11", "Compile Error"],
        answer: 2,
        explanation: "`ptr->p` evaluates first (`&z`), then `++(*(ptr->p))` increments `z` from `10` to `11`.",
      },
      {
        id: "c-s19-q5", qType: "MCQ", marks: 1, yearTag: "GATE Bit-Field Restriction", syllabusTopic: "Address of Bit-Field",
        question: "Why does `&flag.bit` fail to compile when `bit` is a struct bit-field (`unsigned int bit : 1;`)?",
        options: [
          "Bit-fields can be fractional byte widths and are NOT byte-addressable in C",
          "Bit-fields must always be signed",
          "Structs do not allow `&` on any field",
          "`unsigned` cannot be used in bit-fields",
        ],
        answer: 0,
        explanation: "Pointers in C only address whole bytes, so taking `&` of a bit-field is strictly illegal.",
      },
    ],
  },
  // SET 20
  {
    title: C_SET_TITLES[19],
    subtitle: "Unions, enums, self-referential struct declarations, and mixed C final GATE drill.",
    checklist: ["Module 7: Unions, Enumerations & Full C Programming Final Verification"],
    traps: ["Union size = largest member; Self-referential structs MUST use pointers (`struct Node *next`), never direct value members."],
    questions: [
      {
        id: "c-s20-q1", qType: "NAT", marks: 2, yearTag: "GATE Classic Struct+Union", syllabusTopic: "Unpadded Size Calculation",
        question: "Assume `short = 2B`, `float = 4B`, `long = 8B`. Ignoring alignment restrictions, how many bytes does `t` require?",
        code: `struct {\n    short s[5];\n    union { float y; long z; } u;\n} t;`,
        answer: 18,
        explanation: "10 + max(4, 8) = 18 bytes.",
      },
      {
        id: "c-s20-q2", qType: "MCQ", marks: 1, yearTag: "GATE Enum Values", syllabusTopic: "Implicit Auto-Increment",
        question: "Given `enum Mode { IDLE = 4, BUSY, ERR = 10, STOP };`, what does `printf(\"%d %d\", BUSY, STOP);` print?",
        options: ["1 4", "5 11", "4 10", "5 6"],
        answer: 1,
        explanation: "BUSY = 4 + 1 = 5; STOP = 10 + 1 = 11 -> `5 11`.",
      },
      {
        id: "c-s20-q3", qType: "MCQ", marks: 1, yearTag: "GATE 2000 Array of Node Ptrs", syllabusTopic: "Declaration Parsing",
        question: "What does `struct node *s[10];` declare?",
        options: [
          "Pointer to an array of 10 `struct node` items",
          "Array of 10 pointers to `struct node`",
          "Array of 10 `struct node` values",
          "Syntax error",
        ],
        answer: 1,
        explanation: "`[]` precedes `*` -> array of 10 `struct node *` pointers.",
      },
      {
        id: "c-s20-q4", qType: "NAT", marks: 2, yearTag: "GATE Struct Pass by Pointer", syllabusTopic: "typedef & swap",
        question: "What integer prints?",
        code: `typedef struct { int a, b; } Pair;\nvoid flip(Pair *p) { int t = p->a; p->a = p->b; p->b = t; }\nint main(void) {\n    Pair x = {14, 29};\n    flip(&x);\n    printf("%d", x.a * 2 + x.b);\n    return 0;\n}`,
        answer: 72,
        explanation: "`flip(&x)` swaps to `{29, 14}` -> `29 * 2 + 14 = 72`.",
      },
      {
        id: "c-s20-q5", qType: "MCQ", marks: 1, yearTag: "GATE Self-Referential Struct", syllabusTopic: "Incomplete Type",
        question: "Which member makes `struct Node { int data; ... };` valid for building a linked list?",
        options: ["struct Node next;", "struct Node *next;", "Node next;", "static Node next;"],
        answer: 1,
        explanation: "Only a pointer `struct Node *next;` has known fixed size while `struct Node` is still being defined.",
      },
    ],
  },
];
