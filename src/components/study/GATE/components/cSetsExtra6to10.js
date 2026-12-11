// 15 additional GATE-standard questions (q6..q20) per set for C Sets 6–10 (75 new Qs).
// Combined with cSetsPart1.js (5 Qs/set) => 20 GATE Questions per Set (100 Qs total across Sets 6–10).

export const C_EXTRA_6_TO_10 = {
  // =========================================================================
  // SET 6 EXTRA (q6..q20): Conditional Branching & switch-case Fallthrough
  // =========================================================================
  5: [
    {
      id: "c-s6-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE switch Fallthrough",
      syllabusTopic: "Partial break Fallthrough",
      question: "What value does `y` hold after the switch finishes?",
      code: `int x = 2, y = 0;
switch (x) {
    case 1: y += 10;
    case 2: y += 20;
    case 3: y += 30; break;
    default: y += 100;
}`,
      answer: 50,
      explanation: "`x == 2` jumps to `case 2` (`y = 20`), falls through into `case 3` (`y = 50`), and then `break` exits before `default`."
    },
    {
      id: "c-s6-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Dangling Else",
      syllabusTopic: "Nearest if Binding",
      question: "What does the following snippet print?",
      code: `int a = 0, b = 1;
if (a == 1)
    if (b == 1)
        printf("P");
else
    printf("Q");
printf("R");`,
      options: ["QR", "PR", "R", "PQR"],
      answer: 2,
      explanation: "In C, `else` always pairs with the nearest preceding unmatched `if`, which is `if (b == 1)`. Because the outer `if (a == 1)` is false, the entire inner `if-else` is skipped and only `R` prints."
    },
    {
      id: "c-s6-q8",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Middle default Fallthrough",
      syllabusTopic: "Placement of default Label",
      question: "What is `r` printed at the end?",
      code: `int x = 9, r = 1;
switch (x) {
    case 1: r += 2;
    default: r *= 3;
    case 2: r += 4; break;
    case 5: r += 10;
}
printf("%d", r);`,
      answer: 7,
      explanation: "Since 9 matches no explicit case, execution jumps to `default` (`r = 1 * 3 = 3`) and falls through into `case 2` (`r = 3 + 4 = 7`), where `break` terminates the switch."
    },
    {
      id: "c-s6-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE switch Syntax Rules",
      syllabusTopic: "Valid Case Expressions",
      question: "In standard C99 (`int x = 5;`), which items are VALID inside a `switch (a)` block?",
      options: [
        "`case 2 + 3:`",
        "`case 'A':`",
        "`case x:`",
        "Placing `default:` before `case 1:`"
      ],
      answer: [0, 1, 3],
      explanation: "Case labels require compile-time integer constant expressions (`2 + 3`, `'A'`). Variable `x` is rejected at compile time. `default` may appear anywhere inside the switch."
    },
    {
      id: "c-s6-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE switch Side Effect",
      syllabusTopic: "Expression in switch",
      question: "What is printed to stdout?",
      code: `switch (printf("A")) {
    case 1: printf("B"); break;
    default: printf("C");
}`,
      options: ["AB", "AC", "ABC", "B"],
      answer: 0,
      explanation: "`printf(\"A\")` outputs `'A'` and returns `1`. The switch then dispatches to `case 1`, printing `'B'` -> `AB`."
    },
    {
      id: "c-s6-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Dead Code in switch",
      syllabusTopic: "Statements Before First Case",
      question: "What is `s` after this switch statement runs?",
      code: `int a = 3, s = 0;
switch (a) {
    s = 999;
    case 3: s += 7;
    case 4: s += 8;
}`,
      answer: 15,
      explanation: "Statements before the first `case` inside a `switch` are never reached by the switch jump! Control leaps straight to `case 3` (`s = 7`) and falls through `case 4` (`s = 15`)."
    },
    {
      id: "c-s6-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Assignment Trap",
      syllabusTopic: "= Inside if",
      question: "What is output by `int x = 0; if (x = 5) printf(\"YES %d\", x); else printf(\"NO\");`?",
      options: ["NO", "YES 5", "YES 0", "Compilation error"],
      answer: 1,
      explanation: "`x = 5` assigns 5 to `x` and evaluates to 5 (non-zero/true), printing `YES 5`."
    },
    {
      id: "c-s6-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Controlling Type",
      syllabusTopic: "Float in switch",
      question: "What happens when compiling `float f = 1.5f; switch (f) { case 1: break; }`?",
      options: [
        "Truncates `f` to `1` and matches `case 1`",
        "Enters nothing and exits cleanly",
        "Compilation error: switch quantity is not an integer",
        "Undefined behavior"
      ],
      answer: 2,
      explanation: "The controlling expression of `switch` MUST have integer (or enum) type; `float` and `double` are compile-time constraint errors."
    },
    {
      id: "c-s6-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Multi-Branch Trace",
      syllabusTopic: "Independent if vs else-if",
      question: "What integer is stored in `s`?",
      code: `int x = 10, s = 0;
if (x > 5) s += 1;
if (x > 8) s += 2;
else if (x > 2) s += 4;
else s += 8;`,
      answer: 3,
      explanation: "First `if` runs (`s = 1`). Second `if` (`10 > 8`) is independent and succeeds (`s = 3`), causing its `else if` and `else` clauses to be skipped."
    },
    {
      id: "c-s6-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 switch Semantics",
      syllabusTopic: "Constraint Checks",
      question: "Which statements about `switch` in C99 are TRUE?",
      options: [
        "Having two `case` labels with the same constant value in one `switch` is a compile-time error",
        "A `continue;` directly inside a `switch` (with no enclosing loop) is a compile-time error",
        "`enum` constants are valid expressions for `case` labels",
        "Strings such as `case \"abc\":` are allowed in C99 `switch`"
      ],
      answer: [0, 1, 2],
      explanation: "Duplicate case values and string cases are illegal; `continue` belongs only to loops, never `switch`. Enumerators are integer constants and are valid."
    },
    {
      id: "c-s6-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Classic for + switch",
      syllabusTopic: "Loop Index Mutated Inside switch",
      question: "What is printed after this loop finishes?",
      code: `int i = 0;
for (; i < 4; i++) {
    switch (i) {
        case 0: i += 2;
        case 1: i += 1;
        default: i += 3;
    }
}
printf("%d", i);`,
      answer: 7,
      explanation: "On `i = 0`, switch runs `case 0` (`i=2`), falls through `case 1` (`i=3`) and `default` (`i=6`). Then loop increment `i++` sets `i = 7`, failing `7 < 4`."
    },
    {
      id: "c-s6-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Empty Statement Bug",
      syllabusTopic: "Null Statement Semicolon",
      question: "What is `x` after `int x = 3; if (x > 10); x += 5;`?",
      answer: 8,
      explanation: "The semicolon immediately after `(x > 10)` forms the entire empty `if` body. `x += 5` executes unconditionally, giving `8`."
    },
    {
      id: "c-s6-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Null Branch",
      syllabusTopic: "Empty True Clause",
      question: "What is printed by `int a = 5, b = 10; if (a < b) ; else b = 0; printf(\"%d\", b);`?",
      options: ["0", "5", "10", "Syntax error"],
      answer: 2,
      explanation: "A lone `;` is a valid empty statement for the `if` body. Since `5 < 10` is true, the `else` branch does not execute and `b` stays `10`."
    },
    {
      id: "c-s6-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Nested switch",
      syllabusTopic: "Outer Fallthrough After Inner switch",
      question: "What value is stored in `z`?",
      code: `int x = 1, y = 2, z = 0;
switch (x) {
    case 1:
        switch (y) {
            case 2: z += 10;
        }
    case 2:
        z += 5;
}`,
      answer: 15,
      explanation: "Outer `case 1` invokes inner switch (`y == 2` adds 10). Because outer `case 1` has no `break`, execution falls into outer `case 2` (`z = 15`)."
    },
    {
      id: "c-s6-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Constant Expressions in C99",
      syllabusTopic: "const int vs Integer Constant",
      question: "In strict standard C99 (not C++), which `case` labels compile WITHOUT error?",
      options: [
        "`case '0' + 1:`",
        "`enum Mode { M1 = 1 };` followed by `case M1:`",
        "`const int K = 5;` followed by `case K:`",
        "`case (1 << 3):`"
      ],
      answer: [0, 1, 3],
      explanation: "In C99, a `const`-qualified variable `K` is NOT a compile-time constant expression and causes a compilation error in `case K:` (unlike `#define` or `enum`)."
    }
  ],

  // =========================================================================
  // SET 7 EXTRA (q6..q20): for, while & do-while Loop Tracing
  // =========================================================================
  6: [
    {
      id: "c-s7-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Post-Loop Counter",
      syllabusTopic: "Multiplicative for Termination",
      question: "What value is printed for `i`?",
      code: `int i;
for (i = 1; i <= 20; i *= 2);
printf("%d", i);`,
      answer: 32,
      explanation: "`i` doubles: 1 -> 2 -> 4 -> 8 -> 16 -> 32. When `i = 32`, `32 <= 20` fails and the loop exits, printing `32`."
    },
    {
      id: "c-s7-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE continue Difference",
      syllabusTopic: "while vs for Update Skip",
      question: "What happens when the following `while` loop executes?",
      code: `int i = 0;
while (i < 5) {
    if (i == 2) continue;
    printf("%d", i);
    i++;
}`,
      options: [
        "Prints 0134 and terminates",
        "Prints 01234 and terminates",
        "Prints 01 and enters an infinite loop",
        "Prints 012 and terminates"
      ],
      answer: 2,
      explanation: "In a `while` loop, `continue` jumps straight to the condition test, skipping `i++` at the end of the body. At `i == 2`, `i` never changes again."
    },
    {
      id: "c-s7-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE do-while Trace",
      syllabusTopic: "Exit Condition Trace",
      question: "What is `s` after the loop terminates?",
      code: `int s = 0, i = 10;
do {
    s += i;
    i -= 3;
} while (i > 0);`,
      answer: 22,
      explanation: "Iter 1: s=10, i=7; Iter 2: s=17, i=4; Iter 3: s=21, i=1; Iter 4: s=22, i=-2 (`-2 > 0` false). Final `s = 22`."
    },
    {
      id: "c-s7-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Loop Control Semantics",
      syllabusTopic: "break, continue & Empty Condition",
      question: "Which statements about C99 iteration constructs are TRUE?",
      options: [
        "`break` exits only the innermost enclosing loop or switch statement",
        "`continue` inside `for (init; cond; inc)` jumps to `inc` before evaluating `cond`",
        "A `do-while` loop body always executes at least once",
        "In `for (;;) {}`, the omitted condition defaults to `0` (false)"
      ],
      answer: [0, 1, 2],
      explanation: "An omitted `for` condition expression is implicitly treated as nonzero (`1`, true), creating an infinite loop unless exited via `break`/`return`/`goto`."
    },
    {
      id: "c-s7-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Postfix Decrement Condition",
      syllabusTopic: "while (n--) Final Value",
      question: "What does `printf(\"%d %d\", c, n);` output?",
      code: `int n = 5, c = 0;
while (n--) {
    c++;
}`,
      options: ["5 0", "5 -1", "4 0", "6 -1"],
      answer: 1,
      explanation: "Loop enters for `n = 5, 4, 3, 2, 1` (`c = 5`). On the failing test `0--` yields `0` (false) AND decrements `n` to `-1`!"
    },
    {
      id: "c-s7-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Fibonacci Comma Loop",
      syllabusTopic: "for Header Comma State",
      question: "What integer is printed for `y`?",
      code: `int x = 1, y = 1;
for (; y < 100; y += x, x = y - x);
printf("%d", y);`,
      answer: 144,
      explanation: "Comma updates `(x, y)` through Fibonacci pairs: `(1,1)->(1,2)->(2,3)->(3,5)->(5,8)->(8,13)->(13,21)->(21,34)->(34,55)->(55,89)->(89,144)`. Since `144 >= 100`, loop exits printing `144`."
    },
    {
      id: "c-s7-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Early Loop Break",
      syllabusTopic: "for Step + break",
      question: "How many `'#'` characters are printed?",
      code: `for (int i = 0; i < 10; i += 2) {
    putchar('#');
    if (i == 4) break;
}`,
      options: ["2", "3", "4", "5"],
      answer: 1,
      explanation: "Prints `#` at `i = 0`, `i = 2`, and `i = 4` (before `break`), giving `3`."
    },
    {
      id: "c-s7-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE for Execution Sequence",
      syllabusTopic: "printf Inside for Clauses",
      question: "What exact string is printed?",
      code: `int i = 0;
for (printf("A"); i < 2 && printf("B"); i++, printf("C")) {
    printf("D");
}`,
      options: ["ABDCBDC", "ABDCBDCB", "ABCDABC", "ABDBCDB"],
      answer: 0,
      explanation: "`A` runs once; i=0 -> `B`, `D`, `C`; i=1 -> `B`, `D`, `C`; i=2 fails `i < 2` so `&&` short-circuits `printf(\"B\")`! Total: `ABDCBDC`."
    },
    {
      id: "c-s7-q14",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Two-Pointer Meet",
      syllabusTopic: "Dual Variable Loop",
      question: "What value is printed for `a`?",
      code: `int a = 1, b = 10;
for (; a < b; a++, b--) { }
printf("%d", a);`,
      answer: 6,
      explanation: "Pairs `(a,b)` step `(1,10)->(2,9)->(3,8)->(4,7)->(5,6)->(6,5)`. At `a=6, b=5`, `a < b` fails and `a` prints `6`."
    },
    {
      id: "c-s7-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 for Header Syntax",
      syllabusTopic: "Init Declarations in for",
      question: "Which `for` loop headers are syntactically VALID in C99?",
      options: [
        "`for (int i = 0, j = 10; i < j; i++, j--) {}`",
        "`for (;;);`",
        "`for (int i = 0; float j = 1.0f; i < 5; i++) {}`",
        "`for ( ; 0 ; ) {}`"
      ],
      answer: [0, 1, 3],
      explanation: "Multiple declarators in `for` init must share the same base type (`int i = 0, j = 10`). Mixing `int` and `float` with a semicolon creates 4 clauses instead of 3 and fails compilation."
    },
    {
      id: "c-s7-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Recurrence Growth Loop",
      syllabusTopic: "Iteration Count Trace",
      question: "What integer is printed for `c`?",
      code: `int x = 1, c = 0;
while (x < 1000) {
    x = x * 3 + 1;
    c++;
}
printf("%d", c);`,
      answer: 6,
      explanation: "`x` goes 1 -> 4 (c=1) -> 13 (c=2) -> 40 (c=3) -> 121 (c=4) -> 364 (c=5) -> 1093 (c=6). Since `1093 >= 1000`, `c = 6`."
    },
    {
      id: "c-s7-q17",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Standard C Macro Idiom",
      syllabusTopic: "Why do { ... } while (0)",
      question: "Why are multi-statement C macros routinely wrapped in `do { ... } while (0)`?",
      options: [
        "To allocate macro variables on the heap",
        "To let the macro absorb a trailing semicolon safely inside `if ... else` statements",
        "To execute the macro body twice before testing",
        "To bypass C99 scope rules"
      ],
      answer: 1,
      explanation: "Wrapping in `{ ... }` alone causes a syntax error if followed by `;` before an `else`. `do { ... } while (0)` consumes the semicolon cleanly as one single statement."
    },
    {
      id: "c-s7-q18",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Modulo Continue Loop",
      syllabusTopic: "Signed Modulo Filter",
      question: "What value is stored in `count`?",
      code: `int count = 0;
for (int i = -3; i <= 3; i++) {
    if (i % 2) continue;
    count++;
}`,
      answer: 3,
      explanation: "Values in `[-3, 3]` with `i % 2 == 0` are `-2`, `0`, and `2` (`(-3)%2 = -1`, which is truthy and triggers `continue`). Count is `3`."
    },
    {
      id: "c-s7-q19",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Nested Loop Exit",
      syllabusTopic: "goto Multi-Loop Exit",
      question: "Which control statement can directly jump out of 3 nested `for` loops in a single step without extra flag variables in C99?",
      options: ["break;", "continue;", "goto label;", "switch exit;"],
      answer: 2,
      explanation: "`break` exits only the innermost loop; `goto label;` exits directly to an outer label within the same function."
    },
    {
      id: "c-s7-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Loop State Verification",
      syllabusTopic: "Postcondition Analysis",
      question: "Consider `int x = 1, k = 0; while (x <= 5) { x *= 2; k++; }`. Which statements hold after loop termination?",
      options: [
        "`k == 3`",
        "`x == 8`",
        "The loop tests the condition `x <= 5` exactly 4 times",
        "`x == 4`"
      ],
      answer: [0, 1, 2],
      explanation: "Body runs for `x = 1 -> 2` (k=1), `2 -> 4` (k=2), `4 -> 8` (k=3). The failing 4th check `8 <= 5` terminates the loop with `k = 3, x = 8`."
    }
  ],

  // =========================================================================
  // SET 8 EXTRA (q6..q20): Nested Loops & Step Complexity in C
  // =========================================================================
  7: [
    {
      id: "c-s8-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Triangular Sum",
      syllabusTopic: "Dependent Inner Loop",
      question: "What value is stored in `count`?",
      code: `int count = 0;
for (int i = 1; i <= 10; i++)
    for (int j = 1; j <= i; j++)
        count++;`,
      answer: 55,
      explanation: "Sum `1 + 2 + ... + 10 = 10 * 11 / 2 = 55`."
    },
    {
      id: "c-s8-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Classic Harmonic Loop",
      syllabusTopic: "Step Size j += i",
      question: "What is the exact tight time complexity of this C snippet in terms of `n`?",
      code: `for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j += i)
        count++;`,
      options: ["Theta(n)", "Theta(n log n)", "Theta(n^2)", "Theta(n sqrt(n))"],
      answer: 1,
      explanation: "Inner loop executes `floor(n/i)` times for each `i`. Summing `n(1 + 1/2 + ... + 1/n) = n * H_n = Theta(n log n)`."
    },
    {
      id: "c-s8-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Geometric Outer Linear Inner",
      syllabusTopic: "Exact Trip Count",
      question: "What is `c` after executing the following nested loop?",
      code: `int c = 0;
for (int i = 1; i <= 8; i *= 2)
    for (int j = 0; j < i; j++)
        c++;`,
      answer: 15,
      explanation: "`i` takes values `1, 2, 4, 8`. Total increments = `1 + 2 + 4 + 8 = 15`."
    },
    {
      id: "c-s8-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Theta(n) Nested Loops",
      syllabusTopic: "Geometric Series Bounding",
      question: "Which of the following nested loops have tight time complexity **Theta(n)**?",
      options: [
        "`for (i = n; i >= 1; i /= 2) for (j = 0; j < i; j++) c++;`",
        "`for (i = 1; i <= n; i *= 2) for (j = 0; j < i; j++) c++;`",
        "`for (i = 1; i <= n; i++) for (j = 1; j <= n; j *= 2) c++;`",
        "`for (i = 1; i * i <= n; i++) c++;`"
      ],
      answer: [0, 1],
      explanation: "Options 1 and 2 sum geometric progressions bounded by `2n = Theta(n)`. Option 3 is `Theta(n log n)` and option 4 is `Theta(sqrt(n))`."
    },
    {
      id: "c-s8-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Triple Nested Loop",
      syllabusTopic: "Logarithmic Innermost Loop",
      question: "What is the time complexity of the following loop nest?",
      code: `for (int i = n / 2; i <= n; i++)
    for (int j = 1; j <= n / 2; j++)
        for (int k = 1; k <= n; k *= 2)
            c++;`,
      options: ["Theta(n^2)", "Theta(n^2 log n)", "Theta(n^3)", "Theta(n log^2 n)"],
      answer: 1,
      explanation: "Outer runs ~`n/2`, middle runs `n/2`, innermost runs `Theta(log n)` independently -> `Theta(n^2 log n)`."
    },
    {
      id: "c-s8-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Combinatorial Loop",
      syllabusTopic: "Ordered Triples Sum",
      question: "What is printed by `c`?",
      code: `int c = 0;
for (int i = 1; i <= 5; i++)
    for (int j = i; j <= 5; j++)
        for (int k = j; k <= 5; k++)
            c++;
printf("%d", c);`,
      answer: 35,
      explanation: "Number of non-decreasing triples `1 <= i <= j <= k <= 5` is `C(5 + 3 - 1, 3) = C(7, 3) = 35`."
    },
    {
      id: "c-s8-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Cumulative Sum Bound",
      syllabusTopic: "Square-Root Complexity",
      question: "What is the time complexity of `int i = 1, s = 1; while (s <= n) { i++; s += i; }`?",
      options: ["Theta(log n)", "Theta(sqrt(n))", "Theta(n)", "Theta(n log n)"],
      answer: 1,
      explanation: "After `k` steps, `s = 1 + 2 + ... + (k+1) approx k^2 / 2`. Stopping when `s > n` gives `k = Theta(sqrt(n))`."
    },
    {
      id: "c-s8-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Sequential Blocks",
      syllabusTopic: "Sum Rule Asymptotics",
      question: "A function executes `for (i = 0; i < n; i++)` followed sequentially (not nested) by `for (j = 0; j < n * n; j++)`. Its overall complexity is:",
      options: ["Theta(n)", "Theta(n^2)", "Theta(n^3)", "Theta(n^2 log n)"],
      answer: 1,
      explanation: "Sequential loops add: `Theta(n) + Theta(n^2) = Theta(n^2)`."
    },
    {
      id: "c-s8-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Divisor Grid Count",
      syllabusTopic: "Product Threshold Counting",
      question: "What integer is printed for `c`?",
      code: `int c = 0;
for (int i = 1; i <= 10; i++)
    for (int j = 1; j <= 10; j++)
        if (i * j <= 10) c++;
printf("%d", c);`,
      answer: 27,
      explanation: "For each `i`, valid `j` counts equal `floor(10 / i)`: `10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27`."
    },
    {
      id: "c-s8-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Complexity Matching",
      syllabusTopic: "Asymptotic Identities",
      question: "Which loop-to-complexity pairings are CORRECT?",
      options: [
        "`for (i = 2; i <= n; i = i * i)` -> `Theta(log log n)`",
        "`for (i = 1; i * i <= n; i++) for (j = 1; j <= i; j++)` -> `Theta(n)`",
        "`for (i = 1; i <= n; i++) for (j = 1; j <= i * i; j++)` -> `Theta(n^3)`",
        "`for (i = 1; i <= n; i += 2)` -> `Theta(log n)`"
      ],
      answer: [0, 1, 2],
      explanation: "`i += 2` reduces iterations only by constant factor `1/2`, so it is `Theta(n)`, not `Theta(log n)`. The other three are exact (`2^(2^k)`, `sum_{1}^{sqrt n} i = Theta(n)`, and `sum i^2 = Theta(n^3)`)."
    },
    {
      id: "c-s8-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Two-Pointer Scan",
      syllabusTopic: "Monotone Condition While",
      question: "Assume `i` and `j` start at `0` and each iteration increments EITHER `i++` OR `j++` (never neither). What is the worst-case runtime of `while (i < n && j < n)`?",
      options: ["Theta(log n)", "Theta(n)", "Theta(n log n)", "Theta(n^2)"],
      answer: 1,
      explanation: "`i + j` strictly increases by at least 1 per step and cannot exceed `2n` while both remain `< n`, bounding steps to `< 2n = Theta(n)`."
    },
    {
      id: "c-s8-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Rectangular Loop",
      syllabusTopic: "Independent Bounds",
      question: "What is `s` after `int s = 0; for (int i = 1; i < 10; i += 2) for (int j = 0; j < 4; j++) s++;`?",
      answer: 20,
      explanation: "Outer loop runs 5 times (`i = 1, 3, 5, 7, 9`), inner runs 4 times each -> `5 * 4 = 20`."
    },
    {
      id: "c-s8-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Sieve Complexity",
      syllabusTopic: "Prime Harmonic Sum",
      question: "When marking multiples only when `p` is prime (`for (p = 2; p <= n; p++) if (prime[p]) for (m = 2*p; m <= n; m += p)`), total inner operations are:",
      options: ["Theta(n)", "Theta(n log log n)", "Theta(n log n)", "Theta(n^2)"],
      answer: 1,
      explanation: "By Mertens' theorem, the sum of reciprocals of primes up to `n` is `Theta(log log n)`, giving `Theta(n log log n)` total steps."
    },
    {
      id: "c-s8-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Mixed Log Inner Loop",
      syllabusTopic: "Exact Count Trace",
      question: "What integer is printed for `c`?",
      code: `int c = 0;
for (int i = 1; i <= 16; i++)
    for (int j = 1; j <= i; j *= 2)
        c++;
printf("%d", c);`,
      answer: 54,
      explanation: "Inner counts `floor(log2(i)) + 1`: i=1 (1), i=2..3 (2*2=4), i=4..7 (4*3=12), i=8..15 (8*4=32), i=16 (5). Total = `1 + 4 + 12 + 32 + 5 = 54`."
    },
    {
      id: "c-s8-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Loop Performance",
      syllabusTopic: "Interchange & Invariant Hoisting",
      question: "Which statements regarding nested C loops over a `1000 x 1000` matrix `A` are TRUE?",
      options: [
        "Interchanging `i` and `j` preserves total iteration count (`10^6`) while changing spatial cache locality",
        "Hoisting an invariant computation out of an inner loop reduces constant work without altering asymptotic order if `O(1)`",
        "Traversing `A[i][j]` row-by-row (`j` in inner loop) yields better cache hit rate than column-by-column in C",
        "Doubling step size (`i += 2`) reduces `Theta(n)` complexity down to `Theta(log n)`"
      ],
      answer: [0, 1, 2],
      explanation: "C arrays are row-major, so `A[i][j]` with `j` inner is cache-friendly. Changing step from 1 to 2 only halves steps (still `Theta(n)`)."
    }
  ],

  // =========================================================================
  // SET 9 EXTRA (q6..q20): Functions & Call-by-Value vs Pointer Arguments
  // =========================================================================
  8: [
    {
      id: "c-s9-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Classic Pointer Parameter",
      syllabusTopic: "Reassigning Local Pointer Copy",
      question: "What integer is printed by `main()`?",
      code: `void f(int *p, int *q) {
    p = q;
    *p = 20;
}
int main() {
    int a = 5, b = 10;
    f(&a, &b);
    printf("%d", a + b);
    return 0;
}`,
      answer: 25,
      explanation: "`p = q` only modifies the local parameter `p` to hold `&b`; then `*p = 20` mutates `b` to `20` while `a` stays `5`. `5 + 20 = 25`."
    },
    {
      id: "c-s9-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Value vs Pointer Mix",
      syllabusTopic: "Partial Mutation",
      question: "What does `main()` print?",
      code: `void mix(int *x, int y) {
    int t = *x;
    *x = y;
    y = t;
}
int main() {
    int a = 1, b = 2;
    mix(&a, b);
    printf("%d %d", a, b);
}`,
      options: ["2 1", "1 2", "2 2", "1 1"],
      answer: 2,
      explanation: "`*x = y` writes `2` into `a`, whereas `y = t` only alters the value parameter `y`, leaving `b` equal to `2`."
    },
    {
      id: "c-s9-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Pointer Aliasing Trap",
      syllabusTopic: "Same Address Passed Twice",
      question: "What value does `a` have after `jumble(&a, &a)`?",
      code: `void jumble(int *x, int *y) {
    *x = 2 * (*x) + *y;
    *y = *x - *y;
}
int main() {
    int a = 5;
    jumble(&a, &a);
    printf("%d", a);
}`,
      answer: 0,
      explanation: "`x` and `y` both alias `a`! First `*x = 2*5 + 5 = 15` (`a` is 15). Then `*y = *x - *y` reads `15 - 15 = 0` into `a`!"
    },
    {
      id: "c-s9-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Prototype Rules",
      syllabusTopic: "Parameter Types & Return Constraints",
      question: "Which statements about functions in standard C99 are TRUE?",
      options: [
        "`void f(int a[])` and `void f(int *a)` declare the exact same parameter type",
        "Omitting the return type in a function definition (implicit `int`) is disallowed in C99",
        "Calling a prototyped function with fewer arguments than declared parameters is a compile error",
        "A function in C can return a local array directly by value with signature `int[5] f(void)`"
      ],
      answer: [0, 1, 2],
      explanation: "Array parameters adjust to pointers, C99 banned implicit `int`, and prototypes enforce argument counts. Functions cannot return arrays directly (they return pointers or structs)."
    },
    {
      id: "c-s9-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer Copy Mutation",
      syllabusTopic: "Attempting Caller Ptr Update",
      question: "What does `printf(\"%d\", ptr == NULL);` output?",
      code: `void setPtr(int *p) {
    static int x = 42;
    p = &x;
}
int main() {
    int *ptr = NULL;
    setPtr(ptr);
    printf("%d", ptr == NULL);
}`,
      options: ["0", "1", "42", "Segmentation fault"],
      answer: 1,
      explanation: "`ptr` is passed by value, so `p = &x` updates only local parameter `p`. Caller's `ptr` remains `NULL`, so `ptr == NULL` is `1`."
    },
    {
      id: "c-s9-q11",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Nested Function Calls",
      syllabusTopic: "Composition Trace",
      question: "Given `int g(int x) { return x * 2; }` and `int h(int y) { return g(y + 1) + 3; }`, what is `h(h(2))`?",
      answer: 23,
      explanation: "`h(2) = g(3) + 3 = 6 + 3 = 9`. Then `h(9) = g(10) + 3 = 20 + 3 = 23`."
    },
    {
      id: "c-s9-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Parameter Passing Modes",
      syllabusTopic: "Call-by-Reference vs Call-by-Value",
      question: "For `void p(int x, int y) { x += 5; y += x; }`, if `a = 10` and `p(a, a)` is called under **Call-by-Reference** (unlike C's call-by-value), what is the final value of `a`?",
      options: ["10", "15", "25", "30"],
      answer: 3,
      explanation: "Under call-by-reference, `x` and `y` both alias `a`: `x += 5` updates `a = 15`, then `y += x` computes `a = 15 + 15 = 30`."
    },
    {
      id: "c-s9-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Default Argument Promotions",
      syllabusTopic: "Variadic float Promotion",
      question: "When calling `printf(\"%f\", fl)` where `float fl = 2.5f;`, what type is actually pushed/passed to `printf`?",
      options: ["float", "double", "long double", "void *"],
      answer: 1,
      explanation: "Under C's default argument promotions for variadic `...` arguments, `float` automatically promotes to `double` and `char`/`short` promote to `int`."
    },
    {
      id: "c-s9-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Cumulative Pointer Calls",
      syllabusTopic: "Sequential Side Effects",
      question: "What is `r1 + r2 + x` at the end?",
      code: `int add(int *a, int b) {
    *a += b;
    return *a;
}
int main() {
    int x = 3, y = 4;
    int r1 = add(&x, y);
    int r2 = add(&x, r1);
    printf("%d", r1 + r2 + x);
}`,
      answer: 35,
      explanation: "First call sets `x = 7`, `r1 = 7`. Second call computes `x = 7 + 7 = 14`, `r2 = 14`. Total `7 + 14 + 14 = 35`."
    },
    {
      id: "c-s9-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Mutating Caller Pointer",
      syllabusTopic: "Function Signatures",
      question: "Assuming `int *ptr = NULL;`, which designs let helper `f` make `ptr` point to a valid heap integer?",
      options: [
        "`void f(int **p) { *p = malloc(sizeof(int)); }` called as `f(&ptr);`",
        "`int *f(void) { return malloc(sizeof(int)); }` called as `ptr = f();`",
        "`void f(int *p) { p = malloc(sizeof(int)); }` called as `f(ptr);`",
        "`void f(const int *p) { p = malloc(sizeof(int)); }` called as `f(ptr);`"
      ],
      answer: [0, 1],
      explanation: "To change the caller's pointer variable itself in C, either pass `&ptr` to an `int **` parameter or return the new `int *` and assign it."
    },
    {
      id: "c-s9-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Recursive main in C",
      syllabusTopic: "Calling main()",
      question: "In standard C99 (unlike C++), what happens if `main()` calls `main()` cleanly with a base-case termination counter?",
      options: [
        "Compile-time error: main cannot be called",
        "Legal recursion that works identically to other functions",
        "Linker error: duplicate main symbol",
        "Undefined behavior even with a base case"
      ],
      answer: 1,
      explanation: "In C (but NOT C++), `main` is a normal callable function with recursion permitted as long as termination prevents stack overflow."
    },
    {
      id: "c-s9-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Iconic Double-Pointer Aliasing",
      syllabusTopic: "Value + Single Ptr + Double Ptr",
      question: "What integer is returned by `f(c, b, a)` below?",
      code: `int f(int x, int *py, int **ppz) {
    int y, z;
    **ppz += 1; z = **ppz;
    *py += 2;   y = *py;
    x += 3;
    return x + y + z;
}
int main() {
    int c = 5, *b = &c, **a = &b;
    printf("%d", f(c, b, a));
}`,
      answer: 22,
      explanation: "`*py` and `**ppz` both alias `c`. `**ppz += 1` sets `c = 6, z = 6`. `*py += 2` sets `c = 8, y = 8`. Local `x` becomes `5 + 3 = 8`. Sum = `8 + 8 + 6 = 22`."
    },
    {
      id: "c-s9-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE void Return Rules",
      syllabusTopic: "Early Exit in void Function",
      question: "Which `return` usage is INVALID inside `void foo(int x)`?",
      options: [
        "`return;`",
        "`if (x < 0) return;`",
        "`return 0;`",
        "Reaching the closing `}` without any `return` statement"
      ],
      answer: 2,
      explanation: "Returning a value expression (`return 0;`) from a `void` function is a constraint violation in C99."
    },
    {
      id: "c-s9-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Pure Function Evaluation",
      syllabusTopic: "Call Composition",
      question: "Given `int sq(int n) { return n * n; }`, evaluate `sq(sq(2) + 1) - sq(3)`.",
      answer: 16,
      explanation: "`sq(2) = 4`, `sq(4 + 1) = sq(5) = 25`, `sq(3) = 9`, `25 - 9 = 16`."
    },
    {
      id: "c-s9-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C Function Capabilities",
      syllabusTopic: "Variadics, Structs & Defaults",
      question: "Which features are supported in standard C99?",
      options: [
        "Variable argument lists via `<stdarg.h>` (`va_start`, `va_arg`, `va_end`)",
        "Functions returning a `struct` directly by value",
        "Default parameter values such as `void f(int x = 10)`",
        "Function pointers passed as callback arguments to another function"
      ],
      answer: [0, 1, 3],
      explanation: "Default argument values (`int x = 10`) are a C++ feature, invalid in C. Variadic functions, returning structs by value, and function pointers are core C99 features."
    }
  ],

  // =========================================================================
  // SET 10 EXTRA (q6..q20): Scope Rules, Shadowing & Lexical Binding
  // =========================================================================
  9: [
    {
      id: "c-s10-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Lexical Scope",
      syllabusTopic: "Global Mutation + Shadow Print",
      question: "What integer is printed by `main()`?",
      code: `int x = 10;
void g() { x += 5; }
int f() {
    int x = 20;
    g();
    return x;
}
int main() {
    int a = f();
    printf("%d", a + x);
}`,
      answer: 35,
      explanation: "Under C's static scoping, `g()` modifies global `x` (`10 -> 15`), while `f()` returns its shadowed local `x` (`20`). Thus `a + x = 20 + 15 = 35`."
    },
    {
      id: "c-s10-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Static vs Dynamic Scoping",
      syllabusTopic: "Call-Stack Lookup Contrast",
      question: "What pair `(static_output, dynamic_output)` would this program produce under Static (Lexical) Scoping vs Dynamic Scoping?",
      code: `int a = 5;
void p() { printf("%d", a); }
void q() { int a = 12; p(); }
int main() { q(); }`,
      options: ["(5, 5)", "(5, 12)", "(12, 5)", "(12, 12)"],
      answer: 1,
      explanation: "Lexical scope resolves `a` inside `p()` to global `5`. Dynamic scope walks callers on the runtime stack and binds `a` to `q()`'s local `12`."
    },
    {
      id: "c-s10-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Multi-Level Block Shadowing",
      syllabusTopic: "Nested Shadow Blocks",
      question: "What value is printed by `main()`?",
      code: `int main() {
    int x = 1, s = 0;
    {
        int x = 2;
        {
            x += 3;
            { int x = 4; x += 5; }
            x += 1;
        }
        s = (x += 10);
    }
    printf("%d", s + x);
    return 0;
}`,
      answer: 17,
      explanation: "Middle `x` starts at `2`, becomes `5`, innermost `x=4->9` dies, middle `x` becomes `6`, then `16`, saved to `s = 16`. Outer `x` stayed `1`, so `s + x = 17`."
    },
    {
      id: "c-s10-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Scope Quirks",
      syllabusTopic: "Declarator Visibility & Lifetime",
      question: "Which statements about C99 scope rules are TRUE?",
      options: [
        "A loop variable `for (int i = 0; ...)` goes out of scope immediately after the loop ends",
        "`int x = x;` at block scope invokes UB on local `x` rather than reading an outer global `x`",
        "`static` inside a function block changes the variable's storage duration to static while keeping block scope",
        "`static` inside a function makes the variable visible globally to other functions"
      ],
      answer: [0, 1, 2],
      explanation: "Inside a function, `static` preserves block scope (invisible outside that block) while making lifetime persist across calls. `x` enters scope at its declarator before its initializer."
    },
    {
      id: "c-s10-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE C99 for-Body Shadowing",
      syllabusTopic: "Inner Block Shadowing Header",
      question: "In C99, what happens when running `for (int i = 0; i < 3; i++) { int i = 10; printf(\"%d \", i); }`?",
      options: [
        "Compilation error: redeclaration of `i`",
        "Infinite loop printing `10 10 ...`",
        "Prints `10 10 10` and terminates cleanly",
        "Prints `0 1 2`"
      ],
      answer: 2,
      explanation: "In C99, the loop header (`int i = 0`) and loop body (`{ int i = 10; }`) occupy nested scopes! Body `i` shadows header `i` without stopping `i++` on header `i`, outputting `10 10 10`."
    },
    {
      id: "c-s10-q11",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Default Zero Initialization",
      syllabusTopic: "File-Scope Uninitialized Variable",
      question: "What does `main()` print (`g` is uninitialized global)?",
      code: `int g;
int main() {
    int a = 5;
    printf("%d", g + a);
    return 0;
}`,
      answer: 5,
      explanation: "Global variables (static storage duration) are zero-initialized to `0` before `main()` starts, so `0 + 5 = 5`."
    },
    {
      id: "c-s10-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Lexical Immunity",
      syllabusTopic: "Local Main Shadowing Global",
      question: "What does `int x = 5; int f() { return x; } int main() { int x = 99; printf(\"%d\", f()); }` print?",
      options: ["5", "99", "0", "Garbage"],
      answer: 0,
      explanation: "`f()` sees only the file-scope `x = 5`, completely unaffected by `main()`'s local `x = 99`."
    },
    {
      id: "c-s10-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE C99 Scope Categories",
      syllabusTopic: "Label Scope",
      question: "Which entity in C99 has **function scope** (visible anywhere within its enclosing function, even before its line of definition)?",
      options: [
        "Local automatic variables",
        "`goto` target labels",
        "`for` loop counters",
        "Function parameters"
      ],
      answer: 1,
      explanation: "Only `goto` labels have function scope in C. Automatic variables and loop variables have block scope."
    },
    {
      id: "c-s10-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Parameter Shadowing",
      syllabusTopic: "Function Parameter Hides Global",
      question: "What integer is printed by `printf(\"%d\", r + a);`?",
      code: `int a = 7;
int f(int a) {
    a += 3;
    return a;
}
int main() {
    int r = f(a);
    printf("%d", r + a);
}`,
      answer: 17,
      explanation: "Parameter `a` shadows global `a`: `f(7)` increments its parameter to `10` and returns `10`. Global `a` remains `7`, so `10 + 7 = 17`."
    },
    {
      id: "c-s10-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Linkage vs Scope",
      syllabusTopic: "External, Internal, None",
      question: "Which statements accurately describe **linkage** in C99?",
      options: [
        "`static` on a file-scope variable gives it internal linkage (visible only in that `.c` file)",
        "A normal non-`static` function at file scope has external linkage by default",
        "`static` inside a function body gives the variable internal linkage",
        "Block-scope variables without `extern` have no linkage"
      ],
      answer: [0, 1, 3],
      explanation: "Block-scope `static` variables have **no linkage** (cannot be linked by name from elsewhere); file-scope `static` gives internal linkage."
    },
    {
      id: "c-s10-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Pointer Through Shadow",
      syllabusTopic: "Pointer Accessing Shadowed Variable",
      question: "What value does `a` have at `printf`?",
      code: `int main() {
    int a = 10;
    int *p = &a;
    {
        int a = 25;
        *p += a;
    }
    printf("%d", a);
    return 0;
}`,
      answer: 35,
      explanation: "Even though inner `int a = 25` shadows the name `a`, `*p` still points directly to outer `a`'s address, updating outer `a` to `10 + 25 = 35`."
    },
    {
      id: "c-s10-q17",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Self-Initialization UB",
      syllabusTopic: "Declarator Scope Start",
      question: "Given a global `int x = 100;`, what does `int main() { int x = x; printf(\"%d\", x); }` do in C99?",
      options: [
        "Always prints 100",
        "Always prints 0",
        "Reads uninitialized local `x` (Undefined Behavior / garbage)",
        "Compilation error"
      ],
      answer: 2,
      explanation: "In C, the name `x` enters block scope right after `int x` before `= x`, so `x = x` reads the uninitialized local variable itself!"
    },
    {
      id: "c-s10-q18",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Global vs Local Helper",
      syllabusTopic: "Lexical Global Update",
      question: "What is printed by `getG() + n` in `main()`?",
      code: `int n = 4;
void inc() { n *= 2; }
int getG() { return n; }
int main() {
    int n = 3;
    inc();
    n++;
    inc();
    printf("%d", getG() + n);
}`,
      answer: 20,
      explanation: "Both `inc()` calls double global `n`: `4 -> 8 -> 16`. `main()` increments its local `n`: `3 -> 4`. `getG() + n = 16 + 4 = 20`."
    },
    {
      id: "c-s10-q19",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Tentative Definitions",
      syllabusTopic: "File-Scope Repeated Declarations",
      question: "In C99, compiling `int x; int x; int x = 5;` at file scope (outside any function) results in:",
      options: [
        "Compilation error: redefinition of `x`",
        "Linker error: multiple definitions of `x`",
        "Valid C: tentative declarations merge into the single definition `x = 5`",
        "Three distinct copies of `x`"
      ],
      answer: 2,
      explanation: "C allows uninitialized file-scope declarations (`int x;`) as *tentative definitions*, which collapse cleanly when one initialized definition (`int x = 5;`) is provided."
    },
    {
      id: "c-s10-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Preprocessor vs C Scopes",
      syllabusTopic: "Four Standard Scope Kinds",
      question: "Which statements accurately characterize C99's four scope kinds (`function`, `file`, `block`, `function prototype`)?",
      options: [
        "`goto` labels obey function scope",
        "Parameter names in a standalone prototype `int add(int a, int b);` obey function prototype scope",
        "Top-level declarations outside all functions obey file scope",
        "`#define PI 3` placed inside `{ ... }` obeys block scope and vanishes at `}`"
      ],
      answer: [0, 1, 2],
      explanation: "Preprocessor macros (`#define`) operate purely on text tokens and ignore C `{ }` block scopes; `#undef` is needed to undefine them."
    }
  ]
};
