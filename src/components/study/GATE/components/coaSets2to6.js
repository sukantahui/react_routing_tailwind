// GATE CSE Computer Organization & Architecture Question Sets: Sets 2 to 6 (20 GATE Qs per set = 100 Qs)

export const COA_SETS_2_TO_6 = [
  // =========================================================================
  // SET 2: CPU Fundamentals, Instruction Cycle, Registers & Bus Organization
  // =========================================================================
  {
    setIndex: 1,
    title: "Set 2: CPU Fundamentals, Instruction Cycle, Registers & Bus Organization",
    subtitle: "Covers Fetch-Decode-Execute cycles, PC/IR/MAR/MDR register roles, single-bus vs 3-bus datapaths, Von Neumann vs Harvard architectures, and bus arbitration.",
    checklist: [
      "PC holds NEXT instruction address; IR holds CURRENT opcode/bits; MAR connects to Address Bus; MDR bridges Data Bus",
      "Byte vs Word addressability, memory alignment & Von Neumann bottleneck",
      "Daisy-chaining vs Polling vs Independent Bus Arbitration protocols",
    ],
    traps: [
      "During **Fetch**, `MAR <- PC`, `MDR <- M[MAR]` & `PC <- PC + inst_bytes`, then `IR <- MDR`! Remember `IR` is NOT directly connected to the external data bus without going through `MDR` in classic register-transfer architectures!",
      "A `32`-bit address bus on a **word-addressable** memory with `32`-bit (`4`-byte) words addresses `2^32` WORDS = `4G * 4B = 16 GB`, NOT `4 GB`!",
    ],
    questions: [
      {
        id: "coa-s2-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE COA · CPU Registers Roles",
        syllabusTopic: "CPU Register Organization",
        question: "Which CPU register holds the **memory address** of the next memory word to be read from or written to main memory?",
        options: [
          "Instruction Register (`IR`)",
          "Memory Address Register (`MAR`)",
          "Program Counter (`PC`)",
          "Accumulator (`AC`)"
        ],
        answer: 1,
        explanation: "`MAR` latches the target address driving the external address bus during any instruction fetch or operand memory access (`PC` holds the next instruction address specifically)."
      },
      {
        id: "coa-s2-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Address Bus Capacity Word-Addressable",
        syllabusTopic: "Bus Addressing",
        question: "A processor has a `28`-bit address bus and connects to a **word-addressable** memory where each word is `32` bits (`4` bytes). What is the maximum physical memory size in **MB (`megabytes`, `1 MB = 2^20 bytes`)**?",
        answer: 1024,
        explanation: "`2^28` addressable words × `4` bytes/word = `2^30` bytes = `1024` MB (`1 GB`)."
      },
      {
        id: "coa-s2-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Program Counter Increment Trace",
        syllabusTopic: "Instruction Fetch Cycle",
        question: "A byte-addressable CPU has `PC = 0x1000` before fetching a `3`-byte instruction followed immediately by a `4`-byte conditional branch instruction (branch is **not taken**). What is `PC` in decimal (`base 10` of offset from `0x1000`, i.e., `PC_final - 0x1000`) right after fetching and executing BOTH instructions?",
        answer: 7,
        explanation: "Fetching the `3`-byte instruction advances `PC` by `+3` (`0x1003`); fetching the `4`-byte un-taken branch advances `PC` by `+4` (`0x1007`). Offset = `7` bytes."
      },
      {
        id: "coa-s2-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE COA · Von Neumann vs Harvard Architecture",
        syllabusTopic: "CPU Architectures",
        question: "What fundamental hardware distinction eliminates the **Von Neumann bottleneck** in Harvard architectures (and modern split L1-I / L1-D caches)?",
        options: [
          "Harvard machines use floating-point accumulators",
          "Harvard machines provide **physically separate instruction and data memory buses/paths**, allowing concurrent instruction fetch and data read/write",
          "Harvard machines require no Program Counter",
          "Von Neumann machines cannot execute loops"
        ],
        answer: 1,
        explanation: "Separate instruction and data buses prevent structural contention when fetching the next instruction simultaneously with a data load/store."
      },
      {
        id: "coa-s2-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Synchronous Bus Transfer Cycles",
        syllabusTopic: "Bus Timing",
        question: "A `32`-bit synchronous data bus operates at `100 MHz` (`10 ns` per clock cycle) and transfers one `32`-bit (`4`-byte) word every `2` clock cycles (address cycle + data cycle). What is its effective data bandwidth in **MB/s** (`1 MB = 10^6 bytes`)?",
        answer: 200,
        explanation: "Each `4`-byte transfer takes `2 * 10 ns = 20 ns`. Rate = `4 bytes / (20 * 10^-9 s) = 200 * 10^6 bytes/s = 200 MB/s`."
      },
      {
        id: "coa-s2-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE COA · Instruction Cycle Phase Breakdown",
        syllabusTopic: "Instruction Execution Cycle",
        question: "Which micro-operations normally occur during the **Instruction Fetch** phase (common to almost every instruction in a basic single-bus CPU)?",
        options: [
          "`MAR <- PC`",
          "`PC <- PC + instruction_length`",
          "`IR <- MDR` (after memory read completes)",
          "`ALU <- operand_1 + operand_2` (`arithmetic execution`)"
        ],
        answer: [0, 1, 2],
        explanation: "Fetch loads `MAR` from `PC`, reads memory into `MDR`, transfers opcode to `IR`, and advances `PC`. Arithmetic ALU work occurs later in the Execute phase."
      },
      {
        id: "coa-s2-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE COA · Single-Bus vs Three-Bus Datapath Steps",
        syllabusTopic: "Datapath Bus Structures",
        question: "Consider executing `ADD R3, R1, R2` (`R3 <- R1 + R2`). Why does a **three-bus** CPU datapath finish in `1` clock step, whereas a **single-bus** CPU takes `3` steps (`Y <- R1`, `Z <- R2 + Y`, `R3 <- Z`)?",
        options: [
          "Single-bus CPUs lack an ALU",
          "A single internal bus can carry only **ONE operand value at a time**, forcing temporary latch registers (`Y` and `Z`) around the ALU",
          "Three-bus CPUs do not use registers",
          "Single-bus CPUs run at lower voltage"
        ],
        answer: 1,
        explanation: "A `1`-bus CPU cannot place `R1` and `R2` onto the bus simultaneously nor read/write back in the same cycle, requiring `Y`/`Z` staging buffers (`3` cycles vs `1` cycle on 2-out/1-in 3-bus datapath)."
      },
      {
        id: "coa-s2-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · General Purpose Registers Bits in Instruction",
        syllabusTopic: "Register File Sizing",
        question: "A CPU supports `64` programmer-visible General Purpose Registers (`R0..R63`) and executes `3`-register ALU instructions (`ADD Rd, Rs1, Rs2`). How many **total bits** across the instruction word are dedicated solely to encoding the three register specifiers (`Rd, Rs1, Rs2`)?",
        answer: 18,
        explanation: "Each of the `64` registers needs `log2(64) = 6` bits. Across `3` register operands (`Rd, Rs1, Rs2`), total specifier bits = `3 * 6 = 18` bits."
      },
      {
        id: "coa-s2-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE COA · Daisy-Chain Bus Arbitration Priority",
        syllabusTopic: "Bus Arbitration",
        question: "In **Daisy-Chain Bus Arbitration**, how is priority among competing bus masters determined?",
        options: [
          "Round-robin fairness counter",
          "By **physical proximity** along the Bus Grant (`BG`) signal wire (closest device to the arbiter gets highest fixed priority and can starve downstream devices)",
          "Highest numeric device ID always wins",
          "Random backoff"
        ],
        answer: 1,
        explanation: "The arbiter's `BG` signal passes device-to-device serially; the first requesting device intercepts `BG` and blocks it from passing further down the chain."
      },
      {
        id: "coa-s2-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Memory Word Alignment Byte Count",
        syllabusTopic: "Memory Alignment",
        question: "In a `64`-bit (`8`-byte aligned) memory architecture, a `64`-bit integer must start at an address divisible by `8`. How many `bytes` of alignment padding must a compiler insert between a `1`-byte `char` stored at `0x2000` and the next `8`-byte `double`?",
        answer: 7,
        explanation: "`char` occupies `0x2000`; next multiple of `8` is `0x2008`, requiring `0x2008 - 0x2001 = 7` bytes of padding (`0x2001..0x2007`)."
      },
      {
        id: "coa-s2-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE COA · Asynchronous vs Synchronous Bus Handshaking",
        syllabusTopic: "Bus Communication",
        question: "Why can an **asynchronous bus** accommodate peripheral devices of wildly varying speeds better than a fixed-clock **synchronous bus**?",
        options: [
          "Asynchronous buses use twice as many address pins",
          "Asynchronous buses use **request/acknowledge (`Master-Ready / Slave-Ready`) handshaking**, dynamically waiting only until the slave signals completion",
          "Synchronous buses cannot connect to RAM",
          "Asynchronous buses eliminate voltage levels"
        ],
        answer: 1,
        explanation: "Full 4-phase handshaking adapts transfer duration per transaction (`fast devices go fast, slow devices assert Wait/Ack later`), rather than forcing a single worst-case clock speed."
      },
      {
        id: "coa-s2-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Unaligned Double-Access Penalty",
        syllabusTopic: "Unaligned Memory Access",
        question: "A `32`-bit (`4`-byte word) memory bus reads `1` aligned `4`-byte word per cycle (`at addresses 4k..4k+3`). How many bus read cycles does the CPU require to fetch a misaligned `32`-bit word located at byte address `0x1003` (`spanning 0x1003..0x1006`)?",
        answer: 2,
        explanation: "Byte `0x1003` lies in aligned word `0x1000..0x1003`, and bytes `0x1004..0x1006` lie in aligned word `0x1004..0x1007` -> requiring `2` separate memory reads."
      },
      {
        id: "coa-s2-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE COA · Processor Status Word (PSW / Flags)",
        syllabusTopic: "Status Registers",
        question: "Which CPU flag bit inside the **Status Register (PSW / FLAGS)** specifically indicates **signed 2's complement overflow** (`rather than unsigned carry`)?",
        options: [
          "`Zero (Z)` flag",
          "`Carry (C)` flag",
          "**`Overflow (V)`** flag",
          "`Interrupt Enable (I)` flag"
        ],
        answer: 2,
        explanation: "`C` reports unsigned carry-out from MSB, whereas `V` (`C_{n-1} XOR C_n`) reports signed 2's complement overflow."
      },
      {
        id: "coa-s2-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Control Signals in Fetch Cycle",
        syllabusTopic: "Register Transfer Steps",
        question: "Consider the 3-step instruction fetch sequence: Step 1 `(PC_out, MAR_in, Read, Clear Y, Set carry-in=1, Add, Z_in)`, Step 2 `(Z_out, PC_in, WMFC)`, Step 3 `(MDR_out, IR_in)`. How many total clock steps (T-states) does this basic instruction fetch take?",
        answer: 3,
        explanation: "`T1` loads `MAR` & computes `PC + 4 -> Z`, `T2` updates `PC` & waits for memory (`WMFC`), and `T3` transfers `MDR -> IR` (`3` clock steps)."
      },
      {
        id: "coa-s2-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE COA · Bus Master vs Slave Capabilities",
        syllabusTopic: "Bus Architecture",
        question: "Which statements about **System Buses (Address, Data, Control)** are **TRUE**?",
        options: [
          "The **Address Bus** is unidirectional (`driven by the current bus master such as CPU or DMA controller toward memory/IO`)",
          "The **Data Bus** is bidirectional (`carries data to and from memory/IO`)",
          "`N`-bit Address Bus directly determines the maximum number of addressable memory locations (`2^N`), independent of Data Bus width",
          "Increasing Data Bus width from `32` to `64` bits halves the number of addressable memory locations"
        ],
        answer: [0, 1, 2],
        explanation: "Data bus width determines bits fetched per transfer (`throughput`), NOT address space capacity (`set by Address Bus width`). Address bus is driven by active bus master; Data bus is bidirectional."
      },
      {
        id: "coa-s2-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Register File Read/Write Ports",
        syllabusTopic: "Register File Design",
        question: "A pipelined RISC CPU must decode and read `2` source registers (`Rs1, Rs2`) in the ID stage while simultaneously writing back `1` destination register (`Rd`) from the WB stage in the **exact same clock cycle**. At minimum, how many total simultaneous ports (`Read ports + Write ports`) must the Register File support?",
        answer: 3,
        explanation: "`2` independent Read ports (`Rs1, Rs2`) + `1` independent Write port (`Rd`) = `3` total simultaneous ports (`2R1W`)."
      },
      {
        id: "coa-s2-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE COA · Stack Pointer Increment Direction (x86/RISC-V)",
        syllabusTopic: "Stack Register Conventions",
        question: "In standard architectures where the **stack grows downward toward lower memory addresses** (`Full Descending Stack`), what does a `PUSH R1` (`4`-byte register) execute?",
        options: [
          "`M[SP] <- R1; SP <- SP + 4`",
          "`SP <- SP - 4; M[SP] <- R1`",
          "`SP <- SP + 4; M[SP] <- R1`",
          "`M[SP] <- R1; SP <- SP - 4`"
        ],
        answer: 1,
        explanation: "In a Full Descending stack (`SP` points to the current top item), `PUSH` pre-decrements `SP` by `4` bytes (`SP <- SP - 4`) and then writes `M[SP] <- R1`."
      },
      {
        id: "coa-s2-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Split Transaction Bus Cycles",
        syllabusTopic: "Bus Efficiency",
        question: "If a `64`-bit (`8`-byte) burst bus transmits `1` address word on cycle 1 followed by `8` consecutive `64`-bit data words (`1` per cycle on cycles `2..9`), how many total **bytes** are transferred in this `9`-cycle burst?",
        answer: 64,
        explanation: "`8` data beats × `8` bytes per beat = `64` bytes transferred (matching a standard `64`-byte cache line fill!)."
      },
      {
        id: "coa-s2-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE COA · Tri-State Shared Bus Contention",
        syllabusTopic: "Bus Hardware",
        question: "Why do internal CPU registers connect onto a shared `1`-bus CPU datapath via **Tri-State Buffers** (or `N:1` Multiplexers)?",
        options: [
          "To amplify clock frequency",
          "To ensure **at most ONE register output (`R_i,out`)** drives the shared bus at any instant, avoiding electrical short-circuit bus contention",
          "To convert serial data to parallel",
          "To double the address width"
        ],
        answer: 1,
        explanation: "Tri-state (`Hi-Z`) gates or MUXes prevent two drivers from simultaneously pulling the shared bus lines HIGH and LOW."
      },
      {
        id: "coa-s2-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE COA · Total Memory Bandwidth Bits to Bytes",
        syllabusTopic: "Bus Bandwidth",
        question: "A DDR memory channel is `64` bits (`8` bytes) wide and executes `1600` million transfers per second (`1600 MT/s`). What is its peak bandwidth in **GB/s** (`decimal gigabytes/sec`, `1 GB = 10^9 bytes`)? Enter integer (`12.8 * 10 = 128` -> compute `Bandwidth * 10`).",
        answer: 128,
        explanation: "`1600 * 10^6 transfers/s * 8 bytes/transfer = 12.8 * 10^9 bytes/s = 12.8 GB/s`. Multiplying by `10` gives `128`."
      }
    ]
  },

  // =========================================================================
  // SET 3: Instruction Formats, Expanding Opcodes & 0/1/2/3-Address Machines
  // =========================================================================
  {
    setIndex: 2,
    title: "Set 3: Instruction Formats, Expanding Opcodes & 0/1/2/3-Address Machines",
    subtitle: "Covers fixed vs variable-length encodings, Expanding Opcode calculations (`maximum supported instructions`), and evaluating expressions across 3-, 2-, 1-, and 0-address stack ISAs.",
    checklist: [
      "Expanding Opcodes: each unused `n`-address prefix creates `2^k` combinations for `(n - 1)`-address opcodes",
      "`0`-address Stack ISA uses `PUSH/POP` + zero-operand ALU (`RPN`); `1`-address uses `AC` (`LOAD/STORE/ADD`)",
      "Total instruction count capacity check: verify `sum (count_i * 2^(remaining_bits_i)) <= 2^(total_bits)`",
    ],
    traps: [
      "**Expanding Opcode Golden Check**: Suppose instruction length is `L` bits, each address is `a` bits (`opcode + 2a = L`), `k_2` 2-addr instructions exist (`consuming k_2 * 2^(2a)` slots out of `2^L`), leaving `(2^(L-2a) - k_2)` free 2-addr opcodes = `(2^(L-2a) - k_2) * 2^a` 1-addr slots!",
      "A `0`-address **Stack machine** generally executes **MORE instructions** (`short instruction size`) to compute `(A + B) * (C + D)` than a `3`-address register machine (`2` or `3` instructions), yet `0`-address instructions are shortest!",
    ],
    questions: [
      {
        id: "coa-s3-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Expanding Opcode Maximum 1-Addr",
        syllabusTopic: "Expanding Opcodes",
        question: "A processor uses fixed `16`-bit instructions (`address field = 6 bits each`), leaving `4` opcode bits (`16` prefixes) for `2`-address instructions. If the ISA already defines **`14` two-address** instructions, what is the **maximum number of `1`-address instructions** possible (assuming zero `0`-address instructions)?",
        answer: 128,
        explanation: "Total `2`-addr opcode prefixes = `2^(16 - 12) = 2^4 = 16`. Consuming `14` leaves `16 - 14 = 2` free prefixes, each expanding across the `6`-bit unused second address field: `2 * 2^6 = 2 * 64 = 128` one-address instructions!"
      },
      {
        id: "coa-s3-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Instruction Formats · Stack Zero-Address Evaluation",
        syllabusTopic: "0-Address ISA",
        question: "Which instruction sequence on a `0`-address **stack** machine correctly computes `X = (A + B) * (C - D)` (`top - second` on SUB means `second - top`, standard `SUB` pushes `second - top`)?",
        options: [
          "`PUSH A; PUSH B; ADD; PUSH C; PUSH D; SUB; MUL; POP X`",
          "`PUSH A; PUSH B; MUL; PUSH C; PUSH D; ADD; SUB; POP X`",
          "`PUSH A; PUSH C; ADD; PUSH B; PUSH D; SUB; MUL; POP X`",
          "`LOAD A; ADD B; MUL C; SUB D; STORE X`"
        ],
        answer: 0,
        explanation: "Postfix (Reverse Polish Notation) of `(A + B) * (C - D)` is `A B + C D - *`, matching `PUSH A, PUSH B, ADD, PUSH C, PUSH D, SUB, MUL, POP X`."
      },
      {
        id: "coa-s3-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · 3-Level Expanding Opcode Count",
        syllabusTopic: "Expanding Opcodes",
        question: "Instructions are `12` bits wide, and each address/register operand takes `4` bits (`16` registers). The ISA defines **`15` two-address** instructions and **`12` one-address** instructions. What is the **maximum number of `0`-address** instructions that can also be supported?",
        answer: 64,
        explanation: "Two-address prefixes = `2^(12 - 8) = 16`. `15` used -> `1` free prefix × `2^4 = 16` one-address opcodes. `12` used -> `16 - 12 = 4` free prefixes × `2^4 = 64` zero-address instructions!"
      },
      {
        id: "coa-s3-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · Minimum Instruction Count `(A*B)+(C*D)`",
        syllabusTopic: "0/1/2/3-Address Comparison",
        question: "To evaluate `X = (A * B) + (C * D)` (`A, B, C, D, X` in memory, ignoring instruction size), which ISA architecture needs the **FEWEST instructions** (`assuming memory operands allowed in arithmetic`)?",
        options: [
          "`0`-address Stack machine",
          "`1`-address Accumulator machine",
          "`2`-address machine",
          "**`3`-address machine** (`MUL R1, A, B; MUL R2, C, D; ADD X, R1, R2` -> `3` instructions!)"
        ],
        answer: 3,
        explanation: "A `3`-address machine computes each binary operation without clobbering inputs (`3` instructions), whereas `2`-address needs extra `MOV` (`4+`), `1`-address needs `LOAD/STORE` (`7`), and `0`-address needs `PUSH/POP` (`8`)."
      },
      {
        id: "coa-s3-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Fixed-Length Word Bit Allocation",
        syllabusTopic: "Instruction Bit Packing",
        question: "A `32`-bit fixed-length instruction format encodes: `1` opcode (`supporting 120 distinct operations`), `2` register operands (from `32` architectural registers), and `1` signed immediate offset filling all remaining bits. How many bits wide is the **immediate offset field**?",
        answer: 15,
        explanation: "Opcode takes `ceil(log2 120) = 7` bits (`2^7 = 128`). Each of `2` registers takes `log2(32) = 5` bits (`2 * 5 = 10`). Remaining immediate bits = `32 - (7 + 10) = 15` bits."
      },
      {
        id: "coa-s3-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · Fixed vs Variable Length ISA",
        syllabusTopic: "ISA Design Tradeoffs",
        question: "Which statements accurately compare **Fixed-Length** (`e.g. RISC-V / MIPS 32-bit`) vs **Variable-Length** (`e.g. x86 1..15 bytes`) instruction formats?",
        options: [
          "Fixed-length instructions simplify instruction fetch, `PC + 4` calculation, and parallel decode in superscalar pipelines",
          "Variable-length instructions achieve **higher code density** (smaller compiled program binary size in memory/cache)",
          "Variable-length encoding forbids any instruction from spanning two cache lines or memory pages",
          "Fixed-length encoding constrains immediate constant range unless multi-instruction sequences (`LUI + ADDI`) are used"
        ],
        answer: [0, 1, 3],
        explanation: "Variable-length x86 instructions CAN cross cache lines and page boundaries (causing tricky decode/page-fault edge cases!). Fixed-length simplifies fetch/decode at the cost of lower code density and shorter immediates."
      },
      {
        id: "coa-s3-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Instruction Formats · Minimum Bits Required Check",
        syllabusTopic: "Encoding Capacity",
        question: "A CPU must support `20` 2-address instructions (`5`-bit addresses each) AND `16` 1-address instructions (`5`-bit address). What is the **minimum instruction length (in bits)** needed assuming `2`-bit boundary not required (`integer bits`)?",
        options: [
          "`14` bits (`2^14 = 16384`; needed = `20*1024 + 16*32 = 20992` -> NO, too small!)",
          "**`15` bits** (`2^15 = 32768 >= 20*2^10 + 16*2^5 = 20480 + 512 = 20992`)",
          "`16` bits",
          "`12` bits"
        ],
        answer: 1,
        explanation: "Check slot usage: `20 * 2^10 + 16 * 2^5 = 20480 + 512 = 20992` slots. Since `2^14 = 16384 < 20992 <= 32768 = 2^15`, minimum instruction width is `15` bits!"
      },
      {
        id: "coa-s3-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Byte-Length Program Size Comparison",
        syllabusTopic: "Code Size Calculation",
        question: "On a `16`-bit RISC-like ISA (`2`-byte instructions), a function contains `45` instructions. On an `8`-bit accumulator variable-length ISA, it uses `20` `1`-byte, `15` `2`-byte, and `10` `3`-byte instructions. What is the difference `(fixed_bytes - variable_bytes)` in code size?",
        answer: 10,
        explanation: "Fixed = `45 * 2 = 90` bytes. Variable = `20(1) + 15(2) + 10(3) = 20 + 30 + 30 = 80` bytes. Difference = `90 - 80 = 10` bytes."
      },
      {
        id: "coa-s3-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · 1-Address Accumulator Sequence",
        syllabusTopic: "1-Address ISA",
        question: "On a `1`-address Accumulator machine (`LOAD M`, `ADD M`, `MUL M`, `STORE M`), how many memory **data** accesses (`reads + writes`, NOT counting instruction fetches) occur during `LOAD A; ADD B; STORE C`?",
        options: [
          "`2` (`reads A, B`)",
          "`3` (`reads A, B; writes C`)",
          "`6`",
          "`1`"
        ],
        answer: 1,
        explanation: "`LOAD A` reads 1 datum (`A`); `ADD B` reads 1 datum (`B`); `STORE C` writes 1 datum (`C`) -> exact `3` data memory accesses."
      },
      {
        id: "coa-s3-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Expanding Opcode Fractional Check",
        syllabusTopic: "Expanding Opcodes",
        question: "A `20`-bit instruction supports `5`-bit addresses (`32` registers). It encodes `1000` two-address instructions (`using 10 operand bits, leaving 10 bits -> 1024 prefixes`). How many **max `1`-address instructions** can ALSO be added (`zero 0-addr` instructions)?",
        answer: 768,
        explanation: "`1024 - 1000 = 24` unused `2`-address prefixes × `2^5 = 32` combinations over the second operand = `24 * 32 = 768` one-address instructions."
      },
      {
        id: "coa-s3-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Instruction Formats · Load/Store Architecture Definition",
        syllabusTopic: "Load-Store ISA",
        question: "What defines a **Load/Store (Register-Register)** instruction set architecture (e.g., MIPS, ARM, RISC-V)?",
        options: [
          "Every ALU instruction can directly read two operands from RAM",
          "ONLY explicit `LOAD` and `STORE` instructions access memory; all ALU arithmetic instructions operate exclusively on **CPU registers** (and immediates)",
          "Only `1` accumulator register exists",
          "Memory cannot be byte-addressed"
        ],
        answer: 1,
        explanation: "Load/Store ISAs isolate memory latency inside `LOAD`/`STORE` so ALU instructions stay fixed-cycle register-to-register."
      },
      {
        id: "coa-s3-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Minimum Stack Depth for Expression",
        syllabusTopic: "Stack Expression Evaluation",
        question: "Evaluate postfix stack program `4 5 + 3 2 * + 7 -` (`each integer pushes onto stack, operators pop top 2 and push result`). What is the **maximum stack depth** (`max number of integers simultaneously on the stack`) reached during execution?",
        answer: 3,
        explanation: "Trace stack depth: `4` (depth 1) -> `4, 5` (depth 2) -> `+ -> 9` (1) -> `9, 3` (2) -> `9, 3, 2` (**depth 3**) -> `* -> 9, 6` (2) -> `+ -> 15` (1) -> `15, 7` (2) -> `- -> 8` (1). Max depth = `3`."
      },
      {
        id: "coa-s3-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · Opcode Field Minimum Width",
        syllabusTopic: "Opcode Sizing",
        question: "An instruction set defines `60` distinct ALU operations, `12` branch instructions, `10` memory instructions, and `8` system instructions (`90` total distinct opcodes). What is the minimum **fixed opcode field width**?",
        options: [
          "`6` bits",
          "**`7` bits** (`2^6 = 64 < 90 <= 128 = 2^7`)",
          "`8` bits",
          "`9` bits"
        ],
        answer: 1,
        explanation: "`ceil(log2 90) = 7` bits."
      },
      {
        id: "coa-s3-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Instruction Memory Fetches in 2-Byte ISA",
        syllabusTopic: "Instruction Fetch Overhead",
        question: "A `16`-bit CPU (`2`-byte instructions) has ONLY an **`8`-bit** (`1`-byte) external data bus to memory (`1` byte read per memory cycle!). If a `2`-address instruction consists of a `2`-byte opcode/reg word plus two `2`-byte direct memory addresses (`6` bytes total), how many memory read cycles does it take just to **FETCH** the entire instruction?",
        answer: 6,
        explanation: "A `6`-byte instruction over a `1`-byte/cycle external bus takes `6 / 1 = 6` memory read cycles to fetch."
      },
      {
        id: "coa-s3-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · 0/1/2/3-Address Architecture Facts",
        syllabusTopic: "ISA Classification",
        question: "Which statements about `N`-address instruction architectures are **TRUE**?",
        options: [
          "A `2`-address instruction (`ADD R1, R2`) overwrites one of its source operands (`R1 <- R1 + R2`) with the destination result",
          "A `0`-address stack instruction requires **no address bits** inside arithmetic opcodes (`ADD` pops `2` top items implicitly)",
          "A `3`-address architecture always produces smaller instruction word sizes (in bits) than a `1`-address architecture",
          "An Accumulator (`1`-address) ISA implicitly uses the Accumulator `AC` as both one source and the destination"
        ],
        answer: [0, 1, 3],
        explanation: "Encoding `3` separate explicit operands makes `3`-address instruction words LONGER (more bits per instruction!) than `1`-address or `0`-address instructions, though requiring fewer instructions overall."
      },
      {
        id: "coa-s3-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Total Possible 0-Addr After Mixed Allocation",
        syllabusTopic: "Expanding Opcodes",
        question: "A `16`-bit machine has `5`-bit address fields (`32` registers). Suppose there are **`62` two-address** instructions and **`56` one-address** instructions. How many **`0`-address instructions** can additionally be encoded?",
        answer: 256,
        explanation: "Initial `2`-addr prefixes = `2^(16 - 10) = 64`. Remaining after `62` two-addr = `2` prefixes -> yields `2 * 2^5 = 64` one-addr slots. Subtracting `56` one-addr leaves `8` free one-addr slots × `2^5 = 8 * 32 = 256` zero-address instructions."
      },
      {
        id: "coa-s3-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Instruction Formats · Orthogonal Instruction Set",
        syllabusTopic: "ISA Orthogonality",
        question: "What does it mean for an Instruction Set Architecture (ISA) to be **orthogonal**?",
        options: [
          "Every instruction is `90` degrees out of phase with the clock",
          "Any **opcode** (operation) can freely pair with any **addressing mode** and any general-purpose **register** without arbitrary special-case restrictions",
          "All operands must reside in special dedicated registers (`AX/CX/DX`)",
          "Only floating-point arithmetic is supported"
        ],
        answer: 1,
        explanation: "Orthogonality means addressing modes, data types, and operations vary independently (e.g., PDP-11, VAX, or uniform RISC registers), simplifying compiler code generation."
      },
      {
        id: "coa-s3-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Postfix Stack Execution Final Result",
        syllabusTopic: "Stack ISA Evaluation",
        question: "What numeric value remains on top of the stack after executing `PUSH 6; PUSH 2; DIV; PUSH 5; MUL; PUSH 3; ADD` (`where DIV pops B then A and pushes A / B = 6 / 2`)?",
        answer: 18,
        explanation: "`6 / 2 = 3` -> `3 * 5 = 15` -> `15 + 3 = 18`."
      },
      {
        id: "coa-s3-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Instruction Formats · Subroutines Without Link Register (Stack vs Link)",
        syllabusTopic: "Control Transfer Instructions",
        question: "Why do RISC ISAs (`MIPS $ra`, `RISC-V x1`, `ARM LR`) save the return address inside a **Link Register** on `CALL`/`JAL` instead of immediately pushing it to memory like x86 `CALL`?",
        options: [
          "Leaf functions (that call no deeper functions) avoid any slow memory stack `STORE`/`LOAD` overhead completely!",
          "RISC ISAs cannot access RAM memory",
          "Link registers store floating-point exponents",
          "Memory writes are illegal inside subroutines"
        ],
        answer: 0,
        explanation: "A leaf subroutine keeps its return address strictly in `LR`/`$ra` (`0` memory traffic!), only spilling `LR` onto the memory stack if it makes nested calls."
      },
      {
        id: "coa-s3-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Instruction Formats · Total Unique Operations Capacity",
        syllabusTopic: "Opcode Calculation",
        question: "An `18`-bit instruction word splits into `4`-bit opcode, `2` `5`-bit register fields, and `1` immediate field (`unsigned`). What is the **largest unsigned immediate value** encodable?",
        answer: 15,
        explanation: "Immediate bits = `18 - (4 + 5 + 5) = 4` bits. Largest `4`-bit unsigned constant = `2^4 - 1 = 15`."
      }
    ]
  },

  // =========================================================================
  // SET 4: Addressing Modes, Effective Address Calculation & Relocation
  // =========================================================================
  {
    setIndex: 3,
    title: "Set 4: Addressing Modes, Effective Address Calculation & Relocation",
    subtitle: "Covers Immediate, Direct, Indirect, Register, Register-Indirect, Indexed, Base-Register, PC-Relative, and Auto-Increment/Decrement modes with exact Effective Address (`EA`) arithmetic.",
    checklist: [
      "`EA(PC-Relative) = PC_next + signed_offset` (using `PC` AFTER fetching the instruction!)",
      "Auto-increment `(R)+` uses `R` then adds operand size; Auto-decrement `-(R)` subtracts size FIRST then accesses",
      "Indexed `X(R_index)` for arrays (`fixed base X + varying index R`); Base-Register `offset(R_base)` for dynamic relocation",
    ],
    traps: [
      "**CRITICAL GATE TRAP**: In **PC-Relative** mode, the base `PC` added to the offset is ALREADY incremented to point to the **next instruction (`PC + len`)**, NOT the address where the branch instruction itself starts!",
      "**Auto-increment vs Auto-decrement** match Full Descending stack semantics: **`-(SP)` (`pre-decrement`)** is `PUSH` (`decrement then store`), and **`(SP)+` (`post-increment`)** is `POP` (`read then increment`)!",
    ],
    questions: [
      {
        id: "coa-s4-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · PC-Relative Effective Address",
        syllabusTopic: "PC-Relative Addressing",
        question: "A `3`-byte PC-relative branch instruction is stored at decimal byte address `1000` (`occupying 1000, 1001, 1002`). Its signed displacement field holds `-25`. What is the decimal **Effective Target Address (`EA`)** if the branch is taken?",
        answer: 978,
        explanation: "After fetching the `3`-byte instruction, `PC` points to the next instruction: `1000 + 3 = 1003`. Adding signed offset `-25` gives `EA = 1003 + (-25) = 978`."
      },
      {
        id: "coa-s4-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Addressing Modes · Classic Array Traversal Mode",
        syllabusTopic: "Indexed vs Base Modes",
        question: "Which addressing mode is specifically designed for traversing sequential array elements (`A[i]`) where the base address `A` is known at compile time and register `R` holds index `i`?",
        options: [
          "Immediate",
          "**Indexed (`offset(R_i)` / `A[R]`)**",
          "PC-Relative",
          "Direct Absolute"
        ],
        answer: 1,
        explanation: "Indexed addressing adds a fixed compile-time base offset (`A`) to a dynamic index register (`i`), computing `EA = A + R_i` seamlessly."
      },
      {
        id: "coa-s4-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Memory Indirect Reads Count & Value",
        syllabusTopic: "Indirect Addressing",
        question: "A CPU supports Memory-Indirect addressing: instruction `LOAD R1, @500` (`EA = M[500]`). Given memory words `M[500] = 800`, `M[800] = 42`, and `M[42] = 99`, what value is loaded into `R1`?",
        answer: 42,
        explanation: "Single indirection `@500` computes `EA = M[500] = 800`, then reads `M[EA] = M[800] = 42` into `R1`."
      },
      {
        id: "coa-s4-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Pre-Decrement vs Post-Increment Stack",
        syllabusTopic: "Auto-Inc / Auto-Dec",
        question: "Given `R1` acting as Stack Pointer (`SP`) on a stack growing toward **lower addresses**, which pair implements `PUSH` and `POP` consistently?",
        options: [
          "`PUSH`: Auto-increment `(R1)+`; `POP`: Auto-decrement `-(R1)`",
          "`PUSH`: **Pre-decrement `-(R1)`**; `POP`: **Post-increment `(R1)+`**",
          "`PUSH`: Immediate; `POP`: Direct",
          "`PUSH`: Post-decrement `(R1)-`; `POP`: Pre-increment `+(R1)`"
        ],
        answer: 1,
        explanation: "`PUSH` steps `R1` down to free slot first (`-(R1)`) and stores; `POP` reads current top (`(R1)+`) and steps `R1` back up."
      },
      {
        id: "coa-s4-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Base + Index + Displacement (x86 SIB)",
        syllabusTopic: "Scaled Indexed EA",
        question: "An x86-style instruction accesses `[RBX + RSI * 4 + 12]`. If `RBX = 1000`, `RSI = 7`, what is the decimal **Effective Address (`EA`)**?",
        answer: 1040,
        explanation: "`EA = 1000 + (7 * 4) + 12 = 1000 + 28 + 12 = 1040`."
      },
      {
        id: "coa-s4-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Memory Access Counts per Mode",
        syllabusTopic: "Data Access Cost",
        question: "After the instruction itself has ALREADY been fetched into `IR`, how many **operand data memory reads** does each addressing mode perform (`assuming 1 word read = 1 access`)?",
        options: [
          "**Immediate** mode performs `0` data memory reads",
          "**Register Direct (`R1`)** performs `0` data memory reads",
          "**Direct Absolute (`M[addr]`)** performs `1` data memory read",
          "**Memory Indirect (`M[M[addr]]`)** performs `1` data memory read"
        ],
        answer: [0, 1, 2],
        explanation: "Memory Indirect requires `1` memory read to fetch the pointer `M[addr]` PLUS `1` memory read to fetch the operand `M[EA]` = **`2`** data memory reads!"
      },
      {
        id: "coa-s4-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Addressing Modes · Register Indirect Pointer Dereference",
        syllabusTopic: "Pointer Dereferencing",
        question: "In C compilation, dereferencing a pointer `*ptr` where `ptr` already lives in CPU register `R2` maps directly onto which single-cycle addressing mode?",
        options: [
          "Immediate (`#R2`)",
          "**Register Indirect (`(R2)` / `[R2]`)**",
          "PC-Relative",
          "Memory Direct"
        ],
        answer: 1,
        explanation: "Register Indirect uses the value inside `R2` directly as the effective memory address (`EA = R2`, costing `1` memory read total)."
      },
      {
        id: "coa-s4-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Auto-Increment Repeated Sum Trace",
        syllabusTopic: "Auto-Increment Execution",
        question: "Memory words (`4` bytes per word!) store: `M[200]=10, M[204]=20, M[208]=30`. Register `R1 = 200`, `Sum = 0`. Executing `ADD Sum, (R1)+` (`4-byte step`) TWICE adds `M[200]` then `M[204]`. What is `Sum + R1` after those `2` executions?",
        answer: 238,
        explanation: "Exec 1 reads `M[200] = 10` (`Sum=10`) and advances `R1 = 204`. Exec 2 reads `M[204] = 20` (`Sum=30`) and advances `R1 = 208`. Total `Sum + R1 = 30 + 208 = 238`."
      },
      {
        id: "coa-s4-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Immediate Mode Write Restriction",
        syllabusTopic: "Immediate Addressing",
        question: "Why can **Immediate addressing** (`e.g. #42`) NEVER be used as the **destination** operand of an instruction like `STORE`?",
        options: [
          "Immediates exceed `64` bits",
          "An immediate constant is embedded inside the read-only instruction stream (`no assignable storage location / lvalue exists`)",
          "Immediate values are always floating-point",
          "Immediates overwrite `PC`"
        ],
        answer: 1,
        explanation: "An immediate has zero memory or register address — storing into a literal constant makes no sense (`only source operands can be immediate`)."
      },
      {
        id: "coa-s4-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Branch Target Offset Calculation",
        syllabusTopic: "PC-Relative Offset",
        question: "A `4`-byte branch instruction sits at `0x4000` and needs to jump backward to loop header `0x3FD0`. What **signed decimal displacement** (`target - PC_next`) must the assembler encode in the branch offset field (`in bytes`)?",
        answer: -52,
        explanation: "`PC_next = 0x4000 + 4 = 0x4004`. Target `0x3FD0 - 0x4004 = -0x34 = -(3*16 + 4) = -52` bytes."
      },
      {
        id: "coa-s4-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Addressing Modes · Base-Register Dynamic Relocation",
        syllabusTopic: "Base Register Mode",
        question: "Which addressing mode allows the OS to relocate an entire compiled module anywhere in memory at load time simply by updating ONE base register `R_base`?",
        options: [
          "Direct Absolute",
          "**Base-Register Addressing** (`EA = R_base + offset`)",
          "Immediate",
          "Auto-Decrement"
        ],
        answer: 1,
        explanation: "Base-register addressing keeps all data/code offsets relative to `R_base`, so changing `R_base` shifts the module cleanly without modifying instruction bytes."
      },
      {
        id: "coa-s4-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · 2's Complement Signed Displacement Range",
        syllabusTopic: "Branch Displacement Range",
        question: "With an `8`-bit signed **byte** branch displacement `[-128 .. +127]` around `PC_next`, how many distinct target byte offsets can the branch encode?",
        answer: 256,
        explanation: "An `8`-bit signed offset spans `2^8 = 256` distinct byte offsets `[-128 .. +127]` around `PC_next`."
      },
      {
        id: "coa-s4-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Implied / Implicit Addressing",
        syllabusTopic: "Implied Addressing",
        question: "Instructions such as `CLC` (Clear Carry flag), `NOP`, or stack `ADD` (`on 0-address machine`) use which addressing mode?",
        options: [
          "Immediate",
          "**Implied (Implicit)** addressing",
          "Scaled Indexed",
          "Direct Memory"
        ],
        answer: 1,
        explanation: "The operand (`Carry flag`, `Top-of-Stack`, `AC`) is implicitly fixed by the opcode itself with zero explicit operand specifier bits."
      },
      {
        id: "coa-s4-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Indexed Plus Indirect Modes Combined",
        syllabusTopic: "EA Computation",
        question: "Suppose `PC = 300`, `R1 = 200`, index `XR = 50`, and instruction `LOAD AC, 400(R1)` uses **Base-Displacement** (`EA = R1 + 400`, then `AC <- M[EA]`). Given `M[600] = 75`, `M[450] = 88`, `M[700] = 99`, what value is loaded into `AC`?",
        answer: 75,
        explanation: "`EA = R1 + 400 = 200 + 400 = 600`. Therefore `AC <- M[600] = 75`."
      },
      {
        id: "coa-s4-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Program Relocation & Static Code Properties",
        syllabusTopic: "Position-Independent Code",
        question: "Which addressing modes keep machine code **position-independent** (`relocatable at any base address without patching binary instructions`)?",
        options: [
          "Immediate (`#const`)",
          "Register Direct (`R_i`) & Register Indirect (`(R_i)`)",
          "**PC-Relative** (`for local branches and literals`)",
          "Direct Absolute (`JMP 0x00401200`)"
        ],
        answer: [0, 1, 2],
        explanation: "Immediate, Register, and PC-Relative modes contain zero hardcoded absolute memory addresses, unlike Direct Absolute (`0x00401200`), which breaks if relocated."
      },
      {
        id: "coa-s4-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Pre-Indexed vs Post-Indexed Indirect",
        syllabusTopic: "Pre/Post Indexed",
        question: "Compare **Pre-Indexed Indirect** (`EA = M[Base + Index]`) vs **Post-Indexed Indirect** (`EA = M[Base] + Index`). Given `Base = 100`, `Index = 4`, `M[100] = 500`, `M[104] = 800`, `M[504] = 17`, `M[800] = 99`. What is `Operand(Post-Indexed) + Operand(Pre-Indexed)`?",
        answer: 116,
        explanation: "`Pre-Indexed`: `EA = M[100+4] = M[104] = 800`, operand = `M[800] = 99`. `Post-Indexed`: `EA = M[100] + 4 = 500 + 4 = 504`, operand = `M[504] = 17`. Sum = `99 + 17 = 116`."
      },
      {
        id: "coa-s4-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Addressing Modes · Zero-Page / Direct Short Mode",
        syllabusTopic: "Addressing Speed Tradeoff",
        question: "Among `Direct`, `Register`, `Indirect`, and `Immediate` modes, which TWO modes execute **fastest** (requiring zero data memory read cycles)?",
        options: [
          "Direct & Indirect",
          "**Register Direct & Immediate**",
          "Immediate & Memory Direct",
          "PC-Relative & Indirect"
        ],
        answer: 1,
        explanation: "Immediate operands reside directly inside the already-fetched instruction, and Register Direct reads internal high-speed SRAM registers (`0` slow RAM accesses!)."
      },
      {
        id: "coa-s4-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Pointer Chain `**pp` Memory Reads",
        syllabusTopic: "Double Indirection",
        question: "In a CPU executing `int x = **pp;`, pointer `pp` is held in register `R1`, pointing to memory `M[R1]` which holds address `p`, and `M[p]` holds integer `x`. Aside from fetching the instruction(s), how many **data memory read cycles** occur to retrieve `x`?",
        answer: 2,
        explanation: "First read (`Register Indirect`: `R2 <- M[R1]`) loads `p`; second read (`R3 <- M[R2]`) loads `x`. Total = `2` data memory reads."
      },
      {
        id: "coa-s4-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Addressing Modes · Struct Field Access Mode",
        syllabusTopic: "Displacement Addressing",
        question: "Accessing a C `struct` field `ptr->salary` (located at fixed byte offset `+16` from `ptr` held in `R3`) directly utilizes which addressing mode?",
        options: [
          "Immediate",
          "**Base-plus-Displacement (`16(R3)`)**",
          "PC-Relative",
          "Auto-Decrement"
        ],
        answer: 1,
        explanation: "Compiler emits a single load `LW R1, 16(R3)` using Base (`R3`) + fixed Displacement (`16`)."
      },
      {
        id: "coa-s4-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Addressing Modes · Mixed Instruction Word Byte Addressability",
        syllabusTopic: "Word-Aligned PC Arithmetic",
        question: "On a word-addressed `32`-bit RISC machine (`each word address steps by +1, NOT +4`), a `1`-word branch instruction at word address `500` has signed word displacement `+18`. What word address does the taken branch jump to (`PC_next + 18`)?",
        answer: 519,
        explanation: "Fetching the `1`-word instruction advances `PC` to `500 + 1 = 501`. Adding signed offset `+18` yields target word address `501 + 18 = 519`."
      }
    ]
  },

  // =========================================================================
  // SET 5: RISC vs CISC, Stack Frames, Subroutines & Little/Big Endian
  // =========================================================================
  {
    setIndex: 4,
    title: "Set 5: RISC vs CISC, Stack Frames, Subroutines & Little/Big Endian",
    subtitle: "Covers RISC vs CISC design philosophies, register windows (SPARC), call-stack activation records (`RA, FP, SP`), leaf vs non-leaf calls, and Little-Endian vs Big-Endian byte ordering.",
    checklist: [
      "**Little-Endian**: **L**SB byte goes at **L**owest memory address (`x86`, `RISC-V`); **Big-Endian**: **M**SB byte goes at lowest address (network byte order)",
      "RISC: fixed-length instructions, `Load/Store`, many registers, hardwired control, few addressing modes",
      "CISC: variable-length instructions, memory-to-memory ops, microprogrammed control, rich addressing modes",
    ],
    traps: [
      "Changing endianness ONLY reverses the order of **bytes within a multi-byte scalar word (`int`, `short`, `long`)** — it does NOT reverse bits inside a byte, nor reverse element ordering in a `char[]` string or `int[]` array!",
      "In **Big-Endian** vs **Little-Endian**, if `int x = 0x12345678` is stored at `0x100`, reading **byte** `*(char*)0x100` yields `0x78` on Little-Endian (`0x12` on Big-Endian).",
    ],
    questions: [
      {
        id: "coa-s5-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Endianness · Little-Endian Byte Memory Layout",
        syllabusTopic: "Byte Ordering",
        question: "The `32`-bit hexadecimal word `0x1A2B3C4D` is stored at byte address `0x1000` in a **Little-Endian** machine. What byte value sits at memory address **`0x1001`**?",
        options: [
          "`0x1A`",
          "`0x2B`",
          "`0x3C`",
          "`0x4D`"
        ],
        answer: 2,
        explanation: "Little-Endian stores LSB first: `0x1000 -> 0x4D`, **`0x1001 -> 0x3C`**, `0x1002 -> 0x2B`, `0x1003 -> 0x1A`."
      },
      {
        id: "coa-s5-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Endianness · Big-Endian to Little-Endian Interpret",
        syllabusTopic: "Endian Swap Calculation",
        question: "Four consecutive memory bytes starting at `0x200` hold `[0x00, 0x00, 0x01, 0x02]` (`0x200` to `0x203`). If a **Big-Endian** CPU reads a `32`-bit unsigned integer from `0x200`, what is its **decimal** value?",
        answer: 258,
        explanation: "Big-Endian reads `0x200` as MSB: `0x00000102 = 1 * 256 + 2 = 258`."
      },
      {
        id: "coa-s5-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE RISC · SPARC Overlapping Register Windows",
        syllabusTopic: "RISC Register Windows",
        question: "A SPARC-style RISC CPU has `8` global registers plus `6` circular register windows, where each window has `8` Input, `8` Local, and `8` Output registers (`Input` of window `i+1` overlaps `Output` of window `i`, so only `8 Local + 8 Shared = 16` physical registers per window!). What is the **total number of physical registers** in the CPU (`Globals + Windows * (Local + Shared)`)?",
        answer: 104,
        explanation: "Each window contributes `8` unique Local registers + `8` Output registers (shared as next window's Input): `8 + 6 * (8 + 8) = 8 + 96 = 104` physical registers!"
      },
      {
        id: "coa-s5-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE RISC vs CISC · Defining Architectural Features",
        syllabusTopic: "RISC vs CISC",
        question: "Which characteristic belongs strictly to **RISC** (`not traditional CISC`)?",
        options: [
          "Variable-length instructions ranging `1..15` bytes",
          "Memory-to-memory string copy and polynomial instructions",
          "**Single-cycle target execution with hardwired control and Load/Store-only memory access**",
          "Large microcode ROM holding multi-cycle instruction sequences"
        ],
        answer: 2,
        explanation: "RISC prioritizes uniform fixed instruction size, Load/Store memory isolation, hardwired fast decode, and large register files (`CISC` uses variable lengths, microcode ROM, and memory-to-memory ops)."
      },
      {
        id: "coa-s5-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Subroutines · Stack Frame Depth Calculation",
        syllabusTopic: "Call Stack Frames",
        question: "Each stack frame (activation record) of recursive `fact(n)` pushes `4` bytes for argument `n`, `4` bytes for saved `$ra`, and `8` bytes for saved locals/alignment (`16` bytes per call). Before calling `fact(1)`, `SP = 0x8000` (descending stack). Assuming `fact(5) -> fact(4) -> ... -> fact(1)` pushes `5` frames of `16` bytes, how many total **bytes** did `SP` decrease across those `5` nested calls?",
        answer: 80,
        explanation: "`5` active call frames × `16` bytes/frame = `80` bytes (`SP` moves `80` bytes downward)."
      },
      {
        id: "coa-s5-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Endianness · String & Array Byte Order Rules",
        syllabusTopic: "Endianness Nuances",
        question: "Consider C code `char str[] = \"ABCD\";` (`ASCII: A=0x41, B=0x42, C=0x43, D=0x44`) starting at address `0x500`. Compare a **Little-Endian** CPU vs a **Big-Endian** CPU:",
        options: [
          "At byte address `0x500`, BOTH machines store `'A'` (`0x41`), and at `0x501` BOTH store `'B'` (`0x42`)",
          "If read as ONE `32`-bit integer `*(uint32_t*)str`, Little-Endian yields `0x44434241` while Big-Endian yields `0x41424344`",
          "Endianness reverses the order of bits inside every `char` byte",
          "Network protocols (`TCP/IP headers`) standardize on **Big-Endian (`Network Byte Order`)**"
        ],
        answer: [0, 1, 3],
        explanation: "Character arrays follow element index order `0, 1, 2, 3` identically on all machines (`0x41, 0x42...`); only interpreting multi-byte scalars packs bytes MSB-first (Big) vs LSB-first (Little). Bits within a byte are never reversed by endianness."
      },
      {
        id: "coa-s5-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subroutines · Caller-Saved vs Callee-Saved Registers",
        syllabusTopic: "Calling Conventions",
        question: "Why do RISC ABIs partition general-purpose registers into **Caller-Saved (`$t0..$t9`)** and **Callee-Saved (`$s0..$s7`)**?",
        options: [
          "Caller-saved registers cannot hold integers",
          "Callee functions can freely trash Caller-saved registers with zero saves (`fast leaf calls`), while values needing preservation across calls live in Callee-saved registers",
          "Only Callee-saved registers can access memory",
          "To prevent interrupts"
        ],
        answer: 1,
        explanation: "Splitting registers avoids unnecessary stack spills: short values inside leaf functions use `$t` without spilling, while live variables spanning across calls stay safely in `$s`."
      },
      {
        id: "coa-s5-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Endianness · `short` Read Inside `int` Word",
        syllabusTopic: "Endian Type Punning",
        question: "A Little-Endian `32`-bit system stores `uint32_t x = 0x05020104` at address `0x100`. A `uint16_t` (`16`-bit unsigned integer) is read from address **`0x102`** (`top 2 bytes`). What **decimal** value is read (`0x0502` -> decimal)?",
        answer: 1282,
        explanation: "Bytes in Little-Endian: `0x100: 0x04`, `0x101: 0x01`, `0x102: 0x02`, `0x103: 0x05`. Reading Little-Endian `uint16_t` from `0x102..0x103` gives `0x0502 = 5 * 256 + 2 = 1282`."
      },
      {
        id: "coa-s5-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE RISC · Delayed Branch Slot Removal in Modern CPUs",
        syllabusTopic: "RISC Evolution",
        question: "Classic MIPS had `1` **branch delay slot** (`instruction right after branch always executes`). Modern architectures like RISC-V dropped branch delay slots primarily because:",
        options: [
          "Delay slots expose microarchitectural pipeline depth directly to the ISA and break in **superscalar / dynamic out-of-order CPUs** (`hardware branch predictors handle branches better!`)",
          "RISC-V has zero branches",
          "Delay slots make programs shorter",
          "Compiler scheduling is impossible in RISC-V"
        ],
        answer: 0,
        explanation: "Binding an ISA to a `1`-stage delay slot hurts superscalar (`multi-issue`) and deep pipelines; modern dynamic branch prediction cleanly outperforms fixed delay slots."
      },
      {
        id: "coa-s5-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Subroutines · Nesting Subroutine Calls Stack Entries",
        syllabusTopic: "Return Address Stack",
        question: "Suppose function `main` calls `A`, `A` calls `B`, and `B` calls `C`, where each `CALL` pushes a `4`-byte return address onto the stack (`POP`ed on `RET`). When execution is currently inside `C`, how many bytes of return addresses occupy the call stack?",
        answer: 12,
        explanation: "`main -> A -> B -> C` executes `3` active `CALL`s (`returning to main, A, B`), holding `3 * 4 = 12` bytes of return addresses."
      },
      {
        id: "coa-s5-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Subroutines · Frame Pointer (`FP` / `EBP`) Purpose",
        syllabusTopic: "Activation Records",
        question: "Even though `SP` tracks the top of the stack, why do debuggers and compilers often maintain a separate **Frame Pointer (`FP` / `RBP`)** during a function call?",
        options: [
          "Because `SP` can shift dynamically inside a function (`e.g. alloca / dynamic pushes`), whereas **`FP` remains fixed as a constant anchor** for parameters and local variables",
          "Because `SP` cannot read RAM",
          "Because `FP` holds the ALU flags",
          "To count interrupts"
        ],
        answer: 0,
        explanation: "`FP` stays pinned throughout the function body, keeping offsets for arguments (`[FP + 8]`) and locals (`[FP - 4]`) invariant even if `SP` moves dynamically."
      },
      {
        id: "coa-s5-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Endianness · `ntohl` Network to Host Swap",
        syllabusTopic: "Byte Swapping",
        question: "A Big-Endian network packet sends the 2-byte (`16`-bit) port field `[0x01, 0xBB]` (`443` HTTPS). If a buggy Little-Endian receiver reads those two bytes directly WITHOUT calling `ntohs()`, what unsigned decimal number (`0xBB01`) does it wrongly read?",
        answer: 47873,
        explanation: "`0xBB01 = 11 * 4096 + 11 * 256 + 0 * 16 + 1 = 45056 + 2816 + 1 = 47873` (`instead of 0x01BB = 443`)."
      },
      {
        id: "coa-s5-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE RISC · Register Windows Overflow Interrupt",
        syllabusTopic: "Register Windows",
        question: "In a CPU with `8` circular register windows, what happens when nested subroutine calls exceed `7` levels deep (wrapping around to a busy window)?",
        options: [
          "The CPU halts permanently",
          "A **Window Overflow Trap** fires so the OS/handler spills older window registers cleanly to the memory stack",
          "Remaining calls overwrite globals `R0..R7`",
          "ALU drops carry bits"
        ],
        answer: 1,
        explanation: "When `CWP` (Current Window Pointer) hits `WIM` (Window Invalid Mask), a Window Overflow trap saves an occupied window to RAM (`and Window Underflow restores it on return`)."
      },
      {
        id: "coa-s5-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE RISC vs CISC · Effective Cycles Per Program Comparison",
        syllabusTopic: "RISC vs CISC Performance",
        question: "Machine A (`RISC`) runs at `2 GHz`, needs `1000` instructions, and averages `CPI = 1.5`. Machine B (`CISC`) runs at `1 GHz`, needs `600` instructions, and averages `CPI = 2.0`. Compute `(ExecTime_B / ExecTime_A) * 10` (`CPU_time = IC * CPI / f_clk`).",
        answer: 16,
        explanation: "`T_A = (1000 * 1.5) / 2 GHz = 750 ns`. `T_B = (600 * 2.0) / 1 GHz = 1200 ns`. Ratio `1200 / 750 = 1.6`, so `1.6 * 10 = 16`."
      },
      {
        id: "coa-s5-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE COA · Subroutine Linkage & Stack Operations",
        syllabusTopic: "Subroutine Execution",
        question: "Which mechanisms are valid ways for a caller to pass parameters to a callee in assembly/ISA conventions?",
        options: [
          "Inside dedicated argument **CPU registers** (`e.g. a0..a7 in RISC-V / RDI, RSI in x86-64`)",
          "Pushed onto the **memory call stack** (`used for overflow arguments > register count`)",
          "Placed in a fixed memory parameter block whose pointer is passed in a register",
          "Hardcoding arguments inside `PC` directly"
        ],
        answer: [0, 1, 2],
        explanation: "Parameters pass via registers (`fastest`), the memory stack, or a parameter block pointer (`PC` only tracks instruction control flow!)."
      },
      {
        id: "coa-s5-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Endianness · Big-Endian Address Offset",
        syllabusTopic: "Endianness Addressing",
        question: "A `64`-bit integer `0x0123456789ABCDEF` sits at `0x4000` on a **Big-Endian** machine. At what offset `k` (`0..7`, i.e., `0x4000 + k`) is the byte `0x89` located?",
        answer: 4,
        explanation: "Big-Endian places MSB `0x01` at `+0`, `0x23` at `+1`, `0x45` at `+2`, `0x67` at `+3`, and **`0x89` at `+4`**."
      },
      {
        id: "coa-s5-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE RISC · Hardwired Register `R0 = 0` Benefits",
        syllabusTopic: "Zero Register `R0`",
        question: "Why do RISC ISAs (`MIPS $zero`, `RISC-V x0`) dedicate register `0` permanently hardwired to constant **`0`**?",
        options: [
          "To eliminate zero constants from ALU hardware",
          "It lets common pseudo-instructions like `MOV Rd, Rs` (`ADD Rd, Rs, x0`), `NOP` (`ADD x0, x0, x0`), and `CMP`/`BLE` execute using existing ALU formats without extra opcodes",
          "It stores stack overflows",
          "It reduces clock cycle time by `50%`"
        ],
        answer: 1,
        explanation: "Having `x0 = 0` gives register-register `MOV`, `NEG`, `NOP`, and branch-on-zero comparisons for free inside standard 3-register ALU/Branch formats."
      },
      {
        id: "coa-s5-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Subroutines · Total Memory Reads During Nested Stack Unwind",
        syllabusTopic: "Subroutine Execution",
        question: "A leaf subroutine saves NO callee registers (`uses only $t0` and returns via `JR $ra`). A caller saved `$ra` (`4` bytes) and `$t0` (`4` bytes) before `JAL`, and restores both after return (`2` reads). How many **data memory writes + reads** (`bytes transferred` -> `bytes written + bytes read`) did the caller perform strictly for saving/restoring those `2` registers?",
        answer: 16,
        explanation: "Saving `2` registers writes `8` bytes (`4 + 4`), and restoring reads `8` bytes (`4 + 4`). Total bytes transferred = `8 + 8 = 16` bytes."
      },
      {
        id: "coa-s5-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE CISC · Microcoded String/Complex Ops",
        syllabusTopic: "CISC Features",
        question: "Instructions like `REP MOVSB` (repeat memory byte block move) in x86 or `POLY` in VAX reflect which architectural style?",
        options: [
          "Pure RISC Load/Store",
          "**CISC** (Complex Instruction Set Computer — high semantic gap closure with multi-cycle microcode)",
          "VLIW only",
          "Stack-only machine"
        ],
        answer: 1,
        explanation: "Single complex opcodes performing entire loops over memory operands are classic CISC design traits."
      },
      {
        id: "coa-s5-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Endianness · `int` Read Across Endian Conversion",
        syllabusTopic: "Endianness",
        question: "Value `0x00010203` is written as a `32`-bit word at address `0x100` in **Big-Endian** mode. If switched to **Little-Endian** mode without touching memory bytes, reading a single **`16`-bit unsigned integer** at `0x100` reads bytes `[0x00, 0x01]` in Little-Endian order (`0x0100`). What decimal value is read?",
        answer: 256,
        explanation: "Big-Endian stored `0x100: 0x00`, `0x101: 0x01`. Reading those two bytes in Little-Endian places `0x01` as MSB and `0x00` as LSB -> `0x0100 = 256`."
      }
    ]
  },

  // =========================================================================
  // SET 6: Computer Arithmetic — Ripple/CLA ALU, Booth & Array Multiplication
  // =========================================================================
  {
    setIndex: 5,
    title: "Set 6: Computer Arithmetic — Ripple/CLA ALU, Booth & Array Multiplication",
    subtitle: "Covers Ripple vs Carry Look-Ahead ALU design, Booth's & Bit-Pair Recoding (`Radix-4 Booth`) multiplication, restoring vs non-restoring division steps, and Wallace Tree hardware.",
    checklist: [
      "Booth's recoding scans `(q_i, q_{i-1})` (`q_{-1} = 0`): `00->0`, `01->+M`, `10->-M`, `11->0`",
      "Modified (Radix-4) Bit-Pair Recoding halves partial products from `n` down to `n / 2`",
      "Non-Restoring Division avoids restoring failed subtracts by alternating `+M` or `-M` in next step",
    ],
    traps: [
      "Don't forget the appended dummy bit **`q_{-1} = 0`** to the right of LSB `q_0` when applying Booth's algorithm (`e.g., 0110 -> recode pairs with q_{-1}=0`)!",
      "In Booth's signed multiplication, best-case (`all 0s or all 1s`: e.g. `1111 1111 = -1`) takes ONLY **`1`** subtraction (`at LSB`), whereas worst-case (`0101...01`) takes **`n`** additions/subtractions (`fixable via Bit-Pair recoding to n/2`)!",
    ],
    questions: [
      {
        id: "coa-s6-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Arithmetic · Booth Recoding Pair Rule",
        syllabusTopic: "Booth's Algorithm",
        question: "In standard Booth's `n`-bit signed multiplication scanning adjacent multiplier bits `(Q_0, Q_{-1})` at each step, when does the algorithm **SUBTRACT** the multiplicand `M` (`A <- A - M`)?",
        options: [
          "When `(Q_0, Q_{-1}) = (0, 1)`",
          "**When `(Q_0, Q_{-1}) = (1, 0)`** (`entering a run of 1s!`)",
          "When `(Q_0, Q_{-1}) = (1, 1)`",
          "When `(Q_0, Q_{-1}) = (0, 0)`"
        ],
        answer: 1,
        explanation: "Because a block of `1`s `011110 = +32 - 2`, Booth subtracts `M` (`-1 * M`) when crossing `10` (start of `1`s) and adds `M` (`+1 * M`) when crossing `01` (end of `1`s)."
      },
      {
        id: "coa-s6-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Booth Addition & Subtraction Operations Count",
        syllabusTopic: "Booth Operation Count",
        question: "Using `8`-bit Booth's multiplication, multiplier `Q = 0011 1100_2` (`+60`, with `q_{-1} = 0`) is multiplied by `M`. How many total **non-zero ALU arithmetic operations (`ADD` + `SUB`)** are executed across all `8` cycles (`counting transitions 01 and 10`)?",
        answer: 2,
        explanation: "Appending `q_{-1} = 0` to `0011 1100`: `0 0 1 1 1 1 0 0 [0]`. Moving right-to-left: `(0,0)->0`, `(0,0)->0`, `(1,0)->SUB`, `(1,1)->0`, `(1,1)->0`, `(1,1)->0`, `(0,1)->ADD`, `(0,0)->0`. Only `2` arithmetic operations (`1 SUB + 1 ADD`) occur!"
      },
      {
        id: "coa-s6-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Bit-Pair Recoding Partial Products",
        syllabusTopic: "Modified Booth (Radix-4)",
        question: "With **Radix-4 Booth (Bit-Pair Recoding)** on two `32`-bit signed operands (`choosing {-2M, -M, 0, +M, +2M}` per `2`-bit pair), what is the exact **maximum number of partial products** generated?",
        answer: 16,
        explanation: "Grouping `32` multiplier bits into overlapping `3`-bit windows stepping by `2` bits cuts partial products cleanly in half: `32 / 2 = 16` partial products."
      },
      {
        id: "coa-s6-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Restoring vs Non-Restoring Division",
        syllabusTopic: "Binary Division",
        question: "What advantage does **Non-Restoring Division** hold over Restoring Division?",
        options: [
          "It avoids performing any shifts",
          "When `A - M < 0`, instead of immediately adding `M` back to restore `A` (`extra add step`), it shifts `(A, Q)` directly and **adds `M` in the next iteration** (`at most 1 ALU op per bit!`)",
          "It always terminates in `1` cycle regardless of `n`",
          "It converts division into multiplication automatically"
        ],
        answer: 1,
        explanation: "Restoring requires restoring `A <- A + M` immediately before the next shift/subtract (`up to 2 ALU ops/bit`); Non-Restoring folds restoration into the next step (`2A - M + M -> 2A + M`, `exact 1 ALU op/bit` + at most `1` final fixup if `A < 0`)."
      },
      {
        id: "coa-s6-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Booth Recoding Signed Digit Sum",
        syllabusTopic: "Booth Signed-Digit Check",
        question: "Apply `4`-bit Booth recoding (`bits q_3 q_2 q_1 q_0` with `q_{-1} = 0`) to `-5 = 1011_2`. Recoded digits `r_3 r_2 r_1 r_0` (`where r_i in {-1, 0, +1}`: `00->0, 01->+1, 10->-1, 11->0`) evaluate to `sum r_i * 2^i = -5`. What is the value of `|r_3| + |r_2| + |r_1| + |r_0|` (`number of non-zero recoded operations`)?",
        answer: 3,
        explanation: "`1011[0]`: `(1,0) -> r_0 = -1`; `(1,1) -> r_1 = 0`; `(0,1) -> r_2 = +1`; `(1,0) -> r_3 = -1`. Check value: `-8 + 4 - 1 = -5`! Non-zero count = `1 + 0 + 1 + 1 = 3`."
      },
      {
        id: "coa-s6-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Combinational Array & Wallace Tree Multipliers",
        syllabusTopic: "Fast Multipliers",
        question: "Which statements about **combinational hardware multipliers** (`n x n` unsigned bits) are **TRUE**?",
        options: [
          "An `n x n` Array Multiplier requires `n^2` `AND` gates to form partial product bits and roughly `O(n)` adder stages of delay",
          "A **Wallace Tree** multiplier reduces `n` partial product rows down to `2` rows in **`O(log n)`** Carry-Save Adder levels using `3:2` compressors (Full Adders)",
          "Final summation of the last `2` rows in a Wallace Tree typically uses a fast Carry Look-Ahead (`CLA`) adder",
          "A combinational Array Multiplier requires `n` clock cycles to complete `1` multiplication"
        ],
        answer: [0, 1, 2],
        explanation: "A combinational Array Multiplier has ZERO clocks (`combinational delay O(n)`) rather than `n` sequential clock cycles! Wallace trees achieve `O(log n)` reduction depth via `3:2` CSAs followed by a final fast `CLA`."
      },
      {
        id: "coa-s6-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Arithmetic · Arithmetic Right Shift in Booth Step",
        syllabusTopic: "Booth Shift Rule",
        question: "At the end of every cycle in Booth's multiplication algorithm on `(A, Q, Q_{-1})`, what shift is performed?",
        options: [
          "Logical Left Shift by `1` bit",
          "**Arithmetic Right Shift by `1` bit** (preserving MSB sign bit `A_{n-1}` into `A_{n-1}` and shifting `A_0 -> Q_{n-1}` and `Q_0 -> Q_{-1}`)",
          "Logical Right Shift filling `0` at `A_{n-1}`",
          "Circular Rotate Right by `2` bits"
        ],
        answer: 1,
        explanation: "Arithmetic right shift keeps partial product `(A, Q)` properly signed (`preserving sign A_{n-1}`) while feeding the next `(Q_0, Q_{-1})` pair."
      },
      {
        id: "coa-s6-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Unsigned Multiplier Bit-Width Product Register",
        syllabusTopic: "Product Sizing",
        question: "To hold the exact full product of multiplying two **`16`-bit** signed 2's complement integers without overflow, how many bits wide must the combined `(A, Q)` product register be?",
        answer: 32,
        explanation: "`(-2^15) * (-2^15) = +2^30`, fitting comfortably within `32`-bit 2's complement `[-2^31 .. +2^31 - 1]` (`exact 2 * n = 32` bits!)."
      },
      {
        id: "coa-s6-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Carry Look-Ahead (CLA) Block Time Complexity",
        syllabusTopic: "ALU Speedup",
        question: "Ignoring fan-in limits, how does addition latency scale with word-width `n` for **Ripple-Carry Adder (RCA)** vs **Hierarchical Carry Look-Ahead Adder (CLA)**?",
        options: [
          "RCA `O(n)`, Hierarchical CLA `O(log n)`",
          "RCA `O(log n)`, CLA `O(n)`",
          "Both `O(n)`",
          "RCA `O(1)`, CLA `O(n^2)`"
        ],
        answer: 0,
        explanation: "RCA carry propagation scales linearly `O(n)`, while multi-level block CLA (`4-bit` or `2-bit` tree) scales logarithmically `O(log n)`."
      },
      {
        id: "coa-s6-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Booth Worst-Case Arithmetic Ops (`16`-bit)",
        syllabusTopic: "Booth Worst Case",
        question: "In standard `16`-bit Booth's algorithm (`without Radix-4 bit-pair recoding`), what is the **maximum number of `ADD`/`SUB` operations** triggered by worst-case alternating multiplier `0101 0101 0101 0101_2` (`with q_{-1} = 0`)?",
        answer: 16,
        explanation: "Every bit flips (`0->1` or `1->0`) across `16` positions (`0 1 0 1 ... 0 1 [0]` gives `10, 01, 10, ...` at all `16` pairs!), triggering all `16` (`= n`) operations!"
      },
      {
        id: "coa-s6-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Arithmetic · ALU Status Flags `Z, N, C, V`",
        syllabusTopic: "ALU Flags",
        question: "An `8`-bit ALU executes `0111 1111 + 0000 0001` (`+127 + 1 = 1000 0000_2`). What are `(Z: Zero, N: Negative/Sign, C: Carry, V: Signed Overflow)`?",
        options: [
          "`Z=0, N=1, C=0, V=1`",
          "`Z=1, N=0, C=1, V=0`",
          "`Z=0, N=1, C=1, V=0`",
          "`Z=0, N=0, C=0, V=1`"
        ],
        answer: 0,
        explanation: "Result `1000 0000` is non-zero (`Z=0`), MSB is `1` (`N=1`), no carry-out from bit 7 (`C=0`), and `pos + pos -> neg` (`C_7=1 XOR C_8=0 => V=1`)."
      },
      {
        id: "coa-s6-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · CSA `4`-Operand Addition Delay Levels",
        syllabusTopic: "Carry-Save Tree",
        question: "Using a `3:2` Carry-Save Adder (`CSA`, each CSA converts `3` operands into `2` in `1` FA delay!), what is the **minimum number of CSA stages** required to reduce **`6` operands** down to `2` operands (`ready for final CLA`)? Trace: `6` inputs -> two `3:2` CSAs produce `4` outputs (level 1); `4` -> one `3:2` CSA leaves `1` untouched (`3` outputs, level 2); `3` -> one `3:2` CSA outputs **`2`** (level 3)!",
        answer: 3,
        explanation: "Level 1: `6 -> 4` (2 CSAs parallel). Level 2: `4 -> 3` (1 CSA + 1 bypass). Level 3: `3 -> 2` (1 CSA). Exact `3` CSA stages!"
      },
      {
        id: "coa-s6-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Non-Restoring Division Step Rule",
        syllabusTopic: "Division Hardware",
        question: "In `n`-bit unsigned **Non-Restoring Division** (`dividend Q, divisor M, accumulator A`), after shifting `(A, Q)` left by `1` bit, when do we **ADD `M`** (`A <- A + M`) instead of subtracting `M`?",
        options: [
          "When `A >= 0` (`sign bit A_n == 0`)",
          "**When `A < 0` (`sign bit A_n == 1`)**",
          "Only on the first cycle",
          "Whenever `Q_0 = 1`"
        ],
        answer: 1,
        explanation: "If the previous remainder `A` went negative (`A < 0`), shifting `2A` and **adding** `+M` computes `2A + M = 2(A_prev + M) - M`, compensating automatically without an extra restore cycle."
      },
      {
        id: "coa-s6-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · `4 x 4` Array Multiplier AND Gates",
        syllabusTopic: "Array Multiplier",
        question: "In an `8-bit x 8-bit` unsigned Array Multiplier (`forming all bit products a_i . b_j`), how many **`2`-input `AND` gates** generate the partial product matrix?",
        answer: 64,
        explanation: "Every pair `(a_i, b_j)` (`0 <= i, j < 8`) requires `1` `AND` gate -> `8 * 8 = 64` `AND` gates."
      },
      {
        id: "coa-s6-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Overflow Under Unsigned vs Signed Arithmetic",
        syllabusTopic: "Overflow & Carry",
        question: "In an `8`-bit hardware adder computing `S = A + B`, which facts hold?",
        options: [
          "The EXACT same binary adder hardware computes both unsigned `A + B` and 2's complement `A + B` cleanly",
          "Unsigned overflow equals **`C_out == 1`**; signed 2's complement overflow equals **`V == 1`** (`C_7 XOR C_8`)",
          "Subtracting `A - B` in 2's complement sets `C_in = 1` and feeds `~B`",
          "Adding `-1` (`1111 1111`) and `+1` (`0000 0001`) causes signed overflow (`V = 1`)"
        ],
        answer: [0, 1, 2],
        explanation: "`-1 + (+1) = 0` sets `C_out = 1` (unsigned wrap), yet `C_7 = 1` and `C_8 = 1 => V = 1 XOR 1 = 0` (`NO signed overflow`!)."
      },
      {
        id: "coa-s6-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Booth Multiplication `-1` Advantage",
        syllabusTopic: "Booth Multiplication",
        question: "Using `8`-bit Booth multiplication with multiplier `Q = 1111 1111_2` (`-1`, with `q_{-1} = 0`), how many **total `ADD` plus `SUB` operations** occur across all `8` cycles?",
        answer: 1,
        explanation: "`1111 1111[0]`: only `(q_0, q_{-1}) = (1, 0)` triggers `SUB` (`1` op); remaining `7` pairs `(1, 1)` execute `0` (`Shift only`). Total = `1` operation!"
      },
      {
        id: "coa-s6-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Arithmetic · Hardware Multiplier vs Division Division-by-Zero",
        syllabusTopic: "Division Overflow",
        question: "In unsigned `8-bit / 4-bit -> 4-bit quotient` hardware division (`dividing 8-bit AQ by 4-bit M`), when does **division overflow** occur BEFORE/AT step 1?",
        options: [
          "Whenever `A < M` initially",
          "Whenever **`A >= M`** initially (meaning quotient would need `>= 5` bits, including divide-by-zero `M = 0`!)",
          "Whenever `Q = 0`",
          "Never in unsigned division"
        ],
        answer: 1,
        explanation: "If upper `4` bits `A >= M` (`e.g., 250 / 4` has upper `4` bits `15 >= 4`), quotient exceeds `15` (`4` bits) and division overflows immediately."
      },
      {
        id: "coa-s6-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · Radix-4 Bit-Pair Recoding Value",
        syllabusTopic: "Bit-Pair Recoding",
        question: "In Radix-4 Booth Bit-Pair Recoding (`3`-bit overlapping window `(b_{2i+1}, b_{2i}, b_{2i-1})`), what multiple `k * M` (`k in {-2, -1, 0, +1, +2}`) corresponds to window **`100_2`**? Enter `k` (`e.g., -2`).",
        answer: -2,
        explanation: "Standard Booth rule on `b_{2i+1} b_{2i} [b_{2i-1}] = 1 0 [0]`: upper pair `(1, 0)` gives `-1` at weight `2` (`-2`), lower pair `(0, 0)` gives `0` at weight `1` -> total `-2 * M` (`k = -2`)."
      },
      {
        id: "coa-s6-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Arithmetic · Guard, Round, Sticky Bits Intro",
        syllabusTopic: "Arithmetic Precision",
        question: "During ALU floating-point mantissa alignment (`shifting smaller operand right`), why do modern hardware FPUs keep **Guard, Round, and Sticky** extra bits beyond the `23`/`52`-bit significand?",
        options: [
          "To store exponent bias",
          "To enable exact **IEEE Round-to-Nearest-Even** rounding without losing discarded precision prematurely",
          "To detect integer division by zero",
          "To double clock speed"
        ],
        answer: 1,
        explanation: "`Guard` (`1`st shifted-out bit), `Round` (`2`nd shifted-out bit), and `Sticky` (`OR` of all remaining shifted-out bits) suffice for exact IEEE 754 rounding."
      },
      {
        id: "coa-s6-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Arithmetic · 1's Complement Hardware Adder Check",
        syllabusTopic: "Modulo Addition",
        question: "A `4`-bit adder adds `1010` and `0111` (`10 + 7 = 17` unsigned). What is the `4`-bit sum output `(S_3 S_2 S_1 S_0)` in unsigned decimal (`0..15`)?",
        answer: 1,
        explanation: "`10 + 7 = 17 = 16 + 1`, so `C_out = 1` and the `4`-bit sum `(S_3..S_0)` equals `0001_2 = 1`."
      }
    ]
  }
];
