import React, { useState } from "react";
import { Printer, Filter, CheckCircle2, AlertTriangle } from "lucide-react";

const CHARACTER_FUNCTIONS = [
  {
    no: 1,
    category: "Checking",
    sig: "static boolean isLetter(char ch)",
    ret: "boolean",
    purpose: "Checks whether ch is an alphabet letter ('A'-'Z' or 'a'-'z').",
    example: "Character.isLetter('K') -> true | .isLetter('5') -> false",
  },
  {
    no: 2,
    category: "Checking",
    sig: "static boolean isDigit(char ch)",
    ret: "boolean",
    purpose: "Checks whether ch is a numeric digit ('0'-'9').",
    example: "Character.isDigit('7') -> true | .isDigit('A') -> false",
  },
  {
    no: 3,
    category: "Checking",
    sig: "static boolean isLetterOrDigit(char ch)",
    ret: "boolean",
    purpose: "Returns true if ch is either an alphabet letter OR a digit; false for symbols/spaces.",
    example: "Character.isLetterOrDigit('@') -> false | ('a') -> true",
  },
  {
    no: 4,
    category: "Checking",
    sig: "static boolean isWhitespace(char ch)",
    ret: "boolean",
    purpose: "Checks whether ch is whitespace (space ' ', tab '\\t', newline '\\n').",
    example: "Character.isWhitespace(' ') -> true | ('A') -> false",
  },
  {
    no: 5,
    category: "Checking",
    sig: "static boolean isUpperCase(char ch)",
    ret: "boolean",
    purpose: "Returns true ONLY if ch is an uppercase alphabet ('A'-'Z').",
    example: "Character.isUpperCase('G') -> true | ('g') -> false",
  },
  {
    no: 6,
    category: "Checking",
    sig: "static boolean isLowerCase(char ch)",
    ret: "boolean",
    purpose: "Returns true ONLY if ch is a lowercase alphabet ('a'-'z').",
    example: "Character.isLowerCase('m') -> true | ('9') -> false",
  },
  {
    no: 7,
    category: "Conversion",
    sig: "static char toUpperCase(char ch)",
    ret: "char",
    purpose: "Converts lowercase letter to uppercase. Digits & symbols remain unchanged!",
    example: "Character.toUpperCase('b') -> 'B' | ('5') -> '5'",
  },
  {
    no: 8,
    category: "Conversion",
    sig: "static char toLowerCase(char ch)",
    ret: "char",
    purpose: "Converts uppercase letter to lowercase. Digits & symbols remain unchanged!",
    example: "Character.toLowerCase('D') -> 'd' | ('*') -> '*'",
  },
  {
    no: 9,
    category: "Conversion",
    sig: "static String toString(char ch)",
    ret: "String",
    purpose: "Converts a single primitive char into a 1-character String object.",
    example: 'Character.toString(\'X\') -> "X"',
  },
];

const ASCII_RANGES = [
  { group: "Space (' ')", range: "32", notes: "Single blank space character" },
  { group: "Digits ('0' – '9')", range: "48 – 57", notes: "'0' is 48, so ('5' - '0') = 5" },
  { group: "Uppercase ('A' – 'Z')", range: "65 – 90", notes: "(char)(ch + 32) converts to lowercase" },
  { group: "Lowercase ('a' – 'z')", range: "97 – 122", notes: "(char)(ch - 32) converts to uppercase" },
];

const CHAR_TRAPS = [
  "All Character methods are static — always call via class name: Character.isDigit(ch), NOT ch.isDigit().",
  "Character.is* methods ALWAYS return boolean; Character.toUpperCase / toLowerCase ALWAYS return char.",
  "Character.toUpperCase('5') or ('#') never throws an error — it simply returns '5' or '#' unchanged.",
  "char arithmetic promotes to int automatically: 'A' + 2 = 67 (int), whereas (char)('A' + 2) = 'C'.",
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openA4CharacterPrintSheet() {
  const rowsHtml = CHARACTER_FUNCTIONS.map(
    (fn) => `
      <tr>
        <td class="num">${fn.no}</td>
        <td class="sig"><code>${escapeHtml(fn.sig)}</code></td>
        <td class="ret"><code>${escapeHtml(fn.ret)}</code></td>
        <td class="purpose">${escapeHtml(fn.purpose)}</td>
        <td class="ex"><code>${escapeHtml(fn.example)}</code></td>
      </tr>`
  ).join("");

  const asciiHtml = ASCII_RANGES.map(
    (a) => `
      <tr>
        <td><strong>${escapeHtml(a.group)}</strong></td>
        <td class="ret"><code>${escapeHtml(a.range)}</code></td>
        <td>${escapeHtml(a.notes)}</td>
      </tr>`
  ).join("");

  const trapsHtml = CHAR_TRAPS.map((t) => `<li>${escapeHtml(t)}</li>`).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ICSE Class X (2027) - Character Class Functions A4 Reference</title>
  <style>
    @page { size: A4 portrait; margin: 9mm 10mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      font-size: 9.5pt;
      line-height: 1.28;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1.5px solid #0f172a;
      padding-bottom: 4px;
      margin-bottom: 7px;
    }
    .header h1 { font-size: 13pt; margin: 0; }
    .header .meta { font-size: 8.5pt; color: #334155; }
    h2 { font-size: 9.5pt; margin: 8px 0 4px 0; color: #0f172a; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5pt;
    }
    thead { display: table-header-group; }
    tr { break-inside: avoid; page-break-inside: avoid; }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 4px 6px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    td.num { width: 22px; text-align: center; font-weight: 700; }
    td.ret { width: 65px; font-weight: 600; color: #0369a1; }
    td.sig { width: 205px; font-weight: 600; }
    code { font-family: Consolas, "Courier New", monospace; font-size: 8pt; }
    .traps {
      margin-top: 8px;
      border: 1px solid #94a3b8;
      background: #f8fafc;
      padding: 6px 9px;
      border-radius: 4px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .traps ul { margin: 3px 0 0 0; padding-left: 16px; font-size: 8.4pt; }
    .traps li { margin-bottom: 2px; }
    .footer {
      margin-top: 8px;
      font-size: 7.8pt;
      color: #475569;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>ICSE Class X Computer Applications (2027) — Character Class Functions</h1>
    <span class="meta">Coder &amp; AccoTax · Barrackpore · Sukanta Hui</span>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Method Signature (java.lang.Character)</th>
        <th>Return</th>
        <th>Purpose &amp; Board Rule</th>
        <th>Quick Example &amp; Output</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <h2>Essential ASCII Ranges (Exam Output Tracing)</h2>
  <table>
    <thead>
      <tr>
        <th>Character Group</th>
        <th>ASCII Range</th>
        <th>Board Exam Application</th>
      </tr>
    </thead>
    <tbody>${asciiHtml}</tbody>
  </table>
  <div class="traps">
    <strong>Section A Exam Quick Traps (Must Revise)</strong>
    <ul>${trapsHtml}</ul>
  </div>
  <div class="footer">
    <span>Package: java.lang (auto-imported)</span>
    <span>ICSE A4 Compact Study Sheet</span>
  </div>
</body>
</html>`;

  const win = window.open("", "_blank", "width=900,height=1100");
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
    }, 250);
  } else {
    window.print();
  }
}

export default function Topic9() {
  const [filterCat, setFilterCat] = useState("All");
  const categories = ["All", "Checking", "Conversion"];

  const visibleRows =
    filterCat === "All"
      ? CHARACTER_FUNCTIONS
      : CHARACTER_FUNCTIONS.filter((fn) => fn.category === filterCat);

  return (
    <div className="dark bg-slate-900 print:bg-white text-slate-100 print:text-black min-h-screen py-6 px-3 sm:px-6 lg:px-8 print:p-0">
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 10mm; }
          tr { break-inside: avoid; page-break-inside: avoid; }
          thead { display: table-header-group; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto space-y-5 print:space-y-2">
        {/* Compact Header + A4 Print Button */}
        <header className="rounded-2xl bg-slate-950/90 print:bg-white border border-slate-800 print:border-slate-400 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono print:hidden">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold">
                MODULE 005_002 · TOPIC 9
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                CISCE 2027 ONE-PAGE CHEAT SHEET
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white print:text-black">
              All Character Class Functions &amp; ASCII — Compact A4 Printable Reference
            </h1>
            <p className="text-xs text-slate-400 print:text-slate-700">
              Complete <code className="font-mono text-cyan-300 print:text-black">java.lang.Character</code> static methods, return types, ASCII codes &amp; dry-run outputs formatted tightly for A4 printing.
            </p>
          </div>

          <button
            type="button"
            onClick={openA4CharacterPrintSheet}
            className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-500/20 cursor-pointer transition"
          >
            <Printer className="w-4 h-4" />
            Print A4 Sheet (Multi-Page)
          </button>
        </header>

        {/* Compact Category Filter Strip */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-2 bg-slate-950/70 border border-slate-800 px-3.5 py-2.5 rounded-xl text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-cyan-400 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer transition ${
                  filterCat === cat
                    ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                }`}
              >
                {cat} {cat === "All" ? `(${CHARACTER_FUNCTIONS.length})` : ""}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Showing {visibleRows.length} methods · A4 Print prints all methods + ASCII table
          </span>
        </div>

        {/* High-Density Character Methods Table */}
        <section className="rounded-2xl bg-slate-950 print:bg-white border border-slate-800 print:border-slate-400 overflow-x-auto shadow-xl print:shadow-none">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 print:bg-slate-100 text-cyan-300 print:text-black border-b border-slate-700 print:border-slate-400">
                <th className="py-2 px-2.5 w-8 text-center">#</th>
                <th className="py-2 px-2.5 whitespace-nowrap">Method Signature (java.lang.Character)</th>
                <th className="py-2 px-2.5 w-20">Return</th>
                <th className="py-2 px-2.5">Purpose &amp; Exam Rule</th>
                <th className="py-2 px-2.5">Quick Example → Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 print:divide-slate-300">
              {visibleRows.map((fn) => (
                <tr key={fn.no} className="hover:bg-slate-900/50 print:hover:bg-transparent">
                  <td className="py-1.5 px-2.5 text-center font-mono font-bold text-amber-300 print:text-black">
                    {fn.no}
                  </td>
                  <td className="py-1.5 px-2.5 font-mono font-semibold text-cyan-200 print:text-black whitespace-nowrap">
                    {fn.sig}
                  </td>
                  <td className="py-1.5 px-2.5 font-mono font-bold text-emerald-300 print:text-black">
                    {fn.ret}
                  </td>
                  <td className="py-1.5 px-2.5 text-slate-300 print:text-black leading-snug">
                    {fn.purpose}
                  </td>
                  <td className="py-1.5 px-2.5 font-mono text-[11px] text-amber-200 print:text-black whitespace-nowrap">
                    {fn.example}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Compact ASCII Ranges Strip */}
        <section className="rounded-2xl bg-slate-950 print:bg-white border border-slate-800 print:border-slate-400 overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 print:bg-slate-100 text-sky-300 print:text-black border-b border-slate-700 print:border-slate-400">
                <th className="py-1.5 px-3">ASCII Character Group</th>
                <th className="py-1.5 px-3">ASCII Code Range</th>
                <th className="py-1.5 px-3">ICSE Output Tracing Shortcut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 print:divide-slate-300">
              {ASCII_RANGES.map((a, idx) => (
                <tr key={idx}>
                  <td className="py-1.5 px-3 font-semibold text-white print:text-black">{a.group}</td>
                  <td className="py-1.5 px-3 font-mono font-bold text-emerald-300 print:text-black">{a.range}</td>
                  <td className="py-1.5 px-3 text-slate-300 print:text-black">{a.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Compact Section A Exam Traps Footer */}
        <section className="rounded-2xl bg-slate-950/90 print:bg-white border border-amber-500/30 print:border-slate-400 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 print:text-black font-bold">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Must-Know Section A Exam Rules (Compact Revision)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-black">
            {CHAR_TRAPS.map((tip, i) => (
              <div key={i} className="flex items-start gap-1.5 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 print:text-black shrink-0 mt-0.5" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
