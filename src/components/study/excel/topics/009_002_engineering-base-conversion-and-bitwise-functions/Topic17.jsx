import React, { useMemo, useState } from "react";
import {
  Cpu,
  Download,
  FileText,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Sliders,
  Binary,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import ExcelFileLoader from "../../../../../common/ExcelFileLoader";
import sampleWorkbookUrl from "./excel_files/009_002_engineering_bitwise_master.xlsx?url";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";

const DEVICE_PRESETS = [
  { id: "IOT-01", label: "IOT-01 (Normal + Alert)", tempC: 24.5, flags: 13 },
  { id: "IOT-02", label: "IOT-02 (Maint + Overheat)", tempC: 38.0, flags: 21 },
  { id: "IOT-03", label: "IOT-03 (Secure Nominal)", tempC: 18.2, flags: 3 },
  { id: "IOT-04", label: "IOT-04 (Critical Lock)", tempC: 62.4, flags: 45 },
];

const REGISTER_FLAGS = [
  { bit: 5, mask: 32, code: "FW_LOCK", label: "Firmware Lock (Bit 32)" },
  { bit: 4, mask: 16, code: "MAINT", label: "Maintenance Mode (Bit 16)" },
  { bit: 3, mask: 8, code: "LOW_BAT", label: "Low Battery (Bit 8)" },
  { bit: 2, mask: 4, code: "OVERHEAT", label: "Overheat Alert (Bit 4)" },
  { bit: 1, mask: 2, code: "TLS_ENC", label: "TLS Encrypted (Bit 2)" },
  { bit: 0, mask: 1, code: "WIFI_ON", label: "Wi-Fi Online (Bit 1)" },
];

const CAPSTONE_QUIZ = [
  {
    id: 1,
    question: "Which formula converts 100 degrees Celsius stored in B3 to Fahrenheit cleanly in Excel?",
    options: [
      '=CONVERT(B3, "c", "f")',
      '=CONVERT(B3, "C", "F")',
      '=CONVERT(B3, "Celsius", "Fahrenheit")',
      '=BASE(B3, "C", "F")',
    ],
    correct: 1,
    explanation: 'CONVERT unit codes are strictly case-sensitive: "C" and "F" are required; lowercase "c" or full names raise #N/A.',
  },
  {
    id: 2,
    question: 'What is the return value and data type of =BASE(13, 2, 8)?',
    options: [
      "Numeric value 1101",
      'Text string "00001101"',
      'Text string "1101"',
      "Boolean TRUE",
    ],
    correct: 1,
    explanation: 'BASE() always returns a Text string, and min_length = 8 pads leading zeros cleanly to 8 characters: "00001101".',
  },
  {
    id: 3,
    question: 'How should you test whether Bit 4 (Overheat) is turned ON inside integer byte cell D3?',
    options: [
      '=IF(BITAND(D3, 4) = 1, "YES", "NO")',
      '=IF(BITAND(D3, 4) = 4, "YES", "NO")',
      '=IF(BITOR(D3, 4) = 4, "YES", "NO")',
      '=IF(D3 + 4 = 8, "YES", "NO")',
    ],
    correct: 1,
    explanation: "BITAND(D3, 4) returns 4 (the bit weight), not 1. Always compare = 4 (or > 0) for reliable bitmask checks.",
  },
  {
    id: 4,
    question: "Which expression turns ON Bit 2 in register D3 idempotently, even if Bit 2 is already active?",
    options: [
      "=D3 + 2",
      "=BITOR(D3, 2)",
      "=BITXOR(D3, 2)",
      "=BITLSHIFT(D3, 2)",
    ],
    correct: 1,
    explanation: "BITOR sets the target bit without overflow or accidental clearing if the bit was already 1, unlike arithmetic + or BITXOR.",
  },
  {
    id: 5,
    question: 'What happens if you evaluate =DECIMAL("FF ", 16) when imported hex logs contain a trailing space?',
    options: [
      "Returns 255 automatically",
      "Returns #NUM! or #VALUE! until wrapped with TRIM()",
      "Returns 15",
      "Converts space to 0",
    ],
    correct: 1,
    explanation: "DECIMAL strictly rejects non-radix characters including trailing whitespace; always sanitize imported strings with TRIM().",
  },
  {
    id: 6,
    question: "What does =BITRSHIFT(D3, 4) compute for an 8-bit status byte in D3?",
    options: [
      "Multiplies D3 by 16",
      "Extracts the upper 4-bit nibble (integer quotient FLOOR(D3 / 16))",
      "Clears the top 4 bits and keeps the lower nibble",
      "Converts D3 into Roman numerals",
    ],
    correct: 1,
    explanation: "Right-shifting an 8-bit integer by 4 discards the lower 4 bits and shifts bits 7..4 down into positions 3..0 (dividing by 2^4 = 16).",
  },
  {
    id: 7,
    question: "Which formula converts an incoming Hex telemetry string in cell A2 directly into a padded 8-bit Binary string?",
    options: [
      '=BASE(DECIMAL(TRIM(A2), 16), 2, 8)',
      '=DECIMAL(BASE(A2, 16), 2)',
      '=CONVERT(A2, "Hex", "Bin")',
      '=HEX2DEC(A2, 2, 8)',
    ],
    correct: 0,
    explanation: "Pass through Base-10 integer first via DECIMAL(TRIM(A2), 16), then format into padded 8-bit binary with BASE(..., 2, 8).",
  },
  {
    id: 8,
    question: "Which inputs are strictly rejected with #NUM! by Excel's BITAND, BITOR, BITXOR, and BITLSHIFT?",
    options: [
      "Integers above 255",
      "Negative integers (< 0) or values exceeding 2^48 - 1",
      "Any even integer",
      "Decimal numbers formatted with commas",
    ],
    correct: 1,
    explanation: "Excel's bitwise functions operate strictly on unsigned 48-bit integers in the range [0, 2^48 - 1] (281,474,976,710,655).",
  },
  {
    id: 9,
    question: "Why does =BITXOR(PrevByte, CurrByte) act as an effective audit formula in telemetry monitoring?",
    options: [
      "It prints the average byte size",
      "It highlights strictly the bits that changed state between consecutive readings",
      "It converts bytes to megabytes",
      "It removes all active flags permanently",
    ],
    correct: 1,
    explanation: "XOR outputs 1 only where corresponding bits differ (0->1 or 1->0), pinpointing exact state transitions.",
  },
  {
    id: 10,
    question: "What does =ROMAN(1999, 4) vs =ROMAN(1999, 0) illustrate?",
    options: [
      "Form 4 returns classic MCMXCIX; Form 0 raises #VALUE!",
      "Form 0 produces classic MCMXCIX while Form 4 produces maximally concise MIM",
      "Both return 1999 as an integer",
      "ROMAN rejects numbers above 1000",
    ],
    correct: 1,
    explanation: "Classic form=0 produces MCMXCIX while progressive simplification (form=4) relaxes subtractive rules to yield MIM.",
  },
  {
    id: 11,
    question: "What is the quickest single-formula way to sort legal clauses formatted as Roman numerals (I, II, IV, IX) in Excel?",
    options: [
      "Sort alphabetically A-Z directly",
      "Add helper column =ARABIC(TRIM(clause)) and sort ascending",
      "Apply =CONVERT(clause, \"Roman\", \"Dec\")",
      "Wrap with =BASE(clause, 10)",
    ],
    correct: 1,
    explanation: "Alphabetical sort places IX before V; =ARABIC() converts Roman numeral text into sortable integers.",
  },
  {
    id: 12,
    question: "Why must workbooks using BITAND(), BASE(), DECIMAL(), and ARABIC() be saved as .xlsx or .xlsb rather than legacy .xls?",
    options: [
      ".xls supports only 16 columns",
      "Those functions were introduced in Excel 2013 and turn into #NAME? errors in legacy Excel 97-2003 .xls format",
      "Excel deletes numeric sheets in .xlsx",
      "CONVERT() requires .xls format",
    ],
    correct: 1,
    explanation: "Excel 2013+ engineering functions require OpenXML (.xlsx) or binary (.xlsb) workbook formats to avoid compatibility errors.",
  },
];

const CAPSTONE_NOTE = [
  "MODULE 009_002 CAPSTONE PROJECT: IOT TELEMETRY & RBAC BITWISE TOOLKIT",
  "=======================================================================",
  "",
  "1. UNIT TELEMETRY ARCHITECTURE (4_Toolkit_Project)",
  "   - Celsius -> Fahrenheit : =ROUND(CONVERT(B3, \"C\", \"F\"), 2)",
  "   - Celsius -> Kelvin     : =ROUND(CONVERT(B3, \"C\", \"K\"), 2)",
  "   - Storage KiB -> Bytes  : =CONVERT(Val, \"Kibyte\", \"byte\")",
  "",
  "2. UNIVERSAL RADIX BRIDGE",
  "   - Any Base (2..36) -> Dec : =DECIMAL(TRIM(TextCode), src_radix)",
  "   - Dec -> Fixed-Width Base : =BASE(DecVal, dst_radix, min_len)",
  "   - Roman Sort Key          : =ARABIC(TRIM(RomanText))",
  "",
  "3. 8-BIT REGISTER DECODER FORMULA SET",
  "   - Full 8-bit Binary : =BASE(D3, 2, 8)",
  "   - 2-Char Hex Byte   : =BASE(D3, 16, 2)",
  "   - Test Bit Mask M   : =IF(BITAND(D3, M)=M, \"YES\", \"NO\")",
  "   - Enable Bit M      : =BITOR(D3, M)",
  "   - Clear Bit M       : =D3 - BITAND(D3, M)",
  "   - High / Low Nibble : =BITRSHIFT(D3, 4) and =BITAND(D3, 15)",
  "   - Change Audit Mask : =BITXOR(PrevByte, CurrByte)",
  "",
  "4. ENGINE GUARDRAILS",
  "   - Keep all BIT* inputs between 0 and 2^48 - 1 (48-bit unsigned).",
  "   - Clamp shift counts to ABS(shift_amount) <= 53.",
  "   - Save strictly as .xlsx for Excel 2013+ compatibility.",
].join("\n");

export default function Topic17() {
  const [selectedPreset, setSelectedPreset] = useState("IOT-01");
  const [tempC, setTempC] = useState(24.5);
  const [statusByte, setStatusByte] = useState(13);

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const applyPreset = (preset) => {
    setSelectedPreset(preset.id);
    setTempC(preset.tempC);
    setStatusByte(preset.flags);
  };

  const toggleFlag = (mask) => {
    setSelectedPreset("CUSTOM");
    setStatusByte((prev) => prev ^ mask);
  };

  const metrics = useMemo(() => {
    const safeTemp = Number.isFinite(Number(tempC)) ? Number(tempC) : 0;
    const tempF = Math.round(((safeTemp * 9) / 5 + 32) * 100) / 100;
    const tempK = Math.round((safeTemp + 273.15) * 100) / 100;
    const bin8 = (statusByte & 0xff).toString(2).padStart(8, "0");
    const hex2 = (statusByte & 0xff).toString(16).toUpperCase().padStart(2, "0");
    const highNibble = (statusByte >> 4) & 0xf;
    const lowNibble = statusByte & 0xf;
    const activeFlags = REGISTER_FLAGS.filter((f) => (statusByte & f.mask) === f.mask);
    return { tempF, tempK, bin8, hex2, highNibble, lowNibble, activeFlags };
  }, [tempC, statusByte]);

  const handleDownloadWorkbook = () => {
    if (!sampleWorkbookUrl) return;
    const link = document.createElement("a");
    link.href = sampleWorkbookUrl;
    link.download = "009_002_engineering_bitwise_master.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadChecklist = () => {
    const blob = new Blob([CAPSTONE_NOTE], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "009_002_engineering_capstone_checklist.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = CAPSTONE_QUIZ.filter((q) => answers[q.id] === q.correct).length;
  const scorePct = Math.round((correctCount / CAPSTONE_QUIZ.length) * 100);
  const passed = scorePct >= 80;

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <header className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-sky-950/40 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
                Excel Engineering · Module 009_002 · Topic 17 (Capstone)
              </span>
              <span className="px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full">
                Mini Project &amp; 80% Mastery Benchmark
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Engineering and Bitwise Calculation Project
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
              Mini Project: Build an Engineering Unit and Number-System Conversion Toolkit combining CONVERT(), BASE(), DECIMAL(),
              BITAND(), BITOR(), BITXOR(), and BITRSHIFT() to decode live IoT telemetry packets and test mastery across the 18-topic track.
            </p>
          </div>
        </header>

        {/* INTERACTIVE IOT TOOLKIT */}
        <section className="bg-slate-900/90 border border-sky-500/25 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Cpu size={22} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Interactive IoT Telemetry &amp; 8-Bit Register Decoder
                </h2>
                <p className="text-xs text-slate-400">
                  Simulate Excel sheet 4_Toolkit_Project rows live — edit temperature or flip register bits below.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEVICE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedPreset === p.id
                      ? "bg-sky-600 text-white border-sky-400 shadow"
                      : "bg-slate-950 text-slate-300 border-slate-700 hover:border-sky-500/50"
                  }`}
                >
                  {p.id}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT CONTROLS */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                    <Thermometer size={15} /> Sensor Temperature (°C)
                  </label>
                  <span className="font-mono text-sm font-bold text-white">{tempC} °C</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="100"
                  step="0.1"
                  value={tempC}
                  onChange={(e) => {
                    setSelectedPreset("CUSTOM");
                    setTempC(Number(e.target.value));
                  }}
                  className="w-full accent-sky-500 cursor-pointer"
                />
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="0.1"
                    value={tempC}
                    onChange={(e) => {
                      setSelectedPreset("CUSTOM");
                      setTempC(Number(e.target.value));
                    }}
                    className="w-32 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm font-mono text-white"
                  />
                  <span className="text-xs text-slate-400 font-mono">
                    =ROUND(CONVERT({tempC}, &quot;C&quot;, &quot;F&quot;), 2) -&gt; {metrics.tempF} °F · {metrics.tempK} K
                  </span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                    <Sliders size={15} /> Toggle Device Status Bits (BITXOR Masking)
                  </span>
                  <span className="text-xs font-mono text-slate-400">Byte = {statusByte}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {REGISTER_FLAGS.map((flag) => {
                    const active = (statusByte & flag.mask) === flag.mask;
                    return (
                      <button
                        key={flag.bit}
                        onClick={() => toggleFlag(flag.mask)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
                          active
                            ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-200"
                            : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <span className="text-xs font-semibold">{flag.label}</span>
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                            active ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {active ? "1 (ON)" : "0"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT TELEMETRY OUTPUT */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Temp (°F)</div>
                  <div className="text-lg font-extrabold text-amber-400 font-mono">{metrics.tempF}°F</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Status Byte</div>
                  <div className="text-lg font-extrabold text-sky-400 font-mono">{statusByte}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Hex (BASE 16)</div>
                  <div className="text-lg font-extrabold text-violet-400 font-mono">0x{metrics.hex2}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] uppercase text-slate-400 font-semibold">Nibbles Hi/Lo</div>
                  <div className="text-lg font-extrabold text-emerald-400 font-mono">
                    {metrics.highNibble} | {metrics.lowNibble}
                  </div>
                </div>
              </div>

              {/* 8-BIT REGISTER STRIP */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300 flex items-center gap-1.5">
                    <Binary size={14} className="text-sky-400" /> 8-Bit Binary Register (=BASE({statusByte}, 2, 8))
                  </span>
                  <span className="font-mono text-sky-300 font-bold">{metrics.bin8}</span>
                </div>
                <div className="grid grid-cols-8 gap-1.5 text-center">
                  {metrics.bin8.split("").map((bitChar, idx) => {
                    const weight = 1 << (7 - idx);
                    const isOn = bitChar === "1";
                    return (
                      <div
                        key={idx}
                        className={`rounded-lg py-2 border ${
                          isOn
                            ? "bg-sky-500/20 border-sky-400/50 text-sky-200"
                            : "bg-slate-900 border-slate-800 text-slate-500"
                        }`}
                      >
                        <div className="text-[10px] font-mono text-slate-400">{weight}</div>
                        <div className="text-sm font-mono font-extrabold">{bitChar}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FORMULA STRIP */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Equivalent Workbook Formulas (Row 3 Reference)
                </div>
                <div className="space-y-1.5 font-mono text-xs text-slate-200">
                  <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
                    Temp_F: =ROUND(CONVERT(B3, &quot;C&quot;, &quot;F&quot;), 2) -&gt; {metrics.tempF}
                  </div>
                  <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
                    Status_8Bit: =BASE(D3, 2, 8) -&gt; &quot;{metrics.bin8}&quot;
                  </div>
                  <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
                    Overheat Check: =IF(BITAND(D3, 4)=4, &quot;YES&quot;, &quot;NO&quot;) -&gt;{" "}
                    {(statusByte & 4) === 4 ? "YES" : "NO"}
                  </div>
                  <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
                    Upper Nibble: =BITRSHIFT(D3, 4) -&gt; {metrics.highNibble}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXCEL WORKBOOK PRACTICE & DOWNLOADS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5">
            <div>
              <h2 className="text-lg font-bold text-white">Capstone Practice Workbook: 4_Toolkit_Project</h2>
              <p className="text-xs text-slate-400">
                Explore live multi-sheet IoT telemetry formulas or download files for desktop Excel lab verification.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleDownloadChecklist}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-semibold transition cursor-pointer"
              >
                <FileText size={15} />
                Download Spec (.txt)
              </button>
              <button
                onClick={handleDownloadWorkbook}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition shadow cursor-pointer"
              >
                <Download size={15} />
                Download .xlsx Workbook
              </button>
            </div>
          </div>

          <ExcelFileLoader
            fileModule={sampleWorkbookUrl}
            sheetName="4_Toolkit_Project"
            title="Capstone Workbook: 009_002_engineering_bitwise_master.xlsx"
            rowsPerPage={12}
            showSheetSelector={true}
          />
        </section>

        {/* GRADED 12-QUESTION ASSESSMENT */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Module 009_002 Mastery Assessment (12 Questions · Pass Score: 80%)
                </h2>
                <p className="text-xs text-slate-400">
                  Answered {answeredCount} of {CAPSTONE_QUIZ.length} questions · Score 10/12 or higher to clear the Ultra Expert lab.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {submitted && (
                <button
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 cursor-pointer"
                >
                  <RotateCcw size={14} /> Reset Quiz
                </button>
              )}
              <button
                onClick={() => setSubmitted(true)}
                disabled={answeredCount < CAPSTONE_QUIZ.length}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold transition cursor-pointer"
              >
                Grade Lab Assessment
              </button>
            </div>
          </div>

          {submitted && (
            <div
              className={`rounded-2xl p-4 border flex items-center justify-between gap-4 ${
                passed
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                  : "bg-rose-500/15 border-rose-500/40 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <Award size={26} />
                <div>
                  <div className="text-sm font-extrabold">
                    {passed ? "Capstone Cleared!" : "Review Missed Bitwise/Radix Rules"} — Score: {correctCount}/{CAPSTONE_QUIZ.length} ({scorePct}%)
                  </div>
                  <div className="text-xs opacity-90">
                    {passed
                      ? "Excellent command of CONVERT, DECIMAL/BASE, Roman numerals, and 48-bit bitwise masks."
                      : "Benchmark is 80% (10/12). Review explanations below and retry."}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAPSTONE_QUIZ.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = submitted && chosen === q.correct;
              return (
                <div key={q.id} className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <div className="text-sm font-bold text-slate-100 leading-snug">
                    {q.id}. {q.question}
                  </div>
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      let cls = "bg-slate-900 border-slate-800 text-slate-300 hover:border-sky-500/40";
                      if (submitted) {
                        if (oIdx === q.correct) {
                          cls = "bg-emerald-500/20 border-emerald-500/50 text-emerald-200";
                        } else if (isSelected && oIdx !== q.correct) {
                          cls = "bg-rose-500/20 border-rose-500/50 text-rose-200";
                        }
                      } else if (isSelected) {
                        cls = "bg-sky-500/20 border-sky-500 text-sky-200";
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-mono transition cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div
                      className={`text-xs p-2.5 rounded-xl border flex items-start gap-2 ${
                        isCorrect
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                          : "bg-amber-500/10 border-amber-500/30 text-amber-200"
                      }`}
                    >
                      {isCorrect ? <CheckCircle2 size={15} className="shrink-0 mt-0.5" /> : <XCircle size={15} className="shrink-0 mt-0.5" />}
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <Teacher
          note="When engineering telemetry meets Excel, keep your units strictly case-sensitive inside CONVERT(), pass cross-radix conversions cleanly through DECIMAL() before BASE(), and verify 48-bit unsigned boundaries on every BIT* mask!"
        />

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6">
          <PlainTextPrint
            content={CAPSTONE_NOTE}
            title="009_002_topic17_engineering_capstone_notes"
            buttonText="Print Topic 17 Capstone Sheet"
          />
        </div>
      </div>
    </div>
  );
}
