import React, { useState } from "react";
import { Printer, Filter, CheckCircle2, AlertTriangle } from "lucide-react";

const STRING_FUNCTIONS = [
  {
    no: 1,
    category: "Inspection",
    sig: "int length()",
    ret: "int",
    purpose: "Returns total character count (spaces included). Valid indices: 0 to length() - 1.",
    example: '"ICSE Java".length() -> 9',
  },
  {
    no: 2,
    category: "Inspection",
    sig: "char charAt(int index)",
    ret: "char",
    purpose: "Returns character at 0-based index. Throws exception if index < 0 or >= length().",
    example: '"BlueJ".charAt(4) -> \'J\'',
  },
  {
    no: 3,
    category: "Inspection",
    sig: "int indexOf(char ch / String str)",
    ret: "int",
    purpose: "First 0-based index of char/substring, or -1 if absent. Optional: indexOf(ch, fromIdx).",
    example: '"BANANA".indexOf(\'A\') -> 1 | .indexOf("XY") -> -1',
  },
  {
    no: 4,
    category: "Inspection",
    sig: "int lastIndexOf(char ch / String str)",
    ret: "int",
    purpose: "Last (rightmost) index of char/substring, or -1 if not found.",
    example: '"BANANA".lastIndexOf(\'A\') -> 5',
  },
  {
    no: 5,
    category: "Extraction",
    sig: "String substring(int beginIndex)",
    ret: "String",
    purpose: "Extracts characters from beginIndex up to end of string.",
    example: '"COMPUTER".substring(3) -> "PUTER"',
  },
  {
    no: 6,
    category: "Extraction",
    sig: "String substring(int begin, int end)",
    ret: "String",
    purpose: "Extracts from begin up to (end - 1). Result length = end - begin.",
    example: '"COMPUTER".substring(2, 6) -> "MPUT"',
  },
  {
    no: 7,
    category: "Modification",
    sig: "String trim()",
    ret: "String",
    purpose: "Removes leading & trailing spaces only (keeps spaces between words).",
    example: '"  Hi ICSE  ".trim() -> "Hi ICSE"',
  },
  {
    no: 8,
    category: "Modification",
    sig: "String toLowerCase()",
    ret: "String",
    purpose: "Converts all letters to lowercase; digits & symbols stay unchanged.",
    example: '"Java 2027".toLowerCase() -> "java 2027"',
  },
  {
    no: 9,
    category: "Modification",
    sig: "String toUpperCase()",
    ret: "String",
    purpose: "Converts all letters to UPPERCASE; returns new String (immutable).",
    example: '"icse".toUpperCase() -> "ICSE"',
  },
  {
    no: 10,
    category: "Modification",
    sig: "String concat(String str)",
    ret: "String",
    purpose: "Joins str to the end of calling String (same as + for two Strings).",
    example: '"Con".concat("cat") -> "Concat"',
  },
  {
    no: 11,
    category: "Comparison",
    sig: "boolean equals(String str)",
    ret: "boolean",
    purpose: "Compares exact text content (case-sensitive). Prefer over ==.",
    example: '"Java".equals("java") -> false',
  },
  {
    no: 12,
    category: "Comparison",
    sig: "boolean equalsIgnoreCase(String str)",
    ret: "boolean",
    purpose: "Compares text content ignoring uppercase/lowercase differences.",
    example: '"Java".equalsIgnoreCase("JAVA") -> true',
  },
  {
    no: 13,
    category: "Comparison",
    sig: "int compareTo(String str)",
    ret: "int",
    purpose: "Lexicographical ASCII diff at first mismatch; 0 if equal; length diff if prefix matches.",
    example: '"CAT".compareTo("CAR") -> 2 (\'T\'-\'R\')',
  },
  {
    no: 14,
    category: "Comparison",
    sig: "int compareToIgnoreCase(String str)",
    ret: "int",
    purpose: "Lexicographical comparison treating uppercase & lowercase letters identically.",
    example: '"apple".compareToIgnoreCase("APPLE") -> 0',
  },
  {
    no: 15,
    category: "Modification",
    sig: "String replace(char oldCh, char newCh)",
    ret: "String",
    purpose: "Replaces ALL occurrences of oldCh/oldSeq with newCh/newSeq.",
    example: '"TAT".replace(\'T\', \'P\') -> "PAP"',
  },
  {
    no: 16,
    category: "Inspection",
    sig: "boolean startsWith(p) / endsWith(s)",
    ret: "boolean",
    purpose: "Checks whether string begins with prefix p or finishes with suffix s (case-sensitive).",
    example: '"ICSE_2027".endsWith("2027") -> true',
  },
  {
    no: 17,
    category: "Extraction",
    sig: "static String valueOf(primitive/obj)",
    ret: "String",
    purpose: "Converts int, double, char, boolean into a String object (called via String.valueOf).",
    example: 'String.valueOf(2027) -> "2027"',
  },
];

const QUICK_TRAPS = [
  "Immutability: String methods NEVER alter the original string — assign back (s = s.trim();) to keep changes.",
  "substring(a, b) includes index a and EXCLUDES index b; total characters extracted = b - a.",
  "indexOf() returns -1 when not found (never false/null); String comparisons must use .equals(), not ==.",
  "compareTo(): < 0 if s1 < s2 alphabetically, 0 if identical, > 0 if s1 > s2 (returns ASCII difference).",
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openA4PrintSheet() {
  const rowsHtml = STRING_FUNCTIONS.map(
    (fn) => `
      <tr>
        <td class="num">${fn.no}</td>
        <td class="sig"><code>${escapeHtml(fn.sig)}</code></td>
        <td class="ret"><code>${escapeHtml(fn.ret)}</code></td>
        <td class="purpose">${escapeHtml(fn.purpose)}</td>
        <td class="ex"><code>${escapeHtml(fn.example)}</code></td>
      </tr>`
  ).join("");

  const trapsHtml = QUICK_TRAPS.map((t) => `<li>${escapeHtml(t)}</li>`).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ICSE Class X (2027) - All 17 String Functions A4 Reference</title>
  <style>
    @page { size: A4 portrait; margin: 9mm 10mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      font-size: 9.5pt;
      line-height: 1.25;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1.5px solid #0f172a;
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    .header h1 { font-size: 13pt; margin: 0; }
    .header .meta { font-size: 8.5pt; color: #334155; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.4pt;
    }
    thead { display: table-header-group; }
    tr { break-inside: avoid; page-break-inside: avoid; }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 3.5px 5px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    td.num { width: 22px; text-align: center; font-weight: 700; }
    td.ret { width: 52px; font-weight: 600; color: #0369a1; }
    td.sig { width: 175px; font-weight: 600; }
    code { font-family: Consolas, "Courier New", monospace; font-size: 8pt; }
    .traps {
      margin-top: 7px;
      border: 1px solid #94a3b8;
      background: #f8fafc;
      padding: 5px 8px;
      border-radius: 4px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .traps h2 { font-size: 9.5pt; margin: 0 0 3px 0; }
    .traps ul { margin: 0; padding-left: 16px; font-size: 8.3pt; }
    .traps li { margin-bottom: 1.5px; }
    .footer {
      margin-top: 6px;
      font-size: 7.8pt;
      color: #475569;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>ICSE Class X Computer Applications (2027) — All 17 String Functions</h1>
    <span class="meta">Coder &amp; AccoTax · Barrackpore · Sukanta Hui</span>
  </div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Method Signature (java.lang.String)</th>
        <th>Return</th>
        <th>Purpose &amp; Board Rule</th>
        <th>Quick Example &amp; Output</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="traps">
    <h2>Section A Exam Quick Traps (Must Revise)</h2>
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

export default function Topic17() {
  const [filterCat, setFilterCat] = useState("All");
  const categories = ["All", "Inspection", "Extraction", "Comparison", "Modification"];

  const visibleRows =
    filterCat === "All"
      ? STRING_FUNCTIONS
      : STRING_FUNCTIONS.filter((fn) => fn.category === filterCat);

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
        {/* Compact Header + Print Button */}
        <header className="rounded-2xl bg-slate-950/90 print:bg-white border border-slate-800 print:border-slate-400 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono print:hidden">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold">
                MODULE 006_002 · TOPIC 17
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                CISCE 2027 ONE-PAGE CHEAT SHEET
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white print:text-black">
              All 17 ICSE String Functions — Compact A4 Printable Reference
            </h1>
            <p className="text-xs text-slate-400 print:text-slate-700">
              Complete <code className="font-mono text-cyan-300 print:text-black">java.lang.String</code> syllabus signatures, return types, rules &amp; dry-run examples formatted tightly for multi-page A4 printing.
            </p>
          </div>

          <button
            type="button"
            onClick={openA4PrintSheet}
            className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-500/20 cursor-pointer transition"
          >
            <Printer className="w-4 h-4" />
            Print A4 Sheet (Multi-Page)
          </button>
        </header>

        {/* Compact Category Filter Strip (hidden on print) */}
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
                {cat} {cat === "All" ? `(${STRING_FUNCTIONS.length})` : ""}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Showing {visibleRows.length} methods · A4 Print prints all 17 cleanly
          </span>
        </div>

        {/* High-Density Single-View Compact Table */}
        <section className="rounded-2xl bg-slate-950 print:bg-white border border-slate-800 print:border-slate-400 overflow-x-auto shadow-xl print:shadow-none">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 print:bg-slate-100 text-cyan-300 print:text-black border-b border-slate-700 print:border-slate-400">
                <th className="py-2 px-2.5 w-8 text-center">#</th>
                <th className="py-2 px-2.5 whitespace-nowrap">Method Signature</th>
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

        {/* Compact Section A Exam Traps Footer */}
        <section className="rounded-2xl bg-slate-950/90 print:bg-white border border-amber-500/30 print:border-slate-400 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 print:text-black font-bold">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Must-Know Section A Exam Rules (Compact Revision)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-black">
            {QUICK_TRAPS.map((tip, i) => (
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
