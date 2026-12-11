// GATE CSE Computer Organization & Architecture Question Sets: Sets 7 to 11 (20 GATE Qs per set = 100 Qs)

export const COA_SETS_7_TO_11 = [
  // =========================================================================
  // SET 7: Floating-Point Representation (IEEE 754 Single/Double & Rounding)
  // =========================================================================
  {
    setIndex: 6,
    title: "Set 7: Floating-Point Representation (IEEE 754 Single/Double & Rounding)",
    subtitle: "Covers IEEE 754 32-bit Single (`1+8+23`, bias 127) and 64-bit Double (`1+11+52`, bias 1023), normalized vs subnormal (denormal) encodings, +/-Inf/NaN, and ULP precision gaps.",
    checklist: [
      "Single: `1` sign, `8` Exp (`bias = 127`, `E in [1..254]` normal), `23` fraction (`1.f * 2^(E-127)`)",
      "Double: `1` sign, `11` Exp (`bias = 1023`, `E in [1..2046]` normal), `52` fraction (`1.f * 2^(E-1023)`)",
      "Subnormals (`E = 0, F != 0`): implicit leading bit is **`0`** (`0.f * 2^(-126)` for single!)",
    ],
    traps: [
      "**Subnormal Exponent Trap**: When `E = 0` (`denormal`), the unbiased exponent is NOT `0 - 127 = -127`! It is **`-126`** (`1 - bias`) so subnormals step smoothly down from `2^(-126)` without a gap (`0.f * 2^(-126)`)!",
      "In IEEE 754, comparing two finite non-NaN floats works identically to comparing **sign-magnitude integers**, because `(Exponent, Mantissa)` sit in MSB-to-LSB order!",
    ],
    questions: [
      {
        id: "coa-s7-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE IEEE 754 · Double Precision Field Breakdown",
        syllabusTopic: "IEEE 754 Double Precision",
        question: "What are the `(Sign, Biased Exponent, Significand/Fraction)` bit widths and Exponent Bias in IEEE 754 **64-bit Double Precision**?",
        options: [
          "`1 + 8 + 55`, bias `127`",
          "**`1 + 11 + 52`, bias `1023`**",
          "`1 + 10 + 53`, bias `511`",
          "`1 + 12 + 51`, bias `2047`"
        ],
        answer: 1,
        explanation: "IEEE 754 double precision allocates `1` sign bit, `11` exponent bits (bias `2^(11-1) - 1 = 1023`), and `52` explicit fraction bits."
      },
      {
        id: "coa-s7-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Hex Decode Negative Float",
        syllabusTopic: "IEEE 754 Decoding",
        question: "Compute the exact decimal value represented by the IEEE 754 `32`-bit single-precision floating-point word `0xC1900000`.",
        answer: -18,
        explanation: "`0xC1900000 = 1 10000011 001000...`: Sign `1` (`-`), `E = 10000011_2 = 131` (`true exp = 131 - 127 = 4`), Mantissa `1.001_2 = 1 + 1/8 = 1.125`. Value = `-1.125 * 2^4 = -18`."
      },
      {
        id: "coa-s7-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Custom FP Format Min Positive Normal",
        syllabusTopic: "Custom Floating Point",
        question: "A custom `16`-bit half-precision float (`IEEE 754 binary16`) has `1` sign bit, `5` biased exponent bits (`bias = 15`), and `10` fraction bits. What is the **unbiased exponent `e`** of its **largest finite normal** number (`E = 30`)?",
        answer: 15,
        explanation: "For `5`-bit exponent `0..31`, `E = 31` is `Inf/NaN`, so max finite normal uses `E = 30` (`true exponent = 30 - 15 = +15`)."
      },
      {
        id: "coa-s7-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · Loss of Associativity in FP Addition",
        syllabusTopic: "Floating-Point Precision",
        question: "In IEEE 754 arithmetic, which classic algebraic law **FAILS** when adding floats of drastically different magnitudes (`e.g. (10^20 + (-10^20)) + 1` vs `10^20 + (-10^20 + 1)`)?",
        options: [
          "Commutativity of addition (`a + b == b + a`)",
          "**Associativity of addition** (`(a + b) + c` vs `a + (b + c)`)",
          "Identity element (`a + 0 == a` for non-NaN)",
          "Sign-flip negation (`-(-a) == a`)"
        ],
        answer: 1,
        explanation: "`(1e20 + (-1e20)) + 1 = 0 + 1 = 1`, whereas `-1e20 + 1` rounds back to `-1e20` giving `1e20 + (-1e20) = 0`, violating associativity."
      },
      {
        id: "coa-s7-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Exact Consecutive Integer Limit (`2^24`)",
        syllabusTopic: "Precision Gap (`ULP`)",
        question: "In IEEE 754 single precision (`23` explicit fraction bits -> `24` bits of significand precision), all positive integers up to `N = 2^24` are exact, while `2^24 + 1` is the very first positive integer NOT representable. What is the exponent `k` (`where 2^k + 1 fails`)?",
        answer: 24,
        explanation: "With `24`-bit significand (`1.xxx...` having `23` fractional bits), between `2^24` and `2^25` only even integers (`step 2`) exist, making `2^24 + 1` (`k = 24`) the very first unrepresentable positive integer."
      },
      {
        id: "coa-s7-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · Subnormals, Zeros & Special Encodings",
        syllabusTopic: "IEEE 754 Special Cases",
        question: "Which IEEE 754 `32`-bit single-precision specifications are **TRUE**?",
        options: [
          "Exponent `E = 0, Fraction = 0` encodes **signed zero** (`+0.0` or `-0.0`, depending on Sign bit)",
          "Exponent `E = 0, Fraction != 0` encodes **subnormal (denormal) numbers** with NO implicit leading `1` (`0.f * 2^(-126)`)",
          "Exponent `E = 255, Fraction = 0` encodes **`+Infinity` or `-Infinity`**",
          "Evaluating `0.0 / 0.0` or `Infinity - Infinity` yields `+Infinity`"
        ],
        answer: [0, 1, 2],
        explanation: "`0.0 / 0.0` and `Inf - Inf` are indeterminate forms yielding **`NaN`** (`E = 255, F != 0`), NOT `+Infinity`."
      },
      {
        id: "coa-s7-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE IEEE 754 · Decimal `1.0` Encoding in Hex",
        syllabusTopic: "IEEE 754 Encoding",
        question: "What is the exact `32`-bit IEEE 754 hexadecimal encoding of `+1.0`?",
        options: [
          "`0x3F800000`",
          "`0x40000000`",
          "`0x3F000000`",
          "`0x00000001`"
        ],
        answer: 0,
        explanation: "`+1.0 = +1.0 * 2^0`: Sign `0`, `E = 0 + 127 = 127 = 0111 1111_2`, Fraction `0`. Bit pattern `0 01111111 000... = 0x3F800000` (`+2.0` is `0x40000000`, `+0.5` is `0x3F000000`)."
      },
      {
        id: "coa-s7-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Count Distinct NaN Patterns (32-bit)",
        syllabusTopic: "NaN Encodings",
        question: "In an `8`-bit mini-float format (`1` sign bit, `3` exponent bits where `E = 7` is Inf/NaN, and `4` fraction bits), how many **distinct `8`-bit patterns** represent **`NaN`** (`considering both + and - sign bits`)?",
        answer: 30,
        explanation: "Fixed `E = 7` (`111_2`). Fraction must be non-zero (`2^4 - 1 = 15` patterns), and Sign can be `0` or `1` (`2` choices). Total `NaN` bit patterns = `2 * 15 = 30`."
      },
      {
        id: "coa-s7-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · Floating-Point Addition Hardware Steps",
        syllabusTopic: "FP Addition Datapath",
        question: "During hardware addition of two normalized floating-point numbers `A + B`, what is the correct **first operational step** before adding their mantissas?",
        options: [
          "Multiply both exponents together",
          "Compare exponents and **shift the significand of the SMALLER-exponent number RIGHT** (`increasing its exponent until exponents match`)",
          "Complement the larger number unconditionally",
          "Normalize before adding"
        ],
        answer: 1,
        explanation: "Alignment shifts the smaller-magnitude operand's significand right by `|e_A - e_B|` bits so both share the larger exponent before integer addition (`then normalize and round`)."
      },
      {
        id: "coa-s7-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Representable Normalized Numbers Count in Mini-Float",
        syllabusTopic: "Custom FP Counting",
        question: "A `10`-bit educational floating-point format uses `1` sign bit, `4` biased exponent bits (`0` reserved for subnormals/zero, `15` for Inf/NaN), and `5` explicit fraction bits. How many **distinct positive (`S = 0`) normalized** values can it represent?",
        answer: 448,
        explanation: "Normal `E` spans `1..14` (`14` exponent values). Each `E` pairs with `2^5 = 32` fraction combinations. Total distinct positive normal floats = `14 * 32 = 448`."
      },
      {
        id: "coa-s7-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE IEEE 754 · Round-to-Nearest-Even Tie Break",
        syllabusTopic: "IEEE Rounding Modes",
        question: "Under IEEE 754 default rounding mode (**Round to Nearest, Ties to Even**), when rounding exact halfway value `2.5` (`midway between 2.0 and 3.0`) to the nearest integer, it rounds to:",
        options: [
          "`3` (always round half up)",
          "**`2`** (because `2` has an **even** least significant retained digit!)",
          "`0`",
          "`2.5` (cannot round)"
        ],
        answer: 1,
        explanation: "Ties-to-Even prevents systematic upward drift by rounding exact halfway values to the neighbor whose least-significant retained bit/digit is **`0` (`even`)**: `2.5 -> 2`, while `3.5 -> 4`."
      },
      {
        id: "coa-s7-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Encode Decimal `-0.375` Biased Exponent",
        syllabusTopic: "IEEE 754 Encoding",
        question: "When encoding `-0.375` (`-3 / 8`) in IEEE 754 single precision (`bias = 127`), what decimal value sits in the `8`-bit **Biased Exponent (`E`)** field?",
        answer: 125,
        explanation: "`0.375 = 3/8 = 0.011_2 = 1.1_2 * 2^(-2)`. True exponent is `-2`, so biased exponent `E = -2 + 127 = 125`."
      },
      {
        id: "coa-s7-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · Implicit Hidden Bit Purpose",
        syllabusTopic: "Hidden 1-Bit Convention",
        question: "Why does IEEE 754 omit storing the leading `'1'` bit before the binary point (`1.ffff...`) in normalized floating-point numbers?",
        options: [
          "To allow leading zeros in normalized numbers",
          "Because every non-zero normalized binary significand ALWAYS begins with `'1'`, saving `1` physical bit per word and giving **`24` bits of precision inside a `23`-bit field**",
          "Because `'1'` cannot be stored in SRAM",
          "To convert biased exponents back to 2's complement"
        ],
        answer: 1,
        explanation: "A normalized base-`2` significand strictly satisfies `1 <= 1.f < 2`, so the integer digit `'1'` is redundant and implied (`free extra precision bit!`)."
      },
      {
        id: "coa-s7-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Total Distinct Values Between `4.0` and `8.0`",
        syllabusTopic: "Floating-Point Spacing",
        question: "Using a tiny `8`-bit float (`1` sign, `4` biased exp, `3` fraction bits), how many **distinct representable numbers** lie in the half-open interval `[4.0, 8.0)` (`from 4.0 inclusive up to 8.0 exclusive`, i.e., one fixed exponent binade `1.xxx * 2^2`)?",
        answer: 8,
        explanation: "Within a single binary exponent binade `[2^k, 2^(k+1))`, only the `3` fraction bits vary, yielding `2^3 = 8` equally spaced values!"
      },
      {
        id: "coa-s7-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · IEEE Comparison & NaN Semantics",
        syllabusTopic: "IEEE Comparisons",
        question: "Under IEEE 754 semantics (`C/Java/Hardware FPU`), which statements are **TRUE**?",
        options: [
          "`+0.0 == -0.0` evaluates to **TRUE**",
          "`NaN == NaN` evaluates to **FALSE** (`NaN` compares unequal to everything including itself!)",
          "Normalized values are ordered cleanly as Sign-Magnitude integers when `Sign = 0`",
          "Overflow during floating-point multiplication (`exponent > E_max`) silently wraps around to negative values like integer overflow"
        ],
        answer: [0, 1, 2],
        explanation: "FP overflow saturates to `+-Infinity` (with overflow exception flag) rather than wrapping modulo `2^n` like integers! `+0.0 == -0.0` is TRUE and `NaN != NaN` is TRUE."
      },
      {
        id: "coa-s7-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Hex Decode `0x41200000`",
        syllabusTopic: "IEEE 754 Decoding",
        question: "What decimal integer is represented by the `32`-bit IEEE 754 single-precision pattern `0x41200000`?",
        answer: 10,
        explanation: "`0x41200000 = 0 10000010 01000...`: Sign `+`, `E = 130` (`true exp = 130 - 127 = 3`), Mantissa `1.01_2 = 1.25`. Value = `+1.25 * 8 = 10`."
      },
      {
        id: "coa-s7-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE IEEE 754 · Double Precision ULP Exponent Gap",
        syllabusTopic: "Double Precision",
        question: "In IEEE 754 **double precision** (`52` explicit fraction bits -> `53` bits of precision), integers are exact up to `2^53`. Between `2^53` and `2^54`, what is the gap (`ULP`) between consecutive representable floats?",
        options: [
          "`1`",
          "`2`",
          "`4`",
          "`0.5`"
        ],
        answer: 1,
        explanation: "`ULP = 2^53 * 2^(-52) = 2`, so only even integers exist in `[2^53, 2^54]`."
      },
      {
        id: "coa-s7-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Smallest Subnormal Exponent Value",
        syllabusTopic: "Subnormals",
        question: "The smallest positive **subnormal** `32`-bit float (`E = 0, fraction = 000...001_2 = 2^(-23)`) has value `2^(-k)`. What is positive integer `k`?",
        answer: 149,
        explanation: "Subnormal value = `(0 + 2^(-23)) * 2^(-126) = 2^(-23 - 126) = 2^(-149)`, so `k = 149`."
      },
      {
        id: "coa-s7-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE IEEE 754 · Why Biased Exponent Over 2's Complement",
        syllabusTopic: "Biased Exponent Rationale",
        question: "Why does IEEE 754 represent the exponent field using **Biased (Excess-K)** encoding instead of 2's complement?",
        options: [
          "2's complement cannot hold negative numbers",
          "Biased encoding keeps exponents as **unsigned non-negative bitstrings** (`0 < 1 < ... < 255`), letting simple integer magnitude comparators compare two positive floats directly!",
          "Biased encoding saves `1` bit in the exponent",
          "2's complement prohibits zero"
        ],
        answer: 1,
        explanation: "With Excess-127, negative true exponents map to `00000001..01111110` while positive map to `10000000..11111110`, preserving lexicographical floating-point ordering (`and making +0 all-zero bits!`)."
      },
      {
        id: "coa-s7-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE IEEE 754 · Guard/Alignment Shift Bits Needed",
        syllabusTopic: "FP Addition Alignment",
        question: "Adding `1.5 * 2^12` and `1.25 * 2^5` requires aligning the smaller operand's mantissa to exponent `12`. By how many bits must `1.25`'s significand be shifted right?",
        answer: 7,
        explanation: "Difference in exponents = `12 - 5 = 7` bits."
      }
    ]
  },

  // =========================================================================
  // SET 8: Datapath Design, Single-Cycle vs Multi-Cycle Control
  // =========================================================================
  {
    setIndex: 7,
    title: "Set 8: Datapath Design, Single-Cycle vs Multi-Cycle Control & Microprogramming",
    subtitle: "Covers Single-Cycle vs Multi-Cycle CPI/clock period tradeoffs, datapath MUX/control signals (`RegDst, ALUSrc, MemToReg, MemWrite`), shared memory vs Harvard, and instruction step latency.",
    checklist: [
      "Single-Cycle `CPI = 1`, yet `T_clk` forced to slowest instruction (`usually LOAD = IF+ID+EX+MEM+WB`)",
      "Multi-Cycle uses shorter clock (`slowest single step`), allows variable CPI (`BEQ=3, R-type=4, LW=5`), shares ONE memory & ONE ALU!",
      "Control signals activate datapath MUXes (`ALUSrc`, `MemToReg`, `RegWrite`, `MemRead`, `PCSrc`)",
    ],
    traps: [
      "A **Single-Cycle** CPU has `CPI = 1` ALWAYS, yet is slower than Multi-Cycle/Pipelined designs because its clock cycle MUST stretch long enough to finish a full `LOAD` (`even fast R-type / Branch instructions wait for the full LOAD duration!`) — AND it CANNOT share one memory for Fetch + Data in the same cycle!",
      "In a Multi-Cycle CPU (`say 500 ps clock`), `R-type = 4 cycles`, `LW = 5`, `SW = 4`, `BEQ = 3`: average `CPI` is weighted by instruction mix (`sum frac_i * cycles_i`).",
    ],
    questions: [
      {
        id: "coa-s8-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Datapath · Single-Cycle Worst-Case Clock Bottleneck",
        syllabusTopic: "Single-Cycle Datapath",
        question: "In a standard **Single-Cycle** MIPS/RISC-V processor where delays are `IF=200 ps, ID=100 ps, EX=200 ps, MEM=200 ps, WB=100 ps`, which instruction determines the processor's minimum clock period `T_clk`?",
        options: [
          "`R-type` (`700 ps`)",
          "**`LOAD (LW)`** (`800 ps`, touching all 5 blocks IF + ID + EX + MEM + WB)",
          "`STORE (SW)` (`700 ps`)",
          "`BEQ` (`500 ps`)"
        ],
        answer: 1,
        explanation: "Every instruction must fit within 1 single-cycle clock tick, so `T_clk` is forced to the longest critical path (`LOAD`, `200+100+200+200+100 = 800 ps`)."
      },
      {
        id: "coa-s8-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Multi-Cycle Weighted CPI Calculation",
        syllabusTopic: "Multi-Cycle Performance",
        question: "A **Multi-Cycle** processor runs with cycle time `2 ns` and takes: `ALU/R-type = 4` cycles (`40%` of mix), `LW = 5` cycles (`20%`), `SW = 4` cycles (`10%`), `Branch = 3` cycles (`30%`). Compute the **Average CPI * 10** (`e.g., if CPI = 3.9, enter 39`).",
        answer: 39,
        explanation: "`CPI = 0.40(4) + 0.20(5) + 0.10(4) + 0.30(3) = 1.6 + 1.0 + 0.4 + 0.9 = 3.9`. `CPI * 10 = 39`."
      },
      {
        id: "coa-s8-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Single vs Multi-Cycle Total Execution Time",
        syllabusTopic: "Execution Time Comparison",
        question: "Using the multi-cycle machine from Q2 (`T_clk = 2 ns`, `CPI = 3.9` -> `avg 7.8 ns/inst`) vs a single-cycle machine (`CPI = 1`, `T_clk = 9 ns`), how many **nanoseconds faster** per `10` instructions is the Multi-Cycle machine (`(Time_Single - Time_Multi) for 10 instructions`)?",
        answer: 12,
        explanation: "Single-cycle time for `10` instructions = `10 * 9 = 90 ns`. Multi-cycle time = `10 * (3.9 * 2) = 78 ns`. Difference = `90 - 78 = 12 ns`."
      },
      {
        id: "coa-s8-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Datapath · Hardware Resource Sharing in Multi-Cycle",
        syllabusTopic: "Multi-Cycle Architecture",
        question: "Why can a **Multi-Cycle** CPU use ONE unified main memory block and ONE main ALU, whereas a **Single-Cycle** CPU needs separate Instruction/Data memories plus separate `PC+4` and Branch-Target adders?",
        options: [
          "Multi-cycle CPUs don't support branches",
          "Because Multi-Cycle executes Instruction Fetch, ALU, and Memory stages in **different clock cycles**, safely reusing the same functional units across cycles via intermediate latches (`IR, MDR, A, B, ALUOut`)",
          "Single-cycle CPUs lack registers",
          "Multi-cycle CPUs double bus width"
        ],
        answer: 1,
        explanation: "Inter-cycle staging registers (`IR, MDR, A, B, ALUOut`) allow the shared memory (`IF in cycle 1, MEM in cycle 4`) and shared ALU (`PC+4 in cycle 1, target in cycle 2, EX in cycle 3`) to be time-multiplexed across clock steps."
      },
      {
        id: "coa-s8-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Control Unit Output Bits Count",
        syllabusTopic: "Control Signals",
        question: "Consider control lines in a classic single-cycle MIPS datapath: `RegDst (1), Branch (1), MemRead (1), MemToReg (1), ALUOp (2), MemWrite (1), ALUSrc (1), RegWrite (1)`. How many total control **wires (`bits`)** exit the Main Control Unit?",
        answer: 9,
        explanation: "`1 + 1 + 1 + 1 + 2 + 1 + 1 + 1 = 9` control bits (`plus Jump if included, here 9`)."
      },
      {
        id: "coa-s8-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Datapath · Single-Cycle Control Signals Per Instruction",
        syllabusTopic: "Datapath Control Settings",
        question: "For a `STORE WORD` (`SW Rt, offset(Rs)`) instruction in a classic single-cycle MIPS datapath (`note: RegDst and MemToReg are X when RegWrite=0`), which control signals MUST equal **`1`**?",
        options: [
          "`MemWrite = 1`",
          "`ALUSrc = 1` (`selects sign-extended offset for Base + Offset`)",
          "`RegWrite = 1`",
          "`MemRead = 1`"
        ],
        answer: [0, 1],
        explanation: "`SW` writes to memory (`MemWrite=1`) and computes `Rs + imm` via ALU (`ALUSrc=1`). It does NOT write a register (`RegWrite=0`) and does NOT read memory (`MemRead=0`)."
      },
      {
        id: "coa-s8-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Datapath · ALUOp Decoding Hierarchy",
        syllabusTopic: "2-Level Control Decoding",
        question: "Why is ALU control split into two stages (`Main Control -> 2-bit ALUOp -> Local ALU Control examining 6-bit funct field`)?",
        options: [
          "To slow down the critical path",
          "To keep the Main Control decoder small and independent of all R-type `funct` opcodes (`Main Control only outputs 00=add, 01=sub, 10=look at funct`)",
          "Because `LW` uses `funct` bits",
          "Because RAM cannot store 6 bits"
        ],
        answer: 1,
        explanation: "2-level control prevents opcode decoding fan-in explosion (`Main Control inspects only opcode`, `ALU Control inspects funct only when ALUOp = 10`)."
      },
      {
        id: "coa-s8-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Branch Target Adder Left-Shift",
        syllabusTopic: "Branch Target Hardware",
        question: "A `32`-bit MIPS processor has `PC = 0x00400010` (`next PC+4 = 0x00400014`). A `BEQ` instruction encodes immediate field `imm = 5` (`5` word instructions forward -> shifted left by `2` = `+20` bytes). What is the **decimal offset in bytes** added to `PC + 4` (`0x00400014`)?",
        answer: 20,
        explanation: "Word-aligned branch offset shifts `imm` left by `2` (`* 4`): `5 << 2 = 20` bytes (`target = 0x00400028`)."
      },
      {
        id: "coa-s8-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Datapath · Multi-Cycle Inter-Cycle Register Purpose",
        syllabusTopic: "Multi-Cycle Latches",
        question: "Why is `IR` (Instruction Register) explicitly **write-enabled (`IRWrite`)** in Cycle 1 only of a Multi-Cycle CPU (`unlike A, B, MDR, ALUOut which write unconditionally every cycle`)?",
        options: [
          "`IR` must hold the current instruction bits **unchanged** across Cycles `2..5` while the shared memory fetches data (`e.g. during LW`)",
          "`IR` is read-only",
          "`IR` writes only during R-type",
          "`A` and `B` hold the instruction opcode"
        ],
        answer: 0,
        explanation: "In Cycle 4 of `LW`, the shared Memory outputs DATA (`not an instruction!`); if `IR` wrote every cycle without `IRWrite`, the loaded data would clobber the instruction register!"
      },
      {
        id: "coa-s8-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Single-Cycle Datapath Component Latency",
        syllabusTopic: "Single-Cycle Timing",
        question: "Given delays: Instruction Mem = `250 ps`, Reg File Read = `150 ps`, ALU = `200 ps`, Data Mem = `250 ps`, Reg File Write = `100 ps` (`MUX/sign-ext negligible`). What is the minimum Single-Cycle clock period `T_clk` (in `ps`)?",
        answer: 950,
        explanation: "Worst-case path (`LW`): `250 (IM) + 150 (RF Read) + 200 (ALU) + 250 (DM) + 100 (RF Write) = 950 ps`."
      },
      {
        id: "coa-s8-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Datapath · Stuck-at-Fault Diagnostic on `MemToReg`",
        syllabusTopic: "Datapath Debugging",
        question: "Suppose a hardware defect causes **`MemToReg` MUX select to be permanently STUCK-AT-`0`** (`always routing ALU result instead of Data Memory output to the Register File write port`). Which instruction class STILL executes **completely correctly**, and which fails?",
        options: [
          "`LW` works; `ADD` fails",
          "**`ADD / SUB` (R-type ALU instructions) & `SW`/`BEQ` work; `LW` fails** (writes address `Rs+imm` into `Rt` instead of loaded memory data!)",
          "Both `LW` and `ADD` fail",
          "Only `BEQ` fails"
        ],
        answer: 1,
        explanation: "`R-type` selects `MemToReg = 0` anyway (`ALU -> Rd`), `SW/BEQ` don't write registers (`RegWrite=0`), whereas `LW` relies on `MemToReg = 1` and breaks!"
      },
      {
        id: "coa-s8-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Multi-Cycle FSM Steps for `BEQ` vs `LW`",
        syllabusTopic: "Multi-Cycle FSM",
        question: "In the standard `5`-stage Multi-Cycle MIPS FSM (`Cycle 1: Fetch, Cycle 2: Decode/Target, Cycle 3: Execute, Cycle 4: Mem, Cycle 5: Writeback`), `LW` uses `5` cycles, `R-type` uses `4`, and `BEQ` uses `3`. On `2` consecutive `LW` instructions followed by `3` `BEQ` instructions and `2` `R-type` instructions (`7` instructions total), how many **total clock cycles** elapse?",
        answer: 27,
        explanation: "`2(5) + 3(3) + 2(4) = 10 + 9 + 8 = 27` clock cycles."
      },
      {
        id: "coa-s8-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Datapath · Zero Flag Output During Branch Execution",
        syllabusTopic: "Branch Condition Check",
        question: "How does a MIPS single-cycle datapath evaluate `BEQ Rs, Rt, label` during the Execute step?",
        options: [
          "Computes `Rs + Rt` and checks Carry flag",
          "Subtracts **`Rs - Rt`** in the main ALU and ANDs `Branch` control with ALU **`Zero` flag** (`PCSrc = Branch . Zero`)",
          "Uses Data Memory to compare `Rs` and `Rt`",
          "Multiplies `Rs * Rt`"
        ],
        answer: 1,
        explanation: "`Rs == Rt <=> Rs - Rt == 0` (`ALU sets Zero = 1`), so `PCSrc = Branch . Zero` routes `PC_branch` into `PC`!"
      },
      {
        id: "coa-s8-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Stuck-at-`1` Fault on `ALUSrc`",
        syllabusTopic: "Datapath Fault Analysis",
        question: "Consider `4` instructions: `ADD $t0, $t1, $t2`, `ADDI $t0, $t1, 10`, `LW $t0, 4($t1)`, `SW $t0, 4($t1)`. If `ALUSrc` is permanently **stuck-at-`1`** (forcing the 2nd ALU operand to always come from the sign-extended immediate), how many of those `4` instructions STILL function properly?",
        answer: 3,
        explanation: "`ADDI`, `LW`, and `SW` all normally require `ALUSrc = 1` (`immediate offset`), so all `3` work; only `ADD` (`needs register $t2 via ALUSrc = 0`) breaks!"
      },
      {
        id: "coa-s8-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Datapath · Multi-Cycle Datapath Hardware Components",
        syllabusTopic: "Multi-Cycle Requirements",
        question: "Which components are **present in a Multi-Cycle datapath yet ABSENT from a Single-Cycle datapath**?",
        options: [
          "Intermediate non-architectural latches (`IR`, `MDR`, `A`, `B`, `ALUOut`) capturing stage outputs between clock cycles",
          "A MUX (`IorD`) selecting between `PC` (instruction fetch) and `ALUOut` (data access) to drive the **unified single Memory**",
          "An `ALUSrcA` MUX allowing `PC` to use the single shared ALU for `PC + 4` and branch target computation",
          "A separate second dedicated Instruction Memory unit"
        ],
        answer: [0, 1, 2],
        explanation: "Multi-Cycle removes the duplicate Instruction Memory and duplicate adders by adding `IR/MDR/A/B/ALUOut` latches plus `IorD` and `ALUSrcA` MUXes."
      },
      {
        id: "coa-s8-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Sign Extender Width Expansion",
        syllabusTopic: "Sign Extension Hardware",
        question: "In a `64`-bit RISC datapath, a `12`-bit signed immediate `0x805` (`MSB = 1`) is sign-extended to `64` bits before entering the ALU. How many bits in the upper `52` positions (`bits 63..12`) are set to **`1`**?",
        answer: 52,
        explanation: "`0x805 = 1000 0000 0101_2` (`MSB = 1`), so sign extension replicates `1` across all `64 - 12 = 52` upper bit positions."
      },
      {
        id: "coa-s8-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Datapath · Jump Unconditional Execution Cycles",
        syllabusTopic: "Jump Instruction Steps",
        question: "In a Multi-Cycle MIPS machine (`Cycle 1: IF, Cycle 2: ID/Decode`), how many cycles total does unconditional **`JUMP (J target)`** take?",
        options: [
          "`2` cycles",
          "**`3` cycles** (`Cycle 1 Fetch, Cycle 2 Decode, Cycle 3 Jump Completion: PCWrite, PCSource = 10`)",
          "`5` cycles",
          "`1` cycle"
        ],
        answer: 1,
        explanation: "`J` completes right at Cycle `3` (same `3`-cycle duration as `BEQ`, updating `PC <- {PC[31:28], instr[25:0], 00}` without needing ALU subtraction)."
      },
      {
        id: "coa-s8-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · Register File Write-Enable Gating",
        syllabusTopic: "Control Logic",
        question: "Out of the `6` standard instructions `{ADD, SUB, LW, SW, BEQ, J}`, for how many instructions is **`RegWrite = 1`** (`writes a destination register`)?",
        answer: 3,
        explanation: "`ADD`, `SUB`, and `LW` write back to a register (`3` instructions), whereas `SW`, `BEQ`, and `J` have `RegWrite = 0`."
      },
      {
        id: "coa-s8-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Datapath · Why Multi-Cycle Cycle Time Matches Slowest Stage",
        syllabusTopic: "Multi-Cycle Clock Rate",
        question: "In a Multi-Cycle CPU (`IF=250 ps, ID=100 ps, EX=200 ps, MEM=250 ps, WB=100 ps`, ignoring latch setup), what is the **shortest possible Multi-Cycle clock period**?",
        options: [
          "`100 ps`",
          "**`250 ps`** (`max of stage latencies`)",
          "`900 ps`",
          "`200 ps`"
        ],
        answer: 1,
        explanation: "Every clock cycle must accommodate the slowest individual step (`max(250, 100, 200, 250, 100) = 250 ps`)."
      },
      {
        id: "coa-s8-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Datapath · MIPS `RegDst` MUX Stuck-at-0 Fault",
        syllabusTopic: "Fault Diagnosis",
        question: "Consider `4` instructions: `LW $s0, 0($t0)`, `ADDI $s1, $t0, 5`, `ADD $s2, $t0, $t1`, `SW $s3, 8($t0)`. If **`RegDst`** is permanently stuck at `0` (`selecting bits [20:16] = Rt` instead of `[15:11] = Rd`), how many of those `4` instructions still work properly?",
        answer: 3,
        explanation: "`LW` (`RegDst=0 -> Rt`), `ADDI` (`RegDst=0 -> Rt`), and `SW` (`RegWrite=0`, `RegDst=X`) all work cleanly; ONLY `ADD` (R-type needing `RegDst=1 -> Rd`) breaks!"
      }
    ]
  },

  // =========================================================================
  // SET 9: Hardwired vs Vertical/Horizontal Microprogrammed Control Units
  // =========================================================================
  {
    setIndex: 8,
    title: "Set 9: Hardwired vs Vertical/Horizontal Microprogrammed Control Units",
    subtitle: "Covers Hardwired control (PLA/state-counter) vs Microprogrammed control (`Control Store ROM`), Horizontal (unencoded, wide word, parallel signals) vs Vertical (encoded, narrow, decoders) microinstructions.",
    checklist: [
      "**Hardwired**: combinational logic (`fast, rigid, RISC`); **Microprogrammed**: Control Memory `CM` (`flexible, easy bugs fix/CISC, slower due to CM read`)",
      "**Horizontal** microinstruction: `1` bit per control line (`maximum parallelism, zero external decoding, widest word`)",
      "**Vertical** microinstruction: encoded fields (`ceil(log2 M)` bits per mutually exclusive group -> `narrow word, requires decoders, less parallelism`)",
    ],
    traps: [
      "To calculate **Vertical vs Horizontal Control Word width**, identify mutually exclusive signal groups (`1` out of `k` active at once -> **`ceil(log2(k + 1))` bits** if `'no-op / none active'` is needed, or `ceil(log2 k)` if exact `k` states exist!) vs unencoded Horizontal (**`sum(k)` bits**)!",
      "Don't forget to include the **Next-Address (`Branch/Sequencing`)** field and **Condition Select** bits when summing total Control Memory word width!",
    ],
    questions: [
      {
        id: "coa-s9-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Unit · Hardwired vs Microprogrammed Tradeoff",
        syllabusTopic: "Hardwired vs Microprogrammed",
        question: "Why do high-frequency **RISC** processors almost universally use **Hardwired Control** rather than Microprogrammed Control?",
        options: [
          "Hardwired control makes adding complex instructions later easier",
          "Hardwired combinational/FSM decoding generates control signals **faster** (single-cycle speed without Control Memory ROM access delay) for simple uniform instructions",
          "Microprogrammed control cannot drive an ALU",
          "Hardwired control uses zero logic gates"
        ],
        answer: 1,
        explanation: "Hardwired control generates signals at pure combinational gate speed, avoiding the slower microinstruction Control Store (`ROM/RAM`) lookup cycle."
      },
      {
        id: "coa-s9-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Horizontal vs Vertical Control Memory Size",
        syllabusTopic: "Horizontal vs Vertical Microcode",
        question: "A CPU has `64` mutually exclusive control signals partitioned into `8` groups of `8` mutually exclusive signals each (with `1` extra `'none active'` state needed per group? No: `8` mutually exclusive signals where `'none'` is NOT needed, OR take explicit count: `8` signals per group -> `log2(8) = 3` bits per group encoded!). Assume Control Store has `128` microinstructions, `1`-bit Branch Condition, and `7`-bit Next-Address field. How many bits wide is ONE **Vertical** microinstruction (`3*8 + 1 + 7`), vs ONE **Horizontal** microinstruction (`64 + 1 + 7`)? Enter `(Horizontal_width - Vertical_width)`.",
        answer: 40,
        explanation: "Horizontal stores `64 + 1 + 7 = 72` bits/word; Vertical encodes each group of `8` signals into `log2(8) = 3` bits (`8 * 3 = 24` bits) + `1 + 7 = 32` bits/word. Difference = `72 - 32 = 40` bits!"
      },
      {
        id: "coa-s9-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Total Control Store ROM Bits",
        syllabusTopic: "Control Store Sizing",
        question: "A CPU has `256` microinstructions in Control Memory (`CM`). Each horizontal microinstruction uses `45` control-signal bits, `3` branch-condition select bits (selecting `1` of `8` flags), and an explicit Next-Address field (`log2(256)` bits). What is the total size of Control Memory in **kilobits** (`1 Kbit = 1024 bits`)?",
        answer: 14,
        explanation: "Next-address takes `log2(256) = 8` bits. Microinstruction width = `45 + 3 + 8 = 56` bits. Total CM = `(256 * 56) / 1024 = 56 / 4 = 14 Kbits`."
      },
      {
        id: "coa-s9-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Microprogramming · Horizontal Microinstruction Parallelism",
        syllabusTopic: "Microinstruction Formats",
        question: "What is the key performance benefit of a **Horizontal** microinstruction format over a **Vertical** format?",
        options: [
          "Uses far less ROM memory space",
          "Supports **maximum concurrent control-signal activation** in a single clock step with minimal/zero decoder delay",
          "Eliminates the microprogram counter (`mu PC`)",
          "Automatically compresses opcodes"
        ],
        answer: 1,
        explanation: "Because every bit drives a distinct control wire directly (`no decoder bottleneck`), Horizontal format activates many arbitrary micro-operations simultaneously per cycle."
      },
      {
        id: "coa-s9-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Mutually Exclusive Encoding With None-Active",
        syllabusTopic: "Control Signal Encoding",
        question: "A processor has `4` mutually exclusive groups of control signals containing `7`, `15`, `3`, and `10` signals respectively. If **EACH group also needs an idle (`all-inactive`) code** (`i.e., 8, 16, 4, 11 states`), what is the minimum number of bits required in a **Vertical** encoded control field (`sum ceil(log2(k_i + 1))`)?",
        answer: 13,
        explanation: "`ceil(log2(7+1)) = 3`; `ceil(log2(15+1)) = 4`; `ceil(log2(3+1)) = 2`; `ceil(log2(10+1)) = 4`. Sum = `3 + 4 + 2 + 4 = 13` bits (`vs 7+15+3+10 = 35` horizontal bits!)."
      },
      {
        id: "coa-s9-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Control Unit · Micro-Program Sequencer Components",
        syllabusTopic: "Microsequencer Architecture",
        question: "Which components normally exist inside a **Microprogrammed Control Unit**?",
        options: [
          "Control Memory (`ROM / writable RAM` storing microprograms for every machine instruction)",
          "Microprogram Counter (`uPC`) / Control Address Register (`CAR`) holding the address of the next microinstruction",
          "Control Data Register (`CDR` / Microinstruction Register) latching the fetched microinstruction",
          "An L1 Data Cache inside the Control Store exclusively for user floats"
        ],
        answer: [0, 1, 2],
        explanation: "A microprogrammed controller consists of `CAR` (`uPC`), Control Memory, `CDR` (`uIR`), and a next-address sequencer MUX (`no L1 user float data cache!`)."
      },
      {
        id: "coa-s9-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Microprogramming · Two-Level Nanoprogramming (Motorola 68000)",
        syllabusTopic: "Nanoprogramming",
        question: "In **Two-Level Control (`Nanoprogramming`**, used in Motorola `68000`), narrow **vertical** microinstructions hold pointers into a wide **horizontal** **Nano-Memory**. What problem does this solve?",
        options: [
          "Reduces total Control Store silicon area drastically when many microinstructions reuse identical wide horizontal control bit-patterns",
          "Eliminates the ALU",
          "Doubles integer register width",
          "Converts RISC into Stack ISA"
        ],
        answer: 0,
        explanation: "Deduplicating repeated wide horizontal vectors into a tiny Nano-ROM while keeping vertical indices in Micro-ROM achieves huge ROM compression at the price of 2 table reads."
      },
      {
        id: "coa-s9-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Decoder Hardware for Vertical Fields",
        syllabusTopic: "Vertical Decoder Count",
        question: "A vertical microinstruction splits into `3` encoded fields of widths `4`, `3`, and `2` bits feeding external hardware decoders (`4:16`, `3:8`, and `2:4`). What is the **maximum total number of distinct control wires** generated by these `3` decoders?",
        answer: 28,
        explanation: "`2^4 + 2^3 + 2^2 = 16 + 8 + 4 = 28` control wires."
      },
      {
        id: "coa-s9-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Microprogramming · Wilkes Microinstruction Design",
        syllabusTopic: "Microcode Sequencing",
        question: "How does a classic **Wilkes-style Horizontal Control Unit** map a fetched machine opcode (`IR`) to the starting address of that instruction's micro-routine in Control Memory?",
        options: [
          "Linear search through all Control Memory addresses",
          "**Mapping ROM / PLA** (or direct bit shifting/concatenation of `opcode` into `CAR`)",
          "Page fault exception",
          "Counting clock edges with a Ripple counter"
        ],
        answer: 1,
        explanation: "Instruction decode passes the machine opcode through a small Mapping Table (`or bit-shift e.g. {0, opcode, 00}`) directly into `CAR` to jump straight to that instruction's micro-routine."
      },
      {
        id: "coa-s9-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Unit · Hardwired State Counter T-States",
        syllabusTopic: "Hardwired Step Counter",
        question: "A hardwired multi-cycle controller uses a `3`-bit sequence step counter (`T0..T7`) cleared at the end of every instruction. If `T_0, T_1, T_2` perform Fetch+Decode, and an instruction requires `5` additional execution T-states (`T_3..T_7`), how many total clock cycles does that instruction take?",
        answer: 8,
        explanation: "States `T_0` through `T_7` total `8` clock cycles (`at T_7`, counter resets to `T_0`)."
      },
      {
        id: "coa-s9-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Microprogramming · Writeable Control Store (Microcode Patches)",
        syllabusTopic: "Writable Microcode",
        question: "Modern CPUs (`x86` microcode updates loaded by BIOS/OS) include a small SRAM **Writable Control Store (`microcode patch RAM`)** alongside the base ROM primarily to:",
        options: [
          "Store user files",
          "**Fix CPU silicon errata/bugs and add security mitigations (`Spectre/Meltdown`)** post-manufacture without respining hardware",
          "Cache TCP packets",
          "Replace main DRAM"
        ],
        answer: 1,
        explanation: "Patchable microcode lets vendors update complex micro-instruction sequences in the field to fix hardware errata safely."
      },
      {
        id: "coa-s9-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Implicit Increment Sequencing Savings",
        syllabusTopic: "Next-Address Savings",
        question: "Suppose `512` microinstructions sit in Control Memory. By using a `uPC` (`+1` incrementer) + a `1`-bit `Branch/Next` select bit instead of storing a full explicit Next-Address in every non-branch word (`say only branch u-ops overwrite uPC`), how many bits wide is the explicit address field if kept only in branch format (`log2(512)`)?",
        answer: 9,
        explanation: "`log2(512) = 9` bits address any of the `512` words in Control Memory."
      },
      {
        id: "coa-s9-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Unit · Bit-Slice vs PLA Hardwired Implementation",
        syllabusTopic: "Hardwired Logic",
        question: "In a **Hardwired Control Unit**, the control-signal boolean equations (`e.g., PCWrite = T0 + (BEQ . Z . T2)`) are evaluated cleanly by feeding `(Instruction Decoder outputs, Timing T-state, Status Flags)` into:",
        options: [
          "A multi-output **combinational logic network / PLA**",
          "A slow magnetic tape",
          "A ripple carry counter only",
          "An IEEE 754 multiplier"
        ],
        answer: 0,
        explanation: "Hardwired control maps `(IR_opcode, Step T_i, Flags)` combinationally via AND-OR gates or a PLA directly onto output control lines."
      },
      {
        id: "coa-s9-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Microinstruction Execution Rate",
        syllabusTopic: "Control Store Speed",
        question: "A microprogrammed machine executes an instruction in `6` microinstructions, where Control Memory access + decode takes `5 ns` per microinstruction (`200 MHz` micro-clock). What is the total time (in `ns`) to execute one instruction?",
        answer: 30,
        explanation: "`6` microinstructions × `5 ns` = `30 ns`."
      },
      {
        id: "coa-s9-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Microprogramming · Comparing Hardwired, Horizontal, and Vertical",
        syllabusTopic: "Control Architectures Comparison",
        question: "Which comparative statements are **TRUE**?",
        options: [
          "Speed order (fastest to slowest control signal generation): `Hardwired > Horizontal Microprogrammed > Vertical Microprogrammed`",
          "Memory footprint order (smallest to largest Control Store ROM): `Vertical < Horizontal`",
          "Design flexibility / ease of modifying ISA instructions: `Microprogrammed > Hardwired`",
          "Horizontal microcode requires an external `k:2^k` decoder for EVERY control signal"
        ],
        answer: [0, 1, 2],
        explanation: "Horizontal microcode assigns `1` dedicated bit directly to each wire (`requiring ZERO decoders`), making it faster than Vertical (`which must pass through decoders`) while occupying wider Control ROM."
      },
      {
        id: "coa-s9-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Mixed Encoding `5` Groups",
        syllabusTopic: "Mixed Microcode Width",
        question: "A CPU has `32` control signals divided into `4` mutually exclusive groups of size `8` each (`4 * 8 = 32`), plus `4` standalone signals that must operate freely in parallel (`unencoded`). Including a `6`-bit Next-Address field (`no extra idle code needed in the 4 groups`), what is the minimum **total microinstruction width (in bits)**?",
        answer: 22,
        explanation: "`4` groups × `log2(8) = 3` bits = `12` encoded bits + `4` standalone parallel bits + `6` Next-Address bits = `12 + 4 + 6 = 22` bits."
      },
      {
        id: "coa-s9-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Control Unit · One-Hot vs Binary State Encoding in Hardwired FSM",
        syllabusTopic: "FSM Control Encoding",
        question: "Why do many FPGA and high-speed Hardwired control FSMs prefer **One-Hot timing ring counters (`T_0..T_{k-1}`)** over compact binary timing counters (`log2 k` flip-flops + decoder)?",
        options: [
          "One-hot uses fewer flip-flops",
          "One-hot signals `T_i` are **directly available straight from flip-flop `Q_i`** with zero decoding gate delay",
          "One-hot eliminates the clock signal",
          "Binary counters cannot reset"
        ],
        answer: 1,
        explanation: "A `k`-bit ring counter provides `T_0..T_{k-1}` directly at flip-flop outputs without extra decoder delay (`saving critical-path latency`)."
      },
      {
        id: "coa-s9-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Control Store Bytes Calculation",
        syllabusTopic: "ROM Capacity Bytes",
        question: "A Control Memory stores `1024` horizontal microinstructions, each `64` bits (`8` bytes) wide. What is the Control Memory size in **KB** (`kilobytes, 1 KB = 1024 bytes`)?",
        answer: 8,
        explanation: "`1024` words × `8` bytes/word = `8192` bytes = `8 KB`."
      },
      {
        id: "coa-s9-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Microprogramming · Conditional Micro-Branching",
        syllabusTopic: "Micro-Branching",
        question: "How does a microinstruction implement a conditional test like `if (Zero_Flag == 1) goto uAddr_Target else uPC + 1`?",
        options: [
          "Halt the CPU and ask the OS",
          "A `Condition-Select` field picks the `Zero` flag via a `MUX` to steer the `CAR/uPC` Next-Address MUX between `uAddr_Target` and `uPC + 1`",
          "Overwrite the instruction register `IR`",
          "Push `uPC` to user RAM"
        ],
        answer: 1,
        explanation: "Condition-Select MUX checks the tested CPU status bit and switches `CAR`'s input between sequential `uPC + 1` and the micro-branch target."
      },
      {
        id: "coa-s9-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Microprogramming · Horizontal vs Vertical Decoder Inputs",
        syllabusTopic: "Control Decoder Inputs",
        question: "If a single Vertical field encodes `32` mutually exclusive signals (`plus 0 for 'none'`, i.e., `33` total combinations), how many bits wide must that Vertical field be (`ceil(log2 33)`)?",
        answer: 6,
        explanation: "`2^5 = 32 < 33 <= 64 = 2^6`, requiring `6` bits."
      }
    ]
  },

  // =========================================================================
  // SET 10: Instruction Pipelining — Stage Throughput, Speedup & Latch Overhead
  // =========================================================================
  {
    setIndex: 9,
    title: "Set 10: Instruction Pipelining — Stage Throughput, Speedup & Latch Overhead",
    subtitle: "Covers k-stage pipeline execution time (`(k + N - 1) * T_pipe`), inter-stage buffer latch overhead, unbalanced stage delays (`max(d_i) + t_latch`), throughput, and ideal vs finite speedup.",
    checklist: [
      "`T_pipe = max(stage_delays) + t_latch` (EVERY stage gets padded up to `T_pipe`!)",
      "Total time to finish `N` independent instructions in `k`-stage pipeline: **`(k + N - 1) * T_pipe`** cycles",
      "Speedup `S = (N * T_non_pipe) / ((k + N - 1) * T_pipe)` -> approaches `T_non_pipe / T_pipe` (`<= k`) as `N -> inf`",
    ],
    traps: [
      "**Pipeline Latch Overhead Trap**: Splitting a `10 ns` combinational path into `5` equal `2 ns` stages with **`0.5 ns` inter-stage latch delay** gives `T_pipe = 2 + 0.5 = 2.5 ns` (Speedup = `10 / 2.5 = 4x`, NOT `5x`!).",
      "**Unbalanced Stages Trap**: A non-pipelined processor does NOT necessarily have latency equal to `k * max_stage` — its non-pipelined time is `sum(stage_delays)` (with ZERO latch overhead!), which can make balanced speedup strictly LESS than `k`!",
    ],
    questions: [
      {
        id: "coa-s10-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Stage Delay With Buffer Overhead",
        syllabusTopic: "Pipeline Clock Period",
        question: "A `4`-stage pipeline has combinational stage delays `(5, 7, 4, 8)` ns, and an inter-stage pipeline register delay of `2 ns` per stage (`added to max stage delay`). What is the **maximum clock frequency** (in **`MHz`**) of this pipeline (`1 / T_pipe`)?",
        answer: 100,
        explanation: "`T_pipe = max(5, 7, 4, 8) + 2 = 8 + 2 = 10 ns`, giving `f_max = 1 / (10 ns) = 100 MHz`."
      },
      {
        id: "coa-s10-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Finite Batch `N` Instruction Latency",
        syllabusTopic: "Pipeline Execution Time",
        question: "How many clock cycles does a `6`-stage ideal pipeline (no hazards) require to execute a sequence of **`100`** independent instructions completely (`first enters at cycle 1, last exits WB`)?",
        answer: 105,
        explanation: "Formula: `k + (N - 1) = 6 + 99 = 105` clock cycles."
      },
      {
        id: "coa-s10-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Pipelining · Single-Instruction Latency Effect",
        syllabusTopic: "Latency vs Throughput",
        question: "When converting a single-cycle processor (`T_comb = 20 ns`) into a `5`-stage pipelined processor (`4 ns` per stage + `1 ns` latch delay each = `5 ns` clock), what happens to **(a) Latency of 1 instruction** and **(b) Steady-state Instruction Throughput**?",
        options: [
          "Single-instruction latency improves `4x`; throughput improves `4x`",
          "Single-instruction latency **WORSENS (`increases from 20 ns to 25 ns`!)**, while steady-state throughput improves **`4x`** (`1 inst / 5 ns` vs `1 inst / 20 ns`)",
          "Both improve `5x`",
          "Latency stays `20 ns`; throughput increases `5x`"
        ],
        answer: 1,
        explanation: "Pipelining NEVER speeds up an individual instruction (latch overheads actually increase `1`-instruction latency from `20 ns` to `5 * 5 = 25 ns`!), yet increases overall **throughput** (`instructions/sec`) by `20 / 5 = 4x`."
      },
      {
        id: "coa-s10-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Finite Stream Speedup Over Non-Pipelined",
        syllabusTopic: "Pipeline Speedup",
        question: "A non-pipelined processor executes each instruction in `50 ns`. Converting it into a balanced `5`-stage pipeline gives a `10 ns` clock cycle (`zero latch delay`). What is the exact **speedup** when executing a burst of **`N = 16`** instructions?",
        answer: 4,
        explanation: "Non-pipelined `16` instructions = `16 * 50 = 800 ns`. Pipelined `16` instructions = `(5 + 16 - 1) * 10 = 20 * 10 = 200 ns`. Speedup = `800 / 200 = 4`."
      },
      {
        id: "coa-s10-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pipelining · Unbalanced Stage Bottleneck",
        syllabusTopic: "Stage Splitting Optimization",
        question: "A `4`-stage pipeline has stage latencies `(4 ns, 4 ns, 10 ns, 2 ns)` (`sum = 20 ns`, zero latch delay). If we split ONLY the bottleneck `10 ns` stage into two balanced `5 ns` stages (making a `5`-stage pipeline `(4, 4, 5, 5, 2)`), what happens to steady-state instruction throughput?",
        options: [
          "Stays `100 MHz`",
          "**Doubles from `100 MHz` (`1/10 ns`) to `200 MHz` (`1/5 ns`)!**",
          "Increases by `25%` (`from 4 to 5 stages`)",
          "Drops by `50%`"
        ],
        answer: 1,
        explanation: "Splitting the bottleneck `10 ns` stage drops `T_pipe` from `10 ns` (`100 MHz`) to `5 ns` (`200 MHz`), doubling throughput (`100%` speedup!) even though total stage count only rose from `4 -> 5`!"
      },
      {
        id: "coa-s10-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Pipelining · Fundamental Pipeline Properties",
        syllabusTopic: "Pipeline Concepts",
        question: "Which statements about `k`-stage instruction pipelining are **TRUE**?",
        options: [
          "Ideal CPI in steady state (without hazards) is **`1`** (`1` instruction completes every clock edge once full)",
          "Inter-stage pipeline registers (`IF/ID, ID/EX, EX/MEM, MEM/WB`) hold BOTH decoded control signals AND data/PC values cleanly between cycles",
          "If latch overhead `t_latch > 0`, adding infinitely many pipeline stages (`k -> inf`) pushes `T_pipe -> t_latch`, bounding speedup strictly above zero (`< T_comb / t_latch`)",
          "Adding more pipeline stages always reduces single-instruction completion latency"
        ],
        answer: [0, 1, 2],
        explanation: "More stages add latch overhead per stage, **increasing** individual instruction latency (`k * (T/k + t_latch) = T + k*t_latch`). Options A, B, C are core pipeline theorems."
      },
      {
        id: "coa-s10-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Pipeline Register Count",
        syllabusTopic: "Pipeline Latches",
        question: "In a `7`-stage instruction pipeline (`IF1, IF2, ID, EX, MEM1, MEM2, WB`), how many **inter-stage pipeline registers** separate the stages?",
        answer: 6,
        explanation: "`k` stages are separated by `k - 1 = 7 - 1 = 6` inter-stage pipeline registers."
      },
      {
        id: "coa-s10-q8",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pipelining · Non-Pipelined Sum vs Pipelined Max",
        syllabusTopic: "Unbalanced Speedup",
        question: "A processor's combinational datapath steps take `(2, 3, 5, 3, 2)` ns (`non-pipelined = 15 ns`). Turned into a `5`-stage pipeline with zero latch delay (`T_pipe = 5 ns`), what is the **maximum asymptotic speedup (`N -> inf`)**?",
        options: [
          "`5.0`",
          "**`3.0`** (`15 ns / 5 ns = 3.0`, strictly less than `k = 5` due to stage imbalance!)",
          "`7.5`",
          "`1.5`"
        ],
        answer: 1,
        explanation: "`T_non_pipe = 2+3+5+3+2 = 15 ns`. `T_pipe = max(2, 3, 5, 3, 2) = 5 ns`. Asymptotic speedup = `15 / 5 = 3.0` (`< 5` because stages aren't equal!)."
      },
      {
        id: "coa-s10-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Superscalar Ideal IPC Calculation",
        syllabusTopic: "Superscalar Throughput",
        question: "An ideal **`4`-way Superscalar** `5`-stage pipelined processor (`fetches and retires up to 4 instructions per cycle`, `CPI = 0.25`) runs at `2 GHz`. In steady state with zero hazards, how many **billion instructions per second (`GIPS`)** does it execute?",
        answer: 8,
        explanation: "`4` instructions/cycle × `2 * 10^9` cycles/sec = `8 * 10^9` inst/sec = `8 GIPS`."
      },
      {
        id: "coa-s10-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Optimal Latch-Constrained Pipeline Speedup",
        syllabusTopic: "Latch-Limited Speedup",
        question: "A combinational logic block takes `60 ns` (`non-pipelined`). Dividing it evenly into `k = 10` pipeline stages (`6 ns` per stage) where each pipeline register adds `2 ns` latch delay gives `T_pipe = 6 + 2 = 8 ns`. What is `10 * (Asymptotic Speedup)` (`i.e. 10 * 60 / 8`)?",
        answer: 75,
        explanation: "`T_pipe = 60/10 + 2 = 8 ns`. Asymptotic speedup = `60 / 8 = 7.5`. Multiplying by `10` gives `75`."
      },
      {
        id: "coa-s10-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Pipelining · Pipeline Utilization / Reservation Table",
        syllabusTopic: "Pipeline Reservation Tables",
        question: "In a `5`-stage pipeline processing `N = 5` consecutive independent instructions, during which clock cycle (`1`-based) are **ALL `5` stages simultaneously busy** (`100%` utilization)?",
        options: [
          "Cycle `1`",
          "**Cycle `5`** (`Inst 1 in WB, Inst 2 in MEM, Inst 3 in EX, Inst 4 in ID, Inst 5 in IF`)",
          "Cycle `9`",
          "Cycles `1` through `9`"
        ],
        answer: 1,
        explanation: "The pipeline fills across cycles `1..4` and reaches full `100%` occupancy (`all 5 stages busy`) strictly at Cycle `5` before draining in cycles `6..9`."
      },
      {
        id: "coa-s10-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Arithmetic Pipeline Latency With Multiple Units",
        syllabusTopic: "Pipeline Timing",
        question: "A floating-point adder pipeline has `4` stages taking `(15, 20, 25, 10)` ns plus `5 ns` latch delay per stage. How long (in **`ns`**) does it take to process a vector of **`12`** independent floating-point additions completely?",
        answer: 450,
        explanation: "`T_pipe = max(15, 20, 25, 10) + 5 = 25 + 5 = 30 ns`. Total cycles for `N = 12` vectors in `k = 4` stages = `4 + 12 - 1 = 15` cycles. Total time = `15 * 30 = 450 ns`."
      },
      {
        id: "coa-s10-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pipelining · Why Control Signals Propagate Along Pipeline Registers",
        syllabusTopic: "Pipelined Control Propagation",
        question: "In a `5`-stage pipelined MIPS CPU, the Control Unit decodes all control signals (`RegWrite, MemRead, MemWrite, MemToReg`) during the **ID** stage. Why must those signals be stored inside `ID/EX`, `EX/MEM`, and `MEM/WB` pipeline registers?",
        options: [
          "To save `2` clock cycles",
          "Because up to `5` DIFFERENT instructions sit concurrently in the pipeline — `MEM` and `WB` signals generated in `ID` MUST travel alongside their specific instruction without being overwritten by newer instructions!",
          "Because control wires cannot reach `MEM`",
          "To prevent cache misses"
        ],
        answer: 1,
        explanation: "Every instruction carries its own control bundle through `ID/EX -> EX/MEM -> MEM/WB` (`peeling off EX bits in EX, MEM bits in MEM, WB bits in WB`) so concurrent instructions never corrupt each other's control lines."
      },
      {
        id: "coa-s10-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Clock Skew & Pipeline Cycle Rate",
        syllabusTopic: "Pipeline Speed Limits",
        question: "A `5`-stage balanced pipeline has stage combinational delay `8 ns`, latch delay `1 ns`, and worst-case clock skew penalty `1 ns` (`effective T_pipe = 8 + 1 + 1 = 10 ns`). How many **million instructions per second (`MIPS`)** does it sustain when `CPI = 1`?",
        answer: 100,
        explanation: "`f_clk = 1 / 10 ns = 100 MHz`. At `CPI = 1`, sustained throughput = `100 MIPS`."
      },
      {
        id: "coa-s10-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Pipelining · Reservation Table & Non-Linear Pipelines",
        syllabusTopic: "Non-Linear Pipelines",
        question: "In an instruction/arithmetic pipeline where an instruction loops back to reuse Stage 2 at cycles `(t + 1)` and `(t + 4)` (**Non-Linear Pipeline** reservation table), which concepts define collision-free scheduling?",
        options: [
          "A **forbidden latency** exists whenever two instructions initiated `d` cycles apart collide on the same stage simultaneously (`e.g. d = 4 - 1 = 3`)",
          "The **MAL (Minimum Average Latency)** is bounded below by the maximum number of checkmarks (`X`) in any single row of the reservation table",
          "Every linear pipeline (`1 X per row moving strictly forward`) has **NO forbidden latencies** (`greedy initiation latency = 1`)",
          "Forbidden latencies only happen when stages are balanced"
        ],
        answer: [0, 1, 2],
        explanation: "In a linear `5`-stage RISC pipeline, each stage is used once (`no forbidden latencies, latency = 1`). In non-linear pipelines, reuse of any stage creates forbidden latencies `{j - i}` (`MAL >= max X count in any row`)."
      },
      {
        id: "coa-s10-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Asymptotic Throughput Ratio With Overhead",
        syllabusTopic: "Speedup Limit",
        question: "Original single-cycle time = `30 ns`. We build a `6`-stage pipeline (`5 ns/stage`) with `1 ns` latch delay (`T_pipe = 6 ns`). What is the steady-state **speedup** (`30 / 6`)?",
        answer: 5,
        explanation: "`30 ns / (5 + 1 ns) = 30 / 6 = 5x` speedup."
      },
      {
        id: "coa-s10-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Pipelining · Sub-pipelining vs Superscalar",
        syllabusTopic: "ILP Techniques",
        question: "Increasing pipeline depth from `5` stages to `20` stages (`e.g. Pentium 4 NetBurst`) is known as **Superpipelining**. What is its major architectural downside?",
        options: [
          "Decreases peak theoretical clock rate",
          "Increases branch misprediction penalty (flushing up to `~20` cycles!) and increases latch delay/power fraction",
          "Reduces number of registers",
          "Prevents L1 caching"
        ],
        answer: 1,
        explanation: "Deeper pipelines suffer severe branch misprediction flush penalties (`proportional to branch resolution depth`), extra stall cycles on memory misses, and high latch/clock-tree power."
      },
      {
        id: "coa-s10-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Instruction Completion Cycle Check",
        syllabusTopic: "Pipeline Timing Diagram",
        question: "In a `5`-stage pipeline (`IF, ID, EX, MEM, WB`), Instruction 1 enters `IF` in Cycle `1` (`finishes WB in Cycle 5`). Assuming zero hazards, in which **Clock Cycle number** does Instruction `12` finish its `WB` stage?",
        answer: 16,
        explanation: "Inst `i` finishes `WB` in cycle `5 + (i - 1) = i + 4`. For `i = 12`, completion cycle = `12 + 4 = 16` (`matches k + N - 1 = 5 + 12 - 1 = 16`)."
      },
      {
        id: "coa-s10-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Pipelining · Register File Half-Cycle Write/Read Trick",
        syllabusTopic: "Half-Cycle Forwarding",
        question: "Why do standard `5`-stage RISC pipelines write registers (`WB`) in the **first half** of the clock cycle and read registers (`ID`) in the **second half** of the clock cycle?",
        options: [
          "To eliminate structural hazards completely",
          "So that an instruction in `ID` (`Instruction i + 3`) can read a value written by `WB` (`Instruction i`) **within the SAME clock cycle** without needing an external forwarding path!",
          "To double the register count",
          "To execute branches in `IF`"
        ],
        answer: 1,
        explanation: "Write-then-read split-phase (`rising edge writes WB, falling edge/second half reads ID`) turns `3`-apart RAW hazards (`I_1 in WB` vs `I_4 in ID`) into zero-stall hits natively."
      },
      {
        id: "coa-s10-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Pipelining · Reservation Table Forbidden Latency Count",
        syllabusTopic: "Forbidden Latencies",
        question: "In a non-linear `3`-stage pipeline, Stage 1 is used ONLY at cycle times `{1, 5, 8}` (`relative to t=1`). Compute the **sum of ALL forbidden latencies** generated strictly by Stage 1 (`differences 5-1, 8-5, 8-1`).",
        answer: 14,
        explanation: "Pairwise time differences inside Stage 1: `5 - 1 = 4`, `8 - 5 = 3`, `8 - 1 = 7`. Sum = `4 + 3 + 7 = 14`."
      }
    ]
  },

  // =========================================================================
  // SET 11: Pipeline Data & Structural Hazards, Operand Forwarding & Stalls
  // =========================================================================
  {
    setIndex: 10,
    title: "Set 11: Pipeline Data & Structural Hazards, Operand Forwarding & Stalls",
    subtitle: "Covers Structural hazards (`unified vs split L1-I/L1-D caches`), Data hazards (`RAW, WAR, WAW`), Operand Forwarding (`EX->EX` and `MEM->EX`), Load-Use `1`-cycle stalls, and code reordering.",
    checklist: [
      "`RAW` (True dependence): read after write; `WAR` (Anti) & `WAW` (Output): **false name** dependences eliminated by Register Renaming!",
      "With full **Forwarding** (`EX/MEM -> EX` and `MEM/WB -> EX`), ALU-to-ALU takes **`0` stalls**, whereas **Load-Use (`LW -> dependent ALU`) STILL requires `1` bubble/stall**!",
      "Without forwarding (`split-phase WB/ID only`): `distance 1` costs `2` stalls; `distance 2` costs `1` stall; `distance >= 3` costs `0` stalls!",
    ],
    traps: [
      "In an in-order `5`-stage scalar pipeline (`IF-ID-EX-MEM-WB`), **WAR and WAW hazards NEVER happen** (since every read occurs in `ID` and every write occurs strictly in `WB`)! Only **`RAW`** hazards occur in-order; `WAR/WAW` occur in Out-of-Order / variable-latency machines!",
      "In **Load-Use (`LW R1, 0(R2)` followed immediately by `ADD R3, R1, R4`)** WITH full forwarding, **`1` stall cycle MUST be inserted** because `LW`'s memory result is NOT ready until end of `MEM`, whereas `ADD` needs `R1` at start of `EX` (`one cycle later` -> `MEM/WB -> EX` forward after `1` bubble!).",
    ],
    questions: [
      {
        id: "coa-s11-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Hazards · Structural Hazard Cause & Fix",
        syllabusTopic: "Structural Hazards",
        question: "A **Structural Hazard** occurs in a `5`-stage pipeline whenever:",
        options: [
          "An instruction depends on a previous ALU result",
          "Two instructions in different stages simultaneously attempt to use the **SAME hardware resource** (`e.g. IF and MEM sharing 1 unified single-port RAM!`)",
          "A conditional branch mispredicts",
          "Two instructions write different registers"
        ],
        answer: 1,
        explanation: "Structural hazards arise from hardware resource conflicts — e.g., `IF` and `MEM` colliding on a unified single-port cache (solved via separate **split L1-I and L1-D caches**!)."
      },
      {
        id: "coa-s11-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · RAW Dependency Identification & Stall With Forwarding",
        syllabusTopic: "Forwarding & Load-Use Stall",
        question: "Trace the `4`-instruction sequence in a `5`-stage MIPS pipeline **WITH full operand forwarding (`EX->EX` & `MEM->EX`)** and split-phase regfile (`WB` 1st half, `ID` 2nd half): `I1: LW R1, 0(R2)`; `I2: ADD R3, R1, R4`; `I3: SUB R5, R3, R6`; `I4: AND R7, R5, R1`. How many total **stall cycles (bubbles)** occur?",
        answer: 1,
        explanation: "`I1 (LW) -> I2 (ADD)` uses `R1` immediately (`Load-Use hazard` -> **`1` stall cycle** before `I2` enters `EX`, then `MEM->EX` forwards `R1`!). Next, `I2 (ADD) -> I3 (SUB)` (`R3`: `EX->EX` forward, `0` stalls!), and `I3 -> I4` (`R5`: `EX->EX` forward, `0` stalls; `R1` already written in `WB`!). Total stalls = `1`."
      },
      {
        id: "coa-s11-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Stall Cycles WITHOUT Forwarding",
        syllabusTopic: "No-Forwarding Stalls",
        question: "Consider the `3`-instruction ALU sequence `I1: ADD R1, R2, R3`; `I2: SUB R4, R1, R5`; `I3: MUL R6, R1, R7` in a `5`-stage pipeline **WITHOUT forwarding** (`split-phase WB 1st half / ID 2nd half`). How many total **stall cycles** are inserted before `I3` can read `R1` in `ID` cleanly?",
        answer: 2,
        explanation: "`I1` (`R1`) finishes `WB` in Cycle `5` (`1st half`). `I2` reaches `ID` in Cycle `2` -> must stall **2 cycles** (waiting in `ID` during Cycles 3 & 4 so it reads `R1` in Cycle `5`'s 2nd half!). Since `I2` held `ID` through Cycle `5`, `I3` arrives in `ID` at Cycle `6` cleanly (`0` extra stalls!). Total stalls = `2`."
      },
      {
        id: "coa-s11-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Hazards · Dependence Type Classification",
        syllabusTopic: "RAW / WAR / WAW",
        question: "Between `I1: ADD R3, R1, R2` and `I2: SUB R1, R4, R5` (`I1 reads R1 BEFORE I2 overwrites R1`), what data dependence exists?",
        options: [
          "True data dependence (`RAW`)",
          "**Anti-dependence (`WAR` — Write After Read)**",
          "Output dependence (`WAW`)",
          "Control dependence"
        ],
        answer: 1,
        explanation: "`I2` writes `R1` after `I1` reads `R1` — an **anti-dependence (`WAR`)**, which is a false name dependence removable by renaming `I2`'s `R1` to `R9`!"
      },
      {
        id: "coa-s11-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Pipeline Execution Cycles With Load-Use Bubbles",
        syllabusTopic: "Total Cycles With Stalls",
        question: "A loop executes `5` independent iterations? Simpler: a straight-line program of `10` instructions inside a `5`-stage pipeline (`WITH forwarding`) hits **`2`** independent Load-Use hazards (`each inserting 1 stall`). How many **total clock cycles** are needed from Cycle `1` (`first IF`) until the `10`-th instruction finishes `WB`?",
        answer: 16,
        explanation: "Base `k + N - 1 = 5 + 10 - 1 = 14` cycles, plus `2` stall bubbles = `14 + 2 = 16` cycles."
      },
      {
        id: "coa-s11-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Hazards · Eliminating False vs True Dependences",
        syllabusTopic: "Register Renaming & Hazards",
        question: "Which statements accurately describe **`RAW`, `WAR`, and `WAW`** hazards?",
        options: [
          "Only **`RAW`** is a **true data dependence** (`value must actually flow from producer to consumer`); it CANNOT be eliminated by Register Renaming",
          "Both **`WAR`** and **`WAW`** are false name dependences completely eliminated by **Register Renaming** (Tomasulo's algorithm)",
          "In a classic in-order `5`-stage MIPS pipeline (`IF-ID-EX-MEM-WB`), `WAR` and `WAW` hazards CANNOT cause stalls because reads always occur in `ID` and writes in `WB`",
          "Operand forwarding eliminates `RAW` stalls for ALL instructions including Load-Use (`LW -> ADD`) with zero stalls"
        ],
        answer: [0, 1, 2],
        explanation: "Forwarding still leaves **`1` stall** on back-to-back Load-Use (`LW -> ALU`)! `RAW` is true flow; `WAR/WAW` vanish with renaming and cannot occur in uniform in-order `ID`-read/`WB`-write pipelines."
      },
      {
        id: "coa-s11-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Hazards · Compiler Scheduling Eliminating Load-Use",
        syllabusTopic: "Instruction Scheduling",
        question: "Given `LW R1, 0(R2); ADD R3, R1, R4; LW R5, 4(R2); ADD R6, R5, R4` (`2` Load-Use stalls!). How can a compiler reorder these `4` independent pairs to achieve **ZERO (`0`) stalls** (`with forwarding`)?",
        options: [
          "`LW R1, 0(R2); LW R5, 4(R2); ADD R3, R1, R4; ADD R6, R5, R4`",
          "`ADD R3, R1, R4; LW R1, 0(R2); ADD R6, R5, R4; LW R5, 4(R2)`",
          "Reordering cannot remove Load-Use stalls",
          "Insert `2` `NOP`s between every instruction"
        ],
        answer: 0,
        explanation: "Hoisting `LW R5, 4(R2)` right after `LW R1, 0(R2)` places `1` independent instruction between each `LW` and its consumer `ADD`, letting `MEM->EX` forwarding eliminate BOTH Load-Use stalls!"
      },
      {
        id: "coa-s11-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Count All Dependences (RAW+WAR+WAW)",
        syllabusTopic: "Dependence Analysis",
        question: "In code: `I1: ADD R1, R2, R3`; `I2: SUB R4, R1, R2`; `I3: MUL R2, R4, R5`. Count total pairwise dependences `(RAW + WAR + WAW)` among `(I1, I2, I3)`: `I1->I2` (`R1` RAW); `I1->I3` (`R2` WAR); `I2->I3` (`R4` RAW AND `R2` WAR). Total = ?",
        answer: 4,
        explanation: "List all 4 pairs: (1) `I1 -> I2` on `R1` (RAW); (2) `I1 -> I3` on `R2` (WAR); (3) `I2 -> I3` on `R4` (RAW); (4) `I2 -> I3` on `R2` (WAR). Total = `4` dependences (`0` WAW)."
      },
      {
        id: "coa-s11-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Hazards · Store Forwarding Optimization (`MEM -> MEM`)",
        syllabusTopic: "Store Data Forwarding",
        question: "Consider `I1: LW R1, 0(R2)` followed immediately by `I2: SW R1, 8(R2)`. Why does `I2` require **ZERO (`0`) stall cycles** if the datapath forwards `MEM/WB -> MEM` (`Data Memory Write-Data input`)?",
        options: [
          "`SW` doesn't need `R1` until the start of **`MEM` stage** (when `I1` has ALREADY finished `MEM` and sits in `MEM/WB`!)",
          "`SW` reads `R1` in `WB`",
          "`LW` finishes in `EX`",
          "`SW` never uses registers"
        ],
        answer: 0,
        explanation: "Unlike `ADD` (which needs `R1` at `EX`), `SW` only needs the stored value `R1` at the start of `MEM` — right when `I1 (LW)` completes `MEM`! Forwarding `MEM/WB -> DM_write` avoids any stall."
      },
      {
        id: "coa-s11-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Throughput CPI Calculation With Load-Use Mix",
        syllabusTopic: "Hazard CPI Impact",
        question: "In a `5`-stage pipelined CPU (`base CPI = 1.0`, full forwarding), `25%` of all instructions are `LOAD`s (`LW`), and `40%` of those `LOAD`s have an immediately following instruction dependent on the loaded register (`causing 1 stall cycle each`). What is `10 * Effective_CPI` (`e.g. if CPI = 1.1, enter 11`)?",
        answer: 11,
        explanation: "Fraction causing `1`-cycle Load-Use stall = `0.25 * 0.40 = 0.10`. `CPI = 1.0 + 0.10(1) = 1.1`. `10 * 1.1 = 11`."
      },
      {
        id: "coa-s11-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Hazards · Hazard Detection Unit Action on Load-Use",
        syllabusTopic: "Stall Bubble Insertion",
        question: "When the Hardware Hazard Detection Unit detects a `1`-cycle Load-Use hazard between `ID/EX` (`MemRead = 1`) and the instruction sitting in `IF/ID`, what exact hardware control action inserts a `NOP` bubble?",
        options: [
          "Freeze **`PC`** and **`IF/ID`** (`disable writes`) for `1` cycle, and zero out all `ID/EX` control signals (`bubble`)",
          "Flush `EX/MEM` and `MEM/WB`",
          "Turn off the system clock",
          "Re-execute `WB`"
        ],
        answer: 0,
        explanation: "Freezing `PC` and `IF/ID` preserves the stalled instruction (`plus next instruction`) while forcing `0`s (`NOP`) into `ID/EX` controls to advance safely down the pipe."
      },
      {
        id: "coa-s11-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Multi-Cycle EX Stage Stalls",
        syllabusTopic: "Long-Latency EX",
        question: "Suppose an `INT MUL` instruction takes `3` cycles in `EX` (`IF, ID, EX1, EX2, EX3, MEM, WB`, with forwarding only at end of `EX3`), while normal `ADD` takes `1` `EX` cycle. Executing `I1: MUL R1, R2, R3` followed immediately by `I2: ADD R4, R1, R5` forces how many **stall cycles** before `I2` can enter `EX`?",
        answer: 2,
        explanation: "`I1` uses `EX` for Cycles `3, 4, 5` (`finishing end of Cycle 5`). `I2` reaches `EX` normally at Cycle `4`, so it must stall `2` cycles (`Cycles 4 and 5`) before reading forwarded `R1` at Cycle `6`."
      },
      {
        id: "coa-s11-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Hazards · Forwarding Priority (`EX` vs `MEM` Double Hazard)",
        syllabusTopic: "Forwarding Precedence",
        question: "Suppose `I1: ADD R1, R2, R3`, `I2: ADD R1, R1, R4` (`overwrites R1!`), and `I3: ADD R5, R1, R6` (`all consecutive`). When `I3` is in `EX`, BOTH `EX/MEM` (`from I2`) AND `MEM/WB` (`from I1`) hold a pending write to `R1`! Which one MUST the forwarding MUX pick?",
        options: [
          "`MEM/WB` (oldest instruction `I1`)",
          "**`EX/MEM`** (`most recent value from I2!` — checked with highest priority before `MEM/WB`)",
          "Both summed together",
          "Register File value"
        ],
        answer: 1,
        explanation: "The **most recent** producer (`I2` sitting in `EX/MEM`) supersedes `I1` (`MEM/WB`), so forwarding hardware disables `MEM/WB` forward whenever `EX/MEM` already matches!"
      },
      {
        id: "coa-s11-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Register `x0` / `$zero` Forwarding Suppression Trap",
        syllabusTopic: "Zero Register Hazard Edge Case",
        question: "Consider `I1: ADD R0, R2, R3` (`MIPS/RISC-V where R0 is permanently 0!`) followed by `I2: ADD R4, R0, R5`. If a buggy forwarding unit forgets to check `Rd != 0`, it wrongly forwards `R2 + R3` into `I2` instead of `0`. How many **cycles of true RAW stall** (`even without forwarding`) actually exist on `R0`?",
        answer: 0,
        explanation: "Reads/writes targeting hardwired zero `R0` NEVER create true data dependences (`0` real stalls — forwarding hardware explicitly requires `RegWrite && (Rd != 0)`!)."
      },
      {
        id: "coa-s11-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Hazards · Structural vs Data Hazard Solutions",
        syllabusTopic: "Hazard Resolution Hardware",
        question: "Which hardware techniques resolve pipeline hazards correctly?",
        options: [
          "Splitting unified cache into separate **L1-I and L1-D caches** resolves the `IF vs MEM` structural hazard",
          "Adding `EX/MEM -> EX` and `MEM/WB -> EX` multiplexers resolves `ALU -> ALU` RAW stalls completely",
          "Register renaming resolves `WAR` and `WAW` hazards in Out-of-Order processors",
          "Increasing ALU clock frequency eliminates `Load-Use` data hazards"
        ],
        answer: [0, 1, 2],
        explanation: "Increasing clock frequency does NOT alter pipeline cycle relationships (`Load-Use` still takes `1` clock cycle stall). Split L1, forwarding MUXes, and register renaming directly eliminate structural, RAW-ALU, and WAR/WAW hazards."
      },
      {
        id: "coa-s11-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Total Stalls in Unpipelined-Hazard Trace (No Forwarding)",
        syllabusTopic: "No-Forwarding Sequence",
        question: "Trace `I1: ADD R1, R2, R3`; `I2: ADD R4, R5, R6` (`independent!`); `I3: SUB R7, R1, R4` in a `5`-stage pipeline **WITHOUT forwarding** (`split-phase WB/ID: reading safe at distance >= 3 cycles`). How many **stall cycles** are needed before `I3` enters `EX`?",
        answer: 2,
        explanation: "`I2` writes `R4` in Cycle `6` (`1st half of WB`). `I3` reaches `ID` normally at Cycle `4`, so it stalls `2` cycles (`Cycles 4 and 5`) before reading `R4` (and `I1`'s `R1` already committed at Cycle 5) cleanly in Cycle `6`."
      },
      {
        id: "coa-s11-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Hazards · Forwarding Distance 2 (`MEM/WB -> EX`)",
        syllabusTopic: "Forwarding Paths",
        question: "For `I1: SUB R2, R1, R3`; `I2: ADD R4, R5, R6`; `I3: AND R7, R2, R8` (`distance 2 between I1 and I3`), which hardware forwarding path supplies `R2` to `I3` cleanly with `0` stalls?",
        options: [
          "`EX/MEM -> EX`",
          "**`MEM/WB -> EX`**",
          "`IF/ID -> ID`",
          "No forwarding path needed"
        ],
        answer: 1,
        explanation: "When `I3` enters `EX` (`Cycle 5`), `I1` has already exited `MEM` and sits in `MEM/WB` (`Cycle 5 WB`), so the **`MEM/WB -> EX`** bypass supplies `R2` with zero stalls."
      },
      {
        id: "coa-s11-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · WAW Hazard in Unequal Length Pipelines",
        syllabusTopic: "WAW Example",
        question: "In an architecture where integer `ADD` takes `4` cycles (`WB at cycle 4`) and floating `FMUL` takes `8` cycles (`WB at cycle 8`), `I1: FMUL F1, F2, F3` is issued at cycle `1` and `I2: FADD F1, F4, F5` (`4` cycles total) is issued at cycle `2` (completing `WB` at cycle `5`). Without scoreboard/WAW stall, in what **cycle** (`5` vs `9`) does `I1`'s stale result wrongly overwrite `I2`'s `F1`?",
        answer: 8,
        explanation: "`I1` enters at Cycle `1` and takes `8` cycles (`completes WB at Cycle 8`), whereas `I2` finishes at Cycle `5` — causing `I1` to clobber `F1` in Cycle **`8`** (classic `WAW` hazard)!"
      },
      {
        id: "coa-s11-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Hazards · Pipeline Bypass Hardware Cost",
        syllabusTopic: "Forwarding Overhead",
        question: "What additional combinational hardware does full ALU operand forwarding (`EX/MEM` and `MEM/WB` to both `ALU` inputs `A` and `B`) add directly in front of the ALU?",
        options: [
          "Two `3:1` Multiplexers (`selecting Reg, EX/MEM, or MEM/WB`) plus comparator logic inside a Forwarding Unit",
          "A second floating-point divider",
          "Doubled instruction cache",
          "Extra Program Counters"
        ],
        answer: 0,
        explanation: "Each of the `2` ALU source operands receives a `3:1` MUX controlled by comparator checks `(EX/MEM.Rd == ID/EX.Rs)` and `(MEM/WB.Rd == ID/EX.Rs)`."
      },
      {
        id: "coa-s11-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Hazards · Structural Hazard Cycles Without Split Cache",
        syllabusTopic: "Unified Cache Conflict",
        question: "A `5`-stage pipeline uses ONE **single-port unified cache** (only `1` instruction fetch OR `1` data load/store can access cache per cycle, prioritizing `MEM` over `IF`). If a trace executes `12` instructions of which **`4`** are `LOAD`/`STORE` instructions (`no data/control stalls`), how many extra **`IF` stall cycles** occur purely from this structural conflict?",
        answer: 4,
        explanation: "Every `LOAD`/`STORE` hitting `MEM` steals `1` cycle from the concurrent `IF` instruction (`unless drained`), inserting `4` structural stall cycles."
      }
    ]
  }
];
