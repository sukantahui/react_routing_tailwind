import React, { useState } from "react";
import {
  Lock, AlertTriangle, Scissors, ShieldCheck, ArrowRightLeft,
  Repeat, Layers, Package, Cpu, KeyRound
} from "lucide-react";

/** Exact CPython tuple[start:stop:step] evaluator */
export function evalPythonTupleSlice(arr, startRaw, stopRaw, stepRaw) {
  const n = arr.length;
  const step = stepRaw === "" ? 1 : parseInt(stepRaw, 10);
  if (Number.isNaN(step)) return { error: "Step must be an integer.", indices: [], out: [] };
  if (step === 0) return { error: "ValueError: slice step cannot be zero", indices: [], out: [] };

  const parseBound = (raw) => {
    if (raw === "" || raw === undefined || raw === null) return null;
    const v = parseInt(raw, 10);
    return Number.isNaN(v) ? null : v;
  };
  const sB = parseBound(startRaw);
  const eB = parseBound(stopRaw);

  const normPos = (v, def) => {
    if (v === null) return def;
    const x = v < 0 ? v + n : v;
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
  return { error: null, indices, out: indices.map((i) => arr[i]) };
}

export function formatPyTuple(arr) {
  if (arr.length === 0) return "()";
  if (arr.length === 1) return `(${typeof arr[0] === "string" ? `'${arr[0]}'` : arr[0]},)`;
  return `(${arr.map((x) => (typeof x === "string" ? `'${x}'` : x)).join(", ")})`;
}

// Topic 0: Tuple Concept Explorer
export const TupleConceptWidget = () => {
  const [selected, setSelected] = useState(0);
  const examples = [
    { label: "RGB Colour Constant", code: "color = (255, 165, 0)", items: ["255 (int)", "165 (int)", "0 (int)"], note: "Ordered & fixed 3-channel record." },
    { label: "Mixed Student Key", code: "rec = (101, 'Riya', 96.5)", items: ["101 (int)", "'Riya' (str)", "96.5 (float)"], note: "Tuples support heterogeneous elements just like lists, while locking slots against mutation." },
    { label: "Duplicate Allowed", code: "votes = ('Yes', 'No', 'Yes')", items: ["'Yes'", "'No'", "'Yes'"], note: "Ordered sequence allows duplicate entries and preserves order." }
  ];
  const cur = examples[selected];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Lock size={16} /> Read-Only Sequence Inspector
        </div>
        <div className="flex gap-2 flex-wrap">
          {examples.map((ex, i) => (
            <button
              key={ex.label}
              onClick={() => setSelected(i)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                selected === i ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
      <div className="font-mono text-xs text-emerald-300 bg-slate-900 p-3 rounded-xl border border-slate-800">{cur.code}</div>
      <div className="flex flex-wrap gap-2.5">
        {cur.items.map((it, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-center">
            <div className="text-[10px] font-mono text-sky-400">t[{idx}] / t[{idx - cur.items.length}]</div>
            <div className="text-xs font-mono font-bold text-white mt-0.5">{it}</div>
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-400">{cur.note}</div>
    </div>
  );
};

// Topic 1: Single-Element Comma Trap Lab
export const SingleElementCommaWidget = () => {
  const [hasComma, setHasComma] = useState(false);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
          <AlertTriangle size={16} /> Crucial CBSE Comma Rule: (5) vs (5,)
        </div>
        <button
          onClick={() => setHasComma((c) => !c)}
          className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
        >
          {hasComma ? "Remove Trailing Comma -> t = (5)" : "Add Trailing Comma -> t = (5,)"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-slate-400">Python Literal:</div>
          <div className="text-lg font-bold text-white mt-1">t = {hasComma ? "(5,)" : "(5)"}</div>
          <div className="text-slate-500 mt-1">Also: a = {hasComma ? "'Hi'," : "'Hi'"}</div>
        </div>
        <div className={`rounded-xl p-4 border ${hasComma ? "bg-emerald-950/30 border-emerald-500/40" : "bg-rose-950/30 border-rose-500/40"}`}>
          <div className="text-slate-400">type(t):</div>
          <div className={`text-lg font-bold mt-1 ${hasComma ? "text-emerald-300" : "text-rose-300"}`}>
            {hasComma ? "<class 'tuple'>" : "<class 'int'>"}
          </div>
          <div className="text-slate-300 mt-1">
            {hasComma ? "Trailing comma creates a 1-element tuple! len(t) == 1." : "Parentheses are just arithmetic grouping! (5) == 5."}
          </div>
        </div>
      </div>
    </div>
  );
};

// Topic 2: Tuple Indexing & Slicing Studio
export const TupleSlicerWidget = () => {
  const sample = [10, 20, 30, 40, 50];
  const [start, setStart] = useState("1");
  const [stop, setStop] = useState("4");
  const [step, setStep] = useState("1");
  const { error, indices, out } = evalPythonTupleSlice(sample, start, stop, step);
  const idxSet = new Set(indices);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Scissors size={16} /> Live Tuple Slicer: t[start : stop : step]
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {[
            ["Single Element Slice", "1", "2", "1"],
            ["Reverse t[::-1]", "", "", "-1"],
            ["Step 2", "", "", "2"],
            ["Negative Slice", "-3", "", "1"]
          ].map(([lbl, s, e, st]) => (
            <button
              key={lbl}
              onClick={() => { setStart(s); setStop(e); setStep(st); }}
              className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] text-slate-300 hover:border-sky-500"
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {sample.map((val, i) => (
          <div
            key={i}
            className={`px-3.5 py-2 rounded-xl border text-center min-w-[58px] transition ${
              idxSet.has(i) ? "bg-sky-500/20 border-sky-400 text-white" : "bg-slate-900/60 border-slate-800 text-slate-500"
            }`}
          >
            <div className="text-[10px] font-mono text-sky-300">{i}</div>
            <div className="text-sm font-mono font-bold">{val}</div>
            <div className="text-[10px] font-mono text-amber-300">{i - sample.length}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-md">
        {[
          ["start", start, setStart],
          ["stop (excl)", stop, setStop],
          ["step", step, setStep]
        ].map(([lbl, val, setter]) => (
          <label key={lbl} className="block text-[11px] font-mono text-slate-400">
            {lbl}
            <input
              value={val}
              onChange={(e) => setter(e.target.value)}
              placeholder="None"
              className="mt-1 w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
            />
          </label>
        ))}
      </div>

      <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 font-mono text-xs">
        {error ? (
          <span className="text-rose-400 font-bold">{error}</span>
        ) : (
          <span>
            <span className="text-slate-400">t[{start}:{stop}:{step}] =&gt; </span>
            <span className="text-emerald-300 font-bold">{formatPyTuple(out)}</span>
            {out.length === 1 && <span className="text-amber-300 ml-2">(Notice trailing comma on 1-tuple!)</span>}
          </span>
        )}
      </div>
    </div>
  );
};

// Topic 3: Tuple Immutability & Mutable Child Inside Tuple
export const TupleMutableChildWidget = () => {
  const [innerList, setInnerList] = useState([2, 3]);
  const [msg, setMsg] = useState("Inspect: T = (1, [2, 3])");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
        <ShieldCheck size={16} /> Mutable List Inside an Immutable Tuple: T = (1, [2, 3])
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMsg("TypeError: 'tuple' object does not support item assignment! (Cannot swap slot T[0] or T[1])")}
          className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-bold"
        >
          Try T[0] = 99
        </button>
        <button
          onClick={() => setMsg("TypeError: 'tuple' object does not support item assignment! (Cannot replace slot T[1])")}
          className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-bold"
        >
          Try T[1] = [8, 9]
        </button>
        <button
          onClick={() => {
            setInnerList((prev) => [...prev, 99]);
            setMsg("SUCCEEDED! T[1] holds a list reference—mutating that inner list in-place does NOT rebind slot T[1]!");
          }}
          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold"
        >
          Run T[1].append(99)
        </button>
        <button
          onClick={() => { setInnerList([2, 3]); setMsg("Reset T = (1, [2, 3])"); }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700"
        >
          Reset
        </button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">T = (1, [{innerList.join(", ")}])</div>
        <div className="text-sky-300">{msg}</div>
      </div>
    </div>
  );
};

// Topic 4: Tuple Operators Lab
export const TupleOperatorsWidget = () => {
  const [idx, setIdx] = useState(0);
  const cases = [
    { expr: "(1, 2) + (3,)", res: "(1, 2, 3)", note: "Must use trailing comma on (3,)! Adding (1,2)+(3) raises TypeError (tuple + int)!" },
    { expr: "t = (1, 2); t += (3,)", res: "t becomes (1, 2, 3) with NEW id(t)!", note: "Unlike lists, tuple += creates a NEW tuple and rebinds t!" },
    { expr: "(5,) * 3", res: "(5, 5, 5)", note: "Contrast: (5) * 3 is integer multiplication 15!" },
    { expr: "(1, 20) > (1, 3, 9)", res: "True", note: "First mismatch at index 1 (20 > 3) decides immediately." }
  ];
  const cur = cases[idx];
  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="text-sm font-semibold text-sky-300">Tuple Operators &amp; Parentheses Trap Lab</div>
      <div className="flex flex-wrap gap-2">
        {cases.map((c, i) => (
          <button key={i} onClick={() => setIdx(i)} className={`px-3 py-1 rounded-lg text-xs font-mono border ${idx === i ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
            Case {i + 1}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-1">
        <div className="text-white">{cur.expr} =&gt; <span className="text-emerald-300 font-bold">{cur.res}</span></div>
        <div className="text-slate-400 font-sans pt-1">{cur.note}</div>
      </div>
    </div>
  );
};

// Topic 5: Tuple Traversal Stepper
export const TupleTraversalWidget = () => {
  const tup = [100, 200, 300, 400];
  const [step, setStep] = useState(0);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-sky-300 flex items-center gap-2"><Repeat size={16} /> Tuple Traversal Stepper</div>
        <button onClick={() => setStep((s) => (s + 1) % tup.length)} className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold">
          Step Index →
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tup.map((v, i) => (
          <div key={i} className={`px-4 py-2 rounded-xl border text-center font-mono ${step === i ? "bg-emerald-500/20 border-emerald-400 text-white" : "bg-slate-900 border-slate-800 text-slate-500"}`}>
            <div className="text-[10px]">t[{i}]</div>
            <div className="text-sm font-bold">{v}</div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300">
        for loop: val = {tup[step]} | while loop: i = {step}, t[i] = {tup[step]} (until i == len(t) = {tup.length})
      </div>
    </div>
  );
};

// Topic 6: Built-in Tuple Functions & Methods
export const TupleBuiltinsWidget = () => {
  const t = [25, 10, 45, 10, 30];
  const [rev, setRev] = useState(false);
  const sortedList = [...t].sort((a, b) => (rev ? b - a : a - b));

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-sky-300">Built-ins on T = (25, 10, 45, 10, 30)</span>
        <button onClick={() => setRev((r) => !r)} className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">
          Toggle sorted reverse={rev ? "True" : "False"}
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">len(T)</div><div className="text-white font-bold">5</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">min / max</div><div className="text-amber-300 font-bold">10 / 45</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">sum(T)</div><div className="text-emerald-300 font-bold">120</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">T.count(10)</div><div className="text-sky-300 font-bold">2</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">T.index(45)</div><div className="text-purple-300 font-bold">2</div></div>
      </div>
      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-xs">
        <span className="text-slate-400">sorted(T, reverse={rev ? "True" : "False"}) returns a </span>
        <span className="text-amber-300 font-bold">LIST</span>: <span className="text-emerald-300 font-bold">[{sortedList.join(", ")}]</span>
      </div>
    </div>
  );
};

// Topic 7: Tuple Packing, Unpacking & Swapping
export const TuplePackingWidget = () => {
  const [swapped, setSwapped] = useState(false);
  const a = swapped ? 99 : 10;
  const b = swapped ? 10 : 99;

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
          <Package size={16} /> Packing, Unpacking &amp; Swap Without Temp Variable: a, b = b, a
        </div>
        <button onClick={() => setSwapped((s) => !s)} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold">
          Execute: a, b = b, a
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">1. Pack right-hand side:</div>
          <div className="text-amber-300 font-bold mt-1">({b}, {a})</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">2. Unpack into left-hand names:</div>
          <div className="text-sky-300 font-bold mt-1">a = {a}, b = {b}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">3. Starred Extended Unpacking:</div>
          <div className="text-emerald-300 font-bold mt-1">x, *mid = (1, 2, 3) -&gt; mid=[2,3]</div>
        </div>
      </div>
    </div>
  );
};

// Topic 8: Returning Multiple Values
export const TupleMultiReturnWidget = () => {
  const [n1, setN1] = useState(25);
  const [n2, setN2] = useState(10);
  const sum = Number(n1) + Number(n2);
  const diff = Number(n1) - Number(n2);
  const prod = Number(n1) * Number(n2);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-sky-300">Function Multi-Return via Implicit Tuple</span>
        <div className="flex gap-2 font-mono text-xs">
          <label className="text-slate-400">a=<input type="number" value={n1} onChange={(e) => setN1(e.target.value)} className="w-14 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" /></label>
          <label className="text-slate-400">b=<input type="number" value={n2} onChange={(e) => setN2(e.target.value)} className="w-14 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" /></label>
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div className="text-slate-300">return a+b, a-b, a*b  # Packs as single 3-tuple!</div>
        <div className="text-emerald-300 font-bold">Packed result: ({sum}, {diff}, {prod})</div>
        <div className="text-sky-300">Unpacked: s={sum}, d={diff}, p={prod}</div>
      </div>
    </div>
  );
};

// Topic 9: Converting list <-> tuple
export const TupleConversionWidget = () => {
  const [step, setStep] = useState(0);
  const stages = [
    { label: "1. Immutable Tuple", val: "T = (10, 20, 30)", type: "tuple" },
    { label: "2. Cast L = list(T) & Edit", val: "L = [10, 99, 30]", type: "list (mutable!)" },
    { label: "3. Cast Back T = tuple(L)", val: "T = (10, 99, 30)", type: "tuple (new id)" }
  ];
  const cur = stages[step];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
          <ArrowRightLeft size={16} /> Indirect Tuple Edit Roundtrip: tuple -&gt; list -&gt; tuple
        </div>
        <button onClick={() => setStep((s) => (s + 1) % stages.length)} className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold">
          Next Stage →
        </button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-1">
        <div className="text-amber-300">{cur.label}</div>
        <div className="text-white text-base font-bold">{cur.val}</div>
        <div className="text-emerald-400">Type: &lt;class &apos;{cur.type}&apos;&gt;</div>
      </div>
    </div>
  );
};

// Topic 10: Tuple vs List Decision Matrix (Hashability & Performance)
export const TupleVsListWidget = () => {
  const [keyType, setKeyType] = useState("tuple");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
          <KeyRound size={16} /> Dictionary Key Hashability Test
        </div>
        <div className="flex gap-2">
          <button onClick={() => setKeyType("tuple")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${keyType === "tuple" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Key = (22.8, 88.4)</button>
          <button onClick={() => setKeyType("list")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${keyType === "list" ? "bg-rose-500/20 border-rose-400 text-rose-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Key = [22.8, 88.4]</button>
        </div>
      </div>
      <div className={`rounded-xl p-4 border font-mono text-xs space-y-1 ${keyType === "tuple" ? "bg-emerald-950/30 border-emerald-500/40" : "bg-rose-950/30 border-rose-500/40"}`}>
        <div className="text-white">locations = {keyType === "tuple" ? "{ (22.8, 88.4): 'Barrackpore' }" : "{ [22.8, 88.4]: 'Barrackpore' }"}</div>
        <div className={keyType === "tuple" ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>
          {keyType === "tuple"
            ? "SUCCESS! Pure tuples of immutable elements are hashable and valid dict keys."
            : "TypeError: unhashable type: 'list'! Mutable lists CANNOT be dictionary keys or set elements."}
        </div>
      </div>
    </div>
  );
};

export const TUPLE_WIDGET_BY_INDEX = {
  0: TupleConceptWidget,
  1: SingleElementCommaWidget,
  2: TupleSlicerWidget,
  3: TupleMutableChildWidget,
  4: TupleOperatorsWidget,
  5: TupleTraversalWidget,
  6: TupleBuiltinsWidget,
  7: TuplePackingWidget,
  8: TupleMultiReturnWidget,
  9: TupleConversionWidget,
  10: TupleVsListWidget,
};
