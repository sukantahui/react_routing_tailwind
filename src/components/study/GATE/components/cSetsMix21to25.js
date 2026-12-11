// GATE CSE C Programming Question Sets: Sets 21 to 25 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const C_SETS_21_TO_25 = [
  // =========================================================================
  // SET 21: Mixed All-Topics C Practice I
  // =========================================================================
  {
    setIndex: 20,
    title: "Set 21: Mixed All-Topics C Practice I (Operators, Static Recursion, Pointers, Structs)",
    subtitle: "Full-syllabus GATE C mix covering printf nesting, bitwise masking, switch fallthrough, static recursion, 2D array decay, malloc, and struct alignment.",
    checklist: [
      "Tokens, signed/unsigned integer promotion & short-circuit precedence",
      "switch-case fallthrough, loop step tracing & static variables in recursion",
      "1D/2D pointer arithmetic, string literals, heap allocation & struct padding",
    ],
    traps: [
      "`sizeof` evaluates at compile time and NEVER executes side effects (`x++` inside `sizeof(x++)` does NOT increment `x`!).",
      "In a 2D array `int a[3][4]`, `a` has type `int (*)[4]` (advances by `4 * sizeof(int)` bytes), whereas `&a` has type `int (*)[3][4]` (advances by the entire 48 bytes)!",
    ],
    questions: [
      {
        id: "c-s21-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · sizeof Non-Evaluation",
        syllabusTopic: "Compile-Time sizeof & Promotion",
        question: "What integer output is printed by this standard C program?",
        code: `#include <stdio.h>
int main(void) {
    int x = 10;
    int s = sizeof(x++ + 1.5);
    printf("%d", x + s);
    return 0;
}`,
        answer: 18,
        explanation: "Assuming standard 64-bit LP64 (`double = 8 bytes`), `x++ + 1.5` has type `double` (`sizeof = 8`), AND `sizeof` NEVER evaluates its operand (except VLAs), so `x` stays `10`. Result = `10 + 8 = 18`."
      },
      {
        id: "c-s21-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Short-Circuit & Comma",
        syllabusTopic: "Logical Short-Circuit Evaluation",
        question: "What integer is printed by this C snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a = 1, b = 2, c = 3;
    int res = (a-- && ++b) || (++c && --a);
    printf("%d", 100*a + 10*b + c + res);
    return 0;
}`,
        answer: 34,
        explanation: "`a--` evaluates to `1` (True) while changing `a` to `0`; then `++b` executes (`b = 3`), making the LHS of `||` evaluate to `1` (`True`). Short-circuiting skips the entire RHS `(++c && --a)`, leaving `c = 3` and `res = 1`. Final: `100*0 + 10*3 + 3 + 1 = 34`."
      },
      {
        id: "c-s21-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Bitwise Lowest Set Bit",
        syllabusTopic: "Bitwise Two's Complement Idioms",
        question: "For any positive 32-bit integer `x > 0`, what does the C expression `x & (~x + 1)` (equivalently `x & -x`) compute?",
        options: [
          "Clears the rightmost set bit of `x`",
          "Isolates the rightmost (least significant) set `1`-bit of `x`",
          "Counts total set bits in `x`",
          "Toggles all bits except the MSB"
        ],
        answer: 1,
        explanation: "`-x = ~x + 1` copies bits up through the lowest `1`-bit identically and flips everything strictly left of it, so `x & -x` isolates ONLY the lowest set bit (`2^k`). Note `x & (x - 1)` clears the rightmost set bit."
      },
      {
        id: "c-s21-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · switch Fallthrough",
        syllabusTopic: "Control Flow switch-case",
        question: "Trace the variable `sum` and state what integer is printed:",
        code: `#include <stdio.h>
int main(void) {
    int i, sum = 0;
    for (i = 0; i < 4; i++) {
        switch (i) {
            case 0: sum += 1;
            case 1: sum += 2; break;
            case 2: sum += 4;
            default: sum += 8;
        }
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 25,
        explanation: "`i=0`: enters `case 0` (`+1`), falls through to `case 1` (`+2`), hits `break` (`sum=3`). `i=1`: enters `case 1` (`+2`), breaks (`sum=5`). `i=2`: enters `case 2` (`+4`), falls through `default` (`+8`, `sum=17`). `i=3`: enters `default` (`+8`, `sum=25`)."
      },
      {
        id: "c-s21-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · continue in Nested Loops",
        syllabusTopic: "Loop Control break/continue",
        question: "What integer output does this nested loop produce?",
        code: `#include <stdio.h>
int main(void) {
    int count = 0;
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= 4; j++) {
            if ((i + j) % 2 == 0) continue;
            if (j > 2) break;
            count += i;
        }
    }
    printf("%d", count);
    return 0;
}`,
        answer: 10,
        explanation: "`i=1`: `j=1` (sum 2, continue), `j=2` (`1+2=3` odd, `j<=2`, `count+=1`), `j=3` (4, continue), `j=4` (`1+4=5` odd, `j>2 -> break`). `i=2`: `j=1` (`2+1=3` odd, `count+=2`), `j=2` (continue), `j=3` (`j>2 -> break`). `i=3`: `j=1` (continue), `j=2` (`count+=3`), `j=4` (break). `i=4`: `j=1` (`count+=4`), `j=3` (break). Total = `1 + 2 + 3 + 4 = 10`."
      },
      {
        id: "c-s21-q6",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Signed vs Unsigned Comparison",
        syllabusTopic: "Usual Arithmetic Conversions",
        question: "On a 32-bit machine (`int` and `unsigned int` are 32 bits), what does this print?",
        code: `unsigned int u = 1;
int s = -2;
printf("%d", (s < u) ? 1 : 0);`,
        options: [
          "`1`",
          "`0`",
          "Compile error",
          "`-2`"
        ],
        answer: 1,
        explanation: "When comparing `int` and `unsigned int` of the same rank, `s = -2` converts to `unsigned int` (`UINT_MAX - 1 = 4294967294`), which is `> 1`, so `s < u` is FALSE (`0`)."
      },
      {
        id: "c-s21-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Local in Recursion",
        syllabusTopic: "Storage Classes & Recursion",
        question: "What value is printed by `printf(\"%d\", f(5))`?",
        code: `#include <stdio.h>
int f(int n) {
    static int r = 0;
    if (n <= 0) return 1;
    if (n > 3) {
        r = n;
        return f(n - 2) + 2;
    }
    return f(n - 1) + r;
}
int main(void) { printf("%d", f(5)); return 0; }`,
        answer: 18,
        explanation: "`f(5)`: `n > 3`, sets static `r = 5`, evaluates `f(3) + 2`. Inside `f(3)` (`n <= 3`), calls `f(2) + r`; `f(2)` calls `f(1) + r`; `f(1)` calls `f(0) + r`; `f(0)` returns `1`. Unwinding with `r = 5`: `f(1) = 1 + 5 = 6`, `f(2) = 11`, `f(3) = 16`, `f(5) = 16 + 2 = 18`."
      },
      {
        id: "c-s21-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Call-by-Reference via Pointer",
        syllabusTopic: "Pointer Arguments & Aliasing",
        question: "What integer output is printed by this function call trace?",
        code: `#include <stdio.h>
void g(int *p, int q) {
    *p = *p + q;
    q = *p * 2;
    p = &q;
    *p = 99;
}
int main(void) {
    int a = 7, b = 4;
    g(&a, b);
    printf("%d", a + b);
    return 0;
}`,
        answer: 15,
        explanation: "Only `*p = *p + q` mutates caller's `a`: `a = 7 + 4 = 11`. Next `q` (`22`) is passed by value, and reassigning local pointer `p = &q` and `*p = 99` only affects local `q`, leaving caller's `a = 11` and `b = 4`. Sum = `11 + 4 = 15`."
      },
      {
        id: "c-s21-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Scope Shadowing & extern",
        syllabusTopic: "Block Scope & Linkage",
        question: "What does the following C snippet print?",
        code: `int x = 10;
int f(void) {
    int x = 20;
    {
        extern int x;
        return x + 5;
    }
}`,
        options: [
          "`25`",
          "`15`",
          "`5`",
          "Compile error due to redeclaration"
        ],
        answer: 1,
        explanation: "Inside the inner block, `extern int x;` re-establishes external linkage resolving to the file-scope `int x = 10;` (hiding `int x = 20`), so `x + 5 = 15`."
      },
      {
        id: "c-s21-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Tree Recursion Invocation Count",
        syllabusTopic: "Recursive Call Tracing",
        question: "How many **total times** is `rec()` invoked (including the initial call `rec(4)`)?",
        code: `int count = 0;
int rec(int n) {
    count++;
    if (n <= 1) return 1;
    return rec(n - 1) + rec(n - 2);
}
// Called once as rec(4)`,
        answer: 9,
        explanation: "Call tree for `rec(4)`: `rec(4)` -> `rec(3)` + `rec(2)`. `rec(3)` -> `rec(2)` + `rec(1)`. Each `rec(2)` -> `rec(1)` + `rec(0)`. Formula `2*F_{n+1} - 1` (`F_5 = 5`): `2*5 - 1 = 9` calls (`rec(4):1, rec(3):1, rec(2):2, rec(1):3, rec(0):2 => 1+1+2+3+2 = 9`)."
      },
      {
        id: "c-s21-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Commutativity & Subscript",
        syllabusTopic: "Array-Pointer Equivalence",
        question: "What integer output does this array pointer expression print?",
        code: `#include <stdio.h>
int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int *p = arr + 1;
    printf("%d", 2[p] + *(arr + 1) - p[-1]);
    return 0;
}`,
        answer: 50,
        explanation: "`p` points to `arr[1] = 20`. `2[p] === p[2] === arr[3] = 40`. `*(arr + 1) = arr[1] = 20`. `p[-1] === *(p - 1) === arr[0] = 10`. Result = `40 + 20 - 10 = 50`."
      },
      {
        id: "c-s21-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Array Pointer Arithmetic",
        syllabusTopic: "2D Arrays & Row Pointers",
        question: "Given `int M[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};`, what integer is printed by `printf(\"%d\", *(*(M + 1) + 2) + **(M + 2));`?",
        answer: 16,
        explanation: "`*(*(M + 1) + 2) = M[1][2] = 7`. `**(M + 2) = M[2][0] = 9`. Sum `7 + 9 = 16`."
      },
      {
        id: "c-s21-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · String Literal Mutability",
        syllabusTopic: "char[] vs char*",
        question: "Which statement is **TRUE** comparing `char s1[] = \"GATE\";` and `char *s2 = \"GATE\";`?",
        options: [
          "`sizeof(s1) == sizeof(s2)` on 64-bit systems",
          "Modifying `s1[0] = 'M'` is valid; modifying `s2[0] = 'M'` triggers **Undefined Behavior**",
          "`s1++` compiles cleanly",
          "Both `s1` and `s2` reside strictly in read-only `.rodata`"
        ],
        answer: 1,
        explanation: "`s1` is a stack-allocated writable 5-byte `char[5]` (`sizeof = 5`, non-assignable lvalue so `s1++` is illegal). `s2` is a `char*` pointer (`sizeof = 8` on 64-bit) pointing to a string literal in read-only memory (modifying via `*s2` is UB)."
      },
      {
        id: "c-s21-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Length vs Size",
        syllabusTopic: "strlen vs sizeof",
        question: "What integer output is printed by this `string.h` program?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[12] = "abc\\0def";
    printf("%zu", sizeof(s) + strlen(s));
    return 0;
}`,
        answer: 15,
        explanation: "`sizeof(s)` is the fixed array size `12`. `strlen(s)` stops at the first `'\\0'`, returning `3` (`\"abc\"`). Sum `12 + 3 = 15`."
      },
      {
        id: "c-s21-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Allocation calloc vs malloc",
        syllabusTopic: "Dynamic Memory & realloc",
        question: "Which statement regarding C dynamic memory functions (`stdlib.h`) is **FALSE**?",
        options: [
          "`calloc(n, size)` zero-initializes all allocated bytes, unlike `malloc`",
          "`free(NULL)` is a safe no-op defined by the C standard",
          "`realloc(NULL, sz)` behaves identically to `malloc(sz)`",
          "`free(p)` automatically resets pointer variable `p` back to `NULL`"
        ],
        answer: 3,
        explanation: "`free(p)` is pass-by-value, so it deallocates the heap block WITHOUT changing `p` itself (`p` becomes a dangling pointer unless manually assigned `p = NULL`)."
      },
      {
        id: "c-s21-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array Pointer vs Pointer Array",
        syllabusTopic: "Complex Declarations",
        question: "What is the exact C type of `p` in the declaration `int (*(*p)(int))[5];`?",
        options: [
          "Array of 5 function pointers returning `int`",
          "Pointer to a function taking `int` and returning a pointer to an array of 5 `int`s",
          "Function returning pointer to 5 `int` pointers",
          "Pointer to a `5 x int` array of functions"
        ],
        answer: 1,
        explanation: "Clockwise/spiral rule: `*p` (pointer to) `(*p)(int)` (function taking `int`) returning `*` (pointer to) `[5]` (array of 5) `int`."
      },
      {
        id: "c-s21-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Swapping Array Pointers",
        syllabusTopic: "Pointer to Pointer Tracing",
        question: "What integer output is printed by this double-pointer snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {10, 20, 30, 40};
    int *p[] = {a + 3, a + 2, a + 1, a};
    int **pp = p;
    pp++;
    printf("%d", **pp + *(*pp + 1));
    return 0;
}`,
        answer: 70,
        explanation: "Initially `pp` points to `p[0]` (`a + 3`). After `pp++`, `pp` points to `p[1]`, so `*pp = a + 2`. Then `**pp = *(a + 2) = 30`, and `*(*pp + 1) = *(a + 3) = 40`. Sum `30 + 40 = 70`."
      },
      {
        id: "c-s21-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Structure Alignment Padding",
        syllabusTopic: "Struct Size & Alignment",
        question: "Assume `char = 1B` (1B aligned), `int = 4B` (4B aligned), `double = 8B` (8B aligned). What is `sizeof(struct S)`?",
        code: `struct S {
    char a;
    double b;
    char c;
    int d;
};`,
        answer: 24,
        explanation: "`a` at offset `0` (`1B`), `+ 7B` padding -> `b` at `8..15` (`8B`), `c` at `16` (`1B`), `+ 3B` padding -> `d` at `20..23` (`4B`). Total `24` bytes (divisible by max alignment `8`)."
      },
      {
        id: "c-s21-q19",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Unions & Bit-Fields MSQ",
        syllabusTopic: "Unions, Enums & Bit-Fields",
        question: "Which statements about `union`, `enum`, and `bit-fields` in standard C are **TRUE**? (Choose ALL that apply)",
        options: [
          "All members of a `union` share the same starting memory address",
          "The address-of operator `&` CANNOT be applied to a `struct` bit-field member",
          "`enum` constants default to starting at `0` (`0, 1, 2, ...`) unless explicitly assigned",
          "`sizeof(union U)` equals the sum of sizes of all members of `U`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard C rules (`bit-fields` may not sit on byte boundaries, so `&` is forbidden). (D) is false: `sizeof(union U)` is at least the size of its LARGEST member (plus tail alignment padding), NOT the sum."
      },
      {
        id: "c-s21-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Struct Walk",
        syllabusTopic: "Linked Node Pointer Trace",
        question: "What integer output is printed by this linked struct snippet?",
        code: `#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
    struct Node n3 = {5, NULL}, n2 = {4, &n3}, n1 = {2, &n2};
    struct Node *h = &n1;
    h->next->next->v += h->v * h->next->v;
    printf("%d", n3.v);
    return 0;
}`,
        answer: 13,
        explanation: "`h->v = 2`, `h->next->v = 4`, and `h->next->next` is `&n3`. Thus `n3.v` updates from `5` to `5 + (2 * 4) = 13`."
      }
    ]
  },

  // =========================================================================
  // SET 22: Mixed All-Topics C Practice II
  // =========================================================================
  {
    setIndex: 21,
    title: "Set 22: Mixed All-Topics C Practice II (Macros, Loops, Recursion, Arrays, Unions)",
    subtitle: "Full-syllabus GATE C mix featuring macro substitution pitfalls, ternary associativity, array decay under &arr, recursion return tracing, and endian unions.",
    checklist: [
      "Preprocessor #define macro expansion vs inline functions & operator precedence",
      "Ternary ?: right-to-left associativity & loop boundary precision",
      "Recursion call stacks, &arr + 1 offsets & pointer-based string reversal",
    ],
    traps: [
      "`#define SQ(x) x * x` expands `SQ(3 + 2)` to `3 + 2 * 3 + 2 = 11` (NOT `25`) because text substitution happens before parsing!",
      "In C, ternary operator `?:` associates **RIGHT-TO-LEFT**: `a ? b : c ? d : e` parses as `a ? b : (c ? d : e)`!",
    ],
    questions: [
      {
        id: "c-s22-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Macro Substitution Pitfall",
        syllabusTopic: "Preprocessor #define Expansion",
        question: "What integer is printed by this macro snippet?",
        code: `#include <stdio.h>
#define MUL(a, b) a * b
int main(void) {
    printf("%d", MUL(2 + 3, 4 + 1));
    return 0;
}`,
        answer: 15,
        explanation: "Textual substitution produces `2 + 3 * 4 + 1`. By multiplication precedence, `2 + 12 + 1 = 15` (NOT `25`)."
      },
      {
        id: "c-s22-q2",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · printf Character Count Inside Expression",
        syllabusTopic: "stdio Return Values",
        question: "What is the exact integer printed on stdout by this C program (`note: no spaces`)?",
        code: `#include <stdio.h>
int main(void) {
    int a = printf("123");
    int b = printf("%d", a + 10);
    printf("%d", a + b);
    return 0;
}`,
        answer: 123135,
        explanation: "First `printf(\"123\")` outputs `123` and returns `a = 3`. Second `printf(\"%d\", 13)` outputs `13` and returns `b = 2`. Third `printf(\"%d\", 3 + 2)` outputs `5`. Concatenated stdout = `123135`."
      },
      {
        id: "c-s22-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Shifts & Parity Masking",
        syllabusTopic: "Bitwise Operators",
        question: "What decimal integer is printed here?",
        code: `#include <stdio.h>
int main(void) {
    unsigned int x = 0x2D; // 45
    unsigned int y = (x ^ (x >> 2)) & 0x0F;
    printf("%u", y);
    return 0;
}`,
        answer: 6,
        explanation: "`0x2D` in binary = `0010 1101`. `x >> 2 = 0000 1011`. `0010 1101 XOR 0000 1011 = 0010 0110`. Masking `& 0x0F` keeps lower 4 bits `0110 = 6`."
      },
      {
        id: "c-s22-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Sequence Points & Undefined Behavior",
        syllabusTopic: "Undefined Behavior in C Expressions",
        question: "Which C expression has **UNDEFINED BEHAVIOR** according to the ISO C99/C11 standard (`assuming int i = 5;`)?",
        options: [
          "`int k = (i++, i + 2);`",
          "`int k = (i > 0) ? i++ : ++i;`",
          "`int k = i++ + ++i;`",
          "`int k = (i != 5) && (++i > 0);`"
        ],
        answer: 2,
        explanation: "Comma `(,)`, ternary `(?:)`, and `&&` all introduce sequence points / value-computation ordering between LHS and RHS! Only `i++ + ++i` modifies `i` twice unsequenced between sequence points -> **Undefined Behavior**."
      },
      {
        id: "c-s22-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · While Loop Unsigned Wrap / Termination",
        syllabusTopic: "Loop Tracing & Signed Arithmetic",
        question: "What integer output is printed by this `do-while` loop?",
        code: `#include <stdio.h>
int main(void) {
    int x = 1, y = 16;
    do {
        x += 2;
        y /= 2;
    } while (x < y);
    printf("%d", x * 10 + y);
    return 0;
}`,
        answer: 54,
        explanation: "Iter 1: `x = 3, y = 8` (`3 < 8` True). Iter 2: `x = 5, y = 4` (`5 < 4` False -> exits). `5 * 10 + 4 = 54`."
      },
      {
        id: "c-s22-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Binary Print Value Sum",
        syllabusTopic: "Recursion Stack Unwinding",
        question: "Trace `bar(13)` and compute the integer output printed:",
        code: `#include <stdio.h>
int bar(int n) {
    if (n == 0) return 0;
    return (n % 2) + 10 * bar(n / 2);
}
int main(void) { printf("%d", bar(13)); return 0; }`,
        answer: 1101,
        explanation: "`bar(13) = 1 + 10*bar(6)`; `bar(6) = 0 + 10*bar(3)`; `bar(3) = 1 + 10*bar(1)`; `bar(1) = 1 + 10*0 = 1`. Unwinding: `bar(3)=11 -> bar(6)=110 -> bar(13)=1101` (binary representation of 13!)."
      },
      {
        id: "c-s22-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Multiple Static Variables",
        syllabusTopic: "Static Storage Lifetime",
        question: "What integer is printed by `main()`?",
        code: `#include <stdio.h>
int step(int k) {
    static int s = 3;
    s += k;
    return s;
}
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 3; i++) sum += step(i);
    printf("%d", sum);
    return 0;
}`,
        answer: 19,
        explanation: "Call 1 (`k=1`): `s = 3+1 = 4`, returns `4`. Call 2 (`k=2`): `s = 4+2 = 6`, returns `6`. Call 3 (`k=3`): `s = 6+3 = 9`, returns `9`. Total `4 + 6 + 9 = 19`."
      },
      {
        id: "c-s22-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Complexity",
        syllabusTopic: "Time Complexity of C Loops",
        question: "What is the tight asymptotic time complexity `Theta(...)` of this C loop?",
        code: `for (int i = 1; i <= n; i *= 2)
    for (int j = 1; j <= i; j++)
        sum++;`,
        options: [
          "`Theta(n log n)`",
          "`Theta(n)`",
          "`Theta(n^2)`",
          "`Theta((log n)^2)`"
        ],
        answer: 1,
        explanation: "Inner loop executes `1 + 2 + 4 + ... + 2^k` (`where 2^k <= n`), a geometric series summing to `2*2^k - 1 = Theta(n)`."
      },
      {
        id: "c-s22-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Whole Array Address (&a + 1)",
        syllabusTopic: "Array Decay vs Address of Array",
        question: "What integer is printed by this pointer trick?",
        code: `#include <stdio.h>
int main(void) {
    int a[5] = {11, 22, 33, 44, 55};
    int *p = (int *)(&a + 1);
    printf("%d", *(a + 1) + *(p - 2));
    return 0;
}`,
        answer: 66,
        explanation: "`&a` has type `int (*)[5]`, so `&a + 1` points one past the end (`just past a[4]`). Cast to `int*`, `p - 2` points to `a[3] = 44`. Meanwhile `*(a + 1) = 22`. Sum `22 + 44 = 66`."
      },
      {
        id: "c-s22-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Array Parameter sizeof Decay",
        syllabusTopic: "Passing Arrays to Functions",
        question: "On a 64-bit platform (`sizeof(int) = 4`, `sizeof(int *) = 8`), what integer is printed by `f(arr)`?",
        code: `#include <stdio.h>
int f(int a[10]) { return sizeof(a); }
int main(void) {
    int arr[10] = {0};
    printf("%zu", sizeof(arr) + f(arr));
    return 0;
}`,
        answer: 48,
        explanation: "Inside `main()`, `sizeof(arr) = 10 * 4 = 40`. Inside parameter `int a[10]`, `a` silently decays to `int *`, so `sizeof(a) = 8`. Sum `40 + 8 = 48`."
      },
      {
        id: "c-s22-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive String Output",
        syllabusTopic: "Pointers & Recursion on Strings",
        question: "What exact output does `rev(\"GATE\")` print?",
        code: `void rev(char *s) {
    if (*s == '\\0') return;
    rev(s + 1);
    putchar(*s);
}`,
        options: [
          "`GATE`",
          "`ETAG`",
          "`ETG`",
          "Infinite recursion"
        ],
        answer: 1,
        explanation: "Recursively advances to `'\\0'` first, then prints characters while unwinding the stack -> reverses the string to `ETAG`."
      },
      {
        id: "c-s22-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Array Dispatch",
        syllabusTopic: "Function Pointers",
        question: "What integer output is printed by this function pointer array dispatch?",
        code: `#include <stdio.h>
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int main(void) {
    int (*ops[2])(int, int) = {add, mul};
    printf("%d", ops[1](ops[0](2, 3), 4));
    return 0;
}`,
        answer: 20,
        explanation: "`ops[0]` is `add`, returning `2 + 3 = 5`. `ops[1]` is `mul`, evaluating `mul(5, 4) = 20`."
      },
      {
        id: "c-s22-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 3D Array Offset Calculation",
        syllabusTopic: "Row-Major Memory Layout",
        question: "Array `int A[2][3][4];` starts at byte address `1000`, with `sizeof(int) = 4`. What is the byte address of `A[1][2][1]`?",
        answer: 1084,
        explanation: "Offset in elements = `1 * (3 * 4) + 2 * 4 + 1 = 12 + 8 + 1 = 21` integers. Address = `1000 + 21 * 4 = 1084`."
      },
      {
        id: "c-s22-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Returning Address of Local Variable",
        syllabusTopic: "Dangling Pointers",
        question: "What is the fundamental defect in `int *bad(void) { int x = 42; return &x; }`?",
        options: [
          "Memory leak on the heap",
          "Returns a **dangling pointer** to a stack frame destroyed upon function return",
          "Syntax error because pointers cannot point to `int`",
          "Implicit conversion from `int*` to `void*`"
        ],
        answer: 1,
        explanation: "`x` has automatic storage duration inside `bad()`'s activation record; dereferencing `&x` after `bad()` returns accesses invalid stack memory (UB)."
      },
      {
        id: "c-s22-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Arithmetic Subtraction",
        syllabusTopic: "Pointer Difference Semantics",
        question: "In C, if `double a[10];` is declared (`sizeof(double) = 8`), what signed integer is printed by `printf(\"%td\", &a[7] - &a[2]);`?",
        answer: 5,
        explanation: "Pointer subtraction `p - q` divides byte offset `(7 - 2) * 8 = 40` by `sizeof(double) = 8`, yielding the exact element difference `5` (NOT `40`!)."
      },
      {
        id: "c-s22-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union Little-Endian Inspection",
        syllabusTopic: "Union Shared Storage",
        question: "On a **little-endian** machine (`sizeof(short) = 2`), what integer is printed by this `union` snippet?",
        code: `#include <stdio.h>
union U { unsigned short s; unsigned char b[2]; };
int main(void) {
    union U u;
    u.b[0] = 5;
    u.b[1] = 1;
    printf("%u", u.s);
    return 0;
}`,
        answer: 261,
        explanation: "Little-endian places least significant byte `u.b[0] = 5` at lowest address (`bits 0..7`) and `u.b[1] = 1` at `bits 8..15`: `(1 << 8) + 5 = 256 + 5 = 261`."
      },
      {
        id: "c-s22-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Enum Explicit Value Continuity",
        syllabusTopic: "Enumerations",
        question: "What integer output is printed by this `enum` declaration?",
        code: `#include <stdio.h>
enum Color { RED = 3, GREEN, BLUE = 10, YELLOW, BLACK = -1, WHITE };
int main(void) {
    printf("%d", GREEN + YELLOW + WHITE);
    return 0;
}`,
        answer: 15,
        explanation: "Each unassigned enumerator takes `previous + 1`: `GREEN = 4`, `YELLOW = 11`, `WHITE = -1 + 1 = 0`. Sum `4 + 11 + 0 = 15`."
      },
      {
        id: "c-s22-q18",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Storage Class Rules MSQ",
        syllabusTopic: "Storage Classes",
        question: "Which statements about C storage classes are **TRUE**? (Choose ALL that apply)",
        options: [
          "Uninitialized `static` and global (`extern`) variables are automatically zero-initialized (`0`/`NULL`).",
          "Taking the address `&x` of a `register int x;` variable is a **compile-time error** in C.",
          "A `static` global variable has **internal linkage** (restricted to the same translation unit `.c` file).",
          "A `static` local variable loses its value when its enclosing function returns."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard C rules. (D) is false: a `static` local variable has static storage duration and retains its value across calls for the lifetime of the program."
      },
      {
        id: "c-s22-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · const Pointer Permutations",
        syllabusTopic: "const int* vs int* const",
        question: "Given `int x = 10, y = 20; const int *p = &x;`, which statement causes a **compile-time error**?",
        options: [
          "`p = &y;`",
          "`x = 30;`",
          "`*p = 30;`",
          "`int z = *p;`"
        ],
        answer: 2,
        explanation: "`const int *p` makes `*p` read-only (`pointer to const int`), so `*p = 30` fails to compile, even though pointer `p` itself can be reassigned to `&y` and `x` can still be modified directly."
      },
      {
        id: "c-s22-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Dynamic Array Allocation Access",
        syllabusTopic: "malloc Pointer Array",
        question: "What integer output is printed by this `malloc` program?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)malloc(4 * sizeof(int));
    for (int i = 0; i < 4; i++) *(p + i) = (i + 1) * 3;
    int ans = p[1] + *(p + 3);
    free(p);
    printf("%d", ans);
    return 0;
}`,
        answer: 18,
        explanation: "`p` stores `[3, 6, 9, 12]`. `p[1] = 6` and `*(p + 3) = 12`. Sum `6 + 12 = 18`."
      }
    ]
  },

  // =========================================================================
  // SET 23: Mixed All-Topics C Practice III
  // =========================================================================
  {
    setIndex: 22,
    title: "Set 23: Mixed All-Topics C Practice III (Recursion, Bit-Fields, Pointers, Precedence)",
    subtitle: "Full-syllabus GATE C mix covering char overflow, static scoping vs dynamic intuition, bitwise parity checks, loop unrolling traces, and struct array strides.",
    checklist: [
      "Operator precedence, post/pre increment in conditions & signed char wrap",
      "Dynamic memory 2D grids, pointer aliasing & recursion return accumulation",
      "Bit-fields sizing, struct arrays & typedef pointer declarations",
    ],
    traps: [
      "`typedef int* IPTR; IPTR a, b;` declares BOTH `a` and `b` as `int*`, whereas `#define IPTR int*; IPTR a, b;` makes ONLY `a` an `int*` and `b` a plain `int`!",
      "Array elements `int *p = a;` dereferenced via `*p++` parse as `*(p++)` (reads `*p` THEN increments pointer `p`, NOT `(*p)++`!).",
    ],
    questions: [
      {
        id: "c-s23-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Precedence *p++ vs (*p)++",
        syllabusTopic: "Unary Suffix Precedence",
        question: "Trace the pointer increments carefully and state the integer output printed:",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {5, 10, 15, 20};
    int *p = a;
    int x = *p++;
    int y = (*p)++;
    int z = *++p;
    printf("%d", x + y + z + a[1]);
    return 0;
}`,
        answer: 41,
        explanation: "`x = *p++`: reads `a[0] = 5`, advances `p` to `&a[1]`. `y = (*p)++`: reads `a[1] = 10` (`y = 10`), increments `a[1]` to `11`. `z = *++p`: advances `p` to `&a[2]`, reads `z = 15`. Final: `5 + 10 + 15 + 11 = 41`."
      },
      {
        id: "c-s23-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · typedef vs #define Pointer Trap",
        syllabusTopic: "Typedef & Preprocessor",
        question: "Consider `#define PINT int*` and `typedef int* TINT;`. After `PINT a, b; TINT c, d;`, what are the types of `b` and `d`?",
        options: [
          "`b` is `int*`, `d` is `int*`",
          "`b` is `int`, `d` is `int*`",
          "`b` is `int*`, `d` is `int`",
          "Compile error"
        ],
        answer: 1,
        explanation: "`PINT a, b;` expands to `int *a, b;` so `b` is plain `int`. `typedef` binds `TINT` as an atomic pointer type, so both `c` and `d` are `int*`."
      },
      {
        id: "c-s23-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Swap Without Temp / XOR",
        syllabusTopic: "Bitwise XOR Properties",
        question: "What integer output is printed by this XOR function?",
        code: `#include <stdio.h>
int odd_one(int a[], int n) {
    int r = 0;
    for (int i = 0; i < n; i++) r ^= a[i];
    return r;
}
int main(void) {
    int arr[] = {7, 3, 9, 3, 12, 7, 9};
    printf("%d", odd_one(arr, 7));
    return 0;
}`,
        answer: 12,
        explanation: "Every duplicated pair (`7^7=0`, `3^3=0`, `9^9=0`) cancels out via `x ^ x = 0`, leaving the single unpaired element `12`."
      },
      {
        id: "c-s23-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Pass by Pointer + Value Mix",
        syllabusTopic: "Mixed Parameter Recursion",
        question: "What exact integer is returned by `g(&n, n)` when initially `int n = 3;`?",
        code: `int g(int *x, int c) {
    c = c - 1;
    if (c == 0) return 1;
    *x = *x + 1;
    int t = g(x, c);
    return t * (*x);
}
// Initial: int n = 3; return g(&n, n);`,
        answer: 25,
        explanation: "Sequenced via `int t = g(x, c)`: Call 1 `(c=3->2)` sets `n = 4`, recurses `g(&n, 2)`. Call 2 `(c=2->1)` sets `n = 5`, recurses `g(&n, 1)`. Call 3 `(c=1->0)` returns `1` with `n = 5`. Unwinding multiplies `1 * (*x)` (`5`) twice: `1 * 5 * 5 = 25`."
      },
      {
        id: "c-s23-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Unsigned Underflow Infinite Loop",
        syllabusTopic: "Data Types & Loops",
        question: "What happens when this loop executes (`assuming 32-bit unsigned int`)?",
        code: `unsigned int i;
for (i = 5; i >= 0; i--) { /* body */ }`,
        options: [
          "Executes `6` times (`5,4,3,2,1,0`) then terminates",
          "Executes `5` times (`5,4,3,2,1`)",
          "Infinite loop (`i >= 0` is ALWAYS true for `unsigned int`)",
          "Compile-time error"
        ],
        answer: 2,
        explanation: "Decrementing `unsigned int i = 0` wraps modulo `2^32` to `UINT_MAX`, which still satisfies `i >= 0`, creating an infinite loop."
      },
      {
        id: "c-s23-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Ternary Right-to-Left",
        syllabusTopic: "Ternary ?: Precedence",
        question: "What integer output does this nested ternary print?",
        code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 5, c = 2;
    int v = a > b ? b > c ? 10 : 20 : c < a ? 30 : 40;
    printf("%d", v);
    return 0;
}`,
        answer: 30,
        explanation: "Right-to-left parsing: `(a > b) ? (b > c ? 10 : 20) : (c < a ? 30 : 40)`. Since `a > b` (`3 > 5`) is False, it evaluates `c < a ? 30 : 40` -> `2 < 3` is True -> `30`."
      },
      {
        id: "c-s23-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Array Stride & Pointer",
        syllabusTopic: "Array of Structures",
        question: "Assume `sizeof(int) = 4`, `char = 1`, `4`-byte alignment. What integer output is printed?",
        code: `#include <stdio.h>
struct Item { int id; char tag; }; // size = 8 bytes (3B tail padding)
int main(void) {
    struct Item a[3] = {{1, 'A'}, {2, 'B'}, {3, 'C'}};
    printf("%zu", sizeof(a) + (a + 2)->id);
    return 0;
}`,
        answer: 27,
        explanation: "Each `struct Item` takes `8` bytes (`4 + 1 + 3` tail padding so array elements stay 4B-aligned). So `sizeof(a) = 3 * 8 = 24`. `(a + 2)->id = a[2].id = 3`. Sum = `24 + 3 = 27`."
      },
      {
        id: "c-s23-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · scanf Return Count",
        syllabusTopic: "Input Return Values",
        question: "Suppose user input on `stdin` is `\"42 hello 99\"`. What value does `scanf(\"%d %d %d\", &a, &b, &c)` return?",
        options: [
          "`0`",
          "`1`",
          "`2`",
          "`3`"
        ],
        answer: 1,
        explanation: "`scanf` successfully converts `42` into `a`, then hits `'h'` failing the second `%d` conversion and aborts scanning, returning `1` (exact count of successfully matched & assigned items)."
      },
      {
        id: "c-s23-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Pointer Parameter Row Step",
        syllabusTopic: "Passing 2D Arrays to Functions",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int f(int (*p)[3]) {
    p++;
    return p[0][1] + *(*(p + 1) + 2);
}
int main(void) {
    int a[3][3] = {{1,2,3}, {4,5,6}, {7,8,9}};
    printf("%d", f(a));
    return 0;
}`,
        answer: 14,
        explanation: "`p` points to row 0 (`int (*)[3]`). After `p++`, `p` points to row 1 (`{4, 5, 6}`). `p[0][1] = 5`. `*(*(p + 1) + 2)` reads row `1 + 1 = 2`, col `2` = `9`. Sum `5 + 9 = 14`."
      },
      {
        id: "c-s23-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Shift & Concat",
        syllabusTopic: "Strings & Pointer Offsets",
        question: "Trace the output string length and ASCII numeric sum — print exact integer output:",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[20] = "GATE2027";
    char *p = s + 4;
    printf("%zu", strlen(p) * 10 + (p[1] - '0'));
    return 0;
}`,
        answer: 40,
        explanation: "`p = s + 4` points to `\"2027\"`. `strlen(p) = 4`. `p[1]` is character `'0'`, so `p[1] - '0' = 0`. Output = `4 * 10 + 0 = 40`."
      },
      {
        id: "c-s23-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · True Array & Pointer Facts",
        syllabusTopic: "Pointer & Array Semantics",
        question: "Let `int arr[5] = {1, 2, 3, 4, 5};`. Which statements are **TRUE** in standard C? (Choose ALL that apply)",
        options: [
          "`arr` is NOT a modifiable lvalue (`arr = arr + 1;` fails to compile)",
          "`sizeof(arr)` returns `5 * sizeof(int)` without decaying to a pointer",
          "`&arr + 1` advances by `5 * sizeof(int)` bytes past `arr[0]`",
          "`*(arr + 5)` safely evaluates to `0` (`one-past-end dereference allowed`)"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard C array rules. (D) is false: you may form pointer `arr + 5` (one-past-end), YET dereferencing `*(arr + 5)` is **Undefined Behavior**!"
      },
      {
        id: "c-s23-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bit-Fields Struct Size",
        syllabusTopic: "Struct Bit-Fields",
        question: "Assuming `sizeof(unsigned int) = 4` (`32` bits, `4`-byte alignment), what is `sizeof(struct Flags)`?",
        code: `struct Flags {
    unsigned int a : 5;
    unsigned int b : 12;
    unsigned int c : 10;
    unsigned int d : 6;
};`,
        answer: 8,
        explanation: "`a + b + c = 5 + 12 + 10 = 27` bits fit inside the first 32-bit storage unit. Member `d : 6` needs `27 + 6 = 33 > 32` bits, so `d` crosses the 32-bit word boundary and starts a second 4-byte `unsigned int` -> total `8` bytes."
      },
      {
        id: "c-s23-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Fast Exponentiation Recursion Calls",
        syllabusTopic: "Divide-and-Conquer in C",
        question: "How many integer multiplications (`*`) are executed by `pwr(2, 13)`?",
        code: `int pwr(int x, int n) {
    if (n == 0) return 1;
    int half = pwr(x, n / 2);
    if (n % 2 == 0) return half * half;
    return x * half * half;
}`,
        answer: 7,
        explanation: "`pwr(2, 13)` (odd: `2` muls) -> `pwr(2, 6)` (even: `1` mul) -> `pwr(2, 3)` (odd: `2` muls) -> `pwr(2, 1)` (odd: `2` muls) -> `pwr(2, 0)` (`0` muls). Total `*` ops = `2 + 1 + 2 + 2 = 7`."
      },
      {
        id: "c-s23-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Passing Pointer vs Double Pointer",
        syllabusTopic: "Heap Allocation Inside Helper",
        question: "Which helper function successfully allocates a `10`-int array and makes caller's `int *ptr;` point to it?",
        options: [
          "`void alloc(int *p) { p = malloc(40); }` called via `alloc(ptr);`",
          "`void alloc(int **p) { *p = malloc(40); }` called via `alloc(&ptr);`",
          "`void alloc(int p[]) { p = malloc(40); }` called via `alloc(ptr);`",
          "None of these work"
        ],
        answer: 1,
        explanation: "To modify caller's pointer `ptr`, you must pass its address `&ptr` (`int **p`) and write to `*p`. In `(A)` and `(C)`, only the local copy `p` changes."
      },
      {
        id: "c-s23-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Operator Precedence Assignment & Shift",
        syllabusTopic: "Operator Precedence Table",
        question: "What integer is printed by this C expression?",
        code: `#include <stdio.h>
int main(void) {
    int a = 2, b = 3, c = 1;
    int r = (a << b) + (b & c) - (a == 2);
    printf("%d", r);
    return 0;
}`,
        answer: 16,
        explanation: "`a << b = 2 << 3 = 16`. `b & c = 3 & 1 = 1`. `a == 2` is `1`. Hence `16 + 1 - 1 = 16`."
      },
      {
        id: "c-s23-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop With Static + Break",
        syllabusTopic: "For Loop & Static Initialization",
        question: "What integer output is printed by this program (`recall static local initializes once`)?",
        code: `#include <stdio.h>
int fun(void) {
    static int n = 16;
    return n--;
}
int main(void) {
    int sum = 0;
    for (fun(); fun(); fun()) {
        sum += fun();
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 40,
        explanation: "Trace every call (`returns old value then decrements`): Init `fun()` returns `16` (`n=15`). Iter 1: cond `fun()` returns `15` (`true, n=14`) -> body `sum += 14` (`n=13`) -> step `fun()` returns `13` (`n=12`). Iter 2: cond `12` (`true, n=11`) -> body `sum += 11` (`n=10`) -> step `10` (`n=9`). Iter 3: cond `9` -> body `8` -> step `7`. Iter 4: cond `6` -> body `5` -> step `4`. Iter 5: cond `3` -> body `2` -> step `1`. Iter 6: cond `0` (`FALSE`, exits!). Body summed: `14 + 11 + 8 + 5 + 2 = 40`."
      },
      {
        id: "c-s23-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Static Global Linkage",
        syllabusTopic: "Internal vs External Linkage",
        question: "If file `a.c` declares `static int count = 0;` at global file scope, can another file `b.c` link to `count` using `extern int count;`?",
        options: [
          "Yes, `extern` overrides `static`",
          "No, file-scope `static` enforces internal linkage invisible outside `a.c`",
          "Yes, if `count` is declared `const`",
          "Only at runtime via `malloc`"
        ],
        answer: 1,
        explanation: "File-scope `static` gives an identifier **internal linkage**, hiding it from the linker across translation units."
      },
      {
        id: "c-s23-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Signed char Wraparound Trap",
        syllabusTopic: "8-bit Two's Complement Arithmetic",
        question: "Assuming `signed char` is 8-bit two's complement (`-128..127`), in typical wraparound implementations, what `int` value does `(int)((signed char)(120 + 20))` produce?",
        answer: -116,
        explanation: "`120 + 20 = 140`. Wrapped into signed 8-bit (`mod 256`): `140 - 256 = -116` (`bit pattern 0x8C`)."
      },
      {
        id: "c-s23-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Function Pointer Syntax Declaration",
        syllabusTopic: "Reading C Declarations",
        question: "Which declaration creates an array `fp` of `4` pointers to functions each taking `(int, char)` and returning `double*`?",
        options: [
          "`double *fp[4](int, char);`",
          "`double *(*fp[4])(int, char);`",
          "`double (*fp)[4](int, char);`",
          "`double (*(*fp)[4])(int, char);`"
        ],
        answer: 1,
        explanation: "In `(B)`, `fp[4]` has higher precedence than `*`, so `fp` is an array of 4 pointers `(*fp[4])` to functions `(int, char)` returning `double *`."
      },
      {
        id: "c-s23-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · In-Place Linked Node Pointer Relink",
        syllabusTopic: "Self-Referential Structs",
        question: "In the snippet below, what value is printed by `printf(\"%d\", a.next->v);`?",
        code: `#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
    struct Node a = {10, NULL}, b = {20, NULL}, c = {30, NULL};
    a.next = &b; b.next = &c;
    a.next = a.next->next;
    printf("%d", a.next->v);
    return 0;
}`,
        answer: 30,
        explanation: "`a.next = &b`, `b.next = &c`. Assigning `a.next = a.next->next` updates `a.next` directly to `&c`, skipping `b`. Hence `a.next->v = c.v = 30`."
      }
    ]
  },

  // =========================================================================
  // SET 24: Mixed All-Topics C Practice IV
  // =========================================================================
  {
    setIndex: 23,
    title: "Set 24: Mixed All-Topics C Practice IV (Bitwise, Recursion, void*, Structs, Arrays)",
    subtitle: "Full-syllabus GATE C mix covering float/double promotion, bitwise toggling, switch with continue inside loop, static recursion, void* dereference rules, and union alignment.",
    checklist: [
      "void* pointer arithmetic vs casting, const correctness & NULL semantics",
      "switch inside for-loop (continue jumps to loop, break exits switch only!)",
      "Struct tail padding vs union alignment & bitwise rotation masks",
    ],
    traps: [
      "Inside a `switch` nested inside a `for`/`while` loop, **`break` ONLY exits the `switch`**, whereas **`continue` jumps directly to the next iteration of the enclosing loop**!",
      "In strict ISO C, arithmetic (`p + 1`) and dereferencing (`*p`) on `void *` are **illegal without casting** to a concrete object pointer type first!",
    ],
    questions: [
      {
        id: "c-s24-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · switch Inside Loop With continue",
        syllabusTopic: "Nested break vs continue",
        question: "Trace this loop carefully (`note: continue inside switch affects the for-loop!`). What integer is printed?",
        code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        switch (i) {
            case 0: sum += 1; break;
            case 1: sum += 2; continue;
            case 2: sum += 3;
        }
        sum += 10;
    }
    printf("%d", sum);
    return 0;
}`,
        answer: 36,
        explanation: "`i=0`: `+1`, breaks switch -> `+10` (`sum=11`). `i=1`: `+2`, `continue` skips `+10` (`sum=13`). `i=2`: `+3` (falls off switch end) -> `+10` (`sum=26`). `i=3`: no matching case -> `+10` (`sum=36`)."
      },
      {
        id: "c-s24-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · void* Pointer Rules",
        syllabusTopic: "Generic void* Pointers",
        question: "In strict ANSI/ISO C, given `int x = 5; void *vp = &x;`, which operation is **ILLEGAL (compile error)**?",
        options: [
          "`int *ip = vp;`",
          "`void *vp2 = &x;`",
          "`printf(\"%d\", *vp);`",
          "`if (vp == &x)`"
        ],
        answer: 2,
        explanation: "A `void *` pointer has no pointed-to object size/type, so dereferencing `*vp` (or pointer arithmetic `vp++` in strict ISO C) without casting (`*(int *)vp`) is a compile-time error."
      },
      {
        id: "c-s24-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Comma Operator Return & Assign",
        syllabusTopic: "Comma Operator Semantics",
        question: "What integer output is printed by this snippet (`mind parentheses vs assignment precedence!`)?",
        code: `#include <stdio.h>
int main(void) {
    int a, b;
    a = 10, 20, 30;
    b = (10, 20, 30);
    printf("%d", a + b);
    return 0;
}`,
        answer: 40,
        explanation: "Assignment `=` has HIGHER precedence than comma `,`, so `a = 10, 20, 30` parses as `(a = 10), 20, 30`, giving `a = 10`. With parentheses `(10, 20, 30)` evaluates left-to-right and yields `30`, so `b = 30`. Sum `10 + 30 = 40`."
      },
      {
        id: "c-s24-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive Digit Transform",
        syllabusTopic: "Recursion Return Value Tracing",
        question: "What integer is returned and printed by `mystery(mystery(9875))`?",
        code: `#include <stdio.h>
int mystery(int n) {
    if (n < 10) return n;
    return (n % 10) + mystery(n / 10);
}
int main(void) {
    printf("%d", mystery(mystery(9875)));
    return 0;
}`,
        answer: 11,
        explanation: "`mystery` computes digit sum. First `mystery(9875) = 9 + 8 + 7 + 5 = 29`. Outer `mystery(29) = 2 + 9 = 11`."
      },
      {
        id: "c-s24-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Static Variable Re-entry Trap",
        syllabusTopic: "Recursion + static + Early Exit",
        question: "Trace `f(3)`: what integer is returned?",
        code: `int f(int n) {
    static int k = 1;
    if (n >= 5) return n;
    n = n + k;
    k++;
    return f(n);
}`,
        options: [
          "`5`",
          "`6`",
          "`7`",
          "Infinite recursion"
        ],
        answer: 1,
        explanation: "`f(3)` updates `n = 3 + 1 = 4`, `k = 2`, calls `f(4)`. `f(4)` updates `n = 4 + 2 = 6`, `k = 3`, calls `f(6)`. `f(6)` hits `6 >= 5` and returns `6`."
      },
      {
        id: "c-s24-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Two's Complement Count Trailing Zeros",
        syllabusTopic: "Bitwise Masking Loop",
        question: "What integer is printed by `tz(48)`?",
        code: `#include <stdio.h>
int tz(unsigned int n) {
    int c = 0;
    while ((n & 1u) == 0 && n != 0) { c++; n >>= 1; }
    return c;
}
int main(void) { printf("%d", tz(48)); return 0; }`,
        answer: 4,
        explanation: "`48 = 16 * 3 = 0b110000` has `4` trailing zero bits (`c = 4` shifts before LSB becomes `1`)."
      },
      {
        id: "c-s24-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Array Row Swap Through Pointers",
        syllabusTopic: "Pointer Indirection Level",
        question: "What integer output is printed by this pointer swap trace?",
        code: `#include <stdio.h>
void swap_ptr(int **a, int **b) {
    int *t = *a; *a = *b; *b = t;
}
int main(void) {
    int x = 10, y = 25;
    int *px = &x, *py = &y;
    swap_ptr(&px, &py);
    printf("%d", (*px) * 100 + x);
    return 0;
}`,
        answer: 2510,
        explanation: "`swap_ptr` swaps pointers `px` and `py` (NOT `x` and `y` themselves!). Now `px` points to `y` (`*px = 25`) while `x` remains `10`. Result = `25 * 100 + 10 = 2510`."
      },
      {
        id: "c-s24-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Float vs Double Literal Type",
        syllabusTopic: "Floating Point Promotion",
        question: "In C, what is the default data type of an unsuffixed floating literal such as `3.14`?",
        options: [
          "`float`",
          "`double`",
          "`long double`",
          "`decimal`"
        ],
        answer: 1,
        explanation: "Unsuffixed floating constants like `3.14` have type `double` in C (`3.14f` is `float`, `3.14L` is `long double`), which is why `float f = 0.7; if (f < 0.7)` is True (`0.7` in `float` rounds slightly below `0.7` in `double`!)."
      },
      {
        id: "c-s24-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Two-Pointer Array Reversal",
        syllabusTopic: "Arrays & Pointer Loops",
        question: "What integer output is printed after running `mix()` on `arr`?",
        code: `#include <stdio.h>
void mix(int *l, int *r) {
    while (l < r) {
        int t = *l; *l = *r; *r = t;
        l++; r--;
    }
}
int main(void) {
    int a[] = {2, 4, 6, 8, 10, 12};
    mix(a + 1, a + 4);
    printf("%d", a[1] + a[2] + a[5]);
    return 0;
}`,
        answer: 30,
        explanation: "`mix(a+1, a+4)` reverses the slice `{4, 6, 8, 10}` to `{10, 8, 6, 4}`, making `a = {2, 10, 8, 6, 4, 12}`. Thus `a[1] + a[2] + a[5] = 10 + 8 + 12 = 30`."
      },
      {
        id: "c-s24-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Copy Return Pointer",
        syllabusTopic: "Pointer Increment Inside Loop",
        question: "What integer output is printed?",
        code: `#include <stdio.h>
int count_a(const char *s) {
    int c = 0;
    while (*s) if (*s++ == 'a') c++;
    return c;
}
int main(void) {
    char word[] = "abracadabra";
    printf("%d", count_a(word));
    return 0;
}`,
        answer: 5,
        explanation: "`\"abracadabra\"` contains `5` occurrences of `'a'` (indices `0, 3, 5, 7, 10`). Note `*s++` reads current `*s` and increments `s` unconditionally regardless of `if` outcome!"
      },
      {
        id: "c-s24-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Padding Minimization",
        syllabusTopic: "Struct Field Reordering",
        question: "Assume `char = 1B`, `short = 2B`, `int = 4B`, `double = 8B` (natural alignment). Which statements about `struct A { char c1; int i; char c2; double d; };` vs `struct B { double d; int i; char c1; char c2; };` are **TRUE**? (Choose ALL that apply)",
        options: [
          "`sizeof(struct A) == 24`",
          "`sizeof(struct B) == 16`",
          "Reordering struct fields by descending alignment shrinks memory without losing fields",
          "The C compiler is free to reorder struct members automatically to save padding"
        ],
        answer: [0, 1, 2],
        explanation: "`A`: `c1(0) + pad(1..3) + i(4..7) + c2(8) + pad(9..15) + d(16..23) = 24B`. `B`: `d(0..7) + i(8..11) + c1(12) + c2(13) + tail(14..15) = 16B`. Crucially, ISO C FORBIDS compilers from reordering struct fields (must remain in declaration order)!"
      },
      {
        id: "c-s24-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · 2D Dynamic Malloc Grid Offset",
        syllabusTopic: "Dynamic 2D Array Heap",
        question: "A `3 x 4` 2D array is allocated as a contiguous `malloc` block `int (*mat)[4] = malloc(3 * sizeof(*mat));` (`sizeof(int) = 4`). What is `sizeof(*mat)`?",
        answer: 16,
        explanation: "`mat` has type `int (*)[4]`, so dereferencing `*mat` yields an `int[4]` row array of size `4 * 4 = 16` bytes."
      },
      {
        id: "c-s24-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Character Array Termination Trap",
        syllabusTopic: "Null Terminator Rules",
        question: "Compare `char a[] = {'C', 'S', 'E'};` and `char b[] = \"CSE\";`. What are `sizeof(a)` and `sizeof(b)` (`sizeof(char) = 1`)?",
        options: [
          "`3` and `3`",
          "`3` and `4`",
          "`4` and `4`",
          "`4` and `3`"
        ],
        answer: 1,
        explanation: "Brace list `{'C', 'S', 'E'}` allocates strictly `3` characters with NO automatic `'\\0'` (`calling strlen(a)` would be UB!). String literal `\"CSE\"` appends `'\\0'`, making `sizeof(b) = 4`."
      },
      {
        id: "c-s24-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Mutual Recursion Odd/Even Depth",
        syllabusTopic: "Recursion Call Tracing",
        question: "What integer output is printed by `f1(5)`?",
        code: `#include <stdio.h>
int f2(int n);
int f1(int n) { return (n <= 0) ? 1 : f2(n - 1) + n; }
int f2(int n) { return (n <= 0) ? 2 : f1(n - 2) * 2; }
int main(void) { printf("%d", f1(5)); return 0; }`,
        answer: 13,
        explanation: "`f1(5) = f2(4) + 5`, `f2(4) = f1(2) * 2`, `f1(2) = f2(1) + 2`, `f2(1) = f1(-1) * 2 = 1 * 2 = 2`. Unwinding: `f1(2) = 4`, `f2(4) = 8`, `f1(5) = 13`."
      },
      {
        id: "c-s24-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Hexadecimal Pointer Math & Mask",
        syllabusTopic: "Pointers + Bitwise",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {0x12, 0x34, 0x56, 0x78};
    int *p = a + 2;
    printf("%d", (*p & 0x0F) + (*(p - 1) >> 4));
    return 0;
}`,
        answer: 9,
        explanation: "`*p = a[2] = 0x56`: `0x56 & 0x0F = 6`. `*(p - 1) = a[1] = 0x34`: `0x34 >> 4 = 3`. Sum `6 + 3 = 9`."
      },
      {
        id: "c-s24-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Passing Struct by Value vs Pointer",
        syllabusTopic: "Structures & Functions",
        question: "When a `struct Node s;` is passed by value to `void modify(struct Node t) { t.x = 99; }`, what happens in `main()`?",
        options: [
          "`s.x` becomes `99`",
          "Struct decays into pointer automatically like an array",
          "`s.x` stays unchanged because structs are copied completely by value",
          "Compile error"
        ],
        answer: 2,
        explanation: "Unlike arrays, C `struct` arguments are passed **by value** (shallow byte-for-byte copy of the entire struct, though pointer members inside still point to the same addresses)."
      },
      {
        id: "c-s24-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Union With Struct Overlay",
        syllabusTopic: "Unions & Struct Size",
        question: "Assume `char = 1B`, `int = 4B`, `double = 8B` (natural alignment). What is `sizeof(union U)`?",
        code: `union U {
    struct { char a; int b; } s;
    char buf[10];
};`,
        answer: 12,
        explanation: "`s` has size `1 + 3(pad) + 4 = 8B` and alignment `4`. `buf[10]` has size `10B` and alignment `1`. The union needs max size (`10B`) rounded up to max member alignment (`4`), giving `12` bytes."
      },
      {
        id: "c-s24-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Variable Length Arrays (C99)",
        syllabusTopic: "VLA sizeof Runtime Evaluation",
        question: "In C99 Variable Length Arrays (`int n = 4; int v[n];`), when is `sizeof(v)` evaluated?",
        options: [
          "Strictly at compile time (error because `n` is non-constant)",
          "At **runtime** (`evaluating v's current size = n * sizeof(int)`)",
          "Returns `sizeof(int *)` (`decay to pointer`)",
          "Always returns `0`"
        ],
        answer: 1,
        explanation: "VLAs are the ONE exception where `sizeof(v)` is evaluated at **runtime** (returning `n * sizeof(int)` without decaying to a pointer!)."
      },
      {
        id: "c-s24-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Loop Increment Step Count",
        syllabusTopic: "For Loop Tracing",
        question: "How many times does `\"X\"` get printed by this `for` loop?",
        code: `int i;
for (i = 0; i < 10; i++) {
    printf("X");
    if (i % 3 == 1) i += 2;
}`,
        answer: 4,
        explanation: "Trace `i`: `i=0` prints `X` (`i++ -> 1`); `i=1` prints `X` (`i+=2 -> 3`, `i++ -> 4`); `i=4` prints `X` (`i+=2 -> 6`, `i++ -> 7`); `i=7` prints `X` (`i+=2 -> 9`, `i++ -> 10`); `10 < 10` exits. Total `4` prints."
      },
      {
        id: "c-s24-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Aliasing Array Loop",
        syllabusTopic: "Arrays, Pointers & Accumulation",
        question: "What integer output is printed by this snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    int *p = a + 4, sum = 0;
    while (p > a) {
        sum += *p;
        p -= 2;
    }
    sum += *a;
    printf("%d", sum);
    return 0;
}`,
        answer: 9,
        explanation: "Inside loop: `p = a + 4` adds `5`, `p = a + 2` adds `3`, then `p = a` fails `p > a`. Adding `*a = 1` gives `5 + 3 + 1 = 9` safely within bounds."
      }
    ]
  },

  // =========================================================================
  // SET 25: Mixed All-Topics C Practice V
  // =========================================================================
  {
    setIndex: 24,
    title: "Set 25: Mixed All-Topics C Practice V (Pointers, Recursion, Strings, Bitwise, Structs)",
    subtitle: "Full-syllabus GATE C mix covering logical operator return values, octal/hex literals, recursive tail vs non-tail tracing, calloc zeros, qsort comparator signatures, and struct padding.",
    checklist: [
      "Octal (0-prefix) & Hex (0x-prefix) integer constants & boolean normalization",
      "Tail vs non-tail recursion stack behavior & static variable persistence",
      "qsort comparator void* casts, string literal concatenation & struct sizeof",
    ],
    traps: [
      "A leading `0` like `012` in C denotes **OCTAL** (`1*8 + 2 = 10` decimal), NOT decimal `12`!",
      "`strcmp(s1, s2)` is NOT guaranteed to return `-1, 0, +1` specifically — the C standard only guarantees `< 0`, `0`, or `> 0`!",
    ],
    questions: [
      {
        id: "c-s25-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Octal & Hex Integer Literals",
        syllabusTopic: "C Tokens & Constants",
        question: "What decimal integer output is printed by this C snippet?",
        code: `#include <stdio.h>
int main(void) {
    int a = 012 + 0x12 + 12;
    printf("%d", a);
    return 0;
}`,
        answer: 40,
        explanation: "Octal `012 = 10`, hex `0x12 = 18`, decimal `12 = 12`. Sum `10 + 18 + 12 = 40`."
      },
      {
        id: "c-s25-q2",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed C · Logical Operators Return 0 or 1",
        syllabusTopic: "Relational & Logical Operators",
        question: "What integer is printed by `printf(\"%d\", (5 > 3 > 1) + (2 == 2 == 1));`?",
        answer: 1,
        explanation: "Relational operators associate left-to-right! `(5 > 3) > 1` becomes `1 > 1` = `0` (NOT 5>3 and 3>1!). Meanwhile `(2 == 2) == 1` becomes `1 == 1` = `1`. Sum `0 + 1 = 1`."
      },
      {
        id: "c-s25-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursion Both Before and After Call",
        syllabusTopic: "Recursion Stack Unwinding",
        question: "Trace `fun(3)` carefully and determine the exact decimal integer printed (no spaces):",
        code: `#include <stdio.h>
void fun(int n) {
    if (n <= 0) return;
    printf("%d", n);
    fun(n - 1);
    printf("%d", n);
}
int main(void) { fun(3); return 0; }`,
        answer: 321123,
        explanation: "`fun(3)` prints `3`, calls `fun(2)` -> prints `2`, calls `fun(1)` -> prints `1`, calls `fun(0)` (returns), then prints `1` -> returns, prints `2` -> returns, prints `3`. Output = `321123`."
      },
      {
        id: "c-s25-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Conditional Bitwise Masking",
        syllabusTopic: "Bit Manipulation",
        question: "How many `1`-bits remain set in `unsigned int x = 0x5A;` (`90`) after executing `x = x & ~(1u << 3); x |= (1u << 2);`? Output the **final decimal integer value of `x`**.",
        answer: 86,
        explanation: "`0x5A = 0b0101_1010` (`90`). Clearing bit 3 (`8`) removes bit `0b0000_1000`: `90 - 8 = 82` (`0b0101_0010`). Setting bit 2 (`4`) adds `4`: `82 + 4 = 86` (`0b0101_0110`)."
      },
      {
        id: "c-s25-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · While Loop Condition Inside Assignment",
        syllabusTopic: "Loop Assignment Precedence Trap",
        question: "Look closely at `while (i = 0)` vs `while (i == 0)`. What happens when this code runs (`int i = 5;`)?",
        code: `int i = 5, c = 0;
while (i = i - 2) { c++; }`,
        options: [
          "Runs `2` times (`c = 2`)",
          "Runs `0` times (`c = 0`)",
          "Infinite loop (`never hits exactly 0`!)",
          "Compile error"
        ],
        answer: 2,
        explanation: "Assignment `i = i - 2` evaluates `i` to `3, 1, -1, -3, ...`, skipping `0` completely so the loop condition remains non-zero (infinite loop / eventual signed overflow)."
      },
      {
        id: "c-s25-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Pointer Increments in 2D Array",
        syllabusTopic: "Multi-dimensional Arrays",
        question: "Given `int a[2][3] = {{10, 20, 30}, {40, 50, 60}};`, what integer is printed by `printf(\"%d\", (*a)[2] + *(*(a + 1) + 1));`?",
        answer: 80,
        explanation: "`*a` is `a[0]` (`int[3]`), so `(*a)[2] = a[0][2] = 30`. `*(*(a + 1) + 1) = a[1][1] = 50`. Sum `30 + 50 = 80`."
      },
      {
        id: "c-s25-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · qsort Comparator Signature",
        syllabusTopic: "Function Pointers in stdlib",
        question: "What is the correct `qsort()` comparator function body in C to sort an `int` array in ascending order WITHOUT signed integer overflow risk?",
        options: [
          "`int cmp(const void *a, const void *b) { return *(int *)a - *(int *)b; }` (overflow-safe everywhere)",
          "`int cmp(const void *a, const void *b) { int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y); }`",
          "`int cmp(int a, int b) { return a - b; }`",
          "`void cmp(void *a, void *b) { return a > b; }`"
        ],
        answer: 1,
        explanation: "Direct subtraction `a - b` overflows on `INT_MAX - INT_MIN` (Undefined Behavior!). `(x > y) - (x < y)` safely returns `-1, 0, +1` with exact `const void *` parameters."
      },
      {
        id: "c-s25-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Static Counter Nested Calls",
        syllabusTopic: "Static Storage & Control Flow",
        question: "What integer output is printed by this `main()`?",
        code: `#include <stdio.h>
int incr(int v) {
    static int acc = 2;
    acc += v;
    return acc;
}
int main(void) {
    int p = incr(3);
    int q = incr(1);
    printf("%d", p * q);
    return 0;
}`,
        answer: 30,
        explanation: "Static `acc` initializes to `2` once. `incr(3)` updates `acc = 5` and returns `p = 5`. Next `incr(1)` updates `acc = 6` and returns `q = 6`. Product `5 * 6 = 30`."
      },
      {
        id: "c-s25-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · String Pointer Difference",
        syllabusTopic: "Strings & char Pointers",
        question: "What integer is printed by `printf(\"%td\", p - s);`?",
        code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[] = "compiler_gate";
    char *p = strchr(s, 'g');
    printf("%td", p - s);
    return 0;
}`,
        answer: 9,
        explanation: "Zero-based index of `'g'` in `\"compiler_gate\"`: `c(0)o(1)m(2)p(3)i(4)l(5)e(6)r(7)_(8)g(9)`, so `p - s = 9`."
      },
      {
        id: "c-s25-q10",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Implicit Adjacent String Concatenation & Escapes",
        syllabusTopic: "Strings & Lexical Tokens",
        question: "Which statements about C string literals are **TRUE**? (Choose ALL that apply)",
        options: [
          "Adjacent string literals `\"GATE \" \"2027\"` automatically concatenate at compile time into `\"GATE 2027\"`.",
          "`\"A\"` has type `char[2]` (`'A'` + `'\\0'`), whereas `'A'` has type `int` in C.",
          "Calling `strcat(dst, src)` is safe even if `dst` points to a string literal.",
          "`strcmp(\"abc\", \"abcd\")` returns a **negative** integer."
        ],
        answer: [0, 1, 3],
        explanation: "(A) Adjacent literals merge during translation phase 6. (B) Character constants like `'A'` have type `int` (`sizeof('A') == sizeof(int)`) in C (unlike C++ where `sizeof('A') == 1`). (C) is false: mutating a string literal is UB! (D) `'\\0' < 'd'` gives negative."
      },
      {
        id: "c-s25-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Calloc & Pointer Increment Array",
        syllabusTopic: "Dynamic Allocation & Arrays",
        question: "What integer output is printed here?",
        code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)calloc(5, sizeof(int));
    p[0] = 4; p[2] = 7; p[4] = 9;
    int s = 0;
    for (int i = 0; i < 5; i++) s += *(p + i);
    free(p);
    printf("%d", s);
    return 0;
}`,
        answer: 20,
        explanation: "`calloc` zero-initializes `p[1] = 0` and `p[3] = 0`. Sum = `4 + 0 + 7 + 0 + 9 = 20`."
      },
      {
        id: "c-s25-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Nested Loop Triangle Count",
        syllabusTopic: "Loop Execution Count",
        question: "What value of `ans` is printed by this nested loop?",
        code: `#include <stdio.h>
int main(void) {
    int ans = 0;
    for (int i = 1; i <= 5; i++)
        for (int j = i; j <= 5; j++)
            ans++;
    printf("%d", ans);
    return 0;
}`,
        answer: 15,
        explanation: "Inner iterations = `5 + 4 + 3 + 2 + 1 = 15`."
      },
      {
        id: "c-s25-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Array of Pointers Jagged Strings",
        syllabusTopic: "char* Array Indexing",
        question: "What does `printf(\"%s\", p[1] + 2);` print given `char *p[] = {\"ALPHA\", \"BETA\", \"GAMMA\"};`?",
        options: [
          "`ALPHA`",
          "`TA`",
          "`BETA`",
          "`MMA`"
        ],
        answer: 1,
        explanation: "`p[1]` points to `\"BETA\"`. Adding `+ 2` skips `'B'` and `'E'`, printing from `'T'` onward: `\"TA\"`."
      },
      {
        id: "c-s25-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Struct Bit-Field + Regular Field Packing",
        syllabusTopic: "Struct Alignment Padding",
        question: "Assuming `char = 1B`, `int = 4B` (`4B`-aligned), `short = 2B` (`2B`-aligned), what is `sizeof(struct Packet)`?",
        code: `struct Packet {
    char c1;
    short s;
    char c2;
    int len;
};`,
        answer: 12,
        explanation: "`c1` at `0` (`1B`) + `1B` padding -> `s` at `2..3` (`2B`). `c2` at `4` (`1B`) + `3B` padding -> `len` at `8..11` (`4B`). Total `12` bytes."
      },
      {
        id: "c-s25-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Recursive GCD Minus Counter",
        syllabusTopic: "Euclidean Recursion",
        question: "How many calls to `gcd` (including initial `gcd(48, 18)`) occur?",
        code: `int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}
// Initial call: gcd(48, 18)`,
        answer: 4,
        explanation: "Calls: (1) `gcd(48, 18)` -> (2) `gcd(18, 12)` -> (3) `gcd(12, 6)` -> (4) `gcd(6, 0)` returns `6`. Total `4` calls."
      },
      {
        id: "c-s25-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed C · Pointer vs Array Decay in Ternary/Expression",
        syllabusTopic: "Array Decay Exceptions",
        question: "In which expression does an array `int a[10];` **NOT** decay into pointer `int *`?",
        options: [
          "`a + 1`",
          "`*a`",
          "`&a`",
          "`printf(\"%p\", (void *)a)`"
        ],
        answer: 2,
        explanation: "An array fails to decay ONLY in 3 places in C: operand of `sizeof(a)`, operand of address-of `&a`, and when initializing a `char[]` with a string literal (`_Alignof(a)` too in C11)."
      },
      {
        id: "c-s25-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Self-Referential Struct Reverse Print",
        syllabusTopic: "Linked Node Sum",
        question: "What integer is returned by `traverse(&n1)`?",
        code: `struct N { int d; struct N *nxt; };
int traverse(struct N *p) {
    if (!p) return 0;
    return p->d + 2 * traverse(p->nxt);
}
// Nodes: n1={1, &n2}, n2={3, &n3}, n3={5, NULL}`,
        answer: 27,
        explanation: "`traverse(&n3) = 5 + 0 = 5`. `traverse(&n2) = 3 + 2*5 = 13`. `traverse(&n1) = 1 + 2*13 = 27`."
      },
      {
        id: "c-s25-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed C · Bitwise Check Power of Two",
        syllabusTopic: "Bitwise Idioms",
        question: "Which expression evaluates to `1` (`True`) **IF AND ONLY IF** unsigned integer `n > 0` is an exact power of `2`?",
        options: [
          "`(n & (n - 1)) == 0` (assuming `n > 0`)",
          "`(n | (n - 1)) == 0`",
          "`(n ^ (n - 1)) == 0`",
          "`(n & (n + 1)) == 0`"
        ],
        answer: 0,
        explanation: "A positive binary power of 2 (`1000...0`) has only 1 set bit, so `n - 1` (`0111...1`) shares NO overlapping set bits (`n & (n - 1) == 0`). Checking `n && !(n & (n - 1))` rejects `n == 0`."
      },
      {
        id: "c-s25-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed C · Double Pointer Dereference Offset",
        syllabusTopic: "Double Pointers & Arrays",
        question: "What integer output is printed by this snippet?",
        code: `#include <stdio.h>
int main(void) {
    int x = 10, y = 20, z = 30;
    int *arr[3] = {&x, &y, &z};
    int **q = arr + 1;
    **q += 5;
    *(*q + 0) *= 2;
    printf("%d", y + **(q + 1));
    return 0;
}`,
        answer: 80,
        explanation: "`q` points to `arr[1]` (`&y`). `**q += 5` makes `y = 25`. `*(*q + 0) *= 2` doubles `y` to `50`. `**(q + 1)` reads `arr[2] -> z = 30`. Sum `50 + 30 = 80`."
      },
      {
        id: "c-s25-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed C · Comprehensive Behavior Check",
        syllabusTopic: "Full C Semantics Review",
        question: "Which statements about standard C are **TRUE**? (Choose ALL that apply)",
        options: [
          "A function returning `int` CANNOT return a local array by value directly (must wrap in `struct` or use heap/caller buffer).",
          "`free(p); free(p);` (double free) is well-defined safe behavior in ISO C.",
          "Calling `printf()` with mismatched format specifier (e.g. `printf(\"%d\", 3.5);`) yields Undefined Behavior.",
          "In C, `a[i]` is strictly defined as `*(a + i)`, making `a[i] == i[a]` valid syntax."
        ],
        answer: [0, 2, 3],
        explanation: "(A), (C), and (D) are accurate ISO C rules. (B) is false: double `free` corrupts heap metadata and causes **Undefined Behavior**."
      }
    ]
  }
];
