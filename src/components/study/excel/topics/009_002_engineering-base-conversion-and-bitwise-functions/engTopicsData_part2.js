// Data for Topics 9..16 of Excel Module 009_002: Engineering, Base Conversion & Bitwise Functions

export const ENG_TOPICS_PART_2 = [
  // 9
  {
    topicIndex: 9,
    badge: "Right Bit-Shift",
    title: "BITRSHIFT Function — Bitwise Right Shift",
    subtitle:
      "Shift bits rightward by shift_amount positions (discarding low-order bits, equivalent to floor division INT(number / 2^shift_amount)), unpack high bytes/fields, and apply negative-shift symmetry.",
    analogyTitle: "Sliding Bits Rightward & Dropping Remainder Bits Off the Edge",
    analogyBody:
      "BITRSHIFT(number, shift_amount) moves bits toward the right end and discards the lowest shift_amount bits—performing exact unsigned integer floor division by 2^shift_amount! Unpacking packed hardware words becomes effortless: =BITRSHIFT(Packet16, 8) grabs the upper 8 bits cleanly!",
    signature: "=BITRSHIFT(number, shift_amount)",
    syntaxTable: {
      headers: ["Expression", "Bit Movement", "Equivalent Math", "Output"],
      rows: [
        ["=BITRSHIFT(24, 2)", "00011000 >> 2 -> 00000110", "INT(24 / 2^2)", "6"],
        ["=BITRSHIFT(13, 1)", "00001101 >> 1 -> 00000110", "INT(13 / 2) = 6 (lowest bit 1 dropped)", "6"],
        ["=BITRSHIFT(6, -2)", "Negative right shift moves LEFT << 2!", "6 * 4", "24"],
        ["=BITRSHIFT(val, 8)", "Drops lower byte 0..7 cleanly", "Unpacks Upper Byte!", "High byte int"]
      ]
    },
    examples: [
      { label: "Exact Bit Division", formula: "=BITRSHIFT(24, 2)", result: "6", note: "Moves 11000 right 2 positions -> 110 (6)." },
      { label: "Odd Number Truncation", formula: "=BITRSHIFT(13, 1)", result: "6", note: "Remainder bit 1 falls off cleanly (same as QUOTIENT(13,2))." },
      { label: "Unpack High Byte of 16-bit Word", formula: "=BITRSHIFT(4660, 8)", result: "18 (Hex 0x12)", note: "Pairs with BITAND(4660, 255) = 52 (0x34) to unpack 0x1234!" }
    ],
    pitfalls: [
      "Expecting fractional decimals like 6.5 from BITRSHIFT(13, 1)—low bits shifted past position 0 are discarded completely (result is integer 6).",
      "Using negative number—rejected with #NUM!."
    ],
    bestPractices: [
      "Combine BITRSHIFT(packet, offset) + BITAND(..., mask) to decode multi-field packed binary registers cleanly without VBA."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "What does =BITRSHIFT(13, 2) evaluate to?",
        shortAnswer: "3 (Binary 1101 >> 2 = 11 -> 3; drops low '01').",
        explanation: "Floor-divides 13 by 4 -> 3.",
        level: "basic"
      },
      {
        question: "How do you extract the upper byte AND lower byte of a 16-bit integer P?",
        shortAnswer: "Upper Byte = =BITRSHIFT(P, 8) | Lower Byte = =BITAND(P, 255).",
        explanation: "Shifts upper 8 bits down; masks lower 8 bits with 255 (11111111).",
        level: "moderate"
      },
      {
        question: "What does =BITRSHIFT(7, -1) return?",
        shortAnswer: "14 (Negative right shift shifts LEFT by 1 -> 7 * 2).",
        explanation: "Symmetric negative-shift behavior.",
        level: "basic"
      },
      {
        question: "What happens if shift_amount exceeds 53?",
        shortAnswer: "Returns #NUM! because Excel enforces ABS(shift_amount) <= 53.",
        explanation: "Bounds shift count within IEEE 53-bit integer precision.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 9: BITRSHIFT FUNCTION\n=BITRSHIFT(n, k) performs unsigned floor division by 2^k, discarding lower k bits. Pair with BITAND(P, 255) to unpack packed integers."
  },

  // 10
  {
    topicIndex: 10,
    badge: "Binary Mechanics",
    title: "Binary Number Representation",
    subtitle:
      "Master positional binary place weights (128, 64, 32, 16, 8, 4, 2, 1), unsigned 48-bit limits in BIT* functions vs signed two's complement in legacy 10-bit BIN2DEC, and MSB/LSB anatomy.",
    analogyTitle: "Eight Light Bulbs Holding Exact Powers of Two",
    analogyBody:
      "Every 8-bit byte stores numbers by toggling powers of 2 from right (2^0 = 1, LSB) to left (2^7 = 128, MSB). Crucially in Excel: modern BASE()/DECIMAL()/BIT* treat numbers as UNSIGNED magnitudes (0 up to 2^48 - 1), whereas legacy DEC2BIN/BIN2DEC treat 10-bit MSB bit-9 (512 weight) as a signed TWO'S COMPLEMENT negative indicator!",
    signature: "Value = Sum(bit_k * 2^k)  for k = 0, 1, 2, ...",
    syntaxTable: {
      headers: ["Concept / Function", "Bit Width", "Signed vs Unsigned", "Range"],
      rows: [
        ["BASE(n, 2, 8)", "Up to 53-bit magnitude", "Unsigned (>= 0 ONLY)", "0 to 2^53 - 1"],
        ["BITAND / BITOR / BITXOR", "48-bit unsigned", "Unsigned (>= 0 ONLY)", "0 to 2^48 - 1 (281,474,976,710,655)"],
        ["Legacy DEC2BIN / BIN2DEC", "10-bit fixed limit", "Signed Two's Complement!", "-512 to +511 ONLY!"],
        ["Power-of-2 Check", "Is n a single bit?", "=BITAND(n, n-1) = 0", "True for 1, 2, 4, 8, 16..."]
      ]
    },
    examples: [
      { label: "Render 8-Bit Binary String", formula: "=BASE(13, 2, 8)", result: "\"00001101\"", note: "8 + 4 + 1 = 13 cleanly aligned to 8 bits." },
      { label: "Decode Binary Safely > 10 Bits", formula: "=DECIMAL(\"10000000000\", 2)", result: "1024", note: "11 bits works smoothly (DEC2BIN/BIN2DEC crashes!)." },
      { label: "Legacy Two's Complement Quirk", formula: "=BIN2DEC(\"1111111111\")", result: "-1", note: "10th bit set in legacy BIN2DEC means negative two's complement!" },
      { label: "Check If Number Is Power of 2", formula: "=AND(A2>0, BITAND(A2, A2-1)=0)", result: "TRUE for 1,2,4,8...", note: "Classic hardware bit-trick natively in Excel!" }
    ],
    pitfalls: [
      "Assuming BIN2DEC(\"1000000000\") returns 512—WRONG! Because bit 9 (10th bit) is 1, legacy BIN2DEC treats it as signed two's complement -512!",
      "Using 10-bit legacy DEC2BIN(512)—exceeds +511 signed cap and raises #NUM!."
    ],
    bestPractices: [
      "Prefer modern BASE(n, 2, width) and DECIMAL(bin_str, 2) for unsigned bit engineering without the 10-bit/-512 trap."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "Why does =BIN2DEC(\"1111111111\") return -1 instead of 1023?",
        shortAnswer: "Legacy BIN2DEC uses signed 10-bit two's complement whenever the string is 10 characters long starting with '1'.",
        explanation: "Use =DECIMAL(\"1111111111\", 2) -> 1023 for unsigned decoding!",
        level: "advanced"
      },
      {
        question: "What does =BITAND(n, n - 1) = 0 test for positive integers n?",
        shortAnswer: "Checks whether n is an exact power of 2 (contains strictly a single 1-bit in binary).",
        explanation: "For example, 8 (1000) & 7 (0111) = 0; 6 (0110) & 5 (0101) = 4 != 0.",
        level: "advanced"
      },
      {
        question: "What is the decimal weight of the 8th bit (index 7 from right, 0-based) in an unsigned byte?",
        shortAnswer: "128 (2^7).",
        explanation: "Bits 0..7 carry weights 1, 2, 4, 8, 16, 32, 64, 128 summing to max byte value 255.",
        level: "basic"
      },
      {
        question: "Why does DEC2BIN(600) fail with #NUM!?",
        shortAnswer: "Legacy DEC2BIN accepts integers only between -512 and +511; use =BASE(600, 2) instead.",
        explanation: "10-bit signed limit restricts DEC2BIN severely.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 10: BINARY REPRESENTATION\nUnsigned weights 2^k cleanly handled via BASE/DECIMAL (up to 53 bits). Avoid legacy DEC2BIN/BIN2DEC (-512..+511 signed 10-bit traps)."
  },

  // 11
  {
    topicIndex: 11,
    badge: "Multi-Radix Pipelines",
    title: "Decimal, Binary and Hexadecimal Workflows",
    subtitle:
      "Build production multi-radix workflows: RGB Hex color parsing (#1E90FF -> R, G, B integers), MAC/IPv4 octet formatting, and Base-36 compact invoice IDs.",
    analogyTitle: "Human-Readable Decimal <-> Compact Hexadecimal <-> Bitwise Binary",
    analogyBody:
      "Hexadecimal (Base 16) compresses 4 binary bits cleanly into ONE character (0..F), so an 8-bit byte fits neatly into exactly TWO hex digits (00..FF)! That makes Base-16 workflows essential for RGB colors (#FF6347), IPv4 hex masks, memory dumps, and UUID nibbles.",
    signature: "1 Hex Digit = 4 Binary Bits  |  1 Byte (0..255) = 2 Hex Digits (00..FF)",
    syntaxTable: {
      headers: ["Workflow", "Formula Pipeline", "Sample Input", "Output"],
      rows: [
        ["Hex -> Red Channel", "=DECIMAL(MID(A2, 2, 2), 16)", "\"#1E90FF\"", "30"],
        ["RGB(30, 144, 255) -> Hex", "=\"#\"&BASE(R,16,2)&BASE(G,16,2)&BASE(B,16,2)", "30, 144, 255", "\"#1E90FF\""],
        ["Hex Byte -> 8-Bit Binary", "=BASE(DECIMAL(HexCell, 16), 2, 8)", "\"A5\"", "\"10100101\""],
        ["Binary Byte -> Hex", "=BASE(DECIMAL(BinCell, 2), 16, 2)", "\"10100101\"", "\"A5\""]
      ]
    },
    examples: [
      { label: "Parse Blue Channel from CSS Hex", formula: "=DECIMAL(RIGHT(\"#1E90FF\", 2), 16)", result: "255", note: "RIGHT(...,2) pulls FF -> 255." },
      { label: "Assemble Hex Color Code", formula: "=\"#\" & BASE(30,16,2) & BASE(144,16,2) & BASE(255,16,2)", result: "\"#1E90FF\"", note: "min_length=2 keeps leading zeros on 00..0F!" },
      { label: "Direct Hex <-> 8-Bit Binary", formula: "=BASE(DECIMAL(\"0F\", 16), 2, 8)", result: "\"00001111\"", note: "Chain DECIMAL -> BASE seamlessly!" }
    ],
    pitfalls: [
      "Forgetting min_length = 2 when building CSS Hex colors (#F90FF invalid 5-digit hex instead of #0F90FF!).",
      "Using HEX2BIN directly on >8-bit (more than 10-bit binary) hex numbers -> throws #NUM!!"
    ],
    bestPractices: [
      "Always pair BASE(val, 16, 2) with zero-padding width 2 per byte.",
      "Chain DECIMAL(..., from_base) -> BASE(..., to_base, pad) uniformly for ANY radix pair between Base 2 and Base 36."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "Why does every byte (0..255) map cleanly to exactly 2 Hexadecimal characters?",
        shortAnswer: "16^2 = 256 (00 to FF covers 0 to 255 cleanly, 4 bits per hex nibble).",
        explanation: "Perfect nibble alignment makes Hex universal in computing.",
        level: "basic"
      },
      {
        question: "Write an Excel formula converting decimal RGB integers in B2, C2, D2 into #RRGGBB CSS Hex.",
        shortAnswer: "=\"#\" & BASE(B2, 16, 2) & BASE(C2, 16, 2) & BASE(D2, 16, 2)",
        explanation: "min_length = 2 guarantees leading zero padding for channels 0..15.",
        level: "moderate"
      },
      {
        question: "How do you extract the Green integer (0..255) from string #1E90FF in cell A2?",
        shortAnswer: "=DECIMAL(MID(A2, 4, 2), 16) -> 144.",
        explanation: "MID skips '#', skips '1E', and reads '90' (hex 90 = 9*16 = 144).",
        level: "basic"
      },
      {
        question: "Convert large 16-bit Hex string \"FFFF\" into binary without hitting HEX2BIN's #NUM! 10-bit limit.",
        shortAnswer: "=BASE(DECIMAL(\"FFFF\", 16), 2, 16) -> \"1111111111111111\".",
        explanation: "Bypasses legacy 10-bit HEX2BIN ceilings cleanly.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 11: DEC, BIN & HEX WORKFLOWS\nHex <-> Binary aligns 4 bits per hex digit. Use BASE(DECIMAL(txt, src_base), dst_base, pad) cleanly for all conversions without legacy 10-bit caps."
  },

  // 12
  {
    topicIndex: 12,
    badge: "RBAC & Bitflags",
    title: "Bitwise Logic in Excel",
    subtitle:
      "Implement production-grade bitmask permission engines (RBAC Read/Write/Execute/Admin), IoT device fault code decoders, and compact set intersections directly inside Excel tables.",
    analogyTitle: "Packing 8 Boolean Switches Into One Integer Column",
    analogyBody:
      "Instead of bloating an IoT sensor table or user permission database with 12 separate TRUE/FALSE columns, embedded systems pack 8 status flags into ONE byte 0..255 (Bit 1 = WiFi, Bit 2 = Sync, Bit 4 = Overheat, Bit 8 = LowBatt). Inside Excel, BITAND, BITOR, and BITXOR unpack, test, grant, and revoke individual permissions cleanly!",
    signature: "HasFlag(v, mask) := (BITAND(v, mask) = mask)  |  SetFlag(v, mask) := BITOR(v, mask)",
    syntaxTable: {
      headers: ["RBAC / Telemetry Task", "Power-of-2 Operation", "Formula Pattern"],
      rows: [
        ["Test single flag (e.g. Overheat=4)", "Bitwise AND match", "=BITAND(StatusByte, 4) = 4"],
        ["Test ALL multiple flags (1 & 4)", "Combined mask 5 = 1|4", "=BITAND(StatusByte, 5) = 5"],
        ["Test ANY flag (1 or 8 active)", "Check non-zero intersection", "=BITAND(StatusByte, 9) > 0"],
        ["Force Flag ON cleanly", "Bitwise OR", "=BITOR(StatusByte, 4)"],
        ["Force Flag OFF cleanly", "Subtract masked bit", "=StatusByte - BITAND(StatusByte, 4)"]
      ]
    },
    examples: [
      { label: "Check WiFi (Bit 1) Flag", formula: "=IF(BITAND(D3, 1) = 1, \"YES\", \"NO\")", result: "\"YES\" (D3=13)", note: "Power of 2 weight 1 tests bit 0." },
      { label: "Check Both WiFi(1) & Overheat(4)", formula: "=BITAND(D3, 1 + 4) = 5", result: "TRUE (for D3=13)", note: "Validates multiple required permissions simultaneously!" },
      { label: "Revoke Write(2) Safely", formula: "=D3 - BITAND(D3, 2)", result: "Revokes bit 2 cleanly", note: "Safe even if bit 2 was already 0." }
    ],
    pitfalls: [
      "Using non-power-of-2 bit masks (3, 5, 6) as individual atomic flags—overlaps bits and causes false positives!",
      "Forgetting to check = mask (or > 0)—in Excel BITAND(13, 4) returns 4, NOT boolean TRUE (though IF(4, ...) treats non-zero as TRUE, explicit comparison = 4 is clearer and safer for compound masks)."
    ],
    bestPractices: [
      "Assign strict powers of two (1, 2, 4, 8, 16, 32... = BITLSHIFT(1, i)) for every independent flag bit.",
      "Wrap =AND(BITAND(val, mask) = mask) for multi-flag permission verification."
    ],
    sheetName: "4_Toolkit_Project",
    questions: [
      {
        question: "If Read=1, Write=2, Execute=4, Admin=8, what decimal value grants Read + Execute + Admin without Write?",
        shortAnswer: "13 (1 + 4 + 8 = 13 -> binary 1101).",
        explanation: "Bit 2 (Write) stays 0.",
        level: "basic"
      },
      {
        question: "Write an Excel formula testing whether user byte B2 holds BOTH Write(2) AND Admin(8).",
        shortAnswer: "=BITAND(B2, 10) = 10 (where 10 = 2 + 8).",
        explanation: "Only returns TRUE when both bit 2 and bit 8 are enabled.",
        level: "moderate"
      },
      {
        question: "How do you test if B2 holds AT LEAST ONE of Write(2) OR Admin(8)?",
        shortAnswer: "=BITAND(B2, 10) > 0.",
        explanation: "Any shared bit produces a positive non-zero result.",
        level: "moderate"
      },
      {
        question: "How can Excel 365 TEXTJOIN decode an active status byte D3 into human flag names cleanly?",
        shortAnswer: "=TEXTJOIN(\", \", TRUE, IF(BITAND(D3, {1,2,4,8})={1,2,4,8}, {\"WiFi\",\"Sync\",\"Overheat\",\"LowBatt\"}, \"\"))",
        explanation: "Dynamic array bitwise mask spills matching labels directly into TEXTJOIN!",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 12: BITWISE LOGIC IN EXCEL\nCheck ALL flags: BITAND(v, mask)=mask; ANY flag: BITAND(v, mask)>0; Set ON: BITOR(v, mask); Set OFF: v - BITAND(v, mask)."
  },

  // 13
  {
    topicIndex: 13,
    badge: "Physics & IoT Models",
    title: "Engineering Unit Conversion Models",
    subtitle:
      "Design multi-stage dimensional models combining CONVERT(), density factors, metric scaling, and live sensor unit selectors for logistics, HVAC, electrical energy, and cloud telemetry.",
    analogyTitle: "Single-Source SI Computation Core + Edge Display Conversion",
    analogyBody:
      "Never store half a logistics sheet in lbm and half in kg inside calculations! Great engineering workbooks normalize every incoming measurement ONCE using CONVERT(raw_val, raw_unit, canonical_SI_unit) on entry, compute physics/pricing uniformly in SI units (kg, m, J, C), and run one final CONVERT(..., desired_unit) at display time!",
    signature: "Normalized_SI = CONVERT(Input, Raw_Unit, \"kg\")  |  Display = CONVERT(Normalized_SI, \"kg\", Target_Unit)",
    syntaxTable: {
      headers: ["Engineering Domain", "Input Unit", "Canonical SI Unit", "Model Formula"],
      rows: [
        ["Logistics Freight Mass", "\"lbm\" / \"ozm\" / \"ton\"", "\"kg\"", "=CONVERT(B2, C2, \"kg\") * RatePerKg"],
        ["Electrical Consumption", "\"kWh\" or \"Wh\"", "\"J\" (Joules)", "=CONVERT(kWh, \"kWh\", \"J\")"],
        ["HVAC Thermal Monitoring", "\"F\" / \"K\"", "\"C\" (Celsius)", "=CONVERT(TempF, \"F\", \"C\")"],
        ["Bandwidth & Storage", "\"Mibyte\" / \"Gibyte\"", "\"byte\"", "=CONVERT(Size, UnitCell, \"Mibyte\")"]
      ]
    },
    examples: [
      { label: "Dynamic User-Selected Unit Output", formula: "=CONVERT(B3, \"C\", $G$2)", result: "Live unit switching", note: "User dropdown in $G$2 switches entire report between C, F, and K cleanly!" },
      { label: "Freight Cost Normalization", formula: "=CONVERT(Weight, RawUnit, \"kg\") * Tariff_INR_kg", result: "Total Freight ₹", note: "Eliminates manual 0.453592 magic numbers." },
      { label: "Power to Energy Calculation", formula: "=CONVERT(Power_kW * Hours, \"kWh\", \"BTU\")", result: "Thermal BTU", note: "Combines arithmetic with native energy unit bridge." }
    ],
    pitfalls: [
      "Hardcoding approximate decimals like * 0.454 instead of CONVERT(x, \"lbm\", \"kg\")—compounds rounding errors on large batches.",
      "Putting unit symbols inside the same number cell (\"150 kg\" text string)—breaks CONVERT unless stripped (VALUE(TEXTBEFORE(...)))."
    ],
    bestPractices: [
      "Keep numeric values strictly in pure numeric columns and store unit strings in an adjacent validated Unit column.",
      "Compute core physics/cost math in consistent SI base units, converting ONLY at input ingestion and output presentation."
    ],
    sheetName: "1_CONVERT_Units",
    questions: [
      {
        question: "Why should engineering models convert mixed inputs (mi, ft, km) to ONE canonical SI unit before summing?",
        shortAnswer: "Prevents silent unit-mixing bugs (adding raw miles directly to kilometers!) and keeps formulas uniform across rows.",
        explanation: "Normalize at the boundary with CONVERT(val, unit_cell, \"km\").",
        level: "basic"
      },
      {
        question: "What happens if an Excel cell displays \"37 C\" typed literally as text inside =CONVERT(A2, \"C\", \"F\")?",
        shortAnswer: "Raises #VALUE! because A2 is a text string, not a pure number.",
        explanation: "Use pure numeric 37 formatted cleanly via Custom Number Format 0.0 \"°C\", keeping the underlying cell numeric!",
        level: "moderate"
      },
      {
        question: "How does a Custom Number Format improve engineering sheets used with CONVERT()?",
        shortAnswer: "Formatting numeric 37 with 0.0 \"°C\" displays units cleanly on screen while preserving numeric type for CONVERT().",
        explanation: "Separates visual label from numerical value cleanly.",
        level: "moderate"
      },
      {
        question: "Compute how many Mebibytes (Mibyte) equal 2 Gibibytes (Gibyte) inside CONVERT().",
        shortAnswer: "=CONVERT(2, \"Gibyte\", \"Mibyte\") -> 2048.",
        explanation: "2 * 1024 = 2048 Mibytes.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 13: ENGINEERING UNIT MODELS\nKeep numbers purely numeric (use Custom Number Formats for display labels), normalize raw units into SI via CONVERT(val, unit_col, 'kg'/'C'/'m'), and never hardcode magic factors."
  },

  // 14
  {
    topicIndex: 14,
    badge: "Nested Conversions",
    title: "Combining Base Conversion Functions",
    subtitle:
      "Chain DECIMAL(), BASE(), BITAND/BITLSHIFT/BITRSHIFT, ARABIC(), ROMAN(), and text manipulation (MID, TEXTSPLIT) into unified base-to-base transformation pipelines.",
    analogyTitle: "Decimal Integer as the Universal Bridge Between All Systems",
    analogyBody:
      "Excel has no single HEX2BASE36() function—nor does it need one! Just as SI units bridge physical measurements, **Base-10 Decimal** via DECIMAL(text, src_radix) is the universal bridge connecting EVERY number base from Base 2 to Base 36. Pipeline pattern: BASE(DECIMAL(InputText, SrcBase), DstBase, MinPad)!",
    signature: "=BASE(DECIMAL(text, src_radix), dst_radix, [min_length])",
    syntaxTable: {
      headers: ["Pipeline Conversion", "Unified Formula", "Example Input", "Output"],
      rows: [
        ["Base 16 -> Base 2 (padded)", "=BASE(DECIMAL(A2, 16), 2, 8)", "\"2F\"", "\"00101111\""],
        ["Base 2 -> Base 36", "=BASE(DECIMAL(A2, 2), 36)", "\"1000111\"", "\"1Z\" (71)"],
        ["Roman -> Binary", "=BASE(ARABIC(A2), 2, 8)", "\"XIV\"", "\"00001110\""],
        ["Increment Base-36 Invoice ID", "=BASE(DECIMAL(A2, 36) + 1, 36, 4)", "\"00ZZ\"", "\"0100\""]
      ]
    },
    examples: [
      { label: "Auto-Increment Base-36 Code", formula: "=BASE(DECIMAL(\"00ZZ\", 36) + 1, 36, 4)", result: "\"0100\"", note: "Generates alphanumeric sequential IDs cleanly!" },
      { label: "IPv4 String -> 32-Bit Unsigned Int", formula: "=LET(o, DECIMAL(TEXTSPLIT(A2, \".\"), 10), BITLSHIFT(INDEX(o,1),24)+BITLSHIFT(INDEX(o,2),16)+BITLSHIFT(INDEX(o,3),8)+INDEX(o,4))", result: "32-bit IPv4 int", note: "Fits well within Excel's 48-bit BITLSHIFT ceiling!" },
      { label: "Roman Chapter to Hex Tag", formula: "=BASE(ARABIC(\"XXV\"), 16, 2)", result: "\"19\"", note: "XXV (25) -> 0x19 cleanly!" }
    ],
    pitfalls: [
      "Nesting ARABIC() + BASE() on negative Roman strings (\"-IV\")—ARABIC returns -4, causing BASE(-4, ...) to throw #NUM! unless guarded!",
      "Forgetting min_length in BASE(), causing fixed-width IDs (001A) to lose leading zeros."
    ],
    bestPractices: [
      "Always pass through base-10 integer via DECIMAL(str, src) or ARABIC(str) before transforming into any target radix or bitwise operation."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "Convert Octal string \"77\" directly into an 8-bit Binary string using one modern Excel formula.",
        shortAnswer: "=BASE(DECIMAL(\"77\", 8), 2, 8) -> \"00111111\" (Decimal 63).",
        explanation: "DECIMAL(\"77\", 8) = 63; BASE(63, 2, 8) = \"00111111\".",
        level: "basic"
      },
      {
        question: "What does =BASE(DECIMAL(\"000F\", 16) + 1, 16, 4) output?",
        shortAnswer: "\"0010\" (15 + 1 = 16 in Base-16 padded to 4 chars).",
        explanation: "Clean hexadecimal sequence increment.",
        level: "moderate"
      },
      {
        question: "Why can IPv4 32-bit shifts (BITLSHIFT(octet1, 24)) run safely inside Excel's bitwise engine?",
        shortAnswer: "32 bits stay well below Excel's 48-bit unsigned bitwise maximum (2^48 - 1).",
        explanation: "Max 32-bit unsigned value is ~4.29 billion vs 281 trillion limit.",
        level: "advanced"
      },
      {
        question: "Spot the failure: =BASE(ARABIC(\"-V\"), 2).",
        shortAnswer: "Raises #NUM! because ARABIC(\"-V\") evaluates to -5 and BASE() strictly forbids negative inputs.",
        explanation: "Check >= 0 before passing into BASE().",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 14: COMBINING BASE CONVERSIONS\nUse Base-10 integer as universal bridge: BASE(DECIMAL(txt, src), dst, pad) converts across ANY pair in bases 2..36 cleanly."
  },

  // 15
  {
    topicIndex: 15,
    badge: "Error Guards",
    title: "Bitwise Error Handling",
    subtitle:
      "Diagnose and prevent #NUM! and #VALUE! failures in BIT*, BASE, DECIMAL, and CONVERT caused by negative inputs, 48-bit ceilings, non-integer fractions, and invalid unit/digit strings.",
    analogyTitle: "Strict Hardware Bounds Checking Before Bit Arithmetic",
    analogyBody:
      "Excel's engineering functions enforce mathematical boundaries strictly: all BIT* and BASE() inputs MUST be non-negative, BIT* outputs CANNOT exceed 2^48 - 1, ABS(shift_amount) <= 53, and DECIMAL rejects characters not belonging to its radix. Adding lightweight guard checks (IF(OR(A2<0, A2>=2^48), ...) + IFERROR) prevents ugly cascade crashes!",
    signature: "=IF(OR(val<0, val>=2^48), \"Out of 48-Bit Range\", BITAND(val, mask))",
    syntaxTable: {
      headers: ["Error Trigger", "Function(s)", "Exact Error", "Root Prevention Guard"],
      rows: [
        ["Input < 0 (negative)", "BIT*, BASE", "#NUM!", "Check val >= 0 before calling BIT* / BASE"],
        ["Value or result > 2^48 - 1", "BITAND, BITOR, BITXOR, LSHIFT", "#NUM!", "Enforce ceiling < 2^48 (281,474,976,710,656)"],
        ["Non-numeric text arg", "BIT*, BASE, CONVERT", "#VALUE!", "Coerce/validate with ISNUMBER()"],
        ["Decimal fractions e.g. 5.9", "BIT* / BASE", "Wait: Fractions TRUNCATED vs #NUM?", "BASE truncates; Excel truncates/rejects? Always use INT() explicitly!"],
        ["Digit >= radix OR bad unit", "DECIMAL(\"19\",8) / CONVERT(\"kg\",\"m\")", "#NUM! / #N/A", "Wrap IFERROR/validate inputs via Data Validation"]
      ]
    },
    examples: [
      { label: "48-Bit Overflow Trap", formula: "=BITLSHIFT(1, 48)", result: "#NUM!", note: "2^48 crosses maximum 48-bit ceiling (max safe shift for 1 is 47)." },
      { label: "Safe Overflow-Guarded Mask", formula: "=IF(OR(A2<0, A2>2^48-1), \"Range Error\", BITAND(INT(A2), 15))", result: "Guarded integer or message", note: "Explicitly guards sign, upper bound, and fractional bits." },
      { label: "Safe Hex Input Parser", formula: "=IFERROR(DECIMAL(UPPER(TRIM(A2)), 16), \"Invalid Hex\")", result: "Integer or 'Invalid Hex'", note: "Trims accidental whitespace from pasted hex logs cleanly." }
    ],
    pitfalls: [
      "Expecting BITAND to handle 64-bit hardware registers (C/C++ uint64_t) directly—64-bit integers exceed 2^48 - 1 and throw #NUM! (must split into High 32-bit + Low 32-bit columns!).",
      "Allowing copy-pasted hex strings with trailing spaces (\"FF \") inside DECIMAL without TRIM()? Wait—leading/trailing spaces trim in some builds, yet TRIM(CLEAN(...)) guarantees zero invisible non-printing characters!"
    ],
    bestPractices: [
      "Split 64-bit masks into separate High_32 and Low_32 columns whenever modeling full 64-bit hardware telemetry in Excel.",
      "Wrap external hex/binary log inputs in IFERROR(DECIMAL(TRIM(x), radix), ...)."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "Why does =BITAND(-4, 2) fail with #NUM!?",
        shortAnswer: "Excel's bitwise functions work only on non-negative integers (>= 0).",
        explanation: "Use explicit sign checking before calling BITAND/BITOR/BITXOR.",
        level: "basic"
      },
      {
        question: "How can an embedded engineer manipulate a 64-bit integer register in Excel given the 48-bit BIT* limit?",
        shortAnswer: "Split the 64-bit hex/binary string cleanly into upper 32-bit (LEFT 8 hex chars) and lower 32-bit (RIGHT 8 hex chars) columns via DECIMAL(..., 16), running BIT* on each 32-bit half!",
        explanation: "32 bits stay safely within both 48-bit BIT* and 53-bit IEEE limits.",
        level: "advanced"
      },
      {
        question: "What triggers #VALUE! vs #NUM! inside BITAND(a, b)?",
        shortAnswer: "Non-numeric text like BITAND(\"abc\", 1) raises #VALUE!; negative numbers or values >= 2^48 raise #NUM!.",
        explanation: "Knowing exact error distinctions speeds up spreadsheet debugging.",
        level: "moderate"
      },
      {
        question: "Why does =BITRSHIFT(10, 60) throw #NUM! even though shifting right makes the result 0?",
        shortAnswer: "Excel enforces ABS(shift_amount) <= 53 strictly regardless of direction.",
        explanation: "Clamp large shifts cleanly (MIN(shift, 48)).",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 15: BITWISE ERROR HANDLING\nBIT* bounds: 0 <= n < 2^48, ABS(shift) <= 53 (#NUM! if violated; #VALUE! on text). Split 64-bit registers into High32 / Low32 halves."
  },

  // 16
  {
    topicIndex: 16,
    badge: "Version Compatibility",
    title: "Engineering Function Compatibility",
    subtitle:
      "Compare version availability across Excel 2007/2010 vs Excel 2013+ (BIT*, BASE, DECIMAL, ARABIC), vs legacy Analysis ToolPak BIN2DEC/HEX2DEC, and handle _xlfn. compatibility safely.",
    analogyTitle: "Knowing When Excel 2013 Built-Ins Replaced Analysis ToolPak Caps",
    analogyBody:
      "CONVERT() and ROMAN() have been standard since classic Excel (2007+), whereas BASE, DECIMAL, ARABIC, BITAND, BITOR, BITXOR, BITLSHIFT, and BITRSHIFT were introduced in **Excel 2013**. Older pre-2013 workbooks relied on Analysis ToolPak functions (BIN2HEX, HEX2DEC) which suffered severe 10-bit/-512 limits—today, every modern desktop/web Excel (2013 through 365) runs the clean 2013+ suite natively!",
    signature: "Legacy (2007+): CONVERT, ROMAN, BIN2DEC(10-bit!) | Modern (2013–365): BASE, DECIMAL, ARABIC, BIT*",
    syntaxTable: {
      headers: ["Function Group", "Introduced Version", "Excel Web / Mac Support", "Notes / Migration Tip"],
      rows: [
        ["CONVERT(), ROMAN()", "Excel 2007+ (Earlier w/ ATP)", "Full support everywhere", "Universal compatibility"],
        ["BASE(), DECIMAL(), ARABIC()", "Excel 2013+", "Full support everywhere", "Replaces 10-bit BIN2*/OCT2*/HEX2* caps!"],
        ["BITAND / BITOR / BITXOR / LSHIFT / RSHIFT", "Excel 2013+", "Full support everywhere", "Pre-2013 Excel shows _xlfn.BITAND -> #NAME?"],
        ["BIN2DEC / OCT2HEX / HEX2DEC", "Excel 2007+ (ATP prior)", "Full (10-bit / 40-bit cap!)", "Avoid for >10-bit binary strings"]
      ]
    },
    examples: [
      { label: "Universal Binary Conversion (2013+)", formula: "=BASE(A2, 2, 8)", result: "8-bit text cleanly", note: "Works across Excel 2013, 2016, 2019, 2021, 365, Web, and Mac." },
      { label: "Legacy 2010 Fallback (if forced)", formula: "=DEC2BIN(A2, 8)", result: "Works ONLY for -512..+511!", note: "Only needed if supporting 15-year-old pre-2013 Office installations." },
      { label: "Updated 1995 CONVERT Extensions", formula: "=CONVERT(10, \"Gibyte\", \"Mibyte\")", result: "10240", note: "IEC binary prefixes and expanded metric prefixes added in Excel 2013+." }
    ],
    pitfalls: [
      "Using binary IEC prefixes (Gibyte, Mibyte, kip) or ton extensions cleanly in 2013+ while assuming Excel 2010 desktops support them—many extended CONVERT units also shipped in Excel 2013!",
      "Saving workbooks strictly in legacy .xls (Excel 97–2003 format)—drops newer function tokens and strips modern formatting!"
    ],
    bestPractices: [
      "Save all engineering workbooks in .xlsx (or .xlsb)—never legacy .xls.",
      "Prefer Excel 2013+ functions (BASE, DECIMAL, ARABIC, BIT*) for universal coverage across modern Windows, Mac, and Excel for the Web."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "In which version of Excel were BITAND, BITOR, BITXOR, BITLSHIFT, BITRSHIFT, BASE, DECIMAL, and ARABIC introduced?",
        shortAnswer: "Excel 2013 (supported across 2013, 2016, 2019, 2021, 365, and Excel for the Web).",
        explanation: "Very broad compatibility across nearly all modern workplaces.",
        level: "basic"
      },
      {
        question: "Why should modern models prefer DECIMAL()/BASE() over BIN2DEC()/DEC2BIN() unless strictly targeting pre-2013 Excel?",
        shortAnswer: "DEC2BIN/BIN2DEC cap at 10 signed bits (-512 to +511), whereas BASE/DECIMAL handle bases 2..36 cleanly up to 53-bit integers.",
        explanation: "No silent sign flips or 10-bit crashes.",
        level: "moderate"
      },
      {
        question: "What happens if an .xlsx using BITAND() is converted down to legacy Excel 97–2003 .xls format?",
        shortAnswer: "Functions added in 2013+ turn into #NAME? compatibility failures (_xlfn.BITAND) inside older engines.",
        explanation: "Keep modern .xlsx format consistently.",
        level: "basic"
      },
      {
        question: "Why did Excel 2013 expand CONVERT() with prefixes like Ki, Mi, Gi?",
        shortAnswer: "To support exact IEC binary storage multiples (1024) alongside standard SI powers of 10 (1000) for IT/cloud modeling.",
        explanation: "Eliminates manual * 1024^2 storage formulas.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 16: ENGINEERING COMPATIBILITY\nCONVERT & ROMAN: 2007+ | BASE, DECIMAL, ARABIC, BIT* & IEC units ('Gibyte'): 2013+. Save as .xlsx (never .xls)."
  }
];
