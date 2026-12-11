// GATE CSE C Programming Question Sets: Sets 36 to 40 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const C_SETS_36_TO_40 = [
  // =========================================================================
  // SET 36: Mixed All-Topics C Practice XVI
  // =========================================================================
  {
    setIndex: 35,
    title: "Set 36: Mixed All-Topics C Practice XVI (Tricky Pointers, Recursion, Loops, Structs)",
    subtitle: "Full-syllabus GATE C mix covering pointer-vs-char indexing, bitwise rotations, nested recursion with pointer state, switch-case, malloc bounds & union alignments.",
    checklist: [
      "Tokens, octal/hex/unsigned conversions & operator precedence",
      "switch fallthrough, nested break/continue & recursion stack frames",
      "Array decay, multidimensional pointer arithmetic, strings & struct padding",
    ],
    traps: [
      "A `switch` statement without `break` cascades cleanly through subsequent `case` blocks until hitting `break` or `}`.",
      "Passing `&x` (address of local stack `int`) to `free()` is critical Undefined Behavior (`heap allocations ONLY`).",
    ],
    questions: [
      {
        id: "c-s36-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · printf Width & Return Count",
        syllabusTopic: "stdio Return Counts",
        question: "What integer output is printed by `main()` (`note %3d pads with leading spaces`)?",
        code: `#include <stdio.h>
int main(void) {
    int a = printf("%3d", 7);
    int b = printf("%d", a + 2);
    printf("%d", b);
    return 0;
}`,
        answer: 751,
        explanation: "`printf(\"%3d\", 7)` outputs `\"  7\"` (`3` characters: two leading spaces + `'7'`, so `a = 3`). Next `printf(\"%d\", 5)` outputs `\"5\"` (`b = 1`). Next `printf(\"%d\", 1)` outputs `\"1\"`. Numeric stdout reads `751`."
      },
      {
        id: "c-s36-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Two's Complement Isolating Run",
        syllabusTopic: "Bitwise Masks & Shifts",
        question: "Given `unsigned int x = 0x5C;` (`92`), compute the decimal value of `((x & 0xF0u) >> 4) + (x & 0x0Fu)`.",
        answer: 17,
        explanation: "High hex digit is `5` (`>> 4 = 5`), low hex digit is `0xC = 12`. Sum `5 + 12 = 17`."
      },
      {
        id: "c-s36-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Logical XOR Replacement",
        syllabusTopic: "Logical vs Bitwise Normalization",
        question: "Given arbitrary non-boolean integers `a` and `b` (`say a = 5, b = 3`), which expression implements **logical XOR** (`1` iff EXACTLY one of `a, b` is non-zero)?",
        options: [
          "`a ^ b`",
          "`!a != !b`",
          "`a != b`",
          "`(a | b) && !(a & b)`"
        ],
        answer: 1,
        explanation: "For `a = 5, b = 3`, `5 ^ 3 = 6 != 0` and `(5 | 3) && !(5 & 3) = 0` (`fails!`), while `a != b` gives `1` even though both are truthy! Normalizing with `!a != !b` turns any non-zero into `0` and `0` into `1`, returning `1` iff exact truth values differ."
      },
      {
        id: "c-s36-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Increment Inside switch-while",
        syllabusTopic: "Control Flow Simulation",
        question: "What integer output is printed by this `while` + `switch` loop?",
        code: `#include <stdio.h>
int main(void) {
    int n = 1, acc = 0;
    while (n <= 4) {
        switch (n) {
            case 1: acc += 3; n += 2; break;
            case 3: acc += 5; n += 1; break;
            case 4: acc += 7; n += 2; break;
            default: n++;
        }
    }
    printf("%d", acc);
    return 0;
}`,
        answer: 15,
        explanation: "`n=1`: `acc = 3`, `n = 3`. Next iter `n=3`: `acc = 8`, `n = 4`. Next iter `n=4`: `acc = 15`, `n = 6` (`6 <= 4` exits). Final `acc = 15`."
      },
      {
        id: "c-s36-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static + Pass-by-Pointer Recursion",
        syllabusTopic: "Recursion Parameter & Static Mix",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int run(int *p, int k) {
    static int s = 1;
    if (k == 0) return *p;
    *p += s;
    s += 2;
    return run(p, k - 1) + 1;
}
int main(void) {
    int x = 2;
    int r = run(&x, 3);
    printf("%d", r + x);
    return 0;
}`,
        answer: 25,
        explanation: "Trace `*p` (`x`): `k=3`: `x = 2+1 = 3`, `s=3`; `k=2`: `x = 3+3 = 6`, `s=5`; `k=1`: `x = 6+5 = 11`, `s=7`; `k=0` returns `11`. Unwinding adds `+1` three times: `r = 11 + 3 = 14`, and `x = 11`. Sum `14 + 11 = 25`."
      },
      {
        id: "c-s36-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Increment Pitfall",
        syllabusTopic: "Strings & Pointer Precedence",
        question: "Trace `char s[] = \"XYZ\"; char *p = s; char c = (*p)++;`. What are `c` and `s` after execution?",
        options: [
          "`c = 'Y', s = \"XYZ\"`",
          "`c = 'X', s = \"YYZ\"`",
          "`c = 'Y', s = \"YYZ\"`",
          "`c = 'X', p` points to `'Y'`"
        ],
        answer: 1,
        explanation: "`(*p)++` reads `*p` (`s[0] = 'X'`) into `c`, then post-increments the character `*p` itself from `'X'` to `'Y'` (`mutating s to \"YYZ\"`), leaving pointer `p` pointing at `s[0]`!"
      },
      {
        id: "c-s36-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Offset Sum Trace",
        syllabusTopic: "Multidimensional Pointers",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a[3][3] = {{3, 6, 9}, {12, 15, 18}, {21, 24, 27}};
    int *p = &a[1][1];
    printf("%d", p[-2] + p[3]);
    return 0;
}`,
        answer: 33,
        explanation: "`p` points to element index `4` (`a[1][1] = 15`). `p[-2]` reads index `2` (`a[0][2] = 9`). `p[3]` reads index `7` (`a[2][1] = 24`). Sum `9 + 24 = 33`."
      },
      {
        id: "c-s36-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Array Stride Offset",
        syllabusTopic: "Pointer to Pointer",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {2, 4, 8, 16, 32};
    int *ptrs[] = {a, a + 2, a + 4};
    int **pp = ptrs;
    pp += 2;
    printf("%d", **pp + *(*(pp - 1) + 1));
    return 0;
}`,
        answer: 48,
        explanation: "`pp` points to `ptrs[2]` (`a + 4`), so `**pp = a[4] = 32`. `*(pp - 1)` is `ptrs[1]` (`a + 2`), so `*(*(pp - 1) + 1) = *(a + 3) = a[3] = 16`. Sum `32 + 16 = 48`."
      },
      {
        id: "c-s36-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Struct, Union & Enum Rules MSQ",
        syllabusTopic: "Composite Types in C",
        question: "Which statements about composite types in C are **TRUE**? (Choose ALL that apply)",
        options: [
          "Bit-fields CANNOT have arrays (`unsigned int b[3] : 2;` is invalid).",
          "Unnamed bit-field `unsigned int : 0;` forces alignment of the NEXT bit-field to the next storage unit boundary.",
          "Inside a `struct`, changing field ordering never alters `sizeof(struct)`.",
          "A `typedef` creates a type alias rather than a distinct incompatible type (`int` vs `typedef int MyInt` are assignment-compatible)."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are exact C rules (`zero-width bit-field forces alignment boundary`). (C) is false: reordering fields often eliminates internal padding bytes."
      },
      {
        id: "c-s36-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding With Nested Sub-Struct",
        syllabusTopic: "Nested Struct Alignment",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B` (`natural alignment`). Find `sizeof(struct Outer)`.",
        code: `struct Sub { char c; short s; };
struct Outer {
    char a;
    struct Sub b;
    int d;
};`,
        answer: 12,
        explanation: "`struct Sub` takes `4B` (`c(0) + pad(1) + s(2..3)`, alignment `2`). In `Outer`: `a` (`0`) + `1B` pad (`1`) -> `b` (`2..5`, `4B`) -> `2B` pad (`6..7`) -> `d` (`8..11`). Total = `12` bytes."
      },
      {
        id: "c-s36-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Passing Null Trap",
        syllabusTopic: "Heap Ownership Transfer",
        question: "What happens when `main()` executes `int x = 10; free(&x);`?",
        options: [
          "`x` resets to `0`",
          "Undefined Behavior (calling `free()` on stack memory corrupts allocator state / crashes)",
          "Compile error (`stack variable cannot be passed to free`)",
          "Frees stack frame early"
        ],
        answer: 1,
        explanation: "`free()` expects a pointer returned by `malloc`/`calloc`/`realloc` (or `NULL`). Passing `&x` compiles (`int*` converts implicitly to `void*`) and crashes / invokes UB at runtime."
      },
      {
        id: "c-s36-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Print Value Reconstruction",
        syllabusTopic: "Recursion Stack Value",
        question: "What integer output is printed by `dec(3)`?",
        code: `#include <stdio.h>
int dec(int n) {
    if (n <= 0) return 1;
    return 2 * dec(n - 1) + n;
}
int main(void) { printf("%d", dec(3)); return 0; }`,
        answer: 19,
        explanation: "`dec(0)=1`. `dec(1) = 2(1)+1 = 3`. `dec(2) = 2(3)+2 = 8`. `dec(3) = 2(8)+3 = 19`."
      },
      {
        id: "c-s36-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Preprocessor Macros Precedence Mix",
        syllabusTopic: "Macros Expansion",
        question: "What integer is printed by this preprocessor program?",
        code: `#include <stdio.h>
#define SQR(x) (x * x)
int main(void) {
    int a = 2, b = 3;
    printf("%d", SQR(a + b));
    return 0;
}`,
        answer: 11,
        explanation: "Because inner `x` lacks parentheses (`x * x`), `SQR(2 + 3)` expands to `(2 + 3 * 2 + 3) = 2 + 6 + 3 = 11`."
      },
      {
        id: "c-s36-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Array Decay in Arithmetic vs sizeof",
        syllabusTopic: "Pointer/Array Distinction",
        question: "Given `int arr[4] = {10, 20, 30, 40};` (`sizeof(int) = 4, pointer = 8`), what is `sizeof(arr) / sizeof(arr[0])`?",
        options: [
          "`2`",
          "`4`",
          "`8`",
          "`16`"
        ],
        answer: 1,
        explanation: "`sizeof(arr) = 16`, `sizeof(arr[0]) = 4`, so `16 / 4 = 4` (standard compile-time element-count idiom, ONLY works where `arr` has not decayed to a pointer!)."
      },
      {
        id: "c-s36-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Tail Length",
        syllabusTopic: "string.h Mutation Trace",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char a[16] = "EXAM";
    char b[] = "GATE";
    strncat(a, b, 2);
    printf("%zu", strlen(a) * 10 + (a[5] - 'A'));
    return 0;
}`,
        answer: 60,
        explanation: "`strncat(a, \"GATE\", 2)` appends `'G'` (`a[4]`) and `'A'` (`a[5]`) plus `'\\0'`, making `a = \"EXAMGA\"` (`strlen = 6`). `a[5] - 'A' = 'A' - 'A' = 0`. Output `6 * 10 + 0 = 60`."
      },
      {
        id: "c-s36-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Step Multiplication Bound",
        syllabusTopic: "While Loop Trace",
        question: "What integer output is printed by this `while` loop?",
        code: `#include <stdio.h>
int main(void) {
    int p = 1, s = 0;
    while (p < 50) {
        s += p;
        p *= 3;
    }
    printf("%d", s);
    return 0;
}`,
        answer: 40,
        explanation: "`p` values `< 50`: `1, 3, 9, 27` (`next is 81 >= 50`). Sum `1 + 3 + 9 + 27 = 40`."
      },
      {
        id: "c-s36-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Casting & Dispatch",
        syllabusTopic: "Function Pointers",
        question: "Which statement initializes a pointer `cmp` to `int compare(const void *a, const void *b)` cleanly?",
        options: [
          "`int (*cmp)(const void *, const void *) = compare;`",
          "`int *cmp(const void *, const void *) = compare;`",
          "`void *cmp = compare;` (`strict ISO C compliant`)",
          "`int cmp(const void *, const void *) = &compare;`"
        ],
        answer: 0,
        explanation: "`int (*cmp)(const void *, const void *)` is the exact function pointer type. Note ISO C forbids assigning a function pointer to `void*` (POSIX extension only)."
      },
      {
        id: "c-s36-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union Shared Bytes Modification",
        syllabusTopic: "Union Shared Storage",
        question: "Assume `short = 2B`, `char = 1B`. Trace `union U` and compute printed value:",
        code: `#include <stdio.h>
union U { char c[2]; short s; };
int main(void) {
    union U u;
    u.s = 0x0305; // little-endian: c[0]=5, c[1]=3
    u.c[1] = 2;
    printf("%d", u.s);
    return 0;
}`,
        answer: 517,
        explanation: "Writing `u.c[1] = 2` leaves `u.c[0] = 5` untouched, forming `0x0205 = 2 * 256 + 5 = 517`."
      },
      {
        id: "c-s36-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Precedence Assignment in Condition",
        syllabusTopic: "Operator Precedence & Short-Circuit",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a = 1, b = 2, c = 3;
    if ((a = 0) || (b = 5)) c = 9;
    printf("%d", a + b + c);
    return 0;
}`,
        answer: 14,
        explanation: "`(a = 0)` assigns `a = 0` and evaluates to `0` (`False`), so `||` proceeds to evaluate `(b = 5)` (`True`, `b = 5`). The `if` body sets `c = 9`. Sum `0 + 5 + 9 = 14`."
      },
      {
        id: "c-s36-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Static Scoping Shadowing Inside Loop",
        syllabusTopic: "Block Scope Shadowing",
        question: "What does this C block-scope shadowing loop print?",
        code: `int x = 1;
for (int i = 0; i < 3; i++) {
    int x = i + 5;
    if (i == 2) printf("%d", x);
}
printf("%d", x);`,
        options: [
          "`77`",
          "`71`",
          "`51`",
          "`11`"
        ],
        answer: 1,
        explanation: "Inner `int x = i + 5;` shadows outer `x = 1` inside the loop body (`prints 2 + 5 = 7` when `i == 2`). After the loop finishes, outer `x` is still `1`, printing `71`."
      }
    ]
  },

  // =========================================================================
  // SET 37: Mixed All-Topics C Practice XVII
  // =========================================================================
  {
    setIndex: 36,
    title: "Set 37: Mixed All-Topics C Practice XVII (Pointers, Bitwise, Recursion, Strings, Structs)",
    subtitle: "Full-syllabus GATE C mix covering enum switch, recursive string palindrome/reversal, 2D pointer arithmetic, integer promotion traps, malloc/free & struct offsetof/alignment.",
    checklist: [
      "Integer promotions, bitwise rotation & ternary associativity",
      "Dynamic memory ownership, string tokenization & multidimensional pointers",
      "Recursion call count formulas, storage classes & struct alignment padding",
    ],
    traps: [
      "Applying `strlen` to a `char` buffer lacking `'\\0'` triggers out-of-bounds scanning (UB).",
      "In C, `const` variables are NOT true compile-time constant expressions (`you CANNOT write const int N = 5; int a[N];` before C99 VLAs, and never for `static` globals or `case` labels!).",
    ],
    questions: [
      {
        id: "c-s37-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Bitwise Rotation Within 8 Bits",
        syllabusTopic: "Bitwise Left Rotation",
        question: "Rotate 8-bit unsigned value `x = 0xA5` (`0b1010_0101`) LEFT by `1` bit (`((x << 1) | (x >> 7)) & 0xFF`). What decimal value results?",
        answer: 75,
        explanation: "`0b1010_0101` rotated left by `1` bit wraps MSB `1` around to LSB: `0b0100_1011 = 64 + 8 + 2 + 1 = 75` (`0x4B`)."
      },
      {
        id: "c-s37-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · const Variable vs Array Size",
        syllabusTopic: "Constant Expressions in C",
        question: "Why does `const int N = 5; static int arr[N];` fail to compile in strict ISO C (`file scope` or `static`)?",
        options: [
          "`static` arrays are forbidden globally",
          "In C (unlike C++), a `const`-qualified variable is read-only storage, NOT an integer constant expression usable for static array bounds",
          "`N` must be `unsigned`",
          "`static` arrays cannot hold integers"
        ],
        answer: 1,
        explanation: "ISO C defines `const int N = 5` as a non-modifiable variable (`lvalue`), NOT an integer constant expression (`use #define N 5 or enum { N = 5 }` for static bounds and `case` labels!)."
      },
      {
        id: "c-s37-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static + Local Recursion Sum",
        syllabusTopic: "Recursion & Static Storage",
        question: "What integer output is printed by `f(4)`?",
        code: `#include <stdio.h>
int f(int n) {
    static int add = 0;
    if (n <= 1) return 1;
    add += 2;
    int t = f(n - 1);
    return t + add;
}
int main(void) { printf("%d", f(4)); return 0; }`,
        answer: 19,
        explanation: "Descending calls increment `add`: `f(4) -> add=2`, `f(3) -> add=4`, `f(2) -> add=6`, `f(1)` returns `1`. Unwinding adds `add = 6` in all `3` returning frames: `1 + 6 + 6 + 6 = 19`."
      },
      {
        id: "c-s37-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loops With Break & Continue",
        syllabusTopic: "Control Flow Simulation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int c = 0;
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= 4; j++) {
            if (j == i) continue;
            if (i + j >= 6) break;
            c++;
        }
    }
    printf("%d", c);
    return 0;
}`,
        answer: 8,
        explanation: "Count valid `(i, j)` increments: `i=1` (`j=2,3,4`: `3`); `i=2` (`j=1,3`: `2`); `i=3` (`j=1,2`: `2`); `i=4` (`j=1`: `1`). Total `3 + 2 + 2 + 1 = 8`."
      },
      {
        id: "c-s37-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy & Pointer Overlap Arithmetic",
        syllabusTopic: "Strings & Pointers",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[20] = "POINTER";
    char *p = s + 2;
    p[3] = '\\0';
    printf("%zu", strlen(s) * 10 + strlen(p));
    return 0;
}`,
        answer: 53,
        explanation: "`p = s + 2` (`\"INTER\"`). Writing `p[3] = '\\0'` puts null byte at `s[5]`, truncating `s` to `\"POINT\"` (`strlen = 5`) and `p` to `\"INT\"` (`strlen = 3`). Output `5 * 10 + 3 = 53`."
      },
      {
        id: "c-s37-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Decay Arithmetic",
        syllabusTopic: "Array-Pointer Equivalence",
        question: "Given `int A[3][4];`, which expression has value identical to `&A[2][1]` (`assuming in-bounds address`)?",
        options: [
          "`A[2] + 1`",
          "`*(A + 2) + 1`",
          "`&A[0][0] + 9`",
          "All three expressions evaluate to `&A[2][1]`"
        ],
        answer: 3,
        explanation: "`A[2]` and `*(A + 2)` both decay to `int*` pointing at `&A[2][0]`, so `+ 1` yields `&A[2][1]`. Flattened offset is `2*4 + 1 = 9`, so `&A[0][0] + 9` matches as well."
      },
      {
        id: "c-s37-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer to Array Swap Logic",
        syllabusTopic: "Pointers & Parameter Mutation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
void rot(int *a, int *b, int *c) {
    int t = *a; *a = *b; *b = *c; *c = t;
}
int main(void) {
    int x = 1, y = 2, z = 3;
    rot(&x, &y, &z);
    rot(&x, &y, &z);
    printf("%d", 100*x + 10*y + z);
    return 0;
}`,
        answer: 312,
        explanation: "Start `(1, 2, 3)`. First `rot` shifts left -> `(2, 3, 1)`. Second `rot` shifts left -> `(3, 1, 2)`. Result `312`."
      },
      {
        id: "c-s37-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding With Nested Array",
        syllabusTopic: "Struct Alignment Padding",
        question: "Assume `char = 1B`, `int = 4B`, `double = 8B`. What is `sizeof(struct S)`?",
        code: `struct S {
    int a[3];
    char b[5];
    double c;
};`,
        answer: 32,
        explanation: "`a[3]` occupies `0..11` (`12B`). `b[5]` occupies `12..16` (`5B`), followed by `7B` padding (`17..23`) so `double c` aligns to `8B` at `24..31`. Total = `32` bytes."
      },
      {
        id: "c-s37-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointers, Recursion & Scope MSQ",
        syllabusTopic: "C Semantics Review",
        question: "Which statements are **TRUE** in ISO C? (Choose ALL that apply)",
        options: [
          "The return address and automatic variables of each active function call sit on the call stack.",
          "`void (*f)(void)` is a pointer to a function taking no parameters and returning nothing.",
          "A `static` local variable is re-initialized on EVERY recursive entry.",
          "`char *s = \"abc\";` cannot safely be altered via `*s = 'x';`."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) hold cleanly. (C) is false: a `static` local initializer runs strictly ONCE before/upon first initialization, never on recursive re-entries."
      },
      {
        id: "c-s37-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Digit Product",
        syllabusTopic: "Recursion Return Tracing",
        question: "What integer output is printed by `p(234)`?",
        code: `#include <stdio.h>
int p(int n) {
    if (n < 10) return n;
    return (n % 10) * p(n / 10);
}
int main(void) { printf("%d", p(234)); return 0; }`,
        answer: 24,
        explanation: "`p(234) = 4 * p(23) = 4 * 3 * p(2) = 4 * 3 * 2 = 24`."
      },
      {
        id: "c-s37-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Do-While Semicolon & False Condition",
        syllabusTopic: "do-while Execution Guarantee",
        question: "How many times does `sum += x;` execute when `int x = 10, sum = 0; do { sum += x; } while (x < 5);`?",
        options: [
          "`0`",
          "`1`",
          "`5`",
          "Infinite loop"
        ],
        answer: 1,
        explanation: "`do-while` tests its condition AFTER executing the body once (`sum = 10`, then `10 < 5` is False -> exits)."
      },
      {
        id: "c-s37-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic 1D Allocation Pointer Math",
        syllabusTopic: "malloc & Pointer Subscripting",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)malloc(5 * sizeof(int));
    for (int i = 0; i < 5; i++) p[i] = (i + 1) * (i + 1);
    int ans = *(p + 4) - *(p + 1);
    free(p);
    printf("%d", ans);
    return 0;
}`,
        answer: 21,
        explanation: "`p = {1, 4, 9, 16, 25}`. `*(p + 4) = 25`, `*(p + 1) = 4`. Difference `25 - 4 = 21`."
      },
      {
        id: "c-s37-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Enum Bitwise OR Masking",
        syllabusTopic: "Enumerations & Bitwise",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
enum Flags { A = 1, B = 2, C = 4, D = 8 };
int main(void) {
    int f = A | C | D;
    f ^= (B | C);
    printf("%d", f);
    return 0;
}`,
        answer: 11,
        explanation: "`f = 1 + 4 + 8 = 13`. `B | C = 2 + 4 = 6`. `13 XOR 6 = 0b1101 ^ 0b0110 = 0b1011 = 11` (`A | B | D`)."
      },
      {
        id: "c-s37-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Ternary Value Return Type Promotion",
        syllabusTopic: "Pointer Compatibility in Ternary",
        question: "Suppose `int x = 5;`, what is wrong (warning/error) with `(x > 0) ? &x : 10` in strict C?",
        options: [
          "Nothing, ternary converts `10` to `&x`",
          "Second and third operands mix incompatible types `int *` and non-zero integer `10` (`only integer constant 0/NULL is compatible with a pointer operand!`)",
          "`&x` cannot appear in ternary expressions",
          "Always crashes at runtime"
        ],
        answer: 1,
        explanation: "In C ternary `cond ? e1 : e2`, if `e1` is a pointer (`int *`), `e2` must be a compatible pointer or null pointer constant `0`/`NULL` (`non-zero 10 fails constraint check`)."
      },
      {
        id: "c-s37-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Swapping Array Elements",
        syllabusTopic: "Pointer Indirection",
        question: "What integer output is printed by this pointer trace?",
        code: `#include <stdio.h>
int main(void) {
    int x = 4, y = 9;
    int *p = &x, *q = &y;
    int **pp = &p;
    **pp += *q;
    pp = &q;
    **pp -= 3;
    printf("%d", x * 10 + y);
    return 0;
}`,
        answer: 136,
        explanation: "Initially `pp = &p`, so `**pp += *q` executes `x += y` (`x = 4 + 9 = 13`). Next `pp = &q` switches target to `q`, so `**pp -= 3` executes `y -= 3` (`y = 9 - 3 = 6`). Output `13 * 10 + 6 = 136`."
      },
      {
        id: "c-s37-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Macro + Ternary Precedence Interaction",
        syllabusTopic: "Preprocessor Precedence",
        question: "What integer is printed by `main()`?",
        code: `#include <stdio.h>
#define SUB(a, b) a - b
int main(void) {
    printf("%d", 10 * SUB(8, 3));
    return 0;
}`,
        answer: 77,
        explanation: "Expands to `10 * 8 - 3 = 80 - 3 = 77` (NOT `10 * 5 = 50`!)."
      },
      {
        id: "c-s37-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Tail Call Stack Optimization",
        syllabusTopic: "Tail Recursion Properties",
        question: "Which recursive C function below is **strictly tail-recursive**?",
        options: [
          "`int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }`",
          "`int f(int n, int acc) { return n <= 1 ? acc : f(n - 1, n * acc); }`",
          "`int f(int n) { return n <= 1 ? n : f(n - 1) + f(n - 2); }`",
          "`void f(int n) { if (n > 0) { f(n - 1); printf(\"%d\", n); } }`"
        ],
        answer: 1,
        explanation: "Only `(B)` immediately returns the result of its single recursive call with zero pending operations afterward (`(A)` multiplies after returning, `(C)` has two calls and adds, `(D)` calls `printf` afterward)."
      },
      {
        id: "c-s37-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union With Bit-Field + Int Overlay",
        syllabusTopic: "Unions & Struct Size",
        question: "Assume `sizeof(unsigned int) = 4`, `char = 1B`. What is `sizeof(union Word)`?",
        code: `union Word {
    unsigned int full;
    struct {
        unsigned int lo : 8;
        unsigned int mid : 8;
        unsigned int hi : 16;
    } parts;
};`,
        answer: 4,
        explanation: "`8 + 8 + 16 = 32` bits fits cleanly inside a single 4-byte `unsigned int` unit, matching `unsigned int full` -> `4` bytes."
      },
      {
        id: "c-s37-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Skip Loop",
        syllabusTopic: "Linked Struct Traversal",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
    struct Node d = {40, NULL}, c = {30, &d}, b = {20, &c}, a = {10, &b};
    struct Node *p = &a;
    while (p && p->next) {
        p->v += p->next->v;
        p = p->next->next;
    }
    printf("%d", a.v + c.v);
    return 0;
}`,
        answer: 100,
        explanation: "Iter 1 (`p = &a`): `a.v = 10 + 20 = 30`, jumps to `p = &c`. Iter 2 (`p = &c`): `c.v = 30 + 40 = 70`, jumps to `d.next = NULL` -> loop exits. Sum `30 + 70 = 100`."
      },
      {
        id: "c-s37-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Return Pointer Advance",
        syllabusTopic: "Pointer-Based String Copy Loop",
        question: "What does the classic C idiom `while ((*dst++ = *src++));` accomplish (`assuming dst has adequate space`)?",
        options: [
          "Copies every character EXCEPT the `'\\0'` null terminator",
          "Copies the entire string INCLUDING `'\\0'` (`loop stops right after assigning 0`), leaving both `dst` and `src` 1 byte past `'\\0'`",
          "Triggers infinite loop because assignment returns `dst`",
          "Fails to copy the first character due to post-increment"
        ],
        answer: 1,
        explanation: "Assignment `*dst++ = *src++` writes the character first, returns the copied character value (`loops until `'\\0'` = `0` is copied!`), and post-increments both pointers."
      }
    ]
  },

  // =========================================================================
  // SET 38: Mixed All-Topics C Practice XVIII
  // =========================================================================
  {
    setIndex: 37,
    title: "Set 38: Mixed All-Topics C Practice XVIII (Full-Syllabus Mastery Set)",
    subtitle: "Full-syllabus GATE C mix covering pointer-vs-pointer comparisons, bitwise parity tricks, static shadowing recursion, malloc/realloc sizes & struct array offsets.",
    checklist: [
      "Operator precedence, short-circuiting & unsigned integer wraparound",
      "Recursion call-stack unwinding, static accumulation & loop invariants",
      "Array decay, double indirection, string functions & struct alignment",
    ],
    traps: [
      "`unsigned int u = 0; u--;` yields `UINT_MAX` (`strictly valid modular wrap`), NEVER negative!",
      "Array subscripts `a[i]` evaluate `*(a + i)`, meaning negative index `p[-k]` is legal as long as the resulting pointer remains inside the same array object!",
    ],
    questions: [
      {
        id: "c-s38-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Character & Integer Promotion Sum",
        syllabusTopic: "Data Types & ASCII",
        question: "What integer output is printed by `printf(\"%d\", ('F' - 'A') * 10 + ('9' - '2'));`?",
        answer: 57,
        explanation: "`'F' - 'A' = 5`, `'9' - '2' = 7`. `5 * 10 + 7 = 57`."
      },
      {
        id: "c-s38-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Set/Clear/Test Expression",
        syllabusTopic: "Bitwise Manipulation",
        question: "Given `unsigned int x = 0x39u;` (`57`), what decimal integer is printed after executing `x ^= (1u << 4); x |= (1u << 1);`?",
        answer: 43,
        explanation: "`0x39 = 0b0011_1001` (`57`). Toggling bit 4 (`16`): bit 4 flips `1 -> 0` (`57 - 16 = 41 = 0b0010_1001`). Setting bit 1 (`2`): `41 | 2 = 43` (`0b0010_1011`)."
      },
      {
        id: "c-s38-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer & Void* Compatibility",
        syllabusTopic: "C Type Safety Rules",
        question: "Which statement compiles WITHOUT any constraint violation or UB when `int cmp(int a, int b) { return a - b; }`?",
        options: [
          "`int (*fp)(int, int) = &cmp; printf(\"%d\", (*fp)(8, 3));`",
          "`int *fp(int, int) = cmp;`",
          "`void (*fp)(void) = cmp; fp();`",
          "`int (*fp)(int) = cmp;`"
        ],
        answer: 0,
        explanation: "`int (*fp)(int, int) = &cmp;` matches exact signature and calling `(*fp)(8, 3)` prints `5`. Calling through a mismatched function pointer signature `(C)` is **Undefined Behavior** in ISO C!"
      },
      {
        id: "c-s38-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Sum Over Triangular Indices",
        syllabusTopic: "Nested Loops",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            sum += (i - j);
        }
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 10,
        explanation: "`i=1`: `0`. `i=2`: `1 + 0 = 1`. `i=3`: `2 + 1 + 0 = 3`. `i=4`: `3 + 2 + 1 + 0 = 6`. Total `0 + 1 + 3 + 6 = 10`."
      },
      {
        id: "c-s38-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Fibonacci Count + Static Bias",
        syllabusTopic: "Static Variable & Recursion",
        question: "What integer output is printed by `main()`?",
        code: `#include <stdio.h>
int t(int n) {
    static int calls = 0;
    calls++;
    if (n <= 1) return calls;
    int a = t(n - 1);
    int b = t(n - 2);
    return a + b;
}
int main(void) {
    printf("%d", t(2));
    return 0;
}`,
        answer: 5,
        explanation: "`t(2)` increments `calls=1`, calls `a = t(1)` (`calls=2`, returns `2`), then calls `b = t(0)` (`calls=3`, returns `3`). `a + b = 2 + 3 = 5`."
      },
      {
        id: "c-s38-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy + Pointer Overwrite",
        syllabusTopic: "String Buffer Pointers",
        question: "What integer output is printed (`recall ASCII '0' = 48`)?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[10] = "12345";
    s[2] = '0';
    printf("%zu", strlen(s) * 10 + (s[2] - '0'));
    return 0;
}`,
        answer: 50,
        explanation: "Watch the character literal! `'0'` (`ASCII 48`) is NOT the null terminator `'\\0'` (`ASCII 0`), so `s` becomes `\"12045\"` (`strlen = 5`) and `s[2] - '0' = 0`! Output `5 * 10 + 0 = 50`."
      },
      {
        id: "c-s38-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · `'0'` vs `'\\0'` Classic Trap",
        syllabusTopic: "Null Byte vs Digit Zero",
        question: "What happens if someone accidentally ends a C char array with `buf[i] = '0';` instead of `buf[i] = '\\0';`?",
        options: [
          "Both `'0'` and `'\\0'` have numeric ASCII value `0`",
          "`'0'` has ASCII value `48` (visible digit zero!), so `strlen`/`printf(\"%s\")` keeps reading past `buf[i]` looking for `0`",
          "Compile-time warning converted to error",
          "`'\\0'` prints digit `0` on stdout"
        ],
        answer: 1,
        explanation: "`'0'` is decimal `48`, whereas `'\\0'` is decimal `0` (string NUL terminator)."
      },
      {
        id: "c-s38-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Passing & Offset Access",
        syllabusTopic: "2D Arrays & Indexing",
        question: "What integer output is printed by `main()`?",
        code: `#include <stdio.h>
int val(int (*p)[3], int r, int c) {
    return *(*(p + r) + c);
}
int main(void) {
    int a[3][3] = {{1, 3, 5}, {2, 4, 6}, {7, 8, 9}};
    printf("%d", val(a, 1, 2) + val(a, 2, 0));
    return 0;
}`,
        answer: 13,
        explanation: "`val(a, 1, 2) = a[1][2] = 6`. `val(a, 2, 0) = a[2][0] = 7`. Sum `6 + 7 = 13`."
      },
      {
        id: "c-s38-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Storage Class extern / static / auto MSQ",
        syllabusTopic: "Storage Classes",
        question: "Which storage-class statements are **TRUE** in C? (Choose ALL that apply)",
        options: [
          "`auto` cannot be specified on global file-scope variable declarations.",
          "Uninitialized `auto` local variables hold indeterminate garbage until assigned.",
          "`register` variables MUST reside inside automatic function scope (cannot be global).",
          "`static` variables inside a function must be initialized with a compile-time constant expression in C."
        ],
        answer: [0, 1, 2, 3],
        explanation: "ALL FOUR statements are exact ISO C language rules (`unlike C++, static local variables in C CANNOT be initialized with runtime expressions like static int k = x;`)."
      },
      {
        id: "c-s38-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Bit-Field Boundary & Normal Int",
        syllabusTopic: "Struct Sizing & Alignment",
        question: "Assume `int = 4B` (`4B` aligned). Compute `sizeof(struct Entry)`.",
        code: `struct Entry {
    int type;
    unsigned int active : 1;
    unsigned int priority : 3;
    int value;
};`,
        answer: 12,
        explanation: "`type` sits at `0..3` (`4B`). Both bit-fields (`4` bits) pack inside one `4B` `unsigned int` storage unit at `4..7`. `value` sits at `8..11` (`4B`). Total `12` bytes across standard ABIs."
      },
      {
        id: "c-s38-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Array Matrix Sum",
        syllabusTopic: "malloc Matrix Row Allocation",
        question: "What integer output is printed by this heap matrix code?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *m[2];
    m[0] = (int *)malloc(3 * sizeof(int));
    m[1] = (int *)malloc(3 * sizeof(int));
    for (int i = 0; i < 3; i++) { m[0][i] = i + 1; m[1][i] = (i + 1) * 10; }
    int s = m[0][2] + m[1][1];
    free(m[0]); free(m[1]);
    printf("%d", s);
    return 0;
}`,
        answer: 23,
        explanation: "`m[0][2] = 3` and `m[1][1] = 20`. Sum `3 + 20 = 23`."
      },
      {
        id: "c-s38-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dereference + Pointer Arithmetic Equality",
        syllabusTopic: "Array-Pointer Equivalences",
        question: "Given `int x[] = {10, 20, 30, 40};`, which expression does **NOT** evaluate to `30`?",
        options: [
          "`*(x + 2)`",
          "`2[x]`",
          "`*x + 2`",
          "`*(2 + x)`"
        ],
        answer: 2,
        explanation: "`*x + 2` parses as `(*x) + 2 = 10 + 2 = 12` (because dereference `*` has higher precedence than `+`!). All other three evaluate `x[2] = 30`."
      },
      {
        id: "c-s38-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Search Calls With Trace",
        syllabusTopic: "Recursive Step Trace",
        question: "What integer output is printed by `f(3, 4)` (`Ackermann-like small base trace`)?",
        code: `#include <stdio.h>
int f(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return f(m - 1, 1);
    return f(m - 1, f(m, n - 1));
}
int main(void) { printf("%d", f(2, 2)); return 0; }`,
        answer: 7,
        explanation: "Ackermann `A(0, n) = n + 1`; `A(1, n) = n + 2`; `A(2, n) = 2n + 3`. Here `f(2, 2) = 2(2) + 3 = 7`."
      },
      {
        id: "c-s38-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Comma + Ternary Control Step",
        syllabusTopic: "Operator Precedence",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a = 4, b = 7;
    int r = (a += 2, b -= 1, a * b);
    printf("%d", r);
    return 0;
}`,
        answer: 36,
        explanation: "Comma evaluates left-to-right: `a = 6`, `b = 6`, then yields `6 * 6 = 36`."
      },
      {
        id: "c-s38-q15",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · switch Missing break Fallthrough + Default",
        syllabusTopic: "Control Flow switch",
        question: "What prints if `int k = 1; switch (k) { case 1: printf(\"A\"); case 2: printf(\"B\"); default: printf(\"C\"); }`?",
        options: [
          "`A`",
          "`AB`",
          "`ABC`",
          "`AC`"
        ],
        answer: 2,
        explanation: "Without any `break;` statements, execution enters `case 1` and cascades through `case 2` and `default`, printing `ABC`."
      },
      {
        id: "c-s38-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Passing Function Table",
        syllabusTopic: "Function Pointers",
        question: "What integer output is printed by this dispatch?",
        code: `#include <stdio.h>
int f1(int a) { return a + 5; }
int f2(int a) { return a * 2; }
int apply2(int (*g)(int), int v) { return g(g(v)); }
int main(void) {
    printf("%d", apply2(f1, 3) + apply2(f2, 3));
    return 0;
}`,
        answer: 25,
        explanation: "`apply2(f1, 3) = f1(f1(3)) = f1(8) = 13`. `apply2(f2, 3) = f2(f2(3)) = f2(6) = 12`. Sum `13 + 12 = 25`."
      },
      {
        id: "c-s38-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union Size & Member Mutation Check",
        syllabusTopic: "Unions",
        question: "Assume `char = 1B`, `int = 4B`, `long long = 8B`. Compute `sizeof(union U) + sizeof(struct S)`.",
        code: `union U { char c; int i; long long ll; };
struct S { char c; int i; long long ll; };`,
        answer: 24,
        explanation: "`sizeof(union U) = 8` (`largest member long long = 8`). `sizeof(struct S)`: `c(0) + pad(1..3) + i(4..7) + ll(8..15) = 16`. Sum `8 + 16 = 24`."
      },
      {
        id: "c-s38-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Function Scoping Sum",
        syllabusTopic: "Static Storage Lifetime",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int nxt(int k) {
    static int s = 1;
    s = s * k;
    return s;
}
int main(void) {
    int a = nxt(2);
    int b = nxt(3);
    int c = nxt(4);
    printf("%d", a + b + c);
    return 0;
}`,
        answer: 32,
        explanation: "`a = 1*2 = 2`, `b = 2*3 = 6`, `c = 6*4 = 24`. Sum `2 + 6 + 24 = 32`."
      },
      {
        id: "c-s38-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Pointer Memory Trap",
        syllabusTopic: "Linked Node Memory",
        question: "When freeing every node of a singly linked list `while (head) { free(head); head = head->next; }`, why does this loop trigger **Undefined Behavior**?",
        options: [
          "`while (head)` loops infinitely",
          "Reads `head->next` **AFTER** calling `free(head)` (use-after-free bug!)",
          "`free()` cannot accept struct pointers",
          "Skips the last node"
        ],
        answer: 1,
        explanation: "You MUST cache `struct Node *next = head->next;` BEFORE `free(head);` so you never dereference a freed pointer!"
      },
      {
        id: "c-s38-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Cast Alignment Distance",
        syllabusTopic: "Pointer Difference Casting",
        question: "Given `double arr[6];` (`sizeof(double) = 8`), what integer is printed by `printf(\"%td\", (&arr[5] - &arr[1]) + ((int *)&arr[3] - (int *)&arr[1]));` (`assuming sizeof(int) = 4`)?",
        answer: 8,
        explanation: "`&arr[5] - &arr[1] = 4` doubles. Two doubles span `16` bytes, so `(int *)&arr[3] - (int *)&arr[1] = 16 / 4 = 4` ints. Sum `4 + 4 = 8`."
      }
    ]
  },

  // =========================================================================
  // SET 39: Mixed All-Topics C Practice XIX
  // =========================================================================
  {
    setIndex: 38,
    title: "Set 39: Mixed All-Topics C Practice XIX (Pre-Mock Intensive)",
    subtitle: "High-difficulty mixed GATE C practice covering string literal pointers, recursive array partitioning, union padding, pointer casting, bit-manipulation & switch fallthrough.",
    checklist: [
      "Complex C declarations (pointer-to-array vs function-pointer arrays)",
      "Deep recursion traces, static/extern shadowing & loop invariants",
      "String mutation, dynamic allocation ownership & alignment arithmetic",
    ],
    traps: [
      "`int *p[3];` is an **array of 3 pointers**, whereas `int (*p)[3];` is a **single pointer to an array of 3 ints** (`sizeof` differs sharply!)!",
      "In C, `if (a = b)` assigns `b` into `a` cleanly without warning if wrapped in extra `((a = b))` — always verify `=` vs `==`!",
    ],
    questions: [
      {
        id: "c-s39-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Pointer Array vs Array Pointer sizeof",
        syllabusTopic: "(*p)[N] vs *p[N]",
        question: "On a 64-bit machine (`sizeof(int) = 4, sizeof(pointer) = 8`), declare `int *a[5];` and `int (*b)[5];`. What is `sizeof(a) + sizeof(b)`?",
        answer: 48,
        explanation: "`a` is an array of `5` pointers (`5 * 8 = 40` bytes). `b` is ONE pointer (`8` bytes). Sum `40 + 8 = 48`."
      },
      {
        id: "c-s39-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Check Exact One Bit Set",
        syllabusTopic: "Bitwise Formulas",
        question: "Using `(x & (x - 1)) == 0 && x != 0`, count how many integers in the array `{0, 1, 2, 3, 4, 6, 8, 12, 16, 20}` make the expression evaluate to `1` (`True`): output that integer count.",
        answer: 5,
        explanation: "Powers of 2 present in `{0, 1, 2, 3, 4, 6, 8, 12, 16, 20}`: `1, 2, 4, 8, 16` -> `5` numbers (`0` is excluded by `x != 0`)."
      },
      {
        id: "c-s39-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Increment Inside Condition Check",
        syllabusTopic: "for-loop Edge Evaluation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int i, s = 0;
    for (i = 0; i++ < 3; ) s += i;
    printf("%d", s * 10 + i);
    return 0;
}`,
        answer: 64,
        explanation: "Start `i=0`: `0<3` (`True, i becomes 1`) -> `s+=1`; `1<3` (`i=2`) -> `s+=2`; `2<3` (`i=3`) -> `s+=3`; `3<3` (`False, i STILL becomes 4`!). `s = 6, i = 4` -> `6 * 10 + 4 = 64`."
      },
      {
        id: "c-s39-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Switch Case Fallthrough + Assignment",
        syllabusTopic: "switch Statements",
        question: "What does `int a = 2; switch (a) { case 1: a += 1; case 2: a += 2; case 3: a += 3; break; default: a = 0; } printf(\"%d\", a);` print?",
        options: [
          "`4`",
          "`7`",
          "`0`",
          "`2`"
        ],
        answer: 1,
        explanation: "Jumps to `case 2`: `a = 2 + 2 = 4`, falls through to `case 3`: `a = 4 + 3 = 7`, then `break` skips `default` -> prints `7`."
      },
      {
        id: "c-s39-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Both Static + Parameter Pointer",
        syllabusTopic: "Recursion Tracing",
        question: "Trace `foo(a, 4)` and state the printed integer:",
        code: `#include <stdio.h>
int foo(int *a, int n) {
    if (n <= 1) return *a;
    int m = n / 2;
    return foo(a, m) + foo(a + m, n - m);
}
int main(void) {
    int arr[] = {3, 7, 11, 5};
    printf("%d", foo(arr, 4));
    return 0;
}`,
        answer: 26,
        explanation: "Divide-and-conquer sum over `{3, 7, 11, 5}`: `(3 + 7) + (11 + 5) = 26`."
      },
      {
        id: "c-s39-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Overlap vs Non-Overlap Slice",
        syllabusTopic: "Strings & Pointers",
        question: "What integer output is printed by this character manipulation snippet?",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "GATE_C_EXAM";
    char *p = s + 5;
    p[1] = '+';
    printf("%d", (s[6] == '+') * 100 + (p[2] - 'A'));
    return 0;
}`,
        answer: 104,
        explanation: "`p = s + 5` (`\"C_EXAM\"`). `p[1] = '+'` modifies `s[6]` to `'+'`, so `s[6] == '+'` is `1`. `p[2]` is `s[7] = 'E'`, so `'E' - 'A' = 4`. Output `1 * 100 + 4 = 104`."
      },
      {
        id: "c-s39-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer to Constant Array vs Constant Pointer",
        syllabusTopic: "Qualifiers on Pointers",
        question: "If `int a[4] = {1, 2, 3, 4};`, what does `const int (*p)[4] = &a;` disallow?",
        options: [
          "`p = &a;`",
          "`(*p)[0] = 99;`",
          "`int v = (*p)[2];`",
          "Passing `p` to another function expecting `const int (*)[4]`"
        ],
        answer: 1,
        explanation: "`const int (*p)[4]` points to a 4-element `const int` array, preventing mutations like `(*p)[0] = 99;` through `p`."
      },
      {
        id: "c-s39-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Matrix Row Pointer Increment",
        syllabusTopic: "2D Array Memory Stepping",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int mat[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};
    int (*rp)[4] = mat;
    rp++;
    printf("%d", (*rp)[0] + *(*(rp + 1) + 3));
    return 0;
}`,
        answer: 17,
        explanation: "`rp` points to row `1` (`{5, 6, 7, 8}`): `(*rp)[0] = 5`. `*(rp + 1)` is row `2`, col `3`: `mat[2][3] = 12`. Sum `5 + 12 = 17`."
      },
      {
        id: "c-s39-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Macros vs Inline Functions MSQ",
        syllabusTopic: "Preprocessor Best Practices",
        question: "Compare `#define SQ(x) ((x)*(x))` with `static inline int sq(int x) { return x * x; }`. Which statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "`SQ(i++)` evaluates `i++` twice (Undefined Behavior / double increment), whereas `sq(i++)` increments `i` strictly ONCE.",
          "`sq(x)` performs compile-time parameter type checking, whereas macro `SQ(x)` is purely textual.",
          "`SQ(x)` can execute even on `double` or `long` without writing separate overloads.",
          "Macros have their own stack frame during execution."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) accurately contrast C macros and inline functions. (D) is false: macros expand inline at preprocessing time with zero function call or stack frame."
      },
      {
        id: "c-s39-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding Tight vs Loose",
        syllabusTopic: "Struct Alignment",
        question: "Assume `char = 1B`, `int = 4B`, `double = 8B`. Compute `sizeof(struct Tight) + sizeof(struct Loose)`.",
        code: `struct Tight { double d; int i; char c1; char c2; };
struct Loose { char c1; double d; char c2; int i; };`,
        answer: 40,
        explanation: "`Tight`: `d(0..7) + i(8..11) + c1(12) + c2(13) + 2B_pad(14..15) = 16`. `Loose`: `c1(0) + 7B_pad(1..7) + d(8..15) + c2(16) + 3B_pad(17..19) + i(20..23) = 24`. Sum `16 + 24 = 40`."
      },
      {
        id: "c-s39-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Heap Resize String Copy",
        syllabusTopic: "malloc + strcpy Trace",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
int main(void) {
    char *p = (char *)malloc(12);
    strcpy(p, "GATE");
    strcat(p, "27");
    int res = strlen(p) * 10 + (p[5] - '0');
    free(p);
    printf("%d", res);
    return 0;
}`,
        answer: 67,
        explanation: "`p` holds `\"GATE27\"` (`strlen = 6`). `p[5] = '7'`, so `'7' - '0' = 7`. Output `6 * 10 + 7 = 67`."
      },
      {
        id: "c-s39-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Function Call Evaluation Trap",
        syllabusTopic: "Sequenced vs Unspecified Argument Order",
        question: "In `printf(\"%d %d\", f(), g());`, if BOTH `f()` and `g()` mutate the same global variable `x`, what does the C standard say about execution?",
        options: [
          "`f()` is guaranteed to run strictly BEFORE `g()`",
          "`g()` is guaranteed to run strictly BEFORE `f()`",
          "The **order of evaluation** of function arguments (`f()` vs `g()`) is **UNSPECIFIED** by ISO C (`though non-overlapping, never interleaved`)",
          "Both arguments run in parallel threads automatically"
        ],
        answer: 2,
        explanation: "ISO C leaves the evaluation order of function call arguments **unspecified** (different compilers/optimizations may call `f()` first or `g()` first!)."
      },
      {
        id: "c-s39-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Stack Unwinding Odd/Even",
        syllabusTopic: "Recursion Call Tracing",
        question: "What integer output is printed by `fn(6)`?",
        code: `#include <stdio.h>
int fn(int n) {
    if (n <= 0) return 0;
    if (n % 2 == 1) return n + fn(n - 2);
    return fn(n - 1) + 1;
}
int main(void) { printf("%d", fn(6)); return 0; }`,
        answer: 10,
        explanation: "`fn(6) = fn(5) + 1`. `fn(5) = 5 + fn(3)`. `fn(3) = 3 + fn(1)`. `fn(1) = 1 + fn(-1) = 1`. Unwinding: `fn(3) = 4 -> fn(5) = 9 -> fn(6) = 10`."
      },
      {
        id: "c-s39-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Array Indirection",
        syllabusTopic: "Pointer to Pointer",
        question: "What integer output is printed by this snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {10, 20, 30, 40};
    int *p[] = {a + 1, a + 3, a};
    int **q = p + 1;
    printf("%d", **q + *(*(q - 1) + 1));
    return 0;
}`,
        answer: 70,
        explanation: "`q = p + 1` points to `p[1] = a + 3`, so `**q = a[3] = 40`. `*(q - 1) = p[0] = a + 1`, so `*(*(q - 1) + 1) = *(a + 2) = a[2] = 30`. Sum `40 + 30 = 70`."
      },
      {
        id: "c-s39-q15",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Zero-Bitfield Alignment Boundary",
        syllabusTopic: "Bit-Fields",
        question: "Inside `struct Flags { unsigned int a : 3; unsigned int : 0; unsigned int b : 5; };`, what is the purpose of the unnamed zero-width bit-field `unsigned int : 0;`?",
        options: [
          "Deletes member `a` at compile time",
          "Forces subsequent bit-field `b` to start at the **next `unsigned int` storage unit alignment boundary**",
          "Makes `struct Flags` take `0` bytes",
          "Sets default values of `a` and `b` to `0`"
        ],
        answer: 1,
        explanation: "A `: 0` bit-field instructs the compiler to stop packing into the current allocation unit and align the following bit-field on a fresh unit boundary (`making sizeof(struct Flags) = 8` on 32-bit `int`)."
      },
      {
        id: "c-s39-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Ternary Bitwise Odd Parity",
        syllabusTopic: "Bitwise & Loop Logic",
        question: "What integer output is printed by this parity loop?",
        code: `#include <stdio.h>
int main(void) {
    unsigned int x = 0x2F; // 47
    int par = 0;
    while (x) { par ^= (x & 1u); x >>= 1; }
    printf("%d", par);
    return 0;
}`,
        answer: 1,
        explanation: "`0x2F = 0b0010_1111` has `5` (odd) `1`-bits, so cumulative XOR parity `par = 1`."
      },
      {
        id: "c-s39-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Complexity Divisors",
        syllabusTopic: "Step Counting",
        question: "How many times does `div_count++` execute (`number of divisors i | j summed over j = 1..8`)?",
        code: `int div_count = 0;
for (int i = 1; i <= 8; i++)
    for (int j = i; j <= 8; j += i)
        div_count++;`,
        answer: 20,
        explanation: "Counts `floor(8 / i)` for `i = 1..8`: `8 + 4 + 2 + 2 + 1 + 1 + 1 + 1 = 20`."
      },
      {
        id: "c-s39-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array Parameter Passed as `&a` vs `a`",
        syllabusTopic: "Function Call Array Decay",
        question: "Given `int a[5];` and function `void f(int (*p)[5]);`, which call passes the exact expected pointer type without compiler mismatch?",
        options: [
          "`f(a);`",
          "`f(&a);`",
          "`f(&a[0]);`",
          "`f(*a);`"
        ],
        answer: 1,
        explanation: "`a` decays to `int *`, matching `&a[0]`. `&a` prevents array decay and yields the exact type `int (*)[5]` matching `p`!"
      },
      {
        id: "c-s39-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Enum & Static Accumulator Interaction",
        syllabusTopic: "Enums & Static Variables",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
enum State { S0 = 2, S1 = 5, S2 };
int step(enum State st) {
    static int v = 0;
    v += st;
    return v;
}
int main(void) {
    int a = step(S0);
    int b = step(S2);
    printf("%d", a + b);
    return 0;
}`,
        answer: 10,
        explanation: "`S0 = 2`, `S1 = 5`, so `S2 = 6`. `step(S0)` sets `v = 2` (`a = 2`). `step(S2)` sets `v = 2 + 6 = 8` (`b = 8`). Sum `2 + 8 = 10`."
      },
      {
        id: "c-s39-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Swap Values vs Links",
        syllabusTopic: "Linked List Swap",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
    struct Node c = {3, NULL}, b = {2, &c}, a = {1, &b};
    struct Node *h = &a;
    // Swap nodes a and b by relinking: new order b -> a -> c
    a.next = b.next;
    b.next = &a;
    h = &b;
    printf("%d", h->v * 100 + h->next->v * 10 + h->next->next->v);
    return 0;
}`,
        answer: 213,
        explanation: "List becomes `b(2) -> a(1) -> c(3) -> NULL`. Output `2*100 + 1*10 + 3 = 213`."
      }
    ]
  },

  // =========================================================================
  // SET 40: Mixed All-Topics C Grand Mock XX (Full C Mastery)
  // =========================================================================
  {
    setIndex: 39,
    title: "Set 40: Mixed All-Topics C Grand Mock XX (Full C Mastery Mock Exam)",
    subtitle: "Grand finale GATE CSE C mock exam integrating every module: tokens, precedence, bitwise, loops, static recursion, 2D decay, function pointers, heap, structs, unions & enums.",
    checklist: [
      "Complete mastery check across Modules 1–7 of Subject 4 (C Programming)",
      "Exact trace discipline on sequence points, unsigned promotion & array strides",
      "Verify memory ownership, padding boundaries & undefined behavior hazards",
    ],
    traps: [
      "Remember the `sizeof` three-step rule: never decays on bare `arr`, NEVER executes `++` side effects, and evaluates VLAs ONLY at runtime!",
      "Every pointer parameter (`int *p`, `struct N *p`) passes the **address by value**: `*p = ...` mutates caller data, `p = ...` mutates only the local copy!",
    ],
    questions: [
      {
        id: "c-s40-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE C Grand Mock Q1 · Nested printf & Comma",
        syllabusTopic: "Module 1 · stdio & Operators",
        question: "What integer output is printed on stdout by this C program (`note: no spaces`)?",
        code: `#include <stdio.h>
int main(void) {
    int a = printf("%d", printf("2027"));
    printf("%d", a);
    return 0;
}`,
        answer: 202741,
        explanation: "`printf(\"2027\")` prints `2027` (`returns 4`). `printf(\"%d\", 4)` prints `4` (`returns a = 1`). Next `printf(\"%d\", 1)` prints `1`. Combined stdout: `202741`."
      },
      {
        id: "c-s40-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q2 · Bitwise Signed/Unsigned Promotion",
        syllabusTopic: "Module 2 · Bitwise & Arithmetic Promotion",
        question: "Trace this mixed shift + bitwise + short-circuit expression:",
        code: `#include <stdio.h>
int main(void) {
    int x = 6, y = 10, z = 0;
    int r = ((x & y) << 1) + (z && ++x) + (x ^ 3);
    printf("%d", r);
    return 0;
}`,
        answer: 9,
        explanation: "`x & y = 6 & 10 = 2`; `2 << 1 = 4`. `z && ++x` short-circuits at `z = 0` (`adds 0, x stays 6`). `x ^ 3 = 6 ^ 3 = 5`. Sum `4 + 0 + 5 = 9`."
      },
      {
        id: "c-s40-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE C Grand Mock Q3 · Unsigned Wrap vs Signed Conversion",
        syllabusTopic: "Module 2 · Usual Arithmetic Conversions",
        question: "On a 32-bit two's complement system, what does `unsigned int u = 10; int i = -20; printf(\"%d\", u + i > 0);` print?",
        options: [
          "`0` (`since -10 <= 0`)",
          "`1` (`i promotes to unsigned UINT_MAX - 19`, wrapping `u + i` to `UINT_MAX - 9 > 0`!)",
          "Compile error",
          "Negative value `-10`"
        ],
        answer: 1,
        explanation: "Converting signed `int` to `unsigned int` wraps `-20` to `2^32 - 20`; adding `10` gives `2^32 - 10 > 0` (`1`!)."
      },
      {
        id: "c-s40-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q4 · Nested Loop With switch + continue",
        syllabusTopic: "Module 3 · Loops & switch Control",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        switch (i % 3) {
            case 0: sum += 2; continue;
            case 1: sum += 4;
            default: sum += 1;
        }
        sum += 5;
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 30,
        explanation: "Trace `i=0..4`: `i=0` (`+2`, continue -> `2`), `i=1` (`+4+1+5 = +10` -> `12`), `i=2` (`+1+5 = +6` -> `18`), `i=3` (`+2`, continue -> `20`), `i=4` (`+4+1+5 = +10` -> `30`)."
      },
      {
        id: "c-s40-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q5 · Static Variable Recursion Classic",
        syllabusTopic: "Module 4 · Static Recursion Trace",
        question: "What integer output is printed by `foo(4)`?",
        code: `#include <stdio.h>
int foo(int n) {
    static int x = 0;
    if (n > 0) {
        x++;
        int r = foo(n - 1);
        return r + x;
    }
    return 0;
}
int main(void) { printf("%d", foo(4)); return 0; }`,
        answer: 16,
        explanation: "4 descending calls increment `x` cleanly to `4` BEFORE returning `0` from `foo(0)`. While unwinding, all `4` stack frames read `x = 4`, returning `0 + 4 + 4 + 4 + 4 = 16` (`n^2`)."
      },
      {
        id: "c-s40-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q6 · Recursive Stack Print vs Unwind",
        syllabusTopic: "Module 4 · Recursion Frame Output",
        question: "Trace `f(3)` and give the concatenated integer printed (`no spaces`):",
        code: `#include <stdio.h>
void f(int n) {
    if (n <= 0) return;
    f(n - 1);
    printf("%d", n);
    f(n - 2);
}
int main(void) { f(3); return 0; }`,
        answer: 1231,
        explanation: "`f(1)` prints `1`; `f(2)` calls `f(1)` (`1`), prints `2`, and skips `f(0)` (`12`). `f(3)` calls `f(2)` (`12`), prints `3`, then calls `f(1)` (`1`), producing `1231`."
      },
      {
        id: "c-s40-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q7 · 2D Array Pointer Arithmetic Stride",
        syllabusTopic: "Module 5 · Multidimensional Arrays",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};
    int *p = (int *)(a + 1);
    printf("%d", *(p + 2) + p[5] + a[0][3]);
    return 0;
}`,
        answer: 21,
        explanation: "`a + 1` points to row `1` (`&a[1][0]`). `*(p + 2) = a[1][2] = 7`. `p[5]` steps 5 ints forward from `a[1][0]` (`4` cols per row -> row `2`, col `1`): `a[2][1] = 10`. `a[0][3] = 4`. Sum `7 + 10 + 4 = 21`."
      },
      {
        id: "c-s40-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE C Grand Mock Q8 · String Literal + Array Mutation",
        syllabusTopic: "Module 5 · Strings & Pointer Semantics",
        question: "Trace `char a[] = \"GATE\"; char *b = a; b[1] = 'I'; a[3] = 'S';` — what does `printf(\"%s\", b);` print?",
        options: [
          "`GATE`",
          "`GITE`",
          "`GITS`",
          "Undefined behavior (`cannot assign b[1]`)"
        ],
        answer: 2,
        explanation: "`b` points to the mutable stack array `a`, NOT a read-only literal! Both `b[1] = 'I'` and `a[3] = 'S'` modify `a` cleanly to `\"GITS\"`."
      },
      {
        id: "c-s40-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q9 · Double Pointer Array Swapping",
        syllabusTopic: "Module 6 · Double Pointers",
        question: "What integer output is printed by this double-pointer indirection snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {100, 200, 300, 400};
    int *p[] = {a, a + 1, a + 2, a + 3};
    int **pp = p;
    pp++;
    **pp += 50;
    pp += 2;
    printf("%d", a[1] + **pp);
    return 0;
}`,
        answer: 650,
        explanation: "After `pp++`, `pp = &p[1]` (`*pp = a + 1`), so `**pp += 50` mutates `a[1]` from `200` to `250`. After `pp += 2`, `pp = &p[3]` (`*pp = a + 3`), so `**pp = a[3] = 400`. Sum `250 + 400 = 650`."
      },
      {
        id: "c-s40-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE C Grand Mock Q10 · Complex Declaration Spiral Rule",
        syllabusTopic: "Module 6 · Function & Array Pointers",
        question: "What does `void (*signal(int sig, void (*func)(int)))(int);` declare?",
        options: [
          "A pointer to an integer array",
          "A function `signal` taking `(int, function pointer)` and returning a **pointer to a function `(int) -> void`**",
          "An array of `int` signals",
          "A function returning `int`"
        ],
        answer: 1,
        explanation: "Standard `<signal.h>` declaration: `signal` is a function taking `int sig` and handler `void (*func)(int)` and returning the previous handler (`void (*)(int)`)."
      },
      {
        id: "c-s40-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q11 · Dynamic Memory & Pointer Difference",
        syllabusTopic: "Module 6 · malloc/realloc Heap",
        question: "What integer output is printed by this heap slice calculation?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *arr = (int *)calloc(6, sizeof(int));
    for (int i = 0; i < 6; i += 2) arr[i] = i + 5;
    int s = 0;
    for (int i = 0; i < 6; i++) s += arr[i];
    free(arr);
    printf("%d", s);
    return 0;
}`,
        answer: 21,
        explanation: "`calloc` initializes odd indices `{1, 3, 5}` to `0`. Even indices get `arr[0]=5, arr[2]=7, arr[4]=9`. Sum `5 + 0 + 7 + 0 + 9 + 0 = 21`."
      },
      {
        id: "c-s40-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q12 · Struct Padding Complex Nesting",
        syllabusTopic: "Module 7 · Struct Alignment",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `double = 8B`. Compute `sizeof(struct Top)`.",
        code: `struct Low { char a; int b; };
struct Top {
    char c;
    struct Low l;
    double d;
    char e;
};`,
        answer: 32,
        explanation: "`struct Low` has alignment `4` and size `8` (`a(0) + 3B_pad + b(4..7)`). Inside `Top`: `c(0) + 3B_pad(1..3)` -> `l(4..11)` + `4B_pad(12..15)` -> `d(16..23)` -> `e(24) + 7B_tail(25..31)` = `32` bytes."
      },
      {
        id: "c-s40-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE C Grand Mock Q13 · Comprehensive MSQ Review",
        syllabusTopic: "All Modules · Conceptual Mastery",
        question: "Which statements about standard C are **TRUE**? (Choose ALL that apply)",
        options: [
          "`sizeof(struct S)` can exceed the sum of `sizeof` of its individual members due to alignment/tail padding.",
          "A `union` variable allocates only enough storage for its largest member (plus tail alignment).",
          "`arr[i]` is valid when `arr` is a pointer returned by `malloc()`.",
          "A global `static` variable can be accessed directly from another `.c` file via `extern`."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental C rules. (D) is false because `static` at file scope gives internal linkage invisible to external files."
      },
      {
        id: "c-s40-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q14 · Macro Expansion Trap Check",
        syllabusTopic: "Module 1 · Preprocessor Macros",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#define F(a, b) (a + b * 2)
int main(void) {
    printf("%d", F(1 + 2, 3 + 4));
    return 0;
}`,
        answer: 14,
        explanation: "Expands to `(1 + 2 + 3 + 4 * 2) = 1 + 2 + 3 + 8 = 14` (NOT `(3 + 7*2) = 17`!)."
      },
      {
        id: "c-s40-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q15 · Loop Complexity Harmonic Step",
        syllabusTopic: "Module 3 · Loop Execution Count",
        question: "What value of `cnt` is printed by this nested loop?",
        code: `#include <stdio.h>
int main(void) {
    int cnt = 0;
    for (int i = 1; i <= 6; i *= 2)
        for (int j = 0; j < 5; j += i)
            cnt++;
    printf("%d", cnt);
    return 0;
}`,
        answer: 10,
        explanation: "`i=1`: `j = 0,1,2,3,4` (`5`). `i=2`: `j = 0,2,4` (`3`). `i=4`: `j = 0,4` (`2`). Total `5 + 3 + 2 = 10`."
      },
      {
        id: "c-s40-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE C Grand Mock Q16 · Self-Referential Tail Insertion Check",
        syllabusTopic: "Module 7 · Linked Nodes",
        question: "Given a singly linked node pointer `tail` pointing to the last node (`tail->next == NULL`), what sequence inserts node `n` cleanly at the tail and updates `tail`?",
        options: [
          "`tail = n; n->next = NULL;`",
          "`tail->next = n; n->next = NULL; tail = n;`",
          "`n->next = tail; tail = n;`",
          "`tail->next = tail; tail = n;`"
        ],
        answer: 1,
        explanation: "Attach `tail->next = n`, terminate `n->next = NULL`, and advance `tail = n`."
      },
      {
        id: "c-s40-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q17 · Scoping Block Shadowing & Static Mixed",
        syllabusTopic: "Module 4 · Scope Rules",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int g = 5;
int h(int x) {
    static int g = 2;
    g += x;
    return g;
}
int main(void) {
    int a = h(3);
    {
        int g = 100;
        a += h(4);
    }
    printf("%d", a + g);
    return 0;
}`,
        answer: 19,
        explanation: "`h(3)` updates static `h::g` (`2 -> 5`, returns `a = 5`). Inside the inner block, local `g = 100` shadows global `g = 5` in `main`, NOT inside `h()`! `h(4)` updates static `h::g` (`5 -> 9`, `a = 5 + 9 = 14`). After leaving block, `g` refers back to global `5`. Output `14 + 5 = 19`."
      },
      {
        id: "c-s40-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q18 · Function Pointer Array Switch Replace",
        syllabusTopic: "Module 6 · Function Pointers",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int f0(int x) { return x - 1; }
int f1(int x) { return x * 2; }
int f2(int x) { return x + 7; }
int main(void) {
    int (*ops[3])(int) = {f0, f1, f2};
    int code[] = {2, 1, 0, 2};
    int v = 3;
    for (int i = 0; i < 4; i++) v = ops[code[i]](v);
    printf("%d", v);
    return 0;
}`,
        answer: 26,
        explanation: "`i=0` (`op2: +7`): `3+7 = 10`. `i=1` (`op1: *2`): `20`. `i=2` (`op0: -1`): `19`. `i=3` (`op2: +7`): `19 + 7 = 26`."
      },
      {
        id: "c-s40-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE C Grand Mock Q19 · Null Pointer vs Uninitialized Wild Pointer",
        syllabusTopic: "Module 6 · Pointers & Safety",
        question: "Compare `int *p = NULL;` vs uninitialized local `int *q;` in a C function. Which statement is **TRUE**?",
        options: [
          "Both `p` and `q` automatically point to address `0`",
          "`p == NULL` safely evaluates to `1`, whereas reading/comparing uninitialized wild pointer `q` reads indeterminate stack garbage (Undefined Behavior)",
          "Dereferencing `*q` is safer than dereferencing `*p`",
          "Calling `free(q)` is safe because C tracks heap allocation automatically"
        ],
        answer: 1,
        explanation: "Explicitly initialized `NULL` can always be tested (`if (p == NULL)`) and passed safely to `free(p)`, whereas uninitialized local `q` holds indeterminate stack bits."
      },
      {
        id: "c-s40-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE C Grand Mock Q20 · Finale Bit-Field + Enum + Pointer Integration",
        syllabusTopic: "Modules 1–7 Synthesis",
        question: "What final integer output is printed by this integrated program?",
        code: `#include <stdio.h>
enum Mode { BASE = 2, STEP = 3 };
struct Rec {
    unsigned int val : 4;
    enum Mode mode;
};
int bump(struct Rec *r) {
    r->val = (r->val + r->mode) & 0xFu;
    return r->val;
}
int main(void) {
    struct Rec x = {14, STEP};
    int a = bump(&x);
    int b = bump(&x);
    printf("%d", a * 10 + b);
    return 0;
}`,
        answer: 14,
        explanation: "`x.val = 14`, `x.mode = STEP = 3`. 1st `bump`: `(14 + 3) & 15 = 17 & 15 = 1` (`a = 1`, `x.val = 1`). 2nd `bump`: `(1 + 3) & 15 = 4` (`b = 4`). Output `1 * 10 + 4 = 14`."
      }
    ]
  }
];
