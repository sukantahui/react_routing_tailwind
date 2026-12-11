// GATE CSE Digital Logic Question Sets: Sets 2 to 6 (20 GATE Qs per set = 100 Qs)

export const DL_SETS_2_TO_6 = [
  // =========================================================================
  // SET 2: Number Systems & Base Conversions
  // =========================================================================
  {
    setIndex: 1,
    title: "Set 2: Number Systems & Base Conversions (Binary, Octal, Hex, Radixes)",
    subtitle: "Covers positional radix representation, fractional binary conversions, solving unknown base equations, octal-hexadecimal shortcuts, and fixed-point precision.",
    checklist: [
      "Integer & fractional conversion between bases 2, 8, 10, 16, and arbitrary base r",
      "Solving unknown base equations like (211)_r = (152)_8 cleanly",
      "Direct 3-bit octal & 4-bit hexadecimal grouping without decimal detour",
    ],
    traps: [
      "When solving base equations `(d_2 d_1 d_0)_r = value`, EVERY digit `d_i` MUST satisfy `d_i < r` (`max digit < r`), which immediately rules out spurious small roots of the quadratic!",
      "In binary-to-hex conversion on fractional numbers like `10110.101_2`, pad **left** of the radix point with leading zeros (`0001 0110`), and pad **right** of the radix point with trailing zeros (`1010`), giving `16.A_16` — NOT `16.5_16`!",
    ],
    questions: [
      {
        id: "dl-s2-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Number Systems · Unknown Radix Solve",
        syllabusTopic: "Base Equations",
        question: "If `(123)_5 = (x3)_y`, how many pairs `(x, y)` of valid base-`y` representations exist where `y < 15` and `x >= 1` is a valid digit in base `y`?",
        answer: 1,
        explanation: "`(123)_5 = 1(25) + 2(5) + 3 = 38`. We need `x*y + 3 = 38 => x*y = 35` with `y > max(x, 3)` and `y < 15`. Checking divisors of `35`: `(x=7, y=5)` fails `x < y`; only `(x=5, y=7)` is valid (`1` pair)."
      },
      {
        id: "dl-s2-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Number Systems · Binary to Hex Fractional Padding",
        syllabusTopic: "Binary-Hexadecimal Conversion",
        question: "What is the hexadecimal representation of binary number `(1101110.101)_2`?",
        options: [
          "`(6E.5)_16`",
          "`(6E.A)_16`",
          "`(D6.A)_16`",
          "`(6E.2)_16`"
        ],
        answer: 1,
        explanation: "Group 4 bits around decimal point: `0110 1110 . 1010` = `6 E . A` (`1010_2 = 10_10 = A_16`)."
      },
      {
        id: "dl-s2-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Base Equation Quadratic",
        syllabusTopic: "Positional Base Equations",
        question: "In a particular radix `r`, `(302)_r = (6E)_16` where `(6E)_16` is hexadecimal. What is the integer value of radix `r`?",
        answer: 6,
        explanation: "`(6E)_16 = 6*16 + 14 = 110`. Solving `3*r^2 + 0*r + 2 = 110 => 3*r^2 = 108 => r^2 = 36 => r = 6`."
      },
      {
        id: "dl-s2-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Number Systems · Octal to Binary Bits",
        syllabusTopic: "Octal Representation",
        question: "What is the decimal value of octal `(34.4)_8`?",
        options: [
          "`28.25`",
          "`28.5`",
          "`26.5`",
          "`32.4`"
        ],
        answer: 1,
        explanation: "`3 * 8 + 4 + 4 * (1 / 8) = 24 + 4 + 0.5 = 28.5`."
      },
      {
        id: "dl-s2-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Exact Fraction Representation in Binary",
        syllabusTopic: "Fractional Conversions",
        question: "Consider decimal number `19.625`. When represented in unsigned binary `b_4 b_3 b_2 b_1 b_0 . b_{-1} b_{-2} b_{-3}`, how many total `1` bits appear in the entire binary representation?",
        answer: 5,
        explanation: "`19 = 16 + 2 + 1 = 10011_2` (`3` ones); `0.625 = 0.5 + 0.125 = .101_2` (`2` ones). Combined `10011.101_2` contains `3 + 2 = 5` ones."
      },
      {
        id: "dl-s2-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Number Systems · Valid Base Equivalences",
        syllabusTopic: "Radix Arithmetic",
        question: "Which of the following base representations evaluate to the **SAME** decimal value `45`?",
        options: [
          "`(101101)_2`",
          "`(55)_8`",
          "`(2D)_16`",
          "`(112)_6`"
        ],
        answer: [0, 1, 2],
        explanation: "`101101_2 = 32+8+4+1 = 45`; `55_8 = 40+5 = 45`; `2D_16 = 32+13 = 45`. Meanwhile `112_6 = 36+6+2 = 44 != 45`."
      },
      {
        id: "dl-s2-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Subtraction in Unknown Base",
        syllabusTopic: "Radix Arithmetic",
        question: "In some base `b`, the subtraction `(64)_b - (27)_b = (35)_b` holds cleanly. What is the base `b`?",
        answer: 8,
        explanation: "`(6b + 4) - (2b + 7) = 3b + 5 => 4b - 3 = 3b + 5 => b = 8` (all digits `< 8`)."
      },
      {
        id: "dl-s2-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Number Systems · Non-Terminating Binary Fractions",
        syllabusTopic: "Fractional Radixes",
        question: "Which decimal fraction has an **exact finite (terminating)** expansion in binary (base 2)?",
        options: [
          "`0.1` (`1/10`)",
          "`0.2` (`1/5`)",
          "`0.375` (`3/8`)",
          "`0.3` (`3/10`)"
        ],
        answer: 2,
        explanation: "A reduced rational `p/q` terminates in base `2` iff `q` has only prime factors dividing `2` (`q = 2^k`). `3/8 = 3/2^3 = 0.011_2` terminates, whereas `1/10`, `1/5`, `3/10` contain prime factor `5`."
      },
      {
        id: "dl-s2-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Minimum Bits Needed",
        syllabusTopic: "Unsigned Range",
        question: "What is the minimum number of bits required to represent any unsigned integer in the inclusive range `[0, 1000]`?",
        answer: 10,
        explanation: "`2^9 - 1 = 511 < 1000 <= 1023 = 2^10 - 1`, so `10` bits are required."
      },
      {
        id: "dl-s2-q10",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Number Systems · Quadratic Radix Equation",
        syllabusTopic: "Base Equations",
        question: "What base `r` makes the quadratic equation `x^2 - 11*x + 22 = 0` (coefficients written in base `r`) have solutions `x = 3` and `x = 6` (in base `r`)?",
        options: [
          "`7`",
          "`8`",
          "`9`",
          "`10`"
        ],
        answer: 1,
        explanation: "Sum of roots in base `r`: `3 + 6 = (11)_r => 9 = 1*r + 1 => r = 8` (also product `3 * 6 = 18 = (22)_8 = 2*8 + 2`, consistent!)."
      },
      {
        id: "dl-s2-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Hexadecimal Addition Carry Count",
        syllabusTopic: "Hexadecimal Arithmetic",
        question: "Compute `(2F)_16 + (3A)_16` and express the sum in **decimal**.",
        answer: 105,
        explanation: "`(2F)_16 = 2*16 + 15 = 47`; `(3A)_16 = 3*16 + 10 = 58`. Sum = `47 + 58 = 105` (`(69)_16 = 6*16 + 9 = 105`)."
      },
      {
        id: "dl-s2-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Number Systems · Parity & Divisibility in Base 2",
        syllabusTopic: "Binary Properties",
        question: "An unsigned binary integer `N` is divisible by `8` if and only if:",
        options: [
          "Its total number of `1` bits is divisible by `8`",
          "Its `3` least significant bits (LSBs) are all `0`",
          "Its MSB is `0`",
          "Its alternating bit sum is `0`"
        ],
        answer: 1,
        explanation: "`8 = 2^3`, so a binary integer is a multiple of `8` iff its bottom `3` bit positions (`2^2, 2^1, 2^0`) are all `0`."
      },
      {
        id: "dl-s2-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Base-4 Digit Sum Conversion",
        syllabusTopic: "Power-of-2 Bases",
        question: "Convert hexadecimal `(B7)_16` into base `4` `(d_3 d_2 d_1 d_0)_4`. What is the sum of its base-`4` digits `d_3 + d_2 + d_1 + d_0`?",
        answer: 9,
        explanation: "`(B7)_16 = 1011 0111_2`. Grouping by 2 bits for base 4 gives `10 11 01 11` = `(2313)_4`. Sum of digits = `2 + 3 + 1 + 3 = 9`."
      },
      {
        id: "dl-s2-q14",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Number Systems · Negative Base / Arbitrary Radix Properties",
        syllabusTopic: "Base Systems",
        question: "In positional number system with positive integer radix `r >= 2`, which statements are **TRUE**?",
        options: [
          "The largest single-digit integer is `r - 1`",
          "Multiplying a number by `r` shifts all digits one position left and appends `0`",
          "Dividing an integer by `r^k` discards the `k` least significant digits to give the floor quotient",
          "Every integer requires MORE digits in base `16` than in base `8`"
        ],
        answer: [0, 1, 2],
        explanation: "Larger base uses FEWER digits (`ceil(log_{16} N) <= ceil(log_8 N)`), so Option D is false while A, B, and C hold for all bases `r >= 2`."
      },
      {
        id: "dl-s2-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Base-12 Conversion Value",
        syllabusTopic: "General Base Conversion",
        question: "Let `(A4)_12` be a base-12 integer (`A = 10`). What is its equivalent value in decimal (base 10)?",
        answer: 124,
        explanation: "`(A4)_12 = 10 * 12 + 4 = 124`."
      },
      {
        id: "dl-s2-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Number Systems · Radix Complement Definition",
        syllabusTopic: "Complements",
        question: "For an `n`-digit unsigned integer `N` in base `r`, the **diminished radix complement** (`(r - 1)`'s complement) of `N` is defined as:",
        options: [
          "`r^n - N`",
          "`(r^n - 1) - N`",
          "`N - r^n`",
          "`r^(n - 1) - N`"
        ],
        answer: 1,
        explanation: "Subtracting each digit from `r - 1` computes `(r^n - 1) - N` (e.g., 1's complement in base 2, 9's complement in base 10)."
      },
      {
        id: "dl-s2-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Binary Shifting & Arithmetic",
        syllabusTopic: "Binary Arithmetic",
        question: "Convert `(75)_8` to decimal and add `(2A)_16` to it. What is the **decimal sum**?",
        answer: 103,
        explanation: "`(75)_8 = 7*8 + 5 = 61`; `(2A)_16 = 2*16 + 10 = 42`. Total = `61 + 42 = 103`."
      },
      {
        id: "dl-s2-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Number Systems · Octal vs Hex Direct Conversion",
        syllabusTopic: "Base Conversions",
        question: "What is the hexadecimal equivalent of octal `(637)_8`?",
        options: [
          "`(19F)_16`",
          "`(1A7)_16`",
          "`(31F)_16`",
          "`(18F)_16`"
        ],
        answer: 0,
        explanation: "`(637)_8 = 110 011 111_2 = 0001 1001 1111_2 = (19F)_16`."
      },
      {
        id: "dl-s2-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Number Systems · Balanced Ternary / Base 3",
        syllabusTopic: "Arbitrary Radix",
        question: "What is the largest decimal integer representable by a `4`-trit unsigned **ternary (base-3)** number?",
        answer: 80,
        explanation: "`(2222)_3 = 3^4 - 1 = 81 - 1 = 80`."
      },
      {
        id: "dl-s2-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Number Systems · Negative Fractional Conversion",
        syllabusTopic: "Fractional Conversions",
        question: "What is `(0.3)_4` (in base `4`) expressed as a decimal fraction?",
        options: [
          "`0.30`",
          "`0.75`",
          "`0.60`",
          "`0.50`"
        ],
        answer: 1,
        explanation: "`(0.3)_4 = 3 * 4^(-1) = 3 / 4 = 0.75`."
      }
    ]
  },

  // =========================================================================
  // SET 3: Signed Representations (Sign-Magnitude, 1's & 2's Complement, IEEE 754)
  // =========================================================================
  {
    setIndex: 2,
    title: "Set 3: Signed Representations (Sign-Magnitude, 1's & 2's Complement, IEEE 754)",
    subtitle: "Covers n-bit signed integer ranges, uniqueness of zero, sign extension, 2's complement negation traps (`-2^(n-1)`), and IEEE 754 single-precision floating point.",
    checklist: [
      "Sign-Magnitude vs 1's Complement vs 2's Complement ranges & zero counts",
      "Sign extension from m bits to n bits preserving numeric value",
      "IEEE 754 32-bit float: 1 sign + 8 exponent (bias 127) + 23 mantissa",
    ],
    traps: [
      "Sign-Magnitude and 1's Complement BOTH have **TWO zeros** (`+0` and `-0`) and symmetric range `[-(2^(n-1)-1) .. +(2^(n-1)-1)]`; only 2's complement has a **unique zero** (`000...0`) and extra minimum value `-2^(n-1)`!",
      "In 2's complement, `(-1) * (-2^(n-1))` overflows back to `-2^(n-1)` because `+2^(n-1)` cannot be represented in `n` bits (`INT_MIN` has no positive counterpart!).",
    ],
    questions: [
      {
        id: "dl-s3-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Signed Numbers · 2's Complement Minimum Value",
        syllabusTopic: "2's Complement Range",
        question: "What is the **smallest (most negative)** decimal integer representable in `10`-bit signed 2's complement form?",
        answer: -512,
        explanation: "`n`-bit 2's complement range is `[-2^(n-1), 2^(n-1) - 1]`. For `n = 10`, minimum is `-2^9 = -512`."
      },
      {
        id: "dl-s3-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Signed Numbers · Zero Representations",
        syllabusTopic: "1's vs 2's Complement",
        question: "In `8`-bit **1's complement** representation, what decimal value does binary pattern `1111 1111` represent?",
        options: [
          "`-1`",
          "`-127`",
          "`-0` (`0`)",
          "`255`"
        ],
        answer: 2,
        explanation: "Bitwise inverting `1111 1111` gives `0000 0000`, so `1111 1111` represents `-0` in 1's complement (whereas it is `-1` in 2's complement!)."
      },
      {
        id: "dl-s3-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · Weighted Polynomial Formula for 2's Complement",
        syllabusTopic: "2's Complement Decoding",
        question: "A `6`-bit 2's complement number has bit pattern `101101` (`b_5 b_4 b_3 b_2 b_1 b_0`). What is its **decimal integer value**?",
        answer: -19,
        explanation: "MSB `b_5` has weight `-2^5 = -32`: value = `-32 + 0*16 + 8 + 4 + 0 + 1 = -32 + 13 = -19`."
      },
      {
        id: "dl-s3-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · Sign Extension Rule",
        syllabusTopic: "Sign Extension",
        question: "A `4`-bit 2's complement number `1010` (`-6`) is **sign-extended** to `8` bits. What is the resulting `8`-bit pattern?",
        options: [
          "`0000 1010`",
          "`1111 1010`",
          "`1000 1010`",
          "`1010 1111`"
        ],
        answer: 1,
        explanation: "Sign extension replicates the sign bit (`1` here) into all upper positions: `1111 1010` (`-128 + 64 + 32 + 16 + 8 + 2 = -6`)."
      },
      {
        id: "dl-s3-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · IEEE 754 Single Precision Exponent Bias",
        syllabusTopic: "IEEE 754 Floating Point",
        question: "In IEEE 754 32-bit single-precision format (`1` sign, `8` biased exponent with bias `127`, `23` fraction bits), what decimal number is represented by hex word `0xC1200000`?",
        answer: -10,
        explanation: "`0xC1200000 = 1 10000010 010000000...`: Sign `1` (`negative`), Biased Exp = `10000010_2 = 130` (`true exp = 130 - 127 = 3`), Mantissa `1.01_2 = 1.25`. Value = `-1.25 * 2^3 = -10`."
      },
      {
        id: "dl-s3-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · Comparison Across Representations",
        syllabusTopic: "Signed Representations",
        question: "Comparing `n`-bit Sign-Magnitude (`SM`), `1`'s Complement (`1C`), and `2`'s Complement (`2C`) for `n >= 2`, which statements are **TRUE**?",
        options: [
          "All non-negative integers `>= 0` have identical bit patterns across `SM`, `1C`, and `2C`",
          "`2C` can represent `2^n` distinct integer values, whereas `SM` and `1C` represent only `2^n - 1` distinct integers",
          "`SM` and `1C` have the exact same representable integer range `[-(2^(n-1)-1), +(2^(n-1)-1)]`",
          "`2C` represents `+2^(n - 1)`"
        ],
        answer: [0, 1, 2],
        explanation: "Positive values have `MSB = 0` and identical binary encoding across all three. `2C` avoids duplicate zero (`2^n` distinct integers) reaching `-2^(n-1)`, while `+2^(n-1)` overflows in `n` bits."
      },
      {
        id: "dl-s3-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Signed Numbers · Minimum Bits for Signed Range",
        syllabusTopic: "2's Complement Sizing",
        question: "What is the minimum number of bits required in 2's complement representation to cover EVERY integer from `-100` to `+100` inclusive?",
        options: [
          "`7` bits",
          "`8` bits",
          "`9` bits",
          "`10` bits"
        ],
        answer: 1,
        explanation: "`8`-bit 2's complement covers `[-128, +127]`, which comfortably contains `[-100, +100]` (`7` bits only goes up to `+63`)."
      },
      {
        id: "dl-s3-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · IEEE 754 Positive Value Decode",
        syllabusTopic: "IEEE 754 Floating Point",
        question: "What decimal value is encoded by IEEE 754 32-bit float `0x41C00000`?",
        answer: 24,
        explanation: "`0x41C00000 = 0 10000011 10000...`: Sign `0` (`+`), Biased Exp = `10000011_2 = 131` (`true exp = 131 - 127 = 4`), Mantissa `1.1_2 = 1.5`. Value = `+1.5 * 2^4 = 24`."
      },
      {
        id: "dl-s3-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · Arithmetic Right Shift in 2's Complement",
        syllabusTopic: "Signed Shifts",
        question: "Applying a `1`-bit **arithmetic right shift** to `8`-bit 2's complement value `1111 0100` (`-12`) yields:",
        options: [
          "`0111 1010` (`+122`)",
          "`1111 1010` (`-6`)",
          "`1110 1000` (`-24`)",
          "`1111 1011` (`-5`)"
        ],
        answer: 1,
        explanation: "Arithmetic right shift preserves the sign bit (`1`) shifted in at MSB: `1111 0100 >> 1 = 1111 1010`, which equals `-12 / 2 = -6`."
      },
      {
        id: "dl-s3-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · Sign-Magnitude Decoding",
        syllabusTopic: "Sign-Magnitude",
        question: "What decimal integer does `8`-bit **sign-magnitude** pattern `1001 1011` represent?",
        answer: -27,
        explanation: "MSB `1` indicates negative sign; remaining `7`-bit magnitude is `001 1011_2 = 16 + 8 + 2 + 1 = 27`. Value = `-27`."
      },
      {
        id: "dl-s3-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Signed Numbers · Zero-Extension Bug",
        syllabusTopic: "Extension Comparisons",
        question: "Suppose a `4`-bit 2's complement number `-1` (`1111`) is mistakenly **zero-extended** instead of sign-extended to an `8`-bit 2's complement number. What decimal value results?",
        options: [
          "`-1`",
          "`+15`",
          "`-15`",
          "`+255`"
        ],
        answer: 1,
        explanation: "Zero-extending `1111` produces `0000 1111`, which is `+15` in `8`-bit 2's complement."
      },
      {
        id: "dl-s3-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · IEEE 754 Normalization & Special Values",
        syllabusTopic: "IEEE 754 Special Cases",
        question: "In IEEE 754 single-precision (`8`-bit exponent `E`), `E = 255` (`1111 1111_2`) represents Infinity or NaN, and `E = 0` represents zero or subnormals. How many distinct `E` values (`1 <= E <= 254`) represent **normal finite numbers**?",
        answer: 254,
        explanation: "Out of `256` exponent bit patterns `0..255`, `0` and `255` are reserved, leaving `254` normal exponent values `1..254` (`true exponents -126..+127`)."
      },
      {
        id: "dl-s3-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · 2's Complement Addition Subtract Invert",
        syllabusTopic: "2's Complement Negation",
        question: "If `X` is an `n`-bit 2's complement integer, how do you compute `-X` (`negation`, assuming `X != -2^(n-1)`) using bitwise NOT (`~`)?",
        options: [
          "`~X` only",
          "`(~X) + 1`",
          "`(~X) - 1`",
          "`X XOR (1 << (n-1))`"
        ],
        answer: 1,
        explanation: "In 2's complement, `X + (~X) = 111...1_2 = -1`, so `(~X) + 1 = -X` cleanly."
      },
      {
        id: "dl-s3-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · Bias Representation Exponent Value",
        syllabusTopic: "Excess-K / Biased Notation",
        question: "An `8`-bit **Excess-128** (bias-`128`) signed integer stores raw unsigned pattern `0110 0100_2`. What signed value does it represent?",
        answer: -28,
        explanation: "Unsigned `0110 0100_2 = 64 + 32 + 4 = 100`. Subtracting bias `128` gives `100 - 128 = -28`."
      },
      {
        id: "dl-s3-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · 2's Complement Overflow Facts",
        syllabusTopic: "2's Complement Overflow",
        question: "Which statements about `n`-bit 2's complement arithmetic are **TRUE**?",
        options: [
          "Negating `-2^(n - 1)` produces `-2^(n - 1)` (overflow)",
          "Adding a positive integer and a negative integer can NEVER cause 2's complement overflow",
          "Adding two unsigned integers can overflow without causing signed 2's complement overflow, and vice versa",
          "Unsigned addition carry-out `C_out = 1` ALWAYS implies signed 2's complement overflow"
        ],
        answer: [0, 1, 2],
        explanation: "`(-1) + (+2) = +1` produces unsigned carry-out `C_out = 1` (`1111 + 0010 = 1_0001`), yet zero signed overflow (`C_in XOR C_out = 1 XOR 1 = 0`). Mixed-sign addition always stays inside `[-2^(n-1), 2^(n-1)-1]`."
      },
      {
        id: "dl-s3-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · IEEE 754 Fraction Bits Conversion",
        syllabusTopic: "IEEE 754 Floating Point",
        question: "What decimal integer is represented by the IEEE 754 single-precision word `0x42480000`?",
        answer: 50,
        explanation: "`0x42480000 = 0 10000100 100100...`: Sign `+`, Exp = `132` (`true exp = 132 - 127 = 5`), Mantissa = `1.1001_2 = 1 + 0.5 + 0.0625 = 1.5625`. Value = `1.5625 * 32 = 50`."
      },
      {
        id: "dl-s3-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Signed Numbers · 1's Complement End-Around Carry",
        syllabusTopic: "1's Complement Addition",
        question: "When adding two `n`-bit **1's complement** numbers `(X + Y)`, if there is a carry-out (`1`) from the MSB position, how is it handled?",
        options: [
          "Discard the carry-out directly",
          "**Add the carry-out (`+1`) back into the LSB** (end-around carry)",
          "Flag an immediate overflow regardless of signs",
          "Invert the MSB only"
        ],
        answer: 1,
        explanation: "Because `1`'s complement wraps modulo `2^n - 1`, carry-out `2^n equiv 1 (mod 2^n - 1)` is added back to the LSB (end-around carry)."
      },
      {
        id: "dl-s3-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · Sum of Min and Max in `n`-bit 2's Complement",
        syllabusTopic: "Signed Ranges",
        question: "For `n = 8` bits, let `S_min` be the smallest 2's complement integer and `S_max` be the largest 2's complement integer. Compute `|S_min + S_max|`.",
        answer: 1,
        explanation: "`S_min = -128` and `S_max = +127`. `|-128 + 127| = |-1| = 1` (true for EVERY bit-width `n`!)."
      },
      {
        id: "dl-s3-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Signed Numbers · IEEE 754 Negative Zero & NaN",
        syllabusTopic: "IEEE 754 Special Values",
        question: "In IEEE 754 floating-point arithmetic, when is a **NaN (Not a Number)** value encoded?",
        options: [
          "Exponent bits all `0` and fraction bits non-zero",
          "Exponent bits all `1` and fraction bits all `0`",
          "Exponent bits all **`1`** and fraction bits **non-zero**",
          "Exponent bits all `0` and sign bit `1`"
        ],
        answer: 2,
        explanation: "All-`1` exponent with zero mantissa is `+-Infinity`, whereas all-`1` exponent with ANY non-zero mantissa encodes `NaN`."
      },
      {
        id: "dl-s3-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Signed Numbers · Trailing Zeroes vs LSB Negation",
        syllabusTopic: "2's Complement Representation",
        question: "Taking modulo `32` (`5`-bit hardware 2's complement negation `(~X + 1) & 31`), how many `5`-bit patterns equal their own hardware negation?",
        answer: 2,
        explanation: "`X equiv -X (mod 32) => 2X equiv 0 (mod 32) => X in {0, 16}` (`00000_2 = 0` and `10000_2 = -16`, since `~10000 + 1 = 01111 + 1 = 10000`). Count = `2`."
      }
    ]
  },

  // =========================================================================
  // SET 4: Binary Arithmetic, Overflow Detection, BCD & Excess-3/Gray Codes
  // =========================================================================
  {
    setIndex: 3,
    title: "Set 4: Binary Arithmetic, Overflow Detection, BCD & Excess-3/Gray Codes",
    subtitle: "Covers signed overflow rules (`C_in XOR C_out`), Booth's multiplication basics, BCD correction (`+6`), Excess-3 self-complementing code & binary-to-Gray conversion.",
    checklist: [
      "Overflow condition: `(A_sign == B_sign) && (S_sign != A_sign)` or `C_{n-1} XOR C_n`",
      "8421 BCD valid digits (`0..9`), `+0110` (`+6`) adjustment after binary addition",
      "Gray Code (unit-distance reflected code) and Excess-3 self-complementing property",
    ],
    traps: [
      "Signed 2's complement overflow happens ONLY when two **same-sign** numbers are added (`pos + pos -> neg` or `neg + neg -> pos`), or equivalently when `C_in` into the sign bit differs from `C_out` out of the sign bit (`C_{n-1} XOR C_n == 1`).",
      "In **BCD addition**, whenever a 4-bit sum exceeds `9` (`1001_2`) OR produces a carry-out (`C_out = 1`), you MUST add `6` (`0110_2`) to skip the `6` invalid BCD states (`1010..1111`)!",
    ],
    questions: [
      {
        id: "dl-s4-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Binary Arithmetic · Signed Overflow Rule",
        syllabusTopic: "Overflow Detection",
        question: "In an `n`-bit 2's complement adder adding `A` and `B`, let `C_{n-1}` be the carry INTO the sign bit (`MSB`) and `C_n` be the carry OUT of the sign bit. Arithmetic **overflow** occurs iff:",
        options: [
          "`C_n = 1`",
          "`C_{n-1} AND C_n = 1`",
          "`C_{n-1} XOR C_n = 1`",
          "`C_{n-1} OR C_n = 0`"
        ],
        answer: 2,
        explanation: "Overflow happens when sign-bit carry-in disagrees with carry-out (`C_{n-1} XOR C_n = 1`), which matches adding two positives yielding negative or two negatives yielding positive."
      },
      {
        id: "dl-s4-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Unsigned vs Signed 4-bit Overflow Check",
        syllabusTopic: "2's Complement Addition",
        question: "Two `4`-bit 2's complement integers `A = 0110` (`+6`) and `B = 0101` (`+5`) are added in `4`-bit hardware yielding `4`-bit sum `S`. Interpreting `S` as a **signed `4`-bit 2's complement integer**, what decimal value does `S` hold?",
        answer: -5,
        explanation: "`0110 + 0101 = 1011_2`. Since `+6 + 5 = +11` exceeds `4`-bit max `+7`, overflow occurs (`C_3 = 1, C_4 = 0`), wrapping `1011_2` to `-8 + 3 = -5`."
      },
      {
        id: "dl-s4-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Binary to Gray Code Conversion",
        syllabusTopic: "Gray Code",
        question: "Convert the `5`-bit binary integer `10110_2` to its **5-bit reflected Gray code** `g_4 g_3 g_2 g_1 g_0`. What is the decimal value of the resulting binary string `g_4 g_3 g_2 g_1 g_0` when read as unsigned binary?",
        answer: 29,
        explanation: "Gray bits: `g_4 = b_4 = 1`; `g_3 = 1^0 = 1`; `g_2 = 0^1 = 1`; `g_1 = 1^1 = 0`; `g_0 = 1^0 = 1`. Gray pattern = `11101_2 = 16 + 8 + 4 + 1 = 29`."
      },
      {
        id: "dl-s4-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Binary Arithmetic · BCD Correction Factor",
        syllabusTopic: "BCD Addition",
        question: "When adding two `1`-digit 8421 BCD numbers, if the binary sum is between `10` (`1010`) and `15` (`1111`), or if a carry-out (`1`) occurs (`sum >= 16`), which correction MUST be added?",
        options: [
          "`0011` (`+3`)",
          "`0110` (`+6`)",
          "`1010` (`+10`)",
          "`0101` (`+5`)"
        ],
        answer: 1,
        explanation: "Because 4-bit binary wraps mod `16` whereas BCD wraps mod `10`, adding `16 - 10 = 6` (`0110_2`) skips the `6` unused codes and generates the decimal carry."
      },
      {
        id: "dl-s4-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Excess-3 Weighted Self-Complement",
        syllabusTopic: "Excess-3 Code",
        question: "Convert decimal digit `6` into `4`-bit **Excess-3** code (`b_3 b_2 b_1 b_0`), then read that `4`-bit string as a normal unsigned integer. What decimal integer does it equal?",
        answer: 9,
        explanation: "Excess-3 adds `3` to each decimal digit: `6 + 3 = 9` (`1001_2`). Complementing bits (`0110`) yields `6 = 3 + 3` -> `9`'s complement of `6` is `3` (self-complementing!)."
      },
      {
        id: "dl-s4-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Properties of Gray & Self-Complementing Codes",
        syllabusTopic: "Binary Codes",
        question: "Which properties of **binary codes** are **TRUE**?",
        options: [
          "Gray code is a **unit-distance** code (consecutive integers differ in exact `1` bit, minimizing glitch transitions)",
          "Both **Excess-3** and **2421** BCD codes are **self-complementing** (`bitwise NOT` yields the `9`'s complement)",
          "Standard **8421 BCD** is self-complementing (`~0000 = 1111` represents `9`)",
          "Gray code is NOT a weighted code (positions do not carry fixed powers-of-2 weights)"
        ],
        answer: [0, 1, 3],
        explanation: "Gray code is unit-distance and unweighted; Excess-3 and 2421 are self-complementing (`~0011 = 1100` maps `0 <-> 9`). In 8421 BCD, `~0000 = 1111` is invalid (`15 != 9`), so 8421 is NOT self-complementing!"
      },
      {
        id: "dl-s4-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Booth Multiplication Worst Case",
        syllabusTopic: "Signed Multiplication",
        question: "In **Booth's signed multiplication algorithm**, which `8`-bit multiplier pattern triggers the **WORST case** (maximum number of `ADD`/`SUB` operations — `1` per cycle)?",
        options: [
          "`1111 1111` (`-1`)",
          "`0000 0000` (`0`)",
          "`0101 0101` (`alternating 0s and 1s`)",
          "`1111 0000` (`single block of 1s`)"
        ],
        answer: 2,
        explanation: "Booth only performs arithmetic when adjacent multiplier bits differ (`01` or `10`). Alternating `01010101` causes `0<->1` transitions at every single step (`8` operations), whereas `11110000` needs only `2`."
      },
      {
        id: "dl-s4-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Gray to Binary Decoding",
        syllabusTopic: "Gray Code",
        question: "Convert the `4`-bit Gray code `1101` back to standard unsigned binary `b_3 b_2 b_1 b_0`. What is its decimal value?",
        answer: 9,
        explanation: "`b_3 = g_3 = 1`; `b_2 = b_3 ^ g_2 = 1^1 = 0`; `b_1 = b_2 ^ g_1 = 0^0 = 0`; `b_0 = b_1 ^ g_0 = 0^1 = 1`. Binary `1001_2 = 9`."
      },
      {
        id: "dl-s4-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Binary Arithmetic · 2's Complement Overflow Detection Formula",
        syllabusTopic: "Overflow Logic",
        question: "Let `A_{n-1}`, `B_{n-1}`, and `S_{n-1}` be the sign bits (MSBs) of two addends `A, B` and their `n`-bit sum `S`. Overflow (`V`) equals:",
        options: [
          "`V = A_{n-1} B_{n-1} S_{n-1}`",
          "`V = (A_{n-1} B_{n-1} ~S_{n-1}) + (~A_{n-1} ~B_{n-1} S_{n-1})`",
          "`V = A_{n-1} XOR B_{n-1}`",
          "`V = C_n` (carry out of MSB)"
        ],
        answer: 1,
        explanation: "Overflow happens strictly when `negative + negative = positive` (`A_{n-1} B_{n-1} ~S_{n-1}`) OR `positive + positive = negative` (`~A_{n-1} ~B_{n-1} S_{n-1}`)."
      },
      {
        id: "dl-s4-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · BCD Bits Required vs Binary",
        syllabusTopic: "BCD Encoding",
        question: "How many bits are needed to encode the `4`-digit decimal number `2027` in standard **unpacked/packed 8421 BCD** (`4` bits per decimal digit)?",
        answer: 16,
        explanation: "Each of the `4` decimal digits (`2, 0, 2, 7`) uses `4` bits (`0010 0000 0010 0111`), taking `4 * 4 = 16` bits total (whereas pure binary only needs `11` bits)."
      },
      {
        id: "dl-s4-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · 2's Complement Subtraction Via Adder",
        syllabusTopic: "Subtractor Implementation",
        question: "To compute `A - B` using an `n`-bit binary ripple adder (`inputs X, Y, C_in`), what inputs should be fed into `(X, Y, C_in)`?",
        options: [
          "`X = A, Y = B, C_in = 1`",
          "`X = A, Y = ~B (1's complement of B), C_in = 1`",
          "`X = ~A, Y = B, C_in = 0`",
          "`X = A, Y = ~B, C_in = 0`"
        ],
        answer: 1,
        explanation: "`A + (~B) + 1 = A + (-B) = A - B` because `~B + 1` forms the exact 2's complement of `B`."
      },
      {
        id: "dl-s4-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Carry Propagation Count in Addition",
        syllabusTopic: "Binary Addition",
        question: "Consider adding two `8`-bit unsigned integers `0101 1111` (`95`) and `0000 0001` (`1`). How many **1-to-0 carries** propagate across bit positions `0 -> 1 -> ...` (i.e. total non-zero carry bits `c_1, c_2, ..., c_8`)?",
        answer: 5,
        explanation: "Bit 0: `1 + 1 = 0` (`c_1 = 1`); bit 1..4 all have `1 + 0 + c_i = 0` (`c_2=c_3=c_4=c_5 = 1`); bit 5 has `0 + 0 + c_5 = 1` (`c_6 = 0`). Carries `c_1..c_5` are `1` -> `5` carry propagations."
      },
      {
        id: "dl-s4-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Binary Arithmetic · Hamming Distance Code Property",
        syllabusTopic: "Error Detection Basics",
        question: "To guarantee detection of up to **`d` single-bit errors** in a binary code word, the minimum Hamming distance `d_min` between any two valid codewords must be at least:",
        options: [
          "`d`",
          "`d + 1`",
          "`2d`",
          "`2d + 1`"
        ],
        answer: 1,
        explanation: "Detecting up to `d` bit errors requires `d_min >= d + 1` (while **correcting** up to `t` errors requires `d_min >= 2t + 1`)."
      },
      {
        id: "dl-s4-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Parity Bit Even-Parity Calculation",
        syllabusTopic: "Parity Encoding",
        question: "An `8`-bit ASCII character `0x4B` (`0100 1011_2`) is transmitted with an **odd-parity** check bit `p` appended so total `1`s across all `9` bits is odd. What is `p` (`0` or `1`)?",
        answer: 1,
        explanation: "`0100 1011_2` contains `4` ones (`even` count). To make total `1`s across all `9` bits odd (`4 + 1 = 5`), odd-parity bit `p` must be `1`."
      },
      {
        id: "dl-s4-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · BCD & Excess-3 Valid Codes",
        syllabusTopic: "Binary Codes",
        question: "Which 4-bit patterns are **VALID Excess-3 code words** (representing decimal digits `0..9`)?",
        options: [
          "`0011` (represents decimal `0`)",
          "`1100` (represents decimal `9`)",
          "`0000`",
          "`1111`"
        ],
        answer: [0, 1],
        explanation: "Valid Excess-3 codes range from `0 + 3 = 3` (`0011`) to `9 + 3 = 12` (`1100`). Patterns `0000, 0001, 0010, 1101, 1110, 1111` are invalid."
      },
      {
        id: "dl-s4-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Unused Invalid States in 4-bit BCD",
        syllabusTopic: "BCD Encoding",
        question: "How many **invalid/unused `4`-bit patterns** exist in `1`-digit 8421 BCD representation?",
        answer: 6,
        explanation: "Out of `2^4 = 16` patterns `0..15`, patterns `10..15` (`1010..1111`) are unused (`6` don't-care states)."
      },
      {
        id: "dl-s4-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · 4-bit Signed Range Under Addition",
        syllabusTopic: "2's Complement Overflow",
        question: "For which pair of `4`-bit 2's complement numbers does addition **CAUSE signed overflow**?",
        options: [
          "`0101` (`+5`) + `1100` (`-4`)",
          "`1011` (`-5`) + `1010` (`-6`)",
          "`0011` (`+3`) + `0100` (`+4`)",
          "`1111` (`-1`) + `1111` (`-1`)"
        ],
        answer: 1,
        explanation: "`-5 + (-6) = -11`, which is strictly below the `4`-bit 2's complement minimum `-8` (`1011 + 1010 = 1_0101 -> +5`!). All others (`+1`, `+7`, `-2`) stay within `[-8, +7]`."
      },
      {
        id: "dl-s4-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Bit Width of Multiplication Product",
        syllabusTopic: "Binary Multiplication",
        question: "Multiplying an `m = 12`-bit unsigned integer by an `n = 8`-bit unsigned integer can yield a product requiring up to how many bits?",
        answer: 20,
        explanation: "`(2^m - 1)(2^n - 1) < 2^(m + n)`, so product needs at most `m + n = 12 + 8 = 20` bits."
      },
      {
        id: "dl-s4-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Binary Arithmetic · Even/Odd Number in Gray Code",
        syllabusTopic: "Gray Code",
        question: "How can you tell whether an `n`-bit **reflected Gray code** represents an **ODD** decimal integer (without full conversion)?",
        options: [
          "Its LSB `g_0` is `1`",
          "Its MSB `g_{n-1}` is `1`",
          "The **total number of `1` bits** in the Gray code (its parity!) is odd",
          "The Gray code ends in `01`"
        ],
        answer: 2,
        explanation: "Because `b_0 = g_{n-1} XOR g_{n-2} XOR ... XOR g_0`, the binary LSB `b_0` equals `1` iff the Gray code has **odd parity** (odd number of `1`s)."
      },
      {
        id: "dl-s4-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Arithmetic · Weighted 2421 Code Sum",
        syllabusTopic: "Weighted Codes",
        question: "In the weighted `5421` code (weights `5, 4, 2, 1`), what decimal value corresponds to codeword `1101`?",
        answer: 10,
        explanation: "`1(5) + 1(4) + 0(2) + 1(1) = 5 + 4 + 1 = 10`."
      }
    ]
  },

  // =========================================================================
  // SET 5: Boolean Algebra Laws, Duality & Functional Completeness
  // =========================================================================
  {
    setIndex: 4,
    title: "Set 5: Boolean Algebra Laws, Duality & Functional Completeness",
    subtitle: "Covers Boolean identities, Consensus theorem (`AB + A'C + BC = AB + A'C`), Boolean duality vs complement, Post's functional completeness criterion & Shannon expansion.",
    checklist: [
      "Absorption (`X + XY = X`), Distributive (`X + YZ = (X+Y)(X+Z)`), and Consensus laws",
      "Dual (`swap + <-> ., 0 <-> 1`) vs Complement (`apply De Morgan + invert literals`)",
      "Universal & functionally complete gate sets via Post's 5 monotonicity/linearity checks",
    ],
    traps: [
      "The **Dual** of `F` swaps `. <-> +` and `0 <-> 1` WITHOUT complementing variables (`A` stays `A`), whereas the **Complement** `F'` swaps `. <-> +`, `0 <-> 1`, AND complements every literal (`A <-> A'`)!",
      "A gate set is **NOT** functionally complete if all gates in it are: (1) `T_0`-preserving (`f(0,..,0)=0`), (2) `T_1`-preserving (`f(1,..,1)=1`), (3) monotone, (4) linear (`affine`), or (5) self-dual!",
    ],
    questions: [
      {
        id: "dl-s5-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Algebra · Consensus Theorem Minimization",
        syllabusTopic: "Boolean Simplification",
        question: "Using Boolean algebra **Consensus Theorem**, the expression `F = A B + A' C + B C` simplifies to:",
        options: [
          "`A B + B C`",
          "`A B + A' C` (since `B C` is redundant consensus term)",
          "`A' C + B C`",
          "`A + B + C`"
        ],
        answer: 1,
        explanation: "`B C = (A + A') B C = A B C + A' B C`. Both minterm expansions are already covered by `A B` and `A' C`, eliminating `B C` cleanly."
      },
      {
        id: "dl-s5-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Total Boolean Functions of n Variables",
        syllabusTopic: "Boolean Functions Counting",
        question: "How many distinct **symmetric Boolean functions** of `3` variables `f(x, y, z)` exist (functions whose output depends ONLY on the number of `1`s among `(x, y, z)`)?",
        answer: 16,
        explanation: "Count of `1`s in `(x, y, z)` takes `4` possible values `{0, 1, 2, 3}`. Output for each count can independently be `0` or `1`, yielding `2^(3 + 1) = 2^4 = 16` symmetric functions."
      },
      {
        id: "dl-s5-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Self-Dual Functions Count",
        syllabusTopic: "Self-Dual Functions",
        question: "A Boolean function `f` of `n = 3` variables is **self-dual** if `f(x, y, z) = f^D(x, y, z)`, i.e., `f(x, y, z) = ~f(~x, ~y, ~z)`. How many distinct self-dual Boolean functions exist for `n = 3`?",
        answer: 16,
        explanation: "The `2^3 = 8` truth table rows pair up into `2^(3-1) = 4` complementary pairs (`m_i` and `m_{7-i}`). Choosing `0/1` for one row of each pair forces the other, giving `2^(2^(3 - 1)) = 2^4 = 16` self-dual functions."
      },
      {
        id: "dl-s5-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Algebra · Dual vs Complement",
        syllabusTopic: "Boolean Duality",
        question: "What is the **dual** of the Boolean expression `F = A B' + C (A' + 1)`?",
        options: [
          "`(A + B') (C + A' . 0)`",
          "`(A' + B) (C' + A . 0)`",
          "`(A + B') + C (A' . 0)`",
          "`A' B + C' A`"
        ],
        answer: 0,
        explanation: "Dual swaps `. <-> +` and `0 <-> 1` WITHOUT negating variables: `A B' + C (A' + 1)` becomes `(A + B') . (C + (A' . 0))`."
      },
      {
        id: "dl-s5-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Literal Count Simplification",
        syllabusTopic: "Boolean Identities",
        question: "Simplify `F = (A + B)(A + B')(A' + B)` into minimal expression. How many **total literals** appear in its minimal SOP/POS form (`e.g. A . B` has `2` literals)?",
        answer: 2,
        explanation: "`(A + B)(A + B') = A`. Then `A(A' + B) = A A' + A B = A B`, which has exactly `2` literals (`A` and `B`)."
      },
      {
        id: "dl-s5-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Post's Functional Completeness Theorem",
        syllabusTopic: "Functional Completeness",
        question: "Which of the following single gates or gate sets are **functionally complete** (able to synthesize every Boolean function using constants ONLY if needed, or even without constants — assume arbitrary inputs + no free `0/1` constants)?",
        options: [
          "`{NAND}` alone",
          "`{NOR}` alone",
          "`{AND, OR}` (without NOT)",
          "`{2-to-1 MUX}` (with `0, 1` constant inputs allowed, or `MUX(A, B, S)` where `1` & `0` constants OR `A, B` tie-offs work: wait `MUX(1, 0, A) = A'` requires `0, 1` constants -> specify `{2-to-1 MUX, 0, 1}`)"
        ],
        answer: [0, 1, 3],
        explanation: "`NAND` and `NOR` each synthesize `NOT`, `AND`, `OR` with zero constants needed; `{2-to-1 MUX, 0, 1}` computes `~A = MUX(1, 0, A)` and `A.B = MUX(0, B, A)` (functionally complete!). `{AND, OR}` is monotone (`all-0 -> 0`, `all-1 -> 1`) and cannot produce negation."
      },
      {
        id: "dl-s5-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Neutral & Orthogonal Truth Tables",
        syllabusTopic: "Neutral Functions",
        question: "Consider the `3`-variable function `f(A, B, C) = A B + A' C`. What is its complement `f'(A, B, C)`?",
        options: [
          "`A' B' + A C'`",
          "`A B' + A' C'`",
          "`(A' + B)(A + C)`",
          "`A' B + A C'`"
        ],
        answer: 1,
        explanation: "Expanding by De Morgan: `f' = (A' + B')(A + C') = A'C' + AB' + B'C'`. By Consensus Theorem, `B'C'` is redundant, simplifying cleanly to `A B' + A' C'`."
      },
      {
        id: "dl-s5-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Number of Self-Dual 4-Var Functions",
        syllabusTopic: "Self-Dual Counting",
        question: "How many distinct **2-variable Boolean functions** `f(A, B)` satisfy `f(A, B) = f(B, A)` (commutative / symmetric in `A` and `B`)?",
        answer: 8,
        explanation: "Truth table rows `(0,0)`, `{ (0,1), (1,0) }`, `(1,1)` form `3` equivalence classes (`count of 1s in {0, 1, 2}`). Thus `2^3 = 8` symmetric 2-variable functions exist."
      },
      {
        id: "dl-s5-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Algebra · Absorption Variants",
        syllabusTopic: "Boolean Identities",
        question: "What does the Boolean expression `A + A' B` simplify to?",
        options: [
          "`A B`",
          "`A + B`",
          "`A' + B`",
          "`1`"
        ],
        answer: 1,
        explanation: "Distribute: `A + A' B = (A + A')(A + B) = 1 . (A + B) = A + B`."
      },
      {
        id: "dl-s5-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Complement Minterm Count",
        syllabusTopic: "Truth Table Weights",
        question: "If a `4`-variable Boolean function `f` has `9` minterms (`rows where f = 1`), how many maxterms (`rows where f = 0`) does `f'` (the **complement** of `f`) have?",
        answer: 9,
        explanation: "A row outputs `0` in `f'` iff it outputs `1` in `f`. Since `f` outputs `1` on `9` rows, `f'` outputs `0` on `9` rows (`9` maxterms)."
      },
      {
        id: "dl-s5-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Functional Completeness Without Constants",
        syllabusTopic: "Functional Completeness",
        question: "Which gate set (using variables `x, y, ...` with NO fixed `0` or `1` constants) is **NOT** functionally complete?",
        options: [
          "`{NAND}`",
          "`{NOR}`",
          "`{XNOR, AND}`",
          "`{OR, NOT}`"
        ],
        answer: 2,
        explanation: "Both `XNOR(1, 1) = 1` and `AND(1, 1) = 1` preserve `1` (`T_1`-preserving!), so `{XNOR, AND}` can NEVER synthesize `0` or `~x` without constants. All others (`NAND`, `NOR`, `{OR, NOT}`) are functionally complete."
      },
      {
        id: "dl-s5-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Symmetric Function Weight Sum",
        syllabusTopic: "Symmetric Functions",
        question: "Consider the `3`-variable Boolean function `F(A, B, C) = AB + BC + CA` (majority function). On how many input rows of the `8`-row truth table does `F = 1`?",
        answer: 4,
        explanation: "`AB + BC + CA = 1` iff at least `2` of `(A, B, C)` are `1`: `C(3, 2) + C(3, 3) = 3 + 1 = 4` rows (`011, 101, 110, 111`)."
      },
      {
        id: "dl-s5-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Algebra · De Morgan Generalized",
        syllabusTopic: "De Morgan's Law",
        question: "According to De Morgan's theorem, `~((A + B) . (C' + D))` equals:",
        options: [
          "`A' B' + C D'`",
          "`(A' B') . (C D')`",
          "`A' + B' + C D'`",
          "`(A' + B') (C + D')`"
        ],
        answer: 0,
        explanation: "`~((A+B).(C'+D)) = ~(A+B) + ~(C'+D) = A'B' + CD'`."
      },
      {
        id: "dl-s5-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Positive/Monotone Functions of 2 Vars",
        syllabusTopic: "Monotone Functions",
        question: "A Boolean function `f(A, B)` is **monotone (positive unate)** if flipping any input from `0 -> 1` never decreases `f` (`f` needs only `AND`, `OR`, `0`, `1` with NO `NOT`). How many distinct `2`-variable monotone Boolean functions exist (Dedekind number `M(2)`)?",
        answer: 6,
        explanation: "The `6` monotone 2-variable functions are: `0`, `1`, `A`, `B`, `A . B`, and `A + B`."
      },
      {
        id: "dl-s5-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Boolean Ring XOR Equivalence",
        syllabusTopic: "Boolean Algebraic Structures",
        question: "Which Boolean identities are **ALWAYS TRUE**?",
        options: [
          "`A XOR B = (A + B)(A' + B')`",
          "`A + A'B = A + B`",
          "`(A + B)(A' + C)(B + C) = (A + B)(A' + C)` (Dual Consensus!)",
          "`A XOR A = 1`"
        ],
        answer: [0, 1, 2],
        explanation: "`A XOR B = AB' + A'B = (A+B)(A'+B')`; absorption `A + A'B = A + B`; dual consensus eliminates `(B + C)`. However `A XOR A = 0`, NOT `1`!"
      },
      {
        id: "dl-s5-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Variable Count for Orthogonal Truth Table",
        syllabusTopic: "Truth Table Cardinality",
        question: "If there are exact `256` distinct Boolean functions over a set of `k` Boolean variables (every input-output table included), what is `k`?",
        answer: 3,
        explanation: "Number of `k`-variable Boolean functions is `2^(2^k) = 256 = 2^8 => 2^k = 8 => k = 3`."
      },
      {
        id: "dl-s5-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Shannon Expansion Cofactors",
        syllabusTopic: "Shannon Expansion",
        question: "By **Shannon's Expansion Theorem** expanding `F(A, B, C)` about variable `A`, `F` equals:",
        options: [
          "`A . F(0, B, C) + A' . F(1, B, C)`",
          "`A . F(1, B, C) + A' . F(0, B, C)`",
          "`(A + F(1, B, C)) . (A' + F(0, B, C))`",
          "`F(1, B, C) XOR F(0, B, C)`"
        ],
        answer: 1,
        explanation: "Shannon expansion puts positive cofactor `F(1, B, C)` under `A` and negative cofactor `F(0, B, C)` under `A'`: `F = A . F_A + A' . F_{A'}`."
      },
      {
        id: "dl-s5-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Min Terms Left After Simplification",
        syllabusTopic: "Boolean Simplification",
        question: "Simplify `F(x, y, z) = x' y' z' + x' y z' + x y' z' + x y z'`. How many literals remain in its minimal single-term form?",
        answer: 1,
        explanation: "Factor `z'`: `z' (x' y' + x' y + x y' + x y) = z' . 1 = z'`, leaving `1` single literal (`z'`)."
      },
      {
        id: "dl-s5-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Boolean Algebra · Self-Dual Predicate Check",
        syllabusTopic: "Self-Dual Functions",
        question: "Which `3`-variable function is **self-dual** (`f^D = f`)?",
        options: [
          "`F = A B`",
          "`F = A + B + C`",
          "`F = A B + B C + C A` (`Majority-3`)",
          "`F = A B C`"
        ],
        answer: 2,
        explanation: "Dual of `AB + BC + CA` is `(A+B)(B+C)(C+A) = (B + AC)(C + A) = BC + AB + AC = AB + BC + CA`, matching itself!"
      },
      {
        id: "dl-s5-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Boolean Algebra · Dual of Simple Expression",
        syllabusTopic: "Boolean Duality",
        question: "Let `F(A, B, C) = A B + C`. Evaluate the dual `F^D(A, B, C)` at `(A, B, C) = (1, 0, 1)` (`0` or `1`).",
        answer: 1,
        explanation: "`F^D = (A + B) . C`. At `(1, 0, 1)`: `(1 + 0) . 1 = 1`."
      }
    ]
  },

  // =========================================================================
  // SET 6: Canonical SOP/POS Forms, Minterms, Maxterms & Self-Dual Functions
  // =========================================================================
  {
    setIndex: 5,
    title: "Set 6: Canonical SOP/POS Forms, Minterms, Maxterms & Self-Dual Functions",
    subtitle: "Covers conversion between canonical SOP (`Sigma m`) and POS (`Pi M`), minterm-maxterm duality (`m_i' = M_i`), complement minterms, and truth-table synthesis.",
    checklist: [
      "`Sigma m(indices)` complements to `Sigma m(missing indices)` and converts directly to `Pi M(missing indices)`",
      "Minterm `m_i` has uncomplemented variable for `1` and complemented for `0`; Maxterm `M_i` flips this!",
      "Product of two canonical minterms `m_i . m_j = 0` (`i != j`); sum of all `2^n` minterms = `1`",
    ],
    traps: [
      "A **Maxterm `M_i`** puts `x` (uncomplemented) where binary `i` has **`0`** and `x'` (complemented) where binary `i` has **`1`** — the exact OPPOSITE of minterms (`m_0 = A'B'`, `M_0 = A+B`)!",
      "Be careful with variable ordering! If `F(A, B, C)` vs `F(C, B, A)` is swapped, the binary minterm index bit positions reverse completely!",
    ],
    questions: [
      {
        id: "dl-s6-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Canonical Forms · Minterm to Maxterm Conversion",
        syllabusTopic: "Canonical SOP & POS",
        question: "Given `F(A, B, C) = Sigma m(0, 2, 4, 5, 7)`, what is its **canonical POS (`Pi M`)** representation?",
        options: [
          "`Pi M(0, 2, 4, 5, 7)`",
          "`Pi M(1, 3, 6)`",
          "`Sigma M(1, 3, 6)`",
          "`Pi M(2, 4, 5)`"
        ],
        answer: 1,
        explanation: "Maxterms correspond to the rows missing from the `0..7` minterm list: `{0..7} \\ {0, 2, 4, 5, 7} = {1, 3, 6}`, so `F = Pi M(1, 3, 6)`."
      },
      {
        id: "dl-s6-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Standard SOP to Minterm Sum",
        syllabusTopic: "Canonical Expansion",
        question: "Expand `F(A, B, C) = A + B' C` into canonical sum of minterms `Sigma m(...)`. How many **minterms** are in `F`?",
        answer: 5,
        explanation: "`A` covers `4` minterms (`1xx -> 4, 5, 6, 7`). `B' C` covers `x01 -> 1, 5`. Union = `{1, 4, 5, 6, 7}` -> `5` minterms."
      },
      {
        id: "dl-s6-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Intersection & Union of Minterms",
        syllabusTopic: "Minterm Set Operations",
        question: "Let `F_1 = Sigma m(0, 1, 3, 5, 7)` and `F_2 = Pi M(1, 2, 4, 6)` over `3` variables `(A, B, C)`. How many minterms appear in `(F_1 XOR F_2)`?",
        answer: 1,
        explanation: "`F_2 = Pi M(1, 2, 4, 6) = Sigma m(0, 3, 5, 7)`. Symmetric difference `{0, 1, 3, 5, 7} XOR {0, 3, 5, 7} = {1}`, leaving `1` minterm."
      },
      {
        id: "dl-s6-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Canonical Forms · Specific Maxterm Literal Form",
        syllabusTopic: "Maxterm Syntax",
        question: "In `4`-variable canonical POS over `(A, B, C, D)`, what Boolean sum corresponds to maxterm **`M_{11}`** (`11_10 = 1011_2`)?",
        options: [
          "`A B' C D`",
          "`A' + B + C' + D'`",
          "`A + B' + C + D`",
          "`A' B C' D'`"
        ],
        answer: 1,
        explanation: "Maxterm `M_{1011}` complements bits equal to `1` (`A, C, D`) and leaves `0` bit (`B`) uncomplemented, ORing them: `A' + B + C' + D'`."
      },
      {
        id: "dl-s6-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Dual Minterm Index Rule",
        syllabusTopic: "Self-Dual & Canonical Forms",
        question: "A `3`-variable function `F` contains `m_2` (`010_2`). For `F` to be **self-dual** (`f(X) = ~f(~X)`), which minterm index `j` (`0..7`) is **FORBIDDEN** from also appearing in `F`?",
        answer: 5,
        explanation: "Complementary row index of `i = 2` (`010_2`) is `7 - 2 = 5` (`101_2`). A self-dual function must satisfy `f(m_2) != f(m_5)`, so `m_5` MUST NOT appear."
      },
      {
        id: "dl-s6-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Canonical Forms · Properties of Minterms & Maxterms",
        syllabusTopic: "Canonical Identities",
        question: "For `n`-variable minterms `m_i` and maxterms `M_i` (`0 <= i < 2^n`), which identities are **ALWAYS TRUE**?",
        options: [
          "`(m_i)' = M_i` (complement of minterm `i` is maxterm `i`)",
          "`m_i . m_j = 0` for all `i != j`",
          "`M_i + M_j = 1` for all `i != j`",
          "`m_i + M_i = 0`"
        ],
        answer: [0, 1, 2],
        explanation: "By De Morgan, `(m_i)' = M_i`; distinct minterms never overlap (`m_i . m_j = 0`); distinct maxterms are `0` at different single rows so `M_i + M_j = 1`. Note `m_i + M_i = m_i + m_i' = 1`, NOT `0`!"
      },
      {
        id: "dl-s6-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Canonical Forms · Variable Order Reversal",
        syllabusTopic: "Minterm Indexing",
        question: "If `F(A, B, C) = Sigma m(1, 2, 4)`, what is `F` when variables are reordered to **`F(C, B, A)`**?",
        options: [
          "`Sigma m(1, 2, 4)` (same because binary bit-reversals of `001, 010, 100` are `100, 010, 001`!)",
          "`Sigma m(3, 5, 6)`",
          "`Sigma m(0, 6, 7)`",
          "`Pi M(1, 2, 4)`"
        ],
        answer: 0,
        explanation: "Reversing bits `(A, B, C) -> (C, B, A)` maps `(0,0,1)->(1,0,0)=4`, `(0,1,0)->(0,1,0)=2`, `(1,0,0)->(0,0,1)=1` — the exact same set `{1, 2, 4}`!"
      },
      {
        id: "dl-s6-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Don't Care Completions Count",
        syllabusTopic: "Incomplete Boolean Functions",
        question: "A `4`-variable Boolean function is specified as `F = Sigma m(0, 2, 5, 8) + d(1, 7, 10, 14)`. How many completely specified Boolean functions `g` agree with `F` on all care rows?",
        answer: 16,
        explanation: "There are `4` don't-care rows `{1, 7, 10, 14}`, each independently assignable `0` or `1`, giving `2^4 = 16` completions."
      },
      {
        id: "dl-s6-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Canonical Forms · Complementary Minterms of Implication",
        syllabusTopic: "Canonical Expansion",
        question: "Over `2` variables `(A, B)`, what is the canonical SOP `Sigma m(...)` of `F(A, B) = A -> B = A' + B`?",
        options: [
          "`Sigma m(0, 1, 3)`",
          "`Sigma m(0, 2, 3)`",
          "`Sigma m(1, 2, 3)`",
          "`Sigma m(2)`"
        ],
        answer: 0,
        explanation: "`A' + B` is `0` ONLY when `(A=1, B=0)` (`m_2`), so `F = Sigma m(0, 1, 3)`."
      },
      {
        id: "dl-s6-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Sum of Minterms Indices Arithmetic",
        syllabusTopic: "Symmetric Parity",
        question: "Consider the `3`-variable **even-parity check** bit `P(A, B, C) = A XOR B XOR C` (outputs `1` iff odd count of `1`s among `A, B, C`). Compute the sum of its `4` true minterm indices `m_i`.",
        answer: 14,
        explanation: "`A XOR B XOR C = 1` on `{001(1), 010(2), 100(4), 111(7)}`. Sum of indices = `1 + 2 + 4 + 7 = 14`."
      },
      {
        id: "dl-s6-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Canonical Forms · Complement of Canonical POS",
        syllabusTopic: "Canonical Conversion",
        question: "If `F(A, B, C, D) = Pi M(0, 3, 5, 9, 12)`, what is the canonical SOP form of its **complement `F'`**?",
        options: [
          "`Sigma m(0, 3, 5, 9, 12)`",
          "`Pi M(0, 3, 5, 9, 12)`",
          "`Sigma m(1, 2, 4, 6, 7, 8, 10, 11, 13, 14, 15)`",
          "`Pi M(1, 2, 4, 6, 7, 8, 10, 11, 13, 14, 15)`"
        ],
        answer: 0,
        explanation: "`F = Pi M(S)` means `F = 0` strictly on `S`, which means `F' = 1` strictly on `S` -> `F' = Sigma m(0, 3, 5, 9, 12)`."
      },
      {
        id: "dl-s6-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Minterm Weight in 4 Variables",
        syllabusTopic: "Canonical Expansion",
        question: "How many minterms in `4`-variable space `(A, B, C, D)` are covered by the single product term **`A' C`**?",
        answer: 4,
        explanation: "`A = 0` (`1` choice) and `C = 1` (`1` choice), while `B` and `D` are unconstrained (`2 * 2 = 4` minterms: `0010, 0011, 0110, 0111`)."
      },
      {
        id: "dl-s6-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Canonical Forms · Canonical vs Standard Form",
        syllabusTopic: "Terminology",
        question: "Why is `F(A, B, C) = A B + B' C` classified as a **standard SOP** yet NOT a **canonical SOP**?",
        options: [
          "Because it uses OR instead of AND",
          "Because its product terms `AB` and `B'C` do NOT each contain all `3` variables (`A, B, C`) in literal form",
          "Because it has `2` terms instead of `8`",
          "Because it cannot be realized with NAND gates"
        ],
        answer: 1,
        explanation: "Every product term in canonical SOP must be a complete **minterm** containing every input variable (`A/A', B/B', C/C'`)."
      },
      {
        id: "dl-s6-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Minterm Dual Index",
        syllabusTopic: "Dual Function Minterms",
        question: "Let `F(A, B, C) = Sigma m(0, 1)`. What is the **smallest minterm index** present in the canonical SOP of its **dual `F^D`**?",
        answer: 0,
        explanation: "`F(A, B, C) = Sigma m(0, 1) = A' B'`. Dual `F^D = A' + B' = Sigma m(0, 1, 2, 3, 4, 5)` (0 iff `A=1, B=1`, i.e., `6, 7`). Smallest minterm index in `F^D` is `0`! (`F^D(x) = ~F(~x)` maps `m_i not in F` -> `m_{7-i} in F^D`: `{2,3,4,5,6,7}` missing `7-{0,1}={7,6}`, leaving `{0,1,2,3,4,5}`)."
      },
      {
        id: "dl-s6-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Canonical Forms · Orthogonal Boolean Operations",
        syllabusTopic: "Boolean Arithmetic",
        question: "Let `F_1` and `F_2` be two Boolean functions over the same `n` variables, with minterm index sets `S_1` and `S_2`. Which correspondences are **TRUE**?",
        options: [
          "Minterm set of `F_1 . F_2` is `S_1 intersect S_2`",
          "Minterm set of `F_1 + F_2` is `S_1 union S_2`",
          "Minterm set of `F_1'` is `{0..2^n-1} \\ S_1`",
          "Minterm set of `F_1 XOR F_2` is `S_1 intersect S_2`"
        ],
        answer: [0, 1, 2],
        explanation: "`AND` corresponds to intersection, `OR` to union, `NOT` to set complement, and `XOR` to symmetric difference `(S_1 \\ S_2) union (S_2 \\ S_1)`."
      },
      {
        id: "dl-s6-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Binary to Decimal Maxterm Index",
        syllabusTopic: "Maxterm Indexing",
        question: "Which maxterm index `i` (`0..15`) in `(A, B, C, D)` corresponds to sum term **`(A + B' + C + D')`**?",
        answer: 5,
        explanation: "Uncomplemented = `0` (`A=0, C=0`), Complemented = `1` (`B'=1, D'=1`). Binary `0101_2 = 5`, so `M_5`."
      },
      {
        id: "dl-s6-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Canonical Forms · Product of Two Disjoint Functions",
        syllabusTopic: "Minterm Identities",
        question: "If `F_1(A, B, C) = Sigma m(0, 2, 5)` and `F_2(A, B, C) = Pi M(0, 2, 5, 7)`, what does `F_1 . F_2` simplify to?",
        options: [
          "`1`",
          "`0`",
          "`Sigma m(1, 3, 4, 6)`",
          "`A B C`"
        ],
        answer: 1,
        explanation: "`F_2 = Sigma m(1, 3, 4, 6)` is completely disjoint from `{0, 2, 5}`, so `F_1 . F_2 = 0`."
      },
      {
        id: "dl-s6-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Count of Literal Occurrences in 4-var Minterm",
        syllabusTopic: "Minterms",
        question: "Write `F(A, B, C, D) = Sigma m(3, 7, 11, 15)` in its **minimized SOP form**. How many literals appear in the minimal term?",
        answer: 2,
        explanation: "`{0011, 0111, 1011, 1111}` fixes `C = 1, D = 1` across all 4 combinations of `(A, B)`, minimizing to `C . D` (`2` literals)."
      },
      {
        id: "dl-s6-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Canonical Forms · Self-Dual Condition via Weight",
        syllabusTopic: "Self-Dual Functions",
        question: "If a `4`-variable Boolean function `F` is **self-dual**, how many minterms MUST `F` have?",
        options: [
          "`4`",
          "`8` (half of the `16` truth table rows)",
          "`12`",
          "Any even number"
        ],
        answer: 1,
        explanation: "Every complementary pair `(m_i, m_{15-i})` has exactly `1` row with output `1` and `1` with `0`, forcing `|S| = 2^4 / 2 = 8` minterms."
      },
      {
        id: "dl-s6-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Canonical Forms · Convert POS Product to SOP Minterm Count",
        syllabusTopic: "Canonical Conversion",
        question: "Given `F(A, B, C) = (A + B)(B' + C)`. Convert `F` to canonical SOP `Sigma m(...)`. How many **minterms** does `F` contain?",
        answer: 4,
        explanation: "`(A + B) = 0` at `00x -> {0, 1}`; `(B' + C) = 0` at `x10 -> {2, 6}`. Missing from `{0..7}` gives `Pi M(0, 1, 2, 6) = Sigma m(3, 4, 5, 7)` (`4` minterms)."
      }
    ]
  }
];
