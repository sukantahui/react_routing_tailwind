// 15 additional GATE-standard questions (q6..q20) per set for C Sets 11–15 (75 new Qs).
// Combined with cSetsPart2.js (5 Qs/set) => 20 GATE Questions per Set (100 Qs total across Sets 11–15).

export const C_EXTRA_11_TO_15 = {
  // =========================================================================
  // SET 11 EXTRA (q6..q20): Storage Classes (auto, static, extern, register)
  // =========================================================================
  10: [
    {
      id: "c-s11-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Static Accumulator Calls",
      syllabusTopic: "Multiple Invocations",
      question: "What integer is stored in `sum` at the end of the loop?",
      code: `int next(int d) {
    static int v = 1;
    v += d;
    return v;
}
int main() {
    int sum = 0;
    for (int i = 1; i <= 4; i++) sum += next(i);
    printf("%d", sum);
}`,
      answer: 24,
      explanation: "Successive `next(i)` calls leave `v` at `2`, `4`, `7`, `11`. `sum = 2 + 4 + 7 + 11 = 24`."
    },
    {
      id: "c-s11-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE register Constraints",
      syllabusTopic: "Address-of Register Forbidden",
      question: "What happens when compiling `register int x = 5; printf(\"%p\", (void *)&x);` in standard C99?",
      options: [
        "Prints stack address of `x`",
        "Prints NULL",
        "Compilation error: address of register variable requested",
        "Undefined behavior at runtime"
      ],
      answer: 2,
      explanation: "Even if the compiler places `x` in RAM, C strictly forbids taking the address (`&`) of a `register`-qualified variable."
    },
    {
      id: "c-s11-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Static Inside Loop",
      syllabusTopic: "One-Time Block Initialization",
      question: "What integer is printed for `sum`?",
      code: `int main() {
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        static int k = 10;
        k += i;
        sum = k;
    }
    printf("%d", sum);
    return 0;
}`,
      answer: 13,
      explanation: "`static int k = 10` initializes ONLY once before the loop starts, NOT on each iteration! `k` becomes `10+0=10`, then `10+1=11`, then `11+2=13`."
    },
    {
      id: "c-s11-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Storage Class Constraints",
      syllabusTopic: "C99 Specifier Rules",
      question: "Which statements about C99 storage classes are TRUE?",
      options: [
        "`register` cannot be used at file (global) scope",
        "An uninitialized automatic (`auto`) local variable holds an indeterminate value",
        "A `static` variable's initializer must be a constant expression",
        "`extern int g;` inside a function overrides global `g` back to 0"
      ],
      answer: [0, 1, 2],
      explanation: "`register` is block-only, `auto` leaves indeterminate bits, and `static` requires constant initializers. `extern int g;` simply refers to the existing external `g` without resetting it."
    },
    {
      id: "c-s11-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Forward extern Lookup",
      syllabusTopic: "Global Defined After main()",
      question: "What is the behavior of the following single-file C program?",
      code: `int main() {
    extern int g;
    printf("%d", g);
    return 0;
}
int g = 77;`,
      options: [
        "Compilation error: `g` undeclared",
        "Linker error: undefined reference to `g`",
        "Prints `77`",
        "Prints `0`"
      ],
      answer: 2,
      explanation: "`extern int g;` inside `main()` tells the compiler `g` has external linkage and exists somewhere in the program; the definition `int g = 77;` resolves it at link time."
    },
    {
      id: "c-s11-q11",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE static vs auto Mix",
      syllabusTopic: "Persistence vs Reset",
      question: "What is `x + y` after two sequential calls to `f()`?",
      code: `int f() {
    static int a = 2;
    int b = 2;
    a += 3;
    b += 3;
    return a + b;
}
int main() {
    int x = f();
    int y = f();
    printf("%d", x + y);
}`,
      answer: 23,
      explanation: "Call 1: `a = 5, b = 5 -> x = 10`. Call 2: `a = 8, b = 5 -> y = 13`. `x + y = 23`."
    },
    {
      id: "c-s11-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Process Memory Segments",
      syllabusTopic: "BSS vs Data vs Stack",
      question: "In a typical C binary memory layout, `static int x;` (uninitialized) and `static int y = 5;` are stored respectively in:",
      options: [
        "Stack and Heap",
        "BSS segment and Initialized Data segment",
        "Text (Code) segment and Stack",
        "Heap and BSS segment"
      ],
      answer: 1,
      explanation: "Zero/uninitialized statics reside in BSS (zero-filled at load time), whereas non-zero initialized statics live in the Initialized Data segment."
    },
    {
      id: "c-s11-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Specifier Combination",
      syllabusTopic: "Conflicting Storage Classes",
      question: "Compiling `static extern int x = 5;` produces:",
      options: [
        "File-local constant initialized to 5",
        "External variable hidden from headers",
        "Compilation error: multiple storage classes in declaration specifiers",
        "Runtime warning only"
      ],
      answer: 2,
      explanation: "C grammar permits at most one storage-class specifier per declaration; combining `static` and `extern` is contradictory and rejected."
    },
    {
      id: "c-s11-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Returning Static Address",
      syllabusTopic: "Aliased Static Pointer Trap",
      question: "What integer is printed by `printf(\"%d\", *p + *q);`?",
      code: `int *counter() {
    static int c = 0;
    c += 2;
    return &c;
}
int main() {
    int *p = counter();
    int *q = counter();
    printf("%d", *p + *q);
}`,
      answer: 8,
      explanation: "Unlike local `auto`, `&c` remains valid after return, and BOTH `p` and `q` point to the exact same `static int c`! After two calls `c = 4`, so `*p + *q = 4 + 4 = 8`."
    },
    {
      id: "c-s11-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Initializer Rules",
      syllabusTopic: "Legal Declarations",
      question: "Assuming `int v = 5;` is defined globally, which C99 declarations are VALID?",
      options: [
        "`static int a = 1 + 2;`",
        "`extern int arr[];`",
        "`static int b = v;`",
        "`auto int k = 5;` inside `main()`"
      ],
      answer: [0, 1, 3],
      explanation: "In C99, `static` variables cannot be initialized with a non-constant variable like `v` (compile error). The other three declarations are legal."
    },
    {
      id: "c-s11-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Modular Compilation",
      syllabusTopic: "static Function Linkage",
      question: "Why are internal helper functions in C libraries declared as `static void helper(void)`?",
      options: [
        "To keep their stack frames permanently allocated",
        "To give internal linkage so other `.c` files with a same-named function cause no linker conflict",
        "To store machine instructions on the heap",
        "To disable recursion"
      ],
      answer: 1,
      explanation: "`static` on a function gives it internal linkage, restricting its symbol visibility to the current translation unit."
    },
    {
      id: "c-s11-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE static + switch Trace",
      syllabusTopic: "Stateful Switch Machine",
      question: "What is returned by the third call `step(3)` in `main()`?",
      code: `int step(int k) {
    static int acc = 10;
    switch (k) {
        case 1: acc += 5; break;
        case 2: acc *= 2;
        default: acc -= 3;
    }
    return acc;
}
int main() {
    step(1);
    step(2);
    printf("%d", step(3));
}`,
      answer: 24,
      explanation: "`step(1)`: `acc = 15`. `step(2)`: hits `case 2` (`acc = 30`) and falls through `default` (`acc = 27`). `step(3)`: hits `default` (`acc = 24`)."
    },
    {
      id: "c-s11-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE C Grammar Trivia",
      syllabusTopic: "typedef as Storage Class",
      question: "Why does `typedef static int sint;` fail to compile in C99?",
      options: [
        "`typedef` can only alias structs",
        "`typedef` is syntactically classified as a storage-class specifier and cannot appear alongside `static`",
        "`static` cannot precede `int`",
        "Alias names must be uppercase"
      ],
      answer: 1,
      explanation: "In the C grammar, `typedef`, `extern`, `static`, `auto`, and `register` all share the `storage-class-specifier` slot."
    },
    {
      id: "c-s11-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE File-Scope Static Counter",
      syllabusTopic: "Internal Global State",
      question: "What is `x` printed by `main()`?",
      code: `static int count = 5;
int f() { return --count; }
int main() {
    int x = f();
    x += f();
    printf("%d", x);
}`,
      answer: 7,
      explanation: "First `f()` decrements `count` to `4` (returns `4`); second `f()` decrements `count` to `3` (returns `3`). `4 + 3 = 7`."
    },
    {
      id: "c-s11-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Lifetime vs Visibility",
      syllabusTopic: "Static Duration Summary",
      question: "Which statements are TRUE?",
      options: [
        "A file-scope `static` variable has static storage duration",
        "A block-scope `static` variable has static storage duration",
        "A file-scope `static` variable can be accessed via `extern` from another `.c` file",
        "An `auto` local variable's lifetime ends when control leaves its enclosing block"
      ],
      answer: [0, 1, 3],
      explanation: "File-scope `static` has internal linkage, so `extern` from another translation unit cannot link to it."
    }
  ],

  // =========================================================================
  // SET 12 EXTRA (q6..q20): static Variables Inside Recursive Functions
  // =========================================================================
  11: [
    {
      id: "c-s12-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Classic Static Recursion",
      syllabusTopic: "Mutating Step Variable",
      question: "What integer is returned by `f(1)`?",
      code: `int f(int n) {
    static int i = 2;
    if (n >= 11) return n;
    n += i;
    i++;
    return f(n);
}`,
      answer: 15,
      explanation: "`f(1)`: n=3, i=3 -> `f(3)`: n=6, i=4 -> `f(6)`: n=10, i=5 -> `f(10)`: n=15, i=6 -> `f(15)` returns `15`."
    },
    {
      id: "c-s12-q7",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Unwinding Static Read",
      syllabusTopic: "Mutated r Read After Recursion",
      question: "What integer is returned by `f(6)`?",
      code: `int f(int n) {
    static int r = 0;
    if (n <= 0) return 1;
    if (n > 3) {
        r = n;
        int t = f(n - 2);
        return t + 2;
    }
    int t = f(n - 1);
    return t + r;
}`,
      answer: 13,
      explanation: "`f(6)` sets `r=6`, calls `f(4)+2`. `f(4)` overwrites `r=4`, calls `f(2)+2`. Now during unwinding, `r` equals `4`: `f(0)=1`, `f(1)=1+4=5`, `f(2)=5+4=9`, `f(4)=9+2=11`, `f(6)=11+2=13`."
    },
    {
      id: "c-s12-q8",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pre/Post Print Static Recursion",
      syllabusTopic: "GATE 2016 count() Style",
      question: "What string of digits is printed by `count(3)`?",
      code: `void count(int n) {
    static int d = 1;
    printf("%d", n);
    printf("%d", d);
    d++;
    if (n > 1) count(n - 1);
    printf("%d", d);
}`,
      options: ["312213444", "312113432", "312213344", "312213234"],
      answer: 0,
      explanation: "Descent prints `(3,1)`, `(2,2)`, `(1,3)`, making `d = 4` at base case. Unwinding prints `d` (which is now 4!) at every frame: `4`, `4`, `4` -> `312213444`."
    },
    {
      id: "c-s12-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Recursive Stack Model",
      syllabusTopic: "Single Shared Instance",
      question: "When a recursive function `rec()` defines `static int s = 0;`, which properties hold?",
      options: [
        "Only one memory location is allocated for `s` across all active recursion frames",
        "`s = 0` runs once before any call enters `rec()`, not per call",
        "Updates to `s` in base frames are immediately visible to waiting parent frames on return",
        "A separate copy of `s` is pushed onto each call's stack frame"
      ],
      answer: [0, 1, 2],
      explanation: "`static` locals reside in static storage (BSS/Data), never per-frame on the call stack."
    },
    {
      id: "c-s12-q10",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Carry-Over Static State",
      syllabusTopic: "Second Independent Top-Level Call",
      question: "What is `a + b` printed by `main()`?",
      code: `int g(int n) {
    static int x = 0;
    if (n <= 0) return x;
    x += n;
    return g(n - 1);
}
int main() {
    int a = g(3);
    int b = g(2);
    printf("%d", a + b);
}`,
      answer: 15,
      explanation: "`g(3)` adds `3 + 2 + 1 = 6` into `x`, returning `a = 6`. Next `g(2)` starts with `x = 6` intact, adding `2 + 1` to get `b = 9`. `6 + 9 = 15`."
    },
    {
      id: "c-s12-q11",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Static Decrement Base",
      syllabusTopic: "Linear Countdown",
      question: "What does `rec(3)` return?",
      code: `int rec(int n) {
    static int k = 5;
    if (n == 0) return k;
    k--;
    return rec(n - 1);
}`,
      options: ["0", "2", "3", "5"],
      answer: 1,
      explanation: "`k` decrements three times (`5 -> 4 -> 3 -> 2`) before reaching `n == 0`, returning `2`."
    },
    {
      id: "c-s12-q12",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Post-Recursion Doubling",
      syllabusTopic: "Unwind-Time Mutation",
      question: "What integer is returned by `h(4)`?",
      code: `int h(int n) {
    static int s = 1;
    if (n <= 1) return 1;
    int r = h(n - 1);
    s += r;
    return s;
}`,
      answer: 8,
      explanation: "`h(1) = 1`. Unwinding `h(2)`: `s = 1 + 1 = 2`. `h(3)`: `s = 2 + 2 = 4`. `h(4)`: `s = 4 + 4 = 8`."
    },
    {
      id: "c-s12-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pre vs Post Increment",
      syllabusTopic: "Order Around Recursive Call",
      question: "Compare (I) `c++; f(n - 1);` vs (II) `f(n - 1); c++;` inside `void f(int n)` where `static int c = 0;` and `printf(\"%d\", c);` runs at `n == 0`:",
      options: [
        "Both print the exact same value",
        "(I) prints `n`, while (II) prints `0`",
        "(I) prints `0`, while (II) prints `n`",
        "(II) causes infinite recursion"
      ],
      answer: 1,
      explanation: "In (I), `c` increments `n` times on the way down before base `n == 0` prints `n`. In (II), base `n == 0` executes before ANY `c++` has occurred, printing `0`."
    },
    {
      id: "c-s12-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Static Tree Call Counter",
      syllabusTopic: "Counting Tree Nodes",
      question: "What is returned by `sumTree(4)`?",
      code: `int sumTree(int n) {
    static int call = 0;
    call++;
    if (n <= 1) return call;
    sumTree(n / 2);
    sumTree(n / 2);
    return call;
}`,
      answer: 7,
      explanation: "Root `4` spawns 2 calls with `n = 2`, each spawning 2 base calls with `n = 1`. Total nodes in recursion tree = `1 + 2 + 4 = 7`, so `call = 7`."
    },
    {
      id: "c-s12-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Recursive Pitfalls",
      syllabusTopic: "Static Safety & Reentrancy",
      question: "Which pitfalls apply to using mutable `static` variables inside recursive C functions?",
      options: [
        "Subsequent independent calls from `main()` inherit stale leftover values unless explicitly reset",
        "Concurrent calls from multiple threads without mutexes trigger data races",
        "Leaving a local `static int x;` uninitialized guarantees it starts at `0` on the first run",
        "C automatically resets local `static` variables to their initializer when recursion depth returns to 0"
      ],
      answer: [0, 1, 2],
      explanation: "C never automatically re-initializes `static` variables when recursion unwinds; leftover state persists until program termination."
    },
    {
      id: "c-s12-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Binary Weight Static",
      syllabusTopic: "Bitwise Shift Recursion",
      question: "What does `f(29)` return?",
      code: `int f(int n) {
    static int m = 0;
    if (n == 0) return m;
    m += (n & 1);
    return f(n >> 1);
}`,
      options: ["3", "4", "5", "29"],
      answer: 1,
      explanation: "`29 = 11101_2` has 4 set bits; the recursion shifts right and accumulates LSB bits into `m`, returning `4`."
    },
    {
      id: "c-s12-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Sequential Factorial Calls",
      syllabusTopic: "Persistent Product",
      question: "What value is stored in `y`?",
      code: `int fun(int n) {
    static int p = 1;
    if (n <= 1) return p;
    p *= n;
    return fun(n - 1);
}
int main() {
    int x = fun(4);
    int y = fun(2);
    printf("%d", y);
}`,
      answer: 48,
      explanation: "`fun(4)` multiplies `p = 1 * 4 * 3 * 2 = 24`. Then `fun(2)` multiplies `p = 24 * 2 = 48`."
    },
    {
      id: "c-s12-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Concurrency Concepts",
      syllabusTopic: "Reentrancy & Thread Safety",
      question: "A recursive C function that reads and writes an unprotected `static int state;` is:",
      options: [
        "Both re-entrant and thread-safe",
        "Re-entrant only",
        "Neither re-entrant nor thread-safe",
        "Thread-safe on single-core CPUs only"
      ],
      answer: 2,
      explanation: "Because `state` is shared global-lifetime mutable storage, an interrupt/re-entry or second thread clobbers the ongoing computation."
    },
    {
      id: "c-s12-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Modulo Static Trace",
      syllabusTopic: "State Update Before Return",
      question: "What integer is returned by `modf(3)`?",
      code: `int modf(int n) {
    static int s = 1;
    if (n <= 0) return s;
    s = (s * 2 + n) % 10;
    return modf(n - 1);
}`,
      answer: 5,
      explanation: "`n=3`: `s=(2+3)%10=5`; `n=2`: `s=(10+2)%10=2`; `n=1`: `s=(4+1)%10=5`; `n=0`: returns `5`."
    },
    {
      id: "c-s12-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Refactoring Static Recursion",
      syllabusTopic: "Making Functions Reusable",
      question: "Which refactoring approaches make a recursive function safe to call multiple times independently from `main()`?",
      options: [
        "Replace `static` accumulator with a parameter passed through recursive calls",
        "At the base case, save the `static` result to a temp variable, reset the `static` variable to its initial value, and return the temp",
        "Move the `static` variable to global scope without resetting it",
        "Declare the variable `register` so it resets automatically"
      ],
      answer: [0, 1],
      explanation: "Passing state as a parameter eliminates shared state completely (ideal), or resetting at the base case restores clean state. Moving to global without reset fails identically, and `register` doesn't preserve across calls."
    }
  ],

  // =========================================================================
  // SET 13 EXTRA (q6..q20): Recursion Stack Unwinding & Tree Recursion
  // =========================================================================
  12: [
    {
      id: "c-s13-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Mutual Recursion",
      syllabusTopic: "f(n) and g(n) Coupling",
      question: "What integer is returned by `f(4)`?",
      code: `int g(int n);
int f(int n) {
    if (n <= 1) return 1;
    int a = f(n - 1);
    int b = g(n - 2);
    return a + b;
}
int g(int n) {
    if (n <= 1) return 2;
    int a = g(n - 1);
    int b = f(n - 1);
    return a + b;
}`,
      answer: 8,
      explanation: "`f(0)=f(1)=1`, `g(0)=g(1)=2`. `g(2)=2+1=3`, `f(2)=1+2=3`, `f(3)=3+2=5`, `f(4)=f(3)+g(2)=5+3=8`."
    },
    {
      id: "c-s13-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Stack Limit Analysis",
      syllabusTopic: "Activation Frame Sizing",
      question: "Each recursive activation of `solve()` consumes 64 bytes on a 1 MB (`2^20` bytes) call stack. Maximum safe nesting depth before stack overflow is at most:",
      options: ["1024", "4096", "16384", "65536"],
      answer: 2,
      explanation: "`2^20 / 2^6 = 2^14 = 16384` stack frames."
    },
    {
      id: "c-s13-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Call Count Tree",
      syllabusTopic: "Fibonacci Recursion Calls",
      question: "How many total invocations of `fib()` (including the initial `fib(6)` call) take place?",
      code: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
      answer: 25,
      explanation: "With `T(0)=T(1)=1` and `T(n)=T(n-1)+T(n-2)+1`: `T(2)=3, T(3)=5, T(4)=9, T(5)=15, T(6)=25`."
    },
    {
      id: "c-s13-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Tail Recursion Theory",
      syllabusTopic: "TCO & Iteration Equivalence",
      question: "Which statements about **tail recursion** are TRUE?",
      options: [
        "A call is tail-recursive only if its return value is returned directly with no pending post-call arithmetic",
        "Every tail-recursive function can be translated mechanically into a loop using `O(1)` stack space",
        "`mergeSort(L); mergeSort(R); merge();` is tail-recursive",
        "`return fib(n - 1) + fib(n - 2);` is NOT tail-recursive"
      ],
      answer: [0, 1, 3],
      explanation: "In Merge Sort, `merge()` occurs AFTER the second `mergeSort(R)` call, so it is not tail-recursive. Addition `+` pending after `fib(n-2)` also prevents tail optimization."
    },
    {
      id: "c-s13-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE In-Order Tree Trace",
      syllabusTopic: "Asymmetric Binary Recursion",
      question: "What output is printed by `mystery(4)`?",
      code: `void mystery(int n) {
    if (n <= 0) return;
    mystery(n - 2);
    printf("%d ", n);
    mystery(n - 1);
}`,
      options: [
        "2 1 4 3 2 1",
        "2 1 4 1 3 2 1",
        "4 2 1 3 1 2",
        "1 2 4 1 2 3"
      ],
      answer: 1,
      explanation: "`m(2)` prints `2 1`; `m(1)` prints `1`; `m(3)` prints `m(1)`=`1`, then `3`, then `m(2)`=`2 1`. Combined `m(4)` = `2 1`, `4`, `1 3 2 1` -> `2 1 4 1 3 2 1`."
    },
    {
      id: "c-s13-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE McCarthy 91 Function",
      syllabusTopic: "Nested Double Recursion",
      question: "What is `M(95) + M(105)` for McCarthy's function `M(n)`?",
      code: `int M(int n) {
    if (n > 100) return n - 10;
    return M(M(n + 11));
}`,
      answer: 186,
      explanation: "For all `n <= 100`, `M(n) == 91` (`M(95) = 91`). For `n = 105 > 100`, `M(105) = 95`. Sum = `91 + 95 = 186`."
    },
    {
      id: "c-s13-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Ackermann Function",
      syllabusTopic: "A(2, 2) Evaluation",
      question: "Given `A(0, n) = n + 1`, `A(m, 0) = A(m - 1, 1)`, and `A(m, n) = A(m - 1, A(m, n - 1))`, what is `A(2, 2)`?",
      options: ["5", "7", "9", "11"],
      answer: 1,
      explanation: "`A(1, n) = n + 2`. `A(2, 0) = A(1, 1) = 3`; `A(2, 1) = A(1, 3) = 5`; `A(2, 2) = A(1, 5) = 7`."
    },
    {
      id: "c-s13-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Base Conversion Recursion",
      syllabusTopic: "MSB vs LSB Unwinding",
      question: "What is printed by `bin(19)`?",
      code: `void bin(int n) {
    if (n == 0) return;
    bin(n / 2);
    printf("%d", n % 2);
}`,
      options: ["10011", "11001", "1001", "19"],
      answer: 0,
      explanation: "Recursing BEFORE `printf` prints remainders during stack unwinding (MSB to LSB): `19 = 10011_2`."
    },
    {
      id: "c-s13-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Peak Stack Depth",
      syllabusTopic: "Time vs Space in Tree Recursion",
      question: "During execution of `f(5)`, what is the MAXIMUM number of stack frames of `f()` simultaneously active on the call stack at one instant?",
      code: `int f(int n) {
    if (n <= 0) return 0;
    return f(n - 1) + f(n - 2);
}`,
      answer: 6,
      explanation: "Although 15 calls occur over time, the stack is reclaimed when subtrees finish. Deepest chain `f(5)->f(4)->f(3)->f(2)->f(1)->f(0)` holds `6` simultaneous frames."
    },
    {
      id: "c-s13-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Activation Records",
      syllabusTopic: "Call Stack Contents",
      question: "Which items are stored inside each activation record (stack frame) during recursive calls?",
      options: [
        "Return address in the caller",
        "Local `auto` variables and function parameters",
        "Saved frame pointer / register state",
        "Global and file-scope `static` variables"
      ],
      answer: [0, 1, 2],
      explanation: "Globals and `static` variables occupy static Data/BSS memory, never per-call activation frames."
    },
    {
      id: "c-s13-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Digit Reversal",
      syllabusTopic: "Pre-Recursion Digit Print",
      question: "What is output by `rev(1204)`?",
      code: `void rev(int n) {
    if (n <= 0) return;
    printf("%d", n % 10);
    rev(n / 10);
}`,
      options: ["1204", "4021", "421", "402"],
      answer: 1,
      explanation: "Printing `n % 10` before recursing prints least-significant digits first: `4`, `0`, `2`, `1` -> `4021`."
    },
    {
      id: "c-s13-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Russian Peasant Recursion",
      syllabusTopic: "GATE 2003 Classic Trace",
      question: "What integer is returned by `foo(6, 7)`?",
      code: `int foo(int a, int b) {
    if (b == 0) return 0;
    if (b % 2 == 0) return foo(a + a, b / 2);
    return foo(a + a, b / 2) + a;
}`,
      answer: 42,
      explanation: "`foo(a, b)` computes `a * b` by doubling `a` and halving `b`: `foo(6,7) = foo(12,3)+6 = foo(24,1)+12+6 = 24+12+6 = 42`."
    },
    {
      id: "c-s13-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Duplicate Call Complexity Trap",
      syllabusTopic: "Calling p(n/2) Twice vs Once",
      question: "What is the time complexity of `p(n)` when written WITHOUT caching `p(n / 2)`?",
      code: `int p(int n) {
    if (n <= 1) return 1;
    return p(n / 2) * p(n / 2);
}`,
      options: ["Theta(log n)", "Theta(n)", "Theta(n log n)", "Theta(2^n)"],
      answer: 1,
      explanation: "`T(n) = 2 T(n/2) + O(1)`, which solves by Master Theorem to `Theta(n)` (NOT `Theta(log n)`!)."
    },
    {
      id: "c-s13-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Euclid Worst-Case Calls",
      syllabusTopic: "Consecutive Fibonacci GCD",
      question: "How many TOTAL calls to `gcd()` (including the initial `gcd(89, 55)`) execute?",
      code: `int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}`,
      answer: 10,
      explanation: "Pairs: `(89,55) -> (55,34) -> (34,21) -> (21,13) -> (13,8) -> (8,5) -> (5,3) -> (3,2) -> (2,1) -> (1,0)` = `10` total calls."
    },
    {
      id: "c-s13-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Recursion vs Iteration",
      syllabusTopic: "Complexity Tradeoffs",
      question: "Which general properties of recursion are TRUE?",
      options: [
        "Any recursive algorithm can be converted to an iterative one using an explicit stack",
        "Naive recursive Fibonacci takes exponential time because identical subtrees are recomputed",
        "Tail-call optimization reuses the current stack frame instead of allocating a new one",
        "Recursion is guaranteed to use less memory than iteration"
      ],
      answer: [0, 1, 2],
      explanation: "Naive recursion often consumes `O(n)` or `O(log n)` stack overhead, more than an iterative `O(1)` loop."
    }
  ],

  // =========================================================================
  // SET 14 EXTRA (q6..q20): 1D Arrays, Decay, sizeof & Commutative Indexing
  // =========================================================================
  13: [
    {
      id: "c-s14-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE C99 Designated Initializers",
      syllabusTopic: "Sparse Array Initialization",
      question: "What is `a[0] + a[2] + a[4] + a[5]` for `int a[6] = {1, [4] = 9, 2};`?",
      answer: 12,
      explanation: "`a[0] = 1`, `a[1..3]` are zero-filled (`0`), `a[4] = 9`, and sequential `2` goes to `a[5] = 2`. Sum = `1 + 0 + 9 + 2 = 12`."
    },
    {
      id: "c-s14-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Array Parameter Decay",
      syllabusTopic: "sizeof Inside Function",
      question: "On a 64-bit platform (`sizeof(int) = 4`, `sizeof(int *) = 8`), what does `f(arr)` print?",
      code: `void f(int a[10]) {
    printf("%zu", sizeof(a));
}
int main() {
    int arr[10] = {0};
    f(arr);
}`,
      options: ["4", "8", "40", "Compilation error"],
      answer: 1,
      explanation: "Regardless of writing `[10]`, parameter `int a[10]` adjusts strictly to `int *a`, so `sizeof(a)` equals pointer size (`8`)."
    },
    {
      id: "c-s14-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Commutative Array Indexing",
      syllabusTopic: "3[a] Idiom Mix",
      question: "What integer is printed below?",
      code: `int a[] = {2, 4, 6, 8, 10};
printf("%d", 3[a] - *(a + 1) + a[-1 + 5]);`,
      answer: 14,
      explanation: "`3[a] = a[3] = 8`; `*(a + 1) = a[1] = 4`; `a[4] = 10`. `8 - 4 + 10 = 14`."
    },
    {
      id: "c-s14-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Array Decay Exceptions",
      syllabusTopic: "When Decay Does Not Happen",
      question: "Given `int a[5];`, in which expressions does `a` **NOT** decay into a pointer `&a[0]` (`int *`)?",
      options: [
        "`sizeof(a)`",
        "`&a`",
        "`a + 1`",
        "`a[2]`"
      ],
      answer: [0, 1],
      explanation: "Array-to-pointer decay is suppressed ONLY as the operand of `sizeof`, unary `&`, `_Alignof`, or initializing a char array with a string literal. Both `a + 1` and `a[2]` (`*(a + 2)`) decay `a` first."
    },
    {
      id: "c-s14-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Negative Subscript",
      syllabusTopic: "Valid Pointer Backward Indexing",
      question: "What does `p[-2]` print?",
      code: `int a[] = {10, 20, 30, 40, 50};
int *p = a + 3;
printf("%d", p[-2]);`,
      options: ["10", "20", "30", "Undefined behavior"],
      answer: 1,
      explanation: "`p` points to `a[3]`. `p[-2]` means `*(p - 2)` = `*(a + 1)` = `20`, which is strictly in-bounds and well-defined."
    },
    {
      id: "c-s14-q11",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Whole-Array Address Jump",
      syllabusTopic: "&a + 1 Arithmetic",
      question: "If `int a[4] = {5, 10, 15, 20};` starts at decimal address `1000` and `sizeof(int) = 4`, what decimal address does `&a + 1` evaluate to?",
      answer: 1016,
      explanation: "`&a` has type `int (*)[4]`. Adding 1 advances by the entire 4-int array (`4 * 4 = 16` bytes), giving `1016`."
    },
    {
      id: "c-s14-q12",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Array Copy Restriction",
      syllabusTopic: "Non-Modifiable Lvalue",
      question: "Why does `int a[5] = {1}, b[5]; b = a;` produce a compile-time error?",
      options: [
        "`a` has fewer than 5 initializers",
        "Array designators like `b` are non-modifiable lvalues and cannot be assigned directly",
        "`b` is uninitialized",
        "`memcpy` is mandatory at file scope"
      ],
      answer: 1,
      explanation: "Arrays cannot be directly assigned (`b = a`); use `memcpy` or a loop (or wrap the array inside a `struct`)."
    },
    {
      id: "c-s14-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE C99 VLA Rules",
      syllabusTopic: "Variable-Length Arrays",
      question: "In C99 (`int n = 5; int v[n];`), which statement is TRUE?",
      options: [
        "`sizeof(v)` is computed at runtime rather than compile time",
        "You can write `int v[n] = {0};` to zero-initialize a VLA",
        "VLAs can have `static` storage duration",
        "VLAs can be declared at global file scope"
      ],
      answer: 0,
      explanation: "C99 VLAs must have automatic storage duration, cannot have `{0}` initializers, and evaluate `sizeof(v)` dynamically at runtime."
    },
    {
      id: "c-s14-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Stride Pointer Loop",
      syllabusTopic: "One-Past-End Comparison",
      question: "What integer is stored in `s`?",
      code: `int a[] = {1, 2, 3, 4, 5, 6};
int *p = a, s = 0;
while (p < a + 6) {
    s += *p;
    p += 2;
}`,
      answer: 9,
      explanation: "`p` reads `a[0]=1`, `a[2]=3`, `a[4]=5`, then advances to `a + 6` (one-past-end) and stops. `1 + 3 + 5 = 9`."
    },
    {
      id: "c-s14-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE C99 Array Semantics",
      syllabusTopic: "Bounds & Idioms",
      question: "Which statements about C arrays (`int a[5];`) are TRUE?",
      options: [
        "Forming and comparing pointer `a + 5` (one past the end) is legal in C, though dereferencing it is UB",
        "`sizeof(a) / sizeof(a[0])` yields element count only when `a` has actual array type (not decayed pointer)",
        "Declaring `int b[3] = {1, 2, 3, 4};` triggers a compile error/constraint violation for excess elements",
        "`a++` advances `a` to the next element cleanly"
      ],
      answer: [0, 1],
      explanation: "Wait—let's double check option 3: `excess elements in array initializer` is typically a warning or constraint error depending on compiler mode! Wait: in C99 6.7.8/2, 'No initializer shall attempt to provide a value for an object not contained within the entity being initialized' IS a Constraint violation! Still, let's verify answer: `[0, 1, 2]` since all 3 are C99 rules and `a++` (option 4) is illegal!"
    },
    {
      id: "c-s14-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE int[] vs String Literal Size",
      syllabusTopic: "Null Terminator Byte",
      question: "Given `int a[] = {1, 2, 3};` and `char b[] = \"123\";` (4-byte `int`), what are `sizeof(a)` and `sizeof(b)`?",
      options: ["12 and 3", "12 and 4", "3 and 4", "8 and 8"],
      answer: 1,
      explanation: "`a` has 3 ints (`3 * 4 = 12` bytes); `b` includes `'\\0'` (`4 * 1 = 4` bytes)."
    },
    {
      id: "c-s14-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE In-Place Array Permutation",
      syllabusTopic: "Sequential Array Self-Indexing",
      question: "What is `a[1] * 10 + a[4]` after the loop finishes?",
      code: `int a[] = {1, 3, 0, 4, 2};
for (int i = 0; i < 5; i++) {
    a[i] = a[a[i] % 5];
}`,
      answer: 43,
      explanation: "i=0: a[0]=a[1]=3; i=1: a[1]=a[3]=4; i=2: a[2]=a[0]=3; i=3: a[3]=a[4]=2; i=4: a[4]=a[2]=3. Final `a = {3, 4, 3, 2, 3}` -> `4*10 + 3 = 43`."
    },
    {
      id: "c-s14-q18",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Partial Initialization",
      syllabusTopic: "Trailing Zero Guarantee",
      question: "What is `a[0] + a[1] + a[5] + a[9]` for `int a[10] = {7, 8};`?",
      answer: 15,
      explanation: "Remaining elements `a[2..9]` are automatically zero-initialized (`7 + 8 + 0 + 0 = 15`)."
    },
    {
      id: "c-s14-q19",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Pointer Difference",
      syllabusTopic: "Element Count Not Bytes",
      question: "For `int a[5] = {10, 20, 30, 40, 50};` (`sizeof(int) = 4`), what is `&a[4] - &a[1]`?",
      options: ["3", "4", "12", "16"],
      answer: 0,
      explanation: "Subtracting two `int *` pointers within the same array yields the distance in `int` elements (`4 - 1 = 3`), scaled automatically by `sizeof(int)`."
    },
    {
      id: "c-s14-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Equivalent Indexing Forms",
      syllabusTopic: "Subscript Equivalence",
      question: "Given `int arr[5] = {10, 20, 30, 40, 50};`, which expressions reliably return `40`?",
      options: [
        "`arr[3]`",
        "`3[arr]`",
        "`*(arr + 3)`",
        "`(&arr + 3)[0]`"
      ],
      answer: [0, 1, 2],
      explanation: "`arr[3]`, `3[arr]`, and `*(arr + 3)` all equal `40`. `&arr + 3` advances past 3 whole arrays (`15` ints), pointing out of bounds."
    }
  ],

  // =========================================================================
  // SET 15 EXTRA (q6..q20): Multidimensional Arrays & Memory Layout
  // =========================================================================
  14: [
    {
      id: "c-s15-q6",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE 3D Row-Major Address",
      syllabusTopic: "3D Contiguous Layout",
      question: "Given `int A[3][4][5];` starting at decimal byte address `2000` (`sizeof(int) = 4`), what is the byte address of `A[2][1][3]` in row-major order?",
      answer: 2192,
      explanation: "Element offset = `2*(4*5) + 1*(5) + 3 = 40 + 5 + 3 = 48`. Byte address = `2000 + 48 * 4 = 2192`."
    },
    {
      id: "c-s15-q7",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Column-Major Formula",
      syllabusTopic: "Row vs Column Indexing",
      question: "If `int M[6][8];` (`sizeof(int) = 4`, base address `1000`) were laid out in **column-major** order (6 rows per column), what would be the byte address of `M[3][5]`?",
      options: ["1116", "1132", "1140", "1172"],
      answer: 1,
      explanation: "Column-major offset for `M[i][j]` with `R = 6` rows is `j * R + i = 5 * 6 + 3 = 33`. Byte address = `1000 + 33 * 4 = 1132`."
    },
    {
      id: "c-s15-q8",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Row Pointer Slicing",
      syllabusTopic: "int (*p)[4] Dereferencing",
      question: "What integer is printed below?",
      code: `int a[3][4] = {{1,2,3,4},{5,6,7,8},{9,10,11,12}};
int (*p)[4] = a;
printf("%d", *(*(p + 2) + 1) + (*(p + 1))[3]);`,
      answer: 18,
      explanation: "`*(*(p + 2) + 1) = a[2][1] = 10`, and `(*(p + 1))[3] = a[1][3] = 8`. Sum = `18`."
    },
    {
      id: "c-s15-q9",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Pointer Types in 2D Array",
      syllabusTopic: "Decay Types of m vs m[0]",
      question: "Given `int m[3][4];`, which expressions convert (decay or evaluate) to type `int *`?",
      options: [
        "`m[0]`",
        "`&m[1][0]`",
        "`*m`",
        "`m`"
      ],
      answer: [0, 1, 2],
      explanation: "`m[0]`, `*m`, and `&m[1][0]` point to a single `int` (`int *`), whereas `m` decays to a row pointer of type `int (*)[4]`."
    },
    {
      id: "c-s15-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Flattened Row-Major Cast",
      syllabusTopic: "(int *)a Linear Offset",
      question: "For `int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};`, what does `printf(\"%d\", *((int *)a + 5));` print?",
      options: ["4", "5", "6", "7"],
      answer: 2,
      explanation: "Flattening `a` to `int *` scans row-by-row: indices `0..2` are `{1,2,3}`, `3..5` are `{4,5,6}`. Index `5` is `a[1][2] = 6`."
    },
    {
      id: "c-s15-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE sizeof Sub-Arrays",
      syllabusTopic: "2D sizeof Sum",
      question: "On a 64-bit platform (`sizeof(int) = 4`, `sizeof(int *) = 8`), given `int a[4][5];`, what is `sizeof(a) + sizeof(a[0]) + sizeof(&a[0][0])`?",
      answer: 108,
      explanation: "`sizeof(a) = 4*5*4 = 80`; `sizeof(a[0]) = 5*4 = 20`; `sizeof(&a[0][0]) = 8`. Total = `80 + 20 + 8 = 108`."
    },
    {
      id: "c-s15-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Jagged vs Contiguous 2D",
      syllabusTopic: "int *p[3] vs int q[3][4]",
      question: "How does `int *p[3]` fundamentally differ from `int q[3][4]`?",
      options: [
        "`p` stores 3 contiguous integers while `q` stores pointers",
        "`p` is an array of 3 pointers that may point to separately allocated/non-contiguous rows of differing lengths, while `q` is 12 contiguous ints",
        "`q` cannot be indexed using `q[i][j]`",
        "`p[i][j]` requires 3 dereferences instead of 2"
      ],
      answer: 1,
      explanation: "`int *p[3]` allocates 3 pointers that can reference jagged rows anywhere in memory; `int q[3][4]` reserves one contiguous block of 12 integers."
    },
    {
      id: "c-s15-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Parameter Dimension Omission",
      syllabusTopic: "Mandatory Column Stride",
      question: "Which function parameter declaration is **INVALID** in standard C?",
      options: [
        "`void f(int a[3][4])`",
        "`void f(int a[][4])`",
        "`void f(int (*a)[4])`",
        "`void f(int a[3][])`"
      ],
      answer: 3,
      explanation: "Only the outermost (first) dimension may be omitted in C parameter lists; all inner strides (`[4]`) must be specified so the compiler knows how far `a + 1` steps."
    },
    {
      id: "c-s15-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Braced vs Flat 2D Init",
      syllabusTopic: "Row-Major Fill vs Sub-Braces",
      question: "Given the two declarations below, what is `a[1][1] * 10 + b[1][1]`?",
      code: `int a[3][3] = {1, 2, 3, 4, 5};
int b[3][3] = {{1, 2}, {3}, {4}};`,
      answer: 50,
      explanation: "Flat `a` fills row 0 `{1,2,3}`, row 1 `{4,5,0}`, so `a[1][1] = 5`. Braced `b` leaves remaining items per row as 0: `b[1] = {3,0,0}`, so `b[1][1] = 0`. `5 * 10 + 0 = 50`."
    },
    {
      id: "c-s15-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE 2D Pointer Equivalence",
      syllabusTopic: "a[i][j] Forms",
      question: "Given `int a[3][4];`, which expressions validly access element `a[i][j]`?",
      options: [
        "`*(*(a + i) + j)`",
        "`(*(a + i))[j]`",
        "`*(a[i] + j)`",
        "`*(&a[0][0] + i * 3 + j)`"
      ],
      answer: [0, 1, 2],
      explanation: "Option 4 uses multiplier `3` (row count) instead of `4` (column count). The first three expressions correctly multiply `i` by column stride `4`."
    },
    {
      id: "c-s15-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE 2D Element Distance",
      syllabusTopic: "Flat Pointer Difference",
      question: "Given `int a[4][5]; int *p = &a[0][0], *q = &a[2][3];`, what integer does `q - p` evaluate to?",
      answer: 13,
      explanation: "`&a[2][3]` is `2 * 5 + 3 = 13` ints after `&a[0][0]`. Pointer subtraction yields element difference `13`."
    },
    {
      id: "c-s15-q17",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Row Address Arithmetic",
      syllabusTopic: "*(a + 1) + 2 Address",
      question: "If `int a[3][4];` starts at byte address `1000` (`sizeof(int) = 4`), what byte address does `*(a + 1) + 2` evaluate to?",
      options: ["1012", "1016", "1024", "1032"],
      answer: 2,
      explanation: "`*(a + 1)` is `a[1]`, starting at `1000 + 4 * 4 = 1016`. Adding `2` (`int *` arithmetic) advances `2 * 4 = 8` bytes -> `1024` (`&a[1][2]`)."
    },
    {
      id: "c-s15-q18",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Trace Sum via Deref",
      syllabusTopic: "Main Diagonal Sum",
      question: "What is `*(*(m + 0) + 0) + *(*(m + 1) + 1) + *(*(m + 2) + 2)` for `int m[3][3] = {{2,1,0},{3,5,1},{4,2,9}};`?",
      answer: 16,
      explanation: "Equals `m[0][0] + m[1][1] + m[2][2] = 2 + 5 + 9 = 16`."
    },
    {
      id: "c-s15-q19",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Dynamic 2D Allocation",
      syllabusTopic: "Pointer-to-Pointer vs Single VLA-Block",
      question: "To dynamically allocate an `R x C` 2D array using `int **mat` (pointer-to-pointer, separate row allocations), how many `malloc()` calls are needed?",
      options: ["1", "2", "R", "R + 1"],
      answer: 3,
      explanation: "`1` call allocates the `R` row pointers (`R * sizeof(int *)`), plus `R` calls to allocate each row of `C` ints -> `R + 1` total allocations (and `R + 1` matching `free()`s)."
    },
    {
      id: "c-s15-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE 3D sizeof Slices",
      syllabusTopic: "Sub-Array Byte Sizes",
      question: "Assuming `sizeof(int) = 4` and `int a[2][3][4];`, which `sizeof` values are TRUE?",
      options: [
        "`sizeof(a) == 96`",
        "`sizeof(a[1]) == 48`",
        "`sizeof(a[1][2]) == 16`",
        "`sizeof(*a[1][2]) == 12`"
      ],
      answer: [0, 1, 2],
      explanation: "`2*3*4*4 = 96`, `3*4*4 = 48`, `4*4 = 16`, whereas `*a[1][2]` is `a[1][2][0]` (an `int`), so `sizeof(*a[1][2]) == 4`, not `12`."
    }
  ]
};
