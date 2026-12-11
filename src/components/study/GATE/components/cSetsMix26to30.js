// GATE CSE C Programming Question Sets: Sets 26 to 30 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const C_SETS_26_TO_30 = [
  // =========================================================================
  // SET 26: Mixed All-Topics C Practice VI
  // =========================================================================
  {
    setIndex: 25,
    title: "Set 26: Mixed All-Topics C Practice VI (Types, Loops, Recursion, 2D Pointers, Strings)",
    subtitle: "Full-syllabus GATE C mix covering float/int casting, bitwise nibbles, nested loops with break, recursion + static pointers, dynamic 2D jagged pointers & union bit overlays.",
    checklist: [
      "Explicit vs implicit casting, bitwise nibble swaps & unsigned arithmetic",
      "Loop termination & recursion over arrays/pointers with static accumulators",
      "2D array-of-pointers (`int **`) vs contiguous 2D array (`int (*)[N]`) & union overlay",
    ],
    traps: [
      "`(float)5 / 2` yields `2.5` (because `(float)` binds tightly to `5`), whereas `(float)(5 / 2)` performs integer division FIRST to yield `2.0`!",
      "In C, string literal modification (`char *p = \"abc\"; p[0] = 'x';`) is UB, whereas `char s[] = \"abc\"; s[0] = 'x';` is strictly valid!",
    ],
    questions: [
      {
        id: "c-s26-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Cast Operator Precedence",
        syllabusTopic: "Type Casting & Integer Division",
        question: "What integer output is printed by this casting snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a = 7, b = 2;
    double x = (double)a / b;
    double y = (double)(a / b);
    printf("%d", (int)(x * 10 + y * 10));
    return 0;
}`,
        answer: 65,
        explanation: "`(double)7 / 2 = 3.5` (`x = 3.5`), while `(double)(7 / 2) = (double)3 = 3.0` (`y = 3.0`). `3.5*10 + 3.0*10 = 35 + 30 = 65`."
      },
      {
        id: "c-s26-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nibble Swap in Unsigned Byte",
        syllabusTopic: "Bitwise Masking & Shifting",
        question: "What decimal integer output does swapping the 4-bit nibbles of `0x3A` (`58`) print?",
        code: `#include <stdio.h>
int main(void) {
    unsigned char v = 0x3A;
    unsigned char swapped = ((v & 0x0F) << 4) | ((v & 0xF0) >> 4);
    printf("%u", swapped);
    return 0;
}`,
        answer: 163,
        explanation: "High nibble `3`, low nibble `A (10)`. Swapped byte = `0xA3 = 10 * 16 + 3 = 163`."
      },
      {
        id: "c-s26-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · switch Default Position",
        syllabusTopic: "Control Flow switch-case",
        question: "In C, if `default:` is placed **AT THE TOP** of a `switch` statement above `case 1:`, without a `break;`, what happens when `x = 99`?",
        code: `int res = 0;
switch (x) {
    default: res += 10;
    case 1: res += 5; break;
    case 2: res += 20;
}`,
        options: [
          "Compile error (`default` must be last)",
          "`res` becomes `10` only",
          "`res` becomes `15` (falls through from `default` into `case 1`!)",
          "`res` stays `0`"
        ],
        answer: 2,
        explanation: "`default:` is an ordinary jump label inside `switch` and may appear anywhere. Because `x = 99` matches no `case`, execution jumps to `default:` (`res += 10`) and falls through to `case 1:` (`res += 5`) until `break` -> `15`."
      },
      {
        id: "c-s26-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Break Target",
        syllabusTopic: "Nested Control Flow",
        question: "What integer is printed by this nested loop?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            sum += i * j;
            if (j == 2) break;
        }
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 28,
        explanation: "`i=1`: `j=1 (+1)`. `i=2`: `j=1 (+2), j=2 (+4, break)`. `i=3`: `j=1 (+3), j=2 (+6, break)`. `i=4`: `j=1 (+4), j=2 (+8, break)`. Total = `1 + (2+4) + (3+6) + (4+8) = 1 + 6 + 9 + 12 = 28`."
      },
      {
        id: "c-s26-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Array Fold",
        syllabusTopic: "Recursion & Pointer Arguments",
        question: "What integer output is printed by `calc(a, 5)`?",
        code: `#include <stdio.h>
int calc(int *a, int n) {
    if (n <= 1) return *a;
    int t = calc(a + 1, n - 1);
    return (*a % 2 == 0) ? (t + *a) : (t - *a);
}
int main(void) {
    int arr[] = {3, 4, 7, 2, 5};
    printf("%d", calc(arr, 5));
    return 0;
}`,
        answer: 1,
        explanation: "Base (`n=1`): returns `5`. `n=2` (`*a = 2` even): `5 + 2 = 7`. `n=3` (`*a = 7` odd): `7 - 7 = 0`. `n=4` (`*a = 4` even): `0 + 4 = 4`. `n=5` (`*a = 3` odd): `4 - 3 = 1`."
      },
      {
        id: "c-s26-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Counter With Multiple Branches",
        syllabusTopic: "Static Storage & Recursion",
        question: "What integer is returned by `seq(4)` on its first call?",
        code: `int seq(int n) {
    static int step = 1;
    if (n <= 1) return step;
    step++;
    int a = seq(n - 1);
    int b = seq(n - 2);
    return a + b;
}`,
        answer: 22,
        explanation: "Trace `step`: `seq(4)` sets `step=2`, calls `a = seq(3)` -> sets `step=3`, calls `seq(2)` -> sets `step=4`, base `seq(1) + seq(0) = 4 + 4 = 8`. Returning to `seq(3)`: `seq(1) = 4`, so `seq(3) = 8 + 4 = 12`. Returning to `seq(4)`: `b = seq(2)` increments `step` to `5`, returning `5 + 5 = 10`. Total `12 + 10 = 22`."
      },
      {
        id: "c-s26-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Lexical Scope & Static Duration",
        syllabusTopic: "Scope vs Lifetime",
        question: "Which statement correctly distinguishes **scope** and **lifetime (storage duration)** in C?",
        options: [
          "A `static` local variable has **file scope** and **automatic lifetime**",
          "A `static` local variable has **block scope** (visible only inside its block) and **program-wide static lifetime**",
          "A global variable declared `static` has **block scope**",
          "All local variables retain their values between calls unless marked `auto`"
        ],
        answer: 1,
        explanation: "`static` inside a function keeps **block scope** (cannot be named outside that function) while upgrading storage duration to **static** (persists for the entire run)."
      },
      {
        id: "c-s26-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Overwriting Mid-String",
        syllabusTopic: "Strings & Pointer Indexing",
        question: "What integer output is printed (`recall strlen stops at first null byte`)?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[20] = "abcdefgh";
    strcpy(s + 3, "XY");
    printf("%zu", strlen(s) * 10 + s[4] - 'A');
    return 0;
}`,
        answer: 74,
        explanation: "`strcpy(s + 3, \"XY\")` writes `'X'` at `s[3]`, `'Y'` at `s[4]`, and `'\\0'` at `s[5]`, leaving `s = \"abcXY\"` (`strlen(s) = 5`). With `'Y' - 'A' = 24`, output is `5 * 10 + 24 = 74`."
      },
      {
        id: "c-s26-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Jagged 2D Pointer Array Indexing",
        syllabusTopic: "Array of int* vs 2D Array",
        question: "What integer output is printed by this pointer-array construction?",
        code: `#include <stdio.h>
int main(void) {
    int r0[] = {1, 2, 3};
    int r1[] = {4, 5, 6, 7};
    int *mat[2] = {r0, r1};
    printf("%d", mat[1][2] + *(*(mat) + 2) + **(mat + 1));
    return 0;
}`,
        answer: 13,
        explanation: "`mat[1][2] = r1[2] = 6`. `*(*(mat) + 2) = r0[2] = 3`. `**(mat + 1) = r1[0] = 4`. Sum `6 + 3 + 4 = 13`."
      },
      {
        id: "c-s26-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Memory Layout of `int (*p)[4]`",
        syllabusTopic: "Pointer to 1D Array Stride",
        question: "Assuming `sizeof(int) = 4`, if `int (*p)[4] = (int (*)[4])1000;`, what byte address does `p + 3` represent?",
        options: [
          "`1003`",
          "`1012`",
          "`1048`",
          "`1016`"
        ],
        answer: 2,
        explanation: "`p` points to an entire `int[4]` (`16` bytes), so `p + 3` adds `3 * 16 = 48` bytes -> `1048`."
      },
      {
        id: "c-s26-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic in Character Matrix",
        syllabusTopic: "2D char Arrays",
        question: "What integer is printed by `printf(\"%d\", *(*words + 1) - 'A' + words[2][1] - 'A');`?",
        code: `#include <stdio.h>
int main(void) {
    char words[3][6] = {"CAT", "DOG", "BIRD"};
    printf("%d", (*(*words + 1) - 'A') + (words[2][1] - 'A'));
    return 0;
}`,
        answer: 8,
        explanation: "`*words` is `words[0]` (`\"CAT\"`), so `*(*words + 1) = 'A'` (`'A' - 'A' = 0`). `words[2][1]` is `'I'` (`'I' - 'A' = 8`). Sum `0 + 8 = 8`."
      },
      {
        id: "c-s26-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Reallocation & Leaks",
        syllabusTopic: "Dynamic Memory Management",
        question: "Which statements regarding `realloc(ptr, new_size)` in C are **TRUE**? (Choose ALL that apply)",
        options: [
          "If `realloc` returns `NULL` on failure, the original memory block `ptr` is STILL allocated (`not freed`), so assigning `ptr = realloc(ptr, ...)` directly can leak `ptr`.",
          "`realloc` may allocate a completely new block, copy old contents, and automatically free the old block.",
          "`realloc` preserves bytes up to `min(old_size, new_size)`.",
          "`realloc` guarantees the newly expanded bytes (`beyond old_size`) are zero-initialized."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are crucial C dynamic allocation rules (`use a temp pointer when calling realloc`). (D) is false: extra bytes added by `realloc` contain indeterminate garbage (`uninitialized`), unlike `calloc`."
      },
      {
        id: "c-s26-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Typedef Dispatch",
        syllabusTopic: "typedef With Function Pointers",
        question: "What integer output is printed by this `typedef` function-pointer pipeline?",
        code: `#include <stdio.h>
typedef int (*op_t)(int);
int f1(int x) { return x + 4; }
int f2(int x) { return x * 3; }
int apply(op_t a, op_t b, int v) { return a(b(v)); }
int main(void) {
    printf("%d", apply(f1, f2, 5));
    return 0;
}`,
        answer: 19,
        explanation: "`apply(f1, f2, 5)` evaluates `f1(f2(5)) = f1(15) = 15 + 4 = 19`."
      },
      {
        id: "c-s26-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Structure Padding & Offset",
        syllabusTopic: "Nested Struct Size",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `double = 8B` (natural alignment). What is `sizeof(struct Outer)`?",
        code: `struct Inner { char c; double d; };
struct Outer { char tag; struct Inner in; int id; };`,
        answer: 32,
        explanation: "`struct Inner` requires `8B` alignment: `c(0) + pad(1..7) + d(8..15) = 16B`. Inside `struct Outer`: `tag(0)` + `pad(1..7)` -> `in(8..23)` + `id(24..27)` + `tail_pad(28..31)` = `32` bytes (multiple of max alignment `8`)."
      },
      {
        id: "c-s26-q15",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Bitwise Check Two Equal Integers",
        syllabusTopic: "Bitwise Equivalence",
        question: "Which expression evaluates to `0` if and only if integers `a` and `b` are bit-for-bit identical using ONLY bitwise operators?",
        options: [
          "`a & b`",
          "`a ^ b`",
          "`a | b`",
          "`~(a ^ b)`"
        ],
        answer: 1,
        explanation: "`a ^ b == 0` holds if and only if every corresponding bit of `a` and `b` matches (`a == b`)."
      },
      {
        id: "c-s26-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Output Sequence Print",
        syllabusTopic: "Recursive Call Tree Order",
        question: "What decimal digit string (read as integer, no spaces) is printed by `f(2)`?",
        code: `#include <stdio.h>
void f(int n) {
    if (n <= 0) return;
    f(n - 1);
    printf("%d", n);
    f(n - 1);
}
int main(void) { f(2); return 0; }`,
        answer: 121,
        explanation: "Inorder traversal pattern: `f(2)` calls `f(1)` (prints `1`), then prints `2`, then calls `f(1)` (prints `1`) -> `121`."
      },
      {
        id: "c-s26-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Unsigned Modulo Wrap & Shift",
        syllabusTopic: "Bitwise Left/Right Boundaries",
        question: "On a 32-bit machine (`unsigned int`), what decimal integer is printed by `printf(\"%u\", ((1u << 5) | (1u << 2)) >> 1);`?",
        answer: 18,
        explanation: "`(1u << 5) = 32`, `(1u << 2) = 4`. OR gives `36` (`0b100100`). Right shift by `1` divides by `2`: `36 >> 1 = 18`."
      },
      {
        id: "c-s26-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Union Shared Type Size",
        syllabusTopic: "Unions & Self-Referential Compatibility",
        question: "Which member declaration inside `struct Node { ... };` is a **compile-time error** in C?",
        options: [
          "`struct Node *next;`",
          "`struct Node next;`",
          "`const struct Node *prev;`",
          "`void *data;`"
        ],
        answer: 1,
        explanation: "A `struct Node` cannot contain an instance of itself (`infinite size!`), whereas `struct Node *next` (a pointer, fixed pointer size) is valid self-reference."
      },
      {
        id: "c-s26-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Array Pointer Offset Indexing",
        syllabusTopic: "Pointer Subscript Algebra",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {10, 20, 30, 40, 50, 60};
    int *p = a + 4;
    printf("%d", p[-3] + p[-1] + *(a + 5));
    return 0;
}`,
        answer: 120,
        explanation: "`p` points to `a[4] = 50`. `p[-3] = a[1] = 20`, `p[-1] = a[3] = 40`, and `*(a + 5) = a[5] = 60`. Sum `20 + 40 + 60 = 120`."
      },
      {
        id: "c-s26-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Compile-Time vs Runtime Errors",
        syllabusTopic: "C Compilation & Memory Diagnostics",
        question: "Which of the following errors are caught **AT COMPILE TIME** (rather than runtime/UB) by a standard C compiler? (Choose ALL that apply)",
        options: [
          "Assigning to an array name directly (`int a[5]; a = NULL;`)",
          "Missing semicolon or undeclared identifier",
          "Out-of-bounds access `a[10]` on a 5-element heap array allocated via `malloc`",
          "Taking `&x` of a `register int x;` variable"
        ],
        answer: [0, 1, 3],
        explanation: "(A) array is non-modifiable lvalue, (B) syntax/name lookup error, and (D) illegal address-of `register` variable are all compile-time errors. Out-of-bounds heap indexing (C) is a **runtime Undefined Behavior**, not caught by the C type system."
      }
    ]
  },

  // =========================================================================
  // SET 27: Mixed All-Topics C Practice VII
  // =========================================================================
  {
    setIndex: 26,
    title: "Set 27: Mixed All-Topics C Practice VII (Bitwise, Strings, Recursion, Storage, Structs)",
    subtitle: "Full-syllabus GATE C mix covering logical XOR vs bitwise XOR, static shadowing, 2D array flattening, recursion tree return counts, and pointer typedefs.",
    checklist: [
      "Bitwise vs logical equivalence (`!!x` normalization), macro side-effect traps",
      "Static vs automatic recursion variables & nested function scoping",
      "String copy/compare traps, calloc/realloc & self-referential struct manipulation",
    ],
    traps: [
      "Standard C has NO nested functions (GCC has a non-standard extension, NEVER valid ISO C!). Also `int a = 5; int a = 6;` in the SAME block is a compile-time redeclaration error (unlike shadowing in an inner `{ ... }` block).",
      "`strncpy(dst, src, n)` does NOT guarantee null-termination if `strlen(src) >= n`!",
    ],
    questions: [
      {
        id: "c-s27-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Double Logical Negation & Bitwise",
        syllabusTopic: "Logical vs Bitwise Operators",
        question: "What integer output is printed by `printf(\"%d\", (!!5 + !0) * 10 + (5 ^ 3));`?",
        answer: 26,
        explanation: "`!!5 = 1`, `!0 = 1`, so `(1 + 1) * 10 = 20`. Meanwhile `5 ^ 3 = 0b101 ^ 0b011 = 0b110 = 6`. Total `20 + 6 = 26`."
      },
      {
        id: "c-s27-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Stepping by Powers & Modulo",
        syllabusTopic: "While Loop & Bitwise Divisibility",
        question: "What value of `res` is printed?",
        code: `#include <stdio.h>
int main(void) {
    int n = 45, res = 0;
    while (n > 0) {
        if ((n & 1) == 0) res += n;
        n >>= 1;
    }
    printf("%d", res);
    return 0;
}`,
        answer: 24,
        explanation: "Trace `n`: `45` (odd), `22` (even -> `+22`), `11` (odd), `5` (odd), `2` (even -> `+2`), `1` (odd), `0` (stop). Sum = `22 + 2 = 24`."
      },
      {
        id: "c-s27-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy strncat vs strncpy",
        syllabusTopic: "string.h Safety Rules",
        question: "Given `char buf[4];`, which call can leave `buf` **WITHOUT a null terminator `'\\0'`**?",
        options: [
          "`strcpy(buf, \"Hi\");`",
          "`strncpy(buf, \"GATE\", 4);`",
          "`snprintf(buf, 4, \"%s\", \"GATE\");`",
          "`buf[0] = '\\0'; strncat(buf, \"GATE\", 3);`"
        ],
        answer: 1,
        explanation: "`strncpy(buf, \"GATE\", 4)` copies the first 4 non-null characters `'G','A','T','E'` and stops WITHOUT appending `'\\0'`. Meanwhile `snprintf` and `strncat` always write the trailing `'\\0'` within bounds."
      },
      {
        id: "c-s27-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Scoping Block Nesting",
        syllabusTopic: "Variable Shadowing",
        question: "What integer is printed by this nested block trace?",
        code: `#include <stdio.h>
int x = 5;
void p(void) { x += 10; }
int main(void) {
    int x = 3;
    {
        int x = 7;
        p();
        x += 2;
        printf("%d", x);
    }
    printf("%d", x);
    return 0;
}`,
        answer: 93,
        explanation: "Inside inner block, local `x = 7` shadows `main`'s `x = 3` and global `x = 5`. Calling `p()` modifies ONLY global `x` (`5 -> 15`), leaving both local `x`s untouched! Inner print prints `7 + 2 = 9`; outer print prints `3`. Output `93`."
      },
      {
        id: "c-s27-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion + Array Mutation",
        syllabusTopic: "In-Place Recursive Array Transform",
        question: "What integer output is printed after `transform(a, 0, 3)` completes?",
        code: `#include <stdio.h>
void transform(int a[], int l, int r) {
    if (l >= r) return;
    int t = a[l]; a[l] = a[r] + 1; a[r] = t + 1;
    transform(a, l + 1, r - 1);
}
int main(void) {
    int a[] = {1, 2, 3, 4};
    transform(a, 0, 3);
    printf("%d", a[0] * 10 + a[2]);
    return 0;
}`,
        answer: 53,
        explanation: "`l=0, r=3` updates `a[0] = 4 + 1 = 5`, `a[3] = 1 + 1 = 2`. Next `l=1, r=2` updates `a[1] = 3 + 1 = 4`, `a[2] = 2 + 1 = 3`. Result `5 * 10 + 3 = 53`."
      },
      {
        id: "c-s27-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · switch Missing Default Check",
        syllabusTopic: "Control Flow switch",
        question: "If a `switch` expression evaluates to `7` and there are cases `1, 2, 3` with NO `default:` label, what happens?",
        options: [
          "Runtime crash",
          "Enters `case 1` automatically",
          "Execution skips the entire `switch` body cleanly and continues after `switch`",
          "Compile-time warning converted to error"
        ],
        answer: 2,
        explanation: "A `switch` statement with no matching case and no `default:` simply skips the entire compound block without error."
      },
      {
        id: "c-s27-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Pointer Subtraction Bytes vs Elements",
        syllabusTopic: "Row Pointer Differences",
        question: "Given `int M[4][5];`, what signed integer is printed by `printf(\"%td\", (&M[3][2] - &M[1][1]) + (M[3] - M[0]));`?",
        answer: 26,
        explanation: "`&M[3][2]` and `&M[1][1]` are `int *` separated by `(3*5 + 2) - (1*5 + 1) = 17 - 6 = 11` ints. `M[3]` and `M[0]` also decay to `int *` (`&M[3][0]` and `&M[0][0]`), separated by `3 * 5 = 15` ints. Sum `11 + 15 = 26`."
      },
      {
        id: "c-s27-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Passing Struct Mutation",
        syllabusTopic: "Struct Pointers",
        question: "What integer output is printed by this struct pointer update?",
        code: `#include <stdio.h>
struct Box { int w; int h; };
void grow(struct Box b1, struct Box *b2) {
    b1.w += 5;
    b2->h += b1.w;
}
int main(void) {
    struct Box a = {3, 4}, b = {2, 6};
    grow(a, &b);
    printf("%d", a.w * 100 + b.h);
    return 0;
}`,
        answer: 314,
        explanation: "`b1` is passed by value (`b1.w = 3 + 5 = 8`, caller's `a.w` remains `3`). `b2` is a pointer to `b`, updating `b.h = 6 + 8 = 14`. Output `3 * 100 + 14 = 314`."
      },
      {
        id: "c-s27-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array Decay Inside Ternary/Sizeof",
        syllabusTopic: "Pointer & Array Types",
        question: "On a 64-bit platform (`sizeof(int) = 4, sizeof(int*) = 8`), what is `sizeof(a + 0)` vs `sizeof(*a)` for `int a[10];`?",
        options: [
          "`40` and `4`",
          "`8` and `4`",
          "`40` and `40`",
          "`8` and `8`"
        ],
        answer: 1,
        explanation: "Because `a + 0` is an expression (not bare `a`!), `a` decays to `int *`, so `sizeof(a + 0) = sizeof(int *) = 8`. `*a` has type `int`, so `sizeof(*a) = 4`."
      },
      {
        id: "c-s27-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive McCarthy 91 Style Step",
        syllabusTopic: "Nested Recursion",
        question: "Using McCarthy's 91 function below, compute `M(100) + M(103)`.",
        code: `int M(int n) {
    if (n > 100) return n - 10;
    return M(M(n + 11));
}`,
        answer: 184,
        explanation: "`M(103) = 103 - 10 = 93`. Trace `M(100)`: `M(M(111)) = M(101) = 101 - 10 = 91`. Sum `91 + 93 = 184`."
      },
      {
        id: "c-s27-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bit-Field Signedness Trap",
        syllabusTopic: "Signed vs Unsigned Bit-Fields",
        question: "In standard C, if `struct B { unsigned int f : 3; } x = {6};`, and you execute `x.f += 5;`, what value does `x.f` hold?",
        answer: 3,
        explanation: "A `3`-bit `unsigned int` wraps modulo `2^3 = 8`. `(6 + 5) % 8 = 11 % 8 = 3`."
      },
      {
        id: "c-s27-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Memory Segments & Lifetime",
        syllabusTopic: "Text, Data, BSS, Heap, Stack",
        question: "In typical C process memory layout, which mappings of variables to segments are **TRUE**? (Choose ALL that apply)",
        options: [
          "Initialized non-zero global/static variables (`int g = 10;`) live in the **Initialized Data** segment.",
          "Uninitialized (`or zero-initialized`) global/static variables live in **BSS**.",
          "Local non-static function parameters live on the **Stack** (or CPU registers).",
          "Memory allocated by `malloc()` is automatically freed as soon as the calling function returns."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) describe the standard C memory model. (D) is false: heap allocations (`malloc`/`calloc`/`realloc`) persist until explicitly `free()`d or program exit."
      },
      {
        id: "c-s27-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Traversal String Comparison",
        syllabusTopic: "Custom strcmp Trace",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int diff(const char *a, const char *b) {
    while (*a && (*a == *b)) { a++; b++; }
    return (unsigned char)*a - (unsigned char)*b;
}
int main(void) {
    printf("%d", diff("GATE_A", "GATE_D"));
    return 0;
}`,
        answer: -3,
        explanation: "Matches `\"GATE_\"`, then mismatches at `'A'` (`65`) vs `'D'` (`68`): `65 - 68 = -3`."
      },
      {
        id: "c-s27-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · const Pointer Permutations II",
        syllabusTopic: "int * const vs const int *",
        question: "Given `int x = 5, y = 9; int * const p = &x;`, which statement is **VALID**?",
        options: [
          "`p = &y;`",
          "`*p = 20;`",
          "`p++;`",
          "Initializing `p` later instead of at declaration"
        ],
        answer: 1,
        explanation: "`int * const p` declares a **constant pointer** to mutable `int`. You CANNOT reassign `p` (`p = &y` or `p++` fail, and it must be initialized at declaration), YET modifying `*p = 20` is completely valid."
      },
      {
        id: "c-s27-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union + Enum Switch Trick",
        syllabusTopic: "Tagged Union Size",
        question: "Assume `int = 4B` (`4B` aligned), `double = 8B` (`8B` aligned), `enum Tag = 4B`. What is `sizeof(struct Val)`?",
        code: `enum Tag { INT_T, DBL_T };
struct Val {
    enum Tag kind;
    union {
        int i;
        double d;
    } u;
};`,
        answer: 16,
        explanation: "`enum Tag kind` (`4B`, offset `0..3`) + `4B` padding (so `union u` with `double` alignment `8` starts on an 8-byte boundary) + `union u` (`8B`, offset `8..15`) = `16` bytes."
      },
      {
        id: "c-s27-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Modulo & Continue Skip Count",
        syllabusTopic: "for-loop Skip Arithmetic",
        question: "What integer output does this loop print?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 15; i++) {
        if (i % 2 == 0 || i % 3 == 0) continue;
        sum += i;
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 37,
        explanation: "Integers in `1..15` divisible by neither `2` nor `3`: `{1, 5, 7, 11, 13}`. Sum = `1 + 5 + 7 + 11 + 13 = 37`."
      },
      {
        id: "c-s27-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Returning Function Pointer",
        syllabusTopic: "Complex Declarations",
        question: "Read the declaration `int (*get_op(char c))(int, int);`. What is `get_op`?",
        options: [
          "A pointer to a function returning `int`",
          "A function taking `char` and returning a **pointer to a function** `(int, int) -> int`",
          "An array of function pointers",
          "A syntax error in ANSI C"
        ],
        answer: 1,
        explanation: "`get_op(char c)` binds first (function taking `char`), returning `*` (pointer to) `(int, int) -> int`."
      },
      {
        id: "c-s27-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Arithmetic in 2D Flat Buffer",
        syllabusTopic: "Pointer Offset Flattening",
        question: "Given `int grid[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};`, let `int *flat = &grid[0][0];`. What integer is printed by `printf(\"%d\", flat[1 * 4 + 3] + *(flat + 9));`?",
        answer: 18,
        explanation: "`flat[7] = grid[1][3] = 8`, and `flat[9] = grid[2][1] = 10`. Sum `8 + 10 = 18`."
      },
      {
        id: "c-s27-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Ternary + Short Circuit Precedence",
        syllabusTopic: "Expression Evaluation",
        question: "What integer output is printed by this C expression?",
        code: `#include <stdio.h>
int main(void) {
    int a = 0, b = 1, c = 2;
    int k = (a && ++b) ? (c += 5) : (b += 3);
    printf("%d", a + b + c + k);
    return 0;
}`,
        answer: 10,
        explanation: "`a` is `0`, so `a && ++b` short-circuits to `0` (`b` stays `1`). Ternary takes false branch `b += 3` (`b` becomes `4`, and `k = 4`, skipping `c += 5`). Final: `0 + 4 + 2 + 4 = 10`."
      },
      {
        id: "c-s27-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Zero-Size Malloc / Null Termination",
        syllabusTopic: "Heap Corner Cases",
        question: "In standard ISO C, what does `malloc(0)` return?",
        options: [
          "Always causes a segmentation fault",
          "Guaranteed to return `NULL`",
          "Either `NULL` OR a unique non-NULL pointer that can safely be passed to `free()`, yet **MUST NOT be dereferenced**",
          "Automatically allocates `1` page (`4096` bytes)"
        ],
        answer: 2,
        explanation: "ISO C leaves `malloc(0)` implementation-defined between returning `NULL` or a minimal valid pointer passable to `free()` — either way dereferencing it is Undefined Behavior."
      }
    ]
  },

  // =========================================================================
  // SET 28: Mixed All-Topics C Practice VIII
  // =========================================================================
  {
    setIndex: 27,
    title: "Set 28: Mixed All-Topics C Practice VIII (Pointers, Structs, Loops, Bitwise, Macros)",
    subtitle: "Full-syllabus GATE C mix covering pointer-vs-integer swaps, macro side effects, signed right-shift habits, recursion static count, struct flexible arrays, and comma loops.",
    checklist: [
      "Comma expressions inside for-loop headers & short-circuit side effects",
      "Bitwise rotation, clear/toggle idioms & signedness promotions",
      "Recursion activation frames, string pointer reverse copy & struct offsets",
    ],
    traps: [
      "`for (int i = 0, j = 5; i < j; i++, j--)` uses the comma operator safely for multi-variable iteration — do NOT confuse `(i++, j--)` inside `for` with array indexing `arr[i, j]` (`arr[i, j]` parses `j` via comma operator, NOT 2D indexing!)!",
      "Macro `#define MAX(a,b) ((a)>(b)?(a):(b))` called as `MAX(x++, y)` increments `x` TWICE if `x > y`!",
    ],
    questions: [
      {
        id: "c-s28-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Macro Double-Evaluation Trap",
        syllabusTopic: "Macro Side-Effect Pitfall",
        question: "Trace the macro double-evaluation and state what integer is printed:",
        code: `#include <stdio.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))
int main(void) {
    int x = 5, y = 3;
    int m = MAX(x++, y);
    printf("%d", m * 10 + x);
    return 0;
}`,
        answer: 67,
        explanation: "Expands to `((x++) > (y) ? (x++) : (y))`. Condition evaluates `5 > 3` (True, `x` becomes `6`). True branch executes `x++` AGAIN, returning `6` (`m = 6`) and incrementing `x` to `7`. Output `6 * 10 + 7 = 67`."
      },
      {
        id: "c-s28-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Multi-Variable Comma For Loop",
        syllabusTopic: "for-Loop Comma Idioms",
        question: "What integer output is printed by this two-cursor `for` loop?",
        code: `#include <stdio.h>
int main(void) {
    int acc = 0, i, j;
    for (i = 1, j = 10; i < j; i += 2, j--) {
        acc += (j - i);
    }
    printf("%d", acc);
    return 0;
}`,
        answer: 18,
        explanation: "Iter 1: `i=1, j=10` (`1 < 10`), `acc += 9`. Iter 2: `i=3, j=9` (`3 < 9`), `acc += 6`. Iter 3: `i=5, j=8` (`5 < 8`), `acc += 3`. Iter 4: `i=7, j=7` (`7 < 7` False -> stop). Total `9 + 6 + 3 = 18`."
      },
      {
        id: "c-s28-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · 2D Indexing With Comma Operator Trap",
        syllabusTopic: "Comma vs Subscript",
        question: "Given `int M[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};`, what happens if someone mistakenly writes `M[1, 2]` instead of `M[1][2]`?",
        options: [
          "Evaluates to `6` (`row 1, col 2`)",
          "Syntax error",
          "Evaluates `1, 2` via comma operator to `2`, returning pointer to row `M[2]` (`int *`)",
          "Evaluates to `M[1][0]`"
        ],
        answer: 2,
        explanation: "Inside `[1, 2]`, `,` is the **comma operator** evaluating `1` (discarded) then returning `2`, so `M[1, 2]` means `M[2]` (a pointer to the third row `{7, 8, 9}`)!"
      },
      {
        id: "c-s28-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Population Count (Kernighan)",
        syllabusTopic: "Bit Manipulation Algorithms",
        question: "How many iterations does Kernighan's bit-counting `while` loop execute for `n = 0x3A7` (`935`)?",
        code: `int popcount(unsigned int n) {
    int c = 0;
    while (n) { n &= (n - 1); c++; }
    return c;
}`,
        answer: 7,
        explanation: "Kernighan's loop removes one `1`-bit per iteration. `0x3A7 = 0011 1010 0111` has `2 + 2 + 3 = 7` set bits, so `7` iterations."
      },
      {
        id: "c-s28-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion + Static Accumulation",
        syllabusTopic: "Static Storage in Recursion",
        question: "What integer output is printed by `f(3)`?",
        code: `#include <stdio.h>
int f(int n) {
    static int a = 1;
    if (n == 0) return 0;
    a += n;
    int t = f(n - 1);
    return t + a;
}
int main(void) { printf("%d", f(3)); return 0; }`,
        answer: 21,
        explanation: "Descending calls mutate `a` before unwinding: `f(3)` sets `a = 4`, `f(2)` sets `a = 6`, `f(1)` sets `a = 7`, and `f(0)` returns `0`. During unwinding, all three active frames read the final value `a = 7`, giving `f(1) = 7`, `f(2) = 14`, and `f(3) = 21`."
      },
      {
        id: "c-s28-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Typedef Void vs Struct Self-Reference",
        syllabusTopic: "typedef Rules",
        question: "Which `typedef` struct declaration for a singly linked node is **INVALID** in C?",
        options: [
          "`typedef struct Node { int v; struct Node *next; } Node;`",
          "`struct Node; typedef struct Node Node; struct Node { int v; Node *next; };`",
          "`typedef struct { int v; Node *next; } Node;`",
          "`typedef struct N *NP; struct N { int v; NP next; };`"
        ],
        answer: 2,
        explanation: "In `(C)`, the typedef name `Node` is NOT yet in scope inside the struct body before the closing brace + `Node;`, so `Node *next;` is an unknown type name!"
      },
      {
        id: "c-s28-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic Array Stride Mix",
        syllabusTopic: "Pointers & Casting",
        question: "Assuming `sizeof(int) = 4` and `sizeof(short) = 2` (`little-endian`), what integer is printed when `a = {0x00010002, 0x00030004}`?",
        code: `#include <stdio.h>
int main(void) {
    unsigned int a[2] = {0x00010002u, 0x00030004u};
    unsigned short *p = (unsigned short *)a;
    printf("%u", p[0] + p[2]);
    return 0;
}`,
        answer: 6,
        explanation: "Little-endian stores lower 16 bits at lower byte address: `a[0]` holds `p[0] = 0x0002 (2)` and `p[1] = 0x0001 (1)`; `a[1]` holds `p[2] = 0x0004 (4)` and `p[3] = 0x0003`. Sum `p[0] + p[2] = 2 + 4 = 6`."
      },
      {
        id: "c-s28-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Switch Case Constant Expression & Fallthrough",
        syllabusTopic: "switch Statements",
        question: "What integer output is printed by this `switch` loop?",
        code: `#include <stdio.h>
int main(void) {
    int k = 1;
    switch (k << 1) {
        case 1: k += 10;
        case 2: k += 20;
        case 3: k += 30; break;
        default: k += 40;
    }
    printf("%d", k);
    return 0;
}`,
        answer: 51,
        explanation: "`k << 1 = 2`, jumping directly to `case 2`: `k = 1 + 20 = 21`, falls through `case 3`: `k = 21 + 30 = 51`, hits `break`."
      },
      {
        id: "c-s28-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Return Value & Pointer",
        syllabusTopic: "Standard String Functions",
        question: "What integer output is printed (`note: strcpy returns its first argument dst!`)?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char dst[20];
    size_t len = strlen(strcat(strcpy(dst, "GATE"), "_CSE"));
    printf("%zu", len);
    return 0;
}`,
        answer: 8,
        explanation: "`strcpy(dst, \"GATE\")` copies `\"GATE\"` and returns `dst`. `strcat(dst, \"_CSE\")` produces `\"GATE_CSE\"` and returns `dst`. `strlen(\"GATE_CSE\") = 8`."
      },
      {
        id: "c-s28-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Passing to Solver",
        syllabusTopic: "Callback Function Pointers",
        question: "Which function parameter signature validly accepts a callback taking `int` and returning `int`?",
        options: [
          "`void map(int arr[], int n, int (*fn)(int))`",
          "`void map(int arr[], int n, int *fn(int))`",
          "`void map(int arr[], int n, int fn*(int))`",
          "`void map(int arr[], int n, (*fn)(int))`"
        ],
        answer: 0,
        explanation: "`int (*fn)(int)` is a pointer to a function `(int) -> int`. Option `(B)` `int *fn(int)` declares a function returning `int*`, which is invalid/different."
      },
      {
        id: "c-s28-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Recursive Sum Pattern",
        syllabusTopic: "Recursion Tracing",
        question: "What integer is returned by `g(4)`?",
        code: `int g(int n) {
    if (n <= 1) return 1;
    int s = n;
    for (int i = 1; i < n; i++) s += g(i);
    return s;
}`,
        answer: 15,
        explanation: "`g(1) = 1`. `g(2) = 2 + g(1) = 3`. `g(3) = 3 + g(1) + g(2) = 3 + 1 + 3 = 7`. `g(4) = 4 + g(1) + g(2) + g(3) = 4 + 1 + 3 + 7 = 15` (`pattern 2^n - 1`)."
      },
      {
        id: "c-s28-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Integer Overflow & Undefined Behavior",
        syllabusTopic: "Signed vs Unsigned Overflow",
        question: "According to the ISO C99/C11 standard (`assuming 32-bit int`), which operations are **WELL-DEFINED** (NOT Undefined Behavior)? (Choose ALL that apply)",
        options: [
          "`unsigned int u = 0u - 1u;` (unsigned wraparound modulo `2^32`)",
          "`int x = INT_MAX + 1;` (signed integer arithmetic overflow)",
          "`unsigned int s = 1u << 31;`",
          "`int *p = NULL;` (forming a null pointer without dereferencing it)"
        ],
        answer: [0, 2, 3],
        explanation: "Unsigned arithmetic `(A)`, shifting `1u` inside 32-bit unsigned width `(C)`, and holding `NULL` `(D)` are strictly well-defined in C. Signed overflow `(B)` is **Undefined Behavior**."
      },
      {
        id: "c-s28-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Linked List Build & Delete Sum",
        syllabusTopic: "malloc & Struct Nodes",
        question: "What integer output is printed by this linked chain (`memory leaked intentionally minimal snippet`)?",
        code: `#include <stdio.h>
struct L { int k; struct L *n; };
int main(void) {
    struct L nodes[4];
    for (int i = 0; i < 4; i++) {
        nodes[i].k = (i + 1) * 5;
        nodes[i].n = (i < 3) ? &nodes[i + 1] : NULL;
    }
    struct L *cur = &nodes[0];
    int sum = 0;
    while (cur != NULL) {
        sum += cur->k;
        cur = (cur->n) ? cur->n->n : NULL;
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 20,
        explanation: "Array holds `{5, 10, 15, 20}`. Step 1: `cur = &nodes[0]` adds `5`, jumps to `nodes[2]`. Step 2: `cur = &nodes[2]` adds `15`, `cur->n` is `&nodes[3]`, `nodes[3].n` is `NULL`, exits. Total `5 + 15 = 20`."
      },
      {
        id: "c-s28-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding With Trailing Char Array",
        syllabusTopic: "Struct Alignment & Tail Padding",
        question: "Assuming `int = 4B`, `short = 2B`, `char = 1B` (natural alignment), what is `sizeof(struct Msg)`?",
        code: `struct Msg {
    int id;
    char flags[3];
    short len;
};`,
        answer: 12,
        explanation: "`id` at `0..3` (`4B`), `flags` at `4..6` (`3B`), `+ 1B` padding so 2-byte `len` sits at even offset `8..9` (`2B`), `+ 2B` tail padding to round total up to struct alignment `4` -> `12` bytes."
      },
      {
        id: "c-s28-q15",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Short-Circuit Assignment Side Effect",
        syllabusTopic: "Logical Short-Circuiting",
        question: "Given `int a = 5, b = 5, c; c = (a == 5) || (++b > 5);`, what are `b` and `c` afterward?",
        options: [
          "`b = 6, c = 1`",
          "`b = 5, c = 1`",
          "`b = 6, c = 5`",
          "`b = 5, c = 0`"
        ],
        answer: 1,
        explanation: "`(a == 5)` is `1` (`True`), so `||` short-circuits immediately (`++b` never executes -> `b = 5`) and evaluates to boolean `1` (`c = 1`)."
      },
      {
        id: "c-s28-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Row Sum Pointer Loop",
        syllabusTopic: "2D Array Decay & Indexing",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int m[3][3] = {{2, 1, 4}, {3, 5, 1}, {6, 2, 7}};
    int diag = 0;
    for (int i = 0; i < 3; i++) diag += *(*(m + i) + i);
    printf("%d", diag);
    return 0;
}`,
        answer: 14,
        explanation: "Sums main diagonal: `m[0][0] + m[1][1] + m[2][2] = 2 + 5 + 7 = 14`."
      },
      {
        id: "c-s28-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Storage Class extern Declaration vs Definition",
        syllabusTopic: "Linkage & Initialization",
        question: "Which statement is **TRUE** about `extern int g;` vs `extern int g = 10;` at global file scope in C?",
        options: [
          "Both are declarations only (neither allocates memory)",
          "`extern int g;` is a pure declaration; adding `= 10` turns `extern int g = 10;` into a **definition** that allocates storage",
          "`extern int g = 10;` is always a syntax error",
          "`extern` forces zero initialization only inside functions"
        ],
        answer: 1,
        explanation: "An `extern` declaration WITH an initializer at file scope becomes an external **definition** allocating storage (`multiple files doing = 10 trigger linker multiple-definition error`)."
      },
      {
        id: "c-s28-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Length Subtraction",
        syllabusTopic: "Pointer Loop String Length",
        question: "What integer output is printed by this `while (*p++)` trap (`pay careful attention to the extra increment on null byte!`)?",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "HELLO";
    char *p = s;
    while (*p++) ;
    printf("%td", p - s);
    return 0;
}`,
        answer: 6,
        explanation: "`s` has characters at `0..4` and `'\\0'` at index `5`. When `p` reads `s[5] == '\\0'`, the loop condition is `0` (`False`), YET post-increment `p++` STILL advances `p` to `s + 6`! Thus `p - s = 6`."
      },
      {
        id: "c-s28-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Search Trace",
        syllabusTopic: "Recursion Call Counting",
        question: "How many array element comparisons `a[mid] == key` (explicit checks of line `if (a[mid] == key)`) happen before `bs(a, 0, 6, 42)` returns?",
        code: `int bs(int a[], int l, int r, int key) {
    if (l > r) return -1;
    int mid = l + (r - l) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] > key) return bs(a, l, mid - 1, key);
    return bs(a, mid + 1, r, key);
}
// a[] = {5, 12, 19, 25, 33, 42, 60}`,
        answer: 2,
        explanation: "Call 1 (`l=0, r=6`): `mid = 3` (`a[3] = 25 != 42`, check #1; `25 < 42`). Call 2 (`l=4, r=6`): `mid = 5` (`a[5] = 42 == 42`, check #2 -> returns `5`!). Total checks = `2`."
      },
      {
        id: "c-s28-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Flexible Array Member / Struct Rules",
        syllabusTopic: "Struct Sizing & Zero-Padding",
        question: "Which rule applies to C99 **flexible array members** (`struct Packet { int len; char data[]; };`)?",
        options: [
          "The flexible array `data[]` MUST be the **last** member of the struct (with at least 1 named member before it)",
          "`sizeof(struct Packet)` includes `10` default bytes for `data[]`",
          "`data[]` can appear as the very first member of a union",
          "Arrays of `struct Packet` (`struct Packet arr[5];`) can expand `data[]` per element"
        ],
        answer: 0,
        explanation: "In C99/C11, a flexible array member `T arr[];` must be the last member of a struct with at least one prior named field, contributes `0` elements to `sizeof(struct)`, and requires heap allocation `malloc(sizeof(*p) + n)`."
      }
    ]
  },

  // =========================================================================
  // SET 29: Mixed All-Topics C Practice IX
  // =========================================================================
  {
    setIndex: 28,
    title: "Set 29: Mixed All-Topics C Practice IX (Nested Loops, Recursion, Arrays, Bitwise, Unions)",
    subtitle: "Full-syllabus GATE C mix covering pointer-vs-array sizeof inside structs, harmonic/log loop counting, string tokenizing pointers, recursion return inversion, and enum switches.",
    checklist: [
      "Logarithmic & quadratic loop counts, bitwise extraction & unsigned arithmetic",
      "Static recursion state sharing vs local automatic shadowing",
      "Pointer chains, string mutation, function pointers & struct-union padding",
    ],
    traps: [
      "In `for (int i = n; i >= 1; i /= 2)`, iterations equal `floor(log2 n) + 1`, whereas `i *= 2` (`1..n`) runs `floor(log2 n) + 1` — check `=` boundary carefully!",
      "`char *p = ...; sizeof(p)` is ALWAYS pointer size (`8` on 64-bit), regardless of the length of the string it points to!",
    ],
    questions: [
      {
        id: "c-s29-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · String Pointer Size vs Length",
        syllabusTopic: "sizeof vs strlen on Strings",
        question: "On a 64-bit platform (`sizeof(char *) = 8`), what integer is printed?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s1[] = "GATE_CSE";
    char *s2 = "GATE_CSE";
    printf("%zu", sizeof(s1) + sizeof(s2) + strlen(s2));
    return 0;
}`,
        answer: 25,
        explanation: "`sizeof(s1)` = `9` bytes (`8 chars + '\\0'`). `sizeof(s2)` = `8` bytes (`64-bit pointer`). `strlen(s2)` = `8`. Sum `9 + 8 + 8 = 25`."
      },
      {
        id: "c-s29-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Gray Code Conversion",
        syllabusTopic: "Bitwise XOR & Right Shift",
        question: "Standard binary-to-Gray conversion computes `n ^ (n >> 1)`. What decimal integer output does `printf(\"%u\", n ^ (n >> 1));` print for `n = 11`?",
        answer: 14,
        explanation: "`11` in binary is `1011`. `11 >> 1 = 0101`. `1011 XOR 0101 = 1110` binary = `14` decimal."
      },
      {
        id: "c-s29-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Combined Loop Counting (Log * Log)",
        syllabusTopic: "Loop Complexity Tracing",
        question: "How many times does `count++` execute when `n = 16`?",
        code: `int count = 0;
for (int i = 1; i <= 16; i *= 2)
    for (int j = i; j >= 1; j /= 2)
        count++;`,
        answer: 15,
        explanation: "`i = 1` (`j`: `1` -> 1); `i = 2` (`j`: `2,1` -> 2); `i = 4` (`j`: `4,2,1` -> 3); `i = 8` (4); `i = 16` (5). Total `1 + 2 + 3 + 4 + 5 = 15`."
      },
      {
        id: "c-s29-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Negative Index Pointer Symmetry",
        syllabusTopic: "Pointer Subscripting",
        question: "Given `int a[] = {10, 20, 30, 40, 50}; int *p = &a[3];`, which expression evaluates to **`20`**?",
        options: [
          "`p[-1]`",
          "`(-2)[p]`",
          "`*(p + 1)`",
          "`p[1]`"
        ],
        answer: 1,
        explanation: "`p` points to `a[3] = 40`. `(-2)[p] === p[-2] === *(p - 2) === a[1] = 20`!"
      },
      {
        id: "c-s29-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Static + Call Count",
        syllabusTopic: "Static Variable Persistence Across Invocations",
        question: "In `main()`, `fn(3)` is called **TWICE in sequence**. What integer output is printed?",
        code: `#include <stdio.h>
int fn(int n) {
    static int x = 2;
    if (n <= 0) return x;
    x++;
    return fn(n - 1) + n;
}
int main(void) {
    int r1 = fn(3);
    int r2 = fn(2);
    printf("%d", r1 + r2);
    return 0;
}`,
        answer: 21,
        explanation: "First call `fn(3)`: `x` increments `2 -> 3` (`n=3`), `-> 4` (`n=2`), `-> 5` (`n=1`), `fn(0)` returns `5`. So `r1 = 5 + 1 + 2 + 3 = 11`. Second call `fn(2)` resumes with `x = 5`: increments `5 -> 6` (`n=2`), `-> 7` (`n=1`), `fn(0)` returns `7`. So `r2 = 7 + 1 + 2 = 10`. Sum `11 + 10 = 21`."
      },
      {
        id: "c-s29-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Precedence & Associativity MSQ",
        syllabusTopic: "C Operator Precedence",
        question: "Which operator precedence / associativity statements are **TRUE** in ISO C? (Choose ALL that apply)",
        options: [
          "Postfix `++` (`p++`) has strictly HIGHER precedence than prefix dereference `*p`.",
          "Shift operators `<<, >>` have HIGHER precedence than relational operators `<, >`.",
          "Bitwise `&` has HIGHER precedence than equality `==` (`careful: (x & 1 == 0) parses as x & (1 == 0)`!).",
          "Assignment operators `=, +=` associate RIGHT-TO-LEFT (`a = b = 5`)."
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are exact C grammar rules. (C) is the famous C bug trap: `==` has HIGHER precedence than `&`, `^`, and `|`, which is why `(x & 1) == 0` ALWAYS needs parentheses!"
      },
      {
        id: "c-s29-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Famous Bitwise Equality Trap (x & 1 == 0)",
        syllabusTopic: "Precedence Bug Tracing",
        question: "Trace the bug in `x & 1 == 0` carefully (`==` binds tighter than `&`!): what integer is printed?",
        code: `#include <stdio.h>
int main(void) {
    int a = 4 & 1 == 0;
    int b = (4 & 1) == 0;
    printf("%d", a * 10 + b);
    return 0;
}`,
        answer: 1,
        explanation: "`a = 4 & (1 == 0) = 4 & 0 = 0`! Meanwhile `b = (4 & 1) == 0 = 0 == 0 = 1`. Thus `0 * 10 + 1 = 1`."
      },
      {
        id: "c-s29-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Passing & Column Sum",
        syllabusTopic: "Multidimensional Arrays",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int colsum(int a[][3], int rows, int col) {
    int s = 0;
    for (int i = 0; i < rows; i++) s += *(*(a + i) + col);
    return s;
}
int main(void) {
    int m[3][3] = {{3, 7, 2}, {5, 1, 8}, {4, 6, 9}};
    printf("%d", colsum(m, 3, 1));
    return 0;
}`,
        answer: 14,
        explanation: "Sums column `1`: `7 + 1 + 6 = 14`."
      },
      {
        id: "c-s29-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · malloc Pointer Arithmetic Without Scaling",
        syllabusTopic: "void* vs Typed Pointer Arithmetic",
        question: "Suppose `int *p = (int *)malloc(10 * sizeof(int));` holds address `2000` (`sizeof(int) = 4`). What address does `(char *)p + 8` represent compared to `p + 8`?",
        options: [
          "`2008` and `2008`",
          "`2032` and `2008`",
          "`2008` and `2032`",
          "`2032` and `2032`"
        ],
        answer: 2,
        explanation: "`(char *)p + 8` steps `8 * sizeof(char) = 8` bytes (`2008`). `p + 8` steps `8 * sizeof(int) = 32` bytes (`2032`)."
      },
      {
        id: "c-s29-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding Mixed Widths",
        syllabusTopic: "Struct Layout Alignment",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `double = 8B`. Compute `sizeof(struct S)`.",
        code: `struct S {
    short a;
    char b;
    int c;
    short d;
};`,
        answer: 12,
        explanation: "`a` (`0..1`), `b` (`2`), `1B` pad (`3`) -> `c` (`4..7`), `d` (`8..9`), `2B` tail pad (`10..11`) to reach multiple of `4` = `12` bytes."
      },
      {
        id: "c-s29-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Digit Count + Power",
        syllabusTopic: "Recursive Trace",
        question: "What integer output is printed by `f(5234)`?",
        code: `#include <stdio.h>
int f(int n) {
    if (n == 0) return 0;
    int d = n % 10;
    return (d % 2 == 0) ? f(n / 10) : (10 * f(n / 10) + d);
}
int main(void) { printf("%d", f(5234)); return 0; }`,
        answer: 53,
        explanation: "Keeps ONLY odd digits preserving order! `f(5234)` (`4` even -> `f(523)`), `f(523)` (`3` odd -> `10*f(52) + 3`), `f(52)` (`2` even -> `f(5)`), `f(5)` (`5` odd -> `10*0 + 5 = 5`). Unwinding: `f(523) = 10*5 + 3 = 53`."
      },
      {
        id: "c-s29-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Zero-Initialization Rule of Partial Array",
        syllabusTopic: "Array Initializers",
        question: "After `int a[5] = {10, 20};`, what values sit in `a[2], a[3], a[4]` inside a C function?",
        options: [
          "Indeterminate garbage values",
          "`0, 0, 0` (remaining elements implicitly zero-initialized)",
          "`20, 20, 20`",
          "Compile-time error for too few initializers"
        ],
        answer: 1,
        explanation: "Whenever an explicit initializer list `{10, 20}` initializes at least 1 element of an automatic array, ALL remaining uninitialized elements are guaranteed zero-initialized (`0`)."
      },
      {
        id: "c-s29-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Break With Flag Simulation",
        syllabusTopic: "Control Flow Simulation",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= 5; j++) {
            if (i * j > 6) break;
            sum += 1;
        }
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 12,
        explanation: "Count pairs `(i, j)` with `1 <= i, j <= 5` and `i * j <= 6`: `i=1` gives `5`; `i=2` gives `3`; `i=3` gives `2`; `i=4` gives `1`; `i=5` gives `1`. Total = `5 + 3 + 2 + 1 + 1 = 12`."
      },
      {
        id: "c-s29-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Swap Chain in Cyclic Buffer",
        syllabusTopic: "Circular Pointer Array",
        question: "Trace the pointer chain carefully and print the final integer:",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {1, 3, 2, 0};
    int idx = 0;
    for (int step = 0; step < 3; step++) idx = a[idx];
    printf("%d", idx * 10 + a[idx]);
    return 0;
}`,
        answer: 1,
        explanation: "Step 0: `idx = a[0] = 1`. Step 1: `idx = a[1] = 3`. Step 2: `idx = a[3] = 0`. Thus `idx = 0` and `a[0] = 1`, giving `0 * 10 + 1 = 1`."
      },
      {
        id: "c-s29-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Union Anonymous / Tagged Behavior",
        syllabusTopic: "Union Initialization",
        question: "When initializing a `union U { int a; double b; char c; };` using brace syntax `union U u = {12};`, which member receives `12`?",
        options: [
          "All members simultaneously",
          "The **first** declared member (`u.a`)",
          "The largest member (`u.b`)",
          "Undefined which member is initialized"
        ],
        answer: 1,
        explanation: "Without C99 designated initializers (like `.b = 12.0`), positional `union U u = {12};` ALWAYS initializes the **first** named member (`a`)."
      },
      {
        id: "c-s29-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Increment + Lowercase Shift",
        syllabusTopic: "Character ASCII & Pointers",
        question: "What integer output is printed by this ASCII transform?",
        code: `#include <stdio.h>
int main(void) {
    char s[] = "ACE";
    for (char *p = s; *p; p++) *p += 1;
    printf("%d", (s[0] - 'A') + (s[2] - 'A'));
    return 0;
}`,
        answer: 6,
        explanation: "`\"ACE\"` becomes `\"BDF\"`. `s[0] - 'A' = 'B' - 'A' = 1`, and `s[2] - 'A' = 'F' - 'A' = 5`. Sum `1 + 5 = 6`."
      },
      {
        id: "c-s29-q17",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Pointers & const Qualified Casts",
        syllabusTopic: "const Pointer Conversion Rules",
        question: "Let `int x = 1; const int cx = 2;`. Which assignments are **VALID WITHOUT WARNING** in standard C? (Choose ALL that apply)",
        options: [
          "`const int *p = &x;` (`non-const to const-qualified pointer`)",
          "`int *p = &cx;` (`discarding const qualifier`)",
          "`const int *p = &cx;`",
          "`void *vp = &x;`"
        ],
        answer: [0, 2, 3],
        explanation: "Adding a `const` qualifier `(A)` and converting `int* -> void*` `(D)` are implicitly allowed. Assigning `const int*` to `int*` `(B)` violates type safety (discarding `const`)."
      },
      {
        id: "c-s29-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer + Recursion Combo",
        syllabusTopic: "Higher-Order C Tracing",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int sq(int x) { return x * x; }
int inc(int x) { return x + 1; }
int run(int (*f)(int), int (*g)(int), int n) {
    if (n <= 0) return 1;
    return f(run(g, f, n - 1));
}
int main(void) { printf("%d", run(sq, inc, 3)); return 0; }`,
        answer: 4,
        explanation: "`run(sq, inc, 3)` computes `sq(run(inc, sq, 2))` -> `inc(run(sq, inc, 1))` -> `sq(run(inc, sq, 0))` -> `1`. Unwinding: `sq(1) = 1`, `inc(1) = 2`, `sq(2) = 4`."
      },
      {
        id: "c-s29-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Linked Pointer Cycle Traversal Termination",
        syllabusTopic: "Self-Referential Structs",
        question: "Given a circular singly linked list of `4` nodes (`n0 -> n1 -> n2 -> n3 -> n0`), what happens in `while (p->next != head) p = p->next;` starting at `p = head` (`head = &n0`)?",
        options: [
          "Stops with `p == head`",
          "Stops at the **last** node `n3` (visiting `3` next hops)",
          "Infinite loop",
          "Dereferences `NULL`"
        ],
        answer: 1,
        explanation: "`p` advances `n0 -> n1 -> n2 -> n3`. At `n3`, `p->next == head`, stopping cleanly at the tail node `n3`."
      },
      {
        id: "c-s29-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Array Pointer Matrix Indexing",
        syllabusTopic: "Pointer to Row Matrix",
        question: "What integer output is printed by this 2D row pointer snippet?",
        code: `#include <stdio.h>
int main(void) {
    int m[2][4] = {{1, 3, 5, 7}, {2, 4, 6, 8}};
    int (*rp)[4] = m;
    printf("%d", rp[1][2] + (*rp)[3]);
    return 0;
}`,
        answer: 13,
        explanation: "`rp[1][2] = m[1][2] = 6`, and `(*rp)[3] = m[0][3] = 7`. Sum `6 + 7 = 13`."
      }
    ]
  },

  // =========================================================================
  // SET 30: Mixed All-Topics C Practice X
  // =========================================================================
  {
    setIndex: 29,
    title: "Set 30: Mixed All-Topics C Practice X (Comprehensive All-Modules Challenge)",
    subtitle: "Full-syllabus GATE C mix combining bitwise parity/XOR, switch-case, nested loop bounds, static recursion, string tokenization, heap frees & struct alignment.",
    checklist: [
      "Integer promotion, unary/binary precedence & macro parameter expansion",
      "Recursive call stacks, static state & array/pointer aliasing traps",
      "Struct padding, bit-fields, unions & dynamic memory lifecycles",
    ],
    traps: [
      "Passing a struct pointer `p` and modifying `p->x` mutates caller's struct, yet reassigning `p = ...` modifies ONLY the local pointer copy!",
      "`sizeof(\"abc\\0def\")` counts ALL bytes up to the final terminating `'\\0'` (`8` bytes!), whereas `strlen(\"abc\\0def\")` stops at the FIRST `'\\0'` (`3`)!",
    ],
    questions: [
      {
        id: "c-s30-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Escape Sequences Inside Literals",
        syllabusTopic: "Tokens & Escape Counts",
        question: "What integer is printed by `printf(\"%zu\", sizeof(\"A\\x41\\n\") + strlen(\"A\\x41\\n\"));` (`recall \\x41 is single char 'A'`)?",
        answer: 7,
        explanation: "String `\"A\\x41\\n\"` has 3 characters (`'A'`, `'\\x41'`, `'\\n'`) plus `'\\0'`, so `sizeof = 4` and `strlen = 3`. Sum `4 + 3 = 7`."
      },
      {
        id: "c-s30-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Toggle Bit Range XOR Mask",
        syllabusTopic: "Bit Manipulation",
        question: "What decimal integer results from toggling bits `1, 2, 3` (0-indexed from LSB) of `unsigned int x = 21;`?",
        answer: 27,
        explanation: "`21 = 0b10101`. Mask for bits `1, 2, 3` is `(1<<1)|(1<<2)|(1<<3) = 2 + 4 + 8 = 14 = 0b01110`. `0b10101 XOR 0b01110 = 0b11011 = 16 + 8 + 2 + 1 = 27`."
      },
      {
        id: "c-s30-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Integer Promotion Binary Operations",
        syllabusTopic: "char Promotion in Expressions",
        question: "In standard C, given `char a = 100, b = 30, c = 50;` (`assuming 8-bit signed char` and `32-bit int`), what happens when computing `char d = (a * b) / c;`?",
        options: [
          "`a * b` overflows `char` (`3000 > 127`), producing garbage",
          "Operands `a` and `b` promote to `int` BEFORE `*`, so `(100 * 30) / 50 = 60` computes safely without 8-bit overflow!",
          "Compile error (`char` cannot multiply)",
          "Division runs before multiplication"
        ],
        answer: 1,
        explanation: "Due to **integer promotion**, `char` operands automatically promote to `int` (`100 * 30 = 3000` without overflowing 8 bits!), and dividing by `50` gives `60`, which fits cleanly in `char d`!"
      },
      {
        id: "c-s30-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Sum With Break",
        syllabusTopic: "Loop Execution Tracing",
        question: "What integer output is printed by this nested loop?",
        code: `#include <stdio.h>
int main(void) {
    int total = 0;
    for (int i = 1; i <= 4; i++) {
        for (int j = 4; j >= 1; j--) {
            if (i == j) break;
            total += j;
        }
    }
    printf("%d", total);
    return 0;
}`,
        answer: 20,
        explanation: "`i=1`: `j=4,3,2` (`1` breaks -> `+9`). `i=2`: `j=4,3` (`2` breaks -> `+7`). `i=3`: `j=4` (`3` breaks -> `+4`). `i=4`: `j=4` breaks immediately (`+0`). Total = `9 + 7 + 4 + 0 = 20`."
      },
      {
        id: "c-s30-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static + Local Call Stack Mixed",
        syllabusTopic: "Recursion & Static Local",
        question: "What integer output is printed by `printf(\"%d\", rec(4))`?",
        code: `#include <stdio.h>
int rec(int n) {
    static int d = 1;
    int t = d;
    if (n <= 1) return t;
    d++;
    return t + rec(n - 1);
}
int main(void) { printf("%d", rec(4)); return 0; }`,
        answer: 10,
        explanation: "Each frame caches its OWN automatic `t = d` BEFORE incrementing `d`: `rec(4)` saves `t=1`, sets `d=2`; `rec(3)` saves `t=2`, sets `d=3`; `rec(2)` saves `t=3`, sets `d=4`; `rec(1)` saves `t=4`, returns `4`. Unwinding: `1 + 2 + 3 + 4 = 10`."
      },
      {
        id: "c-s30-q6",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Aliasing Mutation",
        syllabusTopic: "char[] Aliasing",
        question: "Trace `char s[] = \"GATE\"; char *p = s; p += 2; *p = 'L';`, what does `printf(\"%s\", s);` output?",
        options: [
          "`GATE`",
          "`LATE`",
          "`GALE`",
          "`GATEL`"
        ],
        answer: 2,
        explanation: "`s` is a writable array `\"GATE\"`. `p += 2` points to `s[2]` (`'T'`). Assigning `*p = 'L'` mutates `s` to `\"GALE\"`."
      },
      {
        id: "c-s30-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Pointer Double Indirection Difference",
        syllabusTopic: "Pointer Arithmetic in 2D Arrays",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[3][3] = {{10, 11, 12}, {20, 21, 22}, {30, 31, 32}};
    int *p = &a[0][0];
    int (*q)[3] = a;
    printf("%d", *(p + 4) + *(*(q + 2) + 1));
    return 0;
}`,
        answer: 52,
        explanation: "`*(p + 4)` skips 4 ints to `a[1][1] = 21`. `*(*(q + 2) + 1) = a[2][1] = 31`. Sum `21 + 31 = 52`."
      },
      {
        id: "c-s30-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Call by Value Struct Containing Array!",
        syllabusTopic: "Arrays Embedded Inside Structs",
        question: "When an array sits INSIDE a `struct` passed by value, is the array copied or shared? Trace and state the printed integer:",
        code: `#include <stdio.h>
struct Wrap { int a[3]; };
void mod(struct Wrap w) { w.a[0] = 99; }
int main(void) {
    struct Wrap x = {{10, 20, 30}};
    mod(x);
    printf("%d", x.a[0] + x.a[1]);
    return 0;
}`,
        answer: 30,
        explanation: "Because `a[3]` is wrapped inside `struct Wrap`, passing `x` by value copies ALL bytes of the struct (`including the entire array a[3]`)! So `mod(x)` changes ONLY the copy, leaving `x.a[0] = 10` (`10 + 20 = 30`)."
      },
      {
        id: "c-s30-q9",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Heap Pitfalls MSQ",
        syllabusTopic: "Heap Safety & Dangling Pointers",
        question: "Which heap-allocation practices in C prevent subtle memory bugs? (Choose ALL that apply)",
        options: [
          "Checking `if (p == NULL)` immediately after `malloc`/`calloc`/`realloc`",
          "Setting `p = NULL;` immediately after calling `free(p);`",
          "Writing `p = realloc(p, sz);` without saving `p` when `p` must still be freed on failure",
          "Using `calloc(n, sizeof *p)` when guaranteed zero-initialized buffers are required"
        ],
        answer: [0, 1, 3],
        explanation: "(A), (B), and (D) are standard defensive C practices. (C) loses the only reference to the original heap block if `realloc` returns `NULL`, leaking memory."
      },
      {
        id: "c-s30-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Sum & Depth",
        syllabusTopic: "Divide-and-Conquer Trace",
        question: "What integer output is printed by `dc(a, 0, 5)`?",
        code: `#include <stdio.h>
int dc(int a[], int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) / 2;
    int x = dc(a, l, m);
    int y = dc(a, m + 1, r);
    return (x > y) ? x : y;
}
int main(void) {
    int a[] = {4, 19, 7, 23, 11, 15};
    printf("%d", dc(a, 0, 5));
    return 0;
}`,
        answer: 23,
        explanation: "`dc` recursively computes the maximum element of `a[0..5]`, which is `23`."
      },
      {
        id: "c-s30-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Comma vs Semicolon Empty Loop Trap",
        syllabusTopic: "Semicolon After Loop Header",
        question: "What does the following C snippet print (`watch the trailing semicolon after for(...)`)?",
        code: `int i;
for (i = 0; i < 5; i++);
    printf("%d", i);`,
        options: [
          "`01234`",
          "`4`",
          "`5`",
          "Compile error"
        ],
        answer: 2,
        explanation: "The `;` after `for (...)` creates an empty loop body running until `i == 5`. Then `printf(\"%d\", i)` executes ONCE afterward, printing `5`."
      },
      {
        id: "c-s30-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer + Array Filter Count",
        syllabusTopic: "Callback Predicate Pattern",
        question: "What integer output is printed by this predicate callback trace?",
        code: `#include <stdio.h>
int is_even(int x) { return (x & 1) == 0; }
int is_pos(int x) { return x > 0; }
int count_if(int a[], int n, int (*pred)(int)) {
    int c = 0;
    for (int i = 0; i < n; i++) c += pred(a[i]);
    return c;
}
int main(void) {
    int a[] = {-4, 3, 6, -2, 8, 5};
    printf("%d", count_if(a, 6, is_even) * 10 + count_if(a, 6, is_pos));
    return 0;
}`,
        answer: 44,
        explanation: "Even elements (`{-4, 6, -2, 8}`) = `4`. Positive elements (`{3, 6, 8, 5}`) = `4`. Result `4 * 10 + 4 = 44`."
      },
      {
        id: "c-s30-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding Nested vs Flat",
        syllabusTopic: "Struct Alignment Rules",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B` (`natural alignment`). What is `sizeof(struct S)`?",
        code: `struct S {
    char c1;
    int a;
    short s;
    char c2;
};`,
        answer: 12,
        explanation: "`c1` (`0`) + `3B` pad (`1..3`) -> `a` (`4..7`) -> `s` (`8..9`) -> `c2` (`10`) + `1B` tail pad (`11`) to reach multiple of `4` = `12` bytes."
      },
      {
        id: "c-s30-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Union Multi-Type Read Portability",
        syllabusTopic: "Unions & Active Member",
        question: "Which statement is **TRUE** about writing to one member `u.f = 3.5f;` of a `union U { int i; float f; };` and immediately reading `u.i` in C?",
        options: [
          "Converts `3.5f` numerically to integer `3` automatically",
          "Reinterprets the raw underlying bytes/IEEE-754 representation (`type punning`) rather than performing numeric conversion",
          "Raises a compile-time type mismatch error",
          "Zeroes out `u.i` first"
        ],
        answer: 1,
        explanation: "A `union` overlays the same memory bytes without type conversion; reading `u.i` interprets the raw IEEE-754 float bits (`0x40600000`) as an `int`."
      },
      {
        id: "c-s30-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Precedence Unary + Prefix + Postfix",
        syllabusTopic: "Unary Expression Evaluation",
        question: "What integer output is printed by this strictly sequenced snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 4;
    int x = ++a * 2;
    int y = b-- + x;
    printf("%d", a + b + x + y);
    return 0;
}`,
        answer: 27,
        explanation: "`++a` makes `a = 4`, so `x = 4 * 2 = 8`. Next `b--` reads `4` and sets `b = 3`, so `y = 4 + 8 = 12`. Final: `4 + 3 + 8 + 12 = 27`."
      },
      {
        id: "c-s30-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive String Character Filter Count",
        syllabusTopic: "Recursion on char*",
        question: "What integer output is printed by `f(\"abacaba\")`?",
        code: `#include <stdio.h>
int f(const char *s) {
    if (!*s) return 0;
    if (*s == 'a') return 1 + f(s + 1);
    return f(s + 1) * 2;
}
int main(void) { printf("%d", f("abacaba")); return 0; }`,
        answer: 15,
        explanation: "Backward trace of `\"abacaba\"`: `s[6]='a' -> 1`, `s[5]='b' -> 2`, `s[4]='a' -> 3`, `s[3]='c' -> 6`, `s[2]='a' -> 7`, `s[1]='b' -> 14`, `s[0]='a' -> 1 + 14 = 15`."
      },
      {
        id: "c-s30-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dangling vs NULL Pointer Best Check",
        syllabusTopic: "Heap Lifecycle",
        question: "Consider: `int *p = malloc(sizeof(int)); *p = 10; int *q = p; free(p); p = NULL;`. What is the state of `q`?",
        options: [
          "`q` automatically becomes `NULL` too",
          "`q` is now a **dangling pointer** pointing to freed heap memory",
          "`*q` safely evaluates to `10` forever",
          "`free(q)` safely frees `10` a second time"
        ],
        answer: 1,
        explanation: "Setting `p = NULL` updates only `p`, leaving alias `q` pointing to already-freed heap storage (dangling pointer; neither dereferencing `*q` nor double-freeing `free(q)` is valid)."
      },
      {
        id: "c-s30-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Enum Switch & Bitwise Flags Combined",
        syllabusTopic: "Enumerations as Bitmasks",
        question: "What integer is printed by this `enum` bitmask trace?",
        code: `#include <stdio.h>
enum Perm { READ = 1, WRITE = 2, EXEC = 4 };
int main(void) {
    int p = READ | WRITE | EXEC;
    p &= ~WRITE;
    printf("%d", p);
    return 0;
}`,
        answer: 5,
        explanation: "`READ | WRITE | EXEC = 1 | 2 | 4 = 7`. Clearing `WRITE` (`& ~2`) leaves `1 | 4 = 5`."
      },
      {
        id: "c-s30-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Transpose Trace Diagonal/Upper",
        syllabusTopic: "2D Array Loops",
        question: "Trace the in-place upper-triangle copy/transpose and compute `m[0][2] + m[2][0]`:",
        code: `#include <stdio.h>
int main(void) {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) {
            int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t;
        }
    printf("%d", m[0][2] + m[2][0]);
    return 0;
}`,
        answer: 10,
        explanation: "Notice the inner loop runs `j = 0..2` across ALL pairs (`instead of j = i + 1..2`), so EVERY off-diagonal pair `(i, j)` gets swapped **TWICE** (`returning m back to original`!): `m[0][2] = 3` and `m[2][0] = 7` -> sum `3 + 7 = 10`!"
      },
      {
        id: "c-s30-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function & Pointer Guarantees",
        syllabusTopic: "All-Topics Review MSQ",
        question: "Which statements are **TRUE** in ISO C? (Choose ALL that apply)",
        options: [
          "A function parameter `int a[]` is 100% identical to `int *a` as viewed inside the callee.",
          "`a[i] == *(a + i)` applies identically whether `a` is an array or a pointer.",
          "`NULL == 0` evaluates to `1` (`True`) in pointer/null-constant comparison.",
          "`sizeof(void)` is strictly defined as `1` in ISO C."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard ISO C rules. (D) is false: `void` is an incomplete type whose `sizeof(void)` is illegal in standard ISO C (`only a non-standard GCC extension treats sizeof(void) == 1`)."
      }
    ]
  }
];
