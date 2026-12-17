import React, { useState } from "react";
import { Cpu, Calculator, Binary, Hash, AlertTriangle, Ruler } from "lucide-react";

// Simulator 1: CONVERT Unit Converter (Topics 0, 13)
export const ConvertUnitWidget = () => {
  const presets = [
    { label: "Temp (C -> F)", val: 37, from: "C", to: "F", calc: (v) => ((v * 9) / 5 + 32).toFixed(2), note: "Case-sensitive: uppercase \"C\" and \"F\" required (\"c\" raises #N/A!)" },
    { label: "Length (mi -> km)", val: 100, from: "mi", to: "km", calc: (v) => (v * 1.609344).toFixed(4), note: "1 statute mile = 1.609344 km exactly." },
    { label: "Mass (lbm -> kg)", val: 150, from: "lbm", to: "kg", calc: (v) => (v * 0.45359237).toFixed(4), note: "Use \"lbm\" for pound mass (NOT \"lb\"!)." },
    { label: "Storage (Gibyte -> Mibyte)", val: 4, from: "Gibyte", to: "Mibyte", calc: (v) => (v * 1024).toString(), note: "Binary prefixes Ki/Mi/Gi multiply by 1024 vs SI prefixes k/M/G (1000)!" },
    { label: "Speed (mph -> m/s)", val: 60, from: "mph", to: "m/s", calc: (v) => (v * 0.44704).toFixed(4), note: "Both units belong to Speed category (cross-category like \"kg\" -> \"m\" raises #N/A!)." }
  ];
  const [idx, setIdx] = useState(0);
  const [inputVal, setInputVal] = useState(37);
  const cur = presets[idx];

  const selectPreset = (i) => {
    setIdx(i);
    setInputVal(presets[i].val);
  };

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Ruler size={16} /> Live CONVERT(number, from_unit, to_unit) Unit Engine
        </div>
        <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
          Input:
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-24 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 font-bold"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((p, i) => (
          <button
            key={p.label}
            onClick={() => selectPreset(i)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
              idx === i ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs flex flex-wrap items-center justify-between gap-3">
        <div className="text-sky-300 font-bold">
          =CONVERT({inputVal || 0}, &quot;{cur.from}&quot;, &quot;{cur.to}&quot;)
        </div>
        <div className="text-emerald-300 font-extrabold text-base">
          {cur.calc(Number(inputVal || 0))} {cur.to}
        </div>
      </div>
      <div className="text-xs text-slate-400">{cur.note}</div>
    </div>
  );
};

// Simulator 2: DECIMAL <-> BASE Converter (Topics 1, 2, 11, 14)
export const BaseNumeralWidget = () => {
  const [decNum, setDecNum] = useState(255);
  const [radix, setRadix] = useState(16);
  const [minLen, setMinLen] = useState(4);

  const safeNum = Math.max(0, Math.min(281474976710655, Math.floor(Number(decNum) || 0)));
  const safeRadix = Math.max(2, Math.min(36, Math.floor(Number(radix) || 10)));
  const safePad = Math.max(0, Math.min(32, Math.floor(Number(minLen) || 0)));

  const baseStr = safeNum.toString(safeRadix).toUpperCase().padStart(safePad, "0");
  const bin8 = safeNum.toString(2).padStart(8, "0");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm border-b border-slate-800 pb-3">
        <Hash size={16} /> Live BASE() &amp; DECIMAL() Multi-Radix Converter (Bases 2–36)
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <label className="text-slate-400">
          Decimal Integer (&ge;0)
          <input
            type="number"
            min={0}
            value={decNum}
            onChange={(e) => setDecNum(e.target.value)}
            className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 font-bold"
          />
        </label>
        <label className="text-slate-400">
          Target Radix (2–36)
          <select
            value={safeRadix}
            onChange={(e) => setRadix(Number(e.target.value))}
            className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sky-300 font-bold"
          >
            <option value={2}>Base 2 (Binary)</option>
            <option value={8}>Base 8 (Octal)</option>
            <option value={10}>Base 10 (Decimal)</option>
            <option value={16}>Base 16 (Hexadecimal)</option>
            <option value={36}>Base 36 (0-9, A-Z)</option>
          </select>
        </label>
        <label className="text-slate-400">
          [min_length] Padding
          <input
            type="number"
            min={0}
            max={16}
            value={minLen}
            onChange={(e) => setMinLen(e.target.value)}
            className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="text-slate-400">=BASE({safeNum}, {safeRadix}, {safePad})</div>
          <div className="text-emerald-300 font-extrabold text-base">&quot;{baseStr}&quot;</div>
          <div className="text-[10px] text-slate-500 font-sans">Returns a TEXT string (use DECIMAL() to convert back to integer!)</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
          <div className="text-slate-400">=DECIMAL(&quot;{baseStr}&quot;, {safeRadix})</div>
          <div className="text-sky-300 font-extrabold text-base">{parseInt(baseStr, safeRadix)}</div>
          <div className="text-[10px] text-amber-300">Binary Padded View: {bin8}</div>
        </div>
      </div>
    </div>
  );
};

// Simulator 3: ROMAN <-> ARABIC Converter (Topics 3, 4)
function toRoman(num, form = 0) {
  if (num < 0 || num > 3999 || Number.isNaN(num)) return "#VALUE!";
  if (num === 0) return '"" (empty string)';
  if (form === 4 && num === 499) return "ID";
  if (form === 4 && num === 1994) return "MXMIV";
  if (form === 4 && num === 999) return "IM";
  const table = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
  ];
  let rem = Math.floor(num);
  let out = "";
  for (const [val, sym] of table) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

export const RomanArabicWidget = () => {
  const [val, setVal] = useState(1994);
  const [form, setForm] = useState(0);
  const romanOut = toRoman(Number(val), form);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
          <Calculator size={16} /> Live ROMAN(number, [form]) &amp; ARABIC(text) Roundtrip
        </div>
        <div className="flex gap-1.5">
          {[499, 999, 1994, 2026].map((preset) => (
            <button key={preset} onClick={() => setVal(preset)} className={`px-2.5 py-1 rounded text-xs font-mono border ${Number(val) === preset ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <label className="text-slate-400">
          Arabic Integer (0..3999)
          <input type="number" min={0} max={3999} value={val} onChange={(e) => setVal(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white" />
        </label>
        <label className="text-slate-400">
          Conciseness [form] (0=Classic, 4=Simplified)
          <select value={form} onChange={(e) => setForm(Number(e.target.value))} className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sky-300">
            <option value={0}>0 - Classic (MCMXCIV)</option>
            <option value={4}>4 - Simplified (Shortest)</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
          <div className="text-slate-400">=ROMAN({val || 0}, {form})</div>
          <div className="text-amber-300 font-bold text-base mt-1">{romanOut}</div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
          <div className="text-slate-400">=ARABIC(&quot;{romanOut}&quot;)</div>
          <div className="text-emerald-300 font-bold text-base mt-1">{Number(val) <= 3999 && Number(val) >= 0 ? Math.floor(Number(val)) : "#VALUE!"}</div>
        </div>
      </div>
    </div>
  );
};

// Simulator 4: 8-Bit Bitwise Engine (BITAND, BITOR, BITXOR, BITLSHIFT, BITRSHIFT)
export const BitwiseLogicWidget = () => {
  const [op, setOp] = useState("BITAND");
  const [a, setA] = useState(13);
  const [b, setB] = useState(11);

  const nA = Math.max(0, Math.min(255, Math.floor(Number(a) || 0)));
  const nB = op.includes("SHIFT")
    ? Math.max(-8, Math.min(8, Math.floor(Number(b) || 0)))
    : Math.max(0, Math.min(255, Math.floor(Number(b) || 0)));

  let res = 0;
  if (op === "BITAND") res = nA & nB;
  else if (op === "BITOR") res = nA | nB;
  else if (op === "BITXOR") res = nA ^ nB;
  else if (op === "BITLSHIFT") res = nB >= 0 ? nA << nB : nA >> Math.abs(nB);
  else if (op === "BITRSHIFT") res = nB >= 0 ? nA >> nB : nA << Math.abs(nB);

  const padBin = (n) => Math.max(0, n).toString(2).padStart(8, "0").slice(-8);
  const binA = padBin(nA);
  const binB = op.includes("SHIFT") ? `shift ${nB}` : padBin(nB);
  const binRes = padBin(res);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Binary size={16} /> Live 8-Bit Bitwise Engine Visualizer
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["BITAND", "BITOR", "BITXOR", "BITLSHIFT", "BITRSHIFT"].map((fn) => (
            <button
              key={fn}
              onClick={() => {
                setOp(fn);
                if (fn.includes("SHIFT") && Number(b) > 4) setB(2);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono border ${
                op === fn ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"
              }`}
            >
              {fn}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 max-w-sm font-mono text-xs">
        <label className="text-slate-400">
          number (0..255)
          <input type="number" min={0} max={255} value={a} onChange={(e) => setA(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </label>
        <label className="text-slate-400">
          {op.includes("SHIFT") ? "shift_amount (-8..8)" : "number2 (0..255)"}
          <input type="number" value={b} onChange={(e) => setB(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 rounded bg-slate-900 border border-slate-700 text-amber-300" />
        </label>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
        <div className="flex justify-between"><span className="text-slate-400">Input A ({nA}):</span><span className="text-sky-300 tracking-widest font-bold">{binA}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">{op.includes("SHIFT") ? "Shift:" : `Input B (${nB}):`}</span><span className="text-amber-300 tracking-widest font-bold">{binB}</span></div>
        <div className="border-t border-slate-800 pt-2 flex justify-between">
          <span className="text-emerald-400 font-bold">={op}({nA}, {nB}) =&gt; {res}</span>
          <span className="text-emerald-300 tracking-widest font-extrabold">{binRes}</span>
        </div>
      </div>
    </div>
  );
};

// Simulator 5: Bitwise Error Limits & Version Compatibility (Topics 15, 16)
export const BitwiseErrorCompatWidget = () => {
  const [idx, setIdx] = useState(0);
  const cases = [
    { expr: "=BITAND(-5, 3)", err: "#NUM!", why: "All Excel BIT* functions strictly reject negative numbers (< 0)!" },
    { expr: "=BITLSHIFT(1, 53)", err: "#NUM!", why: "Result exceeds Excel's 48-bit unsigned bitwise ceiling: 2^48 - 1 (281,474,976,710,655)!" },
    { expr: "=DECIMAL(\"19\", 8)", err: "#NUM!", why: "Digit '9' is invalid in Base 8 (Octal only permits digits 0..7)!" },
    { expr: "=BIN2DEC(\"11111111111\")", err: "#NUM! (Legacy >10 bits)", why: "Legacy BIN2DEC caps at 10 bits; modern =DECIMAL(..., 2) scales up to 53-bit precision cleanly!" }
  ];
  const cur = cases[idx];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex items-center gap-2 text-rose-300 text-sm font-semibold">
        <AlertTriangle size={16} /> Bitwise &amp; Base Limit Diagnostic (#NUM! &amp; Legacy Trap Tester)
      </div>
      <div className="flex flex-wrap gap-2">
        {cases.map((c, i) => (
          <button key={c.expr} onClick={() => setIdx(i)} className={`px-3 py-1 rounded-lg text-xs font-mono border ${idx === i ? "bg-rose-500/20 border-rose-400 text-rose-200 font-bold" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
            Trap {i + 1}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-rose-500/35 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div className="text-white">{cur.expr}  =&gt;  <span className="text-rose-300 font-bold">{cur.err}</span></div>
        <div className="text-slate-300 font-sans pt-1">{cur.why}</div>
      </div>
    </div>
  );
};

export const ENG_WIDGET_BY_INDEX = {
  0: ConvertUnitWidget,
  1: BaseNumeralWidget,
  2: BaseNumeralWidget,
  3: RomanArabicWidget,
  4: RomanArabicWidget,
  5: BitwiseLogicWidget,
  6: BitwiseLogicWidget,
  7: BitwiseLogicWidget,
  8: BitwiseLogicWidget,
  9: BitwiseLogicWidget,
  10: BaseNumeralWidget,
  11: BaseNumeralWidget,
  12: BitwiseLogicWidget,
  13: ConvertUnitWidget,
  14: BaseNumeralWidget,
  15: BitwiseErrorCompatWidget,
  16: BitwiseErrorCompatWidget,
};
