// GATE CSE Digital Logic Question Sets: Sets 12 to 16 (20 GATE Qs per set = 100 Qs)

export const DL_SETS_12_TO_16 = [
  // =========================================================================
  // SET 12: Multiplexers (2:1, 4:1, 8:1) & Shannon Expansion Synthesis
  // =========================================================================
  {
    setIndex: 11,
    title: "Set 12: Multiplexers (2:1, 4:1, 8:1) & Shannon Expansion Synthesis",
    subtitle: "Covers 2^k-to-1 MUX truth table synthesis, implementing arbitrary (k+1)-variable functions using 2^k:1 MUX + 1 inverter, cascading MUX trees, and Universal MUX logic.",
    checklist: [
      "`2^k:1` MUX implements ANY `(k + 1)`-variable function using only `{0, 1, X, X'}` on data inputs",
      "Number of `2:1` MUXes needed to build a `2^k:1` MUX tree = `2^k - 1`",
      "Swapping select lines reorders MUX data inputs according to bit positions",
    ],
    traps: [
      "Always check select line order `(S_1, S_0)` carefully! If `S_1 = B` and `S_0 = A`, then `I_1` (`S_1 S_0 = 01`) activates on `A=1, B=0` (`m_2` under `(A, B, C)` ordering, NOT `m_1`!).",
      "A `2:1` MUX with constant `1` on `I_0` and `0` on `I_1` computes **`~S` (`NOT`)**; feeding `(B, B')` under select `A` computes **`A XNOR B`**, and `(B', B)` computes **`A XOR B`**!",
    ],
    questions: [
      {
        id: "dl-s12-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE MUX · MUX Tree Construction Count",
        syllabusTopic: "MUX Tree Sizing",
        question: "What is the minimum number of `2:1` multiplexers required to implement a **`16:1`** multiplexer (no other gates needed)?",
        answer: 15,
        explanation: "A balanced `16:1` binary MUX tree needs `8 + 4 + 2 + 1 = 15` (`16 - 1`) `2:1` multiplexers."
      },
      {
        id: "dl-s12-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE MUX · 4:1 MUX Implementing 3-Var Function",
        syllabusTopic: "Shannon MUX Implementation",
        question: "A `4:1` MUX has select inputs `(S_1, S_0) = (A, B)` (`A` MSB) and data inputs `I_0 = C`, `I_1 = C'`, `I_2 = 0`, `I_3 = 1`. What canonical SOP `Sigma m(...)` does output `Y(A, B, C)` realize?",
        options: [
          "`Sigma m(1, 2, 6, 7)`",
          "`Sigma m(0, 3, 6, 7)`",
          "`Sigma m(1, 3, 4, 5)`",
          "`Sigma m(1, 2, 4, 7)`"
        ],
        answer: 0,
        explanation: "`AB=00`: `C` (`001 = 1`); `AB=01`: `C'` (`010 = 2`); `AB=10`: `0` (none); `AB=11`: `1` (`110=6, 111=7`). Combined minterms = `{1, 2, 6, 7}`."
      },
      {
        id: "dl-s12-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Building 64:1 MUX From 8:1 MUXes",
        syllabusTopic: "Hierarchical MUX",
        question: "What is the minimum number of **`8:1`** multiplexers needed to implement a **`64:1`** multiplexer?",
        answer: 9,
        explanation: "Level 1 uses `64 / 8 = 8` `8:1` MUXes (selecting bottom 3 bits), feeding their `8` outputs into `1` final `8:1` MUX (`top 3` select bits). Total = `8 + 1 = 9` `8:1` MUXes."
      },
      {
        id: "dl-s12-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE MUX · Universal Gate Synthesis With 2:1 MUX",
        syllabusTopic: "MUX Gate Equivalence",
        question: "A `2:1` MUX (`Y = S' I_0 + S I_1`) receives select `S = A`, `I_0 = B'`, and `I_1 = B`. What single `2`-input logic gate does `Y` compute?",
        options: [
          "`A AND B`",
          "`A XOR B`",
          "`A XNOR B`",
          "`A OR B`"
        ],
        answer: 2,
        explanation: "`Y = A' (B') + A (B) = A' B' + A B = A XNOR B`."
      },
      {
        id: "dl-s12-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · 4:1 MUX Cascaded Minterm Count",
        syllabusTopic: "Cascaded MUX Analysis",
        question: "A `2:1` MUX (`S = A`, `I_0 = B`, `I_1 = C`) feeds its output into `I_0` of a second `2:1` MUX (`S = D`, `I_1 = 1`). For how many of the `16` inputs `(A, B, C, D)` does final output `Z = 1`?",
        answer: 12,
        explanation: "First MUX computes `M = A' B + A C` (`4` of `8` triples `(A, B, C)` yield `1`). Second MUX outputs `Z = D' M + D(1) = D + M`: `8` rows with `D = 1` PLUS `4` rows with `D = 0, M = 1` = `12` minterms!"
      },
      {
        id: "dl-s12-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE MUX · MUX Universality & Implementation Properties",
        syllabusTopic: "MUX Applications",
        question: "Which combinational functions can be realized using ONLY ONE **`4:1` MUX** (plus at most `1` inverter if needed on the data variable `D_in`, assuming `0/1` constants allowed)?",
        options: [
          "ANY `3`-variable Boolean function `F(A, B, C)`",
          "`3`-variable `A XOR B XOR C` (using `S_1=A, S_0=B` and `I_0=C, I_1=C', I_2=C', I_3=C`)",
          "Full Adder `Sum` (`A ^ B ^ C_in`) and Full Adder `C_out` (using one `4:1` MUX EACH)",
          "ANY arbitrary `6`-variable Boolean function with ZERO extra gates"
        ],
        answer: [0, 1, 2],
        explanation: "A `2^k:1` MUX with `k = 2` realizes EVERY `(k + 1) = 3`-variable Boolean function (including `3`-input XOR, Full Adder Sum, and Full Adder Carry with `1` `4:1` MUX each). A `6`-var function generally needs `32:1` MUX."
      },
      {
        id: "dl-s12-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE MUX · Swapped Select Lines Trap",
        syllabusTopic: "MUX Select Order",
        question: "An `8:1` MUX has select inputs wired as **`(S_2, S_1, S_0) = (C, B, A)`** (`S_2 = C` MSB, `S_0 = A` LSB), with data pins `I_1 = I_3 = I_4 = 1` and all remaining data pins tied to `0`. What canonical SOP `Sigma m(...)` in standard `(A, B, C)` binary order does `Y(A, B, C)` implement?",
        options: [
          "`Sigma m(1, 3, 4)`",
          "`Sigma m(1, 4, 6)`",
          "`Sigma m(2, 3, 4)`",
          "`Sigma m(0, 4, 6)`"
        ],
        answer: 1,
        explanation: "Selected rows in `(S_2, S_1, S_0) = (C, B, A)` are `{001, 011, 100}`. Reversing to standard `(A, B, C)` bit order yields `{100 (4), 110 (6), 001 (1)}` = `Sigma m(1, 4, 6)`."
      },
      {
        id: "dl-s12-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Full Adder Using 4:1 MUXes Total",
        syllabusTopic: "Arithmetic via MUX",
        question: "How many `4:1` multiplexers (assuming `C_in` and `C_in'` are available) are minimally needed to generate **BOTH `Sum` and `C_out`** of a `1`-bit Full Adder (`no extra logic gates`)?",
        answer: 2,
        explanation: "`1` `4:1` MUX (`selects A, B`, inputs `[C_in, C_in', C_in', C_in]`) produces `Sum`, and `1` `4:1` MUX (`selects A, B`, inputs `[0, C_in, C_in, 1]`) produces `C_out` -> exact `2` `4:1` MUXes."
      },
      {
        id: "dl-s12-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE MUX · Active-Low Enable Input Behavior",
        syllabusTopic: "MUX Enable Pin",
        question: "On a standard `74LS151` `8:1` MUX with an active-**LOW** strobe/enable pin `E'` (`output forced 0 when E' = 1`), if `E' = 1`, what does output `Y` equal?",
        options: [
          "`I_0` regardless of selects",
          "Forced **`0`** regardless of select and data inputs",
          "High-impedance (`Hi-Z`)",
          "Complement of `I_7`"
        ],
        answer: 1,
        explanation: "Active-LOW enable (`E'`) enables normal multiplexing when `E' = 0` and disables output (`Y = 0`) when `E' = 1` (acting like `Y = (E')' . Y_mux`)."
      },
      {
        id: "dl-s12-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Minimum 4:1 MUXes for 4-Var Symmetric Function",
        syllabusTopic: "MUX Decomposition",
        question: "How many **`4:1`** multiplexers are needed to construct a **`16:1`** multiplexer (which can implement ANY `4`- or `5`-variable function)?",
        answer: 5,
        explanation: "`4` first-stage `4:1` MUXes (selecting `2` bits) feed `1` second-stage `4:1` MUX (selecting remaining `2` bits): `4 + 1 = 5` `4:1` MUXes."
      },
      {
        id: "dl-s12-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE MUX · Data Input Tie-Off for 2-Var Gate",
        syllabusTopic: "MUX Gate Synthesis",
        question: "A `4:1` MUX (`selects S_1 = A, S_0 = B`) has inputs `I_0 = 1, I_1 = 0, I_2 = 0, I_3 = 1`. What function of `(A, B)` is realized?",
        options: [
          "`A XOR B`",
          "`A XNOR B`",
          "`A NAND B`",
          "`A NOR B`"
        ],
        answer: 1,
        explanation: "Output is `1` at `00` (`I_0`) and `11` (`I_3`), which is `A XNOR B`."
      },
      {
        id: "dl-s12-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Enable-Linked 4:1 MUXes From 2:1",
        syllabusTopic: "Cascaded 2:1 MUX",
        question: "Consider a `2:1` MUX with `S = A`, `I_0 = 1`, `I_1 = B'` (`A, B` inputs). On how many of the `4` input pairs `(A, B)` does the MUX output equal `1`?",
        answer: 3,
        explanation: "`Y = A' (1) + A B' = A' + B' = ~(A B)` (`NAND`!), which outputs `1` on `3` rows (`00, 01, 10`)."
      },
      {
        id: "dl-s12-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE MUX · DEMUX vs Decoder Equivalence",
        syllabusTopic: "Demultiplexer",
        question: "A `1-to-8` Demultiplexer (data input `D_in`, `3` select pins `S_2, S_1, S_0`, `8` outputs `Y_0..Y_7`) is structurally identical to which combinational block?",
        options: [
          "A `3-to-8` **Decoder with an Enable input** (wiring `D_in` to the Enable pin `EN`!)",
          "An `8-to-3` Priority Encoder",
          "An `8-bit` Ripple Adder",
          "A `4:1` Multiplexer"
        ],
        answer: 0,
        explanation: "Feeding `D_in` to `EN` of a `3:8` Decoder passes `D_in` exclusively onto the selected `Y_i` output line (`all others 0`), which is the exact `1:8` DEMUX."
      },
      {
        id: "dl-s12-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · 4-Var Function Using Single 8:1 MUX",
        syllabusTopic: "8:1 MUX Implementation",
        question: "Using an `8:1` MUX with `(S_2, S_1, S_0) = (A, B, C)` to implement `F(A, B, C, D) = Sigma m(0, 1, 3, 4, 8, 9, 15)`, how many of the `8` data pins `I_0..I_7` get tied directly to constant `0`?",
        answer: 3,
        explanation: "Pair minterms `(2k, 2k+1)` for `I_k` (`k = A B C`): `I_0 (0,1)->1`; `I_1 (2,3)->D`; `I_2 (4,5)->D'`; `I_3 (6,7)->0`; `I_4 (8,9)->1`; `I_5 (10,11)->0`; `I_6 (12,13)->0`; `I_7 (14,15)->D`. Data inputs `{I_3, I_5, I_6}` (`3` pins) tie to `0`."
      },
      {
        id: "dl-s12-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE MUX · Combinational MUX Synthesis Truths",
        syllabusTopic: "MUX Synthesis Properties",
        question: "Which statements about `N:1` Multiplexers are **TRUE**?",
        options: [
          "A `2^n:1` MUX has `2^n` data inputs, `n` select inputs, and `1` output",
          "With `0, 1` constants allowed, a single `2:1` MUX is functionally complete",
          "A `4:1` MUX can implement `F(A, B, C) = A B + B' C` with ZERO external gates",
          "An `8:1` MUX cannot implement any `4`-variable Boolean function even with one inverter for `D'`"
        ],
        answer: [0, 1, 2],
        explanation: "An `8:1` MUX CAN implement EVERY `4`-variable function using `{0, 1, D, D'}` (`D'` uses at most 1 inverter!). Options A, B, C are all true (`F = AB + B'C`: `S=(A,B)` -> `I_0=C, I_1=0, I_2=C, I_3=1`, needing zero inverters!)."
      },
      {
        id: "dl-s12-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Bitonic / Cascaded 2:1 MUXes Equivalence",
        syllabusTopic: "MUX Analysis",
        question: "Suppose `Y(A, B, C)` is built from one `4:1` MUX with `(S_1, S_0) = (B, C)` (`I_0=A, I_1=A', I_2=1, I_3=0`). For how many input triples `(A, B, C)` (`0..7`) does `Y = 1`?",
        answer: 4,
        explanation: "Let's trace `(B, C)`: `00 -> A` (`100`), `01 -> A'` (`001`), `10 -> 1` (`010, 110`), `11 -> 0` (none). Minterms = `{1, 2, 4, 6}` -> `4` rows (`4` true combinations)."
      },
      {
        id: "dl-s12-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE MUX · Minimum 2:1 MUXes Without Constants?",
        syllabusTopic: "2:1 MUX Synthesis",
        question: "Using ONE `2:1` MUX (`I_0, I_1, S`) and constants `{0, 1}`, how do you implement **`A + B`** (`OR`)?",
        options: [
          "`S = A, I_0 = B, I_1 = 1`",
          "`S = A, I_0 = 0, I_1 = B`",
          "`S = A, I_0 = 1, I_1 = B`",
          "`S = A, I_0 = B', I_1 = 1`"
        ],
        answer: 0,
        explanation: "`A' . B + A . 1 = A' B + A = A + B` (whereas `I_0=0, I_1=B` implements `A . B`, AND!)."
      },
      {
        id: "dl-s12-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Number of Control Pins on 32:1 MUX",
        syllabusTopic: "MUX Interface",
        question: "How many **select lines** are required on a `32:1` multiplexer?",
        answer: 5,
        explanation: "`2^k = 32 => k = log2(32) = 5` select inputs."
      },
      {
        id: "dl-s12-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE MUX · Glitch-Free Static Hazard Multiplexer",
        syllabusTopic: "MUX Timing & Glitches",
        question: "If `S` switches from `0 -> 1` while BOTH `I_0 = 1` and `I_1 = 1` in a naive `2:1` MUX `S' I_0 + S I_1`, what can prevent a temporary `1 -> 0 -> 1` output glitch?",
        options: [
          "Adding the consensus term `I_0 . I_1`",
          "Removing `S` completely",
          "Tying `I_0 = 0`",
          "Using an active-low enable"
        ],
        answer: 0,
        explanation: "Because `S' I_0 + S I_1` is missing consensus `I_0 I_1`, when `I_0 = I_1 = 1` and `S'` turns off faster than `S` arrives, output drops to `0` briefly unless `I_0 I_1` bridges the gap."
      },
      {
        id: "dl-s12-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE MUX · Two-Level 2:1 MUX Tree Expression",
        syllabusTopic: "MUX Logic Evaluation",
        question: "First MUX: `S = A, I_0 = B, I_1 = 0`. Output feeds `I_1` of second MUX (`S = C, I_0 = 1`). Express final output in canonical SOP over `(A, B, C)`. How many minterms evaluate to `1`?",
        answer: 5,
        explanation: "First MUX = `A' B`. Second MUX = `C' (1) + C (A' B) = C' + A' B`. Minterms where `C' = 1` are `{0, 2, 4, 6}` (`4` minterms), plus `A' B C` = `011_2 = 3` (`1` minterm), totaling `4 + 1 = 5` minterms."
      }
    ]
  },

  // =========================================================================
  // SET 13: Decoders, Encoders, Priority Encoders & Code Converters
  // =========================================================================
  {
    setIndex: 12,
    title: "Set 13: Decoders, Encoders, Priority Encoders & Code Converters",
    subtitle: "Covers n-to-2^n decoders (minterm/maxterm active-HIGH vs active-LOW synthesis), cascading decoders via Enable inputs, 4:2/8:3 priority encoders (`V` valid bit), and binary-to-BCD/7-segment.",
    checklist: [
      "`n:2^n` active-HIGH decoder outputs all `2^n` minterms (`m_0..m_{2^n-1}`) -> combine with `OR` gates",
      "Active-**LOW** `n:2^n` decoder outputs negated minterms (`m_i' = M_i`) -> combine minterm zeros with `NAND` (for `1`-minterms!) or `AND` (for `0`-maxterms)",
      "Priority encoder resolves simultaneous active inputs by highest/lowest index and adds Valid bit `V`",
    ],
    traps: [
      "Using an **active-LOW** `3:8` decoder (`outputs D_i' = m_i'`) to realize `F = Sigma m(1, 3, 5)`, connect `D_1', D_3', D_5'` into a **`NAND`** gate (NOT an `AND` or `OR` gate!), because `~((m_1')(m_3')(m_5')) = m_1 + m_3 + m_5`!",
      "In a `4:2` Priority Encoder where `D_3` has highest priority (`D_3 > D_2 > D_1 > D_0`), when `D_3 = 1`, output `Y_1 Y_0 = 11` REGARDLESS of `(D_2, D_1, D_0)` (`8` of the `16` truth table rows!).",
    ],
    questions: [
      {
        id: "dl-s13-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Decoders · Active-Low Decoder Combining Gate",
        syllabusTopic: "Decoder Synthesis",
        question: "A `3:8` decoder has **active-LOW** outputs (`Y_i = m_i'`). Which single `3`-input gate should combine outputs `Y_2, Y_4, Y_7` to implement `F = Sigma m(2, 4, 7)`?",
        options: [
          "`OR` gate",
          "`AND` gate",
          "**`NAND` gate**",
          "`NOR` gate"
        ],
        answer: 2,
        explanation: "By De Morgan, `NAND(m_2', m_4', m_7') = ~(m_2' . m_4' . m_7') = m_2 + m_4 + m_7 = Sigma m(2, 4, 7)`."
      },
      {
        id: "dl-s13-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Cascading `3:8` Decoders to Build `6:64`",
        syllabusTopic: "Decoder Tree Scaling",
        question: "You want to construct a **`6:64` decoder** using ONLY **`3:8` decoders** that have an Enable input (`no extra gates needed` if root decodes top 3 bits!). How many `3:8` decoders are required in total?",
        answer: 9,
        explanation: "`1` root `3:8` decoder decodes the top `3` address bits `(A_5, A_4, A_3)` to drive the Enable inputs of `8` leaf `3:8` decoders (which decode bottom `(A_2, A_1, A_0)`). Total = `1 + 8 = 9` decoders."
      },
      {
        id: "dl-s13-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Building `5:32` From `2:4` & `3:8` Decoders",
        syllabusTopic: "Decoder Expansion",
        question: "Construct a **`5:32` decoder** with Enable using **`3:8` decoders** (`8` outputs each, with Enable) for the leaf stage and **`2:4` decoder(s)** (`4` outputs each) for the top stage. How many total decoder ICs (`2:4` plus `3:8`) are used?",
        answer: 5,
        explanation: "`1` `2:4` decoder decodes upper `2` bits to enable `4` `3:8` decoders (`4 * 8 = 32` outputs). Total ICs = `1 + 4 = 5`."
      },
      {
        id: "dl-s13-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Encoders · Priority Encoder Equation",
        syllabusTopic: "Priority Encoder",
        question: "In a `4:2` Priority Encoder (`D_3 > D_2 > D_1 > D_0` highest priority on `D_3`, active-HIGH outputs `Y_1 Y_0`), what is the minimal Boolean expression for MSB `Y_1` and LSB `Y_0`?",
        options: [
          "`Y_1 = D_2 + D_3`, `Y_0 = D_3 + D_1 D_2'`",
          "`Y_1 = D_1 + D_3`, `Y_0 = D_2 + D_3`",
          "`Y_1 = D_3`, `Y_0 = D_2`",
          "`Y_1 = D_0' D_1'`, `Y_0 = D_3`"
        ],
        answer: 0,
        explanation: "`Y_1 = 1` for indices `2` or `3` (`D_2 + D_3`). `Y_0 = 1` for index `3` (`D_3 = 1`) or index `1` when neither `D_3` nor `D_2` is active (`D_2' D_1`), giving `Y_0 = D_3 + D_1 D_2'`."
      },
      {
        id: "dl-s13-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Active-HIGH Decoder Gate Reduction",
        syllabusTopic: "Decoder Complement Synthesis",
        question: "To implement `F(A, B, C) = Sigma m(0, 1, 2, 4, 5, 6, 7)` using an active-HIGH `3:8` decoder (`outputs m_0..m_7`) plus ONE single `NOT` gate, which minterm output index `k` (`0..7`) should feed that inverter?",
        answer: 3,
        explanation: "`F` equals `1` on every row EXCEPT row `3` (`011_2`), so inverting decoder output `m_3` (`F = m_3'`) realizes `F` directly with `1` NOT gate!"
      },
      {
        id: "dl-s13-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Encoders · Standard vs Priority Encoder Comparisons",
        syllabusTopic: "Encoder Design",
        question: "Which statements accurately compare a **plain `8:3` Binary Encoder** with an **`8:3` Priority Encoder**?",
        options: [
          "A plain `8:3` binary encoder assumes **at most ONE** (exact 1 one-hot) input line is active at a time",
          "An `8:3` priority encoder outputs a valid binary index even when multiple input lines are HIGH simultaneously",
          "The Valid (`V`) output of an active-HIGH priority encoder equals `D_0 + D_1 + ... + D_7` (`OR` of all inputs)",
          "Both plain and priority encoders require `8` output pins"
        ],
        answer: [0, 1, 2],
        explanation: "Both `8:3` encoders produce `3` encoded bits (`plus optional Valid V` on priority encoder), NOT `8` output pins. Options A, B, C accurately capture one-hot restriction, priority resolution, and `V = OR(all D_i)`."
      },
      {
        id: "dl-s13-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Decoders · 7-Segment Display Driver Decoding",
        syllabusTopic: "Code Converters",
        question: "A BCD-to-`7`-Segment decoder/driver converts a `4`-bit BCD digit (`0..9`) into `7` segment control signals (`a..g`). How many segments (`0..7`) illuminate to display decimal digit **`8`**?",
        options: [
          "`5`",
          "`6`",
          "`7` (all segments)",
          "`4`"
        ],
        answer: 2,
        explanation: "Digit `'8'` illuminates every segment `a, b, c, d, e, f, g` (`7` segments total), whereas `'1'` lights only `2` (`b, c`)."
      },
      {
        id: "dl-s13-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Cascaded Decoder Address Pin Width",
        syllabusTopic: "Decoder Addressing",
        question: "An address decoder must select `1` out of `128` memory chips (`active-LOW chip selects`) from CPU address bus lines. How many address lines must feed the decoder's select inputs?",
        answer: 7,
        explanation: "`2^k = 128 => k = log2(128) = 7` address lines."
      },
      {
        id: "dl-s13-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decoders · Full Adder Using 3:8 Decoder",
        syllabusTopic: "Decoder Arithmetic",
        question: "To realize a `1`-bit **Full Adder** (`Sum` and `C_out`) using ONE active-HIGH `3:8` decoder (`inputs A, B, C_in`, outputs `D_0..D_7`) and `2` multi-input `OR` gates, which outputs feed the `OR` gate for **`C_out`**?",
        options: [
          "`D_1, D_2, D_4, D_7`",
          "`D_3, D_5, D_6, D_7`",
          "`D_0, D_1, D_2, D_3`",
          "`D_4, D_5, D_6, D_7`"
        ],
        answer: 1,
        explanation: "`C_out = 1` iff at least `2` inputs are `1`, which occurs at `011(3), 101(5), 110(6), 111(7)` (`Sum` takes `{1, 2, 4, 7}`)."
      },
      {
        id: "dl-s13-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Number of 2:4 Decoders Needed for 4:16",
        syllabusTopic: "Decoder Hierarchy",
        question: "Build a **`4:16` decoder** with Enable using ONLY **`2:4` decoders** that each have an Enable pin (NO extra logic gates). How many `2:4` decoders are required?",
        answer: 5,
        explanation: "`1` `2:4` decoder handles `(A_3, A_2)` to enable `4` leaf `2:4` decoders handling `(A_1, A_0)`. Total = `1 + 4 = 5` `2:4` decoders."
      },
      {
        id: "dl-s13-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Decoders · Don't Cares on `7`-Segment Code",
        syllabusTopic: "Code Converters",
        question: "In a `4`-bit Binary-to-Excess-3 converter or BCD-to-7-Segment driver, how many input combinations (`0000..1111`) are treated as **don't cares**?",
        options: [
          "`4` (`12..15`)",
          "`6` (`10..15`)",
          "`8`",
          "`0`"
        ],
        answer: 1,
        explanation: "Valid BCD digits cover `0..9` (`10` codes), leaving `16 - 10 = 6` invalid codes (`1010..1111`) as don't cares."
      },
      {
        id: "dl-s13-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Encoders · Active-HIGH Priority Encoder Test Trace",
        syllabusTopic: "Priority Encoder Output",
        question: "An `8:3` Priority Encoder (`I_7` highest priority -> output `7`, down to `I_0` lowest priority -> `0`) receives `8`-bit input `I_7..I_0 = 0010 1101`. What decimal number (`0..7`) appears on its `3`-bit binary output `(Y_2 Y_1 Y_0)`?",
        answer: 5,
        explanation: "Highest set bit index in `0010 1101` (`bits 7..0`) is bit `5` (`I_5 = 1`, since `I_7 = I_6 = 0`). Output = `101_2 = 5`."
      },
      {
        id: "dl-s13-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decoders · Active-LOW `EN` Combining Multiple `2:4` Decoders",
        syllabusTopic: "Decoder Enable Logic",
        question: "If you combine TWO `3:8` decoders (`each with ONE active-HIGH Enable E_H and ONE active-LOW Enable E_L'`) to build a `4:16` decoder driven by address bit `A_3` (with zero extra inverter!), how should `A_3` be wired?",
        options: [
          "Connect `A_3` to `E_L'` of lower chip (`0..7`) AND to `E_H` of upper chip (`8..15`), tying unused enables active!",
          "Connect `A_3` to `E_H` of both chips",
          "Connect `A_3` to `E_L'` of both chips",
          "Tie `A_3` to `D_0`"
        ],
        answer: 0,
        explanation: "When `A_3 = 0`, `E_L' = 0` enables the `0..7` chip (`while E_H = 0 disables 8..15`); when `A_3 = 1`, `E_H = 1` enables the `8..15` chip!"
      },
      {
        id: "dl-s13-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Binary-to-Gray `4`-Bit Converter Gates",
        syllabusTopic: "Code Converter Logic",
        question: "A `4`-bit Binary-to-Gray (`B_3 B_2 B_1 B_0 -> G_3 G_2 G_1 G_0`) converter uses equations `G_3 = B_3`, `G_2 = B_3^B_2`, `G_1 = B_2^B_1`, `G_0 = B_1^B_0`. How many `2`-input `XOR` gates does an `n = 8`-bit Binary-to-Gray converter require?",
        answer: 7,
        explanation: "MSB copies directly (`G_{n-1} = B_{n-1}`), and each of the remaining `n - 1 = 7` bits requires `1` `2`-input `XOR` gate (`G_i = B_{i+1} XOR B_i`). Total = `7` XOR gates."
      },
      {
        id: "dl-s13-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Decoders · Minterm Generator & Memory Address Decoding",
        syllabusTopic: "Decoder Applications",
        question: "Which applications directly use a binary `n:2^n` **Decoder**?",
        options: [
          "Generating all `2^n` minterms for multi-output combinational logic synthesis",
          "Row/Column address decoding inside SRAM, DRAM, and ROM memory arrays",
          "Implementing a `1:2^n` Demultiplexer by routing serial data into its `Enable` pin",
          "Dividing a clock frequency by `2^n` cleanly without flip-flops"
        ],
        answer: [0, 1, 2],
        explanation: "A combinational decoder has no state and cannot divide a sequential clock frequency (that needs flip-flops); minterm generation, memory word-line decoding, and `1:2^n` demuxing are standard decoder applications."
      },
      {
        id: "dl-s13-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · Gray-to-Binary Worst-Case Gate Delay",
        syllabusTopic: "Code Converter Delay",
        question: "In an `8`-bit **Gray-to-Binary** converter (`B_7 = G_7`, `B_i = B_{i+1} XOR G_i`), each `2`-input `XOR` gate has delay `2 ns`. What is the worst-case propagation delay (in `ns`) from `G_7..G_0` to LSB `B_0`?",
        answer: 14,
        explanation: "Because `B_i` depends sequentially on `B_{i+1}`, the carry-like XOR ripple runs `7` gates deep (`B_6 -> B_5 -> ... -> B_0`): `7 * 2 = 14 ns` (whereas Binary-to-Gray has only `1` XOR level = `2 ns`!)."
      },
      {
        id: "dl-s13-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Decoders · NAND vs AND Output Decoder Count",
        syllabusTopic: "SOP via Active-High vs Low",
        question: "Suppose `F(A, B, C) = Sigma m(1, 2, 3, 5, 6, 7)` (`6` of `8` minterms!). Using an **active-HIGH** `3:8` decoder + `1` gate (`minimum fan-in`), which `2`-input gate builds `F` cleanly from the `2` missing minterms `(D_0, D_4)`?",
        options: [
          "`2`-input `AND(D_0, D_4)`",
          "`2`-input **`NOR(D_0, D_4)`** (since `~(m_0 + m_4)` = all other minterms!)",
          "`2`-input `OR(D_0, D_4)`",
          "`2`-input `XOR(D_0, D_4)`"
        ],
        answer: 1,
        explanation: "`NOR(m_0, m_4) = ~(m_0 + m_4)`, which outputs `1` strictly on the complement `{1, 2, 3, 5, 6, 7}` using a single `2`-input gate instead of a `6`-input `OR`!"
      },
      {
        id: "dl-s13-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Encoders · Active-HIGH Priority Encoder True Valid Rows",
        syllabusTopic: "Valid Output Bit",
        question: "On a `4:2` Priority Encoder (`4` data inputs `D_3..D_0`), how many of the `16` possible `4`-bit input combinations assert the Valid flag `V = 1`?",
        answer: 15,
        explanation: "Only `0000` (zero active inputs) leaves `V = 0`; all remaining `2^4 - 1 = 15` combinations assert `V = 1`."
      },
      {
        id: "dl-s13-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Decoders · Decoder Realizing 2 Functions Sharing Terms",
        syllabusTopic: "Multi-Function Decoder",
        question: "Why is a single `3:8` decoder + two `OR` gates efficient when realizing BOTH `Sum` and `C_out` of a Full Adder simultaneously?",
        options: [
          "Because both functions share the exact same `3` variables and `8` decoded minterms without duplicating input decoding logic",
          "Because decoders eliminate propagation delay completely",
          "Because `OR` gates are faster than `AND` gates",
          "Because Full Adders only need `4` minterms total"
        ],
        answer: 0,
        explanation: "One `n:2^n` decoder decodes all `2^n` minterms once, allowing arbitrarily many multi-output functions `F_1, F_2, ..., F_k` to tap those shared minterms via simple `OR`/`NOR` gates."
      },
      {
        id: "dl-s13-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Decoders · `3:8` Decoder Cascade Output Index",
        syllabusTopic: "Cascaded Decoding",
        question: "Two `3:8` decoders (`active-HIGH` outputs, chip 0 enabled by `A_3'`, chip 1 enabled by `A_3`, select lines `(A_2, A_1, A_0)`) form a `4:16` decoder. When `4`-bit input `(A_3 A_2 A_1 A_0) = 1101_2`, which pin number (`0..7`) on **chip 1** turns HIGH?",
        answer: 5,
        explanation: "`A_3 = 1` selects chip 1 (`outputs 8..15`), and `(A_2, A_1, A_0) = 101_2 = 5` asserts pin `5` of chip 1 (representing global output `Y_{13}`)."
      }
    ]
  },

  // =========================================================================
  // SET 14: Magnitude Comparators, ROM/PLA/PAL & Combinational Propagation Delays
  // =========================================================================
  {
    setIndex: 13,
    title: "Set 14: Magnitude Comparators, ROM/PLA/PAL & Combinational Propagation Delays",
    subtitle: "Covers 1/2/4-bit Magnitude Comparators, PROM vs PLA vs PAL programmability (`AND`/`OR` fixed vs programmable), ROM sizing for multipliers/adders, and critical path / glitch hazards.",
    checklist: [
      "ROM: **Fixed AND (decoder)** + **Programmable OR** (`2^n x m` bits)",
      "PAL: **Programmable AND** + **Fixed OR**; PLA: **Both AND and OR Programmable**",
      "Magnitude Comparator: `A = B` is `Pi_{i=0}^{n-1} (A_i XNOR B_i)`; `A > B` cascades MSB down to LSB",
    ],
    traps: [
      "Memory trick to NEVER confuse PLA, PAL, and PROM: **PROM** = Fixed `AND` + Prog `OR`; **PAL** = Prog `AND` + Fixed `OR`; **PLA** = Prog `AND` + Prog `OR` (most flexible, slowest/costliest!).",
      "A `2^n x m` **ROM** storing arbitrary `m`-output functions of `n` inputs requires size `(2^n) * m` bits — NOT `2^(n+m)` bits! (For example, an `n x n`-bit combinational multiplier takes `2^(2n) * (2n)` bits!).",
    ],
    questions: [
      {
        id: "dl-s14-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE PLDs · PROM vs PAL vs PLA Architecture",
        syllabusTopic: "PROM, PAL & PLA",
        question: "Which Programmable Logic Device (PLD) has a **programmable AND array** paired with a **FIXED OR array**?",
        options: [
          "`PROM (ROM)`",
          "**`PAL` (Programmable Array Logic)**",
          "`PLA` (Programmable Logic Array)",
          "`FPGA LUT` only"
        ],
        answer: 1,
        explanation: "`PROM` fixes `AND` (full decoder) and programs `OR`; **`PAL`** programs `AND` and fixes `OR`; `PLA` makes both `AND` and `OR` programmable."
      },
      {
        id: "dl-s14-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE ROM · Combinational Multiplier Lookup Table Size",
        syllabusTopic: "ROM Sizing",
        question: "A ROM is used as a combinational lookup table to multiply two **`4`-bit unsigned integers** (`4-bit x 4-bit -> 8-bit product`). What is the minimum total capacity of this ROM in **bits**?",
        answer: 2048,
        explanation: "Total input address bits = `4 + 4 = 8` -> `2^8 = 256` words. Output width = `4 + 4 = 8` bits per word. Total ROM size = `256 * 8 = 2048` bits (`2` Kbits)."
      },
      {
        id: "dl-s14-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Comparators · `4`-Bit Magnitude Equality Minterms",
        syllabusTopic: "Magnitude Comparator",
        question: "In a `4`-bit Magnitude Comparator comparing `A = A_3 A_2 A_1 A_0` and `B = B_3 B_2 B_1 B_0` (`8` total input bits -> `256` input combinations), on how many input combinations does the **`A == B`** output equal `1`?",
        answer: 16,
        explanation: "`A == B` holds iff `A_3=B_3, A_2=B_2, A_1=B_1, A_0=B_0`, giving `2^4 = 16` combinations (`out of 256`)."
      },
      {
        id: "dl-s14-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Comparators · MSB-to-LSB `A > B` Boolean Equation",
        syllabusTopic: "2-Bit Comparator Logic",
        question: "For two `2`-bit unsigned numbers `A = A_1 A_0` and `B = B_1 B_0`, what is the exact minimized Boolean expression for **`A > B`**?",
        options: [
          "`A_1 B_1' + (A_1 XNOR B_1) A_0 B_0'`",
          "`A_1 B_1 + A_0 B_0`",
          "`(A_1 XNOR B_1) . (A_0 XNOR B_0)`",
          "`A_1' B_1 + A_0' B_0`"
        ],
        answer: 0,
        explanation: "`A > B` holds either if `A_1 = 1, B_1 = 0` (`A_1 B_1'`) OR if `A_1 = B_1` (`A_1 XNOR B_1`) AND `A_0 = 1, B_0 = 0` (`A_0 B_0'`)."
      },
      {
        id: "dl-s14-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Comparators · Count `A > B` Inputs in `4`-Bit Comparator",
        syllabusTopic: "Comparator Symmetry",
        question: "Across all `256` possible `8`-bit inputs `(A, B)` to a `4`-bit unsigned comparator (`16` possible values each), on how many inputs does **`A > B`** equal `1`?",
        answer: 120,
        explanation: "Out of `256` total pairs, `16` satisfy `A == B`. By symmetry, the remaining `256 - 16 = 240` pairs split equally between `A > B` (`120`) and `A < B` (`120`)."
      },
      {
        id: "dl-s14-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE PLDs · PLA Shared Product Terms",
        syllabusTopic: "PLA Optimization",
        question: "Which statements about **PLAs (Programmable Logic Arrays)** are **TRUE**?",
        options: [
          "Multiple output functions (`F_1, F_2, ...`) inside a PLA can **share** common product terms generated by the AND array",
          "Unlike a PROM (`which needs 2^n product lines`), a PLA only needs as many AND gates as distinct product terms after multi-output minimization",
          "Each output OR gate in a PLA can include an optional **XOR** stage with `0/1` to realize `F` or `F'` efficiently (picking whichever uses fewer product terms!)",
          "A PLA cannot implement any `3`-variable function without sequential flip-flops"
        ],
        answer: [0, 1, 2],
        explanation: "PLAs are combinational `AND-OR` (with programmable output polarity XOR) allowing shared product terms across outputs — far more compact than `2^n` ROM lines when `F` is sparse."
      },
      {
        id: "dl-s14-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Timing · Contamination Delay vs Propagation Delay",
        syllabusTopic: "Combinational Timing",
        question: "In digital timing analysis, what distinguishes **Contamination Delay (`t_cd`)** from **Propagation Delay (`t_pd`)** of a combinational block?",
        options: [
          "`t_cd` is the **maximum** time for the output to settle; `t_pd` is the minimum",
          "`t_cd` is the **minimum** time after an input change before any output begins changing; `t_pd` is the **maximum** time until the final output stabilizes cleanly",
          "Both always equal `0 ns`",
          "`t_cd` applies only to flip-flops, not gates"
        ],
        answer: 1,
        explanation: "`t_cd` (`shortest path`, min delay) governs **hold-time** constraints, while `t_pd` (`critical path`, max delay) governs **setup-time / max clock frequency**."
      },
      {
        id: "dl-s14-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE PLDs · PLA Required Product Term Capacity",
        syllabusTopic: "PLA Multi-Output Sharing",
        question: "A PLA implements two functions: `F_1 = A B + A' C' + B C` and `F_2 = A B + A C + A' C'`. After minimizing each and sharing common product terms across `F_1` and `F_2`, what is the **minimum number of distinct AND gates (product terms)** required in the PLA?",
        answer: 3,
        explanation: "With `F_1 = AB + A'C'` (Consensus removes `BC`) and `F_2 = AB + A'C' + AC`, the shared PLA AND array needs only `3` product terms: `AB`, `A'C'`, and `AC`."
      },
      {
        id: "dl-s14-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Comparators · Cascading `74LS85` 4-Bit Comparators",
        syllabusTopic: "Cascaded Comparators",
        question: "When cascading two `4`-bit comparators (`IC_low` for bits `0..3`, `IC_high` for bits `4..7`) to compare `8`-bit `A` and `B`, how should `IC_low`'s `3` outputs `(A>B, A<B, A=B)` connect?",
        options: [
          "To the corresponding `(A>B, A<B, A=B)` **cascade inputs** of `IC_high` (and tie `IC_low`'s cascade inputs to `A=B: 1, A>B: 0, A<B: 0`)",
          "Only `A=B` connects; others are unused",
          "`IC_high` outputs feed into `IC_low` cascade inputs",
          "Outputs are ORed together directly"
        ],
        answer: 0,
        explanation: "`IC_high` inspects MSBs (`4..7`) first; only if MSBs tie (`A_{7..4} == B_{7..4}`) does `IC_high` look at its cascade inputs fed from `IC_low` (`0..3`)."
      },
      {
        id: "dl-s14-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Critical & Shortest Path Delay",
        syllabusTopic: "Circuit Timing Analysis",
        question: "A combinational circuit has inputs `A, B, C, D` arriving at `t = 0`: `X = NAND(A, B)` (`t_pd = 2 ns, t_cd = 1 ns`), `Y = XOR(X, C)` (`t_pd = 5 ns, t_cd = 2 ns`), `Z = AND(Y, D)` (`t_pd = 3 ns, t_cd = 1 ns`). What is the overall **maximum propagation delay `t_pd`** (in `ns`) from inputs to `Z`?",
        answer: 10,
        explanation: "Longest path `A/B -> NAND -> XOR -> AND` has `t_pd = 2 + 5 + 3 = 10 ns` (while shortest contamination path `D -> AND` has `t_cd = 1 ns`)."
      },
      {
        id: "dl-s14-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Timing · Static-0 vs Dynamic Hazards",
        syllabusTopic: "Combinational Hazards",
        question: "What causes a **Dynamic Hazard** (`e.g. 0 -> 1 -> 0 -> 1` or `1 -> 0 -> 1 -> 0` oscillation) in a multi-level combinational circuit?",
        options: [
          "A single-level `AND-OR` circuit without inverters",
          "Presence of **3 or more parallel signal paths** of unequal delays from the changing input to the final output",
          "Using synchronous clocked D flip-flops",
          "Adding consensus terms to a 2-level K-map"
        ],
        answer: 1,
        explanation: "Dynamic hazards NEVER occur in properly constructed `2`-level circuits; they happen in `>= 3`-level circuits when `>= 3` unequal-delay paths cause triple transitions."
      },
      {
        id: "dl-s14-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE ROM · Full Subtractor Look-Up Table ROM Size",
        syllabusTopic: "ROM Sizing",
        question: "A ROM directly implements a complete `4`-bit Adder (`A_3..0` + `B_3..0` + `C_in` -> `Sum_3..0` and `C_out`, total `5` output bits). How many **words (`locations`)** must this ROM contain (`2^inputs`)?",
        answer: 512,
        explanation: "Total inputs = `4 + 4 + 1 = 9` bits, so the ROM requires `2^9 = 512` words (each `5` bits wide, `2560` bits total)."
      },
      {
        id: "dl-s14-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Comparators · XNOR Bitwise Equality Gate Count",
        syllabusTopic: "Equality Comparator",
        question: "How many `2`-input `XNOR` gates and `1` final `AND` gate are needed to test exact equality `A == B` of two `8`-bit unsigned numbers?",
        options: [
          "`4` `XNOR` gates + `1` `4`-input `AND`",
          "`8` `XNOR` gates + `1` `8`-input `AND`",
          "`8` `XOR` gates + `1` `8`-input `AND`",
          "`16` `XNOR` gates + `1` `8`-input `OR`"
        ],
        answer: 1,
        explanation: "Each bit pair `(A_i, B_i)` uses `1` `XNOR` (`outputs 1 iff A_i == B_i`), and all `8` match signals feed `1` `8`-input `AND` (or equivalently `8` `XOR`s into an `8`-input `NOR`!)."
      },
      {
        id: "dl-s14-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE PLDs · FPGA Lookup Table (LUT) Capacity",
        syllabusTopic: "FPGA LUT Basics",
        question: "A standard FPGA logic block uses a **`4`-input LUT** (Lookup Table, effectively a tiny `16 x 1`-bit SRAM/MUX). How many distinct `4`-variable Boolean functions can ONE `4`-input LUT implement?",
        answer: 65536,
        explanation: "By programming its `2^4 = 16` SRAM configuration bits independently (`0` or `1`), ONE `4`-input LUT can realize ALL `2^16 = 65536` `4`-variable Boolean functions!"
      },
      {
        id: "dl-s14-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE PLDs · PAL vs PROM vs PLA Characteristics",
        syllabusTopic: "PLD Comparison",
        question: "Which statements correctly compare **PROM, PAL, and PLA**?",
        options: [
          "In a **PROM**, every minterm (`2^n` words) is pre-decoded by a fixed `n:2^n` decoder",
          "A **PAL** is faster and cheaper than a PLA of equivalent size because its OR plane is hardwired (fixed)",
          "A **PLA** cannot implement multi-output functions because its OR gates cannot share inputs",
          "Both **PAL** and **PLA** avoid the exponential `2^n` AND-plane explosion present in PROMs"
        ],
        answer: [0, 1, 3],
        explanation: "PROM decodes all `2^n` minterms; PAL uses fixed OR for speed/lower cost; BOTH PAL and PLA program only needed product terms. Option C is backwards — sharing AND product terms across multiple OR outputs is the PLA's defining advantage!"
      },
      {
        id: "dl-s14-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Contamination Delay Calculation",
        syllabusTopic: "Contamination Delay",
        question: "In the circuit from Q10 (`X = NAND(A, B)` `t_cd=1`, `Y = XOR(X, C)` `t_cd=2`, `Z = AND(Y, D)` `t_cd=1`), what is the overall minimum **contamination delay `t_cd`** (in `ns`) from input `D` to output `Z` (`or minimum across all inputs A,B,C,D to Z`)?",
        answer: 1,
        explanation: "Shortest path from any input is `D -> AND -> Z` with contamination delay `1 ns`."
      },
      {
        id: "dl-s14-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Comparators · `1`-Bit Comparator Logic",
        syllabusTopic: "1-Bit Comparator",
        question: "For a `1`-bit magnitude comparator (`inputs A, B`), the three outputs `(G: A>B, E: A=B, L: A<B)` equal:",
        options: [
          "`G = A B'`, `E = A XNOR B`, `L = A' B`",
          "`G = A' B`, `E = A XOR B`, `L = A B'`",
          "`G = A + B'`, `E = A B`, `L = A' + B`",
          "`G = A B`, `E = A' B'`, `L = A XOR B`"
        ],
        answer: 0,
        explanation: "`A > B` iff `A=1, B=0` (`A B'`); `A < B` iff `A=0, B=1` (`A' B`); `A = B` iff `A XNOR B`."
      },
      {
        id: "dl-s14-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE ROM · ROM Data Output Bits Needed for Square Table",
        syllabusTopic: "ROM Design",
        question: "A ROM stores the exact square `Y = X^2` for every `5`-bit unsigned input `X in [0, 31]`. What is the minimum output word width (number of data bits per ROM word) needed to hold the largest output `31^2 = 961`?",
        answer: 10,
        explanation: "`2^9 - 1 = 511 < 961 <= 1023 = 2^10 - 1`, so each ROM word needs `10` data bits (`32 x 10`-bit ROM)."
      },
      {
        id: "dl-s14-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Timing · Static-0 Hazard Elimination Rule",
        syllabusTopic: "Hazard Prevention",
        question: "A **static-0 hazard** (`brief 0 -> 1 -> 0` spike) occurs in a `POS` circuit when two adjacent `0`-groups in the K-map are not linked by a covering sum-term group. How do you eliminate all static-0 hazards?",
        options: [
          "Ensure every pair of adjacent `0` cells in the K-map is covered by at least ONE shared sum term (consensus sum term)",
          "Add a pair of inverters on the output",
          "Replace OR gates with XOR gates",
          "Group only `1`s instead of `0`s"
        ],
        answer: 0,
        explanation: "Dual of static-1 hazard: adding consensus **sum terms** covering every adjacent pair of `0`s prevents `0 -> 1 -> 0` glitches in POS realizations."
      },
      {
        id: "dl-s14-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE PAL · PAL Input Lines Programming Fuses",
        syllabusTopic: "PAL Sizing",
        question: "A small PAL has `4` true+complemented inputs (`8` vertical input lines), `3` outputs, and `4` AND gates permanently hardwired into EACH OR gate (`12` AND gates total). Total crosspoint programming fuses in the AND matrix = `(vertical lines) * (AND gates)`. What is this total fuse count?",
        answer: 96,
        explanation: "`8` true/complement vertical columns × `12` horizontal AND product lines = `8 * 12 = 96` programmable fuses."
      }
    ]
  },

  // =========================================================================
  // SET 15: Latches & Flip-Flops (SR, D, JK, T, Master-Slave & Races)
  // =========================================================================
  {
    setIndex: 14,
    title: "Set 15: Latches & Flip-Flops (SR, D, JK, T, Master-Slave & Races)",
    subtitle: "Covers NOR vs NAND SR latches, gated D latch vs edge-triggered D flip-flop (transparent vs edge), Race-Around condition in level-triggered JK latches, and Master-Slave / Preset-Clear overrides.",
    checklist: [
      "`NOR` SR latch: `S=1, R=1` is forbidden (`Q=Q'=0`); active-LOW `NAND` S'R' latch: `S'=0, R'=0` is forbidden (`Q=Q'=1`)",
      "Race-Around happens ONLY in **level-triggered** JK (`J=1, K=1`) when clock pulse width `t_w > t_{pd, FF}`",
      "Negative/Positive Edge Triggering and Master-Slave prevent Race-Around completely (`1` transition per clock)",
    ],
    traps: [
      "An active-HIGH **`NOR` SR latch** enters invalid state on `(S=1, R=1)`, whereas an active-LOW **`NAND` S'R' latch** enters invalid state on **`(S'=0, R'=0)`** (and holds memory on `(1, 1)`)!",
      "Preset (`PRE'`) and Clear (`CLR'`) are **asynchronous** override pins — they act IMMEDIATELY regardless of `CLK`, `J`, `K`, or `D`!",
    ],
    questions: [
      {
        id: "dl-s15-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequential · Active-Low NAND Latch Hold vs Forbidden",
        syllabusTopic: "SR Latches",
        question: "Consider an unclocked cross-coupled **`NAND`** latch with active-LOW inputs `(S', R')`. Which input pair puts the latch into its **HOLD (no-change)** state, and which puts it into the **INVALID (`Q = Q' = 1`)** state?",
        options: [
          "Hold: `(1, 1)`, Invalid: `(0, 0)`",
          "Hold: `(0, 0)`, Invalid: `(1, 1)`",
          "Hold: `(1, 0)`, Invalid: `(0, 1)`",
          "Hold: `(0, 1)`, Invalid: `(1, 1)`"
        ],
        answer: 0,
        explanation: "Because NAND inputs are active-LOW, `(S'=1, R'=1)` retains the stored state (`Hold`), while asserting both `(S'=0, R'=0)` simultaneously forces both NAND outputs HIGH (`Q = Q' = 1`, invalid)."
      },
      {
        id: "dl-s15-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Race-Around Toggle Count Estimate",
        syllabusTopic: "Race-Around Condition",
        question: "A **level-triggered** JK latch (`not edge-triggered!`) has propagation delay `t_{pd} = 10 ns`. Both `J = 1, K = 1` are held HIGH while a HIGH clock pulse of width `t_w = 55 ns` is applied. How many times does output `Q` **toggle** during this single clock pulse (`floor(t_w / t_pd)`)?",
        answer: 5,
        explanation: "During `55 ns`, `Q` toggles once every `10 ns` (`at t = 10, 20, 30, 40, 50 ns`) -> `floor(55 / 10) = 5` unwanted toggles (Race-Around!)."
      },
      {
        id: "dl-s15-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Transparent Latch vs Edge-Triggered D Flip-Flop",
        syllabusTopic: "Latches vs Flip-Flops",
        question: "A `0`-initialized positive-edge-triggered D flip-flop samples `D` at rising edge `t = 2 ns`. Input `D` stays `0` except for a brief pulse `D = 1` strictly over `[4 ns, 7 ns]`. What value does the D flip-flop hold at `t = 12 ns` (`0` or `1`)?",
        answer: 0,
        explanation: "At rising edge `t = 2 ns`, `D` is `0`, so the positive-edge-triggered D FF captures `0` and ignores the `[4, 7]` pulse completely (`whereas a transparent latch lets the pulse pass and then captures 0 again at t = 10 when CLK falls`!)."
      },
      {
        id: "dl-s15-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequential · Eliminating Race-Around Condition",
        syllabusTopic: "JK Race Mitigation",
        question: "Which technique eliminates the **Race-Around Condition** in JK flip-flops cleanly regardless of clock pulse width?",
        options: [
          "Making clock pulse width `t_w` much larger than `t_{pd}`",
          "Replacing the level-triggered latch with a **Master-Slave** or **Edge-Triggered** JK flip-flop",
          "Connecting `J` and `K` permanently to `1`",
          "Using active-LOW `NOR` gates instead of `NAND`"
        ],
        answer: 1,
        explanation: "Edge-triggering and Master-Slave isolate master sampling (`when CLK=1`) from slave updating (`when CLK falls` or only on the thin transition edge), ensuring `Q` toggles at most ONCE per clock."
      },
      {
        id: "dl-s15-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Divide-by-2 T Flip-Flop Frequency",
        syllabusTopic: "Toggle Flip-Flop",
        question: "A chain of `4` positive-edge-triggered **T flip-flops** (`all T_i = 1`) is wired in ripple cascade (`clock -> FF0`, `Q_0 -> FF1`, `Q_1 -> FF2`, `Q_2 -> FF3`). If input clock frequency is `80 MHz`, what is the output frequency (in `MHz`) at `Q_3`?",
        answer: 5,
        explanation: "Each toggle FF divides frequency by `2`: `80 / 2^4 = 80 / 16 = 5 MHz`."
      },
      {
        id: "dl-s15-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sequential · Master-Slave JK Flip-Flop Rules",
        syllabusTopic: "Master-Slave Flip-Flop",
        question: "In a classic **Master-Slave JK flip-flop** (`Master active on CLK = 1, Slave copies Master on falling edge CLK: 1 -> 0`), which statements are **TRUE**?",
        options: [
          "The Slave output `Q` changes only on the **falling (negative) clock edge**",
          "Race-Around (`multiple toggles inside one clock cycle`) is completely prevented",
          "It can still suffer from **0's / 1's catching** if `J` or `K` glitches briefly while `CLK = 1` (unlike pure edge-triggered FFs!)",
          "Both Master and Slave latches are transparent simultaneously when `CLK = 1`"
        ],
        answer: [0, 1, 2],
        explanation: "Because Master is active throughout `CLK = 1` (`not just at the edge`), a glitch while `CLK = 1` gets latched by the Master ('1s catching'!). Slave is locked when `CLK = 1` (`inverter feeds Slave`), updating only when `CLK` falls (`1 -> 0`)."
      },
      {
        id: "dl-s15-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sequential · Asynchronous Preset & Clear Override",
        syllabusTopic: "Preset / Clear Pins",
        question: "A positive-edge-triggered D flip-flop has active-**LOW** asynchronous Preset (`PRE'`) and Clear (`CLR'`) inputs. Suppose `PRE' = 1`, `CLR' = 0`, `D = 1`, and no clock edge arrives. What is `Q` immediately?",
        options: [
          "`1`",
          "**`0`** (immediately cleared asynchronously regardless of `D` and `CLK`!)",
          "No change (stays at previous value)",
          "Toggles on next falling edge"
        ],
        answer: 1,
        explanation: "Active-LOW `CLR' = 0` (`with PRE' = 1`) asynchronously forces `Q = 0` immediately without waiting for any clock edge."
      },
      {
        id: "dl-s15-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · SR Flip-Flop Sequence Trace",
        syllabusTopic: "Flip-Flop Simulation",
        question: "A positive-edge-triggered **JK flip-flop** starts at `Q = 0`. Over `4` consecutive rising clock edges, inputs `(J, K)` are: Edge 1 `(1, 0)`, Edge 2 `(1, 1)`, Edge 3 `(0, 0)`, Edge 4 `(1, 1)`. Let `Q_1, Q_2, Q_3, Q_4` be the outputs after each edge. Compute decimal `(Q_1 Q_2 Q_3 Q_4)_2`.",
        answer: 9,
        explanation: "Start `Q_0 = 0`. Edge 1 `(1,0)`: Set `Q_1 = 1`. Edge 2 `(1,1)`: Toggle `Q_2 = 0`. Edge 3 `(0,0)`: Hold `Q_3 = 0`. Edge 4 `(1,1)`: Toggle `Q_4 = 1`. Binary `1001_2 = 9`."
      },
      {
        id: "dl-s15-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequential · Transparent Latch Behavior",
        syllabusTopic: "D Latch Operation",
        question: "When Enable (`EN`) is `1` (`HIGH`) on a gated **D Latch**, how does `Q` behave?",
        options: [
          "`Q` holds its previous value until `EN` falls to `0`",
          "**`Q` follows `D` continuously** (the latch is transparent!)",
          "`Q` toggles continuously",
          "`Q` becomes `D'`"
        ],
        answer: 1,
        explanation: "A D latch is level-sensitive (transparent): while `EN = 1`, `Q = D`; when `EN` drops to `0`, the last value is latched."
      },
      {
        id: "dl-s15-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Number of Flip-Flops for State Encoding",
        syllabusTopic: "State Memory Sizing",
        question: "A digital controller transitions deterministically through `25` distinct control states. What is the **minimum number of D flip-flops** required to store the state register in compact binary encoding?",
        answer: 5,
        explanation: "`k` flip-flops store up to `2^k` states. `2^4 = 16 < 25 <= 32 = 2^5`, so `5` flip-flops are required."
      },
      {
        id: "dl-s15-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sequential · D Flip-Flop Toggling Connection",
        syllabusTopic: "D Flip-Flop Toggle",
        question: "How do you wire a single **D flip-flop** (`with Q and Q' outputs`) so that it behaves as a divide-by-2 frequency divider (toggling on every active clock edge)?",
        options: [
          "Connect `D` directly to `Q`",
          "Connect `D` directly to **`Q'` (complemented output)**",
          "Connect `D` to `1` permanently",
          "Connect `CLK` to `Q'`"
        ],
        answer: 1,
        explanation: "Wiring `D = Q'` enforces `Q(t+1) = Q'(t)`, toggling `Q` on every active clock edge (`50%` duty cycle at `f_clk / 2`)."
      },
      {
        id: "dl-s15-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · SR Latch Minimum Cross-Coupled Gates",
        syllabusTopic: "Latch Hardware Count",
        question: "How many `2`-input `NOR` gates form an unclocked basic `SR` latch (`Q` and `Q'`)?",
        answer: 2,
        explanation: "Two cross-coupled `2`-input `NOR` gates (`Q = ~(R + Q')`, `Q' = ~(S + Q)`) form the fundamental `SR` latch."
      },
      {
        id: "dl-s15-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequential · Metastability Window",
        syllabusTopic: "Timing Violations",
        question: "If a flip-flop's data input `D` changes inside the critical aperture window `(t_setup before edge, t_hold after edge)`, the flip-flop can enter:",
        options: [
          "Guaranteed `Q = 1`",
          "**Metastability** (hovering at an intermediate voltage before settling unpredictably after `> t_{pd}`)",
          "Instant zero delay",
          "Race-around toggle loop forever"
        ],
        answer: 1,
        explanation: "Violating `setup` or `hold` time puts the cross-coupled internal latch near its unstable equilibrium, causing unpredictable settling delay (metastability)."
      },
      {
        id: "dl-s15-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Gated D Latch Total Gate Count",
        syllabusTopic: "Gated D Latch Design",
        question: "Using `2`-input `NAND` gates (`noting g1 = NAND(D, EN)` and `g2 = NAND(g1, EN)` eliminates needing a separate inverter for `D'`), what is the **minimum number of `2`-input `NAND` gates** needed to construct a gated **D latch**?",
        answer: 4,
        explanation: "Using `g1 = NAND(D, EN)`, `g2 = NAND(g1, EN)`, `Q = NAND(g1, Q')`, `Q' = NAND(g2, Q)`, a gated D latch takes only **`4`** `2`-input NAND gates (`saving the standalone inverter`)."
      },
      {
        id: "dl-s15-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Sequential · Latch vs Flip-Flop Distinguishing Features",
        syllabusTopic: "Level vs Edge Triggering",
        question: "Which differences between a **Latch** and an **Edge-Triggered Flip-Flop** are **TRUE**?",
        options: [
          "A latch is **level-sensitive** (`samples continuously while EN is active`); a flip-flop is **edge-triggered** (`samples only at rising or falling transition`)",
          "An edge-triggered flip-flop can safely feed its own `Q'` output back to `D` (`D = Q'`) without oscillating out of control",
          "A single flip-flop stores `2` independent bits simultaneously whereas a latch stores `1` bit",
          "Two cascaded opposite-phase latches (`Master + Slave`) form a flip-flop"
        ],
        answer: [0, 1, 3],
        explanation: "Both latches and flip-flops store `1` bit of state (`Q`). Edge-triggering lets `D = Q'` toggle cleanly once per clock (`level-sensitive transparent latch would race/oscillate when EN=1`)."
      },
      {
        id: "dl-s15-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Minimum `n`-FF Divide Ratio",
        syllabusTopic: "Toggle Chain",
        question: "How many T flip-flops (`T = 1`) cascaded in a ripple divide-by-2 chain are required to divide a `64 MHz` clock down to exact `1 MHz`?",
        answer: 6,
        explanation: "`64 / 2^k = 1 => 2^k = 64 => k = 6` flip-flops."
      },
      {
        id: "dl-s15-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Sequential · JK Flip-Flop Avoids Invalid State",
        syllabusTopic: "SR to JK Improvement",
        question: "How does a **JK flip-flop** resolve the `S = 1, R = 1` forbidden/undefined input combination of an `SR` flip-flop?",
        options: [
          "It discards clock pulses whenever `J = K = 1`",
          "It adds feedback from `Q'` to `J` (`AND`) and `Q` to `K` (`AND`), turning `(J=1, K=1)` into a valid **Toggle (`Q(t+1) = Q'(t)`)**",
          "It forces `Q = 0` always when `J = K = 1`",
          "It enters high-impedance state"
        ],
        answer: 1,
        explanation: "Steering feedback `S = J . Q'` and `R = K . Q` ensures `S` and `R` can NEVER both be `1` simultaneously, turning `(1, 1)` into deterministic **Toggle**."
      },
      {
        id: "dl-s15-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · D Flip-Flop Binary Sequence Bitstream",
        syllabusTopic: "Clocked Output Trace",
        question: "Input `D` holds bits `1, 0, 1, 1` just before rising clock edges `1, 2, 3, 4` respectively, on a D flip-flop initially at `Q = 0`. After edge `4`, if we collect `Q` right after each edge `(Q_1 Q_2 Q_3 Q_4)_2`, what decimal value does `Q_1 Q_2 Q_3 Q_4` represent?",
        answer: 11,
        explanation: "A D FF delays `D` by 1 rising edge (`Q(t+1) = D`), outputting `1, 0, 1, 1` across edges `1..4`. Binary `1011_2 = 11`."
      },
      {
        id: "dl-s15-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Sequential · Clocked Dynamic Edge Detector",
        syllabusTopic: "Edge Triggering Circuit",
        question: "How does an edge-triggered flip-flop recognize a **positive (`0 -> 1`) clock edge** internally using gates (`RC/inverter pulse generator`)?",
        options: [
          "`CLK AND (~delayed_CLK)` creates a tiny active pulse right after `0 -> 1` transition",
          "`CLK OR delayed_CLK`",
          "`CLK NAND CLK`",
          "`CLK XNOR delayed_CLK`"
        ],
        answer: 0,
        explanation: "Inverting and delaying `CLK` by a tiny gate delay produces `1` briefly on `CLK . ~(delayed_CLK)` ONLY right when `CLK` transitions `0 -> 1` (`rising edge detector`)."
      },
      {
        id: "dl-s15-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Sequential · Race-Around Condition Max Pulse Width",
        syllabusTopic: "Timing Bounds",
        question: "For a level-triggered JK latch (`not edge-triggered`) with flip-flop propagation delay `t_{pd} = 8 ns`, to avoid the Race-Around Condition completely when `J = K = 1`, clock pulse width `t_w` must strictly stay **below** what upper threshold (in `ns`)?",
        answer: 8,
        explanation: "Avoiding multiple toggles in level-triggered latches requires `t_w < t_{pd} = 8 ns` (`plus t_p` skew margins) so the clock goes LOW before the first toggled output feeds back to the input gates."
      }
    ]
  },

  // =========================================================================
  // SET 16: Flip-Flop Characteristic/Excitation Tables & Conversions
  // =========================================================================
  {
    setIndex: 15,
    title: "Set 16: Flip-Flop Characteristic/Excitation Tables & Conversions",
    subtitle: "Covers characteristic equations (`SR`, `D`, `JK`, `T`), excitation tables with don't-care (`X`) minimization, flip-flop-to-flip-flop conversion (`e.g. D->JK, JK->T, SR->D`), and custom FFs.",
    checklist: [
      "`SR`: `Q^+ = S + R'Q` (`SR = 0`); `D`: `Q^+ = D`; `JK`: `Q^+ = J Q' + K' Q`; `T`: `Q^+ = T XOR Q`",
      "Excitation tables: `SR` (`0->0: 0X, 0->1: 10, 1->0: 01, 1->1: X0`), `JK` (`0->0: 0X, 0->1: 1X, 1->0: X1, 1->1: X0`), `T` (`Q ^ Q^+`), `D` (`Q^+`)",
      "Converting target `FF_target` into `FF_given`: express `inputs(FF_given) = f(inputs(FF_target), Q)` via K-map",
    ],
    traps: [
      "In the **SR characteristic equation** `Q^+ = S + R' Q`, the auxiliary constraint `S . R = 0` MUST accompany it (`S=1, R=1` is undefined!).",
      "To convert a **`D` flip-flop into a `JK` flip-flop**, simply implement the JK characteristic equation on the D input: **`D = J Q' + K' Q`** (just `2` AND + `1` OR + `1` NOT gate)! Converting **`JK` into `T`**: simply tie `J = K = T`!",
    ],
    questions: [
      {
        id: "dl-s16-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Flip-Flops · Characteristic Equations Master Table",
        syllabusTopic: "Characteristic Equations",
        question: "What is the exact **characteristic equation** (`next state Q^+`) of a **JK flip-flop**?",
        options: [
          "`Q^+ = J Q + K' Q'`",
          "`Q^+ = J Q' + K' Q`",
          "`Q^+ = J + K' Q`",
          "`Q^+ = J XOR K XOR Q`"
        ],
        answer: 1,
        explanation: "Check all 4 JK cases on `J Q' + K' Q`: `JK=00 -> Q`; `JK=01 -> 0`; `JK=10 -> 1`; `JK=11 -> Q'` (matches Hold, Reset, Set, Toggle)."
      },
      {
        id: "dl-s16-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Excitation Table Don't Cares Count",
        syllabusTopic: "Excitation Tables",
        question: "In the full `4`-row (`0->0, 0->1, 1->0, 1->1`) **JK flip-flop excitation table** (each row specifies a `2`-bit input pair `(J, K)` where each `J` or `K` entry can be `0, 1, or X`), how many total `X` (don't care) entries appear across both `J` and `K` columns?",
        answer: 4,
        explanation: "`0->0: (0, X)`; `0->1: (1, X)`; `1->0: (X, 1)`; `1->1: (X, 0)`. That has exact `2` `X`s in `J` and `2` `X`s in `K` = `4` `X` entries total (`vs 2 X entries in SR!`)."
      },
      {
        id: "dl-s16-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Custom Flip-Flop Characteristic Solve",
        syllabusTopic: "Custom Flip-Flops",
        question: "A custom `XY` flip-flop operates as: `(0,0)->1` (Set), `(0,1)->Q'` (Toggle), `(1,0)->Q` (Hold), `(1,1)->0` (Reset). Notice `Q^+ = X' (Q' Y + Y') + X Y' Q`? Evaluate its next state `Q^+` when `X = 0, Y = 1, Q = 1` (`0` or `1`).",
        answer: 0,
        explanation: "For `(X, Y) = (0, 1)`, the rule is Toggle (`Q^+ = Q'`). Starting from `Q = 1`, `Q^+ = 0`."
      },
      {
        id: "dl-s16-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Flip-Flops · Flip-Flop Conversion `SR` to `JK`",
        syllabusTopic: "FF Conversion",
        question: "To convert an **SR flip-flop** into a **JK flip-flop** (`no race-around issue on edge-triggered SR`), what Boolean expressions drive `(S, R)`?",
        options: [
          "`S = J Q'`, `R = K Q`",
          "`S = J Q`, `R = K Q'`",
          "`S = J + Q`, `R = K + Q'`",
          "`S = J`, `R = K'`"
        ],
        answer: 0,
        explanation: "From JK excitation/characteristic equation `Q^+ = J Q' + K' Q = S + R' Q`: matching `S = J Q'` and `R' = K' + Q' => R = K Q` (`ensures S . R = J K Q Q' = 0` always!)."
      },
      {
        id: "dl-s16-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Gates to Convert `D` FF to `T` FF",
        syllabusTopic: "D to T Conversion",
        question: "Convert a `D` flip-flop into a `T` flip-flop (`Q^+ = T XOR Q`). How many `2`-input **`XOR`** gates are required (minimum)?",
        answer: 1,
        explanation: "Connecting `D = T XOR Q` realizes a T flip-flop using exact `1` `2`-input `XOR` gate."
      },
      {
        id: "dl-s16-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Flip-Flops · Flip-Flop Conversion Valid Wirings",
        syllabusTopic: "FF Conversions",
        question: "Which flip-flop conversions require **ZERO additional logic gates** (ONLY direct wiring of inputs/constants)?",
        options: [
          "`JK -> T` (tie `J = K = T`)",
          "`SR -> D` (connect `S = D, R = D'` — wait `D'` needs `1` NOT gate unless `D'` already given!)",
          "`JK -> D` (connect `J = D, K = D'` — needs `1` inverter if only `D` given; or `D -> T` needs `1 XOR`)",
          "`JK -> SR` (tie `J = S, K = R` — works for all valid `(S, R) != (1, 1)` directly with ZERO gates!)"
        ],
        answer: [0, 3],
        explanation: "Assuming only uncomplemented inputs `(T, D, S, R)` are provided: **`JK -> T`** (`J = K = T`) and **`JK -> SR`** (`J = S, K = R`) use **ZERO external gates**! Both `SR -> D` and `JK -> D` require `1` inverter (`D'`)."
      },
      {
        id: "dl-s16-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Flip-Flops · Excitation Table `T` Flip-Flop",
        syllabusTopic: "Excitation Tables",
        question: "What is the required `T` input on a **T flip-flop** to achieve state transitions `0->0, 0->1, 1->0, 1->1` respectively?",
        options: [
          "`0, 1, 0, 1`",
          "`0, 1, 1, 0` (`Q XOR Q^+`)",
          "`1, 0, 0, 1`",
          "`0, X, X, 1`"
        ],
        answer: 1,
        explanation: "`T = 0` holds (`0->0, 1->1`), while `T = 1` toggles (`0->1, 1->0`), so `T = Q XOR Q^+` (`0, 1, 1, 0`)."
      },
      {
        id: "dl-s16-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · `JK` to `D` Sequence Output",
        syllabusTopic: "FF Wiring Simulation",
        question: "A positive-edge JK flip-flop starts at `Q = 0` and has `J = X, K = X'` wired (`same input X feeds J and X' feeds K`, turning it into a `D` FF). Over `3` clock edges, `X` is `1, 0, 1`. What is `(Q_1 Q_2 Q_3)_2` in decimal?",
        answer: 5,
        explanation: "`(J, K) = (1, 0) -> Q_1 = 1`; `(0, 1) -> Q_2 = 0`; `(1, 0) -> Q_3 = 1`. Binary `101_2 = 5`."
      },
      {
        id: "dl-s16-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Flip-Flops · Custom `AB` Flip-Flop Excitation",
        syllabusTopic: "Custom FF Analysis",
        question: "A custom flip-flop has characteristic equation `Q^+ = A' Q + B Q'`. To achieve the transition `Q = 1 -> Q^+ = 0`, what MUST `(A, B)` equal?",
        options: [
          "`A = 1, B = X` (don't care)",
          "`A = 0, B = X`",
          "`A = X, B = 0`",
          "`A = 1, B = 1` only"
        ],
        answer: 0,
        explanation: "Plug `Q = 1` (`Q' = 0`) into `Q^+ = A' (1) + B (0) = A'`. For `Q^+ = 0`, we need `A' = 0 => A = 1`, while `B` drops out (`B = X`)."
      },
      {
        id: "dl-s16-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Next State Evaluation `T` Flip-Flop Chain",
        syllabusTopic: "Characteristic Equation Evaluation",
        question: "Two edge-triggered flip-flops (`Q_1` is D FF with `D_1 = Q_0'`, `Q_0` is T FF with `T_0 = Q_1`) start at `(Q_1, Q_0) = (0, 0)`. After **`4`** clock pulses, compute decimal `(Q_1 Q_0)_2`.",
        answer: 2,
        explanation: "Cycle of `(Q_1, Q_0)`: Start `(0, 0)` -> Pulse 1 `(1, 0)` -> Pulse 2 `(1, 1)` -> Pulse 3 `(0, 0)` -> Pulse 4 `(1, 0)`. After `4` clock pulses, state is `10_2 = 2`."
      },
      {
        id: "dl-s16-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Flip-Flops · `SR` Excitation Table `1 -> 1` Entry",
        syllabusTopic: "SR Excitation",
        question: "In the `SR` flip-flop excitation table, to transition from `Q = 1` to `Q^+ = 1`, what must `(S, R)` be?",
        options: [
          "`(1, 0)` only",
          "`(0, X)`",
          "**`(X, 0)`** (`either Set (1,0) or Hold (0,0)`)",
          "`(X, 1)`"
        ],
        answer: 2,
        explanation: "Keeping `Q = 1` works via either `(0, 0)` (Hold) or `(1, 0)` (Set) — so `R` MUST be `0` while `S` can be `0` or `1` (`(X, 0)`)."
      },
      {
        id: "dl-s16-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Convert `T` FF to `D` FF XOR Count",
        syllabusTopic: "T to D Conversion",
        question: "To convert a `T` flip-flop into a `D` flip-flop, `T` must be driven by `T = D XOR Q` (`flip whenever D != Q`). How many `2`-input `XOR` gates are needed?",
        answer: 1,
        explanation: "Since `Q^+ = T XOR Q`, setting `T = D XOR Q` yields `Q^+ = (D XOR Q) XOR Q = D` using `1` `2`-input `XOR` gate."
      },
      {
        id: "dl-s16-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Flip-Flops · Convert `JK` FF to `D` FF With Feedback?",
        syllabusTopic: "JK to D",
        question: "A `JK` flip-flop acts identically to a `D` flip-flop (`Q^+ = D`) if we wire:",
        options: [
          "`J = D, K = D'`",
          "`J = D', K = D`",
          "`J = D, K = D`",
          "`J = D, K = 1`"
        ],
        answer: 0,
        explanation: "With `J = D, K = D'`: when `D = 0`, `(J, K) = (0, 1) -> Reset (0)`; when `D = 1`, `(J, K) = (1, 0) -> Set (1)`. Notice `Q^+ = D Q' + (D')' Q = D(Q' + Q) = D`."
      },
      {
        id: "dl-s16-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Custom Flip-Flop `Q^+` Count of Minterms",
        syllabusTopic: "Characteristic Table",
        question: "For a `JK` flip-flop (`inputs J, K, present state Q` -> `8` total `(J, K, Q)` rows), on how many of the `8` rows does next state `Q^+ = 1`?",
        answer: 4,
        explanation: "`Q^+ = J Q' + K' Q` evaluates to `1` on `(0,0,1), (1,0,0), (1,0,1), (1,1,0)` — exact `4` of the `8` rows (all flip-flop characteristic functions are balanced `4/8`!)."
      },
      {
        id: "dl-s16-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Flip-Flops · Characteristic & Conversion Truths",
        syllabusTopic: "FF Synthesis",
        question: "Which flip-flop characteristic statements are **TRUE**?",
        options: [
          "Tying `J = K = 0` locks a JK flip-flop in HOLD (`Q^+ = Q`)",
          "Tying `S = 0, R = 1` sets `Q^+ = 0` (`Reset`) cleanly",
          "Converting a `T` flip-flop into an `SR` flip-flop requires `T = S Q' + R Q`",
          "In a `D` flip-flop, `Q^+` depends on BOTH present state `Q` AND input `D`"
        ],
        answer: [0, 1, 2],
        explanation: "For `D` flip-flop, `Q^+ = D` is completely independent of present state `Q`! For `T -> SR`, `0->1` needs `S=1, R=0`, `1->0` needs `S=0, R=1`, giving `T = S Q' + R Q` (`with SR = 0`)."
      },
      {
        id: "dl-s16-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Sequence Generator Self-Clocked `JK`",
        syllabusTopic: "State Trace",
        question: "A synchronous `2`-FF circuit (`Q_1, Q_0`) uses D flip-flops with `D_1 = Q_1 XOR Q_0` and `D_0 = Q_0'`, starting from `(0, 0)`. After `3` rising clock edges, what is `(Q_1 Q_0)_2` in decimal?",
        answer: 3,
        explanation: "`(0,0) -> (0,1) -> (1,0) -> (1,1)`. After `3` clock edges, state is `11_2 = 3` (this is an exact `2`-bit synchronous binary up-counter!)."
      },
      {
        id: "dl-s16-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Flip-Flops · Unused States Self-Correcting Check",
        syllabusTopic: "Self-Starting Sequential",
        question: "If a `2`-bit sequential circuit (`4` states `00, 01, 10, 11`) transitions `00 -> 01 -> 10 -> 00` cleanly, and state `11` transitions to `00` (`11 -> 00`) rather than `11 -> 11`, then state `11` is called:",
        options: [
          "A **self-correcting** state (lockout avoided!)",
          "A lockout trap state",
          "A race-around state",
          "An asynchronous glitch"
        ],
        answer: 0,
        explanation: "If noise pushes the circuit into unused state `11`, transitioning `11 -> 00` brings it cleanly back into the main cycle (`self-correcting / lockout-free`)."
      },
      {
        id: "dl-s16-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Convert `D` to `JK` Gate Count",
        syllabusTopic: "D to JK Conversion",
        question: "Expressing `D = J Q' + K' Q` to build a `JK` flip-flop from a `D` flip-flop (`Q` & `Q'` already available from the D FF, only `K'` needs inverting!), how many **total logic gates** (`1` NOT for `K'` + `2` AND + `1` OR) are needed?",
        answer: 4,
        explanation: "`1` inverter (`K'`), `2` 2-input AND gates (`J.Q'` and `K'.Q`), and `1` OR gate (`1 + 2 + 1 = 4` gates total)."
      },
      {
        id: "dl-s16-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Flip-Flops · `SR` Excitation `0 -> 0` Don't Care",
        syllabusTopic: "SR Excitation",
        question: "For an `SR` flip-flop to transition from `Q = 0` to `Q^+ = 0`, what must `(S, R)` be?",
        options: [
          "`(0, 0)` ONLY",
          "**`(0, X)`** (`either Hold (0,0) or Reset (0,1)`)",
          "`(X, 0)`",
          "`(1, 0)`"
        ],
        answer: 1,
        explanation: "`S` MUST be `0`, while `R` can be `0` (Hold) or `1` (Reset) — written `(0, X)`."
      },
      {
        id: "dl-s16-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Flip-Flops · Flip-Flop Timing Output Update",
        syllabusTopic: "Sequential State Value",
        question: "A positive-edge **T flip-flop** is wired with `T = Q'` and initialized to `Q = 0`. What is `Q` after **`10` clock pulses**?",
        answer: 1,
        explanation: "At edge 1 (`Q=0`), `T = Q' = 1`, toggling `Q` to `1`. From then on, `T = Q' = 0` holds `Q = 1` permanently (`lockup at 1`). After 10 edges, `Q = 1`."
      }
    ]
  }
];
