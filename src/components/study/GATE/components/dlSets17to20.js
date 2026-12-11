// GATE CSE Digital Logic Question Sets: Sets 17 to 20 (20 GATE Qs per set = 80 Qs)

export const DL_SETS_17_TO_20 = [
  // =========================================================================
  // SET 17: Registers, Shift Registers, Ring & Johnson Counters
  // =========================================================================
  {
    setIndex: 16,
    title: "Set 17: Registers, Shift Registers, Ring & Johnson Counters",
    subtitle: "Covers SISO/SIPO/PISO/PIPO transfer cycles, bidirectional universal shift registers, Ring (`Mod-N`) vs Johnson (`Mod-2N` twisted ring) counters, unused states & LFSR feedback.",
    checklist: [
      "Ring Counter (`D_0 = Q_{n-1}`): `N` states (self-starting? needs external seed like `100..0`!); Johnson Counter (`D_0 = Q'_{n-1}`): `2N` states (`f_out = f_clk / (2N)`)",
      "SISO `n`-bit register takes `n` shifts to load + `(n - 1)` shifts to finish shifting out (`or 2n - 1` pulses from serial input to last serial output after loading!)",
      "PISO takes `1` parallel load pulse + `(n - 1)` serial shifts; PIPO takes `1` pulse",
    ],
    traps: [
      "A standard `n`-bit **Ring Counter** (`n` FFs) has modulus **`n`** (`unused states = 2^n - n`), whereas an `n`-bit **Johnson Counter (Twisted Ring)** has modulus **`2n`** (`unused states = 2^n - 2n`) — AND decoding ANY state of a Ring counter takes `0` gates (`just the 1-hot output!`), while decoding ANY state of a Johnson counter ALWAYS takes just ONE **`2`-input AND gate**!",
      "Logical Left Shift multiplies an unsigned register by `2`, while Logical Right Shift divides by `2`!",
    ],
    questions: [
      {
        id: "dl-s17-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Registers · Johnson vs Ring Modulus & Clock Division",
        syllabusTopic: "Ring & Johnson Counters",
        question: "An `8`-bit **Johnson (Twisted-Ring) Counter** (`n = 8` D flip-flops, `D_0 = Q_7'`) is clocked at `32 MHz`. What is its **modulus** (`number of unique states`) and output frequency at `Q_0`?",
        options: [
          "Modulus `8`, Frequency `4 MHz`",
          "Modulus `16`, Frequency `2 MHz`",
          "Modulus `256`, Frequency `125 kHz`",
          "Modulus `64`, Frequency `500 kHz`"
        ],
        answer: 1,
        explanation: "An `n`-bit Johnson counter traverses `2n = 2 * 8 = 16` distinct states (starting from `00000000`), dividing the clock frequency by `16` (`32 MHz / 16 = 2 MHz`)."
      },
      {
        id: "dl-s17-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Unused States in 5-Bit Johnson Counter",
        syllabusTopic: "Unused States Counting",
        question: "How many **unused (invalid) states** exist in a `5`-bit Johnson counter (`n = 5` flip-flops)?",
        answer: 22,
        explanation: "Total possible states = `2^5 = 32`. Valid Johnson cycle length = `2 * 5 = 10` states. Unused states = `32 - 10 = 22`."
      },
      {
        id: "dl-s17-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Shift Register SISO Serial Output Timing",
        syllabusTopic: "Shift Register Latency",
        question: "An `8`-bit **SISO (Serial-In Serial-Out)** shift register (`initially empty`) receives an `8`-bit word `D_0..D_7` serially (one bit per clock pulse). After `8` clock pulses, `D_0..D_7` sits loaded inside the register (with `D_0` already at the `Q_7` output pin!). How many **additional shift clock pulses** are needed to shift out all remaining `7` bits `(D_1..D_7)`?",
        answer: 7,
        explanation: "At clock pulse `8`, `D_0` appears at `Q_7`. Reading out `D_1..D_7` takes `7` more shift pulses (`total = 8 + 7 = 15 = 2n - 1` pulses for full serial-in to serial-out completion)."
      },
      {
        id: "dl-s17-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Registers · Universal Shift Register Modes",
        syllabusTopic: "Universal Shift Register",
        question: "A standard `4`-bit **Universal Shift Register** (with `2` mode-select inputs `S_1, S_0`) supports which four operations?",
        options: [
          "Hold (No Change), Shift Right, Shift Left, and Parallel Load",
          "Count Up, Count Down, Clear, and Add",
          "Multiply, Divide, Complement, and Shift Left",
          "Hold, Toggle, Clear, and Preset only"
        ],
        answer: 0,
        explanation: "Each bit stage uses a `4:1` MUX driven by `(S_1, S_0)` selecting `Q_i` (`Hold`), `Q_{i+1}` (`Shift Right`), `Q_{i-1}` (`Shift Left`), or `I_i` (`Parallel Load`)."
      },
      {
        id: "dl-s17-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Ring Counter State Trace",
        syllabusTopic: "Ring Counter",
        question: "A `4`-bit Ring Counter (`Q_3 -> Q_2 -> Q_1 -> Q_0 -> Q_3`) is initialized to `1000_2` (`Q_3=1, Q_2=0, Q_1=0, Q_0=0`). After `6` clock pulses, what is the unsigned decimal value of `(Q_3 Q_2 Q_1 Q_0)_2`?",
        answer: 2,
        explanation: "Period is `4`: `1000` -> `0100` (1) -> `0010` (2) -> `0001` (3) -> `1000` (4) -> `0100` (5) -> `0010` (6). After `6` pulses, `0010_2 = 2`."
      },
      {
        id: "dl-s17-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Registers · Johnson vs Ring Counter Advantages",
        syllabusTopic: "Counter Tradeoffs",
        question: "Which properties are **TRUE** for an `n`-bit **Johnson Counter** (`n >= 2`)?",
        options: [
          "Every consecutive transition between valid states changes **exact `1` bit** (Gray-like, **glitch-free decoding**!)",
          "Every single one of the `2n` valid states can be decoded cleanly using just ONE **`2`-input AND gate** regardless of `n`",
          "Output at every flip-flop has an exact **`50%` duty cycle**",
          "It requires fewer flip-flops (`2^n` FFs) than a binary ripple counter to achieve modulus `16`"
        ],
        answer: [0, 1, 2],
        explanation: "Johnson states transition `0000->1000->1100->1110->1111->0111->...` (1 bit at a time -> glitch-free 2-input AND decoding and 50% duty cycle!). For Mod-16, Johnson needs `8` FFs vs `4` FFs for a binary counter."
      },
      {
        id: "dl-s17-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Registers · LFSR Maximal Sequence Length",
        syllabusTopic: "Linear Feedback Shift Register",
        question: "A `4`-bit **LFSR (Linear Feedback Shift Register)** with a primitive feedback polynomial (`non-zero seed`, `all-zero state forbidden`) generates a pseudo-random sequence of maximal period length:",
        options: [
          "`8`",
          "`15` (`2^4 - 1`)",
          "`16` (`2^4`)",
          "`4`"
        ],
        answer: 1,
        explanation: "All-zeroes (`0000`) stays `0000` under XOR feedback, so a maximal-length `n`-bit LFSR cycles through all remaining `2^n - 1` (`15`) non-zero states."
      },
      {
        id: "dl-s17-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Arithmetic Multiplication via Shift & Load",
        syllabusTopic: "Shift Register Computation",
        question: "A `4`-bit right-shift register (`Serial-In MSB`, `Q_3 -> Q_2 -> Q_1 -> Q_0`) starts at `1010_2` (`10`) and receives `Serial-In = 1` on pulse 1 and `Serial-In = 0` on pulse 2. After `2` clock pulses, what unsigned decimal value sits in `(Q_3 Q_2 Q_1 Q_0)_2`?",
        answer: 6,
        explanation: "Start `1010`. Pulse 1 (`in = 1` at `Q_3`): `1101`. Pulse 2 (`in = 0` at `Q_3`): `0110_2 = 6`."
      },
      {
        id: "dl-s17-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Registers · SIPO Parallel Read Time",
        syllabusTopic: "Shift Register Modes",
        question: "How many clock cycles does a `16`-bit **SIPO (Serial-In Parallel-Out)** register require to convert `16` incoming serial bits into a `16`-bit parallel word available simultaneously?",
        options: [
          "`1` clock cycle",
          "`16` clock cycles",
          "`31` clock cycles",
          "`32` clock cycles"
        ],
        answer: 1,
        explanation: "Loading `16` serial bits takes `16` clock cycles, after which all `16` outputs `Q_{15}..Q_0` are immediately readable in parallel (`0` extra shift-out cycles!)."
      },
      {
        id: "dl-s17-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · `4`-Bit Johnson Sequence Binary Value",
        syllabusTopic: "Johnson State Sequence",
        question: "A `4`-bit Johnson counter (`Q_3` shifts into `Q_2 -> Q_1 -> Q_0` and `Q_3^+ = Q_0'`) starts at `0000_2`. After `5` clock pulses, what is the unsigned decimal value of `(Q_3 Q_2 Q_1 Q_0)_2`?",
        answer: 7,
        explanation: "`0000 -> 1000 (1) -> 1100 (2) -> 1110 (3) -> 1111 (4) -> 0111 (5)`. Binary `0111_2 = 7`."
      },
      {
        id: "dl-s17-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Registers · Self-Starting Modified Johnson Counter",
        syllabusTopic: "Self-Correction in Ring/Johnson",
        question: "If a `3`-bit Ring Counter (`D_0 = Q_2`) accidentally powers up in invalid state `000`, what happens without preset/self-correcting logic?",
        options: [
          "It automatically transitions to `100` in 1 clock cycle",
          "It stays trapped in **`000 -> 000`** forever (unless feedback is modified to `D_0 = ~(Q_0 + Q_1)` for self-starting!)",
          "It behaves as a Johnson counter",
          "It alternates `000 <-> 111`"
        ],
        answer: 1,
        explanation: "Since `D_0 = Q_2 = 0` continuously when all bits are `0`, `000` (and `111`) remain locked unless a NOR/preset self-starting circuit forces `1` when `(Q_0 + Q_1) == 0`."
      },
      {
        id: "dl-s17-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Flip-Flops Needed for Mod-14 Johnson Counter",
        syllabusTopic: "Johnson Counter Sizing",
        question: "How many D flip-flops are required to build a **Mod-14 Johnson counter**?",
        answer: 7,
        explanation: "An `n`-bit Johnson counter has modulus `2n = 14 => n = 7` flip-flops."
      },
      {
        id: "dl-s17-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Registers · Fastest Multi-Bit Data Register Type",
        syllabusTopic: "Register Transfer",
        question: "Which shift/storage register architecture achieves maximum throughput (`O(1)` = `1` clock cycle per `n`-bit transfer) regardless of bit-width `n`?",
        options: [
          "`SISO`",
          "`SIPO`",
          "`PISO`",
          "**`PIPO` (Parallel-In Parallel-Out)**"
        ],
        answer: 3,
        explanation: "`PIPO` loads and reads all `n` bits simultaneously across parallel buses in `1` clock edge."
      },
      {
        id: "dl-s17-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · LFSR Custom Trace Next State",
        syllabusTopic: "LFSR Stepping",
        question: "A `3`-bit shift register `(Q_2, Q_1, Q_0)` shifts right (`Q_1^+ = Q_2, Q_0^+ = Q_1`) with feedback `Q_2^+ = Q_1 XOR Q_0`. Starting from `101_2` (`Q_2=1, Q_1=0, Q_0=1`), what is the unsigned decimal value after **`3`** clock cycles?",
        answer: 3,
        explanation: "Start `101`. Edge 1 (`fb = 0^1 = 1`): `110`. Edge 2 (`fb = 1^0 = 1`): `111`. Edge 3 (`fb = 1^1 = 0`): `011_2 = 3`."
      },
      {
        id: "dl-s17-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Registers · Arithmetic vs Logical Shift Operations",
        syllabusTopic: "Shift Operations",
        question: "Which shift operations on an `8`-bit register are **TRUE**?",
        options: [
          "Logical left shift by `1` bit appends `0` at LSB (`Q_0^+ = 0`)",
          "Circular rotate left (`ROL`) by `8` bits restores the original register contents identically",
          "Logical right shift by `1` bit shifts in `1` at MSB whenever the original LSB was `1`",
          "Arithmetic right shift preserves the MSB sign bit (`Q_7^+ = Q_7`)"
        ],
        answer: [0, 1, 3],
        explanation: "Logical right shift ALWAYS shifts `0` into MSB (never copying LSB — copying LSB is Rotate Right `ROR`!). Options A, B, and D are all exact."
      },
      {
        id: "dl-s17-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Clock Frequency Divide by Johnson 6-Bit",
        syllabusTopic: "Frequency Division",
        question: "A `6`-bit Johnson counter is driven by a `48 MHz` crystal clock. What is the output frequency (in `MHz`) at any of its `6` flip-flop outputs?",
        answer: 4,
        explanation: "Modulus = `2 * 6 = 12`. Output frequency = `48 MHz / 12 = 4 MHz`."
      },
      {
        id: "dl-s17-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Registers · PISO Transfer Cycle Count",
        syllabusTopic: "PISO Operation",
        question: "To load `8` bits in parallel into a `8`-bit **PISO** register and shift all `8` bits out serially (`1` bit on serial line during load + `7` shifts, vs `1` load cycle + `7` shift cycles), how many total clock pulses are needed (`1` load + `n - 1` shifts)?",
        options: [
          "`8` clock cycles (`1` load clock places bit 0 at output, followed by `7` shift clocks)",
          "`16` clock cycles",
          "`1` clock cycle",
          "`4` clock cycles"
        ],
        answer: 0,
        explanation: "1 clock loads all `8` bits (making LSB/MSB already readable at the serial output pin), and `7` shift clocks shift out the remaining `7` bits (`8` clock cycles total)."
      },
      {
        id: "dl-s17-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Universal Shift Register 4:1 MUX Count",
        syllabusTopic: "Shift Register Hardware",
        question: "An `n`-bit bidirectional Universal Shift Register with Parallel Load uses `1` D flip-flop and `1` `4:1` MUX per bit stage. How many **`4:1` MUXes** are needed inside a `12`-bit Universal Shift Register?",
        answer: 12,
        explanation: "Every bit position needs `1` `4:1` MUX selecting `{Hold, Shift-R, Shift-L, Load}` -> `12` `4:1` MUXes."
      },
      {
        id: "dl-s17-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Registers · Twisted Ring vs Standard Ring States",
        syllabusTopic: "Ring vs Johnson",
        question: "With the exact same number of flip-flops `n = 4`, the ratio `(Modulus of Johnson Counter) / (Modulus of Ring Counter)` equals:",
        options: [
          "`1`",
          "`2` (`8 / 4 = 2`, true for every `n >= 2`!)",
          "`4`",
          "`n`"
        ],
        answer: 1,
        explanation: "Johnson has `2n` states and Ring has `n` states (`2n / n = 2`)."
      },
      {
        id: "dl-s17-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Registers · Unused States Difference `10`-Bit Counters",
        syllabusTopic: "Counter Utilization",
        question: "An `8`-bit **Ring counter** uses `8` of its `256` states, leaving `248` unused states. What is the difference `(unused states in 6-bit Ring Counter) - (unused states in 6-bit Johnson Counter)`?",
        answer: 6,
        explanation: "Difference = `(64 - 6) - (64 - 12) = 58 - 52 = 6` (`simply 2n - n = n = 6`!)."
      }
    ]
  },

  // =========================================================================
  // SET 18: Synchronous & Asynchronous (Ripple) Counters, Modulus & Frequency Division
  // =========================================================================
  {
    setIndex: 17,
    title: "Set 18: Synchronous & Asynchronous (Ripple) Counters, Modulus & Frequency Division",
    subtitle: "Covers Ripple (asynchronous) up/down counters (`Q` vs `Q'` clocking edge rules!), Mod-N asynchronous reset/truncate design, Synchronous counters, max clock frequency & duty cycles.",
    checklist: [
      "Negative-edge triggered FF: clocking `Q` -> **UP** counter; clocking `Q'` -> **DOWN** counter! Positive-edge FF reverses this (`Q` -> DOWN, `Q'` -> UP!)",
      "`n`-bit Ripple Counter worst-case `f_max <= 1 / (n * t_{pd, FF} + t_comb)`; Synchronous Counter `f_max <= 1 / (t_{pd, FF} + t_{comb})` (`independent of n`!)",
      "Cascading Mod-`M` and Mod-`N` counters yields total modulus `M * N`",
    ],
    traps: [
      "**Edge-Polarity Up/Down Rule**: On a **falling-edge (`N-edge`)** T flip-flop chain, feeding `Q` to next `CLK` makes an **UP** counter (`0->1` doesn't toggle next, `1->0` DOES toggle next!). On a **rising-edge (`P-edge`)** FF chain, feeding `Q` makes a **DOWN** counter!",
      "A Mod-`10` (BCD/Decade) counter built by clearing at `1010_2` (`NAND(Q_3, Q_1)`) enters `1010_2` briefly for nanoseconds before `CLR'` resets it to `0000` (transient glitch state) and has a `4`-FF binary count sequence.",
    ],
    questions: [
      {
        id: "dl-s18-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Counters · Ripple Up vs Down Clock Polarity",
        syllabusTopic: "Ripple Counter Polarity",
        question: "A `3`-bit asynchronous ripple counter uses **positive-edge-triggered** T flip-flops (`T = 1`) where `Q_0` connects directly to `CLK` of FF1, and `Q_1` connects directly to `CLK` of FF2. Starting at `000`, what counting direction does `(Q_2 Q_1 Q_0)` follow?",
        options: [
          "Up counter (`0, 1, 2, 3, ...`)",
          "**Down counter** (`0, 7, 6, 5, ...`)",
          "Gray counter",
          "Johnson counter"
        ],
        answer: 1,
        explanation: "Starting `000`: edge 1 sets `Q_0: 0 -> 1` (**rising edge!**), which immediately clocks `FF1` (`Q_1: 0 -> 1`, another rising edge!), clocking `FF2` (`Q_2: 0 -> 1`) -> jumping `000 -> 111 (7) -> 110 (6) -> ...` (Down counter!)."
      },
      {
        id: "dl-s18-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Ripple Counter Maximum Frequency",
        syllabusTopic: "Ripple Timing Limits",
        question: "A `5`-bit asynchronous ripple counter uses flip-flops each having propagation delay `t_{pd} = 20 ns`. Ignoring setup time, what is the **maximum safe clock frequency** (in `MHz`)?",
        answer: 10,
        explanation: "Worst-case cumulative ripple delay across `5` FFs is `5 * 20 = 100 ns`. `f_max = 1 / (100 ns) = 10 MHz`."
      },
      {
        id: "dl-s18-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Cascaded Modulus Multiplication",
        syllabusTopic: "Cascaded Counters",
        question: "A Mod-`6` counter (`Q_A` output) drives the clock input of a Mod-`10` counter, whose output drives a Mod-`5` counter. If a `600 kHz` clock enters the Mod-`6` counter, what output frequency (in **`kHz`**) emerges from the final Mod-`5` counter?",
        answer: 2,
        explanation: "Total modulus = `6 * 10 * 5 = 300`. Final output frequency = `600 kHz / 300 = 2 kHz`."
      },
      {
        id: "dl-s18-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Counters · Minimum Flip-Flops for Arbitrary Modulus",
        syllabusTopic: "Counter Modulus",
        question: "What is the minimum number of flip-flops required to construct a **Mod-`37`** synchronous binary counter?",
        options: [
          "`5`",
          "`6`",
          "`7`",
          "`37`"
        ],
        answer: 1,
        explanation: "`2^5 = 32 < 37 <= 64 = 2^6`, requiring `6` flip-flops."
      },
      {
        id: "dl-s18-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Decode Reset Mod-N Counter",
        syllabusTopic: "Truncated Ripple Counter",
        question: "A `4`-bit positive-up binary ripple counter (`Q_3 Q_2 Q_1 Q_0`) has an active-**LOW** asynchronous clear (`CLR'`) connected to `NAND(Q_3, Q_2)` (no other gates!). Starting from `0000`, what is the **modulus (`number of stable states 0..M-1`)** of this counter?",
        answer: 12,
        explanation: "The counter counts normally `0000 (0)` through `1011 (11)`. The instant it hits `1100_2 = 12` (`Q_3 = 1, Q_2 = 1`), `NAND(1, 1) = 0` asynchronously clears it back to `0000` — yielding exact `12` stable states (`Mod-12`)!"
      },
      {
        id: "dl-s18-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Counters · Synchronous vs Asynchronous Counter Tradeoffs",
        syllabusTopic: "Counter Comparison",
        question: "Comparing **Synchronous** binary counters against **Asynchronous (Ripple)** counters of equal bit-width `n >= 4`, which statements are **TRUE**?",
        options: [
          "Synchronous counters operate at much **higher max clock frequency** because all flip-flops share one common `CLK` without cumulative `n * t_{pd}` ripple",
          "Synchronous counters avoid transient false decoding spikes (`glitches`) caused by rippled intermediate bit transitions",
          "Asynchronous ripple counters need LESS combinational gating hardware (`just T = 1` per stage)",
          "In a synchronous counter, flip-flops update on sequentially staggered clocks (`FF1 waits for Q_0 edge`)"
        ],
        answer: [0, 1, 2],
        explanation: "In a synchronous counter, ALL FFs share the EXACT SAME clock line (Option D describes ripple counters!). Options A, B, C correctly summarize synchronous speed/glitch immunity vs ripple hardware simplicity."
      },
      {
        id: "dl-s18-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counters · Duty Cycle of Mod-3 Symmetrical vs Asymmetric",
        syllabusTopic: "Frequency Divider Duty Cycle",
        question: "A Mod-`5` counter cycles `(0 -> 1 -> 2 -> 3 -> 4 -> 0)` on rising clock edges, and output `Y = Q_2` (`1` ONLY on state `4`, i.e., `100_2`, `0` on `0..3`). What is the **duty cycle** (percentage HIGH time) of `Y`?",
        options: [
          "`50%`",
          "`20%`",
          "`40%`",
          "`25%`"
        ],
        answer: 1,
        explanation: "`Y` stays HIGH for `1` out of `5` full clock periods (`state 4`), giving a `1 / 5 = 20%` duty cycle (`1/5` HIGH, `4/5` LOW)."
      },
      {
        id: "dl-s18-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Synchronous Counter Maximum Clock Speed",
        syllabusTopic: "Synchronous Timing",
        question: "In an `8`-bit synchronous up-counter, each flip-flop has `t_{pd} = 15 ns`, the longest look-ahead `AND` steering chain has `t_{AND} = 10 ns`, and FF setup time is `t_{setup} = 5 ns`. What is the **minimum clock period `T_min`** (in `ns`)?",
        answer: 30,
        explanation: "Because `n = 8` doesn't multiply `t_{pd}` in synchronous counters, `T_min = t_{pd, FF} + t_{comb} + t_{setup} = 15 + 10 + 5 = 30 ns` (`f_max = 33.33 MHz`)."
      },
      {
        id: "dl-s18-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Counters · 74LS90 / Decade Counter Two-Stage Structure",
        syllabusTopic: "Decade Counter",
        question: "Standard `7490` TTL **Decade (Mod-10)** counter IC is internally split into which two independent ripple counters (allowing `Mod-2, Mod-5, or Mod-10` bi-quinary `50%` duty cycle)?",
        options: [
          "A Mod-`2` section + a Mod-`5` section",
          "A Mod-`3` section + a Mod-`3` section",
          "A Mod-`4` section + a Mod-`6` section",
          "Two Mod-`4` sections"
        ],
        answer: 0,
        explanation: "`7490` contains a `1`-bit `Mod-2` toggle stage and a `3`-bit `Mod-5` stage (`2 * 5 = 10`); feeding `Mod-5` into `Mod-2` yields a symmetric **`50%` duty cycle** divide-by-10 clock!"
      },
      {
        id: "dl-s18-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Synchronous Custom Sequence State Cycle",
        syllabusTopic: "Custom Synchronous Counter",
        question: "A synchronous `2`-bit counter uses JK flip-flops `(Q_1, Q_0)` with `J_1 = Q_0, K_1 = 1` and `J_0 = Q_1', K_0 = 1`, starting at `(0, 0)`. What is its **modulus** (`number of states in its main closed cycle`)?",
        answer: 3,
        explanation: "Trace `(Q_1, Q_0)`: `(0,0) -> (J_1=0, K_1=1 => 0; J_0=1, K_0=1 => 1)` = `(0, 1)`. From `(0,1)`: `(J_1=1, K_1=1 => 1; J_0=1, K_0=1 => 0)` = `(1, 0)`. From `(1,0)`: `(J_1=0, K_1=1 => 0; J_0=0, K_0=1 => 0)` = `(0, 0)`. Cycle `00 -> 01 -> 10 -> 00` has modulus `3` (`state 11 -> 00` cleanly too!)."
      },
      {
        id: "dl-s18-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counters · Synchronous Up/Down Enable Steering",
        syllabusTopic: "Up/Down Counter",
        question: "In a `3`-bit synchronous **Up/Down counter** (`M = 0` counts Up, `M = 1` counts Down) using T flip-flops `(Q_2, Q_1, Q_0)` with `T_0 = 1`, what must `T_1` equal?",
        options: [
          "`T_1 = M' Q_0 + M Q_0'` (`M XNOR Q_0`)",
          "`T_1 = M . Q_0`",
          "`T_1 = Q_0'`",
          "`T_1 = Q_2 XOR Q_0`"
        ],
        answer: 0,
        explanation: "Counting Up (`M = 0`) toggles `Q_1` when `Q_0 = 1` (`M' Q_0`); counting Down (`M = 1`) toggles `Q_1` when `Q_0 = 0` (`M Q_0'`), giving `T_1 = M' Q_0 + M Q_0'`."
      },
      {
        id: "dl-s18-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Presettable Counter Cycle Modulus",
        syllabusTopic: "Presettable Load Counter",
        question: "A `4`-bit synchronous binary **UP counter** (`counts 0..15`) asserts synchronous `LOAD` when terminal count `TC = (Q == 15)`, loading value `9` (`1001_2`) on the next rising clock edge (`so after 15 comes 9`). How many states belong to the main count cycle (`9 -> 10 -> ... -> 15 -> 9`)?",
        answer: 7,
        explanation: "Synchronous load at state `15` loads `9`, cycling `9, 10, 11, 12, 13, 14, 15` (`15 - 9 + 1 = 7` states -> Mod-7 counter with zero transient glitches!)."
      },
      {
        id: "dl-s18-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Counters · Synchronous Carry Look-Ahead Toggles",
        syllabusTopic: "Synchronous Counter Equations",
        question: "In a `4`-bit synchronous binary up-counter (`T` flip-flops `Q_3 Q_2 Q_1 Q_0`), what Boolean expression feeds toggle input **`T_3`** (`MSB`)?",
        options: [
          "`T_3 = Q_2 + Q_1 + Q_0`",
          "`T_3 = Q_2 . Q_1 . Q_0`",
          "`T_3 = Q_2'`",
          "`T_3 = 1`"
        ],
        answer: 1,
        explanation: "Bit `k` toggles in binary counting ONLY when ALL lower bits `0..(k-1)` are simultaneously `1`, so `T_3 = Q_2 . Q_1 . Q_0`."
      },
      {
        id: "dl-s18-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Counter State After `N` Pulses (Modulo Arithmetic)",
        syllabusTopic: "Counter Wrap-Around",
        question: "A `4`-bit binary **DOWN counter** starts at `0011_2` (`3`). After `23` falling clock pulses (`decrementing by 1 mod 16 each pulse`), what decimal count `(0..15)` sits in the counter?",
        answer: 12,
        explanation: "`(3 - 23) mod 16 = (-20) mod 16 = (-20 + 32) mod 16 = 12` (`1100_2`)."
      },
      {
        id: "dl-s18-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Counters · Asynchronous Clear Glitch & Mod-N Rules",
        syllabusTopic: "Asynchronous vs Synchronous Reset",
        question: "Which statements regarding **Mod-N counters** (`e.g. Mod-10`) are **TRUE**?",
        options: [
          "In a `4`-bit ripple Mod-10 counter cleared asynchronously via `NAND(Q_3, Q_1)`, state `1010_2` (`10`) actually occurs very briefly as a transient state",
          "With a **synchronous reset**, clearing on state `1001_2` (`9`) avoids ANY transient glitch state `1010_2` cleanly",
          "Every `n`-bit Mod-`N` binary counter (`N < 2^n`) always has `2^n - N` unused states",
          "Cascading a Mod-`4` counter and a Mod-`6` counter produces a Mod-`10` counter"
        ],
        answer: [0, 1, 2],
        explanation: "Cascading divides frequencies **multiplicatively**: `4 * 6 = Mod-24` (NOT `4 + 6 = 10`!). Options A, B, C are exact."
      },
      {
        id: "dl-s18-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Ripple Counter Output Transitions Count",
        syllabusTopic: "Edge Counting",
        question: "A `4`-bit binary up-counter cycles once completely from `0000` through `1111` back to `0000` (`16` clock pulses). How many total flip-flop **`0 -> 1` (or any) toggles** occur across `Q_3` ONLY during these `16` pulses (`state 7->8` and `15->0`)?",
        answer: 2,
        explanation: "`Q_3` toggles `0 -> 1` at `7 -> 8` and `1 -> 0` at `15 -> 0`, giving `2` total toggles (`16 / 8 = 2`, while `Q_0` toggles `16` times!)."
      },
      {
        id: "dl-s18-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Counters · Designing Mod-6 Using Mod-2 and Mod-3",
        syllabusTopic: "Frequency Division",
        question: "To obtain a `50%` **duty cycle** `1 MHz` square wave from a `6 MHz` input clock using counters, which cascade order (`last stage = Mod-2`) guarantees a clean `50%` duty cycle?",
        options: [
          "Mod-`2` stage first, followed by Mod-`3` stage",
          "**Mod-`3` stage first, followed by Mod-`2` (`T=1`) toggle stage last**",
          "One Mod-`6` ring counter",
          "A Mod-`4` followed by Mod-`2`"
        ],
        answer: 1,
        explanation: "Putting the `divide-by-2` toggle stage LAST (`6 MHz / 3 = 2 MHz -> /2 = 1 MHz`) guarantees `1` cycle HIGH and `1` cycle LOW = exact **`50%` duty cycle**!"
      },
      {
        id: "dl-s18-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Flip-Flop Transitions Energy Consumption",
        syllabusTopic: "Counter Power",
        question: "In one complete `0..7 -> 0` cycle (`8` clock edges) of a `3`-bit **binary up-counter** `(Q_2, Q_1, Q_0)`, compute the total number of individual bit toggles (`sum of toggles across Q_0, Q_1, Q_2`: `8 + 4 + 2`).",
        answer: 14,
        explanation: "`Q_0` toggles every clock (`8`), `Q_1` every `2` clocks (`4`), `Q_2` every `4` clocks (`2`). Total toggles = `8 + 4 + 2 = 14` (`vs ONLY 8 toggles in a 3-bit Gray-code counter!`)."
      },
      {
        id: "dl-s18-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Counters · Synchronous vs Ripple Delay Formula",
        syllabusTopic: "Clock Speed Comparison",
        question: "As bit-width `n` grows from `4` to `32` (`holding per-gate delay constant`), how does the maximum clock frequency of a simple **Ripple Counter** scale relative to `n`?",
        options: [
          "Constant `O(1)` independent of `n`",
          "Decreases inversely as `O(1 / n)` (`since T_min scales linearly as n * t_{pd}`)",
          "Increases linearly as `O(n)`",
          "Decreases exponentially as `O(2^(-n))`"
        ],
        answer: 1,
        explanation: "Ripple carry/toggle delay grows linearly `n * t_{pd}`, so `f_max = 1 / (n * t_{pd})` drops as `O(1 / n)`."
      },
      {
        id: "dl-s18-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counters · Mod-`10` Decade Counter Output After `137` Clocks",
        syllabusTopic: "Decade Counting",
        question: "A BCD Decade Counter (`0..9` wrapping back to `0`) starts at state `5`. What decimal digit is displayed after **`137`** clock pulses?",
        answer: 2,
        explanation: "`(5 + 137) mod 10 = 142 mod 10 = 2`."
      }
    ]
  },

  // =========================================================================
  // SET 19: Finite State Machines (Mealy vs Moore), State Reduction & Timing
  // =========================================================================
  {
    setIndex: 18,
    title: "Set 19: Finite State Machines (Mealy vs Moore), State Reduction & Timing (Setup/Hold/Skew)",
    subtitle: "Covers Mealy vs Moore FSM architectures & state counts, sequence detectors (`1011` overlapping vs non-overlapping), state minimization, and static timing constraints (`setup`, `hold`, `clock skew`).",
    checklist: [
      "Moore output depends ONLY on `Current State`; Mealy output depends on `Current State + Current Input`",
      "Sequence detector for length-`k` pattern: Mealy uses `k` states (min); Moore uses `(k + 1)` states!",
      "Setup constraint: `T_clk + t_skew >= t_{c-q, max} + t_{comb, max} + t_setup`; Hold constraint: `t_{c-q, min} + t_{comb, min} >= t_hold + t_skew`",
    ],
    traps: [
      "**Positive Clock Skew (`CLK_capture` arrives LATER than `CLK_launch`) HELPS Setup time (`adds +t_skew` to `T_clk`!), yet HURTS Hold time (`requires +t_skew` on min delay!)**!",
      "A **Hold Time Violation** CANNOT be fixed by slowing down the clock (`increasing T_clk`) because hold time depends solely on the SAME clock edge race (`t_{c-q, min} + t_{comb, min} >= t_hold + t_skew`)!",
    ],
    questions: [
      {
        id: "dl-s19-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE FSM · Mealy vs Moore Fundamental Difference",
        syllabusTopic: "Mealy vs Moore FSM",
        question: "What is the defining structural difference between a **Moore** finite state machine and a **Mealy** finite state machine?",
        options: [
          "Moore machines have no flip-flops; Mealy machines do",
          "Moore outputs depend **strictly on Present State** (always synchronous with clock transitions), whereas Mealy outputs depend on **BOTH Present State AND Current Inputs**",
          "Mealy machines always require MORE states than equivalent Moore machines",
          "Moore machines can react asynchronously within the same clock cycle before any clock edge"
        ],
        answer: 1,
        explanation: "Moore output is a pure function of state (`sync glitch-free`), while Mealy output depends on `(State, Input)` allowing earlier output reaction with fewer states."
      },
      {
        id: "dl-s19-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Maximum Clock Frequency From Setup Constraint",
        syllabusTopic: "Setup Time Timing",
        question: "Between two positive-edge D flip-flops (`FF1 -> Combinational Logic -> FF2`) with **zero clock skew**: `t_{c-q, max} = 3 ns`, `t_{comb, max} = 11 ns`, `t_{setup} = 2 ns`, `t_{hold} = 1 ns`. What is the **maximum clock frequency `f_max`** (in **`MHz`**)?",
        answer: 62.5,
        explanation: "Minimum clock period `T_min = t_{c-q, max} + t_{comb, max} + t_{setup} = 3 + 11 + 2 = 16 ns`. `f_max = 1 / (16 ns) = 1000 / 16 = 62.5 MHz` (`valid range 62.5`)."
      },
      {
        id: "dl-s19-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · Minimum States Sequence Detector `1101` Moore",
        syllabusTopic: "Sequence Detectors",
        question: "What is the **minimum number of states** required in a **Moore** FSM to detect the `4`-bit serial binary pattern **`1101`** (overlapping allowed)?",
        answer: 5,
        explanation: "To detect a `4`-bit pattern in a **Moore** machine (`0, 1, 11, 110, 1101`), you need `k + 1 = 5` states (`whereas a Mealy detector uses only 4 states!`)."
      },
      {
        id: "dl-s19-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Timing · Hold Violation Independence of Clock Frequency",
        syllabusTopic: "Hold Time Analysis",
        question: "Post-silicon timing analysis reveals a **HOLD time violation** on a register-to-register path (`t_{c-q, min} + t_{comb, min} < t_hold + t_skew`). Can lowering the clock frequency (`increasing clock period T_clk`) fix a hold violation?",
        options: [
          "Yes, doubling `T_clk` always fixes hold violations",
          "**No** — hold time equations contain `0` dependence on `T_clk`; you must add combinational buffer delay (`increase t_{comb, min}`) or reduce clock skew",
          "Yes, by decreasing `t_{setup}`",
          "Only if using active-low reset"
        ],
        answer: 1,
        explanation: "Hold checks compare data from the NEW launch against the SAME clock edge's capture (`t_{c-q,min} + t_{comb,min} >= t_hold + t_skew`), completely independent of `T_clk`!"
      },
      {
        id: "dl-s19-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Positive Clock Skew Setup Constraint",
        syllabusTopic: "Clock Skew Timing",
        question: "In a `FF1 -> Comb -> FF2` path: `t_{c-q} = 4 ns`, `t_{comb, max} = 15 ns`, `t_{setup} = 3 ns`, and positive clock skew (`FF2 clock arrives 2 ns AFTER FF1 clock`: `t_skew = +2 ns`). What is the **minimum allowable clock period `T_min`** (in `ns`)?",
        answer: 20,
        explanation: "`T_min = t_{c-q} + t_{comb, max} + t_setup - t_skew = 4 + 15 + 3 - 2 = 20 ns` (positive skew gives FF2 extra time before capture edge!)."
      },
      {
        id: "dl-s19-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE FSM · FSM State Equivalence & Reduction Rules",
        syllabusTopic: "State Minimization",
        question: "Two states `S_i` and `S_j` in a deterministic Finite State Machine are **equivalent (`redundant`, mergeable)** if and only if:",
        options: [
          "For every single possible input `x`, `S_i` and `S_j` produce the **EXACT same output**",
          "For every input `x`, their next states `(delta(S_i, x), delta(S_j, x))` are themselves identical or equivalent",
          "They share identical incoming transitions from other states",
          "Merging equivalent states preserves the exact input-output behavior of the FSM while potentially reducing the flip-flop count"
        ],
        answer: [0, 1, 3],
        explanation: "State equivalence requires matching outputs and equivalent successor states across all inputs (`same incoming transitions is NOT required`). Partitioning or implication charts minimize state counts cleanly."
      },
      {
        id: "dl-s19-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE FSM · Mealy Sequence Detector State Count",
        syllabusTopic: "Mealy Sequence Detector",
        question: "How many states are minimally needed for a **Mealy** machine detecting overlapping sequences ending in `101`?",
        options: [
          "`2`",
          "`3` (`Idle, saw '1', saw '10'`)",
          "`4`",
          "`6`"
        ],
        answer: 1,
        explanation: "A `k`-bit Mealy detector emits `1` ON the final transition edge itself (`saw 10 + input 1 -> out=1, go to state 'saw 1'`), requiring only `k = 3` states."
      },
      {
        id: "dl-s19-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · Divisibility by 5 Binary Stream FSM States",
        syllabusTopic: "Modulo FSM Design",
        question: "A serial FSM reads a binary number MSB-first (`1` bit per clock) and outputs `1` (Moore) iff the number seen so far is **divisible by `7`**. What is the **minimum number of states** required?",
        answer: 7,
        explanation: "The machine must track the current remainder modulo `7` (`0, 1, 2, 3, 4, 5, 6`), which requires `7` distinguishable states (`next_rem = (2 * rem + bit) mod 7`)."
      },
      {
        id: "dl-s19-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Timing · Hold Margin With Positive Clock Skew",
        syllabusTopic: "Hold Margin + Skew",
        question: "For `FF1 -> Comb -> FF2` with `t_{c-q, min} = 2 ns`, `t_{hold} = 3 ns`, and positive clock skew `t_{skew} = +2 ns` (`FF2` clocked `2 ns` after `FF1`), what is the **minimum combinational delay `t_{comb, min}`** required to prevent hold violations?",
        options: [
          "`1 ns`",
          "**`3 ns`** (`since 2 + t_{comb, min} >= 3 + 2 = 5 => t_{comb, min} >= 3`)",
          "`0 ns`",
          "`7 ns`"
        ],
        answer: 1,
        explanation: "`t_{c-q, min} + t_{comb, min} >= t_{hold} + t_{skew} => 2 + t_{comb, min} >= 3 + 2 => t_{comb, min} >= 3 ns`."
      },
      {
        id: "dl-s19-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · One-Hot Encoding Flip-Flop Count",
        syllabusTopic: "State Assignment",
        question: "An FSM has `11` states. Compare the flip-flop count under **One-Hot Encoding** (`N_onehot`) vs minimal **Binary Encoding** (`N_bin`). Compute `N_onehot - N_bin`.",
        answer: 7,
        explanation: "One-hot assigns `1` flip-flop per state (`11` FFs). Binary needs `ceil(log2 11) = 4` FFs (`2^4 = 16 >= 11`). Difference = `11 - 4 = 7`."
      },
      {
        id: "dl-s19-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE FSM · Mealy Async Input Glitch Risk",
        syllabusTopic: "Mealy Glitching",
        question: "Why can an un-registered **Mealy** machine output show glitches mid-clock-cycle when an external input switches asynchronously before the rising clock edge?",
        options: [
          "Because Mealy outputs feed back to the clock pin",
          "Because Mealy outputs have a direct **combinational path** from external inputs to outputs without waiting for the flip-flop edge",
          "Because Mealy flip-flops are level-triggered",
          "Because Moore machines use fewer gates"
        ],
        answer: 1,
        explanation: "Since `Y_mealy = f(State, Input)`, input transitions propagate immediately through the output combinational logic during the clock cycle."
      },
      {
        id: "dl-s19-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · Overlapping vs Non-Overlapping Triggers",
        syllabusTopic: "Sequence Detection",
        question: "Feed the `9`-bit stream `101010101` into a Mealy **`101` sequence detector**. How many times does output `Z = 1` fire under **(a) overlapping** detection vs **(b) non-overlapping** detection (`resets to Idle after match`)? Enter `(overlapping + non-overlapping)`.",
        answer: 6,
        explanation: "In `101010101` (`length 9`): overlapping `101` matches end at indices `2, 4, 6, 8` (`4` detections: `[0..2], [2..4], [4..6], [6..8]`). Non-overlapping matches consume `[0..2]` (`reset`), then `[3..5]` is `010` no -> `[4..6]` is `101` (`reset`), then `[7..8]` only `2` bits -> `2` detections! Total = `4 + 2 = 6`."
      },
      {
        id: "dl-s19-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Timing · Negative Clock Skew Effect",
        syllabusTopic: "Negative Skew",
        question: "When clock arrives at capturing `FF2` **BEFORE** launching `FF1` (**negative clock skew**, `t_skew < 0`), how does that affect Setup and Hold constraints on `FF1 -> FF2`?",
        options: [
          "Improves Setup margin and hurts Hold margin",
          "**Hurts (tightens) Setup margin** (`shorter effective T_clk`), while **helping Hold margin** (`easier to satisfy hold`)",
          "Hurts BOTH Setup and Hold equally",
          "Has zero effect on either constraint"
        ],
        answer: 1,
        explanation: "Early capture clock (`t_{cap} < t_{launch}`) gives data LESS time to arrive before capture (`hurts setup`) and MORE margin against next-launch overwrite (`helps hold`)."
      },
      {
        id: "dl-s19-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · Moore Timing Delay Latency Cycles",
        syllabusTopic: "Mealy vs Moore Delay",
        question: "Suppose an input bit pattern completes during cycle `3 -> 4`, so a **Mealy** detector asserts `Z = 1` combinationally during cycle `3 -> 4` (before rising edge `#4`), whereas a **Moore** detector transitions into its `Accept` state (`Z_Moore = 1`) ON rising edge `#4`. By how many clock cycles (`0` or `1`) is the Moore output delayed relative to the Mealy output?",
        answer: 1,
        explanation: "Mealy outputs `Z = 1` combinationally immediately when the final input bit arrives (1 clock cycle earlier than Moore, which asserts `Z = 1` only after clocking into the `Accept` state)."
      },
      {
        id: "dl-s19-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Timing · Pipelining Timing & Skew Constraints",
        syllabusTopic: "Static Timing Analysis",
        question: "Which statements in **Static Timing Analysis (STA)** are **TRUE**?",
        options: [
          "Worst-case **Setup** checks always use **maximum** logic delays (`t_{c-q, max} + t_{comb, max}`) and worst negative skew",
          "Worst-case **Hold** checks always use **minimum** contamination delays (`t_{c-q, min} + t_{comb, min}`)",
          "Inserting a pipeline register (`splitting comb delay D into D/2 + D/2`) roughly **doubles** maximum clock frequency",
          "Increasing `t_{hold}` allows faster clock frequencies (`higher f_max`)"
        ],
        answer: [0, 1, 2],
        explanation: "Setup uses max delays (`governs T_min`), Hold uses min delays (`contamination`), pipelining halves critical path delay raising `f_max`. Large `t_{hold}` threatens hold failure without improving `f_max`."
      },
      {
        id: "dl-s19-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE FSM · Two-FF Synchronizer MTBF / Stages",
        syllabusTopic: "CDC Synchronizer",
        question: "When crossing an asynchronous signal between unrelated clock domains, a standard **`2`-stage D flip-flop synchronizer** delays the signal cleanly by how many destination clock edges in the best case (`no metastability delay beyond 1 cycle`)?",
        answer: 2,
        explanation: "A `2`-FF synchronizer introduces `2` destination clock cycles of synchronization latency while letting metastability resolve across an entire clock period before FF2 captures."
      },
      {
        id: "dl-s19-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE FSM · Synchronous vs Asynchronous FSM Types",
        syllabusTopic: "FSM Design",
        question: "In an **Asynchronous (unclocked) Sequential Circuit**, what causes a **Critical Race**?",
        options: [
          "Only `1` state variable changes at a time",
          "`>= 2` state variables change simultaneously due to an input change, AND the **final steady state reached depends on which variable flips fastest**",
          "Clock skew exceeds `1 ns`",
          "Too many D flip-flops are used"
        ],
        answer: 1,
        explanation: "Critical races happen in unclocked feedback circuits when >=2 bits must change concurrently and different propagation speeds land the circuit in DIFFERENT final states (avoided via single-bit Gray state assignment!)."
      },
      {
        id: "dl-s19-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Direct Flip-Flop Shift Setup/Hold Self-Loop",
        syllabusTopic: "Shift Register Timing",
        question: "Two D flip-flops are wired in a direct shift chain (`Q_1 -> D_2` with ZERO intermediate gates, zero clock skew). Parameters: `t_{c-q, min} = 2 ns`, `t_{c-q, max} = 4 ns`, `t_{setup} = 2 ns`, `t_{hold} = 1 ns`. Does this direct connection violate hold (`0` for NO violation, `1` for YES)?",
        answer: 0,
        explanation: "`t_{c-q, min} + 0 = 2 ns >= t_{hold} = 1 ns`. Since `2 >= 1` (`1 ns` positive hold slack!), NO hold violation occurs (`answer = 0`)."
      },
      {
        id: "dl-s19-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE FSM · Implication Table State Equivalence",
        syllabusTopic: "State Reduction",
        question: "After reducing a `7`-state FSM using an Implication Table down to `4` equivalence classes `{A}, {B, D}, {C, E, F}, {G}`, how many flip-flops are saved by state reduction (`binary encoding`)?",
        options: [
          "`0` flip-flops saved",
          "`1` flip-flop saved (`from 3 FFs down to 2 FFs`)",
          "`2` flip-flops saved",
          "`3` flip-flops saved"
        ],
        answer: 1,
        explanation: "`7` states need `ceil(log2 7) = 3` flip-flops, whereas `4` reduced states need `ceil(log2 4) = 2` flip-flops — saving `1` flip-flop (and simplifying next-state logic!)."
      },
      {
        id: "dl-s19-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Timing · Clock Jitter & Setup Penalty",
        syllabusTopic: "Clock Uncertainty",
        question: "For `FF1 -> Comb -> FF2`: `t_{c-q} = 3 ns`, `t_{comb} = 12 ns`, `t_{setup} = 2 ns`, `t_{skew} = 0`, and peak-to-peak **cycle-to-cycle clock jitter** reduces the available period by `1 ns` (`subtract 1 ns uncertainty`). What is the minimum nominal clock period `T_min` (in `ns`)?",
        answer: 18,
        explanation: "`T_min = t_{c-q} + t_{comb} + t_{setup} + t_{jitter} = 3 + 12 + 2 + 1 = 18 ns` (`T - jitter >= 17 => T >= 18 ns`)."
      }
    ]
  },

  // =========================================================================
  // SET 20: Full Digital Logic GATE Mock Test (All 6 Modules)
  // =========================================================================
  {
    setIndex: 19,
    title: "Set 20: Full Digital Logic GATE Mock Test (All 6 Modules)",
    subtitle: "Comprehensive 20-question GATE-level capstone covering Number Systems, 2's Complement & IEEE 754, K-Maps & PIs/EPIs, Universal NAND/NOR, Adders, MUX/Decoders, PLAs, Flip-Flops, Counters, FSMs & Timing.",
    checklist: [
      "Complete mastery of GATE Subject 2 Modules 1–6 (Digital Logic)",
      "Zero errors on base equations, 2's complement overflow, K-map wraps & NAND synthesis",
      "Clean state-machine, counter modulus, shift-register & static timing calculations",
    ],
    traps: [
      "Re-verify edge-triggering (`rising vs falling`), `Q` vs `Q'` clock feeds in ripple counters, active-HIGH vs active-LOW decoder outputs, and clock skew sign (`positive skew helps setup, hurts hold`) before locking final answers!",
      "In GATE NAT questions, check whether fractional answers are requested rounded (`e.g. 62.5`) or multiplied by a scaling integer.",
    ],
    questions: [
      {
        id: "dl-s20-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mock · Unknown Radix Solve",
        syllabusTopic: "Number Systems",
        question: "If `(121)_r = (36)_10` (`decimal 36`), what is the positive integer radix `r`?",
        answer: 5,
        explanation: "`r^2 + 2r + 1 = (r + 1)^2 = 36 => r + 1 = 6 => r = 5` (`(121)_5 = 25 + 10 + 1 = 36`)."
      },
      {
        id: "dl-s20-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Odd-Input XNOR Equivalence",
        syllabusTopic: "Logic Gates",
        question: "Consider the `5`-variable function `F = (((A XNOR B) XNOR C) XNOR D) XNOR E` (`4` cascaded 2-input XNOR gates). Which expression equals `F`?",
        options: [
          "`~(A XOR B XOR C XOR D XOR E)`",
          "**`A XOR B XOR C XOR D XOR E`** (`since 5 is ODD, odd-arity XNOR == XOR!`)",
          "`A . B . C . D . E`",
          "`0` identically"
        ],
        answer: 1,
        explanation: "`4` XNOR inversions (`even` number of negations!) cancel out completely, making `5`-input cascaded XNOR identically equal to `5`-input XOR."
      },
      {
        id: "dl-s20-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · IEEE 754 Single Precision Value",
        syllabusTopic: "Signed & Floating Point",
        question: "What decimal integer is represented by IEEE 754 32-bit float word `0xC0C00000`?",
        answer: -6,
        explanation: "`0xC0C00000 = 1 10000001 10000...`: Sign `1` (`-`), Exp = `129` (`true exp = 129 - 127 = 2`), Mantissa `1.1_2 = 1.5`. Value = `-1.5 * 2^2 = -6`."
      },
      {
        id: "dl-s20-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · 4-Var K-Map Cyclic Minimal SOP",
        syllabusTopic: "K-Map Minimization",
        question: "What is the minimal SOP of `F(A, B, C, D) = Sigma m(0, 2, 5, 7, 8, 10, 13, 15)`?",
        options: [
          "`B' D' + B D` (`B XNOR D`)",
          "`A' D + A D'`",
          "`B D' + B' D` (`B XOR D`)",
          "`C' D' + C D`"
        ],
        answer: 0,
        explanation: "`{0, 2, 8, 10}` gives quad `B' D'`, and `{5, 7, 13, 15}` gives quad `B D`. Together `F = B' D' + B D`."
      },
      {
        id: "dl-s20-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Essential Prime Implicants Count",
        syllabusTopic: "Prime Implicants & EPIs",
        question: "For `F(A, B, C) = Sigma m(0, 1, 2, 5, 6, 7)`, how many **Essential Prime Implicants** exist?",
        answer: 0,
        explanation: "`{0,1,2,5,6,7}` forms a symmetric `6`-cycle of `6` pairs where every care minterm belongs to `2` PIs — giving `0` Essential Prime Implicants."
      },
      {
        id: "dl-s20-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock · Comprehensive Gate & PLD Truths",
        syllabusTopic: "Universal Gates & PLDs",
        question: "Which Digital Logic facts are **TRUE**?",
        options: [
          "Minimum `2`-input **NAND** gates for Full Adder is `9`",
          "Minimum `2`-input **NOR** gates for `A XOR B` is `5`",
          "A **PLA** has programmable `AND` and programmable `OR` arrays",
          "`PROM` has programmable `AND` and fixed `OR` arrays"
        ],
        answer: [0, 1, 2],
        explanation: "A `PROM` has a **FIXED** `AND` array (decoder) and programmable `OR` array (`PAL` is the one with programmable `AND` + fixed `OR`). Options A, B, C are exact."
      },
      {
        id: "dl-s20-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · 4:1 MUX Synthesis Identification",
        syllabusTopic: "Multiplexers",
        question: "A `4:1` MUX has selects `(S_1, S_0) = (A, B)` (`A` MSB) and data inputs `I_0 = 0, I_1 = C, I_2 = C', I_3 = 1`. What minterms `Sigma m(...)` does output `Y(A, B, C)` implement?",
        options: [
          "`Sigma m(2, 5, 6, 7)`",
          "`Sigma m(3, 4, 6, 7)`",
          "`Sigma m(1, 4, 6, 7)`",
          "`Sigma m(3, 5, 6, 7)`"
        ],
        answer: 1,
        explanation: "`AB=00`: `0` (none); `AB=01`: `C` (`011 = 3`); `AB=10`: `C'` (`100 = 4`); `AB=11`: `1` (`110=6, 111=7`). Minterms = `{3, 4, 6, 7}`."
      },
      {
        id: "dl-s20-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Cascaded Decoders Total IC Count",
        syllabusTopic: "Decoders",
        question: "Using ONLY **`2:4` decoders** with an Enable input (zero extra gates), how many `2:4` decoders are needed to build a **`6:64` decoder** (`3` stages: `1` root -> `4` mid -> `16` leaf)?",
        answer: 21,
        explanation: "`1` (top 2 bits) + `4` (middle 2 bits) + `16` (bottom 2 bits) = `21` `2:4` decoders total."
      },
      {
        id: "dl-s20-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Full Subtractor Borrow Boolean Check",
        syllabusTopic: "Arithmetic Circuits",
        question: "For a `1`-bit Full Subtractor (`A - B - B_in`), when `(A, B, B_in) = (0, 1, 1)`, what are `(Difference D, Borrow-out B_out)`?",
        options: [
          "`D = 0, B_out = 1`",
          "`D = 1, B_out = 1`",
          "`D = 0, B_out = 0`",
          "`D = 1, B_out = 0`"
        ],
        answer: 0,
        explanation: "`0 - 1 - 1 = -2 = (-1)*2 + 0`, so `Borrow-out = 1` and `Difference = 0` (`A^B^B_in = 0^1^1 = 0`)."
      },
      {
        id: "dl-s20-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Ripple Counter Async Clear Modulus",
        syllabusTopic: "Modulus Counters",
        question: "A `4`-bit positive binary UP counter (`Q_3 Q_2 Q_1 Q_0`) resets asynchronously to `0000` the instant `(Q_3, Q_2, Q_1, Q_0) == 1001_2` (`NAND(Q_3, Q_2', Q_1', Q_0)`). What is the **modulus** (`number of stable states 0..M-1`)?",
        answer: 9,
        explanation: "It counts stably through `0, 1, ..., 8` (`9` states) and resets immediately on reaching `9` (`1001_2`), forming a **Mod-9** counter."
      },
      {
        id: "dl-s20-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · Flip-Flop Characteristic Trace",
        syllabusTopic: "Flip-Flop Conversions",
        question: "A positive-edge D flip-flop has its input driven by `D = J Q' + K' Q`. This converts the D flip-flop into:",
        options: [
          "An `SR` flip-flop",
          "A **`JK`** flip-flop",
          "A `T` flip-flop",
          "A transparent latch"
        ],
        answer: 1,
        explanation: "`Q^+ = D = J Q' + K' Q` is the exact characteristic equation of a **JK flip-flop**."
      },
      {
        id: "dl-s20-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Johnson Counter Clock Division Frequency",
        syllabusTopic: "Johnson Counter",
        question: "A `10`-bit **Johnson Counter** is clocked by a `100 MHz` square wave. What is the output frequency (in **`MHz`**) at any flip-flop `Q_i`?",
        answer: 5,
        explanation: "Modulus of `n`-bit Johnson counter is `2n = 2 * 10 = 20`. Output frequency = `100 / 20 = 5 MHz`."
      },
      {
        id: "dl-s20-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Setup vs Hold Time Violation Cause",
        syllabusTopic: "Static Timing",
        question: "Which timing failure is **ONLY** fixable by reducing logic delay, inserting pipeline registers, or slowing down the clock (`increasing T_clk`)?",
        options: [
          "Hold violation",
          "**Setup violation**",
          "Race-around in D flip-flop",
          "Power-on reset floating input"
        ],
        answer: 1,
        explanation: "Setup violation occurs when combinational path is too slow for `T_clk` (`t_{c-q} + t_{comb} + t_{setup} > T_clk + t_{skew}`), directly solved by slowing the clock or pipelining."
      },
      {
        id: "dl-s20-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Setup/Skew Maximum Clock Frequency",
        syllabusTopic: "Timing & Clock Skew",
        question: "Two D flip-flops are connected with `t_{c-q, max} = 2 ns`, `t_{comb, max} = 7 ns`, `t_{setup} = 2 ns`, and negative clock skew `t_{skew} = -1 ns` (`capture arrives 1 ns BEFORE launch`). What is the **minimum allowable clock period `T_min`** (in `ns`)?",
        answer: 12,
        explanation: "`T_min = t_{c-q} + t_{comb} + t_{setup} - t_{skew} = 2 + 7 + 2 - (-1) = 12 ns`."
      },
      {
        id: "dl-s20-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock · Binary Codes & Arithmetic Overflow Synthesis",
        syllabusTopic: "Binary Arithmetic & Codes",
        question: "Which statements are **TRUE**?",
        options: [
          "Converting `1011_2` (`11`) to Gray code gives `1110_2`",
          "In 2's complement, `-128` in `8` bits has bit pattern `1000 0000`",
          "Adding `0111` (`+7`) and `0001` (`+1`) in `4`-bit signed 2's complement causes signed overflow",
          "In `8`-bit 1's complement, `-128` can be represented cleanly"
        ],
        answer: [0, 1, 2],
        explanation: "Gray of `1011`: `1`, `1^0=1`, `0^1=1`, `1^1=0` -> `1110`; `8`-bit 2's complement minimum `-128` is `1000 0000`; `7 + 1 = 8 > +7` overflows `4`-bit 2's complement. `8`-bit **1's complement** minimum is **`-127`** (cannot store `-128`!)."
      },
      {
        id: "dl-s20-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Self-Dual 4-Var Function Count",
        syllabusTopic: "Boolean Algebra",
        question: "How many distinct **self-dual Boolean functions** exist over `n = 2` variables `f(A, B)`?",
        answer: 4,
        explanation: "Formula is `2^(2^(n - 1)) = 2^(2^1) = 2^2 = 4` (`A`, `A'`, `B`, `B'`)."
      },
      {
        id: "dl-s20-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · Moore vs Mealy Pattern Detector States",
        syllabusTopic: "FSM Design",
        question: "To detect a `5`-bit sequence `10110` (overlapping) in a serial bitstream, what are the minimum numbers of states for **Mealy** and **Moore** machines respectively?",
        options: [
          "Mealy `5`, Moore `6`",
          "Mealy `6`, Moore `5`",
          "Mealy `4`, Moore `5`",
          "Mealy `5`, Moore `5`"
        ],
        answer: 0,
        explanation: "For non-repeating/general `k`-bit detection, minimal Mealy uses `k = 5` states and minimal Moore uses `k + 1 = 6` states (`0, 1, 10, 101, 1011, 10110`)."
      },
      {
        id: "dl-s20-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Shift Register Serial-to-Parallel Latency",
        syllabusTopic: "Shift Registers",
        question: "A `12`-bit **PIPO** register needs `1` clock to load `12` bits, whereas a `12`-bit **SISO** (`initially empty`) needs `12` shifts to load + `11` shifts to empty (`23` pulses total). What is `(SISO_total - PIPO_load)` in clock cycles?",
        answer: 22,
        explanation: "`23 - 1 = 22` clock cycles difference."
      },
      {
        id: "dl-s20-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · PLA vs ROM Multiplier Implementation",
        syllabusTopic: "Memory / PLDs",
        question: "Which memory/PLD size is required to implement a combinational **`3-bit x 3-bit` unsigned multiplier** using a single ROM lookup table?",
        options: [
          "`8 x 6` bits",
          "`64 x 6` bits (`384` bits total)",
          "`64 x 3` bits",
          "`512 x 6` bits"
        ],
        answer: 1,
        explanation: "`3 + 3 = 6` address bits (`2^6 = 64` words) and `3 + 3 = 6` product output bits -> `64 x 6` bits (`384` bits)."
      },
      {
        id: "dl-s20-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Final Combined Sequential & Arithmetic Trace",
        syllabusTopic: "Sequential State Counting",
        question: "A synchronous `3`-bit counter (`Q_2, Q_1, Q_0`) counts through all `8` states in **Gray code sequence** (`000 -> 001 -> 011 -> 010 -> 110 -> 111 -> 101 -> 100 -> 000`). Starting at `000`, what is the unsigned decimal value of `(Q_2 Q_1 Q_0)_2` after **`5`** rising clock edges?",
        answer: 7,
        explanation: "`000 (0)` -> `001 (1)` -> `011 (2)` -> `010 (3)` -> `110 (4)` -> **`111 (5)`**. Unsigned `111_2 = 7`."
      }
    ]
  }
];
