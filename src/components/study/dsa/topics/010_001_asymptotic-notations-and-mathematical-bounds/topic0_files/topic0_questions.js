const questions = [
  {
    id: 1,
    question: "What is Empirical Benchmarking in algorithm performance analysis?",
    options: [
      "Measuring an algorithm's actual wall-clock execution time (in ms/ns) or CPU ticks by compiling and running the program on real hardware with sample inputs",
      "Counting steps mathematically using Theta notation without running code",
      "Proving upper bounds with limits n -> infinity",
      "Checking memory safety using AddressSanitizer"
    ],
    answer: "Measuring an algorithm's actual wall-clock execution time (in ms/ns) or CPU ticks by compiling and running the program on real hardware with sample inputs",
    explanation: "Empirical (experimental) benchmarking observes real physical timings (`clock()`, `clock_gettime()`, profilers) on concrete test cases, hardware, and compilers."
  },
  {
    id: 2,
    question: "What is the RAM (Random Access Machine) Model used in the Asymptotic Growth Model?",
    options: [
      "An idealized single-processor abstract computer where each primitive instruction (+, -, *, /, comparison, assignment, array/pointer access) takes exactly 1 unit step sequentially",
      "A 64-core cloud cluster with L1/L2/L3 caches modeled explicitly",
      "A benchmarking harness measuring CPU temperature in Celsius",
      "A hardware memory tester for DDR5 sticks"
    ],
    answer: "An idealized single-processor abstract computer where each primitive instruction (+, -, *, /, comparison, assignment, array/pointer access) takes exactly 1 unit step sequentially",
    explanation: "The RAM model strips away CPU GHz, compiler flags, and OS scheduling so algorithm growth `T(n)` becomes comparable across every machine on Earth."
  },
  {
    id: 3,
    question: "Why can timing a C loop under `gcc -O3` produce 0.000 ms (the 'Dead-Code Elimination Pitfall') during an empirical benchmark?",
    options: [
      "If the loop's computed value (`sum`) is never printed or observed, an optimizing compiler deletes the entire loop — or collapses arithmetic sums into an O(1) closed-form formula!",
      "`gcc -O3` accelerates O(N^2) to O(1) for all programs",
      "`clock()` cannot measure times faster than 10 seconds",
      "Loops never execute under `-O3`"
    ],
    answer: "If the loop's computed value (`sum`) is never printed or observed, an optimizing compiler deletes the entire loop — or collapses arithmetic sums into an O(1) closed-form formula!",
    explanation: "Marking the accumulator `volatile` or printing it after stopping the timer prevents compilers from optimizing away the benchmarked workload."
  },
  {
    id: 4,
    question: "Suppose Algorithm A takes `1000 * n` steps (`O(n)`) and Algorithm B takes `2 * n^2` steps (`O(n^2)`). What happens at an empirical benchmark on `n = 100`?",
    options: [
      "Algorithm B (`20,000` steps) beats Algorithm A (`100,000` steps) by 5x on `n = 100`, creating a false Small-N Illusion — even though Algorithm A crushes B past crossover `n0 = 500`!",
      "Algorithm A always beats B for every n >= 1",
      "Algorithm B beats Algorithm A even at n = 1,000,000",
      "Both execute identical steps at n = 100"
    ],
    answer: "Algorithm B (`20,000` steps) beats Algorithm A (`100,000` steps) by 5x on `n = 100`, creating a false Small-N Illusion — even though Algorithm A crushes B past crossover `n0 = 500`!",
    explanation: "Solving `1000 * n = 2 * n^2` yields crossover `n0 = 500`. Empirical tests only covering small inputs (`n < 500`) routinely pick the asymptotically worse quadratic algorithm!"
  },
  {
    id: 5,
    question: "Why does running the EXACT same function twice back-to-back in C often make the second empirical run noticeably faster?",
    options: [
      "Cold vs Warm Cache & Branch Predictor state: Run 1 pays ~100ns main-RAM cold misses while loading data into L1/L2 cache; Run 2 reads warm ~1ns L1/L2 cache lines!",
      "C halves array length on the second call",
      "Asymptotic Big-O shrinks from O(N) to O(log N) on Run 2",
      "RAM deletes half the elements"
    ],
    answer: "Cold vs Warm Cache & Branch Predictor state: Run 1 pays ~100ns main-RAM cold misses while loading data into L1/L2 cache; Run 2 reads warm ~1ns L1/L2 cache lines!",
    explanation: "Serious microbenchmarks run warm-up iterations and average many trials (reporting median/p95) to control cache temperature."
  },
  {
    id: 6,
    question: "How does OS background noise affect naive empirical wall-clock timings (`clock()` / `gettimeofday()`)?",
    options: [
      "Context switches, antivirus scans, CPU thermal throttling, and turbo-boost frequency scaling inject erratic ms spikes unrelated to the algorithm itself",
      "OS noise improves asymptotic complexity",
      "C locks the entire OS kernel automatically during `main()`",
      "Background noise only affects Python, never C"
    ],
    answer: "Context switches, antivirus scans, CPU thermal throttling, and turbo-boost frequency scaling inject erratic ms spikes unrelated to the algorithm itself",
    explanation: "Wall-clock timers (`wall time`) include OS preemptions while other processes run, distorting comparisons unless isolated and repeated."
  },
  {
    id: 7,
    question: "What is the 'Input Distribution Blind Spot' pitfall in empirical benchmarking?",
    options: [
      "Testing only random inputs hides worst-case triggers — for example, Naive QuickSort runs fast on random arrays yet collapses to `O(N^2)` when a customer feeds sorted data!",
      "Testing random inputs guarantees `O(1)` runtime",
      "Worst-case inputs always finish fastest",
      "Input ordering never affects runtime"
    ],
    answer: "Testing only random inputs hides worst-case triggers — for example, Naive QuickSort runs fast on random arrays yet collapses to `O(N^2)` when a customer feeds sorted data!",
    explanation: "Empirical benchmarks ONLY test the specific inputs you fed; asymptotic worst-case analysis proves behavior across ALL valid inputs."
  },
  {
    id: 8,
    question: "Why is empirical benchmarking literally IMPOSSIBLE for comparing `O(2^N)` vs `O(N!)` at `N = 100`?",
    options: [
      "Neither program finishes in human or cosmic lifetimes (`2^100 ≈ 1.26 * 10^30` steps, `100! ≈ 9.3 * 10^157`), so asymptotic math must reject them BEFORE running code!",
      "`clock()` overflows at `N = 100`",
      "C forbids arrays bigger than 50",
      "Compilers refuse `2^N` code"
    ],
    answer: "Neither program finishes in human or cosmic lifetimes (`2^100 ≈ 1.26 * 10^30` steps, `100! ≈ 9.3 * 10^157`), so asymptotic math must reject them BEFORE running code!",
    explanation: "You don't need to wait centuries for an empirical timer to know an `O(2^N)` algorithm will time out at `N = 100`."
  },
  {
    id: 9,
    question: "What is the difference between `clock()` (CPU time) and monotonic wall-clock timers (`clock_gettime(CLOCK_MONOTONIC)`) in C?",
    options: [
      "`clock()` approximates process CPU time (often coarse resolution ~1ms/15ms on Windows!), whereas `CLOCK_MONOTONIC` measures true elapsed wall time at nanosecond resolution",
      "`clock()` measures disk space",
      "`CLOCK_MONOTONIC` runs backwards on DST changes",
      "Both ignore sleep/blocking equivalently"
    ],
    answer: "`clock()` approximates process CPU time (often coarse resolution ~1ms/15ms on Windows!), whereas `CLOCK_MONOTONIC` measures true elapsed wall time at nanosecond resolution",
    explanation: "Low-resolution timers report `0.000 ms` for fast routines unless you loop workloads thousands of times or use high-resolution monotonic clocks."
  },
  {
    id: 10,
    question: "In the Asymptotic Growth Model (RAM model), what assumption does it make about memory access time `arr[i]` vs pointer traversal `node->next`?",
    options: [
      "BOTH are modeled as `O(1)` unit step cost — the classic RAM model deliberately IGNORES L1/L2 cache line misses and page faults!",
      "RAM models `arr[i]` as `O(1)` and `node->next` as `O(100)`",
      "RAM assumes `arr[i]` takes `O(N)`",
      "RAM assumes infinite parallelism"
    ],
    answer: "BOTH are modeled as `O(1)` unit step cost — the classic RAM model deliberately IGNORES L1/L2 cache line misses and page faults!",
    explanation: "That simplification is both the RAM model's superpower (clean math) AND its blindspot (why empirical cache profiling still matters!)."
  },
  {
    id: 11,
    question: "Where does the **Asymptotic Growth Model** outperform Empirical Benchmarking?",
    options: [
      "Architecture & algorithm-selection BEFORE coding: predicting scalability to `N = 10^6+`, guaranteeing worst-case SLAs, and comparing algorithms cleanly independent of CPU/OS/compiler",
      "Measuring whether L1 cache fits 32 KB vs 64 KB",
      "Tuning SIMD AVX-2 vector instruction constants",
      "Comparing `-O2` vs `-O3` flags"
    ],
    answer: "Architecture & algorithm-selection BEFORE coding: predicting scalability to `N = 10^6+`, guaranteeing worst-case SLAs, and comparing algorithms cleanly independent of CPU/OS/compiler",
    explanation: "Asymptotic growth acts as the architectural blueprint filter eliminating unscalable designs upfront."
  },
  {
    id: 12,
    question: "Where does **Empirical Benchmarking** outperform the pure Asymptotic Growth Model?",
    options: [
      "Comparing TWO algorithms in the SAME Big-O class (`std::unordered_map` vs `std::map` on N=50, `i-k-j` vs `i-j-k` O(N^3) matrix loop), finding hybrid cutoffs (Insertion Sort at N<=16), and detecting cache misses / CI regressions",
      "Proving an `O(N!)` algorithm will beat `O(N)` at N = 1,000",
      "Proving `Omega(N log N)` comparison sorting lower bounds",
      "Checking correctness on infinite N"
    ],
    answer: "Comparing TWO algorithms in the SAME Big-O class (`std::unordered_map` vs `std::map` on N=50, `i-k-j` vs `i-j-k` O(N^3) matrix loop), finding hybrid cutoffs (Insertion Sort at N<=16), and detecting cache misses / CI regressions",
    explanation: "Because Big-O hides constant factors `c` and cache hierarchy effects, real benchmarks are essential when constants decide real latency."
  },
  {
    id: 13,
    question: "Why do `i-k-j` and `i-j-k` `N x N` Matrix Multiplication have IDENTICAL `Theta(N^3)` RAM step counts yet differ by 5x–10x in empirical C benchmarks?",
    options: [
      "RAM counts array reads identically (`O(1)`), while real CPUs suffer ~100ns L1/L2 cache misses jumping down columns in `i-j-k` vs ~1ns contiguous cache hits in `i-k-j`!",
      "`i-k-j` only loops `N^2` times",
      "`i-j-k` executes floating-point multiplication twice",
      "Because `k` is a `float`"
    ],
    answer: "RAM counts array reads identically (`O(1)`), while real CPUs suffer ~100ns L1/L2 cache misses jumping down columns in `i-j-k` vs ~1ns contiguous cache hits in `i-k-j`!",
    explanation: "Great example of why Asymptotic Analysis (`Theta(N^3)`) and Empirical Benchmarking (`cachegrind`/`perf`) complement each other."
  },
  {
    id: 14,
    question: "Why does `std::sort` switch empirically from QuickSort (`O(N log N)`) to Insertion Sort (`O(N^2)`) when partition size falls below ~16–32 elements?",
    options: [
      "Empirical benchmarks show below the crossover threshold (`N <= 16..32`), Insertion Sort's tiny constant factor, zero recursion overhead, and L1 cache locality beat QuickSort!",
      "Insertion Sort is asymptotically `O(log N)` below 32",
      "QuickSort cannot sort fewer than 16 elements",
      "C pointers break on small subarrays"
    ],
    answer: "Empirical benchmarks show below the crossover threshold (`N <= 16..32`), Insertion Sort's tiny constant factor, zero recursion overhead, and L1 cache locality beat QuickSort!",
    explanation: "Finding exact hardware crossover thresholds (`N <= 16`) is a signature real-world use of empirical benchmarking!"
  },
  {
    id: 15,
    question: "Which rule violates the RAM Machine Model if you multiply two `1,000,000`-digit cryptographic BigInts?",
    options: [
      "Assuming multiplication takes `O(1)` unit step! RAM assumes numbers fit within fixed machine word width (`32/64 bits`), whereas `D`-digit arithmetic costs `O(D^2)` or `O(D log D)`!",
      "RAM forbids integer multiplication",
      "RAM forbids arrays > 100 elements",
      "Division costs O(N!)"
    ],
    answer: "Assuming multiplication takes `O(1)` unit step! RAM assumes numbers fit within fixed machine word width (`32/64 bits`), whereas `D`-digit arithmetic costs `O(D^2)` or `O(D log D)`!",
    explanation: "Standard RAM treats fixed-width `int`/`long long` ops as `O(1)`; arbitrary-precision math requires factoring in bit/digit width `D`."
  },
  {
    id: 16,
    question: "How does `Branch Misprediction` act as an empirical benchmarking pitfall in C?",
    options: [
      "Scanning a SORTED array with `if (a[i] >= 128)` lets CPU branch predictors guess accurately (>99%), running up to 3x–5x faster empirically than the EXACT same `O(N)` loop on UNSORTED random data!",
      "Unsorted arrays change complexity to `O(N^2)`",
      "Compilers skip `if` blocks on sorted arrays",
      "Branch predictors only exist in GPUs"
    ],
    answer: "Scanning a SORTED array with `if (a[i] >= 128)` lets CPU branch predictors guess accurately (>99%), running up to 3x–5x faster empirically than the EXACT same `O(N)` loop on UNSORTED random data!",
    explanation: "Famous StackOverflow example: identical `O(N)` code behaves vastly differently in wall-clock benchmarks due to 50% CPU pipeline branch-prediction flushes."
  },
  {
    id: 17,
    question: "If you trace exact RAM steps for `sum = 0; for(i=0; i<n; i++) sum += a[i];` (1 init, `n+1` loop checks, `n` increments, `n` array reads, `n` adds), what is `T(n)` and its asymptotic bound?",
    options: [
      "`T(n) = 4n + 2` elementary RAM steps -> `Theta(n)` (Linear)",
      "`T(n) = n^2` -> `Theta(n^2)`",
      "`T(n) = 4` -> `Theta(1)`",
      "`T(n) = log2(n)`"
    ],
    answer: "`T(n) = 4n + 2` elementary RAM steps -> `Theta(n)` (Linear)",
    explanation: "Regardless of whether one compiler emits 3 instructions or 6 per loop iteration, `T(n)` remains `c * n + d = Theta(n)`."
  },
  {
    id: 18,
    question: "Why does `Empirical Benchmarking` struggle to detect a subtle `O(N^2)` scaling bug if your QA suite only seeds 50 test records?",
    options: [
      "At `N = 50`, `N^2 = 2,500` ops takes ~0.02 ms (virtually indistinguishable from `O(N)`!), yet once production hits `N = 500,000`, `N^2 = 2.5 * 10^11` causes multi-minute outages!",
      "At `N = 50`, `O(N^2)` throws a compiler error",
      "RAM crashes at `N = 50`",
      "QA servers disable `O(N^2)`"
    ],
    answer: "At `N = 50`, `N^2 = 2,500` ops takes ~0.02 ms (virtually indistinguishable from `O(N)`!), yet once production hits `N = 500,000`, `N^2 = 2.5 * 10^11` causes multi-minute outages!",
    explanation: "Small synthetic test fixtures give zero warning for quadratic scaling traps; asymptomatic analysis + multi-scale (`1x, 10x, 100x`) plotting catches them early."
  },
  {
    id: 19,
    question: "How can an engineer make Empirical Benchmarking scientifically reliable when tuning constants?",
    options: [
      "Compile with realistic `-O2`/`-O3`, pin/warm-up caches, use `volatile` / observable sinks to block dead-code elimination, test MULTIPLE `N` sizes (`10^3, 10^4, 10^5`) & input distributions (sorted/reverse/random), and report median/percentiles over many iterations",
      "Run once with `-O0` inside an idle GUI tab on `N = 10`",
      "Measure `printf` output time inside the inner loop",
      "Guess based on source line count"
    ],
    answer: "Compile with realistic `-O2`/`-O3`, pin/warm-up caches, use `volatile` / observable sinks to block dead-code elimination, test MULTIPLE `N` sizes (`10^3, 10^4, 10^5`) & input distributions (sorted/reverse/random), and report median/percentiles over many iterations",
    explanation: "Controlled multi-scale empirical harnesses expose true scaling slopes alongside hardware constant behavior."
  },
  {
    id: 20,
    question: "Suppose you double `N` (`N -> 2N`, e.g. `10k -> 20k -> 40k -> 80k`) in an empirical benchmark and notice runtimes jump roughly **4x every doubling** (`5ms -> 20ms -> 80ms -> 320ms`). What hidden complexity have you uncovered?",
    options: [
      "Quadratic `O(N^2)` behavior (`(2N)^2 = 4N^2`)!",
      "Linear `O(N)` behavior (`2x` per doubling)",
      "Logarithmic `O(log N)` behavior (`+constant` per doubling)",
      "Cubic `O(N^3)` behavior (`8x` per doubling)"
    ],
    answer: "Quadratic `O(N^2)` behavior (`(2N)^2 = 4N^2`)!",
    explanation: "The **Doubling Ratio Test** (`T(2N) / T(N)`) connects empirical timing directly back to asymptotic power laws (~`1` => log/const, ~`2` => linear/nlogn, ~`4` => quadratic, ~`8` => cubic)!"
  },
  {
    id: 21,
    question: "In that same Doubling Ratio Test (`T(2N) / T(N)`), if runtimes jump `100ms -> 210ms -> 440ms -> 920ms` as `N` doubles (`ratio ≈ 2.1x`), which complexity fits best?",
    options: [
      "Linearithmic `O(N log N)` or Linear `O(N)` (since `2 * (log(2N) / log(N))` is slightly above `2.0`!)",
      "Quadratic `O(N^2)`",
      "Exponential `O(2^N)`",
      "Constant `O(1)`"
    ],
    answer: "Linearithmic `O(N log N)` or Linear `O(N)` (since `2 * (log(2N) / log(N))` is slightly above `2.0`!)",
    explanation: "Plotting `T(N) / (N log N)` stays flat around a constant, confirming `Theta(N log N)` visually from empirical data!"
  },
  {
    id: 22,
    question: "What does `Empirical Benchmarking` capture that the pure Asymptotic Growth Model ignores completely when reading disk or database files?",
    options: [
      "Latency differences between L1 cache (~1 ns), RAM (~100 ns), NVMe SSD (~50,000 ns), HDD (~10,000,000 ns), and Network RPCs (~10,000,000+ ns) — millions of times slower than RAM's 'uniform O(1)'!",
      "Asymptotic Big-O ignores disk reads completely",
      "Disk I/O turns `O(1)` array reads into `O(N!)`",
      "Network latency is always `1 ns`"
    ],
    answer: "Latency differences between L1 cache (~1 ns), RAM (~100 ns), NVMe SSD (~50,000 ns), HDD (~10,000,000 ns), and Network RPCs (~10,000,000+ ns) — millions of times slower than RAM's 'uniform O(1)'!",
    explanation: "Uniform `O(1)` in RAM is false when memory spills to SSD/network — which is why database engines use External B+ Trees (minimizing I/O pages) rather than binary AVL trees!"
  },
  {
    id: 23,
    question: "Why is `Timing inside main()` that includes `scanf()` / `printf()` I/O inside a benchmark loop a bad empirical pitfall?",
    options: [
      "`printf` makes OS kernel syscalls & console buffer writes (~microseconds each), easily 1,000x slower than the actual algorithm arithmetic being measured!",
      "`printf` lowers Big-O to `O(1)`",
      "`scanf` turns arrays into linked lists",
      "`printf` skips loops under `-O3`"
    ],
    answer: "`printf` makes OS kernel syscalls & console buffer writes (~microseconds each), easily 1,000x slower than the actual algorithm arithmetic being measured!",
    explanation: "Keep all user/file/console I/O strictly OUTSIDE start-timer / stop-timer brackets."
  },
  {
    id: 24,
    question: "For `T_1(n) = 1000n` (`O(n)`) vs `T_2(n) = 2n^2` (`O(n^2)`), what happens if you benchmark at `n = 10, 100, 500, 2000`?",
    options: [
      "At `n=10`: `10k vs 200` (B wins 50x); at `n=100`: `100k vs 20k` (B wins 5x); at `n=500`: `500k == 500k` (TIE); at `n=2000`: `2M vs 8M` (A wins 4x and pulls infinitely ahead!)",
      "A wins at `n=10` too",
      "B wins at `n=2000` too",
      "They tie at `n=100`"
    ],
    answer: "At `n=10`: `10k vs 200` (B wins 50x); at `n=100`: `100k vs 20k` (B wins 5x); at `n=500`: `500k == 500k` (TIE); at `n=2000`: `2M vs 8M` (A wins 4x and pulls infinitely ahead!)",
    explanation: "Tracing both below, at, and above crossover `n0 = 500` illustrates the exact interplay between constants (`c`) and asymptotic order."
  },
  {
    id: 25,
    question: "In the Asymptotic Growth Model, why do we drop additive lower-order terms (`5n + 100`) and constant multipliers (`3`) from `3n^2 + 5n + 100` to write `Theta(n^2)`?",
    options: [
      "Because as `n` grows large, `3n^2` accounts for >99% of total steps, and the multiplier `3` is easily absorbed or drowned by differences in CPU clock speeds and compiler codegen",
      "Because computers skip adding `+ 5n + 100` when `n > 10`",
      "Because lower-order terms equal zero at `n = 1`",
      "Because C deletes constants during linking"
    ],
    answer: "Because as `n` grows large, `3n^2` accounts for >99% of total steps, and the multiplier `3` is easily absorbed or drowned by differences in CPU clock speeds and compiler codegen",
    explanation: "At `n = 10,000`, `3n^2 = 300,000,000` while `5n + 100 = 50,100` (only `0.016%` of total work!)."
  },
  {
    id: 26,
    question: "Can Empirical Benchmarking prove an algorithm's asymptotic Worst-Case bound cleanly?",
    options: [
      "NO! Empirical experiments only test FINITE sample inputs on ONE specific machine; only mathematical proof in the Asymptotic Growth Model establishes a universal Worst-Case guarantee across ALL infinite `n >= n0`",
      "YES — running 3 random benchmarks proves Worst Case",
      "YES — GCC prints `Worst Case = O(N)` after `-O2`",
      "Only on Linux"
    ],
    answer: "NO! Empirical experiments only test FINITE sample inputs on ONE specific machine; only mathematical proof in the Asymptotic Growth Model establishes a universal Worst-Case guarantee across ALL infinite `n >= n0`",
    explanation: "Testing finite inputs can falsify a claim (spot a slow input), never mathematically prove universal bounds over infinite inputs."
  },
  {
    id: 27,
    question: "Why does `Asymptotic Growth Model` treat recursive function calls as `O(1)` per frame entry (plus frame stack space)?",
    options: [
      "In the RAM model, pushing/jumping to one activation record costs a fixed small constant number of CPU instructions independent of `n`, while total cost multiplies by recursive call count `T(n)`",
      "Because recursion uses zero instructions",
      "Because recursion takes `O(N)` per single call entry",
      "RAM forbids recursion"
    ],
    answer: "In the RAM model, pushing/jumping to one activation record costs a fixed small constant number of CPU instructions independent of `n`, while total cost multiplies by recursive call count `T(n)`",
    explanation: "Recursion's overhead is a constant multiplier (`c`) per node in the recursion tree, unless large structs are copied by value!"
  },
  {
    id: 28,
    question: "When comparing `Linked List` vs `Contiguous Array` traversal (`sum += curr->val` vs `sum += arr[i]`): both are `O(N)` in the RAM model — what reveals why the Array wins by 5x–15x in reality?",
    options: [
      "Empirical Benchmarking + Hardware Cache Profiling (`Cachegrind`/`perf`), exposing pointer-chasing cache misses that the idealized RAM model treats as uniform `O(1)`",
      "The RAM model says Array traversal is `O(1)`",
      "Linked List traversal is `O(N^2)` in RAM",
      "Arrays skip half the elements"
    ],
    answer: "Empirical Benchmarking + Hardware Cache Profiling (`Cachegrind`/`perf`), exposing pointer-chasing cache misses that the idealized RAM model treats as uniform `O(1)`",
    explanation: "Sequential arrays enjoy hardware prefetching (L1 cache ~1ns), whereas scattered `malloc` linked-list nodes stall waiting for main RAM (~100ns)."
  },
  {
    id: 29,
    question: "What happens if two developers compare their algorithms empirically across DIFFERENT laptops (`Laptop A: 2016 Celeron` running Merge Sort vs `Laptop B: 2025 Desktop` running Bubble Sort) at `N = 5,000`?",
    options: [
      "Bubble Sort on the fast 2025 CPU might empirically finish faster than Merge Sort on the old laptop — demonstrating why empirical timings are NOT portable across machines without asymptotic analysis!",
      "Merge Sort always wins regardless of hardware even at `N = 10`",
      "Laptop speed never changes Bubble Sort runtime",
      "Both produce identical milliseconds"
    ],
    answer: "Bubble Sort on the fast 2025 CPU might empirically finish faster than Merge Sort on the old laptop — demonstrating why empirical timings are NOT portable across machines without asymptotic analysis!",
    explanation: "Asymptotic growth compares the ALGORITHMS fairly; hardware only shifts the multiplicative clock constant."
  },
  {
    id: 30,
    question: "Which workflow combines the Asymptotic Growth Model and Empirical Benchmarking optimally in software engineering?",
    options: [
      "Step 1 (Design): Use Asymptotic Growth Model (RAM + Space) to pick the scalable algorithm family (`O(N log N)` / `O(N)`). Step 2 (Optimize): Use rigorous Empirical Benchmarking (`-O2/-O3`, warm cache, multi-N profiles) to tune constants, cache locality, and hybrid cutoffs",
      "Skip asymptotic analysis completely and benchmark everything at `N = 10`",
      "Only do asymptotic proofs and never profile production binaries",
      "Use `-O0` empirical timings to prove P = NP"
    ],
    answer: "Step 1 (Design): Use Asymptotic Growth Model (RAM + Space) to pick the scalable algorithm family (`O(N log N)` / `O(N)`). Step 2 (Optimize): Use rigorous Empirical Benchmarking (`-O2/-O3`, warm cache, multi-N profiles) to tune constants, cache locality, and hybrid cutoffs",
    explanation: "Theory narrows the infinite design space to scalable candidates; empirical measurement perfects silicon execution."
  }
];

export default questions;
