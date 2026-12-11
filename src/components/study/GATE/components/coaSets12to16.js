// GATE CSE Computer Organization & Architecture Question Sets: Sets 12 to 16 (20 GATE Qs per set = 100 Qs)

export const COA_SETS_12_TO_16 = [
  // =========================================================================
  // SET 12: Control Hazards, Branch Prediction & Delayed Branching
  // =========================================================================
  {
    setIndex: 11,
    title: "Set 12: Control Hazards, Branch Prediction & Delayed Branching",
    subtitle: "Covers control hazard flush cycles, 1-bit vs 2-bit saturating Branch History Table (BHT), Branch Target Buffer (BTB), static vs dynamic prediction, and delayed branch scheduling.",
    checklist: [
      "Branch resolved in Stage `p`: flush penalty on mispredict / taken branch = `p - 1` cycles (`e.g. EX = 3 -> 2 stalls; ID = 2 -> 1 stall`)",
      "2-bit saturating predictor (`00, 01 -> NT; 10, 11 -> T`) tolerates `1` anomalous loop-exit mispredict without flipping",
      "CPI with branches = `1.0 + f_branch * P(mispredict) * penalty`",
    ],
    traps: [
      "**1-Bit vs 2-Bit Predictor Loop Trap**: On a nested loop executing `9` times (`T,T,...,T,NT` repeated over outer loop iterations!), a **1-bit predictor** flips at every loop exit (`NT`) AND mispredicts the NEXT loop's first entry (`2` mispredicts per inner loop!), whereas a **2-bit saturating counter** mispredicts ONLY `1` time per inner loop (`on exit`)!",
      "A **Branch Target Buffer (BTB)** avoids the `1`-cycle delay even on correctly predicted **TAKEN** branches by storing the target `PC` directly inside the `IF` stage!",
    ],
    questions: [
      {
        id: "coa-s12-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Pipeline Branch Penalty Formula",
        syllabusTopic: "Branch Flush Stalls",
        question: "A `7`-stage pipeline resolves conditional branch outcomes and targets at the end of Stage **`5` (`EX2`)**. What is the branch penalty (number of fetched wrong-path instructions flushed per misprediction)?",
        answer: 4,
        explanation: "If branch resolution occurs in Stage `p = 5`, `p - 1 = 4` subsequent instructions (`in Stages 1..4`) must be flushed upon misprediction (`penalty = 4` cycles)."
      },
      {
        id: "coa-s12-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Control Hazards · 2-Bit Saturating Counter Nested Loop",
        syllabusTopic: "2-Bit Branch Predictor",
        question: "Consider an inner `for` loop running `10` iterations (`9` Taken backward branches followed by `1` Not-Taken exit) nested inside an outer loop running `100` times. Using a **2-bit saturating counter** initialized to Strongly Taken (`11`), how many mispredictions occur per inner loop after warmup?",
        options: [
          "`0`",
          "**`1`** (`mispredicts ONLY on exit NT, shifting 11 -> 10 (Weakly Taken), so next loop's entry STILL predicts Taken!`)",
          "`2`",
          "`10`"
        ],
        answer: 1,
        explanation: "At exit (`NT`), `11` drops only to `10` (Weakly Taken), so the next outer iteration's first branch STILL predicts Taken (`T` restores `10 -> 11`), cutting mispredictions in half (`1` per loop vs `2` for 1-bit!)."
      },
      {
        id: "coa-s12-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Branch Misprediction Effective CPI",
        syllabusTopic: "Branch CPI Calculation",
        question: "A `5`-stage pipeline (`base CPI = 1.0`) resolves branches at the end of `EX` (`Stage 3`, penalty = `2` stalls on misprediction). Conditional branches make up `20%` (`0.20`) of dynamic instructions, and a predictor achieves **`90%` accuracy** (`10%` misprediction rate). Compute **`100 * Effective_CPI`** (`e.g., if 1.04, enter 104`).",
        answer: 104,
        explanation: "`Effective CPI = 1.0 + (0.20 * 0.10 * 2) = 1.0 + 0.04 = 1.04`. Multiplying by `100` gives `104`."
      },
      {
        id: "coa-s12-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Hazards · Predict-Not-Taken Static Hardware",
        syllabusTopic: "Static Branch Prediction",
        question: "How does a simple CPU implement **Predict-Not-Taken** (`Always Not-Taken`) in a `5`-stage pipeline?",
        options: [
          "Pause `IF` until branch resolves",
          "Continue fetching **`PC + 4`** sequentially every cycle; only flush wrong instructions (`IF/ID, ID/EX`) if the branch actually turns out **Taken**!",
          "Always fetch from target `0x0`",
          "Duplicate the entire Register File"
        ],
        answer: 1,
        explanation: "Predict-Not-Taken simply continues sequential `PC + 4` fetching with zero `IF` stalls when `Not-Taken`, flushing only if `Taken`."
      },
      {
        id: "coa-s12-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Loop 1-Bit Predictor Misprediction Count",
        syllabusTopic: "1-Bit BHT Trace",
        question: "A **1-bit branch predictor** (`initialized to NT = 0`) predicts a branch with exact outcome sequence **`T, T, T, NT, T, T, T, NT`** (`8` total executions). How many **total mispredictions** occur?",
        answer: 4,
        explanation: "Trace `(pred, actual)`: (1) `NT vs T` -> **miss** (`pred->T`); (2) `T vs T` (hit); (3) `T vs T` (hit); (4) `T vs NT` -> **miss** (`pred->NT`); (5) `NT vs T` -> **miss** (`pred->T`); (6) `T vs T` (hit); (7) `T vs T` (hit); (8) `T vs NT` -> **miss** (`pred->NT`). Total mispredictions = `4`."
      },
      {
        id: "coa-s12-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Control Hazards · Delayed Branch Slot Scheduling",
        syllabusTopic: "Delayed Branching",
        question: "In a MIPS architecture with **`1` Branch Delay Slot** (`the instruction immediately following a branch ALWAYS executes whether Taken or Not-Taken`), which instructions can safely fill the delay slot?",
        options: [
          "An independent instruction from **before** the branch (`best choice — always helpful`)",
          "An instruction from the **Taken target** (`safe ONLY if no side effects hurt the Not-Taken path!`, e.g. overwriting an unused temp)",
          "A `NOP` instruction (safe fallback, zero speedup)",
          "Another branch instruction inside the delay slot"
        ],
        answer: [0, 1, 2],
        explanation: "Placing another branch inside a delay slot is illegal/undefined in MIPS; moving an independent instruction from before the branch, safe target speculatively, or `NOP` are the standard 3 options."
      },
      {
        id: "coa-s12-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Control Hazards · BTFNT Static Loop Heuristic",
        syllabusTopic: "Static Branch Heuristics",
        question: "What does the static branch prediction heuristic **BTFNT (`Backward Taken, Forward Not-Taken`)** exploit?",
        options: [
          "Loops jump **backward** (mostly Taken, except final exit), while `if-else` error checks jump **forward** (mostly Not-Taken)",
          "All forward jumps are loops",
          "Function returns always jump backward",
          "Negative offsets are invalid in C"
        ],
        answer: 0,
        explanation: "`BTFNT` checks ONLY the sign bit of the PC-relative offset in `ID`: negative offset = loop back-edge (`predict Taken`), positive offset = `if`-skip (`predict Not-Taken`)."
      },
      {
        id: "coa-s12-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Speedup From Early Branch Resolution (`EX` -> `ID`)",
        syllabusTopic: "Branch Optimization",
        question: "A `5`-stage pipeline has `25%` branch instructions (`60%` of branches are **Taken**). Using `Predict-Not-Taken`, resolving branches in `EX` costs `2` stall cycles per Taken branch, whereas moving target adder + equality comparator into **`ID`** reduces Taken penalty to `1` stall cycle (`base CPI = 1`, zero other hazards). Compute `(CPI_EX - CPI_ID) * 100`.",
        answer: 15,
        explanation: "Taken fraction = `0.25 * 0.60 = 0.15`. `CPI_EX = 1 + 0.15 * 2 = 1.30`; `CPI_ID = 1 + 0.15 * 1 = 1.15`. Difference × `100` = `(1.30 - 1.15) * 100 = 15`."
      },
      {
        id: "coa-s12-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Hazards · Branch Target Buffer (BTB) Role",
        syllabusTopic: "Branch Target Buffer",
        question: "Why is a **Branch Target Buffer (BTB)** required alongside a Branch History Table (BHT) to achieve **`0`-cycle penalty** on Taken branches?",
        options: [
          "Because `BHT` only predicts `Taken / Not-Taken`, whereas `BTB` caches the **Target Address** right inside the `IF` stage (`before ID even decodes the instruction!`)",
          "Because `BTB` executes ALU multiplications",
          "Because `BHT` only works on unconditional jumps",
          "Because `BTB` prevents structural cache misses"
        ],
        answer: 0,
        explanation: "At `IF`, we don't even know yet if an instruction is a branch nor its target offset — a `BTB` keyed by `PC` provides both `Predicted Taken + Target PC` immediately during `IF`!"
      },
      {
        id: "coa-s12-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Delayed Branch Slot Useful Fill CPI",
        syllabusTopic: "Delayed Branch Efficiency",
        question: "A pipeline with `1` delay slot runs `20%` branches (`60%` of delay slots filled with useful work, `40%` filled with `NOP`). Assuming `base CPI = 1.0` and `0` other stalls, compute `100 * Effective_CPI` (`1.0 + 0.20 * 0.40`).",
        answer: 108,
        explanation: "Only the `40%` unfilled (`NOP`) delay slots waste `1` cycle: `CPI = 1.0 + (0.20 * 0.40) * 1 = 1.08`. `100 * 1.08 = 108`."
      },
      {
        id: "coa-s12-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Control Hazards · Correlating / Two-Level Adaptive Predictor",
        syllabusTopic: "Correlating Predictors",
        question: "An `(m, n)` **correlating branch predictor** uses `m` bits of global recent branch history (`GHR`) to choose among `2^m` `n`-bit counters. Why does this beat a simple `1`-level BHT on code like `if (x == 0) ... if (x != 0) ...`?",
        options: [
          "It eliminates `PC` completely",
          "It captures **correlation between adjacent branches** (`whether nearby prior branches were T/NT`), improving accuracy beyond local history alone",
          "It always uses `0` SRAM bits",
          "It avoids flushing on mispredictions"
        ],
        answer: 1,
        explanation: "Correlating predictors condition prediction on the global outcomes of the last `m` branches, cleanly learning cross-branch correlation patterns."
      },
      {
        id: "coa-s12-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Alternating `T, NT` 2-Bit Predictor Mispredicts",
        syllabusTopic: "2-Bit Predictor Edge Case",
        question: "A `2`-bit saturating counter (`00: SN, 01: WN, 10: WT, 11: ST`) starts at **`11` (Strongly Taken)** and observes the alternating `6`-branch sequence `NT, T, NT, T, NT, T`. How many **mispredictions** occur?",
        answer: 3,
        explanation: "(1) `11 (pred T)` vs `NT` -> **miss** (`->10 WT`); (2) `10 (pred T)` vs `T` -> hit (`->11`); (3) `11 (T)` vs `NT` -> **miss** (`->10`); (4) `10 (T)` vs `T` -> hit (`->11`); (5) `11 (T)` vs `NT` -> **miss** (`->10`); (6) `10 (T)` vs `T` -> hit (`->11`). Total = `3` mispredictions."
      },
      {
        id: "coa-s12-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Hazards · Return Address Stack (RAS) Purpose",
        syllabusTopic: "Indirect Branch Prediction",
        question: "Function **`RET` (`JR $ra`)** instructions are hard for a single BTB entry because different call sites jump to different return addresses. Hardware solves this with `> 99%` accuracy using a:",
        options: [
          "Larger L1 Instruction Cache",
          "Small hardware **Return Address Stack (RAS)** pushing `PC + 4` on every `CALL` and popping on `RET`",
          "1-bit BHT",
          "ALU multiplier"
        ],
        answer: 1,
        explanation: "Because calls/returns obey LIFO order, a small circular Return Address Stack predicts function returns almost perfectly."
      },
      {
        id: "coa-s12-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · BHT SRAM Size Calculation",
        syllabusTopic: "Predictor Sizing",
        question: "A Branch History Table (`BHT`, no tag bits) has `4096` entries, each holding a `2`-bit saturating counter. What is the total size of this BHT in **kilobits** (`1 Kbit = 1024 bits`)?",
        answer: 8,
        explanation: "`4096` entries × `2` bits/entry = `8192` bits = `8192 / 1024 = 8 Kbits` (`1 KB`)."
      },
      {
        id: "coa-s12-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Control Hazards · Precise Exceptions & Speculative Flushing",
        syllabusTopic: "Pipeline Exceptions & Flushes",
        question: "Which mechanisms ensure speculative wrong-path instructions after a mispredicted branch NEVER corrupt architectural CPU state (`registers` or `RAM`)?",
        options: [
          "Branches resolve before wrong-path instructions reach `WB` or `MEM` write (`or Reorder Buffer ROB cancels them before commit`)",
          "Turning wrong-path instructions into `NOP`s by clearing control signals `RegWrite = 0, MemWrite = 0` inside `IF/ID`, `ID/EX`",
          "Writing speculative results directly into RAM immediately during `ID`",
          "Flushing younger pipeline stages while letting older pre-branch instructions drain cleanly"
        ],
        answer: [0, 1, 3],
        explanation: "Architectural state (`RegFile` and `RAM`) MUST NOT be modified until branch resolution confirms non-speculative execution (`zeroing RegWrite/MemWrite or squashing via ROB`)."
      },
      {
        id: "coa-s12-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Overall Speedup With Branch Removal",
        syllabusTopic: "CPI & Speedup",
        question: "Pipeline A has `CPI = 1.5` due to branch stalls (`base 1.0 + 0.5 branch stalls`). Pipeline B adds a BTB dropping branch stalls to `0.0` (`CPI = 1.0`), keeping identical clock rate. What is `(Speedup_B_over_A * 10)`?",
        answer: 15,
        explanation: "`Speedup = CPI_A / CPI_B = 1.5 / 1.0 = 1.5`. Multiplying by `10` gives `15`."
      },
      {
        id: "coa-s12-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Control Hazards · Early ID Branch Resolution RAW Stall Trap",
        syllabusTopic: "ID-Stage Branch RAW",
        question: "Moving the branch comparator from `EX` into `ID` cuts branch penalty by `1` cycle, **YET introduces a new `1`-cycle RAW stall** whenever:",
        options: [
          "The branch immediately follows an `ALU` instruction (`ADD R1, ...; BEQ R1, R2, L` needs `R1` at `ID`, only ready after `EX`! — or `2` stalls after `LW R1; BEQ R1`!)",
          "An `ADD` follows a `BEQ`",
          "Two `LOAD`s execute together",
          "`NOP` precedes `BEQ`"
        ],
        answer: 0,
        explanation: "Computing `BEQ` in `ID` requires `R1, R2` one cycle earlier (`in ID`), forcing `1` stall after a producer ALU instruction and `2` stalls after `LW`!"
      },
      {
        id: "coa-s12-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Unconditional Jump Still Needs ID Flush",
        syllabusTopic: "Jump Flushing",
        question: "In a `5`-stage pipeline WITHOUT a BTB (`Fetch reads PC+4 every cycle, Jump target computed in Stage 2 ID`), how many stall/flush cycles (`bubbles`) does an unconditional `J target` STILL cause per execution?",
        answer: 1,
        explanation: "While `J` is in `ID` (Cycle 2), `IF` already fetched sequential `PC + 4`, which must be squashed (`1` cycle flush penalty unless `BTB` predicts at `IF`!)."
      },
      {
        id: "coa-s12-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Control Hazards · Predicated / Conditional Move Instructions",
        syllabusTopic: "If-Conversion",
        question: "How do **Conditional Move (`CMOV` in x86 / ARM conditional execution)** instructions avoid branch misprediction flushes for short `if-else` diamonds?",
        options: [
          "They predict every branch Taken",
          "They **convert control dependence into a simple data dependence**, computing both paths inline and committing without ANY control branch!",
          "They double the BTB",
          "They halt the pipeline"
        ],
        answer: 1,
        explanation: "`if-conversion` replaces hard-to-predict short branches with `CMOV`, avoiding ~15-cycle pipeline flushes completely."
      },
      {
        id: "coa-s12-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Control Hazards · Program Loops Saved Over Branch Flush",
        syllabusTopic: "Loop Penalty Sum",
        question: "A loop iterates `50` times with `1` backward branch resolved in `EX` (`2` flush cycles if mispredicted). Under **Predict-Not-Taken** vs **BTB + 2-bit predictor** (started Warm: `0` stalls on the `49` Taken iterations and `2` stalls ONLY on the final exit), how many **stall cycles are SAVED** over all `50` iterations?",
        answer: 96,
        explanation: "Predict-Not-Taken pays `49 * 2 = 98` stalls (`49` Taken mispredicts; final NT = `0`). Warm BTB+2bit pays `2` stalls only at the exit. Saved cycles = `98 - 2 = 96`."
      }
    ]
  },

  // =========================================================================
  // SET 13: Memory Hierarchy, SRAM/DRAM Refresh & Memory Chip Expansion
  // =========================================================================
  {
    setIndex: 12,
    title: "Set 13: Memory Hierarchy, SRAM/DRAM Refresh & Memory Chip Expansion",
    subtitle: "Covers SRAM vs DRAM (6T cell vs 1T-1C capacitor + refresh overhead), chip capacity expansion (`M x N` using `m x n` chips), address decoders/pins, and spatial/temporal locality.",
    checklist: [
      "`SRAM`: `6` transistors (`fast, no refresh, expensive, used in Caches`); `DRAM`: `1T + 1C` (`high density, destructive read, needs periodic refresh, used in Main RAM`)",
      "Chips needed to build `M x N` memory from `m x n` chips = `(M / m) * (N / n)` (`row banks * column slices`)",
      "`DRAM` address multiplexing (`RAS` + `CAS` halves address pin count!)",
    ],
    traps: [
      "DRAM **refresh overhead**: if `4096` rows (`4K` refresh cycles) must refresh every `64 ms`, and each row refresh takes `100 ns`, total refresh time is `4096 * 100 ns = 0.4096 ms` out of `64 ms` (`~0.64%` overhead — NOT `100 ns / 64 ms`!).",
      "A `1K x 4`-bit RAM chip requires `log2(1024) = 10` address lines and `4` data lines (`NOT log2(4)` data lines!).",
    ],
    questions: [
      {
        id: "coa-s13-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · RAM Chip Expansion Count",
        syllabusTopic: "Memory Chip Sizing",
        question: "How many **`4K x 8`-bit** RAM chips are required to construct a **`64K x 32`-bit** main memory?",
        answer: 64,
        explanation: "Word-depth expansion = `64K / 4K = 16` banks. Data-width expansion = `32 / 8 = 4` chips per bank. Total chips = `16 * 4 = 64`."
      },
      {
        id: "coa-s13-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory · SRAM vs DRAM Cell Structure",
        syllabusTopic: "SRAM vs DRAM",
        question: "Why does **DRAM** achieve much higher storage density and lower cost per bit than **SRAM**, while requiring periodic refresh cycles?",
        options: [
          "DRAM uses `6` transistors per bit like flip-flops",
          "DRAM stores each bit as charge on a **tiny `1`-transistor + `1`-capacitor (`1T1C`) cell** whose charge leaks over milliseconds",
          "DRAM uses magnetic platters",
          "SRAM requires continuous refresh every nanosecond"
        ],
        answer: 1,
        explanation: "SRAM uses `6`-transistor flip-flop latches (`holds state while powered, zero refresh, fast`). DRAM packs `1T+1C` densely (`charge leaks -> periodic row refresh needed`)."
      },
      {
        id: "coa-s13-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Address Decoder Size for Memory Banks",
        syllabusTopic: "Bank Address Decoding",
        question: "When constructing a `128K x 16` memory out of `8K x 16` chips (`each chip has 13 local address lines`), how many **upper CPU address bits** feed the bank-selection decoder (`k-to-2^k` decoder)?",
        answer: 4,
        explanation: "Number of banks = `128K / 8K = 16`. Selecting `1` out of `16` chip banks requires `log2(16) = 4` upper address bits (`4:16` decoder)."
      },
      {
        id: "coa-s13-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory · Temporal vs Spatial Locality",
        syllabusTopic: "Locality of Reference",
        question: "Iterating sequentially through array elements `A[0], A[1], A[2], ...` exhibits primarily which locality property exploited by multi-word **cache blocks (lines)**?",
        options: [
          "Temporal locality ONLY",
          "**Spatial locality** (nearby memory addresses accessed soon after one another)",
          "Random locality",
          "DRAM refresh locality"
        ],
        answer: 1,
        explanation: "Accessing neighboring bytes (`A[i+1]`) right after `A[i]` is **Spatial Locality** (`exploited by fetching whole 64B cache lines`); reusing loop counter `i` repeatedly is **Temporal Locality**."
      },
      {
        id: "coa-s13-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · DRAM Refresh Time Overhead Percentage",
        syllabusTopic: "DRAM Refresh Overhead",
        question: "A DRAM array is organized with `4096` (`4K`) rows, all refreshed within `64 ms` (`one row refreshed per refresh cycle`). If each row refresh blocks memory for `250 ns`, how many total **microseconds (`us`)** per `64 ms` are spent refreshing?",
        answer: 1024,
        explanation: "`4096 rows * 250 ns/row = 1,024,000 ns = 1024 us` (`~1.6%` overhead out of `64,000 us`)."
      },
      {
        id: "coa-s13-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Memory · DRAM Address Multiplexing Pins",
        syllabusTopic: "DRAM Interface",
        question: "Which architectural features belong to standard **DRAM** chips (`unlike simple SRAM`)?",
        options: [
          "Row Address Strobe (`RAS'`) and Column Address Strobe (`CAS'`) **multiplex the same address pins** in two phases to cut chip pin count in half",
          "**Destructive read**: reading a DRAM row destroys capacitor charge, requiring the Sense Amplifiers to **write the row back** (`precharge/restore`)",
          "Memory hierarchy places faster, smaller SRAM (`Caches`) above larger, slower DRAM (`RAM`)",
          "DRAM requires `6` transistors per storage bit"
        ],
        answer: [0, 1, 2],
        explanation: "DRAM uses `1T1C` (`not 6T`), multiplexes Row/Col addresses via `RAS'/CAS'`, and restores destructive reads using row-buffer sense amps."
      },
      {
        id: "coa-s13-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Memory · Total Pins on Square Memory Matrix",
        syllabusTopic: "Memory Pin Count",
        question: "A `16M x 4`-bit **SRAM** chip (`NO address multiplexing!`) needs how many Address pins plus Data pins (`A + D`, ignoring CS/WE/power)?",
        options: [
          "`24` Address + `4` Data = `28` pins",
          "`12` Address + `4` Data = `16` pins",
          "`20` Address + `8` Data = `28` pins",
          "`24` Address + `1` Data = `25` pins"
        ],
        answer: 0,
        explanation: "`16M = 2^24` locations require `24` non-multiplexed address pins, plus `4` bi-directional data pins = `28` pins (`vs 12 + 4 = 16 if DRAM multiplexed!`)."
      },
      {
        id: "coa-s13-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Memory Size Calculation in Megabytes",
        syllabusTopic: "Chip Array Capacity",
        question: "A memory module contains `16` memory chips (`2` ranks × `8` chips wide), where each chip has `64 MB` (`64M x 8`-bit) capacity. What is the module's total capacity in **MB** (`1 MB = 2^20 bytes`)?",
        answer: 1024,
        explanation: "`16` chips × `(64 * 2^20 words * 8 bits/word)` = `16 * 64` MB = `1024` MB (`1 GB`)."
      },
      {
        id: "coa-s13-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory · Hierarchy Inclusion vs Speed Tradeoff",
        syllabusTopic: "Memory Hierarchy",
        question: "Moving UP the memory hierarchy (`Secondary Disk -> Main DRAM -> L3/L2/L1 Cache -> CPU Registers`), which trend holds consistently?",
        options: [
          "Cost per bit decreases and latency increases",
          "Capacity **decreases**, speed **increases** (`lower access latency`), and cost per bit **increases**",
          "Both capacity and speed increase simultaneously",
          "Bandwidth drops to zero"
        ],
        answer: 1,
        explanation: "Closer to the CPU (`Registers -> L1 -> L2 -> DRAM -> SSD`), memories become smaller, faster, and much more expensive per byte."
      },
      {
        id: "coa-s13-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Burst Read Bandwidth Cycle Latency",
        syllabusTopic: "DRAM Row Buffer Hit",
        question: "An `8`-byte (`64`-bit) wide DRAM bank needs `20` cycles (`RAS+CAS`) for the first `8`-byte word of a `64`-byte cache line, and `2` cycles for each of the remaining `7` words (`column burst`). How many total DRAM clock cycles transfer the entire `64`-byte cache line?",
        answer: 34,
        explanation: "`1st` word = `20` cycles + `7` burst words × `2` cycles = `20 + 14 = 34` cycles."
      },
      {
        id: "coa-s13-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Memory · Volatile vs Non-Volatile Memory Technologies",
        syllabusTopic: "ROM / Flash / SRAM",
        question: "Which memory technology is **non-volatile**, electrically erasable in large blocks (`not single-byte random overwritable like RAM`), and widely used in SSDs?",
        options: [
          "SRAM",
          "DRAM",
          "**NAND Flash (`EEPROM` variant)**",
          "Cache Tag SRAM"
        ],
        answer: 2,
        explanation: "Flash memory retains data without power and must erase entire multi-KB blocks (`page writes / block erases`) before overwriting."
      },
      {
        id: "coa-s13-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Total Address Lines for `512M x 32` Memory",
        syllabusTopic: "Word Addressing",
        question: "A **`512M x 32`-bit** memory (`word-addressable per 32-bit word` -> `512M` distinct word addresses) requires how many address lines?",
        answer: 29,
        explanation: "`512M = 2^9 * 2^20 = 2^29` addressable `32`-bit words -> requires `29` address lines."
      },
      {
        id: "coa-s13-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory · DRAM Row Buffer Hit (`Open-Page Policy`)",
        syllabusTopic: "DRAM Row Buffer",
        question: "Why is accessing sequential elements (`spatial locality`) inside the **SAME active DRAM row** much faster than striding across different DRAM rows?",
        options: [
          "Because the active row ALREADY sits latched inside the DRAM **row buffer (SRAM sense amps)**, avoiding slow `Precharge + RAS` row activation!",
          "Because DRAM skips refresh during sequential reads",
          "Because CAS runs at `0` latency",
          "Because sequential reads bypass the memory bus"
        ],
        answer: 0,
        explanation: "A **row-buffer hit** reads directly from the on-chip sense-amplifier row latch via `CAS` alone (`skipping precharge and row-open penalties`)."
      },
      {
        id: "coa-s13-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · `1024 x 1` RAM Chips for `8KB` Byte Memory",
        syllabusTopic: "Chip Counting",
        question: "How many **`1K x 1`-bit** RAM chips are needed to build an **`8 KB` (`8K x 8`-bit)** memory module?",
        answer: 64,
        explanation: "Total target bits = `8K * 8 = 64K` bits. Each chip holds `1K * 1 = 1K` bits. Total chips = `64K / 1K = 64` chips (`8` rows × `8` columns)."
      },
      {
        id: "coa-s13-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Memory · ROM vs PROM vs EPROM vs EEPROM",
        syllabusTopic: "ROM Variants",
        question: "Which statements about **ROM variants** are **TRUE**?",
        options: [
          "Mask `ROM` is permanently programmed during semiconductor fabrication",
          "`EPROM` is erased via **UV light** (`quartz window`) across the whole chip",
          "`EEPROM / Flash` is erased and reprogrammed **electrically** without removing the chip",
          "`DRAM` retains its stored contents permanently when power is disconnected"
        ],
        answer: [0, 1, 2],
        explanation: "`DRAM` is strictly volatile (`loses charge within milliseconds when unpowered`); Mask ROM, UV-EPROM, and EEPROM/Flash descriptions are all exact."
      },
      {
        id: "coa-s13-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · DRAM Address Pins With `RAS/CAS`",
        syllabusTopic: "Multiplexed Pins",
        question: "A **`256M x 1`-bit DRAM** (`28` total address bits split evenly into `14` row bits and `14` column bits) uses `RAS'/CAS'` address multiplexing. How many **address pins** appear physically on the DRAM package?",
        answer: 14,
        explanation: "`28` address bits are latched across two cycles (`Row` then `Column`) over the same **`14`** shared address pins (`plus RAS' and CAS' control pins`)."
      },
      {
        id: "coa-s13-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Memory · Non-Inclusion vs Inclusion Principle",
        syllabusTopic: "Cache Inclusion Policy",
        question: "Under an **Inclusive Cache Hierarchy** (`L2 strictly contains a superset of all blocks in L1`), when a clean block is **evicted from L2**, what must hardware also do?",
        options: [
          "Nothing — L1 keeps it anyway",
          "**Send a back-invalidation to L1** (`evicting/invalidating the block from L1 too` so the inclusion invariant holds!)",
          "Flush the TLB",
          "Double L1 size"
        ],
        answer: 1,
        explanation: "Maintaining strict inclusion (`L1 subseteq L2`) requires invalidating any copy in `L1` whenever that line is evicted from `L2` (`simplifying multi-core cache coherence snooping at L2!`)."
      },
      {
        id: "coa-s13-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Chip Select Gate Levels / Decoder Outputs",
        syllabusTopic: "Chip Decoding",
        question: "A `32`-bit byte-addressable CPU connects to `32` identical `1 MB` memory banks (`total 32 MB` mapped cleanly from `0x00000000`..`0x01FFFFFF`). Neglecting high `0` bits `A_{31}..A_{25}`, how many address bits `(A_{24}..A_{20})` drive the `CS` bank decoder (`to select 1 of 32 banks`)?",
        answer: 5,
        explanation: "Each bank is `1 MB = 2^20` bytes (`A_{19}..A_0`). Selecting `1` out of `32` banks needs `log2(32) = 5` bank-select bits (`A_{24}..A_{20}`)."
      },
      {
        id: "coa-s13-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory · Temporal Locality Code Example",
        syllabusTopic: "Locality Types",
        question: "Which programming pattern exemplifies **Temporal Locality** cleanly?",
        options: [
          "Executing sequential instructions straight down a non-looping function once",
          "**Calling a small helper function or incrementing a loop counter `sum += A[i]` repeatedly over `1000` iterations**",
          "Allocating a `1 GB` cold array and writing it once",
          "Random pointer chasing across `2 GB` heap"
        ],
        answer: 1,
        explanation: "Reusing the exact same variables (`sum, i`) and loop body instructions repeatedly in a short time window is **Temporal Locality**."
      },
      {
        id: "coa-s13-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory · Bandwidth Gain From Dual-Channel RAM",
        syllabusTopic: "Channel Width",
        question: "Upgrading from a single `64`-bit (`8`-byte) DDR4-2400 channel (`2400 MT/s`) to **Dual-Channel (`2 x 64-bit = 128-bit`)** at `2400 MT/s`, compute `Dual-Channel peak bandwidth in GB/s * 10` (`where 1 GB = 10^9 bytes`).",
        answer: 384,
        explanation: "Dual-channel width = `128` bits = `16` bytes/transfer. `2400 * 10^6 transfers/s * 16 B = 38.4 GB/s`. `38.4 * 10 = 384`."
      }
    ]
  },

  // =========================================================================
  // SET 14: Cache Mapping — Direct Mapped Cache Index, Tag & Comparator Sizing
  // =========================================================================
  {
    setIndex: 13,
    title: "Set 14: Cache Mapping — Direct Mapped Cache Index, Tag & Comparator Sizing",
    subtitle: "Covers Physical Address partitioning `(Tag | Line Index | Block Offset)` for Direct-Mapped caches, total cache SRAM overhead (`Tag array + Valid + Dirty bits`), conflict misses, and trace hits/misses.",
    checklist: [
      "`Block Offset = log2(Block Size)`, `Index = log2(Cache Size / Block Size)`, `Tag = AddrBits - Index - Offset`",
      "Total Cache Memory Bits = `NumLines * (Valid + Dirty + TagBits + BlockSize * 8)`",
      "Direct-Mapped uses `1` comparator of width `TagBits` + `1` `2:1` MUX/gate (`zero replacement policy needed!`)",
    ],
    traps: [
      "**Total Cache SRAM Size vs Data Capacity**: A `'32 KB cache'` refers strictly to its **Data payload** (`32 KB`), NOT counting Tag bits, Valid bits, and Dirty bits! Always add `(Valid + Dirty + Tag)` metadata per line when asked for **Total Cache Storage Overhead / Total SRAM Bits**!",
      "**Conflict Misses (Thrashing)**: Two active blocks whose addresses share the same **`Index`** (`BlockAddr_1 mod NumLines == BlockAddr_2 mod NumLines`) repeatedly evict each other in a Direct-Mapped cache even when the rest of the cache is completely empty!",
    ],
    questions: [
      {
        id: "coa-s14-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Direct Mapped Address Field Split",
        syllabusTopic: "Direct Mapped Addressing",
        question: "A byte-addressable CPU uses `32`-bit addresses and a `16 KB` **Direct-Mapped** cache with `32`-byte blocks. How many bits wide is the **TAG** field?",
        answer: 18,
        explanation: "Offset = `log2(32) = 5` bits. Number of cache lines = `16 KB / 32 B = 512` lines (`Index = log2(512) = 9` bits). Tag = `32 - 9 - 5 = 18` bits."
      },
      {
        id: "coa-s14-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Total Cache Tag + Valid + Dirty SRAM Size",
        syllabusTopic: "Cache Metadata Overhead",
        question: "Consider a `32`-bit physical address system with a `64 KB` Direct-Mapped **write-back** cache and `64`-byte blocks (`1024` lines). Each cache line stores `1` Valid bit, `1` Dirty bit, and its `Tag` bits (`Tag = 16`). Compute **TOTAL Tag + Metadata storage ONLY** across all `1024` lines in **bits** (`1024 * (1 + 1 + 16)` -> in `kilobits`, `/ 1024 = 18 Kbits`!). How many **kilobits** (`1 Kbit = 1024 bits`) of metadata (`Valid + Dirty + Tag`) are required?",
        answer: 18,
        explanation: "Offset = `6` bits; `1024` lines -> Index = `10` bits; Tag = `32 - 10 - 6 = 16` bits. Metadata per line = `1 (Valid) + 1 (Dirty) + 16 (Tag) = 18` bits. Total = `1024 * 18` bits = `18` Kbits!"
      },
      {
        id: "coa-s14-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Direct Mapped Conflict Miss Cause",
        syllabusTopic: "Conflict Thrashing",
        question: "In a `4 KB` Direct-Mapped cache (`64`-byte blocks -> `64` lines), a loop alternates accessing byte addresses `0x0000` and `0x1000` (`4096` bytes apart) `1000` times. What happens on almost every access?",
        options: [
          "`100%` cache hits after first two accesses",
          "**`100%` conflict misses (thrashing)** because `(0x0000 >> 6) mod 64 == (0x1000 >> 6) mod 64 == line 0`, repeatedly evicting each other!",
          "Half hits, half misses",
          "Capacity miss only"
        ],
        answer: 1,
        explanation: "Power-of-2 strides equal to Direct-Mapped cache size (`4 KB`) map every element onto the exact same cache line (`Index 0`), causing `100%` ping-pong conflict misses."
      },
      {
        id: "coa-s14-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Block Address Sequence Direct Mapped Trace",
        syllabusTopic: "Direct Mapped Trace",
        question: "An initially EMPTY `8`-line Direct-Mapped cache receives the following sequence of **`8` decimal block addresses** (`BlockAddr mod 8 = LineIndex`): `[0, 8, 0, 6, 8, 14, 6, 0]`. How many **cache HITS** occur?",
        answer: 0,
        explanation: "Every access misses (`0` hits!): Line `0` alternates cleanly between `0` and `8`, and Line `6` alternates between `6` and `14`, resulting in `0` hits."
      },
      {
        id: "coa-s14-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Hardware Comparator Count in Direct Mapped",
        syllabusTopic: "Cache Hit Hardware",
        question: "How many **Tag Comparators** (and of what bit-width `T`) are needed to check hit/miss in a Direct-Mapped cache with `512` cache lines and `17`-bit Tags?",
        options: [
          "`512` comparators of `17` bits each",
          "**`1` comparator of `17` bits** (`plus 1 AND gate combining Match with Valid bit!`) — because only the single indexed line is read out and compared",
          "`17` comparators of `9` bits each",
          "`0` comparators"
        ],
        answer: 1,
        explanation: "Direct mapping decodes `Index` (`9` bits) to select `1` exact row from the SRAM array, then needs ONLY **`1` comparator** of width `Tag = 17` bits (`ANDed with Valid`)."
      },
      {
        id: "coa-s14-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Direct-Mapped Cache Structural Properties",
        syllabusTopic: "Direct Mapped Characteristics",
        question: "Which properties strictly hold for a **Direct-Mapped** cache?",
        options: [
          "Each main memory block can map to **at most ONE fixed location (`Line = BlockAddr mod NumLines`)** inside the cache",
          "**Zero replacement policy bits** (`no LRU/FIFO hardware`) are needed since placement is deterministic",
          "Direct-Mapped cache typically achieves the **fastest hit time** (`lowest lookup latency`) compared to Associative caches",
          "It suffers ZERO conflict misses when `NumLines > 2`"
        ],
        answer: [0, 1, 2],
        explanation: "Direct-mapped suffers the MOST conflict misses (`1`-to-`1` fixed slot mapping!), yet has zero replacement overhead and the fastest hit path (`no N-way MUX after N parallel comparators`)."
      },
      {
        id: "coa-s14-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Byte Address to Line Index Mapping",
        syllabusTopic: "Address Mapping",
        question: "A byte-addressable CPU has a `4 KB` Direct-Mapped cache with `16`-byte blocks (`256` lines: `Index bits [11:4]`). To which cache **Line Index (`0..255` decimal)** does byte address `0x1A58` map?",
        answer: 165,
        explanation: "`0x1A58` in binary has bits `[11:4]` equal to hex digits `A5_16` (`because bottom 4 bits [3:0] = 8 are Block Offset!`). Converting `0xA5` to decimal: `10 * 16 + 5 = 165`."
      },
      {
        id: "coa-s14-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Word-Addressable Cache Offset Bits Trap",
        syllabusTopic: "Word vs Byte Addressable",
        question: "CAREFUL: A **`32`-bit WORD-addressable** CPU (`each memory address points to 1 4-byte word, NOT 1 byte!`) has `24`-bit word addresses and a Direct-Mapped cache storing `1024` words with **`8` words per block**. How many bits are used for `(Tag, Index, Word-Offset)`?",
        options: [
          "`Tag = 14, Index = 7, Offset = 3`",
          "`Tag = 12, Index = 7, Offset = 5`",
          "`Tag = 15, Index = 6, Offset = 3`",
          "`Tag = 14, Index = 5, Offset = 5`"
        ],
        answer: 0,
        explanation: "Because addresses are **word-addresses**, block size = `8` words -> Word Offset = `log2(8) = 3` bits (`NOT 5`!). Lines = `1024 / 8 = 128` -> Index = `log2(128) = 7` bits. Tag = `24 - 7 - 3 = 14` bits."
      },
      {
        id: "coa-s14-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Increasing Block Size Tag Bits Change",
        syllabusTopic: "Block Size Tradeoffs",
        question: "A `32`-bit system has an `8 KB` Direct-Mapped cache with `16`-byte blocks (`Tag = T_1`). If block size is doubled to `32` bytes while keeping total cache size fixed at `8 KB`, what is `T_1` (and does the Tag width change)?",
        answer: 19,
        explanation: "`8 KB = 2^13` bytes -> `(Index + Offset) = 13` ALWAYS in a Direct-Mapped cache regardless of block size! Thus `Tag = 32 - 13 = 19` bits in both cases (`T_1 = T_2 = 19`)!"
      },
      {
        id: "coa-s14-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Total Memory Addresses Mapping to Same Line",
        syllabusTopic: "Direct Mapping Aliasing",
        question: "A `20`-bit physical address system (`1 MB` RAM) uses a `16 KB` Direct-Mapped cache (`2^14` bytes). How many **distinct physical main-memory blocks** map onto the exact same cache line (`Index = 0`)?",
        answer: 64,
        explanation: "Main memory blocks mapping to `Line 0` share `Index` + vary across all `Tag` values! `Index + Offset = log2(16 KB) = 14` bits, so `Tag = 20 - 14 = 6` bits -> `2^6 = 64` memory blocks compete per cache line (`= RAM_size / Cache_size = 1 MB / 16 KB = 64`)."
      },
      {
        id: "coa-s14-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Cache Cold Start Valid Bit Role",
        syllabusTopic: "Valid Bit Purpose",
        question: "At system power-on (`cold boot`), why MUST hardware initialize all **Valid (`V`) bits** in the cache tag directory to `0` (`even though Tag bits hold random SRAM power-up patterns`)?",
        options: [
          "To reset the CPU clock",
          "Because if an address coincidentally matches random power-on `Tag` garbage bits when `V = 1`, the cache would falsely report a **Hit** and return corrupted data!",
          "To force write-back",
          "To increase block size"
        ],
        answer: 1,
        explanation: "On reset, SRAM cells hold arbitrary `0/1` values; clearing `V = 0` prevents spurious tag matches until real memory blocks are fetched (`setting V = 1`)."
      },
      {
        id: "coa-s14-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Hit Rate On Sequential Word Array Scan",
        syllabusTopic: "Spatial Hit Rate",
        question: "An initially empty Direct-Mapped cache has `64`-byte blocks (`holding 16 four-byte ints per block`). A program sequentially reads `A[0], A[1], ..., A[63]` (`64` consecutive `4`-byte integers starting on a `64`-byte boundary!). How many **cache HITS** occur out of those `64` reads?",
        answer: 60,
        explanation: "Every `16` integers fill `1` `64`-byte block (`4` blocks total for `64` ints). Only the first read of each block (`A[0], A[16], A[32], A[48]`) is a cold miss (`4` misses); all remaining `64 - 4 = 60` reads hit!"
      },
      {
        id: "coa-s14-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Miss Classification (3 C's)",
        syllabusTopic: "Compulsory / Capacity / Conflict",
        question: "According to the **3 C's Cache Miss Model**, which miss category CANNOT be reduced by increasing cache associativity or cache capacity (`holding block size fixed`)?",
        options: [
          "Conflict misses",
          "Capacity misses",
          "**Compulsory (Cold-Start) misses**",
          "Coherence misses"
        ],
        answer: 2,
        explanation: "The very first reference to any memory block ALWAYS misses regardless of cache size or associativity (`only larger block size / hardware prefetching cuts compulsory misses`)."
      },
      {
        id: "coa-s14-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Total SRAM Bits Including Data + Metadata",
        syllabusTopic: "Total Cache Bits",
        question: "Compute the total SRAM bits (`Data + Tag + Valid`, NO dirty bit) for a `4 KB` Direct-Mapped cache (`32`-byte blocks = `128` lines) on a `24`-bit address machine.",
        answer: 34432,
        explanation: "Data bits = `4096 bytes * 8 = 32768` bits. Lines = `4096 / 32 = 128` (`Index = 7`, `Offset = 5`, `Tag = 24 - 12 = 12`). Metadata = `128 * (1 + 12) = 1664` bits. Total SRAM = `32768 + 1664 = 34432` bits."
      },
      {
        id: "coa-s14-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Doubling Direct-Mapped Cache vs Block Size",
        syllabusTopic: "Cache Field Sensitivity",
        question: "Starting from a `32`-bit Direct-Mapped cache, which parameter changes **STRICTLY DECREASE the TAG field width** (`by 1 bit`)?",
        options: [
          "Doubling total cache data capacity (holding block size constant -> `+1` Index bit, `-1` Tag bit)",
          "Doubling block size while keeping total number of cache lines constant (total capacity doubles -> `+1` Offset bit, `-1` Tag bit)",
          "Doubling block size while keeping **total cache capacity constant** (`+1` Offset bit cancels `-1` Index bit -> Tag UNCHANGED!)",
          "Adding a `1`-bit Dirty flag to every line"
        ],
        answer: [0, 1],
        explanation: "`Tag = AddrBits - log2(CacheCapacity)`. Only doubling total cache capacity (`via more lines or larger lines at fixed line count`) reduces `Tag` by `1` bit (`Option C leaves capacity constant so Tag stays identical!`)."
      },
      {
        id: "coa-s14-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Byte Offset Extraction From Hex Address",
        syllabusTopic: "Address Bit Extraction",
        question: "A cache has `32`-byte blocks (`5`-bit Byte Offset). For byte address `0x0000123A`, what is the decimal **Byte Offset (`0..31`)** inside its cache block?",
        answer: 26,
        explanation: "`0x123A` ends in `...0011 1010_2`. Bottom `5` bits = `11010_2 = 16 + 8 + 2 = 26`."
      },
      {
        id: "coa-s14-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Larger Block Size Miss-Rate U-Curve",
        syllabusTopic: "Block Size Tradeoff",
        question: "Beyond a certain threshold (`e.g. > 64-128 bytes`), further increasing cache block size while keeping total cache size fixed actually **INCREASES** miss rate and miss penalty. Why?",
        options: [
          "Fewer total blocks fit in the cache (raising **conflict misses**), while each miss transfers excess unneeded bytes (`cache pollution + larger miss penalty`)",
          "Larger blocks lose spatial locality completely",
          "Tag comparators become too wide",
          "Valid bits stop working"
        ],
        answer: 0,
        explanation: "At fixed cache capacity, giant blocks sharply shrink the number of lines (`causing conflicts`) and fetch many unused bytes (`wasting memory bandwidth / higher miss penalty`)."
      },
      {
        id: "coa-s14-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Virtual vs Physical Indexing (VIPT Max Size Limit)",
        syllabusTopic: "VIPT Direct-Mapped Limit",
        question: "In a **Virtually Indexed, Physically Tagged (`VIPT`)** Direct-Mapped cache (`4 KB` virtual pages -> bottom `12` bits `[11:0]` invariant under address translation!), what is the **maximum Direct-Mapped cache size in `KB`** (`2^(Index+Offset) <= PageSize`) that avoids virtual synonym aliasing natively without OS page coloring?",
        answer: 4,
        explanation: "For Direct-Mapped `VIPT`, `(Index + Offset)` must fit strictly inside the `12`-bit page offset `[11:0]`, limiting cache size to `2^12 = 4 KB` (`or 4 KB * K` with `K`-way set associativity!)."
      },
      {
        id: "coa-s14-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Direct-Mapped Write-Through Hardware Simplicity",
        syllabusTopic: "Cache Policies",
        question: "Which cache configuration uses **NO `Dirty` bit** AND **NO `Replacement` bits** (`just Valid + Tag + Data`)?",
        options: [
          "`Direct-Mapped` + `Write-Back`",
          "**`Direct-Mapped` + `Write-Through`**",
          "`4-Way Set-Associative` + `Write-Back`",
          "`Fully Associative` + `Write-Through`"
        ],
        answer: 1,
        explanation: "Direct-Mapped needs `0` replacement bits, and Write-Through always updates RAM synchronously so cache lines are never dirty (`0` Dirty bits)."
      },
      {
        id: "coa-s14-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Index Bit Position Verification",
        syllabusTopic: "Cache Indexing",
        question: "A `32`-bit system uses a `128 KB` Direct-Mapped cache with `128`-byte blocks. What is the **MSB bit index (`0`-based, e.g. `16`)** of the `Index` field (`bits [MSB : LSB]`)?",
        answer: 16,
        explanation: "`128 KB = 2^17` bytes, so `Index + Offset` spans bits `0..16` (`Offset = [6:0]`, `Index = [16:7]`). Thus MSB of Index is bit `16`."
      }
    ]
  },

  // =========================================================================
  // SET 15: Fully Associative & K-Way Set-Associative Cache Architecture
  // =========================================================================
  {
    setIndex: 14,
    title: "Set 15: Fully Associative & K-Way Set-Associative Cache Architecture",
    subtitle: "Covers K-way Set-Associative & Fully Associative tag/set-index calculations, parallel tag comparators, LRU replacement metadata bits, VIPT associativity scaling, and 2-way conflict reduction.",
    checklist: [
      "`NumSets = NumLines / K`; `SetIndex = log2(NumSets)`; `Tag = AddrBits - SetIndex - Offset`",
      "`Fully Associative` (`K = NumLines`): `NumSets = 1`, `Index = 0` bits, `Tag = AddrBits - Offset`!",
      "`K`-way Set Associative needs **`K` parallel tag comparators** (`each TagBits wide`) + `K`-to-`1` MUX!",
    ],
    traps: [
      "**Associativity Doubling Effect**: Doubling associativity `K -> 2K` at fixed cache size **halves** the number of sets (`-1` Set Index bit) and **INCREASES `Tag` width by `+1` bit** (`unlike capacity doubling, which decreases Tag`!) — AND doubles the number of parallel comparators (`K -> 2K`)!",
      "In a **Fully Associative** cache (`N` blocks), there are `0` Index bits (`ALL non-offset bits form the Tag!`), and `N` parallel comparators check ALL `N` blocks simultaneously!",
    ],
    questions: [
      {
        id: "coa-s15-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · 8-Way Set-Associative Tag Bits",
        syllabusTopic: "Set-Associative Addressing",
        question: "A byte-addressable CPU has `36`-bit physical addresses and a `256 KB`, **`8`-way set-associative** cache with `64`-byte blocks. How many bits wide is the **TAG** field?",
        answer: 21,
        explanation: "Offset = `log2(64) = 6` bits. Total lines = `256 KB / 64 B = 4096`. Sets = `4096 / 8 = 512` (`Index = log2(512) = 9` bits). Tag = `36 - 9 - 6 = 21` bits."
      },
      {
        id: "coa-s15-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Fully Associative Comparator Count & Tag Bits",
        syllabusTopic: "Fully Associative Cache",
        question: "A `32`-bit system uses a `16 KB` **Fully Associative** cache with `128`-byte blocks (`Tag` bits + `0` Index bits). Compute `(Number_of_Comparators + Tag_Bits)` (`total lines + Tag_width`).",
        answer: 153,
        explanation: "Offset = `log2(128) = 7` bits -> `Index = 0` -> `Tag = 32 - 7 = 25` bits. Total cache lines = `16 KB / 128 B = 128` lines -> `128` parallel comparators. Sum = `128 + 25 = 153`."
      },
      {
        id: "coa-s15-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Doubling Associativity Effect on Fields",
        syllabusTopic: "Associativity Field Changes",
        question: "Changing a `64 KB` cache (fixed `64 B` blocks, `32`-bit address) from **2-way** set-associative to **4-way** set-associative causes:",
        options: [
          "Index bits `-1`, Tag bits **`+1`**, Comparators **`x 2`** (`2 -> 4`)",
          "Index bits `+1`, Tag bits `-1`, Comparators unchanged",
          "Tag bits unchanged, Offset bits `+1`",
          "Total cache data capacity doubles"
        ],
        answer: 0,
        explanation: "Doubling associativity `2 -> 4` halves sets (`512 -> 256`, `-1` Index bit), shifting that bit into `Tag` (`17 -> 18`, `+1` Tag bit) and requiring `4` comparators instead of `2`."
      },
      {
        id: "coa-s15-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · 2-Way Set-Associative Cache Ping-Pong Rescue",
        syllabusTopic: "2-Way Trace Analysis",
        question: "Revisit the thrashing trace `[0, 8, 0, 6, 8, 14, 6, 0]` (`block addresses`) on an initially empty **`8`-block, `2`-way Set-Associative** cache with **LRU replacement** (`4` sets: `Set = BlockAddr mod 4`). How many **cache HITS** occur out of those `8` accesses?",
        answer: 4,
        explanation: "Sets: `0, 8` -> `Set 0` (`2` ways hold BOTH `0` and `8`!); `6, 14` -> `Set 2` (`2` ways hold BOTH `6` and `14`!). Trace: `0`(miss), `8`(miss), **`0`(HIT)**, `6`(miss), **`8`(HIT)**, `14`(miss), **`6`(HIT)**, **`0`(HIT)** -> **`4` hits** (`eliminated ALL conflict misses!`)."
      },
      {
        id: "coa-s15-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Total Tag Array Comparator Gate Complexity",
        syllabusTopic: "Comparator Bits Total",
        question: "In a `4`-way set-associative cache (`32`-bit address, `128` sets, `64`-byte blocks), hardware checks all `4` ways in the indexed set simultaneously using `4` parallel comparators (`each comparing Tag bits`). How many **`XNOR` (`1`-bit equality) checks** execute per cache lookup across all `4` comparators (`4 * TagWidth`)?",
        answer: 76,
        explanation: "Offset = `6` bits, Set Index = `log2(128) = 7` bits -> `Tag = 32 - 7 - 6 = 19` bits. `4` parallel comparators × `19` bits = `76` `XNOR` equality checks."
      },
      {
        id: "coa-s15-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Associativity Tradeoffs & VIPT Scaling",
        syllabusTopic: "Associativity & VIPT",
        question: "Which statements about `K`-way Set-Associative caches are **TRUE**?",
        options: [
          "Raising `K` reduces **conflict misses** (`with diminishing returns past K = 8 or 16`)",
          "In a `VIPT` cache with `4 KB` pages, a **`4`-way set-associative** cache can scale cleanly up to **`16 KB`** (`4 * 4 KB`) while still indexing purely within the `12`-bit page offset!",
          "Fully Associative cache (`K = NumLines`) eliminates ALL conflict misses (`leaving only Compulsory + Capacity misses`)",
          "Higher associativity ALWAYS decreases L1 hit latency (`faster than Direct-Mapped`)"
        ],
        answer: [0, 1, 2],
        explanation: "Direct-mapped has the fastest hit latency (`no comparator + K-way data output MUX delay`); higher `K` trades slightly longer hit latency/power for far fewer conflict misses and larger alias-free VIPT caches."
      },
      {
        id: "coa-s15-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Determining Associativity `K` From Fields",
        syllabusTopic: "Reverse-Engineering Cache Geometry",
        question: "A `32`-bit byte-addressable CPU has a **`128 KB`** cache with `64`-byte blocks (`2048` total lines) and uses **`16`-bit Tags**. What is the **associativity `K`** of this cache (`Tag=16, Offset=6 -> Index=10 -> 1024 sets`)?",
        options: [
          "Direct-Mapped (`1`-way)",
          "**`2`-way Set-Associative** (`2048 / 1024 = 2`)",
          "`4`-way Set-Associative",
          "`8`-way Set-Associative"
        ],
        answer: 1,
        explanation: "`Offset = log2(64) = 6`, `Tag = 16`, so `Set Index = 32 - 16 - 6 = 10` bits -> `2^10 = 1024` sets. Total lines = `128 KB / 64 B = 2048` lines -> `K = 2048 / 1024 = 2`-way!"
      },
      {
        id: "coa-s15-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Total Tag + Valid + LRU Bits Overhead",
        syllabusTopic: "K-Way Metadata Bits",
        question: "A `16 KB` `4`-way set-associative cache (`64 B` blocks -> `256` total lines = `64` sets) runs on a `32`-bit CPU (`Tag = 32 - 6 - 6 = 20` bits). Each block stores `1` Valid bit + `1` Dirty bit + `20` Tag bits + **`2` Pseudo-LRU/LRU bits** (`24` metadata bits per block!). What is the total metadata storage across all `256` blocks in **bytes** (`256 * 24 / 8`)?",
        answer: 768,
        explanation: "`256` blocks × `24` metadata bits/block = `6144` bits = `6144 / 8 = 768` bytes."
      },
      {
        id: "coa-s15-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Victim Cache Architecture",
        syllabusTopic: "Victim Cache",
        question: "What is a **Victim Cache** (invented by Norman Jouppi)?",
        options: [
          "A secondary hard drive backup",
          "A tiny (`4` to `16` entry) **Fully Associative** buffer placed between L1 and L2 storing recently evicted L1 blocks — eliminating Direct-Mapped ping-pong conflict misses at minimal cost!",
          "An instruction prefetch buffer before `PC`",
          "A buffer exclusively holding Dirty bits"
        ],
        answer: 1,
        explanation: "A small fully associative Victim Cache catches lines evicted by Direct-Mapped/low-way L1 conflict misses, recovering hit latency without slowing the L1 hit path."
      },
      {
        id: "coa-s15-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Set Associativity Power-of-2 Index Solve",
        syllabusTopic: "Cache Geometry",
        question: "A `32`-bit processor's L1 cache has `512` sets, `64`-byte blocks, `17`-bit Tags, and **`128 KB`** total data capacity. What is its associativity **`K`-way** (`TotalBlocks / NumSets`)?",
        answer: 4,
        explanation: "`TotalBlocks = 128 KB / 64 B = 2048` blocks. `NumSets = 512` (`Index = 9, Tag = 32 - 9 - 6 = 17`). Associativity `K = 2048 / 512 = 4`-way."
      },
      {
        id: "coa-s15-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Parallel vs Serial Tag/Data Access",
        syllabusTopic: "Way Prediction / Access",
        question: "In a `4`-way Set-Associative L1 cache, why does reading **ALL `4` Data ways in parallel with the `4` Tag checks** (`then MUXing out the matching way`) beat checking Tags FIRST and Data SECOND?",
        options: [
          "Saves dynamic SRAM read energy",
          "**Minimizes Hit Latency** (`overlapping tag compare and data SRAM read simultaneously`), critical for 1–4 cycle L1 caches (whereas large L2 caches often read tags first serially to save power!)",
          "Avoids needing a Valid bit",
          "Doubles effective cache size"
        ],
        answer: 1,
        explanation: "L1 caches optimize strictly for speed (`parallel tag + data read -> MUX`), while huge L2/L3 caches often serialize (`tag read first, then read ONLY 1 data way`) to save dynamic power."
      },
      {
        id: "coa-s15-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Full Associative LRU Ordering Bits",
        syllabusTopic: "True LRU State Bits",
        question: "To implement **EXACT (`True`) LRU** replacement inside a `K`-way set (`maintaining a strict permutation of the K ways`), you need `ceil(log2(K!))` bits per set (`or K * ceil(log2 K) age counters`). For **`K = 4`** (`4! = 24` permutations), what is `ceil(log2(4!))`?",
        answer: 5,
        explanation: "`4! = 24`. `2^4 = 16 < 24 <= 32 = 2^5`, so exact permutation LRU needs `5` bits/set (`whereas Tree Pseudo-LRU PLRU uses only K - 1 = 3 bits/set!`)."
      },
      {
        id: "coa-s15-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Capacity vs Conflict Miss Definition",
        syllabusTopic: "3 Cs Classification",
        question: "What distinguishes a **Capacity Miss** from a **Conflict Miss** in the formal Hill 3-C's classification?",
        options: [
          "Conflict misses occur even in a Fully Associative cache",
          "Capacity misses are misses that **STILL occur in a Fully Associative cache of the SAME size** (`working set > cache capacity`); extra misses disappearing under full associativity are **Conflict misses**!",
          "Capacity misses happen only on the very first access",
          "Conflict misses occur only in virtual memory"
        ],
        answer: 1,
        explanation: "`Compulsory` = infinite-cache misses; `Capacity` = `(Fully-Assoc same size misses) - (Compulsory)`; `Conflict` = `(Set-Assoc/DM misses) - (Fully-Assoc same size misses)`."
      },
      {
        id: "coa-s15-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Set Index Mapping From Hex Address",
        syllabusTopic: "Set Index Extraction",
        question: "A `32`-bit system uses a `4`-way set-associative cache of total size `64 KB` with `32`-byte blocks (`512` sets -> `9`-bit Set Index `[13:5]`, `5`-bit Offset `[4:0]`). To which decimal **Set Index (`0..511`)** does byte address `0x000083C0` map?",
        answer: 30,
        explanation: "`0x83C0`: shift right by `5` (`divide by 32 = 0x20`): `0x83C0 / 0x20 = 0x41E`. Take modulo `512` (`bottom 9 bits = & 0x1FF`): `0x41E & 0x1FF = 0x01E = 16 + 14 = 30`!"
      },
      {
        id: "coa-s15-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Way-Associative Architecture Truths",
        syllabusTopic: "Set-Associative Rules",
        question: "Which statements correctly compare **Direct-Mapped (`1`-way)**, **`K`-way Set-Associative**, and **Fully Associative (`N`-way)** caches of equal capacity?",
        options: [
          "Direct-Mapped is the `K = 1` special case (`NumSets = NumLines`), and Fully Associative is `K = NumLines` (`NumSets = 1`)",
          "Increasing `K` strictly **increases** the Tag field bit-width for fixed total capacity & block size",
          "Increasing `K` strictly **decreases** the number of Set Index bits (`until 0 at Fully Associative`)",
          "Changing `K` changes the Block Offset bit-width"
        ],
        answer: [0, 1, 2],
        explanation: "Block Offset depends ONLY on `Block Size` (`log2(BlockSize)`), completely independent of associativity `K`."
      },
      {
        id: "coa-s15-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Minimum Associativity for Alias-Free Large VIPT",
        syllabusTopic: "VIPT Associativity",
        question: "A CPU uses **`4 KB` pages** (`12`-bit page offset) and wants a **`32 KB` L1 VIPT cache** whose `Index + Offset` stays within the `12`-bit page offset (`so L1 index never depends on virtual-to-physical translation`). What is the **minimum associativity `K`-way** required (`32 KB / 4 KB`)?",
        answer: 8,
        explanation: "Each way holds at most `4 KB` (`12` bits `[11:0]`). Achieving `32 KB` capacity cleanly requires `K = 32 KB / 4 KB = 8`-way set associativity!"
      },
      {
        id: "coa-s15-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Skewed-Associative / Column-Associative Idea",
        syllabusTopic: "Advanced Associative Mapping",
        question: "Why do `2`-way **Skewed-Associative** caches hash the address using two DIFFERENT index functions `h_0(addr)` for Way `0` and `h_1(addr)` for Way `1`?",
        options: [
          "To eliminate Valid bits",
          "So two blocks conflicting in Way `0` (`h_0(A) == h_0(B)`) almost certainly map to **DIFFERENT sets in Way `1`** (`h_1(A) != h_1(B)`), drastically cutting conflict misses!",
          "To force sequential tag checks",
          "To shrink block size"
        ],
        answer: 1,
        explanation: "Using independent index hashes per way breaks stride-based pathological conflicts across sets (`achieving miss rates close to 4-way LRU with 2-way cost`)."
      },
      {
        id: "coa-s15-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Tree-PLRU Bits Needed for 8-Way Cache",
        syllabusTopic: "Pseudo-LRU Bits",
        question: "Binary Tree **Pseudo-LRU (PLRU)** inside a `K`-way set stores `1` direction bit at every internal node of a `K`-leaf binary tree (`K - 1` bits per set). For a **`16`-way** set-associative cache (`512` sets), how many PLRU bits exist per set?",
        answer: 15,
        explanation: "A `16`-leaf full binary tree has `16 - 1 = 15` internal nodes (`15` PLRU bits per set, compared to `ceil(log2(16!)) = 45` bits for exact LRU!)."
      },
      {
        id: "coa-s15-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Cache Tag Bit Comparison vs Block Offset",
        syllabusTopic: "Tag Directory Lookup",
        question: "Why does the cache Tag comparator inspect ONLY the **`Tag`** field and ignore the `Block Offset` bits during hit/miss detection?",
        options: [
          "All bytes inside a cache block belong to the **same contiguous memory line** (`sharing one Tag`), while `Block Offset` merely selects which byte/word to return once a hit is confirmed!",
          "Block Offset bits are always zero",
          "RAM ignores Block Offset too",
          "Tag already stores the offset"
        ],
        answer: 0,
        explanation: "Every block has a single shared base block address (`Tag | Index`); once that block hits in cache, `Offset` picks the desired byte/word inside it via a MUX."
      },
      {
        id: "coa-s15-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Cache Capacity Recovery From Geometry",
        syllabusTopic: "Cache Geometry",
        question: "A `32`-bit byte-addressable CPU has a **`4`-way** set-associative cache with **`128`-byte blocks** (`Offset = 7` bits) and **`15`-bit Tags**. What is the total data capacity of this cache in **`KB`**?",
        answer: 512,
        explanation: "`Set Index = 32 - 15 - 7 = 10` bits -> `2^10 = 1024` sets. Total size = `1024 sets * 4 ways * 128 B = 4096 * 128 B = 524,288 B = 512 KB`."
      }
    ]
  },

  // =========================================================================
  // SET 16: Cache Replacement Policies (LRU/FIFO/Optimal), Write-Back & EMAT
  // =========================================================================
  {
    setIndex: 15,
    title: "Set 16: Cache Replacement Policies (LRU/FIFO/Optimal), Write-Back & EMAT",
    subtitle: "Covers LRU, FIFO (Belady's Anomaly!), and Belady's Optimal (`MIN`) traces, Write-Through vs Write-Back + Write-Allocate vs No-Write-Allocate, Write Buffers, and Effective Memory Access Time (`EMAT`).",
    checklist: [
      "`EMAT = h * t_cache + (1 - h) * (t_cache + t_miss_penalty)` = `t_cache + (1 - h) * t_miss_penalty` (`or parallel check`)",
      "`LRU` & `Optimal` obey stack property (NO Belady's Anomaly); **`FIFO` suffers Belady's Anomaly**!",
      "`Write-Back` uses Dirty bit (`evicting dirty block writes whole block back to L2/RAM`); typical pairing: `Write-Back + Write-Allocate`, `Write-Through + No-Write-Allocate`",
    ],
    traps: [
      "**Two EMAT Conventions**: Look closely at whether problem states *hierarchical* (`Miss Penalty = time to transfer block from RAM AFTER L1 tag check = t_cache + (1 - h)*t_miss`) vs *parallel* (`Access RAM = t_mem directly -> EMAT = h*t_cache + (1-h)*t_mem`) — read the wording carefully (`Miss Penalty` vs `Main Memory Access Time`)!",
      "**Write-Back Miss Penalty**: If `d` fraction of evicted cache lines are **Dirty**, average miss penalty includes writing back dirty blocks (`t_miss_eff = t_read_block + d * t_writeback_block`)!",
    ],
    questions: [
      {
        id: "coa-s16-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · EMAT Calculation With Miss Penalty",
        syllabusTopic: "EMAT Formula",
        question: "A cache has hit time `2 ns` and hit ratio `90%` (`0.90`). On a cache miss, fetching the block from main memory (`miss penalty` AFTER checking cache) takes an extra `40 ns`. What is the Effective Memory Access Time (`EMAT`) in **`ns`**?",
        answer: 6,
        explanation: "`EMAT = t_cache + (1 - h) * miss_penalty = 2 + (0.10 * 40) = 2 + 4 = 6 ns` (`equivalently 0.9*2 + 0.1*(2+40) = 1.8 + 4.2 = 6 ns`)."
      },
      {
        id: "coa-s16-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · LRU Hit Count on 4-Block Associative Cache",
        syllabusTopic: "LRU Trace",
        question: "An initially empty **`4`-block Fully Associative** cache uses **LRU** replacement on the block trace `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]` (`12` accesses). How many **cache MISSES** occur?",
        answer: 8,
        explanation: "Trace (4-frame LRU): `1`(M), `2`(M), `3`(M), `4`(M) -> `[4,3,2,1]`. `1`(H -> `[1,4,3,2]`), `2`(H -> `[2,1,4,3]`), `5`(M, evict 3 -> `[5,2,1,4]`), `1`(H -> `[1,5,2,4]`), `2`(H -> `[2,1,5,4]`), `3`(M, evict 4 -> `[3,2,1,5]`), `4`(M, evict 5 -> `[4,3,2,1]`), `5`(M, evict 1 -> `[5,4,3,2]`). Hits = `4` (`1, 2, 1, 2`); Misses = `12 - 4 = 8`!"
      },
      {
        id: "coa-s16-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Write-Back vs Write-Through Bus Traffic",
        syllabusTopic: "Write Policies",
        question: "In a multicore or single-core system where a tight loop increments a local counter `sum += i` `1000` times in memory, which write policy generates **dramatically LESS memory bus traffic** (`1` block writeback instead of `1000` writes)?",
        options: [
          "`Write-Through` with `No-Write-Allocate`",
          "**`Write-Back` with `Write-Allocate`** (`updates cache line repeatedly, sets Dirty = 1, writes back once ONLY upon eviction`)",
          "`FIFO` with `Write-Through`",
          "Random replacement with `Write-Through`"
        ],
        answer: 1,
        explanation: "Write-Back coalesces all `1000` repeated writes to `sum` inside the cache (`Dirty = 1`), writing back to main memory just once if/when evicted."
      },
      {
        id: "coa-s16-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · FIFO Trace on Same Reference String (Belady Check)",
        syllabusTopic: "FIFO Replacement Trace",
        question: "Run the exact same trace `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]` on an initially empty **`4`-block Fully Associative** cache using **FIFO** (`First-In First-Out`) replacement. How many **cache MISSES** occur?",
        answer: 10,
        explanation: "Trace `4`-frame FIFO: `1,2,3,4` (`4M`); `1,2` (`2H`, queue `[1,2,3,4]`); `5` (M, evict `1` -> `[2,3,4,5]`); `1` (M, evict `2` -> `[3,4,5,1]`); `2` (M, evict `3` -> `[4,5,1,2]`); `3` (M, evict `4` -> `[5,1,2,3]`); `4` (M, evict `5` -> `[1,2,3,4]`); `5` (M, evict `1` -> `[2,3,4,5]`). Total = `10` misses (Belady's Anomaly vs `9` misses on 3 frames!)."
      },
      {
        id: "coa-s16-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Stack Algorithm Property & Belady's Anomaly",
        syllabusTopic: "Belady's Anomaly",
        question: "Why can **LRU** and **Optimal (Belady's MIN)** replacement NEVER suffer Belady's Anomaly (`more cache blocks NEVER increases misses`), whereas **FIFO** can?",
        options: [
          "LRU and Optimal satisfy the **Stack (Inclusion) Property**: at every access `t`, the set of blocks in a `K`-block cache is always a subset of a `(K+1)`-block cache",
          "FIFO takes too many comparators",
          "LRU predicts future accesses explicitly",
          "FIFO never evicts dirty lines"
        ],
        answer: 0,
        explanation: "Because LRU and Optimal maintain a size-independent ranking order (`stack property`: `Cache_K(t) subseteq Cache_{K+1}(t)`), any hit at size `K` is guaranteed to hit at `K + 1`."
      },
      {
        id: "coa-s16-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Write-Miss Policies Explained",
        syllabusTopic: "Write-Allocate vs No-Write-Allocate",
        question: "On a **Write Miss** (CPU writes to a byte whose block is NOT currently in cache), which statements accurately describe standard policies?",
        options: [
          "**Write-Allocate (`Fetch-on-Write`)** fetches the missed block from lower memory into cache first, then writes the word (`pairs naturally with Write-Back`)",
          "**No-Write-Allocate (`Write-Around`)** writes directly to lower memory WITHOUT loading the block into cache (`pairs naturally with Write-Through`)",
          "`Write-Through` caches typically use a small **Write Buffer** (`FIFO queue`) so the CPU doesn't stall waiting for slow RAM writes",
          "`Write-Through` requires a `Dirty` bit on every cache block"
        ],
        answer: [0, 1, 2],
        explanation: "Only **Write-Back** requires a `Dirty` bit; Write-Through keeps lower memory always up to date so cache lines are never dirty (`using a Write Buffer to hide RAM write latency`)."
      },
      {
        id: "coa-s16-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Write-Back With Dirty Eviction Fraction EMAT",
        syllabusTopic: "Dirty-Line Miss Penalty",
        question: "A cache has `t_cache = 2 ns`, `hit rate = 90%` (`miss rate = 0.10`), reading a clean block takes `40 ns`, and **`50%` of evicted blocks are Dirty** (`requiring an extra 40 ns writeback` -> average miss penalty = `40 + 0.5 * 40 = 60 ns`). What is the effective `EMAT` (in **`ns`**)?",
        answer: 8,
        explanation: "Effective miss penalty = `40 + 0.5 * 40 = 60 ns`. `EMAT = 2 + 0.10 * 60 = 2 + 6 = 8 ns`."
      },
      {
        id: "coa-s16-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Belady's Optimal Algorithm Rule",
        syllabusTopic: "Optimal Replacement",
        question: "Upon a cache miss when a set is full, **Belady's Optimal (MIN)** replacement evicts the cached block that:",
        options: [
          "Was loaded earliest (`FIFO`)",
          "Was used least recently (`LRU`)",
          "**Will NOT be needed for the longest time in the future**",
          "Has the smallest Tag integer"
        ],
        answer: 2,
        explanation: "Belady's MIN (`theoretical lower bound requiring future knowledge`) evicts the block whose next future reference is furthest away (or never referenced again)."
      },
      {
        id: "coa-s16-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Optimal (`MIN`) Trace Misses Count",
        syllabusTopic: "Optimal Trace",
        question: "Evaluate **Belady's Optimal (`MIN`)** on `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]` inside a `3`-block initially empty Fully Associative cache. How many **cache MISSES** occur?",
        answer: 7,
        explanation: "Trace (3 blocks): `1`(M), `2`(M), `3`(M) -> `{1,2,3}`. `4`(M: next uses `1@4, 2@5, 3@9` -> evict **`3`** -> `{1,2,4}`). `1`(H), `2`(H). `5`(M: next uses `1@7, 2@8, 4@10` -> evict **`4`** -> `{1,2,5}`). `1`(H), `2`(H). `3`(M: next uses `4@10, 5@11`, `1,2` never used again! -> evict `1` -> `{2,3,5}`). `4`(M: evict `2` -> `{3,4,5}`). `5`(H!). Total misses = `3 + 1 + 1 + 1 + 1 = 7`!"
      },
      {
        id: "coa-s16-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Parallel Cache Lookup EMAT Calculation",
        syllabusTopic: "Parallel vs Hierarchical EMAT",
        question: "In a **simultaneous (parallel) lookup** cache (`CPU initiates Tag check and Main Memory read concurrently`), cache hit time = `10 ns`, main memory access time = `100 ns` (`if cache hits, RAM read is aborted; if misses, RAM finishes at 100 ns total`), and hit rate = `80%` (`0.8`). Compute `EMAT` in **`ns`**.",
        answer: 28,
        explanation: "In parallel lookup: `EMAT = h * t_cache + (1 - h) * t_mem = 0.8 * 10 + 0.2 * 100 = 8 + 20 = 28 ns` (`no t_cache penalty added to t_mem!`)."
      },
      {
        id: "coa-s16-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Write Buffer Hazard (RAW Forwarding in Buffer)",
        syllabusTopic: "Write Buffers",
        question: "If a Write-Through cache puts pending writes into a `4`-entry **Write Buffer** before draining to RAM, what happens if a subsequent **Read Miss** targets an address currently sitting inside the Write Buffer?",
        options: [
          "Hardware silently reads stale RAM data",
          "The memory controller either **stalls the read until the write buffer empties** OR **forwards/snoops the matching value directly from the Write Buffer** (`avoiding stale RAM reads!`)",
          "Cache turns into Direct-Mapped",
          "CPU reboots"
        ],
        answer: 1,
        explanation: "Snooping/draining the write buffer prevents RAW memory inconsistency between queued buffered writes and new read misses."
      },
      {
        id: "coa-s16-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Memory Stall Cycles Per Instruction",
        syllabusTopic: "CPU Cache CPI Impact",
        question: "A CPU has `base CPI = 1.5` (perfect cache), `100%` instruction fetches (`I-cache miss rate = 2%`), `30%` memory Load/Store data accesses (`D-cache miss rate = 10%`), and miss penalty = `40` cycles for both caches. Compute `10 * Effective_CPI` (`e.g. if 3.5, enter 35`).",
        answer: 35,
        explanation: "I-cache stalls/inst = `1.0 * 0.02 * 40 = 0.8`. D-cache stalls/inst = `0.30 * 0.10 * 40 = 1.2`. Total `CPI = 1.5 + 0.8 + 1.2 = 3.5`. `10 * 3.5 = 35`."
      },
      {
        id: "coa-s16-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Write-Back Clean Eviction Benefit",
        syllabusTopic: "Dirty Bit Function",
        question: "When an unmodified (`Clean`, `Dirty = 0`) cache line is selected for eviction in a **Write-Back** cache, what action occurs?",
        options: [
          "Write the whole block back to RAM unconditionally",
          "**Discard it immediately (`0` memory writes!)** because RAM already holds an identical copy",
          "Set `Dirty = 1` first",
          "Trigger page fault"
        ],
        answer: 1,
        explanation: "The `Dirty` bit prevents redundant writebacks of read-only or unmodified lines, writing to RAM ONLY when `Dirty == 1`."
      },
      {
        id: "coa-s16-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Required Hit Rate for Target EMAT",
        syllabusTopic: "Target Hit Ratio",
        question: "A cache has `t_cache = 4 ns` and miss penalty `50 ns` (`hierarchical: EMAT = 4 + (1 - h)*50`). What minimum hit percentage (`100 * h`, integer!) is required to guarantee `EMAT <= 9 ns`?",
        answer: 90,
        explanation: "`4 + (1 - h) * 50 <= 9 => (1 - h) * 50 <= 5 => 1 - h <= 0.10 => h >= 0.90` (`90%`)."
      },
      {
        id: "coa-s16-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Cache · Cache Replacement Algorithms Facts",
        syllabusTopic: "Replacement Policies",
        question: "Which statements about cache/page replacement algorithms are **TRUE**?",
        options: [
          "For a `2`-way set-associative cache (`K = 2`), **LRU** needs only **`1` single bit per set** (`MRU/LRU flip bit`)",
          "**LRU** approximates Optimal (`MIN`) closely using temporal locality",
          "**LFU (`Least Frequently Used`)** can keep an old once-popular block pinned in cache forever unless aging is used",
          "Belady's Anomaly applies equally to LRU and FIFO"
        ],
        answer: [0, 1, 2],
        explanation: "`2`-way LRU uses `1` flip bit per set (`indicating which of the 2 ways was NOT just accessed!`); LFU without aging suffers stale block pinning; ONLY non-stack policies like FIFO/Random suffer Belady's Anomaly (`LRU never does!`)."
      },
      {
        id: "coa-s16-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Write-Through Bandwidth Reduction Calculation",
        syllabusTopic: "Write Bandwidth",
        question: "A `1 GHz` CPU executes `100` consecutive `Store` instructions that ALL hit in a **Write-Back** L1 cache (`no cache evictions occur yet`). How many **bytes** are written across the main RAM bus immediately during those `100` store hits?",
        answer: 0,
        explanation: "On Write-Back store hits, updates go strictly into L1 (`setting Dirty = 1`) with **`0` bytes** sent to RAM until the block is eventually evicted!"
      },
      {
        id: "coa-s16-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache · Why Write-Back Caches Prefer Write-Allocate",
        syllabusTopic: "Write Policy Pairing",
        question: "Why do **Write-Back** caches pair with **Write-Allocate**, whereas **Write-Through** caches commonly pair with **No-Write-Allocate**?",
        options: [
          "Write-Back caches expect subsequent repeated writes to the same block to **hit in cache** (avoiding RAM traffic once allocated), whereas Write-Through sends every write to RAM anyway!",
          "Write-Through caches cannot store Dirty bits so allocation crashes",
          "No-Write-Allocate cannot work with Write-Through",
          "Write-Allocate forbids read hits"
        ],
        answer: 0,
        explanation: "Allocating on a write miss brings the block into Write-Back cache so later writes/reads hit fast in L1 without touching RAM; in Write-Through, subsequent writes go to RAM anyway so skipping allocation avoids evicting useful read lines."
      },
      {
        id: "coa-s16-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · `3`-Frame FIFO Misses Trace (Contrast With 4-Frame)",
        syllabusTopic: "Belady Comparison Trace",
        question: "Run `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]` (`12` accesses) on a **`3`-block** Fully Associative cache with **FIFO** replacement. How many **cache MISSES** occur (`notice this is FEWER than 10 misses on 4 frames!`)?",
        answer: 9,
        explanation: "`1,2,3`(3M); `4`(M, evict 1->`[2,3,4]`); `1`(M, evict 2->`[3,4,1]`); `2`(M, evict 3->`[4,1,2]`); `5`(M, evict 4->`[1,2,5]`); `1`(H); `2`(H); `3`(M, evict 1->`[2,5,3]`); `4`(M, evict 2->`[5,3,4]`); `5`(H). Total = `9` misses (`< 10` on 4 frames — exact Belady's Anomaly!)."
      },
      {
        id: "coa-s16-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Non-Blocking (`Lockup-Free`) Cache",
        syllabusTopic: "Hit Under Miss",
        question: "What does a **Non-Blocking (Lockup-Free) Cache** (`supporting Miss Status Holding Registers, MSHRs`) enable in Out-of-Order processors?",
        options: [
          "Halts the CPU on every cache miss",
          "**Hit-Under-Miss / Miss-Under-Miss**: continues servicing subsequent cache hits (and overlapping multiple misses) while an earlier miss waits on DRAM",
          "Turns off tag checks",
          "Uses `0` MSHRs"
        ],
        answer: 1,
        explanation: "MSHRs track outstanding misses so the L1 cache doesn't stall completely on a single load miss (`supporting Memory-Level Parallelism`)."
      },
      {
        id: "coa-s16-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Critical Word First Miss Penalty Savings",
        syllabusTopic: "Critical Word First",
        question: "A `64`-byte cache block (`8` eight-byte words) takes `16` cycles to deliver the requested word (`critical word`) + `2` cycles per remaining word (`7 * 2 = 14` extra cycles to fill the rest of the line). Using **Critical Word First & Early Restart**, how many cycles does the stalled CPU wait until it receives its requested word and resumes execution?",
        answer: 16,
        explanation: "Critical Word First transfers the needed word first (`16` cycles) and immediately forwards it to the CPU (`early restart`), hiding the remaining `14`-cycle background line fill!"
      }
    ]
  }
];
