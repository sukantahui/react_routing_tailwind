// 15 additional GATE-standard questions (q6..q20) per set for C Sets 1–5 (75 new Qs).
// Combined with cSetsPart1.js (5 Qs/set) => 20 GATE Questions per Set (100 Qs total across Sets 1–5).

export const C_EXTRA_1_TO_5 = {
  // =========================================================================
  // SET 1 EXTRA (q6..q20): C Tokens, Structure & printf/scanf Returns
  // =========================================================================
  0: [
    {
      id: "c-s1-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE C Tracing Model",
      syllabusTopic: "Nested printf Return Count",
      question: "What exact sequence of digits is printed to stdout (enter as a single integer)?",
      code: `#include <stdio.h>
int main() {
    printf("%d", printf("%d%d", 12, 345));
    return 0;
}`,
      answer: 123455,
      explanation: "Inner printf(\"%d%d\", 12, 345) outputs \"12345\" (5 characters) and returns 5. Outer printf receives 5 and prints \"5\" immediately after, producing 123455."
    },
    {
      id: "c-s1-q7",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE I/O Semantics",
      syllabusTopic: "scanf Delimiter Mismatch",
      question: "What value is stored in `ret` if standard input contains exactly `10-20`?",
      code: `int a = 0, b = 0;
int ret = scanf("%d:%d", &a, &b);`,
      options: ["0", "1", "2", "EOF (-1)"],
      answer: 1,
      explanation: "scanf reads 10 into `a` (1 item assigned), then encounters '-' when literal ':' is required and stops with a matching failure. Since `a` was assigned, ret is 1."
    },
    {
      id: "c-s1-q8",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Lexical Rules",
      syllabusTopic: "Tokenization & Comments",
      question: "Which of the following statements about C99 lexical translation are TRUE?",
      options: [
        "By the maximal munch rule, `a+++b` tokenizes as `a++ + b`",
        "Block comments `/* ... */` can be safely nested in standard C99",
        "Characters `/*` inside a double-quoted string literal do not start a comment",
        "Backslash-newline line splicing occurs before comment removal and tokenization"
      ],
      answer: [0, 2, 3],
      explanation: "Maximal munch forms `++` then `+`, strings suppress comment recognition, and Phase 2 splices `\\<newline>` before Phase 3 comments/tokens. Standard C does NOT allow nested `/* ... */`."
    },
    {
      id: "c-s1-q9",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Format Specifiers",
      syllabusTopic: "Precision Width Specifier",
      question: "What is the output of `printf(\"%.*s\", 3, \"GATECSE\");`?",
      options: ["GATE", "GAT", "   GATECSE", "CSE"],
      answer: 1,
      explanation: "In `printf`, `%.*s` takes the maximum number of characters to print as an `int` argument before the string. Passing 3 prints the first 3 characters: \"GAT\"."
    },
    {
      id: "c-s1-q10",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE scanf Field Width",
      syllabusTopic: "scanf Maximum Width",
      question: "If input is `123456`, what is the value of `x + y` after executing the code below?",
      code: `int x = 0, y = 0;
scanf("%2d%3d", &x, &y);`,
      answer: 357,
      explanation: "`%2d` reads at most 2 digits into x (12). `%3d` reads the next 3 digits into y (345). Thus x + y = 12 + 345 = 357."
    },
    {
      id: "c-s1-q11",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Escape Sequences",
      syllabusTopic: "Octal & Hex Escapes",
      question: "What is returned by `strlen(\"A\\042B\\x43\\\\\")`?",
      options: ["5", "6", "7", "8"],
      answer: 0,
      explanation: "The 5 characters in the string are: `'A'`, octal `'\\042'` (`\"`), `'B'`, hex `'\\x43'` (`'C'`), and `'\\\\'` (`\\`). Null terminator is excluded by strlen, returning 5."
    },
    {
      id: "c-s1-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Maximal Munch",
      syllabusTopic: "Lexical Greediness",
      question: "What is printed by the following C99 program?",
      code: `#include <stdio.h>
int main() {
    int a = 5, b = 3, c;
    c = a+++b;
    printf("%d %d %d", a, b, c);
    return 0;
}`,
      options: ["6 3 8", "5 4 9", "6 4 9", "Compilation error"],
      answer: 0,
      explanation: "Maximal munch parses `a+++b` as `(a++) + b`. `a++` yields 5 and increments `a` to 6; `5 + 3 = 8` is stored in `c`. Output: `6 3 8`."
    },
    {
      id: "c-s1-q13",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Preprocessor",
      syllabusTopic: "Macro Pitfalls & Stringizing",
      question: "Given `#define SQ(x) x*x` and `#define STR(x) #x`, which statements are TRUE?",
      options: [
        "`SQ(2 + 3)` expands to `2 + 3 * 2 + 3` which evaluates to 11",
        "`SQ(2 + 3)` evaluates to 25",
        "`STR(GATE)` expands to the string literal `\"GATE\"`",
        "Self-referential macros like `#define X X + 1` terminate after one expansion rather than expanding infinitely"
      ],
      answer: [0, 2, 3],
      explanation: "Without parentheses, `SQ(2+3)` becomes `2 + 3*2 + 3 = 11`. `#x` stringizes its token argument, and C preprocessor paints already-expanded macros blue to prevent infinite recursion."
    },
    {
      id: "c-s1-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Classic Macro Trap",
      syllabusTopic: "Macro Text Substitution",
      question: "What integer is printed by the following program?",
      code: `#include <stdio.h>
#define M(x) x * x + 1
int main() {
    int r = 100 / M(3 + 1);
    printf("%d", r);
    return 0;
}`,
      answer: 38,
      explanation: "`M(3 + 1)` expands textually to `3 + 1 * 3 + 1 + 1`. Substituting into `100 / ...`: `100 / 3 + 1 * 3 + 1 + 1 = 33 + 3 + 1 + 1 = 38`."
    },
    {
      id: "c-s1-q15",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE I/O Conversion",
      syllabusTopic: "Literal Percent in printf",
      question: "What does `printf(\"%%d %d\", 42);` print?",
      options: ["%d 42", "42 42", "%%d 42", "%42"],
      answer: 0,
      explanation: "`%%` escapes a single literal `%`, followed by literal `d ` and format `%d` consuming 42, giving `%d 42`."
    },
    {
      id: "c-s1-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE scanf Whitespace Rule",
      syllabusTopic: "Character Input Buffering",
      question: "After `scanf(\"%d\", &x)` reads `25` followed by Enter (`\\n`), why is `scanf(\" %c\", &ch)` preferred over `scanf(\"%c\", &ch)`?",
      options: [
        "`%c` does not skip leading whitespace, so without the leading space it reads `'\\n'`",
        "`%c` converts ASCII digits into integers",
        "Leading space makes `scanf` flush stdout",
        "`scanf(\"%c\")` skips tabs only, not newlines"
      ],
      answer: 0,
      explanation: "Unlike `%d`, `%s`, or `%f`, the `%c` specifier reads the very next byte including `' '` or `'\\n'`. A space in the format string skips zero or more whitespace characters."
    },
    {
      id: "c-s1-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Literals",
      syllabusTopic: "Octal & Hexadecimal Constants",
      question: "What decimal value is stored in `x` by `int x = 012 + 0x1A;`?",
      answer: 36,
      explanation: "`012` is octal = 1*8 + 2 = 10. `0x1A` is hexadecimal = 1*16 + 10 = 26. Sum = 36."
    },
    {
      id: "c-s1-q18",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Identifiers & Literals",
      syllabusTopic: "Valid C99 Tokens",
      question: "Which of the following declarations compile WITHOUT syntax error in C99?",
      options: [
        "int 1abc = 5;",
        "int _ = 5;",
        "int while_ = 1;",
        "char c = '';"
      ],
      answer: [1, 2],
      explanation: "Identifiers cannot start with digits (`1abc` fails). Empty character constants `''` are illegal. `_` and `while_` are valid identifiers."
    },
    {
      id: "c-s1-q19",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Standard Streams",
      syllabusTopic: "Newline Character Counting",
      question: "What is the output of `printf(\"%d\", printf(\"%s\\n\", \"CS\"));`?",
      options: ["CS followed by 2 on next line", "CS followed by 3 on next line", "CS3 on same line", "CS followed by 4 on next line"],
      answer: 1,
      explanation: "Inner `printf` writes `'C'`, `'S'`, `'\\n'` (3 characters) and returns 3. Outer `printf` prints `3` on the new line."
    },
    {
      id: "c-s1-q20",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE scanf %n",
      syllabusTopic: "Characters Read Specifier",
      question: "If standard input is `15 27` (single space between numbers), what is `a + b + n`?",
      code: `int a = 0, b = 0, n = 0;
scanf("%d %n%d", &a, &n, &b);`,
      answer: 45,
      explanation: "`%d` reads `15` (2 chars), space matches `' '` (total 3 chars consumed so far), `%n` writes `3` to `n` without reading input, and `%d` reads `27`. `15 + 27 + 3 = 45`."
    }
  ],

  // =========================================================================
  // SET 2 EXTRA (q6..q20): Integer Promotion, Data Types & Overflow
  // =========================================================================
  1: [
    {
      id: "c-s2-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Signed/Unsigned Cast",
      syllabusTopic: "8-bit Representation",
      question: "Assuming 8-bit 2's complement `signed char`, what integer is printed?",
      code: `#include <stdio.h>
int main() {
    signed char c = (signed char)130;
    unsigned char uc = (unsigned char)c;
    printf("%d", c + uc);
    return 0;
}`,
      answer: 4,
      explanation: "130 in 8-bit signed char wraps to 130 - 256 = -126. Converting -126 to unsigned char gives -126 + 256 = 130. Promotion to `int` yields -126 + 130 = 4."
    },
    {
      id: "c-s2-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Classic Comparison Trap",
      syllabusTopic: "Usual Arithmetic Conversions",
      question: "What does the following snippet print on a 32-bit machine?",
      code: `unsigned int u = 1;
int s = -5;
printf("%d", s < u);`,
      options: ["1", "0", "-1", "Compilation error"],
      answer: 1,
      explanation: "Comparing `int` with `unsigned int` converts `s` (-5) to `unsigned int` (`UINT_MAX - 4`, a huge positive value), making `s < u` evaluate to 0 (false)."
    },
    {
      id: "c-s2-q8",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE IEEE 754 Semantics",
      syllabusTopic: "Floating-Point Rules in C",
      question: "Under IEEE 754 arithmetic in C99, which of the following comparisons evaluate to true (`1`)?",
      options: [
        "`0.1f == 0.1`",
        "`(-0.0) == (+0.0)`",
        "`(0.0 / 0.0) != (0.0 / 0.0)`",
        "`1.0 / 0.0 == 2.0 / 0.0`"
      ],
      answer: [1, 2, 3],
      explanation: "0.1 is not an exact binary fraction, so `float` vs `double` precision differs (`0.1f != 0.1`). However, `-0.0 == +0.0` is true, `NaN != NaN` is true, and `+Inf == +Inf` is true."
    },
    {
      id: "c-s2-q9",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Unsigned Modulo",
      syllabusTopic: "16-bit Unsigned Wrap",
      question: "What integer value is stored in `c`?",
      code: `#include <stdint.h>
uint16_t a = 65530, b = 20;
unsigned int c = (uint16_t)(a + b);`,
      answer: 14,
      explanation: "`a + b = 65550`. Casting to `uint16_t` computes `65550 mod 65536 = 14`."
    },
    {
      id: "c-s2-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Loop Underflow",
      syllabusTopic: "Unsigned Countdown Trap",
      question: "How many times does the loop body execute?",
      code: `for (unsigned char i = 3; i >= 0; i--) {
    putchar('*');
}`,
      options: ["3", "4", "256", "Infinite"],
      answer: 3,
      explanation: "An `unsigned char` can never be negative (`i >= 0` is always true). After `i == 0`, `i--` wraps to 255, causing an infinite loop."
    },
    {
      id: "c-s2-q11",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE C99 Division",
      syllabusTopic: "Negative Modulo Rule",
      question: "In standard C99, what are the values of `-17 / 5` and `-17 % 5` respectively?",
      options: ["-4 and 3", "-3 and -2", "-3 and 2", "-4 and -2"],
      answer: 1,
      explanation: "C99 guarantees truncation toward zero: `-17 / 5 == -3`, and `(a/b)*b + (a%b) == a`, so `-17 % 5 == -2`."
    },
    {
      id: "c-s2-q12",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Type Casts",
      syllabusTopic: "Mixed Unsigned Arithmetic",
      question: "What integer is printed below (assuming 8-bit char, 16-bit short)?",
      code: `#include <stdint.h>
uint16_t u = 65530;
u += 12;
signed char s = -120;
printf("%d", (unsigned char)s + u);`,
      answer: 142,
      explanation: "`u = (65530 + 12) mod 65536 = 6`. `(unsigned char)(-120) = -120 + 256 = 136`. `136 + 6 = 142`."
    },
    {
      id: "c-s2-q13",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Integer Promotion",
      syllabusTopic: "Result Type of Expressions",
      question: "On a standard 32-bit LP/ILP platform (`int` is 32 bits), which binary expressions have resultant type `int` (not `unsigned int` or `float`)?",
      options: [
        "`signed char + signed char`",
        "`unsigned short + short`",
        "`unsigned int + int`",
        "`float + signed char`"
      ],
      answer: [0, 1],
      explanation: "Types narrower than `int` promote to `int` when `int` can represent all values of the smaller unsigned type (`unsigned short` fits in 32-bit `int`). `unsigned int + int` becomes `unsigned int`, and `float + char` becomes `float`."
    },
    {
      id: "c-s2-q14",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Sign Extension",
      syllabusTopic: "char Comparison",
      question: "Assuming 8-bit 2's complement `signed char`, what does `(a == b)` evaluate to when `signed char a = (signed char)0xFB; unsigned char b = 0xFB;`?",
      options: ["1", "0", "-5", "251"],
      answer: 1,
      explanation: "`0xFB` as 8-bit `signed char` is `-5`. Both promote to `int` for `==`: `-5 == 251`, which is `0` (false)."
    },
    {
      id: "c-s2-q15",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Implicit Promotion",
      syllabusTopic: "Mixed Integer/Float Division",
      question: "What decimal value is stored in `r` by `double r = 5 / 2 + 5 / 2.0;`?",
      answer: 4.5,
      explanation: "`5 / 2` performs integer division giving `2`. `5 / 2.0` promotes 5 to `double` giving `2.5`. `2 + 2.5 = 4.5`."
    },
    {
      id: "c-s2-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Literal Types",
      syllabusTopic: "Character Constant Size",
      question: "In standard C (not C++), what is the value of `sizeof('A')` on a 32-bit `int` system?",
      options: ["1", "2", "4", "Compiler error"],
      answer: 2,
      explanation: "Unlike C++ where character literals have type `char` (size 1), in C character constants like `'A'` have type `int` (`sizeof(int) = 4`)."
    },
    {
      id: "c-s2-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE IEEE 754 Subnormals",
      syllabusTopic: "Float Underflow Loop",
      question: "Under IEEE 754 single-precision `float` (23-bit mantissa, min normal exponent -126), what does `k` print?",
      code: `float x = 1.0f;
int k = 0;
while (x > 0.0f) {
    x /= 2.0f;
    k++;
}
printf("%d", k);`,
      answer: 150,
      explanation: "Dividing `2^0` by 2 reaches `2^-126` in 126 steps (min normal), then shifts through 23 subnormal bits down to `2^-149` at `k = 149`. At `k = 150`, `x` becomes `0.0f` and loop exits."
    },
    {
      id: "c-s2-q18",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Promotion Saved Value",
      syllabusTopic: "uint8_t Multiplication Promotion",
      question: "What value is printed by `z` on a 32-bit `int` platform?",
      code: `#include <stdint.h>
uint8_t x = 200, y = 100;
uint8_t z = (x * y) / 100;
printf("%u", z);`,
      answer: 200,
      explanation: "Before multiplying, `x` and `y` undergo integer promotion to `int` (`200 * 100 = 20000`, no 8-bit overflow!). Dividing by 100 gives `200`, which fits back into `uint8_t` cleanly."
    },
    {
      id: "c-s2-q19",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Guarantees",
      syllabusTopic: "Type Width Standards",
      question: "Which statements are GUARANTEED across ALL compliant C99 implementations?",
      options: [
        "`sizeof(char) == 1`",
        "`sizeof(short) <= sizeof(int) && sizeof(int) <= sizeof(long)`",
        "`CHAR_BIT >= 8`",
        "`sizeof(int) == 4`"
      ],
      answer: [0, 1, 2],
      explanation: "C99 fixes `sizeof(char) == 1`, `CHAR_BIT >= 8`, and relative ordering `short <= int <= long`. It does NOT force `int` to be 4 bytes (16-bit `int` is compliant)."
    },
    {
      id: "c-s2-q20",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Unsigned Modulo Math",
      syllabusTopic: "32-bit UINT_MAX Arithmetic",
      question: "Assuming 32-bit unsigned ints (`UINT_MAX = 4294967295`), what is `(int)(unsigned char)(-1) + ((unsigned int)(-1) % 100)`?",
      answer: 350,
      explanation: "`(unsigned char)(-1) = 255`. `(unsigned int)(-1) = 4294967295`, and `4294967295 % 100 = 95`. Total = `255 + 95 = 350`."
    }
  ],

  // =========================================================================
  // SET 3 EXTRA (q6..q20): Arithmetic, Relational & Short-Circuit Logic
  // =========================================================================
  2: [
    {
      id: "c-s3-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Precedence vs Short-Circuit",
      syllabusTopic: "&& Higher Than ||",
      question: "What is the value of `a + b + c + d` after executing the following statements?",
      code: `int a = 1, b = 1, c = 1;
int d = ++a || ++b && ++c;`,
      answer: 5,
      explanation: "Precedence groups as `(++a) || (++b && ++c)`. `||` evaluates LHS first (`++a` -> 2, true) and short-circuits the entire RHS! So `a=2, b=1, c=1, d=1`, sum = 5."
    },
    {
      id: "c-s3-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Logic Tracing",
      syllabusTopic: "Mixed && and || Trace",
      question: "What does `printf(\"%d %d %d %d\", x, y, z, r);` output?",
      code: `int x = 0, y = 1, z = 2;
int r = x++ && ++y || ++z;`,
      options: ["1 1 3 1", "1 2 2 1", "1 1 2 0", "0 1 3 1"],
      answer: 0,
      explanation: "Grouped as `(x++ && ++y) || ++z`. `x++` yields 0 (`x` becomes 1), short-circuiting `++y` (`y` stays 1). Since `(0)` is false, `||` evaluates `++z` (`z` becomes 3), yielding `r = 1`."
    },
    {
      id: "c-s3-q8",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Chained Equality",
      syllabusTopic: "Left-to-Right Relational",
      question: "What integer value is assigned to `x` by `int x = (3 == 3 == 1) + (5 != 5 == 0);`?",
      answer: 2,
      explanation: "`(3 == 3) == 1` is `1 == 1` -> `1`. `(5 != 5) == 0` is `0 == 0` -> `1`. Sum is `1 + 1 = 2`."
    },
    {
      id: "c-s3-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Sequence Points",
      syllabusTopic: "Guaranteed Operand Order",
      question: "In C99, which operators guarantee left-to-right operand evaluation with a sequence point after the first operand?",
      options: [
        "Logical AND (`&&`)",
        "Logical OR (`||`)",
        "Comma operator (`,`)",
        "Binary addition (`+`)"
      ],
      answer: [0, 1, 2],
      explanation: "`&&`, `||`, `,`, and `?:` (after condition) impose sequence points and deterministic left-first evaluation. Arithmetic `+` has unspecified operand evaluation order."
    },
    {
      id: "c-s3-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Nested Ternary",
      syllabusTopic: "Right Associativity of ?:",
      question: "What is assigned to `z`?",
      code: `int x = 5, y = 10;
int z = x > y ? 100 : y > 15 ? 200 : 300;`,
      options: ["100", "200", "300", "Syntax error"],
      answer: 2,
      explanation: "Ternary `?:` associates right-to-left: `x > y ? 100 : (y > 15 ? 200 : 300)`. Since `5 > 10` is false and `10 > 15` is false, `z = 300`."
    },
    {
      id: "c-s3-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Comma Operator",
      syllabusTopic: "Parenthesized Comma Chain",
      question: "What value is stored in `c` after `int a = 10, b = 20, c = (a += 2, b += a, a + b);`?",
      answer: 44,
      explanation: "Comma evaluates left-to-right: `a` becomes 12, then `b` becomes 20 + 12 = 32, and the value of the last expression `a + b` is 12 + 32 = 44."
    },
    {
      id: "c-s3-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Boolean Normalization",
      syllabusTopic: "Logical NOT Operator",
      question: "What is `int x = !5 + !!5 + !-3;`?",
      options: ["-1", "0", "1", "2"],
      answer: 2,
      explanation: "`!5 == 0`, `!!5 == !(0) == 1`, `!-3 == 0` (any non-zero integer negates to 0). Sum = `0 + 1 + 0 = 1`."
    },
    {
      id: "c-s3-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Ternary Type Rules",
      syllabusTopic: "Common Type in ?:",
      question: "On a standard 64-bit IEEE-754 platform (`sizeof(int)=4`, `sizeof(double)=8`), what does `printf(\"%zu\", sizeof(1 ? 10 : 20.5));` print?",
      options: ["4", "8", "4 if branch 1 taken else 8", "Compilation error"],
      answer: 1,
      explanation: "The type of a `?:` expression is determined at compile time as the usual arithmetic common type of its 2nd and 3rd operands (`int` and `double` -> `double`), regardless of condition value."
    },
    {
      id: "c-s3-q14",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Arithmetic Precedence",
      syllabusTopic: "Modulo, Multiply & Divide",
      question: "Evaluate `int r = 25 % 7 * 3 + 18 / 4;`.",
      answer: 16,
      explanation: "`25 % 7 = 4`; `4 * 3 = 12`; `18 / 4 = 4`; `12 + 4 = 16`."
    },
    {
      id: "c-s3-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Short-Circuit Analysis",
      syllabusTopic: "Function Call Invocation",
      question: "Suppose `f()` returns `0` and `g()` returns `1`. Which expressions GUARANTEED invoke `g()`?",
      options: [
        "`f() && g()`",
        "`f() || g()`",
        "`f() & g()`",
        "`f() ? g() : 0`"
      ],
      answer: [1, 2],
      explanation: "`f() || g()` must evaluate `g()` because `f()` returned 0. Bitwise `&` does not short-circuit so both operands execute. `&&` and false-condition `?:` skip `g()`."
    },
    {
      id: "c-s3-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Relational Associativity",
      syllabusTopic: "== vs !=",
      question: "Given `int a = 5, b = 5, c = 1;`, what is `(a == b == c) + (a != b != c)`?",
      options: ["0", "1", "2", "Compilation error"],
      answer: 2,
      explanation: "`(5 == 5) == 1` -> `1 == 1` -> `1`. `(5 != 5) != 1` -> `0 != 1` -> `1`. Total is `1 + 1 = 2`."
    },
    {
      id: "c-s3-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Loop Condition Short-Circuit",
      syllabusTopic: "while Short-Circuit Trace",
      question: "What integer is printed by the following loop?",
      code: `int i = 0, j = 0;
while (i++ < 3 && ++j < 5) { }
printf("%d", i * 10 + j);`,
      answer: 43,
      explanation: "Iterations 1..3 pass both tests: `(i,j)` becomes `(1,1),(2,2),(3,3)`. On check 4, `i++ < 3` evaluates `3 < 3` (false) and increments `i` to 4, short-circuiting `++j` (`j` remains 3). `4 * 10 + 3 = 43`."
    },
    {
      id: "c-s3-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Guard Idiom",
      syllabusTopic: "Divide-by-Zero Prevention",
      question: "Which condition safely tests if `x / d > 2` without risking division by zero when `d == 0`?",
      options: [
        "`(x / d > 2) && (d != 0)`",
        "`(d != 0) & (x / d > 2)`",
        "`(d != 0) && (x / d > 2)`",
        "`(d == 0) || (x / d > 2)` with wrong logic wait"
      ],
      answer: 2,
      explanation: "`(d != 0) && (x / d > 2)` relies on `&&` short-circuiting so `x / d` never runs when `d == 0`. Note option D would execute `x / d` when `d != 0`, wait—when `d == 0` D skips too, EXCEPT its truth value would be `1` instead of false for `x/d > 2`!"
    },
    {
      id: "c-s3-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Comma in Ternary",
      syllabusTopic: "Side Effects Inside Branch",
      question: "What is `x + y` after running this code?",
      code: `int x = 3;
int y = (x > 2) ? (x += 4, x * 2) : (x -= 2, x + 1);`,
      answer: 21,
      explanation: "`x > 2` is true, so only the true branch runs: `x` becomes `7`, `x * 2` returns `14` to `y`, false branch does not execute. `x + y = 7 + 14 = 21`."
    },
    {
      id: "c-s3-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Precedence Table",
      syllabusTopic: "Associativity Rules",
      question: "Which statements about C operator precedence and associativity are TRUE?",
      options: [
        "Assignment operators (`=`, `+=`) associate right-to-left",
        "Conditional operator (`?:`) associates right-to-left",
        "Logical AND (`&&`) associates left-to-right",
        "Relational operators (`<`, `>`) associate right-to-left"
      ],
      answer: [0, 1, 2],
      explanation: "`=`, `+=`, `?:`, and unary ops associate right-to-left; `&&`, `+`, and relational `<`, `>` associate left-to-right."
    }
  ],

  // =========================================================================
  // SET 4 EXTRA (q6..q20): Bitwise Operators & Bit Manipulation
  // =========================================================================
  3: [
    {
      id: "c-s4-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Nibble Swap",
      syllabusTopic: "Bitwise Mask & Shift",
      question: "What decimal integer is stored in `y`?",
      code: `#include <stdint.h>
uint8_t x = 0x53;
uint8_t y = ((x & 0x0F) << 4) | ((x & 0xF0) >> 4);`,
      answer: 53,
      explanation: "Nibble swap turns `0x53` into `0x35`. In decimal, `0x35 = 3*16 + 5 = 53`."
    },
    {
      id: "c-s4-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Bit Idioms",
      syllabusTopic: "Rightmost Set Bit Isolation",
      question: "For any positive 2's complement integer `x`, what does `x & (-x)` compute?",
      options: [
        "Clears the lowest set bit",
        "Isolates only the lowest (rightmost) set bit",
        "Returns the highest set bit",
        "Swaps odd and even bits"
      ],
      answer: 1,
      explanation: "In 2's complement, `-x = ~x + 1` flips all bits to the left of the rightmost `1` and leaves the rightmost `1` intact (`12 & -12 = 4`)."
    },
    {
      id: "c-s4-q8",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Popcount Trace",
      syllabusTopic: "Brian Kernighan Loop",
      question: "How many times does the loop execute for `unsigned int x = 213;`?",
      code: `int count = 0;
while (x) {
    x &= (x - 1);
    count++;
}`,
      answer: 5,
      explanation: "213 in binary is `11010101` (128 + 64 + 16 + 4 + 1), which has 5 set bits. `x &= (x - 1)` clears one set bit per iteration, so count = 5."
    },
    {
      id: "c-s4-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Power of 2",
      syllabusTopic: "Bitwise Verification Idioms",
      question: "For an unsigned integer `n > 0`, which expressions evaluate to `true` (non-zero) IF AND ONLY IF `n` is a power of 2?",
      options: [
        "`(n & (n - 1)) == 0`",
        "`(n & -n) == n`",
        "`(n | (n - 1)) == n`",
        "`!(n & (n - 1))`"
      ],
      answer: [0, 1, 3],
      explanation: "Powers of 2 have exact weight 1, so clearing the lowest set bit gives 0 and isolating the lowest set bit returns `n`. `(n | (n-1)) == n` fails for `n = 4` (`4 | 3 = 7 != 4`)."
    },
    {
      id: "c-s4-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Bitwise Complement",
      syllabusTopic: "Unsigned 8-bit ~ Operator",
      question: "What is printed by `uint8_t a = 5; uint8_t b = ~a; printf(\"%u\", b);`?",
      options: ["250", "251", "-6", "5"],
      answer: 0,
      explanation: "`~5` in `int` is `-6`. Assigning `-6` to 8-bit `uint8_t` produces `256 - 6 = 250` (`~00000101_2 = 11111010_2`)."
    },
    {
      id: "c-s4-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE XOR Prefix Pattern",
      syllabusTopic: "Modulo-4 XOR Identity",
      question: "What integer is printed by `r`?",
      code: `int r = 0;
for (int i = 1; i <= 2027; i++) {
    r ^= i;
}
printf("%d", r);`,
      answer: 0,
      explanation: "Cumulative XOR `1 ^ 2 ^ ... ^ n` repeats mod 4: `n` (n%4=0), `1` (1), `n+1` (2), `0` (3). Since `2027 % 4 == 3`, `r = 0`."
    },
    {
      id: "c-s4-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Bitwise vs Logical",
      syllabusTopic: "| vs ||",
      question: "Evaluate `(4 | 2) + (4 || 2)`.",
      options: ["7", "8", "12", "2"],
      answer: 0,
      explanation: "`4 | 2 = 6` (`0100 | 0010 = 0110`), while `4 || 2 = 1` (boolean truth). `6 + 1 = 7`."
    },
    {
      id: "c-s4-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Precedence Bug",
      syllabusTopic: "& vs == Precedence",
      question: "For `int x = 3;`, what does `if (x & 1 == 0) printf(\"A\"); else printf(\"B\");` print?",
      options: ["A", "B", "Depends on endianness", "Compilation error"],
      answer: 1,
      explanation: "`==` binds tighter than `&`, so the condition parses as `x & (1 == 0)` = `x & 0` = `0` (always false for EVERY `x`), entering `else` and printing `B`."
    },
    {
      id: "c-s4-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Byte Rotation",
      syllabusTopic: "Left Rotate 8-bit",
      question: "Given `uint8_t x = 0x9C;`, evaluate `((x << 2) & 0xFF) | (x >> 6)` in decimal.",
      answer: 114,
      explanation: "`0x9C` = `1001 1100`. Rotating left by 2 moves top 2 bits `10` to bottom: `0111 0010_2 = 0x72 = 7*16 + 2 = 114`."
    },
    {
      id: "c-s4-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Shift UB Rules",
      syllabusTopic: "C99 Bitshift Standard",
      question: "On a 32-bit `int` platform, which shift expressions invoke **Undefined Behavior** in C99?",
      options: [
        "`1U << 31`",
        "`1 << 31`",
        "`1U << 32`",
        "`(-1) << 2`"
      ],
      answer: [1, 2, 3],
      explanation: "Shifting by >= bit-width (`1U << 32`), left-shifting a negative value (`-1 << 2`), or signed left-shift overflowing into/past the sign bit (`1 << 31` on 32-bit `int`) are UB in C99. `1U << 31` is well-defined."
    },
    {
      id: "c-s4-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Bit Masking",
      syllabusTopic: "Set/Clear/Toggle Idioms",
      question: "Which statement toggles bit `k` (0-indexed from LSB) of `unsigned int x` while leaving all other bits unchanged?",
      options: [
        "`x |= (1U << k);`",
        "`x &= ~(1U << k);`",
        "`x ^= (1U << k);`",
        "`x ^= ~(1U << k);`"
      ],
      answer: 2,
      explanation: "XOR with `1` flips a bit and XOR with `0` preserves it, so `x ^= (1U << k)` toggles only bit `k`."
    },
    {
      id: "c-s4-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Bitwise Identity",
      syllabusTopic: "AND + OR Identity",
      question: "What is `(a & b) + (a | b)` for `int a = 12, b = 10;`?",
      answer: 22,
      explanation: "For all non-negative integers, `(a & b) + (a | b) = a + b` (`8 + 14 = 22`)."
    },
    {
      id: "c-s4-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Right Shift",
      syllabusTopic: "Unsigned Right Shift",
      question: "What is the result of `uint8_t x = 0x80; x >>= 3;`?",
      options: ["16", "240", "-16", "0"],
      answer: 0,
      explanation: "Unsigned right shift inserts zeros from the MSB: `128 >> 3 = 128 / 8 = 16`."
    },
    {
      id: "c-s4-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Unique Element XOR",
      syllabusTopic: "Parity Cancellation",
      question: "What value is stored in `r` after the loop terminates?",
      code: `int a[] = {7, 3, 5, 9, 3, 7, 5};
int r = 0;
for (int i = 0; i < 7; i++) r ^= a[i];`,
      answer: 9,
      explanation: "Since `x ^ x = 0` and XOR is associative/commutative, pairs `7, 3, 5` cancel out leaving the lone element `9`."
    },
    {
      id: "c-s4-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Algebraic Bit Identities",
      syllabusTopic: "Zero Identities",
      question: "For any `uint8_t x`, which expressions ALWAYS evaluate to `0`?",
      options: [
        "`x ^ x`",
        "`x & (uint8_t)(~x)`",
        "`((uint8_t)(~x)) ^ x ^ 0xFF`",
        "`x | (uint8_t)(~x)`"
      ],
      answer: [0, 1, 2],
      explanation: "`x ^ x = 0`, `x & ~x = 0`, and `(~x ^ x) & 0xFF = 0xFF`, so XORing with `0xFF` yields `0`. Meanwhile `x | ~x` yields `0xFF` (255)."
    }
  ],

  // =========================================================================
  // SET 5 EXTRA (q6..q20): Increment/Decrement & Operator Precedence
  // =========================================================================
  4: [
    {
      id: "c-s5-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Sequenced Tracing",
      syllabusTopic: "Pre/Post Increment Mix",
      question: "What integer is printed by `printf(\"%d\", c + b);`?",
      code: `int a = 4, b = 3, c;
c = ++a * 2;
b += a--;
printf("%d", c + b);`,
      answer: 18,
      explanation: "`++a` makes `a = 5`, `c = 5 * 2 = 10`. Next statement: `b = 3 + 5 = 8`, then `a` decrements to `4`. `c + b = 10 + 8 = 18`."
    },
    {
      id: "c-s5-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Unary vs Postfix",
      syllabusTopic: "Precedence of Postfix --",
      question: "What is printed by the snippet below?",
      code: `int a = 10;
int b = -a--;
printf("%d %d", a, b);`,
      options: ["9 -10", "9 -9", "10 -10", "Compilation error"],
      answer: 0,
      explanation: "Postfix `--` has higher precedence than unary `-`, so `-a--` parses as `-(a--)`. Thus `b = -10` and `a` becomes `9`."
    },
    {
      id: "c-s5-q8",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Distinct Variables",
      syllabusTopic: "Arithmetic Side Effects",
      question: "Evaluate `r` after `int x = 2, y = 3, z = 4; int r = x++ * --y + ++z;`.",
      answer: 9,
      explanation: "`x++` yields 2, `--y` yields 2, `++z` yields 5. `2 * 2 + 5 = 9` (all distinct variables, well-defined)."
    },
    {
      id: "c-s5-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Sequence Point UB",
      syllabusTopic: "Unsequenced Modifications",
      question: "Which of the following statements invoke **Undefined Behavior** in C99 (`int i = 1, j, a[5] = {0};`)?",
      options: [
        "`i = i++ + 1;`",
        "`a[i] = i++;`",
        "`j = i++ + 1;`",
        "`printf(\"%d %d\", i, i++);`"
      ],
      answer: [0, 1, 3],
      explanation: "Modifying `i` twice without an intervening sequence point (`i = i++`), modifying `i` while also reading `i` for value computation in `a[i] = i++` or unsequenced function arguments `printf(\"%d %d\", i, i++)` are UB. `j = i++ + 1` modifies only `i` (once) and writes `j`."
    },
    {
      id: "c-s5-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer Precedence",
      syllabusTopic: "++*p vs *p++",
      question: "What does `printf(\"%d %d\", x, a[0]);` print?",
      code: `int a[] = {10, 20, 30};
int *p = a;
int x = ++*p;
printf("%d %d", x, a[0]);`,
      options: ["11 11", "20 10", "11 10", "10 11"],
      answer: 0,
      explanation: "Prefix `++` and dereference `*` are both unary (right-to-left), so `++*p` means `++(*p)`. It increments `a[0]` from 10 to 11 and assigns 11 to `x`."
    },
    {
      id: "c-s5-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Chained Compound Assignment",
      syllabusTopic: "Right Associativity of +=",
      question: "What is `x + y + z` after `int x = 1, y = 2, z = 3; x += y += z += 4;`?",
      answer: 26,
      explanation: "Right-associative: `z` becomes 7, then `y` becomes 2 + 7 = 9, then `x` becomes 1 + 9 = 10. Total `10 + 9 + 7 = 26`."
    },
    {
      id: "c-s5-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Lvalue Requirement",
      syllabusTopic: "Rvalue Post-Increment",
      question: "What happens when compiling `int x = 5; int y = (x++)++;` in standard C?",
      options: [
        "y becomes 6, x becomes 7",
        "y becomes 5, x becomes 7",
        "Compilation error: lvalue required as increment operand",
        "Undefined behavior at runtime"
      ],
      answer: 2,
      explanation: "`x++` yields an rvalue (not an addressable object), so applying `++` again is a compile-time error."
    },
    {
      id: "c-s5-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Struct Postfix Priority",
      syllabusTopic: "-> vs ++ Precedence",
      question: "Assuming `struct Node { int count; } n = {5}, *p = &n;`, what does `int v = p->count++;` do?",
      options: [
        "Advances `p` to the next struct, returns `n.count`",
        "Increments `n.count` to 6, returns 5 into `v`, leaving `p` unchanged",
        "Increments `n.count` to 6, returns 6 into `v`",
        "Compilation error"
      ],
      answer: 1,
      explanation: "`->` and postfix `++` share the highest precedence (left-to-right), parsing as `(p->count)++`. Thus `p` is untouched, `v` receives 5, and `n.count` becomes 6."
    },
    {
      id: "c-s5-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Conditional Evaluation",
      syllabusTopic: "Ternary Untaken Side Effect",
      question: "What is `a + b + r` after running the statements below?",
      code: `int a = 5, b = 2;
int r = ++a ? b++ : --b;`,
      answer: 11,
      explanation: "`++a` yields 6 (true), so only `b++` runs (`r = 2`, `b` becomes 3); `--b` does NOT execute. `a + b + r = 6 + 3 + 2 = 11`."
    },
    {
      id: "c-s5-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Lvalue Identification",
      syllabusTopic: "Addressable Expressions",
      question: "Given `int arr[5] = {1}, *p = arr, a = 3;`, which expressions are modifiable **lvalues** in C99?",
      options: [
        "`*p`",
        "`arr[2]`",
        "`a + 1`",
        "`&a`"
      ],
      answer: [0, 1],
      explanation: "`*p` and `arr[2]` designate modifiable memory objects. `a + 1` and `&a` are temporary rvalues."
    },
    {
      id: "c-s5-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Sequenced Comma",
      syllabusTopic: "Multiple Increments in Comma",
      question: "Does `int i = 0, j; j = (i++, i++, ++i);` invoke Undefined Behavior, and what is `j`?",
      options: [
        "Undefined Behavior",
        "Well-defined; j = 2",
        "Well-defined; j = 3",
        "Well-defined; j = 1"
      ],
      answer: 2,
      explanation: "Each comma operator inserts a sequence point, so all modifications to `i` are strictly sequenced: 0->1, 1->2, 2->3, and `j` gets 3."
    },
    {
      id: "c-s5-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Unary Chain",
      syllabusTopic: "Right-to-Left Unary Ops",
      question: "Assuming 2's complement integers, what is `int y = ~(-7);`?",
      answer: 6,
      explanation: "In 2's complement, `~n = -n - 1`. So `~(-7) = -(-7) - 1 = 6`."
    },
    {
      id: "c-s5-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Shift vs Equality",
      syllabusTopic: "Operator Precedence",
      question: "Evaluate `int a = 8, b = 3; int c = a >> b == 1;`.",
      options: ["0", "1", "8", "Compilation error"],
      answer: 1,
      explanation: "`>>` has higher precedence than `==`, so `(8 >> 3) == 1` becomes `1 == 1`, yielding `1`."
    },
    {
      id: "c-s5-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Relational + Ternary",
      syllabusTopic: "Mixed Operator Trace",
      question: "What is `a + b + r` after running the code below?",
      code: `int a = 1, b = 2, c = 3;
int r = a < b < c ? ++a : ++b;`,
      answer: 6,
      explanation: "`(a < b) < c` is `(1 < 2) < 3` -> `1 < 3` -> `1` (true). Only `++a` executes (`a = 2`, `r = 2`, `b = 2`). `2 + 2 + 2 = 6`."
    },
    {
      id: "c-s5-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Precedence Hierarchy",
      syllabusTopic: "C99 Operator Ranking",
      question: "Which statements about C99 operator precedence are TRUE?",
      options: [
        "Bitwise `&` has LOWER precedence than `==`",
        "Logical `&&` has HIGHER precedence than `||`",
        "Unary `~` has HIGHER precedence than addition `+`",
        "Shift `<<` has HIGHER precedence than addition `+`"
      ],
      answer: [0, 1, 2],
      explanation: "Additive `+` binds tighter than shift `<<` (so `a << 1 + 2` is `a << 3`, making statement 4 false). Statements 1, 2, and 3 are true."
    }
  ]
};
