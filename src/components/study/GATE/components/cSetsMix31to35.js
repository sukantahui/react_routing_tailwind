// GATE CSE C Programming Question Sets: Sets 31 to 35 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const C_SETS_31_TO_35 = [
  // =========================================================================
  // SET 31: Mixed All-Topics C Practice XI
  // =========================================================================
  {
    setIndex: 30,
    title: "Set 31: Mixed All-Topics C Practice XI (Pointers, Macros, Recursion, Bitwise, Unions)",
    subtitle: "Full-syllabus GATE C mix covering stringification `#` and token-pasting `##`, bitwise clear/extract, nested switch-for, pointer aliasing, static recursion & struct offset padding.",
    checklist: [
      "Preprocessor token-pasting `##` & macro safety with `do { ... } while(0)`",
      "Mixed loop counters, ternary nesting & recursive depth tracking",
      "Pointer arrays vs row pointers, malloc/free & struct/union packing",
    ],
    traps: [
      "`unsigned int x = 1; int y = -1;` in `x + y` converts `y` to `UINT_MAX`, NOT signed arithmetic!",
      "In a 2D array parameter, `void f(int a[][4])` is valid (`only the FIRST dimension may be omitted!`), whereas `void f(int a[][])` fails to compile!",
    ],
    questions: [
      {
        id: "c-s31-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Macro Token Pasting ##",
        syllabusTopic: "Preprocessor ## Operator",
        question: "Given `#define JOIN(a, b) a##b`, what does `int x = JOIN(gate, 27);` preprocess into?",
        options: [
          "`int x = \"gate27\";`",
          "`int x = gate + 27;`",
          "`int x = gate27;`",
          "Compile-time syntax error"
        ],
        answer: 2,
        explanation: "The `##` token-pasting preprocessor operator concatenates two tokens into the single identifier `gate27` (`#a` stringifies, `a##b` pastes tokens)."
      },
      {
        id: "c-s31-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Arithmetic + Bitwise + Logical Mix",
        syllabusTopic: "Operator Precedence",
        question: "What integer output is printed by this expression?",
        code: `#include <stdio.h>
int main(void) {
    int a = 12, b = 5, c = 2;
    int r = (a & b) + (a | c) - (b >> 1);
    printf("%d", r);
    return 0;
}`,
        answer: 16,
        explanation: "`12 = 1100`, `5 = 0101`, `2 = 0010`. `12 & 5 = 0100 = 4`. `12 | 2 = 1110 = 14`. `5 >> 1 = 2`. Result `4 + 14 - 2 = 16`."
      },
      {
        id: "c-s31-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · While Loop Post-Increment Condition",
        syllabusTopic: "Loop Tracing & Edge Conditions",
        question: "What integer output is printed by this `while` loop (`careful with trailing post-increment on exit!`)?",
        code: `#include <stdio.h>
int main(void) {
    int x = 0, sum = 0;
    while (x++ < 4) {
        sum += x;
    }
    printf("%d", sum * 10 + x);
    return 0;
}`,
        answer: 105,
        explanation: "Start `x=0`: `0<4` (True, `x` becomes `1`) -> `sum += 1`. `1<4` (True, `x=2`) -> `sum += 2`. `2<4` (True, `x=3`) -> `sum += 3`. `3<4` (True, `x=4`) -> `sum += 4`. `4<4` (False, `x` STILL increments to `5`!). `sum = 10`, `x = 5` -> `10 * 10 + 5 = 105`."
      },
      {
        id: "c-s31-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · 2D Array Parameter Syntax",
        syllabusTopic: "Passing Multi-Dimensional Arrays",
        question: "Which function header is **INVALID** in ISO C for receiving `int mat[3][5]`?",
        options: [
          "`void fn(int m[3][5])`",
          "`void fn(int m[][5])`",
          "`void fn(int (*m)[5])`",
          "`void fn(int m[][])`"
        ],
        answer: 3,
        explanation: "To compute pointer stride `m + i` (`i * 5 * sizeof(int)`), the compiler MUST know all dimensions except the outermost first bound. `int m[][]` leaves the stride unknown and fails compilation."
      },
      {
        id: "c-s31-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Counter Recursive Alternation",
        syllabusTopic: "Static Variable & Recursion",
        question: "What integer output is printed by `solve(3)`?",
        code: `#include <stdio.h>
int solve(int n) {
    static int mul = 1;
    if (n == 0) return mul;
    mul *= 2;
    int r = solve(n - 1);
    return r + n;
}
int main(void) { printf("%d", solve(3)); return 0; }`,
        answer: 14,
        explanation: "Three calls (`n=3, 2, 1`) double `mul` three times: `1 -> 2 -> 4 -> 8`. Base `solve(0)` returns `8`. Unwinding adds `1 + 2 + 3`: `8 + 1 + 2 + 3 = 14`."
      },
      {
        id: "c-s31-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Substring Search",
        syllabusTopic: "Strings & Pointer Offsets",
        question: "What integer is printed by `printf(\"%td\", q - s);`?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[] = "data_structures";
    char *q = strstr(s, "ruct");
    printf("%td", q - s);
    return 0;
}`,
        answer: 7,
        explanation: "Indices in `\"data_structures\"`: `d(0)a(1)t(2)a(3)_(4)s(5)t(6)r(7)u(8)c(9)t(10)`. `strstr` finds `\"ruct\"` starting at index `7`, so `q - s = 7`."
      },
      {
        id: "c-s31-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointers Array Assignment Trap",
        syllabusTopic: "char * vs char[] Modification",
        question: "Consider `char a[] = \"CAT\"; char b[] = \"DOG\"; char *p = a;`. What happens after executing `*p = 'B'; p = b; *p = 'F';`?",
        options: [
          "`a` is `\"BAT\"`, `b` is `\"FOG\"`",
          "`a` is `\"FOG\"`, `b` is `\"DOG\"`",
          "`a` is `\"CAT\"`, `b` is `\"FOG\"`",
          "Undefined behavior writing to read-only memory"
        ],
        answer: 0,
        explanation: "Both `a` and `b` are writable stack `char[]` arrays. `*p = 'B'` mutates `a[0]` (`\"BAT\"`). Reassigning `p = b` points `p` to `b[0]`, and `*p = 'F'` mutates `b` to `\"FOG\"`."
      },
      {
        id: "c-s31-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic Array Stride Subtraction",
        syllabusTopic: "Pointer Difference & Indexing",
        question: "What integer output is printed here (`sizeof(int) = 4`)?",
        code: `#include <stdio.h>
int main(void) {
    int a[6] = {10, 20, 30, 40, 50, 60};
    int *p = a + 1;
    int *q = a + 5;
    printf("%td", (q - p) * 10 + *(q - 2));
    return 0;
}`,
        answer: 80,
        explanation: "`q - p = (a + 5) - (a + 1) = 4` elements. `*(q - 2) = a[3] = 40`. Output `4 * 10 + 40 = 80`."
      },
      {
        id: "c-s31-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding With 8-Byte Member in Middle",
        syllabusTopic: "Struct Alignment",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `long long = 8B` (`natural alignment`). Find `sizeof(struct Frame)`.",
        code: `struct Frame {
    short id;
    long long ts;
    int len;
    char flag;
};`,
        answer: 24,
        explanation: "`id` (`0..1`) + `6B` pad (`2..7`) -> `ts` (`8..15`) -> `len` (`16..19`) -> `flag` (`20`) + `3B` tail pad (`21..23`) to align to `8B` = `24` bytes."
      },
      {
        id: "c-s31-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Allocation & Pointers MSQ",
        syllabusTopic: "Heap Allocation & void*",
        question: "Which statements are **TRUE** in ISO C99/C11? (Choose ALL that apply)",
        options: [
          "Typecasting the return value of `malloc` (e.g., `(int *)malloc(...)`) is OPTIONAL in C because `void*` converts implicitly to any object pointer.",
          "`free(NULL)` causes no runtime error and safely does nothing.",
          "`sizeof(*p)` inside `p = malloc(n * sizeof(*p));` safely reflects the target type size even if `p`'s type changes later.",
          "Calling `free(&arr[2])` safely frees only the suffix starting at index 2 of a `malloc`'d block."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are best-practice ISO C rules. (D) is false: `free()` MUST receive the exact base pointer returned by `malloc`/`calloc`/`realloc` (or `NULL`); passing an interior pointer triggers **Undefined Behavior**."
      },
      {
        id: "c-s31-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Sum Split",
        syllabusTopic: "Divide-and-Conquer Trace",
        question: "What integer output is printed by `f(a, 5)`?",
        code: `#include <stdio.h>
int f(int a[], int n) {
    if (n <= 0) return 0;
    return f(a + 1, n - 1) + ((a[0] > 5) ? a[0] : 0);
}
int main(void) {
    int a[] = {3, 8, 2, 11, 5};
    printf("%d", f(a, 5));
    return 0;
}`,
        answer: 19,
        explanation: "Adds elements strictly greater than `5`: `8 + 11 = 19`."
      },
      {
        id: "c-s31-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Enum Underlying Size & Arithmetic",
        syllabusTopic: "Enums in C",
        question: "Which statement about C `enum` constants (`enum State { LOW = 2, MED, HIGH = 7 };`) is **TRUE**?",
        options: [
          "Enumeration constants CANNOT be used in `switch` `case` labels",
          "Assigning `enum State s = 99;` always causes a compile-time error in C",
          "Enumeration constants (`LOW`, `MED`, `HIGH`) are integer constants (`type int`), valid as array bounds and `case` labels",
          "`MED` takes value `4`"
        ],
        answer: 2,
        explanation: "In C (unlike strict C++ enums), `enum` constants have type `int`, increment by 1 (`MED = 3`), and are valid integral constant expressions for `case` labels and array sizes."
      },
      {
        id: "c-s31-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Switch + While Counter",
        syllabusTopic: "Control Flow Simulation",
        question: "What integer output is printed by this state-machine loop?",
        code: `#include <stdio.h>
int main(void) {
    int st = 0, x = 0;
    for (int i = 0; i < 4; i++) {
        switch (st) {
            case 0: x += 2; st = 1; break;
            case 1: x += 5; st = 2; break;
            case 2: x -= 1; st = 0; break;
        }
    }
    printf("%d", x);
    return 0;
}`,
        answer: 8,
        explanation: "`i=0` (`st=0 -> x=2, st=1`); `i=1` (`st=1 -> x=7, st=2`); `i=2` (`st=2 -> x=6, st=0`); `i=3` (`st=0 -> x=8, st=1`). Final `x = 8`."
      },
      {
        id: "c-s31-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Chained Pipeline",
        syllabusTopic: "Function Pointers",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int f1(int x) { return x * 2; }
int f2(int x) { return x + 3; }
int (*choose(int k))(int) { return (k % 2 == 0) ? f1 : f2; }
int main(void) {
    int a = choose(2)(5);
    int b = choose(3)(a);
    printf("%d", b);
    return 0;
}`,
        answer: 13,
        explanation: "`choose(2)` returns `f1`, so `a = f1(5) = 10`. `choose(3)` returns `f2`, so `b = f2(10) = 10 + 3 = 13`."
      },
      {
        id: "c-s31-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Assignment & const Pointer to const int",
        syllabusTopic: "const Qualifiers",
        question: "What does `const int * const ptr = &x;` restrict?",
        options: [
          "Can change `*ptr`, cannot change `ptr`",
          "Can change `ptr`, cannot change `*ptr`",
          "NEITHER `ptr` NOR `*ptr` can be modified through `ptr`",
          "Both `ptr` and `*ptr` remain mutable"
        ],
        answer: 2,
        explanation: "Right-to-left: `ptr` is a `const` pointer (`ptr` immutable) to `const int` (`*ptr` immutable via `ptr`)."
      },
      {
        id: "c-s31-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Jagged vs Flat Column Sum",
        syllabusTopic: "Double Pointer Array Trace",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int r0[] = {4, 8, 12};
    int r1[] = {5, 10, 15};
    int *rows[2] = {r0, r1};
    int **pp = rows;
    printf("%d", *(*(pp + 1) + 2) - *(*pp + 1));
    return 0;
}`,
        answer: 7,
        explanation: "`*(*(pp + 1) + 2) = rows[1][2] = 15`. `*(*pp + 1) = rows[0][1] = 8`. Difference `15 - 8 = 7`."
      },
      {
        id: "c-s31-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union Size With Array & Double",
        syllabusTopic: "Union Size & Tail Alignment",
        question: "Assume `char = 1B`, `double = 8B` (`8`-byte aligned). What is `sizeof(union Blob)`?",
        code: `union Blob {
    char raw[19];
    double val;
};`,
        answer: 24,
        explanation: "Largest member `raw[19]` requires `19` bytes, and union alignment equals `max(1, 8) = 8`. Rounding `19` up to the next multiple of `8` gives `24` bytes."
      },
      {
        id: "c-s31-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Static Scoping Block Return",
        syllabusTopic: "Global vs Local Lifetime",
        question: "What value is returned by `g()` on the **2nd call**?",
        code: `int a = 1;
int g(void) {
    static int a = 10;
    return ++a;
}`,
        options: [
          "`2`",
          "`11`",
          "`12`",
          "`10`"
        ],
        answer: 2,
        explanation: "Local `static int a = 10` shadows global `a = 1`. Call 1 increments static `a` to `11` (`returns 11`). Call 2 increments it to `12` (`returns 12`)."
      },
      {
        id: "c-s31-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential List Value Shift",
        syllabusTopic: "Linked Node Pointers",
        question: "What integer output is printed after pointer update?",
        code: `#include <stdio.h>
struct N { int x; struct N *p; };
int main(void) {
    struct N a = {2, NULL}, b = {6, NULL}, c = {9, NULL};
    a.p = &b; b.p = &c;
    struct N *t = &a;
    while (t->p != NULL) {
        t->x += t->p->x;
        t = t->p;
    }
    printf("%d", a.x + b.x + c.x);
    return 0;
}`,
        answer: 32,
        explanation: "Step 1 (`t=&a`): `a.x` becomes `2 + 6 = 8`, `t = &b`. Step 2 (`t=&b`): `b.x` becomes `6 + 9 = 15`, `t = &c`. At `&c`, `t->p == NULL` stops (`c.x = 9`). Total `8 + 15 + 9 = 32`."
      },
      {
        id: "c-s31-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · printf Return Plus Ternary Chain",
        syllabusTopic: "stdio & Operator Evaluation",
        question: "What integer output is printed by this `main()` (`note: first printf prints 2 digits`)?",
        code: `#include <stdio.h>
int main(void) {
    int k = printf("42");
    int m = (k > 1) ? (k + 10) : (k + 20);
    printf("%d", m);
    return 0;
}`,
        answer: 4212,
        explanation: "`printf(\"42\")` prints `42` and returns `k = 2`. Since `2 > 1`, `m = 2 + 10 = 12`, then `printf(\"%d\", 12)` prints `12`. Output `4212`."
      }
    ]
  },

  // =========================================================================
  // SET 32: Mixed All-Topics C Practice XII
  // =========================================================================
  {
    setIndex: 31,
    title: "Set 32: Mixed All-Topics C Practice XII (Bitwise, Recursion, Array Decay, Structs)",
    subtitle: "Full-syllabus GATE C mix covering logical XOR simulation, recursive Hanoi/Fibonacci calls, array-to-pointer decay in sizeof/address-of, union endian masks & calloc zero grids.",
    checklist: [
      "Integer vs pointer promotion, shift masks & short-circuit logic",
      "Recursive static persistence & call tree counts",
      "Dynamic 2D arrays, function pointer tables & struct bit-field packing",
    ],
    traps: [
      "A `switch` statement evaluates its controlling expression ONCE, and jumps cleanly to the matching `case` — variable declarations immediately after a `case:` label without `{ ... }` block are syntax errors in C89/C17 (fixed only in C23)!",
      "`char *p = \"abc\";` cannot safely be passed to `strrev`/`strupr`/in-place reversal!",
    ],
    questions: [
      {
        id: "c-s32-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Bitwise Swap Verification",
        syllabusTopic: "Bit Manipulation",
        question: "After running `int a = 13, b = 29; a ^= b; b ^= a; a ^= b;`, what integer is printed by `printf(\"%d\", a * 100 + b);`?",
        answer: 2913,
        explanation: "Because `&a != &b` (distinct variables), the XOR swap exchanges `a` and `b` without temporary storage: `a = 29, b = 13` -> `2913`."
      },
      {
        id: "c-s32-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · XOR Swap Aliasing Self-Zero Bug",
        syllabusTopic: "Pointer Aliasing Pitfall",
        question: "What happens if `void xor_swap(int *x, int *y) { *x ^= *y; *y ^= *x; *x ^= *y; }` is accidentally called with `xor_swap(&a, &a);` (`where a = 42`)?",
        options: [
          "`a` stays `42`",
          "`a` becomes `84`",
          "`a` is overwritten with **`0`** on the very first line!",
          "Compile error"
        ],
        answer: 2,
        explanation: "Since `x == y == &a`, `*x ^= *y` performs `a ^= a`, zeroing `a` to `0`, and subsequent XORs keep `0` (`so always guard if (x != y)`!)."
      },
      {
        id: "c-s32-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Step Divisibility Break",
        syllabusTopic: "While & Modulo Tracing",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 28, steps = 0;
    while (a < b) {
        a += 4;
        b -= 3;
        steps++;
    }
    printf("%d", steps * 10 + a);
    return 0;
}`,
        answer: 59,
        explanation: "Step 1: `a=7, b=25`. Step 2: `a=11, b=22`. Step 3: `a=15, b=19`. Step 4: `a=19, b=16` (`19 < 16` False -> stop). With `steps = 4` and `a = 19`, `4 * 10 + 19 = 59`."
      },
      {
        id: "c-s32-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Base Case + Post-Accumulate",
        syllabusTopic: "Recursion Stack Trace",
        question: "What integer is printed by `calc(4)`?",
        code: `#include <stdio.h>
int calc(int n) {
    if (n <= 1) return 2;
    if (n % 2 == 0) return calc(n - 1) + n;
    return calc(n - 2) * 2;
}
int main(void) { printf("%d", calc(4)); return 0; }`,
        answer: 8,
        explanation: "`calc(4)` (even) = `calc(3) + 4`. `calc(3)` (odd) = `calc(1) * 2`. `calc(1) = 2`. Hence `calc(3) = 2 * 2 = 4`, and `calc(4) = 4 + 4 = 8`."
      },
      {
        id: "c-s32-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Counter Reset Check",
        syllabusTopic: "Static Storage in Recursion",
        question: "What integer output is printed by `main()`?",
        code: `#include <stdio.h>
int h(int n) {
    static int c = 0;
    c++;
    if (n <= 1) return c;
    return h(n - 1) + h(n - 2);
}
int main(void) { printf("%d", h(3)); return 0; }`,
        answer: 12,
        explanation: "Count visits tracking `c`: `h(3)` (`c=1`) calls `h(2)` (`c=2`) -> `h(1)` (`c=3`, returns `3`) + `h(0)` (`c=4`, returns `4`), so `h(2) = 7`. Next `h(3)` calls `h(1)` (`c=5`, returns `5`). Total `h(3) = 7 + 5 = 12`."
      },
      {
        id: "c-s32-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic Type Conversion",
        syllabusTopic: "Pointer Math Scaling",
        question: "If `double *p = (double *)0x1000;` (`sizeof(double) = 8`) and `p += 3;`, what address does `p` hold?",
        options: [
          "`0x1003`",
          "`0x100C`",
          "`0x1018` (`0x1000 + 24`)",
          "`0x1024`"
        ],
        answer: 2,
        explanation: "Adding `3` adds `3 * sizeof(double) = 24` bytes (`0x18` in hex), giving `0x1018`."
      },
      {
        id: "c-s32-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · In-Place String Filter & Compact",
        syllabusTopic: "Two-Pointer String Compaction",
        question: "What integer output is printed after compacting digits out of `s`?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[] = "g1a2t3e4";
    int w = 0;
    for (int r = 0; s[r]; r++)
        if (s[r] < '0' || s[r] > '9') s[w++] = s[r];
    s[w] = '\\0';
    printf("%zu", strlen(s) * 10 + (s[2] - 'a'));
    return 0;
}`,
        answer: 59,
        explanation: "Compacts to `\"gate\"` (`strlen = 4`). Since `s[2] = 't'` and `'t' - 'a' = 19`, output is `4 * 10 + 19 = 59`."
      },
      {
        id: "c-s32-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Passing Pointer Indexing",
        syllabusTopic: "2D Array Memory Order",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[2][3] = {{5, 10, 15}, {20, 25, 30}};
    int *p = a[1];
    printf("%d", p[-1] + *(a[0] + 1) + p[2]);
    return 0;
}`,
        answer: 55,
        explanation: "`p = a[1]` points to `20`. `p[-1]` steps back 1 int to `a[0][2] = 15` (`contiguous row-major layout!`). `*(a[0] + 1) = 10`, and `p[2] = 30`. Sum `15 + 10 + 30 = 55`."
      },
      {
        id: "c-s32-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointers & Callbacks MSQ",
        syllabusTopic: "Function Pointer Semantics",
        question: "Which statements about function pointers in C are **TRUE**? (Choose ALL that apply)",
        options: [
          "Both `fp(5)` and `(*fp)(5)` are valid syntax to invoke function pointer `fp`.",
          "Both `fp = func;` and `fp = &func;` assign the address of `func` to `fp`.",
          "Pointer arithmetic like `fp + 1` is standardized portable ISO C.",
          "A `qsort()` comparator takes `const void *` parameters."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are standard ISO C rules. (C) is false: function pointers CANNOT undergo pointer arithmetic (`no object size`)."
      },
      {
        id: "c-s32-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Bit-Field Boundary Check",
        syllabusTopic: "Bit-Field Alignment Unit",
        question: "Assuming `sizeof(unsigned int) = 4` (`32` bits), what is `sizeof(struct Reg)`?",
        code: `struct Reg {
    unsigned int a : 20;
    unsigned int b : 15;
    unsigned int c : 10;
};`,
        answer: 8,
        explanation: "`a` uses 20 bits of unit 1. `b` (15 bits) overflows unit 1 (`20 + 15 = 35 > 32`) so `b` starts unit 2. `c` (10 bits) fits inside unit 2 (`15 + 10 = 25 <= 32`). Total = `2` 4-byte units = `8` bytes."
      },
      {
        id: "c-s32-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Scope & Forward Function Declaration",
        syllabusTopic: "Implicit Declaration Removal in C99",
        question: "In C99 and C11, what happens if a function `foo(5)` is called BEFORE any declaration or prototype is visible in the file?",
        options: [
          "Automatically defaults to returning `double`",
          "Invalid / constraint violation in C99+ (`implicit function declaration removed from C99`)",
          "Linker searches `malloc` automatically",
          "Treated identically to a macro"
        ],
        answer: 1,
        explanation: "While legacy C89 assumed implicit `int` return, ISO C99 removed implicit function declarations (`a visible prototype/declaration is required`)."
      },
      {
        id: "c-s32-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer to Array Parameter Modification",
        syllabusTopic: "Pointers & Function Parameters",
        question: "What integer output is printed by this function trace?",
        code: `#include <stdio.h>
void tweak(int *a, int *b) {
    *a = *a + *b;
    *b = *a - *b;
    *a = *a - *b;
}
int main(void) {
    int arr[] = {10, 20, 30};
    tweak(&arr[0], &arr[2]);
    printf("%d", arr[0] * 10 + arr[1] + arr[2]);
    return 0;
}`,
        answer: 330,
        explanation: "`tweak` swaps `arr[0]` and `arr[2]` arithmetic-style: `arr = {30, 20, 10}`. `30 * 10 + 20 + 10 = 330`."
      },
      {
        id: "c-s32-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Shift Left + Complement Negative",
        syllabusTopic: "Two's Complement Unary ~",
        question: "In standard two's complement representation (`32-bit int`), what signed `int` value does `printf(\"%d\", ~5 + (~(-4)));` print?",
        answer: -3,
        explanation: "In two's complement, `~n = -(n + 1)`. So `~5 = -6` and `~(-4) = -(-4 + 1) = +3`. Sum `-6 + 3 = -3`."
      },
      {
        id: "c-s32-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Global Variable Linkage & Multiple Definitions",
        syllabusTopic: "extern vs static Globals",
        question: "File `f1.c` defines `int x = 5;` and file `f2.c` defines `int x = 10;` (`both non-static at file scope`). What happens when `f1.c` and `f2.c` are compiled and linked together?",
        options: [
          "Works cleanly; `f2.c` overrides `f1.c`",
          "Preprocessor error",
          "Linker fails with **multiple definition of `x`**",
          "Compiler silently converts one to `static`"
        ],
        answer: 2,
        explanation: "Non-static file-scope definitions with initializers generate strong external symbols; linking two translation units defining `x` causes a linker multiple-definition error."
      },
      {
        id: "c-s32-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Complexity Exact Operations",
        syllabusTopic: "Step Counting in Nested Loops",
        question: "How many times does `c++` execute (`exact integer count`)?",
        code: `int c = 0;
for (int i = 0; i < 6; i++)
    for (int j = 0; j < 6; j++)
        if ((i + j) % 3 == 0) c++;`,
        answer: 12,
        explanation: "Out of `36` pairs `(i, j)` in `0..5 x 0..5`, each `i` maps `j in {0..5}` (`6` values covering `2` elements per mod-3 residue class) to exact `2` matches where `(i + j) % 3 == 0`. Total `6 * 2 = 12`."
      },
      {
        id: "c-s32-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union Mixed Sizes & Struct Padding",
        syllabusTopic: "Struct Inside Union",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B` (`natural alignment`). What is `sizeof(struct Record)`?",
        code: `struct Record {
    char tag;
    union {
        short s;
        char c[5];
    } data;
    int code;
};`,
        answer: 12,
        explanation: "`union data` has max size `5B` rounded up to max member alignment (`short = 2`) = `6B` (`alignment 2`). Inside `Record`: `tag` (`0`) + `1B` pad (`1`) -> `data` (`2..7`) -> `code` (`8..11`). Total = `12` bytes."
      },
      {
        id: "c-s32-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Return Traps",
        syllabusTopic: "Lifetime of String Literals vs Local Arrays",
        question: "Compare `const char *f1(void) { return \"GATE\"; }` and `char *f2(void) { char s[] = \"GATE\"; return s; }`. Which is **SAFE** to read via `printf(\"%s\", ...)` in the caller?",
        options: [
          "Both `f1()` and `f2()`",
          "`f1()` ONLY (`string literal has static lifetime`); `f2()` returns a dangling stack pointer",
          "`f2()` ONLY",
          "Neither `f1()` nor `f2()`"
        ],
        answer: 1,
        explanation: "String literals reside in static read-only storage for the whole program run, making `f1()` safe. `char s[]` in `f2()` is an automatic stack array destroyed upon return."
      },
      {
        id: "c-s32-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Array Pointer & Dereference Level Puzzle",
        syllabusTopic: "Three-Level Indirection",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a = 7, b = 13;
    int *p1 = &a, *p2 = &b;
    int **pp = &p1;
    *pp = p2;
    *p1 += 5;
    printf("%d", a + b);
    return 0;
}`,
        answer: 25,
        explanation: "`*pp = p2` changes `p1` so `p1` now points to `b` (`*p1` reads/writes `b`!). Then `*p1 += 5` updates `b` from `13` to `18`, leaving `a = 7`. Sum `7 + 18 = 25`."
      },
      {
        id: "c-s32-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Ternary + Short-Circuit Increment",
        syllabusTopic: "Logical Short-Circuit",
        question: "What integer is printed by this snippet?",
        code: `#include <stdio.h>
int main(void) {
    int x = 2, y = 3, z = 4;
    int t = (x == 2 || ++y) ? (z *= 2) : (y *= 2);
    printf("%d", x + y + z + t);
    return 0;
}`,
        answer: 21,
        explanation: "`x == 2` is True -> `||` short-circuits skipping `++y` (`y = 3`). Ternary executes `z *= 2` (`z = 8`, `t = 8`). Final: `2 + 3 + 8 + 8 = 21`."
      },
      {
        id: "c-s32-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Typedef, Struct & Enum Compatibility",
        syllabusTopic: "C Type System Rules",
        question: "Which statements are **TRUE** in ISO C? (Choose ALL that apply)",
        options: [
          "Two structs with identical member types declared as separate tags `struct A {int x;}; struct B {int x;};` are **distinct incompatible types**.",
          "A `struct` CAN contain a `union` as a member, and a `union` CAN contain a `struct`.",
          "Two struct variables of the SAME type `s1` and `s2` can be assigned directly with `s1 = s2;` (`copies all members`).",
          "Two struct variables `s1` and `s2` of the same type can be compared directly with `if (s1 == s2)`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard ISO C rules (nominal typing, arbitrary struct/union nesting, struct assignment allowed). (D) is false: `==` on structs does NOT exist in C because padding bytes hold indeterminate bits!"
      }
    ]
  },

  // =========================================================================
  // SET 33: Mixed All-Topics C Practice XIII
  // =========================================================================
  {
    setIndex: 32,
    title: "Set 33: Mixed All-Topics C Practice XIII (Macros, Loops, Pointers, Recursion, Structs)",
    subtitle: "Full-syllabus GATE C mix featuring signed/unsigned wraps, array indexing tricks, recursion stack return traces, pointer casting, bitmasks & struct flexible layouts.",
    checklist: [
      "Bitwise parity, shift widths & integer promotion corner cases",
      "Loop breaks/continues, static recursion & stack parameter passing",
      "Pointer casting, 2D indexing, string buffers & union/struct alignments",
    ],
    traps: [
      "`*(a + i)` is commutative (`a[i] === i[a]`), YET in a 2D array `a[i][j]` is `*(*(a + i) + j)` (`row stride != col stride`) — so `j[a[i]]` works while `j[i][a]` fails type checking!",
      "`strcmp(a, b) == 0` tests equality; writing `if (strcmp(a, b))` checks **INEQUALITY** (`non-zero` means mismatch!)!",
    ],
    questions: [
      {
        id: "c-s33-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · sizeof Character Literal vs String",
        syllabusTopic: "C Tokens & Type Sizes",
        question: "On a standard 64-bit LP64 C implementation (`sizeof(int) = 4, sizeof(char) = 1`), what integer is printed by `printf(\"%zu\", sizeof('A') + sizeof(\"A\"));`?",
        answer: 6,
        explanation: "In C (`unlike C++`), character constant `'A'` has type **`int`** (`sizeof('A') = 4`), whereas string literal `\"A\"` has type `char[2]` (`sizeof(\"A\") = 2`). Sum `4 + 2 = 6`."
      },
      {
        id: "c-s33-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · strcmp Zero Equality Trap",
        syllabusTopic: "Strings & Boolean Condition",
        question: "What integer output is printed by this `strcmp` snippet?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    int ans = 0;
    if (strcmp("C", "C")) ans += 10;
    if (!strcmp("GATE", "GATE")) ans += 20;
    if (strcmp("ABC", "ABD") < 0) ans += 5;
    printf("%d", ans);
    return 0;
}`,
        answer: 25,
        explanation: "`strcmp(\"C\", \"C\")` returns `0` (False -> skips `+10`). `!strcmp(\"GATE\", \"GATE\")` is True (`+20`). `\"ABC\" < \"ABD\"` returns `< 0` (`+5`). Sum `20 + 5 = 25`."
      },
      {
        id: "c-s33-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Binary Conversion Count",
        syllabusTopic: "Bitwise & Loop Counting",
        question: "What integer output is printed by `count_ops(37)`?",
        code: `#include <stdio.h>
int count_ops(unsigned int n) {
    int steps = 0;
    while (n > 0) {
        if (n & 1u) { n -= 1; steps += 2; }
        else { n >>= 1; steps += 1; }
    }
    return steps;
}
int main(void) { printf("%d", count_ops(37)); return 0; }`,
        answer: 11,
        explanation: "Steps: `37 -> 36 (+2) -> 18 (+1) -> 9 (+1) -> 8 (+2) -> 4 (+1) -> 2 (+1) -> 1 (+1) -> 0 (+2)`. Total = `2 + 1 + 1 + 2 + 1 + 1 + 1 + 2 = 11`."
      },
      {
        id: "c-s33-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Comma Operator Return & Switch Trap",
        syllabusTopic: "Comma Operator in Switch",
        question: "What case is selected by `switch (1, 2, 3)` in C?",
        options: [
          "`case 1`",
          "`case 2`",
          "`case 3`",
          "Compile error (`comma not allowed in switch`)"
        ],
        answer: 2,
        explanation: "Parentheses of `switch (...)` hold an expression, so `(1, 2, 3)` evaluates sequentially and yields the rightmost value `3`, jumping to `case 3:`."
      },
      {
        id: "c-s33-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Pointer Inside Recursive Calls",
        syllabusTopic: "Static + Pointer + Recursion",
        question: "What integer output is printed by this `static` variable recursion?",
        code: `#include <stdio.h>
int rec(int *a, int n) {
    static int bias = 1;
    if (n == 0) return 0;
    int cur = *a + bias++;
    return cur + rec(a + 1, n - 1);
}
int main(void) {
    int arr[] = {10, 20, 30};
    printf("%d", rec(arr, 3));
    return 0;
}`,
        answer: 66,
        explanation: "Call 1: `cur = 10 + 1 = 11` (`bias=2`). Call 2: `cur = 20 + 2 = 22` (`bias=3`). Call 3: `cur = 30 + 3 = 33` (`bias=4`). Sum `11 + 22 + 33 = 66`."
      },
      {
        id: "c-s33-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Call by Value vs Mutating Pointer Element",
        syllabusTopic: "Function Parameter Mechanics",
        question: "What integer is printed?",
        code: `#include <stdio.h>
void f(int a[], int b) {
    a[1] += b;
    b += 100;
    a = NULL;
}
int main(void) {
    int x[] = {3, 5, 7}, y = 4;
    f(x, y);
    printf("%d", x[1] * 10 + y);
    return 0;
}`,
        answer: 94,
        explanation: "`a` receives copy of pointer `&x[0]`, so `a[1] += b` updates `x[1] = 5 + 4 = 9`. Reassigning local `a = NULL` and local `b += 100` do not affect `x` or `y` (`y = 4`). Output `9 * 10 + 4 = 94`."
      },
      {
        id: "c-s33-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Syntax vs Call",
        syllabusTopic: "Declarations & Pointer Casts",
        question: "Given `int f(int x) { return x + 1; }`, what does `int (*p)(int) = f;` followed by `printf(\"%d\", (*p)(9));` output?",
        options: [
          "Compile error (`cannot dereference function pointer`)",
          "Prints `10`",
          "Prints address of `f`",
          "Undefined behavior"
        ],
        answer: 1,
        explanation: "In C, calling through a function pointer works identically via `p(9)` or `(*p)(9)`, returning `10`."
      },
      {
        id: "c-s33-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Overwrite + Pointer Increment",
        syllabusTopic: "Pointer Loop Tracing",
        question: "What integer output is printed (`counting ASCII differences`)?",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "01234";
    char *p = s + 1;
    p[2] = '9';
    printf("%d", (s[3] - '0') * 10 + (p[-1] - '0'));
    return 0;
}`,
        answer: 90,
        explanation: "`p = &s[1]`, so `p[2]` is `s[3]`, overwritten to `'9'`. Meanwhile `p[-1] = s[0] = '0'`. Output `9 * 10 + 0 = 90`."
      },
      {
        id: "c-s33-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Mask Unsigned Right Shift",
        syllabusTopic: "Unsigned Shift vs Arithmetic Shift",
        question: "In 16-bit arithmetic (`unsigned short x = 0x8040u;`), what decimal value does `(x >> 4) & 0x0FFF` evaluate to?",
        answer: 2052,
        explanation: "`0x8040 >> 4 = 0x0804 = 8 * 256 + 4 = 2048 + 4 = 2052`."
      },
      {
        id: "c-s33-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointers, Strings & Heap True/False",
        syllabusTopic: "Comprehensive C Diagnostics",
        question: "Which statements are **TRUE** in ISO C? (Choose ALL that apply)",
        options: [
          "`memmove(dst, src, n)` works safely even when `dst` and `src` overlap, whereas `memcpy` requires non-overlapping buffers.",
          "`char s[4] = \"ABCD\";` creates a valid 4-char array WITHOUT a `'\\0'` null terminator (valid in C, invalid in C++).",
          "`sizeof(struct {})` (empty struct with zero members) is invalid / constraint violation in strict ISO C.",
          "Calling `free()` clears sensitive data bytes inside the freed block to `0` automatically."
        ],
        answer: [0, 1, 2],
        explanation: "(A) `memmove` handles overlaps; `memcpy` forbids them. (B) Standard C allows omitting `'\\0'` if exact length matches array size (`\"ABCD\"` in `char[4]`). (C) ISO C requires at least one named member inside a `struct`. (D) is false: `free()` does NOT zero memory."
      },
      {
        id: "c-s33-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Array of Structs With Pointer Traversal",
        syllabusTopic: "Struct Pointer Increment",
        question: "What integer output is printed by this struct-pointer loop?",
        code: `#include <stdio.h>
struct Pair { int a; int b; };
int main(void) {
    struct Pair arr[] = {{1, 5}, {2, 6}, {3, 7}};
    struct Pair *p = arr;
    int s = (p++)->b;
    s += (++p)->a;
    printf("%d", s);
    return 0;
}`,
        answer: 8,
        explanation: "`(p++)->b`: reads `arr[0].b = 5`, then increments `p` to `&arr[1]`. `(++p)->a`: pre-increments `p` to `&arr[2]`, reads `arr[2].a = 3`. Sum `5 + 3 = 8`."
      },
      {
        id: "c-s33-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Search Mid Counting",
        syllabusTopic: "Recursive Binary Trace",
        question: "What integer output is printed by `f(10)`?",
        code: `#include <stdio.h>
int f(int n) {
    if (n <= 2) return n;
    return f(n / 2) + f(n - 3);
}
int main(void) { printf("%d", f(10)); return 0; }`,
        answer: 8,
        explanation: "Base values `f(0)=0, f(1)=1, f(2)=2`. Recursively: `f(3) = f(1) + f(0) = 1`; `f(4) = f(2) + f(1) = 3`; `f(5) = f(2) + f(2) = 4`; `f(7) = f(3) + f(4) = 4`; `f(10) = f(5) + f(7) = 4 + 4 = 8`."
      },
      {
        id: "c-s33-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Short-Circuit Division by Zero Protection",
        syllabusTopic: "Safe Logical Guards",
        question: "Given `int d = 0, x = 10;`, why does `if (d != 0 && x / d > 2)` NOT crash with division-by-zero?",
        options: [
          "Compiler replaces `x / 0` with `0` silently",
          "`&&` evaluates left-to-right and **short-circuits**, never executing `x / d` when `d != 0` is False",
          "`>` has lower precedence than `&&`",
          "Integer divide by zero always returns `INT_MAX` in C"
        ],
        answer: 1,
        explanation: "Because `d != 0` evaluates to `0` (`False`), `&&` short-circuits immediately and skips `x / d`."
      },
      {
        id: "c-s33-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Matrix Pointer Cast Subtraction",
        syllabusTopic: "Byte Distance Using char*",
        question: "Assuming `sizeof(int) = 4`, given `int a[4][3];`, what integer byte offset is printed by `printf(\"%td\", (char *)&a[2][2] - (char *)&a[0][1]);`?",
        answer: 28,
        explanation: "`a[2][2]` is at element index `2*3 + 2 = 8`; `a[0][1]` is at element index `1`. Distance = `7` ints = `7 * 4 = 28` bytes (because cast to `char *` counts in 1-byte units!)."
      },
      {
        id: "c-s33-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Macro Order + Parameter Reuse",
        syllabusTopic: "Macros in C",
        question: "What integer output is printed by this preprocessor snippet?",
        code: `#include <stdio.h>
#define ADD1(x) x + 1
#define DOUBLE(y) 2 * y
int main(void) {
    printf("%d", DOUBLE(ADD1(4)));
    return 0;
}`,
        answer: 9,
        explanation: "`DOUBLE(ADD1(4))` expands textually to `2 * 4 + 1 = 8 + 1 = 9` (NOT `10`!)."
      },
      {
        id: "c-s33-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Register & Volatile Qualifiers",
        syllabusTopic: "Type Qualifiers & Storage Classes",
        question: "Why does hardware driver code declare memory-mapped I/O pointers as `volatile int *reg;`?",
        options: [
          "To allocate the variable inside CPU registers",
          "To tell the compiler NOT to optimize away or cache repeated reads/writes to `*reg`, because external hardware may change its value outside program flow",
          "To automatically add thread-safe mutex locks",
          "To make `*reg` constant/read-only"
        ],
        answer: 1,
        explanation: "`volatile` disables compiler caching/reordering optimizations on memory accesses so every read/write hits actual memory (`whereas register hints CPU register storage, forbidding &`)."
      },
      {
        id: "c-s33-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding With Double and Array",
        syllabusTopic: "Struct Memory Alignment",
        question: "Assume `char = 1B`, `int = 4B`, `double = 8B` (natural alignment). Find `sizeof(struct Data)`.",
        code: `struct Data {
    char name[5];
    int count;
    double score;
};`,
        answer: 24,
        explanation: "`name` at `0..4` (`5B`) + `3B` pad (`5..7`) -> `count` (`8..11`) + `4B` pad (`12..15`) -> `score` (`16..23`, `8B`). Total `24` bytes."
      },
      {
        id: "c-s33-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Conditional Continue + Prefix Step",
        syllabusTopic: "while-loop Trace",
        question: "What integer output is printed by this `while` loop (`careful with continue skipping increment vs header increment!`)?",
        code: `#include <stdio.h>
int main(void) {
    int i = 0, s = 0;
    while (++i <= 6) {
        if (i % 2 == 0) continue;
        s += i * 2;
    }
    printf("%d", s);
    return 0;
}`,
        answer: 18,
        explanation: "Since `++i` sits in the loop header condition (`NOT at the bottom`), `continue` never triggers an infinite loop! Odd `i` processed: `1, 3, 5`. `s = (1 + 3 + 5) * 2 = 18`."
      },
      {
        id: "c-s33-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Returning Struct vs Returning Array",
        syllabusTopic: "Aggregate Return Semantics",
        question: "Which statement regarding returning aggregate types from a C function is **TRUE**?",
        options: [
          "A function CAN declare its return type as `int[5] foo(void)`",
          "A function CANNOT directly return an array type `int[5]`, YET it CAN return a `struct` containing an array `struct S { int a[5]; }` by value!",
          "Functions returning `struct` automatically return a heap pointer",
          "Structs cannot be nested inside return values"
        ],
        answer: 1,
        explanation: "C forbids array return types directly, yet `struct` values (even containing fixed-size arrays) ARE first-class copyable return values."
      },
      {
        id: "c-s33-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Mixed Recursive Stack & Array",
        syllabusTopic: "Pointer Recursion Output",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int eval(int *p, int n) {
    if (n <= 0) return 1;
    if (*p & 1) return *p + eval(p + 1, n - 1);
    return eval(p + 2, n - 2) + 2;
}
int main(void) {
    int a[] = {4, 7, 5, 2, 9};
    printf("%d", eval(a, 5));
    return 0;
}`,
        answer: 10,
        explanation: "`eval(a, 5)` (`*p = 4` even) calls `eval(a + 2, 3) + 2`. At `a + 2` (`5` odd): `5 + eval(a + 3, 2)`. At `a + 3` (`2` even): `eval(a + 5, 0) + 2 = 1 + 2 = 3`. Unwinding: `5 + 3 = 8`, then `8 + 2 = 10`."
      }
    ]
  },

  // =========================================================================
  // SET 34: Mixed All-Topics C Practice XIV
  // =========================================================================
  {
    setIndex: 33,
    title: "Set 34: Mixed All-Topics C Practice XIV (Pointers, Recursion, Bitwise, Static, Unions)",
    subtitle: "Full-syllabus GATE C mix covering bitwise signedness traps, function pointers returning arrays, recursion memo-free tree traces, calloc/free pairs & enum switch fallthroughs.",
    checklist: [
      "Integer promotions across char/short/unsigned & bitwise parity shifts",
      "Dynamic 2D arrays, function-pointer dispatch & dangling-free ownership",
      "Recursion call trace invariants, string pointer mutations & union/struct alignment",
    ],
    traps: [
      "`sizeof(a)` on an array `int a[4][5]` returns `80` (`20 * 4`), `sizeof(a[0])` returns `20` (`5 * 4`), and `sizeof(a[0][0])` returns `4`!",
      "In C, `switch` cases evaluate against **compile-time integer constant expressions** (`NEVER float, strings, or non-const runtime variables!`).",
    ],
    questions: [
      {
        id: "c-s34-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · 2D Array Nested sizeof Values",
        syllabusTopic: "2D sizeof Dimensions",
        question: "Assume `sizeof(int) = 4` and `sizeof(int *) = 8`. Given `int m[3][4];`, what integer is printed by `printf(\"%zu\", sizeof(m) + sizeof(m[0]) + sizeof(&m[0][0]));`?",
        answer: 72,
        explanation: "`sizeof(m) = 3 * 4 * 4 = 48`. `sizeof(m[0]) = 4 * 4 = 16`. `sizeof(&m[0][0]) = sizeof(int *) = 8`. Sum `48 + 16 + 8 = 72`."
      },
      {
        id: "c-s34-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · switch Controlling Type Restrictions",
        syllabusTopic: "Control Flow switch Rules",
        question: "Which statement CANNOT compile cleanly inside a standard ISO C `switch` block?",
        options: [
          "`switch ('A') { case 65: ... }`",
          "`switch (1 + 2L) { case 3: ... }`",
          "`int k = 5; switch (x) { case k: ... }`",
          "`enum E { A = 1 }; switch (e) { case A: ... }`"
        ],
        answer: 2,
        explanation: "`case` labels in C require **integer constant expressions**; a runtime variable `int k = 5` (`even const int k = 5 in C!`) is invalid as a `case` label in standard C."
      },
      {
        id: "c-s34-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Reverse / Mirror Low 4 Bits",
        syllabusTopic: "Bitwise Manipulation",
        question: "What decimal integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    unsigned int x = 0xB; // 1011 binary
    unsigned int y = 0;
    for (int i = 0; i < 4; i++) {
        y = (y << 1) | (x & 1u);
        x >>= 1;
    }
    printf("%u", y);
    return 0;
}`,
        answer: 13,
        explanation: "Reverses low 4 bits of `1011`: bit0=`1`, bit1=`1`, bit2=`0`, bit3=`1` -> `1101` binary = `13` decimal."
      },
      {
        id: "c-s34-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Partition Tracing",
        syllabusTopic: "Recursion Call Analysis",
        question: "What integer output is printed by `g(5, 2)`?",
        code: `#include <stdio.h>
int g(int n, int k) {
    if (k == 0 || k == n) return 1;
    if (n < k) return 0;
    return g(n - 1, k - 1) + g(n - 1, k);
}
int main(void) { printf("%d", g(5, 2)); return 0; }`,
        answer: 10,
        explanation: "`g(n, k)` implements Pascal's recursion for `C(n, k)`: `C(5, 2) = (5 * 4) / 2 = 10`."
      },
      {
        id: "c-s34-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Counter Inside Loop Inside Recursion",
        syllabusTopic: "Static Variable Accumulation",
        question: "What integer is printed by `main()`?",
        code: `#include <stdio.h>
int acc(int n) {
    static int s = 5;
    s += n;
    return s;
}
int main(void) {
    int total = 0;
    for (int i = 1; i <= 4; i += 2) total += acc(i);
    printf("%d", total);
    return 0;
}`,
        answer: 15,
        explanation: "`i=1`: `acc(1)` sets `s = 6` (`total = 6`). `i=3`: `acc(3)` sets `s = 9` (`total = 6 + 9 = 15`)."
      },
      {
        id: "c-s34-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array Pointer Type Equivalence",
        syllabusTopic: "Complex Pointer Declarations",
        question: "Given `int M[4][5];`, what is the exact C data type of `(M + 2)`?",
        options: [
          "`int *`",
          "`int **`",
          "`int (*)[5]`",
          "`int (*)[4]`"
        ],
        answer: 2,
        explanation: "`M` (`int[4][5]`) decays in expression `M + 2` to a pointer to its first element (a 5-int row): `int (*)[5]`."
      },
      {
        id: "c-s34-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic Over Byte Union",
        syllabusTopic: "Pointers & Little Endian Integers",
        question: "On a little-endian machine (`int = 4B`), `unsigned int v = 0x01020304u;`. Let `unsigned char *b = (unsigned char *)&v;`. Compute `b[0] * 10 + b[2]`.",
        answer: 42,
        explanation: "Little-endian stores LSB first: `b[0] = 0x04 = 4`, `b[1] = 0x03`, `b[2] = 0x02 = 2`, `b[3] = 0x01`. `4 * 10 + 2 = 42`."
      },
      {
        id: "c-s34-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy & Token Advance Loop",
        syllabusTopic: "Strings & Pointer Steps",
        question: "What integer output is printed by this character-counting loop?",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "a,bb,ccc,dddd";
    int tokens = 1, maxl = 0, cur = 0;
    for (char *p = s; *p; p++) {
        if (*p == ',') { tokens++; if (cur > maxl) maxl = cur; cur = 0; }
        else cur++;
    }
    if (cur > maxl) maxl = cur;
    printf("%d", tokens * 10 + maxl);
    return 0;
}`,
        answer: 44,
        explanation: "Comma splits into `4` tokens (`\"a\", \"bb\", \"ccc\", \"dddd\"`), longest length `maxl = 4`. Output `4 * 10 + 4 = 44`."
      },
      {
        id: "c-s34-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Scope & Storage Rules MSQ",
        syllabusTopic: "Functions & Storage Classes",
        question: "Which statements about C functions and variables are **TRUE**? (Choose ALL that apply)",
        options: [
          "`static` functions are visible ONLY within the `.c` translation unit where they are defined.",
          "Recursive calls allocate a fresh stack frame with separate copies of local automatic (`auto`) variables per invocation.",
          "A `void` function CANNOT execute `return;` without an expression.",
          "Global variables without explicit initializers default to `0` (`or NULL for pointers`)."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are exact C rules. (C) is false: `return;` (with no expression) is strictly valid inside a `void` function to exit early."
      },
      {
        id: "c-s34-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Bit-Field + Padding Alignment",
        syllabusTopic: "Bit-Fields & Normal Fields",
        question: "Assume `char = 1B`, `int = 4B` (`4`-byte alignment), `short = 2B` (`2`-byte alignment). Compute `sizeof(struct Mixed)`.",
        code: `struct Mixed {
    unsigned int f1 : 4;
    unsigned int f2 : 12;
    char c;
    short s;
};`,
        answer: 8,
        explanation: "`f1` (`4` bits) + `f2` (`12` bits) pack into `16` bits (`2` bytes). Under standard x86/SysV alignment (`max alignment = 4` from `unsigned int`), `c` sits at byte `2` (`+ 1B` pad), `s` sits at `4..5` (`+ 2B` tail pad) -> `8` bytes (and even if `f1/f2` reserved a full 4B unit, `c` at 4 + 1B pad + `s` at `6..7` still totals `8` bytes)."
      },
      {
        id: "c-s34-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Array Free & Double Pointer Leak",
        syllabusTopic: "2D Dynamic Array Allocation",
        question: "Suppose you allocate a 2D array via `int **grid = malloc(R * sizeof(int *));` followed by `for (i=0; i<R; i++) grid[i] = malloc(C * sizeof(int));`. In what order MUST you free it to avoid memory leaks or use-after-free?",
        options: [
          "Call `free(grid);` alone (`frees child pointers automatically`)",
          "Call `free(grid);` first, then loop `free(grid[i]);`",
          "Loop `free(grid[i]);` for every row `0..R-1` FIRST, then call `free(grid);`",
          "Call `free(grid[0]);` once (`all rows are contiguous`)"
        ],
        answer: 2,
        explanation: "Freeing `grid` first makes reading `grid[i]` use-after-free, while freeing only `grid` leaks all `R` row allocations. Always free child rows `grid[i]` before `free(grid)`."
      },
      {
        id: "c-s34-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · While + Nested Switch + Continue",
        syllabusTopic: "Loop-Switch Interaction",
        question: "Trace the output carefully and report the integer printed:",
        code: `#include <stdio.h>
int main(void) {
    int i = 0, total = 0;
    while (i < 5) {
        i++;
        switch (i) {
            case 2: continue;
            case 4: total += 10; break;
            default: total += i;
        }
        total += 1;
    }
    printf("%d", total);
    return 0;
}`,
        answer: 23,
        explanation: "`i=1`: default (`+1`) + `+1` = `2`. `i=2`: `continue` skips `+1` (`total=2`). `i=3`: default (`+3`) + `+1` = `6`. `i=4`: `case 4` (`+10`) + `+1` = `17`. `i=5`: default (`+5`) + `+1` = `23`."
      },
      {
        id: "c-s34-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Precedence Relational Chain + Bitwise",
        syllabusTopic: "Expression Evaluation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 6, c = 2;
    int r = (a < b < c) + ((a ^ b) == 5);
    printf("%d", r);
    return 0;
}`,
        answer: 2,
        explanation: "`(a < b) < c` becomes `(3 < 6) < 2 = 1 < 2 = 1`. `a ^ b = 3 ^ 6 = 011 ^ 110 = 101 = 5`, so `(5 == 5) = 1`. Sum `1 + 1 = 2`."
      },
      {
        id: "c-s34-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · printf Floating Precision Modifier",
        syllabusTopic: "Format Specifiers",
        question: "What does `printf(\"%.2f\", 3.456);` output?",
        options: [
          "`3.45`",
          "`3.46`",
          "`3.4`",
          "`03.45`"
        ],
        answer: 1,
        explanation: "`%.2f` rounds to 2 decimal places (`3.456 -> 3.46`)."
      },
      {
        id: "c-s34-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer + Array Map Sum",
        syllabusTopic: "Callbacks in C",
        question: "What integer output is printed by this callback reducer?",
        code: `#include <stdio.h>
int sq(int x) { return x * x; }
int sum_map(int a[], int n, int (*fn)(int)) {
    int s = 0;
    for (int i = 0; i < n; i++) s += fn(a[i]);
    return s;
}
int main(void) {
    int a[] = {1, 2, 3, 4};
    printf("%d", sum_map(a, 4, sq));
    return 0;
}`,
        answer: 30,
        explanation: "`1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30`."
      },
      {
        id: "c-s34-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Subtraction Across Linked Array",
        syllabusTopic: "Self-Referential Structs",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
struct Node { int d; struct Node *next; };
int main(void) {
    struct Node n[4] = {{2, NULL}, {4, NULL}, {6, NULL}, {8, NULL}};
    n[0].next = &n[2]; n[2].next = &n[1]; n[1].next = &n[3];
    printf("%d", n[0].next->next->next->d + n[2].next->d);
    return 0;
}`,
        answer: 12,
        explanation: "`n[0].next = &n[2]`; `.next = &n[1]`; `.next = &n[3]` (`d = 8`). Meanwhile `n[2].next->d = n[1].d = 4`. Sum `8 + 4 = 12`."
      },
      {
        id: "c-s34-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · typedef Array vs Pointer",
        syllabusTopic: "Typedef Array Types",
        question: "Given `typedef int Row5[5]; Row5 mat[3];`, what is the type of `mat`?",
        options: [
          "1D array of 8 ints",
          "2D array `int[3][5]`",
          "Array of 3 `int*` pointers",
          "Compile error (`typedef cannot encode array size`)"
        ],
        answer: 1,
        explanation: "`Row5` names an array type of 5 `int`s, so `Row5 mat[3]` declares a 3-element array of `int[5]`, i.e., `int mat[3][5]`."
      },
      {
        id: "c-s34-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Base Conversion Digits Sum",
        syllabusTopic: "Base Conversion Recursion",
        question: "What decimal integer output is printed by `f(100)` (`converting 100 into base-4 digits sum`)?",
        code: `#include <stdio.h>
int f(int n) {
    if (n == 0) return 0;
    return (n % 4) + f(n / 4);
}
int main(void) { printf("%d", f(100)); return 0; }`,
        answer: 4,
        explanation: "`100 = 1*64 + 2*16 + 1*4 + 0*1 = (1210)_4`. Sum of base-4 digits = `1 + 2 + 1 + 0 = 4`."
      },
      {
        id: "c-s34-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Isolation of Byte in 32-bit Hex",
        syllabusTopic: "Bit Shifting & Masking",
        question: "What decimal integer is printed by `printf(\"%u\", (0x12AB34CDu >> 16) & 0xFFu);`?",
        answer: 171,
        explanation: "Shifting right by `16` bits (`>> 16`) yields `0x12AB`. Masking `& 0xFF` extracts `0xAB = 10 * 16 + 11 = 171`."
      },
      {
        id: "c-s34-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array & Pointer Edge Rules MSQ",
        syllabusTopic: "C Standards Review",
        question: "Which statements about C pointers and strings are **TRUE**? (Choose ALL that apply)",
        options: [
          "The null pointer constant `NULL` is guaranteed unequal to any valid object or function address.",
          "Calling `strlen(NULL)` safely returns `0`.",
          "A `void*` pointer can be converted to `int*` and back to `void*` without loss of information.",
          "String literals in C may be safely shared/deduplicated by the compiler in read-only memory (`p1 == p2` is unspecified)."
        ],
        answer: [0, 2, 3],
        explanation: "(A), (C), and (D) are true ISO C semantics (`string literal pooling`). (B) is false: `strlen(NULL)` dereferences a null pointer (`segfault / UB`)."
      }
    ]
  },

  // =========================================================================
  // SET 35: Mixed All-Topics C Practice XV
  // =========================================================================
  {
    setIndex: 34,
    title: "Set 35: Mixed All-Topics C Practice XV (Comprehensive C Mechanics)",
    subtitle: "Full-syllabus GATE C mix covering pointer-vs-char arithmetic, nested recursion + static state, bitwise sign extensions, 2D row decay & union sizeof edge cases.",
    checklist: [
      "Bitwise arithmetic masks, promotions & logical precedence",
      "Recursive static/global side-effect separation & call-by-pointer mutations",
      "2D arrays, function pointers, string bounds & struct/union padding",
    ],
    traps: [
      "`signed char c = -1;` promoted to `int` sign-extends to `0xFFFFFFFF` (`-1`), whereas casting `(unsigned char)c` before promotion avoids sign-extension (`255`)!",
      "In C, ternary `cond ? expr1 : expr2` applies usual arithmetic conversions to unify `expr1` and `expr2` into ONE result type (`so (1 ? 5 : 2.5)` yields `double 5.0`!)!",
    ],
    questions: [
      {
        id: "c-s35-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Ternary Usual Arithmetic Conversion",
        syllabusTopic: "Ternary Result Type",
        question: "What integer output is printed by `printf(\"%zu\", sizeof(1 ? 10 : 2.5));` (`assuming double = 8B, int = 4B`)?",
        answer: 8,
        explanation: "Because branch `2.5` is `double`, the entire ternary expression `1 ? 10 : 2.5` gets converted at compile time to type `double` (`sizeof = 8`), even when condition `1` selects `10`!"
      },
      {
        id: "c-s35-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Signed char vs unsigned char Cast",
        syllabusTopic: "Sign Extension & Integral Promotion",
        question: "Assuming 8-bit `char`, what decimal integer is printed by `printf(\"%u\", (unsigned int)(unsigned char)(-5));`?",
        answer: 251,
        explanation: "`-5` stored in 8 bits (`two's complement`) is `256 - 5 = 251` (`0xFB`). Casting to `(unsigned char)` yields `251`, zero-extended to `unsigned int` = `251`."
      },
      {
        id: "c-s35-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Break vs Inner Sum",
        syllabusTopic: "Nested Control Flow",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int res = 0;
    for (int i = 1; i <= 5; i++) {
        for (int j = i; j >= 1; j--) {
            if (j % 2 == 0) continue;
            res += j;
        }
    }
    printf("%d", res);
    return 0;
}`,
        answer: 19,
        explanation: "Odd `j <= i` summed for each `i`: `i=1` (`1`), `i=2` (`1`), `i=3` (`1+3=4`), `i=4` (`1+3=4`), `i=5` (`1+3+5=9`). Total = `1 + 1 + 4 + 4 + 9 = 19`."
      },
      {
        id: "c-s35-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Macro Parentheses Around Expression",
        syllabusTopic: "Macro Evaluation Precedence",
        question: "Given `#define INC(x) x + 1`, what does `10 / INC(4)` evaluate to in C?",
        options: [
          "`2`",
          "`3` (`2 + 1`)",
          "`2.0`",
          "Compile error"
        ],
        answer: 1,
        explanation: "Expands to `10 / 4 + 1`. Integer `10 / 4 = 2`, plus `1` = `3` (NOT `10 / 5 = 2`!)."
      },
      {
        id: "c-s35-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Static Variable Countdown",
        syllabusTopic: "Static Variable Persistence",
        question: "What integer output is printed by `f(3)`?",
        code: `#include <stdio.h>
int f(int n) {
    static int s = 10;
    if (n == 0) return s;
    s -= n;
    return n + f(n - 1);
}
int main(void) { printf("%d", f(3)); return 0; }`,
        answer: 10,
        explanation: "`f(3)` lowers `s` `10 -> 7`; `f(2)` lowers `s` `7 -> 5`; `f(1)` lowers `s` `5 -> 4`; `f(0)` returns `4`. Unwinding adds `1 + 2 + 3`: `4 + 1 + 2 + 3 = 10`."
      },
      {
        id: "c-s35-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Reversal + Pointer Distance",
        syllabusTopic: "Pointers on Strings",
        question: "Trace `s` after the loop (`in-place swap using two char pointers`), then state the integer printed:",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "ABCDE";
    char *l = s, *r = s + 4;
    while (l < r) { char t = *l; *l++ = *r; *r-- = t; }
    printf("%d", (s[0] - 'A') * 10 + (s[4] - 'A'));
    return 0;
}`,
        answer: 40,
        explanation: "Reverses `\"ABCDE\"` into `\"EDCBA\"`. `s[0] - 'A' = 'E' - 'A' = 4`, `s[4] - 'A' = 'A' - 'A' = 0`. Result `4 * 10 + 0 = 40`."
      },
      {
        id: "c-s35-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Array Bounds & Indirection",
        syllabusTopic: "Pointer to Pointer",
        question: "Given `int a[] = {2, 4, 6}; int *p = a; int **pp = &p;`, which expression mutates `a[1]` from `4` to `40`?",
        options: [
          "`*(*pp + 1) = 40;`",
          "`*(pp + 1) = 40;`",
          "`**pp + 1 = 40;`",
          "`pp[1][0] = 40;`"
        ],
        answer: 0,
        explanation: "`*pp` is `p` (`&a[0]`), so `*pp + 1` is `&a[1]`, and `*(*pp + 1) = 40` writes to `a[1]`! Options (B) and (D) step `pp` out-of-bounds past local variable `p`."
      },
      {
        id: "c-s35-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Odd-Even Exchange Masks",
        syllabusTopic: "Bitwise Pair Swapping",
        question: "Expression `((x & 0xAA) >> 1) | ((x & 0x55) << 1)` swaps adjacent odd/even bit pairs inside a byte! What decimal value does it produce when `x = 0x96` (`0b1001_0110`)?",
        answer: 105,
        explanation: "Split into 2-bit pairs of `10 01 01 10` (`0x96`) and swap each pair (`10->01, 01->10, 01->10, 10->01`): `01 10 10 01 = 0x69 = 6*16 + 9 = 105`."
      },
      {
        id: "c-s35-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Offset With Casted Pointer",
        syllabusTopic: "2D Layout & Pointers",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};
    int (*p)[3] = &a[1];
    printf("%d", p[-1][2] + p[1][0]);
    return 0;
}`,
        answer: 10,
        explanation: "`p` points to row `1`. `p[-1][2] = a[0][2] = 3`. `p[1][0] = a[2][0] = 7`. Sum `3 + 7 = 10`."
      },
      {
        id: "c-s35-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Compilation Phases & Storage Diagnostics",
        syllabusTopic: "Compiler vs Linker vs Runtime",
        question: "Match errors cleanly: which errors happen at **LINK TIME** (not compile time) when compiling `main.c`? (Choose ALL that apply)",
        options: [
          "`extern int missing_var;` declared and used in `main.c`, yet NEVER defined in any `.c` or library file",
          "Calling `void unknown_fn(void);` (`prototyped in header`) whose body was accidentally omitted from all `.c` files",
          "Missing closing brace `}` inside `main()`",
          "Redefining a global `int g = 1;` in TWO separate `.c` files linked together"
        ],
        answer: [0, 1, 3],
        explanation: "Unresolved external references (`A, B`) and duplicate external definitions (`D`) are caught by the **Linker** (`ld`). Missing `}` (`C`) is a **Compiler** syntax error."
      },
      {
        id: "c-s35-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding Mixed Alignments",
        syllabusTopic: "Structure Size",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `double = 8B`. What is `sizeof(struct S)`?",
        code: `struct S {
    double x;
    char a;
    int b;
    char c;
};`,
        answer: 24,
        explanation: "`x` (`0..7`), `a` (`8`), `3B` pad (`9..11`), `b` (`12..15`), `c` (`16`), `7B` tail pad (`17..23`) to align to `8B` = `24` bytes."
      },
      {
        id: "c-s35-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Calculator Lookup Table",
        syllabusTopic: "Function Pointer Arrays",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int op0(int x) { return x + 1; }
int op1(int x) { return x * 3; }
int op2(int x) { return x - 2; }
int main(void) {
    int (*tbl[])(int) = {op0, op1, op2};
    int v = 4;
    for (int i = 0; i < 3; i++) v = tbl[i](v);
    printf("%d", v);
    return 0;
}`,
        answer: 13,
        explanation: "`op0(4) = 5`, `op1(5) = 15`, `op2(15) = 13`."
      },
      {
        id: "c-s35-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · sizeof Expression vs Type Name",
        syllabusTopic: "sizeof Syntax",
        question: "Which `sizeof` syntax is **INVALID** (`compile error`) in C?",
        options: [
          "`sizeof x` (variable without parentheses)",
          "`sizeof(x + 1)`",
          "`sizeof int` (type name without parentheses)",
          "`sizeof(int *)`"
        ],
        answer: 2,
        explanation: "`sizeof` omits parentheses ONLY for unary expressions (`sizeof x`), whereas type names MUST be enclosed in parentheses: `sizeof(int)`."
      },
      {
        id: "c-s35-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive List Sum Without Extra Var",
        syllabusTopic: "Recursive Stack Unwind",
        question: "Trace `calc(8)` and state the printed integer:",
        code: `#include <stdio.h>
int calc(int n) {
    if (n <= 1) return 1;
    return n + calc(n / 2) + calc(n / 4);
}
int main(void) { printf("%d", calc(8)); return 0; }`,
        answer: 21,
        explanation: "`calc(1)=1, calc(0)=1`. `calc(2) = 2 + calc(1) + calc(0) = 2 + 1 + 1 = 4`. `calc(4) = 4 + calc(2) + calc(1) = 4 + 4 + 1 = 9`. `calc(8) = 8 + calc(4) + calc(2) = 8 + 9 + 4 = 21`."
      },
      {
        id: "c-s35-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Heap Realloc Value Preservation",
        syllabusTopic: "calloc & realloc Trace",
        question: "What integer output is printed by this `calloc`/`realloc` snippet?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)calloc(3, sizeof(int));
    p[0] = 5; p[2] = 9;
    int *q = (int *)realloc(p, 5 * sizeof(int));
    q[3] = 4; q[4] = 6;
    int s = q[0] + q[1] + q[2] + q[3];
    free(q);
    printf("%d", s);
    return 0;
}`,
        answer: 18,
        explanation: "`calloc` set `p[1] = 0`. `realloc` preserves `q[0..2] = {5, 0, 9}`. Adding `q[3] = 4` gives `5 + 0 + 9 + 4 = 18`."
      },
      {
        id: "c-s35-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Enum Switch & Implicit Conversion",
        syllabusTopic: "Enumerations",
        question: "Suppose `enum Mode { READ = 1, WRITE = 2, APPEND = 4 };`. Can you compute `enum Mode m = READ | WRITE;` in C vs C++?",
        options: [
          "Valid in C (`enums convert implicitly to/from int`); error in strict C++ without cast",
          "Compile error in C, valid in C++",
          "Undefined behavior in C",
          "Sets `m = 1` only"
        ],
        answer: 0,
        explanation: "In C, `enum` variables freely interchange with `int` (`m = 3`), whereas C++ enforces strict enum type safety requiring explicit casts."
      },
      {
        id: "c-s35-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Increment Inside Condition + Break",
        syllabusTopic: "For Loop Condition Side-Effects",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a = 1, b = 10;
    for (; a < b; a += 2, b -= 1) {
        if (a + b == 12) break;
    }
    printf("%d", a * 10 + b);
    return 0;
}`,
        answer: 39,
        explanation: "Initially `a = 1, b = 10`: `1 + 10 = 11 != 12` -> step: `a = 3, b = 9`. Next check `3 < 9`: enters body `3 + 9 == 12` -> `break`! Output `3 * 10 + 9 = 39`."
      },
      {
        id: "c-s35-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Struct Reverse Pointer Trick",
        syllabusTopic: "Linked Node Manipulation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
    struct Node c = {30, NULL}, b = {20, &c}, a = {10, &b};
    struct Node *prev = NULL, *cur = &a;
    while (cur) {
        struct Node *nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    printf("%d", prev->v * 10 + prev->next->v);
    return 0;
}`,
        answer: 320,
        explanation: "Standard iterative 3-pointer linked list reversal! After reversal, `prev` points to `c` (`30 -> 20 -> 10 -> NULL`), so `prev->v = 30` and `prev->next->v = 20`. Output `30 * 10 + 20 = 320`."
      },
      {
        id: "c-s35-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Sign Check & Shift Behavior",
        syllabusTopic: "Signed Left/Right Shifts",
        question: "In ISO C99/C11, what is the rule for right-shifting a **negative signed integer** (`(-8) >> 1`)?",
        options: [
          "Guaranteed logical zero-fill shift across all platforms",
          "Guaranteed arithmetic sign-extending shift by ISO C standard",
          "**Implementation-defined** (most CPUs do arithmetic shift `-4`, though ISO C leaves sign-fill vs zero-fill up to implementation)",
          "Always triggers a runtime exception"
        ],
        answer: 2,
        explanation: "ISO C explicitly makes right-shifting a negative signed value **implementation-defined** (`and left-shifting a negative value Undefined Behavior`), which is why bitwise code should always use `unsigned` types!"
      },
      {
        id: "c-s35-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Array-Pointer Lookup",
        syllabusTopic: "Indirection & Array Commutativity",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {4, 1, 3, 0, 2};
    int v = a[a[2]] + 1[a + 3];
    printf("%d", v);
    return 0;
}`,
        answer: 2,
        explanation: "`a[2] = 3`, so `a[a[2]] = a[3] = 0`. Meanwhile `1[a + 3] === (a + 3)[1] === a[4] = 2`. Sum `0 + 2 = 2`."
      }
    ]
  }
];
