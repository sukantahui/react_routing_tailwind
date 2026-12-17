import React, { useState } from "react";
import {
  BookKey, Key, Search, Edit3, Trash2, CheckSquare,
  ListTree, SortAsc, Repeat, BarChart3, Layers, AlertTriangle
} from "lucide-react";

// Topic 0: Key-Value Mapping Concept Explorer
export const DictConceptWidget = () => {
  const [view, setView] = useState("mapping");
  const entries = [
    { key: "'roll'", val: "101", hash: "0x4A12" },
    { key: "'name'", val: "'Ananya'", hash: "0x7F09" },
    { key: "'marks'", val: "95.5", hash: "0x2C8B" }
  ];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <BookKey size={16} /> Key-Value Hash Mapping (O(1) Direct Lookup)
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView("mapping")} className={`px-3 py-1 rounded-lg text-xs font-semibold border ${view === "mapping" ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Hash Buckets</button>
          <button onClick={() => setView("eq")} className={`px-3 py-1 rounded-lg text-xs font-semibold border ${view === "eq" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Order Equality Check</button>
        </div>
      </div>

      {view === "mapping" ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          {entries.map((e) => (
            <div key={e.key} className="bg-slate-900 border border-slate-700 rounded-xl p-3 space-y-1">
              <div className="text-sky-300 font-bold">Key: {e.key}</div>
              <div className="text-[10px] text-slate-500">hash() -&gt; {e.hash}</div>
              <div className="text-emerald-300 font-bold pt-1 border-t border-slate-800">Value: {e.val}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
          <div className="text-emerald-300">{`{'a': 1, 'b': 2} == {'b': 2, 'a': 1}`} =&gt; <span className="font-bold">True</span></div>
          <div className="text-slate-400 font-sans">
            Even though Python 3.7+ preserves insertion order when printing or looping, dictionary equality (`==`) ignores key order and compares key-value pairs!
          </div>
        </div>
      )}
    </div>
  );
};

// Topic 1: Creating Dictionaries & dict.fromkeys() Trap
export const DictCreationWidget = () => {
  const [mode, setMode] = useState("empty");
  const modes = {
    empty: { expr: "d = {}  vs  s = set()", out: "type({}) -> 'dict' | Empty set MUST use set()!", desc: "{} ALWAYS makes an empty dictionary, never a set!" },
    dictKw: { expr: "d = dict(name='Rohan', age=17)", out: "{'name': 'Rohan', 'age': 17}", desc: "dict() keyword arguments turn bare identifiers into string keys." },
    fromkeys: { expr: "dict.fromkeys(['Math', 'CS'], 0)", out: "{'Math': 0, 'CS': 0}", desc: "Great for scalar defaults like 0 or None." },
    fromkeysTrap: { expr: "d = dict.fromkeys(['A', 'B'], []); d['A'].append(99)", out: "{'A': [99], 'B': [99]}  (SHARED LIST!)", desc: "TRAP: Passing mutable [] to fromkeys shares ONE list across ALL keys!" }
  };
  const cur = modes[mode];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          ["empty", "{} Empty Trap"],
          ["dictKw", "dict(k=v)"],
          ["fromkeys", "fromkeys(..., 0)"],
          ["fromkeysTrap", "fromkeys(..., []) Trap!"]
        ].map(([k, lbl]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              mode === k ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-1.5">
        <div className="text-sky-300">&gt;&gt;&gt; {cur.expr}</div>
        <div className={mode === "fromkeysTrap" ? "text-rose-300 font-bold" : "text-emerald-300 font-bold"}>{cur.out}</div>
      </div>
      <p className="text-xs text-slate-400">{cur.desc}</p>
    </div>
  );
};

// Topic 2: Key Rules (Immutability, Uniqueness & 1 == True Trap!)
export const DictKeyRulesWidget = () => {
  const [caseIdx, setCaseIdx] = useState(0);
  const cases = [
    { label: "Valid Key (Tuple)", code: "{ (10, 20): 'Point A' }", ok: true, msg: "SUCCESS: Tuple of immutable ints is hashable!" },
    { label: "Invalid Key (List)", code: "{ [10, 20]: 'Point A' }", ok: false, msg: "TypeError: unhashable type: 'list'" },
    { label: "Duplicate Key Overwrite", code: "{'a': 10, 'b': 20, 'a': 99}", ok: true, msg: "Output: {'a': 99, 'b': 20} (First value 10 overwritten, key position stays first!)" },
    { label: "1 == True == 1.0 Trap!", code: "{1: 'Int', True: 'Bool', 1.0: 'Float'}", ok: true, msg: "Output: {1: 'Float'}! Since 1 == True == 1.0 with equal hashes, first key stays and last value wins!" }
  ];
  const cur = cases[caseIdx];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
        <Key size={16} /> Key Hashability &amp; Uniqueness Verifier
      </div>
      <div className="flex flex-wrap gap-2">
        {cases.map((c, idx) => (
          <button key={c.label} onClick={() => setCaseIdx(idx)} className={`px-3 py-1 rounded-lg text-xs font-mono border ${caseIdx === idx ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
            {c.label}
          </button>
        ))}
      </div>
      <div className={`rounded-xl p-4 border font-mono text-xs space-y-1.5 ${cur.ok ? "bg-emerald-950/25 border-emerald-500/35" : "bg-rose-950/25 border-rose-500/35"}`}>
        <div className="text-white">{cur.code}</div>
        <div className={cur.ok ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>{cur.msg}</div>
      </div>
    </div>
  );
};

// Topic 3: Rules for Dictionary Values
export const DictValueRulesWidget = () => {
  const [idx, setIdx] = useState(0);
  const examples = [
    { label: "Duplicate Values OK", code: "{'Rohan': 95, 'Asha': 95, 'Kabir': 88}", note: "Unlike keys, DIFFERENT keys can freely share identical values (95)!" },
    { label: "Mutable List Value", code: "{'CS': [95, 98], 'Math': [90, 92]}", note: "Values can be lists, nested dicts, functions, None, or tuples!" }
  ];
  const cur = examples[idx];
  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-3">
      <div className="flex gap-2">
        {examples.map((ex, i) => (
          <button key={ex.label} onClick={() => setIdx(i)} className={`px-3 py-1 rounded-lg text-xs font-semibold border ${idx === i ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
            {ex.label}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs">
        <div className="text-sky-300 font-bold">{cur.code}</div>
        <div className="text-slate-400 font-sans mt-1">{cur.note}</div>
      </div>
    </div>
  );
};

// Topic 4: Accessing D[key] vs D.get(key, default)
export const DictAccessWidget = () => {
  const sample = { CS: 96, Physics: 91, Math: 94 };
  const [queryKey, setQueryKey] = useState("English");

  const exists = Object.prototype.hasOwnProperty.call(sample, queryKey);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
          <Search size={16} /> Compare Subscript D[key] vs Safe D.get(key, default)
        </div>
        <div className="flex gap-1.5">
          {["CS", "Physics", "English"].map((k) => (
            <button key={k} onClick={() => setQueryKey(k)} className={`px-2.5 py-1 rounded text-xs font-mono border ${queryKey === k ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
              &apos;{k}&apos;
            </button>
          ))}
        </div>
      </div>
      <div className="text-xs font-mono text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
        D = {`{'CS': 96, 'Physics': 91, 'Math': 94}`}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className={`p-3.5 rounded-xl border ${exists ? "bg-emerald-950/25 border-emerald-500/35" : "bg-rose-950/30 border-rose-500/40"}`}>
          <div className="text-slate-400">D[{JSON.stringify(queryKey)}]</div>
          <div className={`font-bold text-sm mt-1 ${exists ? "text-emerald-300" : "text-rose-300"}`}>
            {exists ? sample[queryKey] : `KeyError: ${JSON.stringify(queryKey)}`}
          </div>
        </div>
        <div className="bg-emerald-950/25 border border-emerald-500/35 p-3.5 rounded-xl">
          <div className="text-slate-400">D.get({JSON.stringify(queryKey)}, &quot;Absent&quot;)</div>
          <div className="text-emerald-300 font-bold text-sm mt-1">
            {exists ? sample[queryKey] : '"Absent"  (Default returned if no arg -> None)'}
          </div>
        </div>
      </div>
    </div>
  );
};

// Topic 5: Dictionary Mutability & Bulk Update Sandbox
export const DictMutabilityWidget = () => {
  const [dict, setDict] = useState({ CS: 90, Math: 85 });
  const [msg, setMsg] = useState("Initial D = {'CS': 90, 'Math': 85}");

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
        <Edit3 size={16} /> In-Place Add, Overwrite &amp; update() Simulator
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => { setDict({ ...dict, Physics: 88 }); setMsg("D['Physics'] = 88 -> Added NEW key-value pair!"); }} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold">D[&apos;Physics&apos;] = 88</button>
        <button onClick={() => { setDict({ ...dict, CS: 99 }); setMsg("D['CS'] = 99 -> Overwrote EXISTING value for 'CS'!"); }} className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">D[&apos;CS&apos;] = 99</button>
        <button onClick={() => { setDict({ ...dict, Math: 92, English: 89 }); setMsg("D.update({'Math': 92, 'English': 89}) -> Updated Math & added English!"); }} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">D.update(...)</button>
        <button onClick={() => { setDict({ CS: 90, Math: 85 }); setMsg("Reset D"); }} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">Reset</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">{JSON.stringify(dict).replace(/"/g, "'")}</div>
        <div className="text-sky-300">{msg}</div>
      </div>
    </div>
  );
};

// Topic 6: Removing Items Sandbox (del, pop, popitem LIFO, clear)
export const DictRemovingWidget = () => {
  const [entries, setEntries] = useState([["A", 10], ["B", 20], ["C", 30]]);
  const [log, setLog] = useState("Ready: D = {'A': 10, 'B': 20, 'C': 30}");

  const doPopA = () => {
    const idx = entries.findIndex(([k]) => k === "A");
    if (idx === -1) return setLog("KeyError: 'A' (use D.pop('A', None) to avoid crash!)");
    const val = entries[idx][1];
    setEntries(entries.filter(([k]) => k !== "A"));
    setLog(`D.pop('A') deleted 'A' and returned value ${val}`);
  };
  const doPopItem = () => {
    if (!entries.length) return setLog("KeyError: 'popitem(): dictionary is empty'");
    const last = entries[entries.length - 1];
    setEntries(entries.slice(0, -1));
    setLog(`D.popitem() removed LAST inserted pair & returned tuple ('${last[0]}', ${last[1]})`);
  };
  const doDelB = () => {
    const idx = entries.findIndex(([k]) => k === "B");
    if (idx === -1) return setLog("KeyError: 'B' missing for del D['B']");
    setEntries(entries.filter(([k]) => k !== "B"));
    setLog("del D['B'] removed 'B' cleanly (no return value)");
  };

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-rose-300 text-sm font-semibold">
        <Trash2 size={16} /> Deletion Comparison: pop(), popitem() LIFO, del &amp; clear()
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={doPopA} className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">D.pop(&apos;A&apos;)</button>
        <button onClick={doPopItem} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold">D.popitem()</button>
        <button onClick={doDelB} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-bold">del D[&apos;B&apos;]</button>
        <button onClick={() => { setEntries([]); setLog("D.clear() emptied dictionary -> {}"); }} className="px-3 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-mono font-bold">D.clear()</button>
        <button onClick={() => { setEntries([["A", 10], ["B", 20], ["C", 30]]); setLog("Reset D"); }} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">Reset</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-1">
        <div className="text-white text-sm font-bold">
          {`{${entries.map(([k, v]) => `'${k}': ${v}`).join(", ")}}`}
        </div>
        <div className="text-emerald-300">{log}</div>
      </div>
    </div>
  );
};

// Topic 7: Membership Testing (Keys ONLY!)
export const DictMembershipWidget = () => {
  const [probe, setProbe] = useState("95");
  const sample = { Ananya: 95, Rohan: 89 };
  const inKeys = Object.prototype.hasOwnProperty.call(sample, probe);
  const inValues = Object.values(sample).map(String).includes(probe);

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
          <CheckSquare size={16} /> Membership Trap: `in D` Checks KEYS Only, NEVER Values!
        </div>
        <div className="flex gap-1.5">
          {["Ananya", "95", "89"].map((p) => (
            <button key={p} onClick={() => setProbe(p)} className={`px-2.5 py-1 rounded text-xs font-mono border ${probe === p ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
              {isNaN(Number(p)) ? `'${p}'` : p}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 font-mono text-xs space-y-1.5">
        <div className="text-slate-400">D = {`{'Ananya': 95, 'Rohan': 89}`}</div>
        <div>
          <span className="text-sky-300">{isNaN(Number(probe)) ? `'${probe}'` : probe} in D</span> =&gt;{" "}
          <span className={inKeys ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>{inKeys ? "True (matched key)" : "False (NOT a key!)"}</span>
        </div>
        <div>
          <span className="text-sky-300">{isNaN(Number(probe)) ? `'${probe}'` : probe} in D.values()</span> =&gt;{" "}
          <span className={inValues ? "text-emerald-300 font-bold" : "text-slate-400 font-bold"}>{inValues ? "True (matched value)" : "False"}</span>
        </div>
      </div>
    </div>
  );
};

// Topic 8: Dictionary Methods & setdefault() Explorer
export const DictMethodsWidget = () => {
  const [tab, setTab] = useState("views");
  const data = {
    views: {
      title: "Dynamic View Objects (keys, values, items)",
      lines: [
        "D = {'a': 1, 'b': 2}",
        "k = D.keys()    # dict_keys(['a', 'b'])",
        "D['c'] = 3      # Dynamic! 'c' IMMEDIATELY appears inside k!",
        "list(D.items()) # [('a', 1), ('b', 2), ('c', 3)]"
      ]
    },
    setdefault: {
      title: "setdefault(key, default) vs get(key, default)",
      lines: [
        "D = {'CS': 95}",
        "D.get('Math', 0)        # Returns 0, DOES NOT add 'Math' to D",
        "D.setdefault('Math', 0) # Returns 0 AND INSERTS 'Math': 0 into D!",
        "D.setdefault('CS', 0)   # 'CS' exists -> returns 95 (unchanged!)"
      ]
    }
  };
  const cur = data[tab];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setTab("views")} className={`px-3 py-1 rounded-lg text-xs font-semibold border ${tab === "views" ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>Dynamic Views</button>
        <button onClick={() => setTab("setdefault")} className={`px-3 py-1 rounded-lg text-xs font-semibold border ${tab === "setdefault" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>get() vs setdefault()</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-1.5">
        <div className="text-amber-300 font-sans font-semibold mb-1">{cur.title}</div>
        {cur.lines.map((l, i) => <div key={i} className="text-slate-200">{l}</div>)}
      </div>
    </div>
  );
};

// Topic 9: Built-in Functions on Dicts (Act on KEYS!)
export const DictBuiltinsWidget = () => {
  const [reverse, setReverse] = useState(false);
  const d = { c: 10, a: 90, b: 50 };
  const keysSorted = Object.keys(d).sort((x, y) => (reverse ? y.localeCompare(x) : x.localeCompare(y)));

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-sky-300 flex items-center gap-2"><SortAsc size={16} /> Built-ins Operate on KEYS by Default!</span>
        <button onClick={() => setReverse((r) => !r)} className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-mono font-bold">
          sorted(D, reverse={reverse ? "True" : "False"})
        </button>
      </div>
      <div className="text-xs font-mono text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
        D = {`{'c': 10, 'a': 90, 'b': 50}`}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono text-xs">
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">len(D)</div><div className="text-white font-bold">3 pairs</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">min(D)</div><div className="text-emerald-300 font-bold">&apos;a&apos; (key!)</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">max(D)</div><div className="text-amber-300 font-bold">&apos;c&apos; (key!)</div></div>
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800"><div className="text-slate-400">sorted(D)</div><div className="text-sky-300 font-bold">[{keysSorted.map((k) => `'${k}'`).join(", ")}]</div></div>
      </div>
    </div>
  );
};

// Topic 10: Iterating Through Dictionaries
export const DictIterationWidget = () => {
  const [mode, setMode] = useState("items");
  const d = { Ananya: 96, Rohan: 88, Kabir: 92 };
  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
        <Repeat size={16} /> Dictionary Iteration Patterns
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          ["keys", "for k in D:"],
          ["values", "for v in D.values():"],
          ["items", "for k, v in D.items():"]
        ].map(([k, lbl]) => (
          <button key={k} onClick={() => setMode(k)} className={`px-3 py-1 rounded-lg text-xs font-mono border ${mode === k ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
            {lbl}
          </button>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-xs space-y-1">
        {mode === "keys" && Object.keys(d).map((k) => <div key={k} className="text-emerald-300">{k} -&gt; D[k] = {d[k]}</div>)}
        {mode === "values" && Object.values(d).map((v, i) => <div key={i} className="text-amber-300">val = {v}</div>)}
        {mode === "items" && Object.entries(d).map(([k, v]) => <div key={k} className="text-sky-300">k=&apos;{k}&apos;, v={v}</div>)}
      </div>
    </div>
  );
};

// Topic 11: Live Character Frequency Counter Simulator
export const DictFreqWidget = () => {
  const [text, setText] = useState("MISSISSIPPI");
  const freq = {};
  for (const ch of text) {
    if (ch !== " ") freq[ch] = (freq[ch] || 0) + 1;
  }

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
          <BarChart3 size={16} /> Live Character Frequency Histogram (freq.get(ch, 0) + 1)
        </div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white w-44"
        />
      </div>
      <div className="flex flex-wrap gap-2 font-mono text-xs">
        {Object.entries(freq).map(([ch, cnt]) => (
          <div key={ch} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-center">
            <div className="text-sky-300 font-bold">&apos;{ch}&apos;</div>
            <div className="text-emerald-300 font-bold mt-0.5">{cnt}x</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Topic 12: Nested Dictionary Record Explorer
export const NestedDictWidget = () => {
  const [roll, setRoll] = useState("101");
  const db = {
    "101": { name: "Ananya", cls: "XI-A", marks: { CS: 96, Math: 94 } },
    "102": { name: "Rohan", cls: "XI-B", marks: { CS: 91, Math: 88 } }
  };
  const rec = db[roll];

  return (
    <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
          <Layers size={16} /> Nested Dictionary Record Browser: students[roll][&apos;marks&apos;][&apos;CS&apos;]
        </div>
        <div className="flex gap-2">
          {["101", "102"].map((r) => (
            <button key={r} onClick={() => setRoll(r)} className={`px-3 py-1 rounded-lg text-xs font-mono border ${roll === r ? "bg-sky-500/20 border-sky-400 text-sky-200" : "bg-slate-900 border-slate-700 text-slate-400"}`}>
              Roll {r}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-1">
        <div className="text-amber-300">students[{roll}][&apos;name&apos;] =&gt; &apos;{rec.name}&apos; (Class {rec.cls})</div>
        <div className="text-emerald-300">students[{roll}][&apos;marks&apos;][&apos;CS&apos;] =&gt; {rec.marks.CS}</div>
        <div className="text-sky-300">students[{roll}][&apos;marks&apos;][&apos;Math&apos;] =&gt; {rec.marks.Math}</div>
      </div>
    </div>
  );
};

export const DICT_WIDGET_BY_INDEX = {
  0: DictConceptWidget,
  1: DictCreationWidget,
  2: DictKeyRulesWidget,
  3: DictValueRulesWidget,
  4: DictAccessWidget,
  5: DictMutabilityWidget,
  6: DictRemovingWidget,
  7: DictMembershipWidget,
  8: DictMethodsWidget,
  9: DictBuiltinsWidget,
  10: DictIterationWidget,
  11: DictFreqWidget,
  12: NestedDictWidget,
};
