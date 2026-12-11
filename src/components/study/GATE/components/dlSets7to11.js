// GATE CSE Digital Logic Question Sets: Sets 7 to 11 (20 GATE Qs per set = 100 Qs)

export const DL_SETS_7_TO_11 = [
  // =========================================================================
  // SET 7: Karnaugh Maps (K-Maps), Prime Implicants & Don't Care Minimization
  // =========================================================================
  {
    setIndex: 6,
    title: "Set 7: Karnaugh Maps (K-Maps), Prime Implicants & Don't Care Minimization",
    subtitle: "Covers Gray-ordered 3/4/5-variable K-maps, octets/quads/pairs wrapping across edges and corners, SOP vs POS grouping, and don't-care optimization.",
    checklist: [
      "Group powers of 2 (`1, 2, 4, 8, 16`) in maximal rectangles including wrap-around corners",
      "A group of size `2^k` in `n` variables eliminates `k` literals leaving `(n - k)` literals",
      "Include Don't Cares (`X`) ONLY to expand existing `1`-groups (SOP) or `0`-groups (POS)",
    ],
    traps: [
      "Never include a group made **ONLY of Don't Care (`X`) cells**! Don't cares only enlarge `1`-groups (for SOP) or `0`-groups (for POS).",
      "Corner wrap-around in a 4-variable K-map (`{m_0, m_2, m_8, m_10}`) forms a **single quad (`B' D'`)** reducing `4` minterms down to `2` literals!",
    ],
    questions: [
      {
        id: "dl-s7-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE K-Maps · Literal Count of Octet Group",
        syllabusTopic: "K-Map Grouping",
        question: "In a `5`-variable K-map, a single maximal group of `8` adjacent `1`s (**octet**) is formed. How many literals remain in the resulting product term?",
        answer: 2,
        explanation: "A group of size `2^k = 8` (`k = 3`) in `n = 5` variables eliminates `3` variables, leaving `5 - 3 = 2` literals."
      },
      {
        id: "dl-s7-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE K-Maps · Corner Quad Wrap-Around Minimization",
        syllabusTopic: "4-Var K-Map Wrap",
        question: "In a `4`-variable Boolean function `F(A, B, C, D) = Sigma m(0, 2, 8, 10)`, what is the minimal SOP expression?",
        options: [
          "`A' D'`",
          "`B' D'`",
          "`A' C'`",
          "`B' C'`"
        ],
        answer: 1,
        explanation: "Binary indices: `0000, 0010, 1000, 1010`. Both `B = 0` and `D = 0` stay fixed while `A, C` toggle, forming the 4-corner quad `B' D'`."
      },
      {
        id: "dl-s7-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Minimal SOP Product Terms Count",
        syllabusTopic: "K-Map Minimization",
        question: "Consider `F(A, B, C, D) = Sigma m(0, 1, 2, 3, 5, 7, 8, 10, 12, 13, 14, 15)`. How many product terms appear in the **minimal SOP** expression?",
        answer: 3,
        explanation: "The `3` quads `{1,3,5,7} = A'D`, `{0,2,8,10} = B'D'`, and `{12,13,14,15} = AB` together cover all `12` minterms cleanly, giving `3` product terms in minimal SOP."
      },
      {
        id: "dl-s7-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE K-Maps · Don't Care Minimization",
        syllabusTopic: "Don't Cares",
        question: "Simplify `F(A, B, C, D) = Sigma m(1, 3, 7, 11, 15) + d(0, 2, 5)` into minimal SOP.",
        options: [
          "`C D + A' B'`",
          "`C D + A' D`",
          "`A' B + C D`",
          "`B D + C D`"
        ],
        answer: 1,
        explanation: "`{3, 7, 11, 15}` forms quad `C D`; `{1, 3, 5(X), 7}` forms quad `A' D` (using `d(5)`!), covering `1`. Total minimal SOP is `C D + A' D` (`d(0, 2)` are unneeded)."
      },
      {
        id: "dl-s7-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Dual Minimal POS Sum Terms Count",
        syllabusTopic: "POS K-Map",
        question: "Given `F(A, B, C, D) = Sigma m(2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)` (so `0`s are at `{0, 1, 4, 5}`), how many **total literals** appear in the minimal POS expression of `F`?",
        answer: 2,
        explanation: "Zeros `{0000, 0001, 0100, 0101}` form a quad where `A = 0` and `C = 0`. Complement `F' = A' C'`, so minimal POS `F = A + C` (`2` literals!)."
      },
      {
        id: "dl-s7-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE K-Maps · K-Map Structural Properties",
        syllabusTopic: "K-Map Geometry",
        question: "Which properties of Karnaugh Maps are **ALWAYS TRUE**?",
        options: [
          "Adjacent rows and columns differ by exact `1` variable bit (**Gray code order**: `00, 01, 11, 10`)",
          "Opposite borders (left edge & right edge, top edge & bottom edge) are logically adjacent",
          "A `4`-variable K-map can have a checkerboard pattern (`8` alternating `1`s) that yields NO pairs and requires `8` separate 4-literal minterms",
          "SOP minimal form and POS minimal form ALWAYS contain the exact same number of literals for every Boolean function"
        ],
        answer: [0, 1, 2],
        explanation: "Gray adjacency, toroidal wrap-around, and the 4-var parity checkerboard (`A XOR B XOR C XOR D`) with zero adjacencies are all true. SOP vs POS literal counts can differ dramatically (e.g., `AB + CD` has `4` literals in SOP vs `(A+C)(A+D)(B+C)(B+D)` = `8` literals in POS!)."
      },
      {
        id: "dl-s7-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE K-Maps · Multiple Minimal SOP Forms",
        syllabusTopic: "Cyclic K-Maps",
        question: "The cyclic `3`-variable function `F(A, B, C) = Sigma m(0, 1, 2, 5, 6, 7)` has how many distinct minimal SOP expressions (each using `3` two-literal product terms)?",
        options: [
          "`1`",
          "`2`",
          "`3`",
          "`4`"
        ],
        answer: 1,
        explanation: "Notice `m_3` and `m_4` are `0` (`6` ones on the hexagon cycle `0-1-5-7-6-2-0`). You can cover the `6`-cycle by pairing `(0,1), (5,7), (6,2)` = `A'B' + AC + BC'` OR `(0,2), (1,5), (7,6)` = `A'C' + B'C + AB` (`2` distinct minimal covers!)."
      },
      {
        id: "dl-s7-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · 4-Var BCD Invalid Don't Care Minimization",
        syllabusTopic: "BCD K-Map",
        question: "Minimize `F(A, B, C, D) = Sigma m(5, 7, 8, 9) + d(10, 11, 12, 13, 14, 15)`. How many total literals are in the **minimal SOP** expression of `F`?",
        answer: 3,
        explanation: "Group `{8, 9, 10..15}` forms octet **`A`** (`1` literal, covering `{8, 9}`)! Remaining `{5, 7}` merges with `{13, 15}` (both don't cares!) to form quad **`B D`** (`2` literals)! Minimal SOP = `A + B D` (`1 + 2 = 3` literals total!)."
      },
      {
        id: "dl-s7-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE K-Maps · Essential Cell Count in Diagonal",
        syllabusTopic: "K-Map Grouping",
        question: "What is the minimal SOP for `F(A, B, C, D) = Sigma m(0, 1, 2, 3, 4, 5, 6, 7)`?",
        options: [
          "`A'`",
          "`A`",
          "`B'`",
          "`A' B'`"
        ],
        answer: 0,
        explanation: "Minterms `0..7` span the entire upper half where `A = 0` (`8` cells = octet `A'`)."
      },
      {
        id: "dl-s7-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · 4-Variable Zero-Care SOP Literal Count",
        syllabusTopic: "K-Map Minimization",
        question: "For `F(A, B, C, D) = Sigma m(0, 4, 8, 12, 1, 5, 9, 13)`, how many literals appear in its minimal SOP expression?",
        answer: 1,
        explanation: "`{0,1,4,5,8,9,12,13}` spans all 8 states with `C = 0` (`xx0x`), minimizing cleanly to **`C'`** (`1` literal)."
      },
      {
        id: "dl-s7-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE K-Maps · Redundant Implicant Trap",
        syllabusTopic: "Minimal Coverage",
        question: "For `F(A, B, C) = Sigma m(0, 2, 3, 7)`, which term in `F = A' C' + A' B + B C` is **redundant** and should be dropped to get minimal SOP?",
        options: [
          "`A' C'` (`{0, 2}`)",
          "`A' B` (`{2, 3}`)",
          "`B C` (`{3, 7}`)",
          "None — all `3` are essential"
        ],
        answer: 1,
        explanation: "`A' C'` (`{0, 2}`) is essential (`covers 0`), and `B C` (`{3, 7}`) is essential (`covers 7`). Together they cover `{0, 2, 3, 7}` completely, making `A' B` (`{2, 3}`) redundant!"
      },
      {
        id: "dl-s7-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Largest Power-of-2 Subcube in 5-Var Map",
        syllabusTopic: "K-Map Geometry",
        question: "Consider the `5`-variable function `F(A, B, C, D, E) = Sigma m(0..15, 24..31)` (i.e., `F = 1` whenever `A = 0` OR `A = 1, B = 1`). How many literals remain in its **minimal SOP**?",
        answer: 2,
        explanation: "`A' + A B` absorbs via Boolean law to `A' + B`, which has `1 + 1 = 2` literals."
      },
      {
        id: "dl-s7-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE K-Maps · POS Group Interpretation",
        syllabusTopic: "POS K-Map",
        question: "In a 4-variable K-map over `(A, B, C, D)`, a quad of **FOUR `0`s** sits in cells where `B = 1` and `C = 0` (`{4, 5, 12, 13}`). What **POS sum term** corresponds to this quad?",
        options: [
          "`(B + C')`",
          "`(B' + C)`",
          "`(B' C)`",
          "`(A + B' + C)`"
        ],
        answer: 1,
        explanation: "For POS (`0` grouping), a variable fixed at `1` appears complemented (`B'`) and a variable fixed at `0` appears uncomplemented (`C`), ORed together as `(B' + C)`."
      },
      {
        id: "dl-s7-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Parity Checker Minimal Product Count",
        syllabusTopic: "K-Map Checkerboard",
        question: "How many product terms are in the minimal SOP of the `3`-variable odd function `F(A, B, C) = A XOR B XOR C`?",
        answer: 4,
        explanation: "`{001, 010, 100, 111}` are isolated checkerboard diagonals with zero Hamming-1 adjacencies, so minimal SOP needs all `4` individual 3-literal minterms."
      },
      {
        id: "dl-s7-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE K-Maps · Valid K-Map Group Rules",
        syllabusTopic: "K-Map Grouping Rules",
        question: "Which rules MUST be followed when circling groups of `1`s for **minimal SOP**?",
        options: [
          "Every group size must be a power of `2` (`1, 2, 4, 8, ...`) forming a connected hypercube/toroidal rectangle",
          "Include every `1` cell at least once; overlapping existing `1`s is allowed if it produces a larger power-of-2 group",
          "A group of `6` `1`s can be circled as one single 6-cell product term",
          "Don't care cells (`X`) can be omitted cleanly if not needed to grow any `1`-group"
        ],
        answer: [0, 1, 3],
        explanation: "Valid subcubes ALWAYS have power-of-2 cardinality (`2^k`); `6` cells must be covered by two overlapping quads (`4+4`) or a quad + pair (`4+2`)."
      },
      {
        id: "dl-s7-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Minimum Two-Level Gate Count",
        syllabusTopic: "K-Map Minimization",
        question: "Minimize `F(A, B, C, D) = Sigma m(0, 2, 5, 7, 8, 10, 13, 15)`. How many total literals appear in its minimal SOP expression?",
        answer: 4,
        explanation: "`{0, 2, 8, 10}` forms corner quad `B' D'` (`2` literals), and `{5, 7, 13, 15}` forms central quad `B D` (`2` literals). `F = B' D' + B D = (B XNOR D)` (`4` literals total)."
      },
      {
        id: "dl-s7-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE K-Maps · 2-Variable K-Map Regions",
        syllabusTopic: "K-Map Basics",
        question: "For `F(A, B) = Sigma m(1, 2, 3)`, what is its minimal POS expression?",
        options: [
          "`A + B`",
          "`A' + B'`",
          "`A B`",
          "`(A + B') (A' + B)`"
        ],
        answer: 0,
        explanation: "Only `m_0` (`00`) is `0`, corresponding to maxterm `M_0 = (A + B)` (`F = A + B`)."
      },
      {
        id: "dl-s7-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Don't Care SOP vs Exact SOP Difference",
        syllabusTopic: "Don't Cares",
        question: "For `F(A, B, C, D) = Sigma m(1, 3, 5, 9, 11, 13) + d(7, 15)`, how many **product terms** exist in the minimal SOP?",
        answer: 1,
        explanation: "Using both don't cares `d(7)` and `d(15)`, all `8` odd minterms `{1, 3, 5, 7, 9, 11, 13, 15}` merge into the single octet **`D`**, requiring only **`1` product term** (`1` literal)."
      },
      {
        id: "dl-s7-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE K-Maps · Gray Code Map Coordinates",
        syllabusTopic: "K-Map Labeling",
        question: "In a standard 4-variable K-map where rows are labeled `AB` and columns `CD`, what is the correct top-to-bottom / left-to-right Gray ordering?",
        options: [
          "`00, 01, 10, 11`",
          "`00, 01, 11, 10`",
          "`00, 10, 11, 01`",
          "`11, 10, 01, 00`"
        ],
        answer: 1,
        explanation: "Standard 2-bit Gray code progresses `00 -> 01 -> 11 -> 10` so adjacent rows/columns differ by 1 bit."
      },
      {
        id: "dl-s7-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE K-Maps · Unate/Redundant Terms Elimination",
        syllabusTopic: "K-Map Minimization",
        question: "Let `F(A, B, C, D) = Sigma m(4, 5, 6, 7, 12, 13, 14, 15)`. How many literals appear in minimal SOP?",
        answer: 1,
        explanation: "`{4,5,6,7,12,13,14,15}` covers all `8` inputs with `B = 1` (`x1xx`), simplifying to **`B`** (`1` literal)."
      }
    ]
  },

  // =========================================================================
  // SET 8: Implicants, Essential Prime Implicants & Quine-McCluskey Minimization
  // =========================================================================
  {
    setIndex: 7,
    title: "Set 8: Implicants, Essential Prime Implicants & Quine-McCluskey Minimization",
    subtitle: "Covers strict definitions of Implicants, Prime Implicants (PI), Essential Prime Implicants (EPI), Petrick's method / cyclic cover tables, and Quine-McCluskey tabulation.",
    checklist: [
      "Implicant: any single minterm or larger cube where `F = 1` (never overlaps `0`-rows)",
      "Prime Implicant (PI): maximal implicant that CANNOT merge into a larger cube",
      "Essential Prime Implicant (EPI): a PI that covers at least ONE care minterm covered by NO other PI",
    ],
    traps: [
      "Don't care cells (`d`) CAN participate in forming Prime Implicants, yet a PI is **Essential (EPI)** ONLY if it uniquely covers a **`1` (care) minterm** — NEVER because it uniquely covers a Don't Care cell!",
      "In a cyclic K-map (like `Sigma m(0, 1, 2, 5, 6, 7)`), there are `6` Prime Implicants and **ZERO Essential Prime Implicants**!",
    ],
    questions: [
      {
        id: "dl-s8-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implicants · EPI Formal Definition",
        syllabusTopic: "Prime & Essential Implicants",
        question: "A Prime Implicant `P` of a Boolean function `F` is called an **Essential Prime Implicant (EPI)** if and only if:",
        options: [
          "`P` contains the maximum number of literals",
          "`P` covers at least one required (`1`-output) minterm of `F` that is NOT covered by any other Prime Implicant",
          "`P` covers only don't-care conditions",
          "`P` appears in every valid SOP expression of `F` even unminimized ones"
        ],
        answer: 1,
        explanation: "If a required care minterm `m` lies in ONLY one Prime Implicant `P`, then `P` MUST be picked in every minimal SOP cover — making `P` essential."
      },
      {
        id: "dl-s8-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Counting Implicants (Not Just Prime)",
        syllabusTopic: "Total Implicants Count",
        question: "Consider the `2`-variable function `F(A, B) = A + B = Sigma m(1, 2, 3)`. Count the **TOTAL number of implicants** (single minterms + valid larger cubes where `F = 1`).",
        answer: 5,
        explanation: "Valid cubes inside `{01, 10, 11}`: three 1-cell minterms (`A'B`, `AB'`, `AB`) plus two 2-cell PIs (`A = {10,11}`, `B = {01,11}`). Total implicants = `3 + 2 = 5`."
      },
      {
        id: "dl-s8-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Prime Implicants vs EPIs Count",
        syllabusTopic: "PI & EPI Counting",
        question: "For `F(A, B, C) = Sigma m(0, 2, 4, 5, 6)`, how many **Prime Implicants** exist?",
        answer: 2,
        explanation: "In `{0, 2, 4, 6}`, all even numbers (`C = 0`) form quad **`C'`** (`{0, 2, 4, 6}`). Remaining `{5}` merges ONLY with `{4}` (`100, 101`) to form pair **`A B'`**. No other maximal merges exist (`5` isn't adjacent to `0,2,6`). Thus exact `2` Prime Implicants (`C'` and `A B'`, both essential!)."
      },
      {
        id: "dl-s8-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Implicants · Zero Essential Prime Implicants Cycle",
        syllabusTopic: "Cyclic PI Table",
        question: "How many **Essential Prime Implicants** exist for `F(A, B, C) = Sigma m(1, 2, 3, 4, 5, 6)`?",
        options: [
          "`0`",
          "`2`",
          "`3`",
          "`6`"
        ],
        answer: 0,
        explanation: "`{1,2,3,4,5,6}` forms a closed `6`-cycle of `6` pairs (`1-3, 3-2, 2-6, 6-4, 4-5, 5-1`), where EVERY minterm is covered by `2` PIs — so there are **`0` Essential Prime Implicants**."
      },
      {
        id: "dl-s8-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · PI Count With Consensus Bridge",
        syllabusTopic: "Quine-McCluskey PIs",
        question: "Consider `F(A, B, C) = Sigma m(0, 1, 3, 7)` (three pairs `(0,1)`, `(1,3)`, `(3,7)`). How many **Prime Implicants** and how many **Essential Prime Implicants** exist? Enter `(PI + EPI)`.",
        answer: 5,
        explanation: "Prime Implicants are `{0,1}=A'B'`, `{1,3}=A'C`, and `{3,7}=BC` (`3` PIs total). Minterm `0` is only in `{0,1}` (EPI!), and minterm `7` is only in `{3,7}` (EPI!), while `{1,3}` covers `1` and `3` already in those two EPIs (not essential!). Thus `PI = 3, EPI = 2`, sum `3 + 2 = 5`."
      },
      {
        id: "dl-s8-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Implicants · Quine-McCluskey Algorithm Stages",
        syllabusTopic: "Quine-McCluskey Tabulation",
        question: "Which steps accurately describe the **Quine-McCluskey** tabular minimization algorithm?",
        options: [
          "Group care minterms and don't cares by **popcount** (number of `1`s in binary representation)",
          "Merge terms from adjacent popcount groups differing in exact `1` bit position (replacing differing bit with `-`), marking combined terms as checked",
          "All unchecked terms surviving after maximal merging are the **Prime Implicants**",
          "Include Don't Cares (`d`) as required rows inside the final Prime Implicant Cover Chart"
        ],
        answer: [0, 1, 2],
        explanation: "Q-M groups by Hamming weight, merges Hamming-1 pairs (`unchecked terms = PIs`), and builds the PI cover chart with ONLY **care (`1`) minterms** as columns (don't cares are excluded from cover requirements!)."
      },
      {
        id: "dl-s8-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implicants · Hamming Weight Grouping Q-M",
        syllabusTopic: "Quine-McCluskey Pairs",
        question: "In Quine-McCluskey Step 1, can minterm `m_5` (`0101_2`) combine directly with minterm `m_9` (`1001_2`)?",
        options: [
          "Yes, they differ in 1 bit",
          "No, both have popcount `2` (so they differ in at least `2` bits — Hamming distance is `2`)",
          "Yes, because `9 - 5 = 4 = 2^2`",
          "Only if `m_0` is a don't care"
        ],
        answer: 1,
        explanation: "Two binary numbers with the SAME number of `1`s ALWAYS differ in an even (`>= 2`) number of bit positions (`0101` vs `1001` differs in bits 3 and 2)."
      },
      {
        id: "dl-s8-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Total Prime Implicants of `4`-Var Function",
        syllabusTopic: "PI Counting",
        question: "How many **Prime Implicants** exist in `F(A, B, C, D) = Sigma m(0, 1, 4, 5, 10, 11, 14, 15)`?",
        answer: 2,
        explanation: "`{0, 1, 4, 5}` (`0x0x`) simplifies to quad `A' C'`. `{10, 11, 14, 15}` (`1x1x`) simplifies to quad `A C`. No two minterms across these two quads differ by 1 bit (`Hamming distance >= 2`), leaving `2` Prime Implicants (`A'C'` and `AC`)."
      },
      {
        id: "dl-s8-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Implicants · Implicant vs Prime Implicant Check",
        syllabusTopic: "Implicants",
        question: "Consider `F(A, B, C) = A B + B' C`. Which of the following product terms is an **implicant** of `F`, yet **NOT a Prime Implicant**?",
        options: [
          "`A B`",
          "`B' C`",
          "`A B C`",
          "`A' B`"
        ],
        answer: 2,
        explanation: "`A B C` evaluates to `1` only at `111`, where `F = 1` (so it is a valid implicant), yet it is contained strictly inside larger implicant `A B` (`110, 111`), so `A B C` is NOT prime (`A' B` isn't an implicant at `010`!)."
      },
      {
        id: "dl-s8-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · EPI Count With Don't Cares Trap",
        syllabusTopic: "Don't Care EPI Trap",
        question: "For `F(A, B, C) = Sigma m(1, 2) + d(0)`, the Prime Implicants are `A' B'` (`{0(X), 1}`) and `A' C'` (`{0(X), 2}`). How many **Essential Prime Implicants** does `F` have?",
        answer: 2,
        explanation: "Care minterm `1` is ONLY covered by `{0, 1}` (`A'B'`), and care minterm `2` is ONLY covered by `{0, 2}` (`A'C'`). Therefore BOTH PIs (`2` of them) are Essential!"
      },
      {
        id: "dl-s8-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implicants · Petrick's Method Usage",
        syllabusTopic: "Quine-McCluskey Coverage",
        question: "In Quine-McCluskey minimization, **Petrick's Method** is invoked when:",
        options: [
          "Initial minterms exceed `10` variables",
          "All Essential Prime Implicants are chosen, yet uncovered care minterms remain in a cyclic table (no row dominance breaks all ties)",
          "Don't cares outnumber care minterms",
          "Converting from POS to XOR-SOP"
        ],
        answer: 1,
        explanation: "Petrick's method converts the remaining cyclic uncovered-minterms chart into a POS Boolean product-of-sums `(P_i + P_j)...` and expands to find minimal PI covers."
      },
      {
        id: "dl-s8-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Number of Subcubes in 3-Var Constant `1`",
        syllabusTopic: "Total Implicants Count",
        question: "For the `3`-variable tautology function `F(A, B, C) = 1` (`Sigma m(0..7)`), count the **TOTAL number of valid implicants** (all product terms over `{A, B, C}`, i.e., every `1-, 2-, 4-, 8-`cell subcube).",
        answer: 27,
        explanation: "Every product term over `{A, B, C}` (`each variable can be true, complemented, or absent -> 3 choices`) is an implicant of `F = 1`, yielding `3^3 = 27` implicants (`8` size-1, `12` size-2, `6` size-4, `1` size-8; and `1` PI = `1`)."
      },
      {
        id: "dl-s8-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Implicants · Row & Column Dominance in PI Table",
        syllabusTopic: "PI Cover Reduction",
        question: "In a Prime Implicant cover chart (without don't care columns), if PI row `P_1` covers a strict **superset** of the remaining care minterms covered by `P_2` (and `cost(P_1) <= cost(P_2)`), then:",
        options: [
          "Delete `P_1` as dominated",
          "**Delete `P_2`** (since `P_1` dominates `P_2`)",
          "Both `P_1` and `P_2` are Essential",
          "Merge `P_1` and `P_2` into one bigger cube"
        ],
        answer: 1,
        explanation: "If `P_1` covers everything `P_2` covers (plus more) at equal or lower literal cost, `P_2` is row-dominated and can never beat `P_1` in an optimal cover."
      },
      {
        id: "dl-s8-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · EPI Count in Consensus Expression",
        syllabusTopic: "Prime & Essential Implicants",
        question: "For `F(A, B, C) = A B + A' C + B C` (`Sigma m(1, 3, 6, 7)`): its three PIs are `A B` (`{6, 7}`), `A' C` (`{1, 3}`), and `B C` (`{3, 7}`). How many **Essential Prime Implicants** does `F` have?",
        answer: 2,
        explanation: "Minterm `6` (`110`) is ONLY in `AB`, and `1` (`001`) is ONLY in `A'C`. Minterms `3, 7` are already covered by `{A'C, AB}`, so `BC` is redundant. Number of EPIs = `2`."
      },
      {
        id: "dl-s8-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Implicants · Prime Implicant Cardinality Bounds",
        syllabusTopic: "PI Theory",
        question: "Which statements regarding Prime Implicants (PI) and Essential Prime Implicants (EPI) of `n`-variable Boolean functions are **TRUE**?",
        options: [
          "Every minimal SOP cover consists EXCLUSIVELY of Prime Implicants",
          "Every Essential Prime Implicant MUST appear in EVERY minimal SOP cover",
          "Every Boolean function has at least `1` Essential Prime Implicant",
          "A function's minimal SOP may still require non-essential Prime Implicants in addition to all its EPIs"
        ],
        answer: [0, 1, 3],
        explanation: "Any non-prime term can shrink in literals by replacing it with a covering PI; every EPI must appear in every cover; cyclic charts need non-essential PIs (e.g., `Sigma m(1,2,3,4,5,6)` has `0` EPIs!)."
      },
      {
        id: "dl-s8-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Total 4-Var Checkerboard PIs",
        syllabusTopic: "Parity Function PIs",
        question: "How many Prime Implicants does the `4`-variable odd-parity function `F = A XOR B XOR C XOR D` have?",
        answer: 8,
        explanation: "Out of `16` rows, exact `8` rows have odd parity (`1`), and NO two rows of odd parity are at Hamming distance `1` — so each of the `8` minterms is an isolated Prime Implicant (`8` PIs, all `8` essential!)."
      },
      {
        id: "dl-s8-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Implicants · Combine Condition in Q-M",
        syllabusTopic: "Quine-McCluskey",
        question: "In Quine-McCluskey Phase 2, can implicants `0-10` and `1-00` merge together into a `4`-cell implicant?",
        options: [
          "Yes, they differ in 2 bits",
          "**No**, because they do NOT have their dash (`-`) in the exact same position AND differ in `> 1` non-dash bit (`bit 3` AND `bit 1` differ!)",
          "Yes, yielding `--10`",
          "Only if `0010` is a don't care"
        ],
        answer: 1,
        explanation: "Two implicants merge ONLY if their dashes match bit-for-bit AND they differ in **exact one** remaining `0/1` position (`0-10` and `1-00` differ in BOTH bit 3 and bit 1)."
      },
      {
        id: "dl-s8-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Total Minterms Covered by Two Combined PIs",
        syllabusTopic: "Implicant Size",
        question: "Consider `F(A, B, C, D) = A B' + C D`. How many **distinct minterms** (`0..15`) evaluate to `1` (`|S|`)?",
        answer: 7,
        explanation: "`A B'` (`10xx`) covers `4` minterms (`8, 9, 10, 11`); `C D` (`xx11`) covers `4` minterms (`3, 7, 11, 15`). Inclusion-exclusion intersection `A B' C D` (`1011 = 11`) = `1` minterm. Union size = `4 + 4 - 1 = 7`."
      },
      {
        id: "dl-s8-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Implicants · Don't Care Exclusion From EPI",
        syllabusTopic: "Don't Cares & EPIs",
        question: "Suppose `F(A, B, C) = Sigma m(2, 6) + d(0)` has PIs `B C'` (`{2, 6}`) and `A' C'` (`{0(X), 2}`). Which PI(s) are **Essential**?",
        options: [
          "`B C'` ONLY (since minterm `6` is ONLY in `B C'`, and `2` is already covered by `B C'`, whereas `0` is a don't-care)",
          "`A' C'` ONLY",
          "Both `B C'` and `A' C'`",
          "Neither"
        ],
        answer: 0,
        explanation: "Care minterm `6` belongs ONLY to `B C'` (essential!). Care minterm `2` is covered by BOTH `B C'` and `A' C'`. Don't care `0` NEVER makes `A' C'` essential!"
      },
      {
        id: "dl-s8-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Implicants · Minimal SOP Term Count After EPI Removal",
        syllabusTopic: "Covering Optimization",
        question: "For `F(A, B, C, D) = Sigma m(0, 1, 2, 5, 6, 7, 8, 9, 10, 14)`, how many **product terms** appear in its minimal SOP cover?",
        answer: 3,
        explanation: "`B' C'` (`{0, 1, 8, 9}`) + `C D'` (`{2, 6, 10, 14}`) + `A' B D` (`{5, 7}`) together cover `{0, 1, 2, 5, 6, 7, 8, 9, 10, 14}` completely using exact `3` Prime Implicants (and all three are essential: `1/9` unique to `B'C'`, `14` unique to `CD'`, `5` unique to `A'BD`)!"
      }
    ]
  },

  // =========================================================================
  // SET 9: Logic Gates — XOR/XNOR Properties, Parity & Multi-Level Networks
  // =========================================================================
  {
    setIndex: 8,
    title: "Set 9: Logic Gates — XOR/XNOR Properties, Parity & Multi-Level Networks",
    subtitle: "Covers multi-input XOR vs XNOR parity equivalence (`odd` vs `even` inputs!), XOR algebraic ring properties, controlled inverter/comparator usage, and bubble-pushing De Morgan trees.",
    checklist: [
      "`n`-input `XOR = 1` iff **odd** count of `1`s; `n`-input `XNOR`: `1` iff **even** count of `0`s!",
      "For **ODD** `n`, `(A_1 XNOR A_2 XNOR ... XNOR A_n) == (A_1 XOR A_2 XOR ... XOR A_n)`! For **EVEN** `n`, `XNOR == ~(XOR)`!",
      "XOR gate acts as a programmable inverter: `A XOR 0 = A`, `A XOR 1 = A'`",
    ],
    traps: [
      "**Classic GATE Trap**: A `3`-input cascaded **XNOR** (`A XNOR B XNOR C`) is NOT the complement of `A XOR B XOR C` — because `3` is **ODD**, `A XNOR B XNOR C == A XOR B XOR C`!! (Check at `(1, 1, 1)`: `(1 XNOR 1) XNOR 1 = 1 XNOR 1 = 1` = `1 XOR 1 XOR 1`!)",
      "Always verify active-low bubble pushing: NAND = AND-with-bubble-out = OR-with-bubbles-in (Negative-OR); NOR = OR-with-bubble-out = AND-with-bubbles-in (Negative-AND).",
    ],
    questions: [
      {
        id: "dl-s9-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Logic Gates · Odd vs Even Input XNOR Trap",
        syllabusTopic: "XOR / XNOR Cascades",
        question: "Let `F_1 = A XOR B XOR C` and `F_2 = (A XNOR B) XNOR C` (`3`-input XNOR cascade). Which relation holds across ALL `8` input triples `(A, B, C)`?",
        options: [
          "`F_2 = ~F_1`",
          "**`F_2 = F_1`** (they are IDENTICAL functions!)",
          "`F_2 = A . B . C`",
          "`F_2 = 1` identically"
        ],
        answer: 1,
        explanation: "Each XNOR adds `1` inversion (`XNOR(x, y) = ~(x ^ y)`), so cascading `2` XNOR gates (`n = 3` variables) applies `~(~(A ^ B ^ C)) = A ^ B ^ C` (`F_2 = F_1`)!"
      },
      {
        id: "dl-s9-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · XOR Cancellation Chain",
        syllabusTopic: "XOR Algebra",
        question: "Suppose `F(A, B, C) = ((A XOR B) XOR (B XOR C)) XOR (C XOR A)`. For how many of the `8` binary inputs `(A, B, C)` does `F = 1`?",
        answer: 0,
        explanation: "By commutativity & associativity of XOR, `(A ^ A) ^ (B ^ B) ^ (C ^ C) = 0 ^ 0 ^ 0 = 0` identically (`0` true rows)."
      },
      {
        id: "dl-s9-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Parity Generator Minterms",
        syllabusTopic: "Parity Circuits",
        question: "A `4`-bit odd-parity generator outputs `P = 1` whenever the total count of `1`s in `(D_3, D_2, D_1, D_0)` is **even** (so `4`-bit data + `P` has odd parity: `P = ~(D_3 ^ D_2 ^ D_1 ^ D_0) = D_3 XNOR D_2 XNOR D_1 XNOR D_0`). How many `4`-bit inputs make `P = 1`?",
        answer: 8,
        explanation: "Out of `2^4 = 16` binary strings, half have even weight (`C(4,0)+C(4,2)+C(4,4) = 1+6+1 = 8`), making `P = 1` for `8` inputs."
      },
      {
        id: "dl-s9-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Logic Gates · Floating TTL vs CMOS Input Rules",
        syllabusTopic: "Gate Characteristics",
        question: "In standard **TTL** (`74LS` series) logic gates, an unconnected (floating) input pin typically behaves logically as:",
        options: [
          "Logic `0` (LOW)",
          "Logic `1` (HIGH — though leaving pins floating is unsafe against noise)",
          "High-impedance `0.5`",
          "Alternates clock rate"
        ],
        answer: 1,
        explanation: "In TTL multi-emitter input stages, an open input floats HIGH (`logic 1`), whereas unconnected CMOS gates charge erratically and can oscillate or burn static current."
      },
      {
        id: "dl-s9-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · XOR Ladder Output Evaluation",
        syllabusTopic: "XOR Evaluation",
        question: "Evaluate `Y = (A XOR 1) XNOR (A XOR 0)` when `A = 1` (`0` or `1`).",
        answer: 0,
        explanation: "`A XOR 1 = A' = 0` and `A XOR 0 = A = 1`. Then `0 XNOR 1 = 0` (in fact `A' XNOR A = 0` for ALL `A`!)."
      },
      {
        id: "dl-s9-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Logic Gates · Associativity of Gates",
        syllabusTopic: "Gate Algebraic Properties",
        question: "Which `2`-input logic operations are **ASSOCIATIVE** (`f(f(a, b), c) == f(a, f(b, c))`)?",
        options: [
          "`AND`",
          "`OR`",
          "`XOR` and `XNOR`",
          "`NAND` and `NOR`"
        ],
        answer: [0, 1, 2],
        explanation: "`AND`, `OR`, `XOR`, and `XNOR` are ALL associative! **`NAND` and `NOR` are NOT associative** (`(0 NAND 0) NAND 1 = 1 NAND 1 = 0 != 0 NAND (0 NAND 1) = 0 NAND 1 = 1`!)."
      },
      {
        id: "dl-s9-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Logic Gates · Multi-Level Bubble Pushing",
        syllabusTopic: "Bubble Pushing",
        question: "Consider a `2`-level circuit where two `2`-input **NOR** gates feed `(A, B)` and `(C, D)` into a final `2`-input **NAND** gate `Z = ~( ~(A+B) . ~(C+D) )`. What single standard gate expression equals `Z`?",
        options: [
          "`(A + B) . (C + D)`",
          "`A + B + C + D` (4-input **OR**!)",
          "`A B + C D`",
          "`~(A B + C D)`"
        ],
        answer: 1,
        explanation: "By De Morgan on the final NAND: `Z = ~(~(A+B)) + ~(~(C+D)) = (A + B) + (C + D) = A + B + C + D` (`4`-input OR gate)."
      },
      {
        id: "dl-s9-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Propagation Delay Critical Path",
        syllabusTopic: "Gate Delays",
        question: "A `3`-level circuit computes `Y = (A . B) XOR (C + D)`. Gate propagation delays are `t_AND = 3 ns`, `t_OR = 4 ns`, `t_XOR = 6 ns`. Assuming all inputs `A, B, C, D` arrive at `t = 0`, at what time (in `ns`) is `Y` guaranteed stable?",
        answer: 10,
        explanation: "Path 1 (`AND -> XOR`) takes `3 + 6 = 9 ns`. Path 2 (`OR -> XOR`) takes `4 + 6 = 10 ns`. Critical path delay = `max(9, 10) = 10 ns`."
      },
      {
        id: "dl-s9-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Logic Gates · Controlled Inverter / Buffer",
        syllabusTopic: "XOR Applications",
        question: "Suppose `Y = X XOR C`. What role does control signal `C` perform on data bit `X`?",
        options: [
          "If `C = 0`, `Y = 0`; if `C = 1`, `Y = X`",
          "If `C = 0`, `Y = X` (buffer); if `C = 1`, `Y = X'` (inverter)",
          "If `C = 0`, `Y = X'`; if `C = 1`, `Y = 1`",
          "Always outputs `1`"
        ],
        answer: 1,
        explanation: "`X XOR 0 = X` and `X XOR 1 = X'`, making XOR the programmable complementer inside 2's complement adder/subtractors."
      },
      {
        id: "dl-s9-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Reed-Muller Algebraic Degree",
        syllabusTopic: "XOR Sum of Products (ESOP)",
        question: "Express `OR(A, B) = A + B` using ONLY `XOR` (`+` mod 2) and `AND` (`.`): `A + B = A XOR B XOR (A . B)`. Evaluate `(1 XOR 1) XOR (1 . 1)` at `A=1, B=1` (`0` or `1`).",
        answer: 1,
        explanation: "`(1 ^ 1) ^ (1 . 1) = 0 ^ 1 = 1`, matching `1 OR 1 = 1` cleanly."
      },
      {
        id: "dl-s9-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Logic Gates · Disable / Enable Control Value",
        syllabusTopic: "Control Inputs",
        question: "What constant value tied to one input of an **OR** gate forces its output to remain locked at `1` (blocking the other signal), and what value locks a **NAND** gate output at `1`?",
        options: [
          "OR: `1`, NAND: `0`",
          "OR: `0`, NAND: `1`",
          "OR: `1`, NAND: `1`",
          "OR: `0`, NAND: `0`"
        ],
        answer: 0,
        explanation: "`X + 1 = 1` locks OR at `1`, and `~(X . 0) = ~0 = 1` locks NAND at `1`."
      },
      {
        id: "dl-s9-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Cascade of Invert-Chain Propagation",
        syllabusTopic: "Gate Chains",
        question: "An odd number (`15`) of `NOT` gates (inverters) are connected in a closed ring (`output` of gate 15 feeds `input` of gate 1), forming a ring oscillator. If each inverter has delay `2 ns`, what is the oscillation **period** `T` (in `ns`) (`time for rising edge to travel around loop TWICE: 0->1 then 1->0`)?",
        answer: 60,
        explanation: "A signal flips once per pass (`15 * 2 = 30 ns` half-period), so one complete cycle (`0 -> 1 -> 0`) takes `2 * n * t_pd = 2 * 15 * 2 = 60 ns`."
      },
      {
        id: "dl-s9-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Logic Gates · Positive vs Negative Logic Duality",
        syllabusTopic: "Positive/Negative Logic",
        question: "A physical gate acts as a positive-logic **`AND`** gate (`HIGH` iff both inputs `HIGH`). Under **negative logic** (`LOW` represents logic `1`, `HIGH` represents logic `0`), what logic function does the exact same circuit perform?",
        options: [
          "`AND`",
          "`OR`",
          "`NAND`",
          "`XOR`"
        ],
        answer: 1,
        explanation: "In negative logic (`H->0, L->1`), output is `LOW (1)` whenever *either* input is `LOW (1)`, which is the **`OR`** truth table (positive-logic `AND` == negative-logic `OR`!)."
      },
      {
        id: "dl-s9-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Multi-Input Parity Gate Chain Size",
        syllabusTopic: "Tree Depth",
        question: "A `16`-bit even-parity generator combines `16` bits using ONLY `2`-input `XOR` gates arranged in a balanced binary tree. How many `2`-input `XOR` gates are required in total?",
        answer: 15,
        explanation: "Any full binary tree combining `N` leaves using binary `2`-input associative operators (`XOR`) uses exact `N - 1 = 16 - 1 = 15` gates (`8 + 4 + 2 + 1 = 15`, depth `4`)."
      },
      {
        id: "dl-s9-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Logic Gates · Multi-Input XNOR vs XOR Parity Equivalence",
        syllabusTopic: "Parity Equivalence",
        question: "For `k`-input XOR (`x_1 ^ x_2 ^ ... ^ x_k`) and `k`-input cascaded XNOR (`x_1 XNOR x_2 ... XNOR x_k`), which statements are **TRUE**?",
        options: [
          "When `k` is **odd** (`k = 3, 5, ...`), cascaded `k`-input `XNOR == k`-input `XOR`",
          "When `k` is **even** (`k = 2, 4, ...`), cascaded `k`-input `XNOR == ~(k`-input `XOR)`",
          "`A XOR B` equals `(A' XOR B')` (inverting BOTH inputs leaves XOR unchanged!)",
          "`(A XNOR B) = (A' XOR B')`"
        ],
        answer: [0, 1, 2],
        explanation: "`A' ^ B' = (~A) ^ (~B) = A ^ B`, whereas `A XNOR B = ~(A ^ B) != A' ^ B'`. Odd-arity XNORs have an even count of negations (`k - 1` gates), canceling out!"
      },
      {
        id: "dl-s9-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Hazard-Free Consensus Addition",
        syllabusTopic: "Static Hazards",
        question: "In SOP `F = A B + A' C`, transitioning `A` from `1 -> 0` while `B = 1, C = 1` can cause a **static-1 hazard** (`temporary 1 -> 0 -> 1 glitch`) unless the redundant consensus term `B C` is added. Adding `B C` turns `2` product terms into how many product terms?",
        answer: 3,
        explanation: "`F = A B + A' C + B C` adds the bridging consensus term `B C`, holding `F = 1` continuously while `A` switches (`3` product terms total)."
      },
      {
        id: "dl-s9-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Logic Gates · Fan-Out & Fan-In Definitions",
        syllabusTopic: "Digital IC Parameters",
        question: "What does the **Fan-Out** specification of a digital logic gate measure?",
        options: [
          "The maximum number of inputs connected to that single gate",
          "The maximum number of standard load gate inputs that the output of one gate can reliably drive without leaving valid voltage margins",
          "The time delay between `50%` input and `50%` output transitions",
          "Static power dissipation"
        ],
        answer: 1,
        explanation: "Fan-in is the number of inputs a gate accepts; Fan-out is the maximum number of downstream gate inputs one output can drive within `V_{OH}/V_{OL}` noise margins."
      },
      {
        id: "dl-s9-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Equivalent Boolean Network Count",
        syllabusTopic: "Gate Evaluation",
        question: "Let `G_1 = ~(A . B)`, `G_2 = ~(A + B)`, and output `Y = G_1 XOR G_2`. For how many of the `4` input pairs `(A, B)` does `Y = 1`?",
        answer: 2,
        explanation: "At `00`: `G_1=1, G_2=1 -> Y=0`. At `01` & `10`: `G_1=1, G_2=0 -> Y=1`. At `11`: `G_1=0, G_2=0 -> Y=0`. Note `NAND XOR NOR == A XOR B` (`2` true rows: `01, 10`)!"
      },
      {
        id: "dl-s9-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Logic Gates · Tri-State Buffer High-Z",
        syllabusTopic: "Tri-State Logic",
        question: "What are the three output states of a **Tri-State Buffer** used on shared data buses?",
        options: [
          "Logic `0`, Logic `1`, and **High-Impedance (`Hi-Z`, electrically disconnected)**",
          "`-5V`, `0V`, and `+5V`",
          "Logic `0`, Logic `1`, and Clock edge",
          "Active LOW, Active HIGH, and Unknown `X` oscillation"
        ],
        answer: 0,
        explanation: "When disabled (`EN = 0`), a tri-state output enters `Hi-Z` (floating open circuit) so another driver on the shared bus can assert `0` or `1` without bus contention."
      },
      {
        id: "dl-s9-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Logic Gates · Wired-AND Open Collector Output",
        syllabusTopic: "Gate Families",
        question: "Four open-collector `2`-input `NAND` gates (`output Y_i = ~(A_i B_i)`) have their outputs tied together in a **wired-AND** bus pulled up by a resistor (`Y = Y_1 . Y_2 . Y_3 . Y_4`). When `(A_1, B_1, ..., A_4, B_4) = (1, 0, 1, 1, 0, 0, 0, 1)`, what is `Y` (`0` or `1`)?",
        answer: 0,
        explanation: "Since `A_2 = 1, B_2 = 1`, `Y_2 = ~(1 . 1) = 0`, which pulls the entire wired-AND line LOW (`Y = 1 . 0 . 1 . 1 = 0`)."
      }
    ]
  },

  // =========================================================================
  // SET 10: Universal Gates — Minimum NAND & NOR Synthesis
  // =========================================================================
  {
    setIndex: 9,
    title: "Set 10: Universal Gates — Minimum NAND & NOR Synthesis",
    subtitle: "Covers minimum 2-input NAND and NOR gate counts for NOT, AND, OR, XOR, XNOR, 2-to-1 MUX, Half Adder, Full Adder, and arbitrary SOP/POS two-level conversion.",
    checklist: [
      "NAND gate counts: `NOT=1, AND=2, OR=3, XOR=4, XNOR=5, 2:1 MUX=4, Half Adder=5, Full Adder=9`",
      "NOR gate counts: `NOT=1, OR=2, AND=3, XNOR=4, XOR=5, Full Adder=9`",
      "Two-level `SOP -> NAND-NAND` directly; `POS -> NOR-NOR` directly (when complemented literals exist!)",
    ],
    traps: [
      "`2`-input **XOR** needs `4` NAND gates (`5` NOR gates), whereas `2`-input **XNOR** needs `5` NAND gates (`4` NOR gates)! Notice the exact swap between NAND and NOR!",
      "In a **Full Adder**, BOTH minimal `2`-input NAND implementation and minimal `2`-input NOR implementation take **9** gates (`two 4-gate XORs + 1` carry combine gate!).",
    ],
    questions: [
      {
        id: "dl-s10-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Universal Gates · Minimum NOR Gates for XOR",
        syllabusTopic: "Minimum NOR Synthesis",
        question: "Assuming only uncomplemented inputs `A` and `B` are available, what is the **minimum number of `2`-input `NOR` gates** required to implement `F = A XOR B`?",
        answer: 5,
        explanation: "`XNOR` takes `4` `2`-input NOR gates (`~( (A+B')' + (A'+B)' )` using shared `(A+B)'`); inverting the output adds `1` NOR inverter (`~XNOR`), giving `4 + 1 = 5` `2`-input NOR gates."
      },
      {
        id: "dl-s10-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Universal Gates · Minimum NAND for Half Adder",
        syllabusTopic: "NAND Synthesis",
        question: "What is the minimum number of `2`-input **NAND** gates needed to realize a complete **Half Adder** (`Sum = A XOR B` and `Carry = A . B` computed simultaneously from `A, B`)?",
        options: [
          "`4`",
          "`5`",
          "`6`",
          "`7`"
        ],
        answer: 1,
        explanation: "The standard `4`-NAND XOR structure (`g1 = ~(A.B)`, `g2 = ~(A.g1)`, `g3 = ~(B.g1)`, `Sum = ~(g2.g3)`) already computes `g1 = (A.B)'`! Inverting `g1` with `1` additional NAND gate gives `Carry = A.B`, taking exact `4 + 1 = 5` NAND gates!"
      },
      {
        id: "dl-s10-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NAND for Full Adder",
        syllabusTopic: "Full Adder Universal",
        question: "What is the minimum number of `2`-input **NAND** gates required to implement a complete **1-bit Full Adder** (`Sum` and `C_out` from `A, B, C_in`)?",
        answer: 9,
        explanation: "Using `2` shared-intermediate Half Adders (`4` gates for `A^B` plus `4` gates for `(A^B)^C_in`) and `1` final NAND combining the internal inverted carry signals `(A.B)'` and `((A^B).C_in)'` takes `4 + 4 + 1 = 9` NAND gates."
      },
      {
        id: "dl-s10-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Universal Gates · Two-Level SOP to NAND-NAND",
        syllabusTopic: "Two-Level Conversion",
        question: "To convert a minimized `2`-level **SOP** circuit (`AND-OR`) into an all-**NAND** circuit (assuming complemented literals `A', B', ...` are freely available), you simply:",
        options: [
          "Replace all AND and OR gates with **NAND gates directly** (`NAND-NAND` = `AND-OR`)",
          "Replace all gates with NOR gates",
          "Double every single gate",
          "Swap variables and constants"
        ],
        answer: 0,
        explanation: "By inserting double-inversion bubbles between Level-1 AND outputs and Level-2 OR inputs, Level-1 AND becomes NAND and Level-2 Negative-OR (`bubbles-in OR`) is ALSO a NAND gate!"
      },
      {
        id: "dl-s10-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NAND for `A B + C D`",
        syllabusTopic: "NAND Gate Counting",
        question: "Assuming literals `A, B, C, D` are available (uncomplemented), how many `2`-input **NAND** gates are minimally required to implement `F = A B + C D`?",
        answer: 3,
        explanation: "Use 2-level NAND-NAND directly: `g1 = ~(A.B)`, `g2 = ~(C.D)`, `F = ~(g1 . g2) = AB + CD`. Total = `3` `2`-input NAND gates."
      },
      {
        id: "dl-s10-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Universal Gates · 2-Input NAND & NOR Equivalence Identities",
        syllabusTopic: "Universal Identifications",
        question: "Which single `2`-input NAND / NOR realizations are **EXACTLY CORRECT**?",
        options: [
          "`NAND(A, A) = A'` and `NOR(A, A) = A'`",
          "`NAND(NAND(A, B), NAND(A, B)) = A . B` (`2` NAND gates for AND)",
          "`NOR(NOR(A, A), NOR(B, B)) = A . B` (`3` NOR gates for AND)",
          "`NAND(NAND(A, A), NAND(B, B)) = A' + B'`"
        ],
        answer: [0, 1, 2],
        explanation: "`NAND(A', B') = ~(A' . B') = A + B` (OR gate, NOT `A' + B'`). Options A, B, C are the exact canonical `NOT`, `AND` (`2` NAND), and `AND` (`3` NOR) constructions."
      },
      {
        id: "dl-s10-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NAND for 2:1 MUX",
        syllabusTopic: "MUX Universal Realization",
        question: "A `2:1` Multiplexer (`Y = S' I_0 + S I_1`) with inputs `I_0, I_1, S` (NO `S'` pre-inverted!) requires at minimum how many `2`-input **NAND** gates?",
        options: [
          "`3`",
          "`4`",
          "`5`",
          "`6`"
        ],
        answer: 1,
        explanation: "`g1 = ~(S)` (`1` gate), `g2 = ~(g1 . I_0)` (`1`), `g3 = ~(S . I_1)` (`1`), `Y = ~(g2 . g3)` (`1`) -> exact **`4`** `2`-input NAND gates!"
      },
      {
        id: "dl-s10-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Expression Evaluation of NAND Network",
        syllabusTopic: "NAND Tracing",
        question: "Consider the `2`-input NAND network: `g1 = NAND(A, B)`, `g2 = NAND(A, g1)`, `g3 = NAND(B, g1)`, `Y = NAND(g2, g3)`. Evaluate `Y` when `A = 1, B = 1` (`0` or `1`).",
        answer: 0,
        explanation: "This is the classic `4`-NAND `XOR` circuit (`Y = A XOR B`). Trace at `(1, 1)`: `g1 = ~(1.1) = 0`, `g2 = ~(1.0) = 1`, `g3 = ~(1.0) = 1`, `Y = ~(1.1) = 0` (`1 ^ 1 = 0`)."
      },
      {
        id: "dl-s10-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Universal Gates · POS to NOR-NOR Rule",
        syllabusTopic: "NOR-NOR Synthesis",
        question: "Which standard `2`-level form maps directly (one-to-one gate replacement, no extra inversions) onto a `2`-level **`NOR-NOR`** gate topology?",
        options: [
          "SOP (`AND-OR`)",
          "**POS (`OR-AND`)**",
          "XOR-AND (`ESOP`)",
          "AND-XOR"
        ],
        answer: 1,
        explanation: "Double-inverting Level-1 OR outputs and Level-2 AND inputs turns OR into NOR and Negative-AND (`bubbles-in AND`) into NOR — giving direct `POS -> NOR-NOR`."
      },
      {
        id: "dl-s10-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NAND for `(A + B) . C`",
        syllabusTopic: "Multi-Level NAND Count",
        question: "How many `2`-input **NAND** gates are minimally required to implement `F = (A + B) . C` (`= A C + B C`) assuming only uncomplemented `A, B, C` are given?",
        answer: 3,
        explanation: "Writing `F = A C + B C` (`2`-level SOP!) maps directly onto `3` `2`-input NAND gates: `g1 = ~(AC)`, `g2 = ~(BC)`, `F = ~(g1 . g2)`! (Notice factoring to `(A+B).C` via NAND would take `3` for OR + `2` for AND = `5`, whereas SOP takes only `3`!)."
      },
      {
        id: "dl-s10-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NOR Gates for XNOR",
        syllabusTopic: "NOR Synthesis",
        question: "Using ONLY `2`-input **NOR** gates (uncomplemented `A, B`), what is the minimum number of gates required for `F = A XNOR B`?",
        options: [
          "`3`",
          "`4`",
          "`5`",
          "`6`"
        ],
        answer: 1,
        explanation: "Dual of `4`-NAND XOR: `g1 = ~(A+B)`, `g2 = ~(A+g1)`, `g3 = ~(B+g1)`, `Y = ~(g2+g3) = A XNOR B` (`4` `2`-input NOR gates)."
      },
      {
        id: "dl-s10-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · NAND Equivalent of `~A . ~B`",
        syllabusTopic: "Gate Identification",
        question: "Suppose we build `F` using `g1 = NAND(A, A)`, `g2 = NAND(B, B)`, `g3 = NAND(g1, g2)`, `Y = NAND(g3, g3)`. How many of the `4` input pairs `(A, B)` output `Y = 1`?",
        answer: 1,
        explanation: "`g1 = A'`, `g2 = B'`, `g3 = ~(A'.B') = A + B`, `Y = ~(g3) = ~(A + B)` (i.e., **`A NOR B`**!), which outputs `1` on exact `1` pair `(0, 0)`."
      },
      {
        id: "dl-s10-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Universal Gates · Single-Literal NOR Shortcut",
        syllabusTopic: "Universal Gates Trick",
        question: "In a `NOR-NOR` realization of POS `F = (A + B)(C' + D) . E`, when a single-literal factor like `E` enters the final `NOR` gate directly (`no Level-1 gate needed` if `E'` is available!), what literal must be fed into the final `NOR` gate (`since bubbles-in AND = NOR`)?",
        options: [
          "`E`",
          "`E'` (complemented single literal)",
          "`1`",
          "`E . 0`"
        ],
        answer: 1,
        explanation: "Because Level-2 NOR acts as a Negative-AND (`~(X + Y + Z) = X' . Y' . Z'`), feeding `E'` directly produces `(E')' = E` cleanly!"
      },
      {
        id: "dl-s10-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NAND for 2-to-4 Decoder (Active Low vs High)",
        syllabusTopic: "Decoder NAND Synthesis",
        question: "A `2`-to-`4` active-**LOW** decoder (`outputs Y_i = ~(m_i)`) with NO enable takes inputs `A, B`. Using `2`-input NAND gates and inverters (`each NOT = 1 NAND`), how many `2`-input NAND gates suffice (`2` inverters + `4` minterm NANDs)?",
        answer: 6,
        explanation: "`A' = NAND(A, A)`, `B' = NAND(B, B)` (`2` gates), plus `4` active-LOW outputs `Y_0 = NAND(A', B')`, `Y_1 = NAND(A', B)`, `Y_2 = NAND(A, B')`, `Y_3 = NAND(A, B)` (`4` gates). Total = `2 + 4 = 6` `2`-input NAND gates."
      },
      {
        id: "dl-s10-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Universal Gates · NAND-only & NOR-only Completeness",
        syllabusTopic: "Gate Equivalences",
        question: "Which statements about `2`-input universal gates are **TRUE**?",
        options: [
          "Minimum `2`-input NAND gate count for `A . B . C . D` (using uncomplemented inputs) is `6`",
          "Minimum `2`-input NOR gate count for `A + B + C` is `2`",
          "Minimum `2`-input NOR gate count for `A + B` is `2`",
          "Minimum `2`-input NAND gates for `A XOR B` is `4`, whereas minimum `2`-input NOR gates for `A XOR B` is `5`"
        ],
        answer: [0, 2, 3],
        explanation: "`((AB)(CD))` takes `3` `2`-input ANDs = `3 * 2 = 6` `2`-input NANDs; `A + B` takes `2` `2`-input NORs (`3` inputs `A+B+C` takes `4` `2`-input NORs); `XOR` takes `4` NANDs or `5` NORs."
      },
      {
        id: "dl-s10-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · AOI to NAND Conversion",
        syllabusTopic: "SOP to NAND",
        question: "How many `2`-input **NAND** gates are minimally required to implement `F = A' B + A B'` (`XOR`) PLUS `G = A B` (`AND`) **sharing intermediate gates** (`Half Adder`), assuming only uncomplemented `A, B` are given?",
        answer: 5,
        explanation: "The `4`-NAND XOR computes `g1 = (AB)'` as its very first gate! Sharing `g1` and inverting it with `1` NAND gives `AB` in `4 + 1 = 5` `2`-input NAND gates total."
      },
      {
        id: "dl-s10-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Universal Gates · Constant-Tied Inverter Behavior",
        syllabusTopic: "Universal Inverter Tricks",
        question: "Suppose a `2`-input **NOR** gate has one input tied permanently to `0` (`LOW`) and the other input is signal `X`. What Boolean function does it compute?",
        options: [
          "`X` (buffer)",
          "`X'` (**NOT / inverter**)",
          "`0` constant",
          "`1` constant"
        ],
        answer: 1,
        explanation: "`NOR(X, 0) = ~(X + 0) = ~X` (whereas tying a NOR input to `1` forces `0` constant)."
      },
      {
        id: "dl-s10-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · Minimum NOR Gates for `2:1` MUX",
        syllabusTopic: "MUX NOR Synthesis",
        question: "Since `2:1` MUX `Y = S' I_0 + S I_1 = (S' + I_1)(S + I_0)` (dual form in POS!), using `2`-input **NOR** gates (`S'` takes `1`, `(S'+I_1)'` takes `1`, `(S+I_0)'` takes `1`, final combine `1`), how many `2`-input NOR gates minimally realize `Y`?",
        answer: 4,
        explanation: "Write MUX in POS `(S' + I_1)(S + I_0)`: `g1 = NOR(S, S) = S'`, `g2 = NOR(g1, I_1)`, `g3 = NOR(S, I_0)`, `Y = NOR(g2, g3)` -> exact `4` `2`-input NOR gates!"
      },
      {
        id: "dl-s10-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Universal Gates · AOI Gate Equivalent",
        syllabusTopic: "Multi-Level Synthesis",
        question: "Using ONLY `2`-input **NAND** gates (with inputs `A, B` uncomplemented), can you build `OR(A, B)` in fewer than `3` gates?",
        options: [
          "Yes, `1` gate suffices",
          "Yes, `2` gates suffice",
          "**No**, minimum is **`3`** `2`-input NAND gates (`~A`, `~B`, then `NAND(~A, ~B)`)",
          "It is impossible with NAND gates"
        ],
        answer: 2,
        explanation: "`A + B` requires inverting BOTH `A` and `B` (`2` NANDs) before combining (`1` NAND) -> strict minimum is `3` `2`-input NAND gates."
      },
      {
        id: "dl-s10-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Universal Gates · 3-Input Function Minimal NAND Count",
        syllabusTopic: "Gate Counting",
        question: "Consider `F(A, B, C) = A B' + A C' = A (B' + C') = A . (~(B . C))`. Using ONLY `2`-input **NAND** gates (`A, B, C` uncomplemented), what is the **minimum number of `2`-input NAND gates** needed to implement `F`?",
        answer: 3,
        explanation: "Notice `~(B . C)` is a single NAND gate `g1 = NAND(B, C)`! Then `F = A . g1` takes `1` `2`-input AND (`2` NANDs: `g2 = NAND(A, g1)`, `F = NAND(g2, g2)`). Total = `1 + 2 = 3` `2`-input NAND gates!"
      }
    ]
  },

  // =========================================================================
  // SET 11: Adders & Subtractors (Half/Full, Ripple Carry, Carry Look-Ahead)
  // =========================================================================
  {
    setIndex: 10,
    title: "Set 11: Adders & Subtractors (Half/Full, Ripple Carry, Carry Look-Ahead)",
    subtitle: "Covers Half/Full Adder & Subtractor Boolean equations, Ripple-Carry Adder (`O(n)`) critical delay, and Carry Look-Ahead (`P_i, G_i`) parallel fan-in and delay analysis.",
    checklist: [
      "Half Adder (`S = A^B, C = AB`), Full Adder (`S = A^B^C_in, C_out = AB + C_in(A^B)`)",
      "Half Subtractor (`D = A^B, B_out = A'B`), Full Subtractor (`B_out = A'B + B_in(~(A^B))`)",
      "CLA: Generate `G_i = A_i B_i`, Propagate `P_i = A_i ^ B_i` (or `A_i + B_i`), constant-level `C_{i+1}`!",
    ],
    traps: [
      "In a `n`-bit **Ripple Carry Adder (RCA)**, the worst-case delay for `C_out` (and MSB `S_{n-1}`) is `2*n` gate levels (or `n * t_carry` for MSB `C_n`, wait: `S_{n-1}` is `(n-1)*t_carry + t_sum`!).",
      "In a **Carry Look-Ahead (CLA)** `n`-bit adder (`1` level for `P_i, G_i`, `2` levels for all carries `C_i` via SOP `AND-OR`, `1` level for `S_i = P_i ^ C_i`), carry generation takes exact **2** logic levels regardless of `n` (ignoring fan-in limits)!",
    ],
    questions: [
      {
        id: "dl-s11-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adders · Full Subtractor Borrow Expression",
        syllabusTopic: "Full Subtractor",
        question: "In a `1`-bit **Full Subtractor** computing `A - B - B_in`, what is the minimized Boolean expression for **Borrow-Out (`B_out`)**?",
        options: [
          "`A B + B_in (A + B)`",
          "`A' B + B_in (A' + B)` (or `A' B + B_in (A XNOR B)`)",
          "`A XOR B XOR B_in`",
          "`A' B' + B_in`"
        ],
        answer: 1,
        explanation: "Difference `D = A ^ B ^ B_in`. Borrowing occurs when `A < B + B_in`: `A' B + A' B_in + B B_in = A' B + B_in (A' + B) = A' B + B_in (~(A ^ B))`."
      },
      {
        id: "dl-s11-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Ripple Carry Delay Calculation",
        syllabusTopic: "Ripple Carry Adder Timing",
        question: "Each Full Adder inside an `8`-bit Ripple Carry Adder takes `2 ns` to produce `C_out` from `C_in` and `3 ns` to produce `Sum` from `C_in` (once `A_i, B_i` are settled at `t = 0`, assuming bit 0's `C_out` settles at `2 ns`). At what time (in `ns`) are ALL `8` Sum bits and final `C_8` stable?",
        answer: 17,
        explanation: "`C_0 -> C_1` (`2 ns`), ..., `C_7` settles at `7 * 2 = 14 ns`. Final `C_8` settles at `8 * 2 = 16 ns`, while final `S_7` takes `14 + 3 = 17 ns` (`max(16, 17) = 17 ns`)!"
      },
      {
        id: "dl-s11-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Carry Look-Ahead CLA AND-Gate Count",
        syllabusTopic: "Carry Look-Ahead Adder",
        question: "In a `4`-bit Carry Look-Ahead (CLA) unit generating `C_1, C_2, C_3, C_4` from `(P_0..P_3, G_0..G_3, C_0)` using 2-level `AND-OR` equations (`C_1 = G_0 + P_0 C_0`, `C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0`, ..., `C_4 = G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0`), how many **total AND gates** (of any fan-in `2..5`) are required across `C_1, C_2, C_3, C_4`?",
        answer: 10,
        explanation: "`C_1` uses `1` AND term (`P_0 C_0`); `C_2` uses `2` AND terms; `C_3` uses `3` AND terms; `C_4` uses `4` AND terms (`P_3 G_2, ..., P_3 P_2 P_1 P_0 C_0`). Total AND gates = `1 + 2 + 3 + 4 = 10` (`n(n+1)/2`)."
      },
      {
        id: "dl-s11-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adders · Full Adder Construction From Half Adders",
        syllabusTopic: "Full Adder Composition",
        question: "A `1`-bit Full Adder can be built cleanly using:",
        options: [
          "`1` Half Adder + `1` AND gate",
          "`2` Half Adders + `1` **OR** gate",
          "`2` Half Adders + `1` XOR gate",
          "`1` Half Subtractor + `1` OR gate"
        ],
        answer: 1,
        explanation: "HA1 produces `S_1 = A ^ B` and `C_1 = AB`; HA2 produces `Sum = S_1 ^ C_in` and `C_2 = S_1 C_in`; combining carries `C_out = C_1 + C_2` requires `1` OR gate."
      },
      {
        id: "dl-s11-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Full Adder Minterm Count",
        syllabusTopic: "Full Adder Truth Table",
        question: "For a `1`-bit Full Adder (`inputs A, B, C_in`), on how many of the `8` input combinations do **BOTH `Sum = 1` AND `C_out = 1`** simultaneously?",
        answer: 1,
        explanation: "`Sum = 1` and `C_out = 1` simultaneously means binary output `C_out Sum = 11_2 = 3`, which happens ONLY when `A + B + C_in = 3` (`(1, 1, 1)` -> `1` input row)."
      },
      {
        id: "dl-s11-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Adders · CLA Propagate & Generate Identities",
        syllabusTopic: "Carry Look-Ahead",
        question: "In Carry Look-Ahead addition (`G_i = A_i . B_i`), which statements are **TRUE**?",
        options: [
          "Choice `P_i = A_i XOR B_i` allows reusing `P_i` directly to compute final sum bit `S_i = P_i XOR C_i`",
          "Choice `P_i = A_i + B_i` (`OR`) ALSO produces the exact same carries `C_{i+1}` as `A_i XOR B_i`",
          "If `G_i = 1`, bit position `i` unconditionally generates carry-out `C_{i+1} = 1` regardless of `C_i`",
          "`C_4` in a 4-bit CLA requires `4` sequential ripple stages of delay"
        ],
        answer: [0, 1, 2],
        explanation: "When `A_i = B_i = 1`, `G_i = 1` already forces `C_{i+1} = 1`, so whether `P_i` is `0` (`XOR`) or `1` (`OR`) leaves `G_i + P_i C_i` unchanged! CLA computes `C_4` in `O(1)` (`2` gate levels) once `P, G` are ready, NOT 4 sequential stages."
      },
      {
        id: "dl-s11-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Adders · Half Subtractor Self-Complement",
        syllabusTopic: "Subtractors",
        question: "Compare the `Difference (D)` output of a Half Subtractor (`A - B`) and the `Sum (S)` output of a Half Adder (`A + B`):",
        options: [
          "They are complements of each other",
          "**They are IDENTICAL (`A XOR B`)**",
          "`D = A . B'` whereas `S = A XOR B`",
          "`D = A XNOR B`"
        ],
        answer: 1,
        explanation: "Both `Sum` and `Difference` compute modulo-2 addition `A XOR B`; only `Carry = A B` vs `Borrow = A' B` differ."
      },
      {
        id: "dl-s11-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Array Multiplier Gate Count / Carry Save",
        syllabusTopic: "4-Bit Binary Adder",
        question: "To build an `n`-bit Ripple Carry Adder for adding two `8`-bit unsigned numbers `(A_7..A_0)` and `(B_7..B_0)` with external `C_in = 0` using ONLY **Full Adders** and **Half Adders**, if bit `0` uses `1` Half Adder and bits `1..7` use Full Adders, how many **total Half Adders** are used in the `2`-HA construction of those `7` Full Adders plus bit `0` (`7 * 2 + 1`)?",
        answer: 15,
        explanation: "`7` Full Adders × `2` Half Adders each + `1` Half Adder at bit `0` = `14 + 1 = 15` Half Adders total (plus `7` OR gates)."
      },
      {
        id: "dl-s11-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adders · 4-Bit Adder/Subtractor Control Signal",
        syllabusTopic: "Adder-Subtractor Unit",
        question: "In the standard `4`-bit 2's complement Adder/Subtractor (`M = 0` for `A + B`, `M = 1` for `A - B`), signal `M` connects to:",
        options: [
          "`C_in` of LSB AND one input of an `XOR` gate on every `B_i` bit",
          "One input of an `AND` gate on `A_i` only",
          "`C_out` of MSB directly",
          "Clear pins of registers"
        ],
        answer: 0,
        explanation: "`B_i XOR M` passes `B` (`M = 0`) or `~B` (`M = 1`), while `C_in = M` adds `+1` in subtraction mode to compute `A + ~B + 1 = A - B`."
      },
      {
        id: "dl-s11-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Carry Look-Ahead Fan-In Maximum",
        syllabusTopic: "Carry Look-Ahead Fan-in",
        question: "In a standard `4`-bit CLA generating `C_4 = G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0`, what is the **maximum fan-in** (number of inputs on the widest `AND` or `OR` gate) in the `C_4` expression?",
        answer: 5,
        explanation: "The `OR` gate sums `5` product terms, and the last product term `P_3 P_2 P_1 P_0 C_0` also ANDs `5` literals — so max fan-in = `5` (`n + 1`)."
      },
      {
        id: "dl-s11-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Adders · Full Adder Carry Majority Identity",
        syllabusTopic: "Full Adder Logic",
        question: "The Carry-Out `C_out(A, B, C_in)` of a Full Adder is mathematically identical to which function?",
        options: [
          "`3`-input Parity (`A XOR B XOR C_in`)",
          "`3`-input **Majority** (`AB + BC_in + AC_in`) — outputs `1` iff at least `2` inputs are `1`",
          "`3`-input AND (`A B C_in`)",
          "`3`-input NOR"
        ],
        answer: 1,
        explanation: "`A + B + C_in >= 2` produces a carry-out (`C_out = 1`), which is the exact definition of the 3-input Majority gate `AB + BC_in + AC_in`."
      },
      {
        id: "dl-s11-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Carry-Save Addition (CSA) Stage Speed",
        syllabusTopic: "Carry-Save Adder",
        question: "A `16`-bit **Carry-Save Adder (CSA)** reduces `3` `16`-bit operands `(X, Y, Z)` into `2` `16`-bit outputs `(Partial Sum S, Shifted Carry C)` without propagating carries horizontally across bits. How many independent `1`-bit Full Adders work in parallel (`1` FA delay total!)?",
        answer: 16,
        explanation: "Bit `i` uses one standalone Full Adder computing `(S_i, C_{i+1})` independently of all other bits, requiring `16` parallel Full Adders with `O(1)` delay (`1` FA delay!)."
      },
      {
        id: "dl-s11-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adders · Full Subtractor With Half Subtractors",
        syllabusTopic: "Full Subtractor Design",
        question: "Just as a Full Adder uses `2` Half Adders + `1` OR gate, how is a **Full Subtractor (`A - B - B_in`)** constructed?",
        options: [
          "`2` Half Subtractors + `1` **OR** gate combining the two intermediate borrow-outs",
          "`2` Half Subtractors + `1` AND gate",
          "`1` Half Subtractor + `1` Half Adder",
          "`2` Half Adders + `1` NOR gate"
        ],
        answer: 0,
        explanation: "HS1 computes `A - B -> (D_1, b_1)`, HS2 computes `D_1 - B_in -> (Diff, b_2)`, and `B_out = b_1 + b_2` via `1` OR gate."
      },
      {
        id: "dl-s11-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Block Carry Look-Ahead 16-bit Hierarchy",
        syllabusTopic: "Hierarchical CLA",
        question: "A `16`-bit adder is built using `4` identical `4`-bit CLA blocks in ripple-carry between blocks (i.e., `4`-bit CLA inside each block, rippling `C_4 -> C_8 -> C_12 -> C_16`). If `P_i, G_i` settle in `1 ns`, `C_4` inside block 0 settles in `2 ns` from `C_0` (`C_4` uses 2 levels = `2 ns`!), and each next block's `C_{out}` also takes `2 ns` from its `C_{in}` (`2` gate levels from `C_{in}` once `P/G` are ready!), plus final Sum `XOR` takes `1 ns`, when does MSB `S_{15}` settle (in `ns`)?",
        answer: 10,
        explanation: "`P/G` ready at `1 ns`. `C_4` at `1 + 2 = 3 ns`; `C_8` at `3 + 2 = 5 ns`; `C_12` at `5 + 2 = 7 ns`. Inside block 3, `C_{15}` (same `2` levels as `C_16` from `C_{12}`) settles at `7 + 2 = 9 ns`, then `S_{15} = P_{15} ^ C_{15}` settles at `9 + 1 = 10 ns`!"
      },
      {
        id: "dl-s11-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Adders · Full Adder Symmetry & Input Negation",
        syllabusTopic: "Full Adder Identities",
        question: "For a `1`-bit Full Adder `(Sum, C_out) = FA(A, B, C_in)`, which identities are **ALWAYS TRUE**?",
        options: [
          "`FA(A, B, C_in)` is completely **symmetric** (any permutation of inputs `(A, B, C_in)` yields identical `(Sum, C_out)`)",
          "Complementing ALL `3` inputs `(A', B', C_in')` complements BOTH `Sum` and `C_out` (**both Sum and Carry are self-dual!**)",
          "`C_out(A, B, C_in)` is a monotone positive function (`no inverters needed`!)",
          "`Sum(A, B, C_in)` requires NO inverters ONLY if `XOR` is unavailable"
        ],
        answer: [0, 1, 2],
        explanation: "Complementing all `3` inputs flips `(A')^(B')^(C_in') = ~(A^B^C_in)`, so `Sum` IS self-dual; `C_out = Majority-3` is BOTH self-dual and strictly monotone (`AB + BC_in + AC_in` uses NO `NOT` gates). `Sum` (`XOR`) is non-monotone and requires inversion."
      },
      {
        id: "dl-s11-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Serial Binary Adder Flip-Flop Cycles",
        syllabusTopic: "Serial Adder",
        question: "In a **bit-serial adder** adding two `16`-bit integers stored in `16`-bit shift registers (`1` Full Adder + `1` D Flip-Flop storing carry), how many clock pulses are required to complete the `16`-bit addition (`storing all 16 sum bits`)?",
        answer: 16,
        explanation: "One bit pair `(A_i, B_i)` is added per clock cycle (from LSB `i = 0` to MSB `i = 15`), taking exact `16` clock cycles (`1` cycle per bit)."
      },
      {
        id: "dl-s11-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Adders · BCD Adder Circuit Stage Count",
        syllabusTopic: "BCD Adder Architecture",
        question: "In a standard `1`-digit `4`-bit BCD adder (`using two 4-bit binary adders`), when does the second binary adder add `0110` (`+6`) instead of `0000`?",
        options: [
          "Whenever `K` (`carry-out` of Adder 1) = `1` OR `Z_3 Z_2 = 1` OR `Z_3 Z_1 = 1` (`K + Z_3 Z_2 + Z_3 Z_1`)",
          "Whenever `Z_3 = 1` only",
          "Whenever `Z_0 = 1`",
          "Always on every BCD addition"
        ],
        answer: 0,
        explanation: "Invalid 4-bit binary sums `10..15` (`1010..1111`) satisfy `Z_3 . (Z_2 + Z_1) = 1`, and sums `>= 16` trigger `K = 1` — giving correction signal `C_BCD = K + Z_3 Z_2 + Z_3 Z_1`."
      },
      {
        id: "dl-s11-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Propagate/Generate Bit Values",
        syllabusTopic: "CLA Signal Computation",
        question: "Two `4`-bit numbers `A = 1011_2` and `B = 0110_2` (`bits 3..0`) are fed to a `4`-bit CLA (`C_0 = 1`). Using `G_i = A_i B_i` and `P_i = A_i XOR B_i`, what is the decimal value of the `4`-bit pattern `(G_3 G_2 G_1 G_0)_2`?",
        answer: 2,
        explanation: "Bitwise AND of `1011` (`A`) and `0110` (`B`) is `0010_2`, whose unsigned decimal value is `2`."
      },
      {
        id: "dl-s11-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Adders · Incrementer Circuit Simplicity",
        syllabusTopic: "Arithmetic Circuits",
        question: "To build a dedicated `n`-bit `+1` **Incrementer** (`Y = X + 1`), you can simplify `n` Full Adders down to:",
        options: [
          "`n` **Half Adders** (feeding `1` into `C_in` of HA 0, and `C_out` of HA `i` into HA `i+1`)",
          "`n` Full Subtractors",
          "`n` `4:1` Multiplexers",
          "`1` Half Adder only regardless of `n`"
        ],
        answer: 0,
        explanation: "Since only one `n`-bit input `X` exists plus a carry chain (`B_i = 0` for `i >= 1` and `1` at `i = 0`), every stage simplifies to a `2`-input Half Adder (`n` HAs total)."
      },
      {
        id: "dl-s11-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Adders · Carry-Select Adder Block Delay",
        syllabusTopic: "Fast Adders",
        question: "Suppose an `8`-bit **Carry-Select Adder** splits into a `4`-bit low ripple block and two duplicate `4`-bit high ripple blocks (computing `C_in = 0` and `C_in = 1` in parallel), followed by `2:1` MUXes selecting the upper sums/carry. If a `4`-bit ripple block takes `8 ns` and the `2:1` MUX takes `2 ns`, what is the total delay (in `ns`) of the `8`-bit Carry-Select Adder?",
        answer: 10,
        explanation: "Both the low `4`-bit adder and the two speculative high `4`-bit adders finish in parallel at `t = 8 ns`. Then `C_4` drives the `2:1` MUXes in `2 ns`, completing all upper sum bits at `8 + 2 = 10 ns` (vs `16 ns` for full `8`-bit RCA!)."
      }
    ]
  }
];
