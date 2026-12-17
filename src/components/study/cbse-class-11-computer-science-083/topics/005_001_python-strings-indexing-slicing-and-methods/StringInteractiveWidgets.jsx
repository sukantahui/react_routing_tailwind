import React, { useState } from "react";
import { Terminal, Scissors, ArrowRightLeft, Search, CheckCircle2, Sparkles, Sliders, Cpu } from "lucide-react";

/** Exact CPython str[start:stop:step] evaluator returning sliced string & picked indices */
export function evalPythonSlice(str, startRaw, stopRaw, stepRaw) {
  const n = str.length;
  const step = stepRaw === "" ? 1 : parseInt(stepRaw, 10);
  if (Number.isNaN(step)) return { error: "Step must be an integer.", indices: [], out: "" };
  if (step === 0) return { error: "ValueError: slice step cannot be zero", indices: [], out: "" };

  const parseBound = (raw) => {
    if (raw === "" || raw === undefined || raw === null) return null;
    const v = parseInt(raw, 10);
    return Number.isNaN(v) ? null : v;
  };
  const sB = parseBound(startRaw);
  const eB = parseBound(stopRaw);

  const normPos = (v, def) => {
    if (v === null) return def;
    let x = v < 0 ? v + n : v;
    return Math.max(0, Math.min(n, x));
  };
  const normNeg = (v, def) => {
    if (v === null) return def;
    let x = v < 0 ? v + n : v;
    if (x < -1) x = -1;
    if (x >= n) x = n - 1;
    return x;
  };

  const indices = [];
  if (step > 0) {
    const start = normPos(sB, 0);
    const stop = normPos(eB, n);
    for (let i = start; i < stop; i += step) indices.push(i);
  } else {
    const start = normNeg(sB, n - 1);
    const stop = normNeg(eB, -1);
    for (let i = start; i > stop; i += step) indices.push(i);
  }
  return {
    error: null,
    indices,
    out: indices.map((i) => str[i]).join(""),
  };
}

// Topic 0: Escape Sequence & Raw String Lab
export const EscapeSequenceWidget = () => {
  const [sampleIdx, setSampleIdx] = useState(0);
  const samples = [
    { label: "Newline & Tab", code: 'C:\\new_folder\\test.py', desc: "\\n breaks line & \\t adds tab unless prefixed with r\"...\"" },
    { label: "Quotes & Apostrophe", code: "It's \"Python\"\\nClass XI", desc: "Escaped quotes stay intact inside matching delimiters" },
    { label: "Windows File Path", code: "D:\\cbse\\notes\\table1.txt", desc: "\\n and \\t corrupt unescaped Windows paths!" },
  ];
  const cur = samples[sampleIdx];
  const interpreted = cur.code
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\\\/g, "\\");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Terminal size={18} className="text-sky-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">Standard vs Raw String (r"...") Inspector</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {samples.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setSampleIdx(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                sampleIdx === i ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/35 space-y-1.5">
          <div className="text-[11px] font-sans font-bold uppercase text-amber-300">Normal String: print("{cur.code}")</div>
          <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-200 whitespace-pre-wrap">{interpreted}</pre>
          <p className="font-sans text-[11px] text-slate-400">{cur.desc}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/35 space-y-1.5">
          <div className="text-[11px] font-sans font-bold uppercase text-emerald-300">Raw String: print(r"{cur.code}")</div>
          <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-200 whitespace-pre-wrap">{cur.code}</pre>
          <p className="font-sans text-[11px] text-emerald-200/80">Prefix r disables escape parsing—backslashes stay literal!</p>
        </div>
      </div>
    </div>
  );
};

// Topic 1: Interactive Two-Way Indexing Ruler
export const TwoWayIndexingWidget = () => {
  const [text, setText] = useState("PYTHON");
  const [selectedIdx, setSelectedIdx] = useState(1);
  const chars = text.slice(0, 14).split("");
  const n = chars.length;
  const safeSel = n > 0 ? Math.min(selectedIdx, n - 1) : 0;

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-white">Two-Way Indexing Tape (Forward 0..n-1 &amp; Backward -n..-1)</h3>
          <p className="text-xs text-slate-400">Type any word (max 14 chars) and click any cell to inspect positive &amp; negative lookups.</p>
        </div>
        <input
          type="text"
          value={text}
          maxLength={14}
          onChange={(e) => setText(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm font-mono font-bold text-white focus:outline-none focus:border-sky-500"
          placeholder="Enter string..."
        />
      </div>

      {n > 0 ? (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5">
            {chars.map((ch, i) => {
              const neg = i - n;
              const active = i === safeSel;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`min-w-[44px] rounded-xl border p-1.5 flex flex-col items-center font-mono transition cursor-pointer ${
                    active ? "bg-sky-600/25 border-sky-400 ring-2 ring-sky-400/40" : "bg-slate-900 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  <span className="text-[10px] text-emerald-300 font-bold">+{i}</span>
                  <span className="text-base font-extrabold text-white my-0.5">{ch === " " ? "␣" : ch}</span>
                  <span className="text-[10px] text-amber-300 font-bold">{neg}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-xs text-slate-400 font-mono">Empty string "" has len(s) == 0.</div>
      )}

      {n > 0 && (
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span>
            Forward: <span className="text-emerald-300 font-bold">s[{safeSel}] == '{chars[safeSel]}'</span>
          </span>
          <span>
            Backward: <span className="text-amber-300 font-bold">s[{safeSel - n}] == '{chars[safeSel]}'</span>
          </span>
          <span className="text-slate-400">Formula: pos - len = {safeSel} - {n} = {safeSel - n}</span>
        </div>
      )}
    </div>
  );
};

// Topic 2: String Immutability & TypeError Simulator
export const ImmutabilitySimulatorWidget = () => {
  const [idx, setIdx] = useState(0);
  const [newCh, setNewCh] = useState("J");
  const base = "PYTHON";
  const safeIdx = Math.max(0, Math.min(base.length - 1, Number(idx) || 0));
  const cleanCh = (newCh || "J")[0];
  const rebuilt = base.slice(0, safeIdx) + cleanCh + base.slice(safeIdx + 1);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <h3 className="text-sm sm:text-base font-bold text-white border-b border-slate-800 pb-2.5">
        Why Item Assignment Fails vs Valid Re-Binding Simulation
      </h3>
      <div className="flex flex-wrap gap-3 text-xs">
        <label className="flex items-center gap-2 text-slate-300">
          Index:
          <input
            type="number"
            min={0}
            max={5}
            value={safeIdx}
            onChange={(e) => setIdx(e.target.value)}
            className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 font-mono text-white"
          />
        </label>
        <label className="flex items-center gap-2 text-slate-300">
          New Char:
          <input
            type="text"
            maxLength={1}
            value={cleanCh}
            onChange={(e) => setNewCh(e.target.value)}
            className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 font-mono text-white"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-xl bg-rose-950/25 border border-rose-500/40 space-y-1.5">
          <div className="text-rose-300 font-bold">Illegal In-Place Mutation:</div>
          <div className="text-slate-200">s = "{base}"</div>
          <div className="text-rose-200">s[{safeIdx}] = '{cleanCh}'</div>
          <div className="p-2 rounded bg-slate-950 text-rose-400">
            TypeError: 'str' object does not support item assignment
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-950/25 border border-emerald-500/40 space-y-1.5">
          <div className="text-emerald-300 font-bold">Valid Slicing &amp; New Object Creation:</div>
          <div className="text-slate-200">s = s[:{safeIdx}] + '{cleanCh}' + s[{safeIdx + 1}:]</div>
          <div className="text-emerald-200 font-bold">Result: "{rebuilt}"</div>
          <div className="p-2 rounded bg-slate-950 text-emerald-300">
            id() changed! New string allocated without mutating original.
          </div>
        </div>
      </div>
    </div>
  );
};

// Topic 3: Interactive Live String Slicer [start:stop:step]
export const StringSlicerWidget = () => {
  const [text, setText] = useState("BARRACKPORE");
  const [start, setStart] = useState("0");
  const [stop, setStop] = useState("5");
  const [step, setStep] = useState("1");

  const res = evalPythonSlice(text, start, stop, step);
  const activeSet = new Set(res.indices);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Scissors size={18} className="text-emerald-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">Interactive Live Slicer: s[start : stop : step]</h3>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
          {[
            { l: "[::2]", s: "", e: "", st: "2" },
            { l: "[::-1]", s: "", e: "", st: "-1" },
            { l: "[1:6]", s: "1", e: "6", st: "1" },
            { l: "[-4:]", s: "-4", e: "", st: "1" },
            { l: "[::-2]", s: "", e: "", st: "-2" },
          ].map((p) => (
            <button
              key={p.l}
              type="button"
              onClick={() => { setStart(p.s); setStop(p.e); setStep(p.st); }}
              className="px-2 py-1 rounded bg-slate-900 border border-slate-700 hover:border-emerald-400 text-emerald-300 cursor-pointer"
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <label className="text-slate-400">
          String s:
          <input value={text} maxLength={15} onChange={(e) => setText(e.target.value)} className="mt-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 font-mono text-white" />
        </label>
        <label className="text-slate-400">
          start:
          <input value={start} onChange={(e) => setStart(e.target.value)} placeholder="default" className="mt-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 font-mono text-white" />
        </label>
        <label className="text-slate-400">
          stop:
          <input value={stop} onChange={(e) => setStop(e.target.value)} placeholder="default" className="mt-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 font-mono text-white" />
        </label>
        <label className="text-slate-400">
          step:
          <input value={step} onChange={(e) => setStep(e.target.value)} placeholder="1" className="mt-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 font-mono text-white" />
        </label>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {text.split("").map((ch, i) => (
          <div
            key={i}
            className={`min-w-[36px] px-1.5 py-1 rounded-lg border text-center font-mono ${
              activeSet.has(i) ? "bg-emerald-600/30 border-emerald-400 text-emerald-100" : "bg-slate-900 border-slate-800 text-slate-500"
            }`}
          >
            <div className="text-[9px]">{i}</div>
            <div className="text-sm font-bold">{ch === " " ? "␣" : ch}</div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap justify-between items-center font-mono text-xs gap-2">
        <span className="text-sky-300">
          s[{start}:{stop}:{step}]
        </span>
        {res.error ? (
          <span className="text-rose-400 font-bold">{res.error}</span>
        ) : (
          <span className="text-emerald-300 font-extrabold text-sm">"{res.out}" (Order: [{res.indices.join(", ")}])</span>
        )}
      </div>
    </div>
  );
};

// Topic 4: String Operators & ASCII Lexicographical Comparator
export const LexComparatorWidget = () => {
  const [s1, setS1] = useState("Apple");
  const [s2, setS2] = useState("apple");
  const [nRep, setNRep] = useState(3);
  const cmp = s1 === s2 ? "==" : s1 < s2 ? "<" : ">";

  let diffPos = 0;
  while (diffPos < s1.length && diffPos < s2.length && s1[diffPos] === s2[diffPos]) diffPos++;

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <ArrowRightLeft size={18} className="text-amber-400" />
        <h3 className="text-sm sm:text-base font-bold text-white">Lexicographical ASCII Comparison &amp; Operator Evaluator</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <input value={s1} onChange={(e) => setS1(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white" placeholder="String 1" />
        <input value={s2} onChange={(e) => setS2(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white" placeholder="String 2" />
        <input type="number" min={0} max={6} value={nRep} onChange={(e) => setNRep(Math.max(0, Math.min(6, Number(e.target.value) || 0)))} className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Concatenation (+):</div>
          <div className="text-sky-300 font-bold mt-1">"{s1 + s2}"</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Replication (s1 * {nRep}):</div>
          <div className="text-emerald-300 font-bold mt-1">"{s1.repeat(nRep)}"</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Order &amp; ASCII Check:</div>
          <div className="text-amber-300 font-bold mt-1">
            "{s1}" {cmp} "{s2}"
            {diffPos < s1.length && diffPos < s2.length
              ? ` ('${s1[diffPos]}'=${s1.charCodeAt(diffPos)} vs '${s2[diffPos]}'=${s2.charCodeAt(diffPos)})`
              : ""}
          </div>
        </div>
      </div>
    </div>
  );
};

// Topic 5: Loop Traversal Dual Tracer
export const TraversalAnimatorWidget = () => {
  const [text, setText] = useState("CODE");
  const [step, setStep] = useState(0);
  const clean = text || "CODE";
  const safeStep = Math.min(step, clean.length - 1);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h3 className="text-sm sm:text-base font-bold text-white">Direct Iteration vs Index Loop Stepper</h3>
        <div className="flex items-center gap-2">
          <input value={text} maxLength={10} onChange={(e) => { setText(e.target.value); setStep(0); }} className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white" />
          <button type="button" onClick={() => setStep((s) => (s + 1) % clean.length)} className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white cursor-pointer">
            Next Step ({safeStep + 1}/{clean.length})
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {clean.split("").map((ch, i) => (
          <div key={i} className={`px-3 py-2 rounded-xl border font-mono text-center ${i === safeStep ? "bg-indigo-600/30 border-indigo-400 text-white" : "bg-slate-900 border-slate-800 text-slate-400"}`}>
            <div className="text-[10px]">i={i}</div>
            <div className="text-sm font-bold">{ch}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-sky-300 font-bold">for ch in s:</div>
          <div className="text-white mt-1">ch = '{clean[safeStep]}'</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-emerald-300 font-bold">for i in range(len(s)):</div>
          <div className="text-white mt-1">i = {safeStep}, s[{safeStep}] = '{clean[safeStep]}'</div>
        </div>
      </div>
    </div>
  );
};

// Topic 6: Case Conversion Studio
export const CaseMethodsWidget = () => {
  const [text, setText] = useState("heLLo pYthon 101!");
  const toTitle = (s) => s.toLowerCase().replace(/(?:^|[^a-zA-Z])([a-zA-Z])/g, (m) => m.toUpperCase());
  const toSwap = (s) => s.split("").map((c) => (c >= "a" && c <= "z" ? c.toUpperCase() : c >= "A" && c <= "Z" ? c.toLowerCase() : c)).join("");
  const toCap = (s) => (s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : "");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h3 className="text-sm sm:text-base font-bold text-white">Live 5-Method Case Transformer</h3>
        <input value={text} onChange={(e) => setText(e.target.value)} className="w-60 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-mono">
        {[
          ["s.upper()", text.toUpperCase()],
          ["s.lower()", text.toLowerCase()],
          ["s.capitalize()", toCap(text)],
          ["s.title()", toTitle(text)],
          ["s.swapcase()", toSwap(text)],
        ].map(([fn, out]) => (
          <div key={fn} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-sky-400 font-bold">{fn}</div>
            <div className="text-emerald-300 mt-1 break-all">"{out}"</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Topic 7: Search & Inspection Explorer
export const SearchMethodsWidget = () => {
  const [text, setText] = useState("banana");
  const [sub, setSub] = useState("na");
  const firstIdx = sub === "" ? 0 : text.indexOf(sub);
  const lastIdx = sub === "" ? text.length : text.lastIndexOf(sub);
  let count = 0;
  if (sub.length > 0) {
    let pos = 0;
    while ((pos = text.indexOf(sub, pos)) !== -1) { count++; pos += sub.length; }
  } else {
    count = text.length + 1;
  }

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-sky-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">find() vs index() &amp; count() Inspector</h3>
        </div>
        <div className="flex gap-2 text-xs font-mono">
          <input value={text} onChange={(e) => setText(e.target.value)} className="w-36 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-white" />
          <input value={sub} onChange={(e) => setSub(e.target.value)} className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-white" />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">count("{sub}"):</span> <span className="text-emerald-300 font-bold">{count}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">find("{sub}"):</span> <span className="text-sky-300 font-bold">{firstIdx}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">rfind("{sub}"):</span> <span className="text-sky-300 font-bold">{lastIdx}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">index("{sub}"):</span>{" "}
          <span className={firstIdx === -1 ? "text-rose-400 font-bold" : "text-emerald-300 font-bold"}>
            {firstIdx === -1 ? "ValueError!" : firstIdx}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">startswith:</span> <span className="text-amber-300 font-bold">{String(text.startsWith(sub))}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400">endswith:</span> <span className="text-amber-300 font-bold">{String(text.endsWith(sub))}</span>
        </div>
      </div>
    </div>
  );
};

// Topic 8: Character Classification Truth Matrix
export const ClassificationMatrixWidget = () => {
  const [text, setText] = useState("Python3");
  const notEmpty = text.length > 0;
  const checks = [
    ["isalnum()", notEmpty && /^[a-zA-Z0-9]+$/.test(text)],
    ["isalpha()", notEmpty && /^[a-zA-Z]+$/.test(text)],
    ["isdigit()", notEmpty && /^[0-9]+$/.test(text)],
    ["islower()", notEmpty && /[a-z]/.test(text) && text === text.toLowerCase()],
    ["isupper()", notEmpty && /[A-Z]/.test(text) && text === text.toUpperCase()],
    ["isspace()", notEmpty && /^\s+$/.test(text)],
    ["istitle()", notEmpty && /^[A-Z][a-z]*(\s+[A-Z][a-z]*)*$/.test(text)],
  ];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h3 className="text-sm sm:text-base font-bold text-white">7 Character Classification Methods Truth Matrix</h3>
        <div className="flex flex-wrap gap-1.5">
          {["Python3", "CS083", "hello", "   ", "Hello World", ""].map((chip) => (
            <button key={chip || "empty"} type="button" onClick={() => setText(chip)} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-300 cursor-pointer">
              {chip === "" ? '""' : chip === "   " ? '"   "' : chip}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        {checks.map(([name, val]) => (
          <div key={name} className={`p-2.5 rounded-xl border flex items-center justify-between ${val ? "bg-emerald-950/25 border-emerald-500/40 text-emerald-300" : "bg-slate-900 border-slate-800 text-slate-400"}`}>
            <span>.{name}</span>
            <span className="font-bold">{val ? "True" : "False"}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Topic 9: Split, Partition, Strip & Join Workbench
export const SplitPartitionWidget = () => {
  const [text, setText] = useState("  apple,banana,cherry  ");
  const [sep, setSep] = useState(",");
  const stripped = text.trim();
  const splitArr = sep ? stripped.split(sep) : stripped.trim().split(/\s+/);
  const idx = sep ? stripped.indexOf(sep) : -1;
  const partTuple = idx === -1 ? [stripped, "", ""] : [stripped.slice(0, idx), sep, stripped.slice(idx + sep.length)];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h3 className="text-sm sm:text-base font-bold text-white">strip(), split(), partition() &amp; join() Contrast</h3>
        <div className="flex gap-2 text-xs font-mono">
          <input value={text} onChange={(e) => setText(e.target.value)} className="w-48 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white" />
          <input value={sep} onChange={(e) => setSep(e.target.value)} className="w-14 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white" placeholder="sep" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-sky-400">stripped.split("{sep}") → list:</span>
          <div className="text-emerald-300 mt-1">{JSON.stringify(splitArr)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-amber-400">stripped.partition("{sep}") → 3-tuple:</span>
          <div className="text-amber-200 mt-1">({partTuple.map((x) => `"${x}"`).join(", ")})</div>
        </div>
      </div>
    </div>
  );
};

// Topic 10: f-String & .format() Live Preview
export const StringFormatWidget = () => {
  const [name, setName] = useState("Ananya");
  const [marks, setMarks] = useState(94.567);
  const fVal = `${name} scored ${Number(marks || 0).toFixed(2)}%`;

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-cyan-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">f-String &amp; str.format() Precision Simulator</h3>
        </div>
        <div className="flex gap-2 text-xs font-mono">
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-28 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white" />
          <input type="number" step="0.01" value={marks} onChange={(e) => setMarks(e.target.value)} className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-sky-400">f"&#123;name&#125; scored &#123;marks:.2f&#125;%"</div>
          <div className="text-emerald-300 font-bold">"{fVal}"</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-amber-400">"&#123;0&#125; scored &#123;1:.2f&#125;%".format(name, marks)</div>
          <div className="text-emerald-300 font-bold">"{fVal}"</div>
        </div>
      </div>
    </div>
  );
};

// Topic 11: String Algorithms Analyzer
export const StringAlgorithmsWidget = () => {
  const [text, setText] = useState("Madam 101");
  let vowels = 0, consonants = 0, digits = 0, specials = 0;
  for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) {
      if ("aeiouAEIOU".includes(ch)) vowels++;
      else consonants++;
    } else if (/[0-9]/.test(ch)) digits++;
    else specials++;
  }
  const lettersOnly = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const isPal = lettersOnly.length > 0 && lettersOnly === lettersOnly.split("").reverse().join("");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Cpu size={18} className="text-emerald-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">Live String Statistics &amp; Palindrome Analyzer</h3>
        </div>
        <input value={text} onChange={(e) => setText(e.target.value)} className="w-56 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono text-center">
        <div className="p-2.5 rounded-xl bg-sky-950/30 border border-sky-500/40"><div className="text-slate-400">Vowels</div><div className="text-base font-bold text-sky-300">{vowels}</div></div>
        <div className="p-2.5 rounded-xl bg-indigo-950/30 border border-indigo-500/40"><div className="text-slate-400">Consonants</div><div className="text-base font-bold text-indigo-300">{consonants}</div></div>
        <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40"><div className="text-slate-400">Digits</div><div className="text-base font-bold text-amber-300">{digits}</div></div>
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700"><div className="text-slate-400">Spaces/Sym</div><div className="text-base font-bold text-slate-200">{specials}</div></div>
        <div className={`p-2.5 rounded-xl border ${isPal ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300" : "bg-rose-950/25 border-rose-500/40 text-rose-300"}`}>
          <div className="text-slate-400">Alnum Palindrome</div>
          <div className="text-base font-bold">{isPal ? "True" : "False"}</div>
        </div>
      </div>
    </div>
  );
};

export const WIDGET_BY_INDEX = [
  EscapeSequenceWidget,
  TwoWayIndexingWidget,
  ImmutabilitySimulatorWidget,
  StringSlicerWidget,
  LexComparatorWidget,
  TraversalAnimatorWidget,
  CaseMethodsWidget,
  SearchMethodsWidget,
  ClassificationMatrixWidget,
  SplitPartitionWidget,
  StringFormatWidget,
  StringAlgorithmsWidget,
];
