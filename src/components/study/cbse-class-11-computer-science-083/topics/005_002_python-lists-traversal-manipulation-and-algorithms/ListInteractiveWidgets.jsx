import React, { useState } from "react";
import {
  Layers, Scissors, ArrowRightLeft, PlusCircle, Trash2,
  SortAsc, Copy, Search, Grid, Cpu, Sparkles, AlertTriangle
} from "lucide-react";

/** Shared CPython L[start:stop:step] evaluator for lists */
export function evalPythonListSlice(arr, startRaw, stopRaw, stepRaw) {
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

// Topic 0: Heterogeneous & Nested List Memory Inspector
export const ListConceptWidget = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const presets = [
    {
      label: "Heterogeneous Record",
      items: [
        { val: "101", type: "int" },
        { val: "'Rohan'", type: "str" },
        { val: "94.5", type: "float" },
        { val: "True", type: "bool" },
        { val: "[88, 92]", type: "list (nested)" }
      ],
      note: "Unlike C/Java arrays, one Python list can hold ints, strings, floats, booleans, AND another list!"
    },
    {
      label: "Nested 2D Matrix",
      items: [
        { val: "[10, 20, 30]", type: "list row 0" },
        { val: "[40, 50, 60]", type: "list row 1" },
        { val: "[70, 80, 90]", type: "list row 2" }
      ],
      note: "Outer list L has len(L) == 3. Access inner element via L[row][col], e.g., L[1][2] == 60."
    }
  ];
  const cur = presets[presetIdx];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Layers size={16} /> Interactive Container Inspector: Ordered &amp; Heterogeneous
        </div>
        <div className="flex gap-2">
          {presets.map((p, idx) => (
            <button
              key={p.label}
              onClick={() => setPresetIdx(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                presetIdx === idx
                  ? "bg-sky-500/20 border-sky-400 text-sky-200"
                  : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {cur.items.map((it, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-center min-w-[110px]">
            <div className="text-[10px] font-mono text-sky-400">L[{idx}] / L[{idx - cur.items.length}]</div>
            <div className="text-sm font-mono font-bold text-white mt-0.5">{it.val}</div>
            <div className="text-[10px] font-mono text-emerald-400 mt-0.5">{it.type}</div>
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-300 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
        <span className="font-bold text-amber-300">len(L) = {cur.items.length}</span> · {cur.note}
      </div>
    </div>
  );
};

// Topic 1: List Creation Constructor & Repetition Trap Lab
export const ListCreationWidget = () => {
  const [mode, setMode] = useState("literal");
  const modes = {
    literal: { expr: "marks = [85, 92, 78]", out: "[85, 92, 78]", desc: "Direct square brackets create a list in O(n)." },
    strCast: { expr: 'chars = list("CBSE")', out: "['C', 'B', 'S', 'E']", desc: "list(iterable) splits any string into 1-char elements." },
    rangeCast: { expr: "evens = list(range(2, 11, 2))", out: "[2, 4, 6, 8, 10]", desc: "Fastest CBSE pattern for generating numeric sequences." },
    repeatTrap: {
      expr: "grid = [[0] * 2] * 3; grid[0][0] = 9",
      out: "[[9, 0], [9, 0], [9, 0]]  (ALL 3 ROWS MUTATED!)",
      desc: "TRAP: Nested list repetition copies object REFERENCES, not distinct sublists! Use [[0]*2 for _ in range(3)]."
    }
  };
  const cur = modes[mode];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          ["literal", "[] Literal"],
          ["strCast", "list('CBSE')"],
          ["rangeCast", "list(range())"],
          ["repeatTrap", "Nested * Trap!"]
        ].map(([k, lbl]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              mode === k ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
        <div className="text-sky-300">&gt;&gt;&gt; {cur.expr}</div>
        <div className={mode === "repeatTrap" ? "text-rose-300 font-bold" : "text-emerald-300 font-bold"}>
          {cur.out}
        </div>
      </div>
      <p className="text-xs text-slate-400">{cur.desc}</p>
    </div>
  );
};

// Topic 2: List Indexing & Slicing Studio
export const ListSlicerWidget = () => {
  const sample = [10, 20, 30, 40, 50, 60];
  const [start, setStart] = useState("1");
  const [stop, setStop] = useState("5");
  const [step, setStep] = useState("1");
  const { error, indices, out } = evalPythonListSlice(sample, start, stop, step);
  const idxSet = new Set(indices);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Scissors size={16} /> Live List Slicing Lab: L[start : stop : step]
        </div>
        <div className="flex gap-1.5">
          {[
            ["Full Reverse", "", "", "-1"],
            ["Middle 3", "1", "4", "1"],
            ["Even Indices", "", "", "2"],
            ["Last 2", "-2", "", "1"]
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
            <span className="text-slate-400">L[{start}:{stop}:{step}] =&gt; </span>
            <span className="text-emerald-300 font-bold">[{out.join(", ")}]</span>
            <span className="text-slate-500 ml-3">(creates a NEW list object)</span>
          </span>
        )}
      </div>
    </div>
  );
};

// Topic 3: Mutability & Aliasing vs Slice Copy Simulator
export const ListMutabilityWidget = () => {
  const [listA, setListA] = useState([10, 20, 30, 40]);
  const [copyMode, setCopyMode] = useState("alias"); // alias | slice

  const mutateIndex1 = () => {
    setListA((prev) => {
      const next = [...prev];
      next[1] = next[1] === 20 ? 999 : 20;
      return next;
    });
  };
  const sliceReplace = () => {
    setListA([10, 77, 88, 99, 40]);
  };
  const reset = () => setListA([10, 20, 30, 40]);

  const listB = copyMode === "alias" ? listA : [10, 20, 30, 40];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-emerald-300 flex items-center gap-2">
          <ArrowRightLeft size={16} /> Mutability, Aliasing (B = A) vs Independent Copy (B = A[:])
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCopyMode("alias")}
            className={`px-3 py-1 rounded-lg text-xs font-mono border ${copyMode === "alias" ? "bg-rose-500/20 border-rose-400 text-rose-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}
          >
            B = A (Alias)
          </button>
          <button
            onClick={() => setCopyMode("slice")}
            className={`px-3 py-1 rounded-lg text-xs font-mono border ${copyMode === "slice" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}
          >
            B = A[:] (Slice Copy)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={mutateIndex1} className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold">
          Run A[1] = 999 / 20
        </button>
        <button onClick={sliceReplace} className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold">
          Run A[1:3] = [77, 88, 99]
        </button>
        <button onClick={reset} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
          Reset A
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">List A (id: 0x104A):</div>
          <div className="text-sky-300 font-bold text-sm mt-1">[{listA.join(", ")}]</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">List B ({copyMode === "alias" ? "SAME id: 0x104A" : "NEW id: 0x208F"}):</div>
          <div className={`font-bold text-sm mt-1 ${copyMode === "alias" ? "text-rose-300" : "text-emerald-300"}`}>
            [{listB.join(", ")}]
          </div>
        </div>
      </div>
    </div>
  );
};

// Topic 4: List Operators & Element-by-Element Comparison
export const ListOperatorsWidget = () => {
  const [pairIdx, setPairIdx] = useState(0);
  const cases = [
    { lhs: "[1, 20]", rhs: "[1, 3, 9]", res: "False", reason: "Index 0 matches (1 == 1). Index 1: 20 > 3 decides IMMEDIATELY—length is ignored!" },
    { lhs: "[1, 2]", rhs: "[1, 2, 0]", res: "True", reason: "Both prefix elements match, so shorter list is smaller." },
    { lhs: "[1, 2] * 3", rhs: "[1, 2, 1, 2, 1, 2]", res: "Equal (True)", reason: "Replication * repeats items in a new list without nesting." },
    { lhs: "[2] in [1, [2], 3]", rhs: "True", res: "True", reason: "Sublist [2] exists as an element at index 1, whereas 2 in [1, [2], 3] is False!" }
  ];
  const cur = cases[pairIdx];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="text-sm font-semibold text-sky-300">Interactive Operator &amp; Comparison Tracer</div>
      <div className="flex flex-wrap gap-2">
        {cases.map((c, idx) => (
          <button
            key={idx}
            onClick={() => setPairIdx(idx)}
            className={`px-3 py-1 rounded-lg text-xs font-mono border ${
              pairIdx === idx ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"
            }`}
          >
            Case {idx + 1}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div>
          <span className="text-white">{cur.lhs}</span> vs <span className="text-amber-300">{cur.rhs}</span> =&gt;{" "}
          <span className="text-emerald-300 font-bold">{cur.res}</span>
        </div>
        <div className="text-slate-400 font-sans pt-1">{cur.reason}</div>
      </div>
    </div>
  );
};

// Topic 5: List Traversal & Enumerate Animator
export const ListTraversalWidget = () => {
  const arr = ["AI", "ML", "DS", "CS"];
  const [step, setStep] = useState(0);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="text-sm font-semibold text-sky-300">Traversal Loop Stepper: enumerate(L)</div>
        <button
          onClick={() => setStep((s) => (s + 1) % arr.length)}
          className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
        >
          Next Iteration →
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {arr.map((val, idx) => (
          <div
            key={idx}
            className={`px-4 py-2 rounded-xl border text-center transition ${
              step === idx ? "bg-emerald-500/20 border-emerald-400 text-white scale-105" : "bg-slate-900 border-slate-800 text-slate-500"
            }`}
          >
            <div className="text-[10px] font-mono">i = {idx}</div>
            <div className="text-sm font-mono font-bold">&apos;{val}&apos;</div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300">
        Direct loop <span className="text-sky-300">val = &apos;{arr[step]}&apos;</span> |{" "}
        Index loop <span className="text-amber-300">i = {step}, L[{step}] = &apos;{arr[step]}&apos;</span>
      </div>
    </div>
  );
};

// Topic 6: Adding Elements Sandbox (append vs extend vs insert)
export const ListAddingWidget = () => {
  const [items, setItems] = useState([10, 20, 30]);
  const [log, setLog] = useState("Initial list: [10, 20, 30]");

  const formatList = (arr) =>
    "[" + arr.map((x) => (Array.isArray(x) ? `[${x.join(", ")}]` : JSON.stringify(x))).join(", ") + "]";

  const doAppendItem = () => {
    const next = [...items, 40];
    setItems(next);
    setLog("L.append(40) -> added single element 40 at end");
  };
  const doAppendList = () => {
    const next = [...items, [40, 50]];
    setItems(next);
    setLog("L.append([40, 50]) -> added ONE nested sublist element!");
  };
  const doExtendList = () => {
    const next = [...items, 40, 50];
    setItems(next);
    setLog("L.extend([40, 50]) -> unpacked iterable and added TWO separate items!");
  };
  const doInsert = () => {
    const next = [...items];
    next.splice(1, 0, 99);
    setItems(next);
    setLog("L.insert(1, 99) -> shifted elements right and placed 99 at index 1");
  };

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
        <PlusCircle size={16} /> Live append() vs extend() vs insert() Sandbox
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={doAppendItem} className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">L.append(40)</button>
        <button onClick={doAppendList} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-bold">L.append([40, 50])</button>
        <button onClick={doExtendList} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold">L.extend([40, 50])</button>
        <button onClick={doInsert} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">L.insert(1, 99)</button>
        <button onClick={() => { setItems([10, 20, 30]); setLog("Reset to [10, 20, 30]"); }} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">Reset</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">L = {formatList(items)} <span className="text-slate-400 font-normal">(len = {items.length})</span></div>
        <div className="text-sky-300">{log}</div>
      </div>
    </div>
  );
};

// Topic 7: Removing Elements Sandbox (pop, remove, del, clear)
export const ListRemovingWidget = () => {
  const [items, setItems] = useState(["A", "B", "C", "B", "D"]);
  const [status, setStatus] = useState("Ready: L = ['A', 'B', 'C', 'B', 'D']");

  const doPop = () => {
    if (!items.length) return setStatus("IndexError: pop from empty list!");
    const copy = [...items];
    const ret = copy.pop();
    setItems(copy);
    setStatus(`L.pop() returned ${JSON.stringify(ret)}`);
  };
  const doPop1 = () => {
    if (items.length < 2) return setStatus("IndexError: pop index out of range!");
    const copy = [...items];
    const [ret] = copy.splice(1, 1);
    setItems(copy);
    setStatus(`L.pop(1) returned ${JSON.stringify(ret)}`);
  };
  const doRemoveB = () => {
    const idx = items.indexOf("B");
    if (idx === -1) return setStatus("ValueError: 'B' not in list!");
    const copy = [...items];
    copy.splice(idx, 1);
    setItems(copy);
    setStatus("L.remove('B') deleted FIRST match only (returns None!)");
  };
  const doClear = () => {
    setItems([]);
    setStatus("L.clear() emptied list in-place (returns None!)");
  };

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-rose-300 text-sm font-semibold">
        <Trash2 size={16} /> Removing Elements: pop() Return Value vs remove() &amp; clear()
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={doPop} className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">L.pop()</button>
        <button onClick={doPop1} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">L.pop(1)</button>
        <button onClick={doRemoveB} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-bold">L.remove(&apos;B&apos;)</button>
        <button onClick={doClear} className="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-mono font-bold">L.clear()</button>
        <button onClick={() => { setItems(["A", "B", "C", "B", "D"]); setStatus("Reset L"); }} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">Reset</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">L = [{items.map((x) => `'${x}'`).join(", ")}]</div>
        <div className="text-emerald-300">{status}</div>
      </div>
    </div>
  );
};

// Topic 8: Utility & Search Methods (sort returns None trap!)
export const ListUtilityWidget = () => {
  const [arr, setArr] = useState([40, 10, 30, 10, 20]);
  const [msg, setMsg] = useState("Try in-place reverse(), sort(), or search count(10)/index(30).");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
        <SortAsc size={16} /> Utility &amp; Search Lab (In-Place Mutators return None!)
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => { setArr([...arr].sort((a, b) => a - b)); setMsg("L.sort() mutated L ascending; return value is None!"); }} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold">L.sort()</button>
        <button onClick={() => { setArr([...arr].sort((a, b) => b - a)); setMsg("L.sort(reverse=True) sorted descending in-place; returns None!"); }} className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">L.sort(reverse=True)</button>
        <button onClick={() => { setArr([...arr].reverse()); setMsg("L.reverse() reversed order in-place; returns None!"); }} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">L.reverse()</button>
        <button onClick={() => setMsg(`L.count(10) -> ${arr.filter((x) => x === 10).length} | L.index(30) -> ${arr.indexOf(30)}`)} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-mono font-bold">count(10) &amp; index(30)</button>
        <button onClick={() => { setArr([40, 10, 30, 10, 20]); setMsg("Reset L = [40, 10, 30, 10, 20]"); }} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">Reset</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">L = [{arr.join(", ")}]</div>
        <div className="text-amber-300">{msg}</div>
      </div>
    </div>
  );
};

// Topic 9: sort() vs sorted() & Built-in Aggregators
export const ListBuiltinsWidget = () => {
  const original = [25, 10, 45, 5, 30];
  const [reverseSort, setReverseSort] = useState(false);
  const sortedCopy = [...original].sort((a, b) => (reverseSort ? b - a : a - b));
  const sum = original.reduce((a, b) => a + b, 0);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-sky-300">sorted(L) Non-Destructive Copy + Built-in Stats</span>
        <button
          onClick={() => setReverseSort((r) => !r)}
          className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold"
        >
          Toggle reverse={reverseSort ? "True" : "False"}
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono text-xs">
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">len(L)</div><div className="text-white font-bold text-sm">{original.length}</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">min(L)</div><div className="text-emerald-300 font-bold text-sm">{Math.min(...original)}</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">max(L)</div><div className="text-amber-300 font-bold text-sm">{Math.max(...original)}</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">sum(L)</div><div className="text-sky-300 font-bold text-sm">{sum}</div></div>
      </div>
      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
        <div><span className="text-slate-400">sorted(L, reverse={reverseSort ? "True" : "False"}): </span><span className="text-emerald-300 font-bold">[{sortedCopy.join(", ")}]</span></div>
        <div><span className="text-slate-400">Original L stays UNCHANGED: </span><span className="text-white">[{original.join(", ")}]</span></div>
      </div>
    </div>
  );
};

// Topic 10: Shallow Copy vs Deep Copy Simulator
export const ShallowDeepCopyWidget = () => {
  const [mode, setMode] = useState("shallow");
  const [innerVal, setInnerVal] = useState(1);

  const aInner = mode === "shallow" ? innerVal : 1;

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
          <Copy size={16} /> Nested Copy Lab: copy.copy() vs copy.deepcopy()
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode("shallow")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${mode === "shallow" ? "bg-rose-500/20 border-rose-400 text-rose-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Shallow copy()</button>
          <button onClick={() => setMode("deep")} className={`px-3 py-1 rounded-lg text-xs font-mono border ${mode === "deep" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>copy.deepcopy()</button>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setInnerVal((v) => (v === 1 ? 999 : 1))} className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">
          Mutate B[0][0] = {innerVal === 1 ? 999 : 1}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">Original A:</div>
          <div className={`font-bold text-sm mt-1 ${mode === "shallow" && innerVal !== 1 ? "text-rose-300" : "text-emerald-300"}`}>
            [[{aInner}, 2], [3, 4]]
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {mode === "shallow" ? "Inner list [0] shares memory with B[0]!" : "Completely isolated inner lists!"}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
          <div className="text-slate-400">Copied B:</div>
          <div className="text-sky-300 font-bold text-sm mt-1">[[{innerVal}, 2], [3, 4]]</div>
        </div>
      </div>
    </div>
  );
};

// Topic 11: Linear Search & Second Maximum Tracer
export const ListSearchMaxWidget = () => {
  const nums = [34, 89, 12, 89, 67, 45];
  const [target, setTarget] = useState(67);
  const foundIdx = nums.indexOf(Number(target));

  let first = -Infinity;
  let second = -Infinity;
  for (const x of nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x !== first) {
      second = x;
    }
  }

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
          <Search size={16} /> Linear Search &amp; Single-Pass Distinct 2nd Maximum
        </div>
        <label className="text-xs font-mono text-slate-300 flex items-center gap-2">
          Target:
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white"
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {nums.map((x, idx) => (
          <div
            key={idx}
            className={`px-3.5 py-2 rounded-xl border text-center font-mono ${
              idx === foundIdx ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-800 text-slate-300"
            }`}
          >
            <div className="text-[10px] text-slate-500">idx {idx}</div>
            <div className="text-sm font-bold">{x}</div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs flex flex-wrap gap-4 justify-between">
        <div>Linear Search: {foundIdx !== -1 ? <span className="text-emerald-300 font-bold">Found at index {foundIdx}</span> : <span className="text-rose-400 font-bold">Not Found (-1)</span>}</div>
        <div>Largest = <span className="text-amber-300 font-bold">{first}</span> | Distinct 2nd Largest = <span className="text-sky-300 font-bold">{second}</span></div>
      </div>
    </div>
  );
};

// Topic 12: Adjacent Swap, Deduplication & 2D Matrix Addition
export const AdvancedListWidget = () => {
  const [swapped, setSwapped] = useState(false);
  const base = [10, 20, 30, 40, 50];
  const swapView = swapped ? [20, 10, 40, 30, 50] : base;
  const matA = [[1, 2], [3, 4]];
  const matB = [[5, 6], [7, 8]];
  const matC = matA.map((r, i) => r.map((v, j) => v + matB[i][j]));

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
          <Grid size={16} /> Adjacent Pair Swap &amp; 2D Matrix Addition Simulator
        </div>
        <button
          onClick={() => setSwapped((s) => !s)}
          className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-bold"
        >
          {swapped ? "Reset Adjacent Pairs" : "Swap Adjacent Pairs (range(0, n-1, 2))"}
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs">
        <span className="text-slate-400">List: </span>
        <span className="text-amber-300 font-bold">[{swapView.join(", ")}]</span>
        <span className="text-slate-500 ml-2">(Notice last odd element 50 safely untouched!)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        {[
          ["Matrix A", matA, "text-sky-300"],
          ["Matrix B", matB, "text-amber-300"],
          ["Sum C = A + B", matC, "text-emerald-300"]
        ].map(([title, m, cls]) => (
          <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
            <div className="text-slate-400 mb-1">{title}</div>
            {m.map((row, rIdx) => (
              <div key={rIdx} className={`font-bold ${cls}`}>[{row.join(", ")}]</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const LIST_WIDGET_BY_INDEX = {
  0: ListConceptWidget,
  1: ListCreationWidget,
  2: ListSlicerWidget,
  3: ListMutabilityWidget,
  4: ListOperatorsWidget,
  5: ListTraversalWidget,
  6: ListAddingWidget,
  7: ListRemovingWidget,
  8: ListUtilityWidget,
  9: ListBuiltinsWidget,
  10: ShallowDeepCopyWidget,
  11: ListSearchMaxWidget,
  12: AdvancedListWidget,
};
