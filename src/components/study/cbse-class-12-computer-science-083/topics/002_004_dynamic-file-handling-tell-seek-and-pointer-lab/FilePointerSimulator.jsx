import React, { useState } from "react";
import { Compass, Navigation, RotateCcw, Play, AlertCircle, Edit3 } from "lucide-react";

const PRESETS = {
  hello: {
    label: "HELLO PYTHON",
    content: "HELLO PYTHON",
  },
  score: {
    label: "MARKS=75",
    content: "NAME=RIYA\nMARKS=75",
  },
  abc: {
    label: "0123456789ABCDEF",
    content: "0123456789ABCDEF",
  },
};

/**
 * Interactive Byte-Tape Simulator illustrating Python tell(), seek(), read(), readline(), and write().
 */
export default function FilePointerSimulator({ initialPreset = "hello", defaultMode = "r+" }) {
  const [content, setContent] = useState(PRESETS[initialPreset]?.content || "HELLO PYTHON");
  const [cursor, setCursor] = useState(0);
  const [mode, setMode] = useState(defaultMode); // "r" | "r+" | "rb+" | "a+"
  const [customReadN, setCustomReadN] = useState(3);
  const [seekOffset, setSeekOffset] = useState(0);
  const [seekWhence, setSeekWhence] = useState(0);
  const [writeText, setWriteText] = useState("JAVA");
  const [logs, setLogs] = useState([
    {
      cmd: `f = open("demo.txt", "${defaultMode}")`,
      output: defaultMode === "a+" ? `Pointer starts at EOF (${(PRESETS[initialPreset]?.content || "HELLO PYTHON").length})` : "Pointer starts at byte 0",
      type: "info",
    },
  ]);

  const appendLog = (cmd, output, type = "ok") => {
    setLogs((prev) => [{ cmd, output, type }, ...prev.slice(0, 7)]);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    const startPos = newMode === "a+" ? content.length : 0;
    setCursor(startPos);
    appendLog(`f = open("demo.txt", "${newMode}")`, `Opened in '${newMode}' mode → f.tell() = ${startPos}`, "info");
  };

  const loadPreset = (key) => {
    const txt = PRESETS[key].content;
    setContent(txt);
    const pos = mode === "a+" ? txt.length : 0;
    setCursor(pos);
    setLogs([
      {
        cmd: `f = open("${key}.txt", "${mode}")  # Content: ${JSON.stringify(txt)}`,
        output: `Reset tape (${txt.length} bytes). Current pointer = ${pos}`,
        type: "info",
      },
    ]);
  };

  const handleTell = () => {
    appendLog("print(f.tell())", `${cursor}`, "ok");
  };

  const handleRead = (n) => {
    const count = Math.max(1, Number(n) || 1);
    const slice = content.slice(cursor, cursor + count);
    const nextPos = Math.min(content.length, cursor + count);
    setCursor(nextPos);
    appendLog(
      `print(f.read(${count}))`,
      slice ? `Returns ${JSON.stringify(slice)}  |  Pointer moved ${cursor} → ${nextPos}` : `Returns "" (EOF reached at ${nextPos})`,
      "ok"
    );
  };

  const handleReadLine = () => {
    if (cursor >= content.length) {
      appendLog("print(f.readline())", `Returns "" (Already at EOF ${cursor})`, "warn");
      return;
    }
    const nlIdx = content.indexOf("\n", cursor);
    const end = nlIdx === -1 ? content.length : nlIdx + 1;
    const line = content.slice(cursor, end);
    setCursor(end);
    appendLog(`print(f.readline())`, `Returns ${JSON.stringify(line)}  |  Pointer moved ${cursor} → ${end}`, "ok");
  };

  const handleSeek = (off = seekOffset, wh = seekWhence) => {
    const offset = Number(off) || 0;
    const whence = Number(wh);
    const isBinary = mode === "rb+";

    if (!isBinary && whence !== 0 && !(whence === 2 && offset === 0)) {
      appendLog(
        `f.seek(${offset}, ${whence})`,
        `io.UnsupportedOperation: can't do nonzero end/cur-relative seeks in text mode ('${mode}'). Switch to 'rb+'!`,
        "err"
      );
      return;
    }

    let target = 0;
    if (whence === 0) target = offset;
    else if (whence === 1) target = cursor + offset;
    else if (whence === 2) target = content.length + offset;

    if (target < 0) {
      appendLog(`f.seek(${offset}, ${whence})`, `OSError: Negative seek position (${target}) is invalid!`, "err");
      return;
    }

    const clamped = Math.min(content.length, target);
    setCursor(clamped);
    appendLog(`f.seek(${offset}, ${whence})`, `Pointer jumped to byte ${clamped} (whence=${whence})`, "ok");
  };

  const handleWrite = () => {
    if (mode === "r") {
      appendLog(`f.write("${writeText}")`, `io.UnsupportedOperation: not writable in 'r' mode. Switch to 'r+' or 'a+'!`, "err");
      return;
    }
    if (!writeText) return;
    const writeAt = mode === "a+" ? content.length : cursor;
    const before = content.slice(0, writeAt);
    const after = content.slice(writeAt + writeText.length);
    const updated = before + writeText + after;
    const nextPos = writeAt + writeText.length;
    setContent(updated);
    setCursor(nextPos);
    appendLog(
      `f.write("${writeText}")`,
      mode === "a+"
        ? `In 'a+' mode Python always writes at EOF (${writeAt}) → Pointer now ${nextPos}`
        : `Wrote ${writeText.length} bytes at offset ${writeAt} → Pointer moved ${writeAt} → ${nextPos}`,
      "ok"
    );
  };

  return (
    <div className="bg-slate-950/90 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
      {/* Header & Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
            Interactive Lab · Live File Cursor Tape
          </span>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 mt-0.5">
            <Compass size={18} className="text-cyan-400" /> Try <code className="text-sky-300">tell()</code> &amp; <code className="text-emerald-300">seek()</code> Live
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-xl p-1 text-xs">
            {["r", "r+", "rb+", "a+"].map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`px-2.5 py-1 rounded-lg font-mono font-semibold transition cursor-pointer ${
                  mode === m ? "bg-sky-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                &apos;{m}&apos;
              </button>
            ))}
          </div>

          <select
            value=""
            onChange={(e) => e.target.value && loadPreset(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-xl px-2.5 py-1.5 cursor-pointer"
          >
            <option value="" disabled>Load Sample Text...</option>
            {Object.entries(PRESETS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => loadPreset(initialPreset)}
            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
            title="Reset File Tape"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Live Byte Tape */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Each box = <strong className="text-slate-200">1 byte</strong> (0-indexed). Highlighted arrow = current <code className="text-cyan-300">f.tell()</code> position.
          </span>
          <span className="font-mono text-cyan-300 font-bold bg-cyan-950/50 border border-cyan-500/30 px-2.5 py-0.5 rounded-lg">
            f.tell() == {cursor} / {content.length}
          </span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="inline-flex items-stretch gap-1 min-w-full bg-slate-900/90 p-3 rounded-xl border border-slate-800">
            {content.split("").map((ch, idx) => {
              const isHere = cursor === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSeek(idx, 0)}
                  title={`Click to run f.seek(${idx}, 0)`}
                  className={`relative min-w-[36px] h-14 rounded-lg border flex flex-col items-center justify-center transition cursor-pointer ${
                    isHere
                      ? "bg-sky-500/20 border-sky-400 ring-2 ring-sky-400/50 text-white"
                      : idx < cursor
                      ? "bg-slate-800/80 border-slate-700 text-slate-400"
                      : "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600"
                  }`}
                >
                  {isHere && (
                    <span className="text-[9px] font-bold text-amber-300 uppercase tracking-tighter leading-none mb-0.5">
                      PTR
                    </span>
                  )}
                  <span className="font-mono font-bold text-sm">
                    {ch === "\n" ? "\\n" : ch === " " ? "␣" : ch}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{idx}</span>
                </button>
              );
            })}

            {/* EOF Slot */}
            <button
              onClick={() => handleSeek(0, 2)}
              title={`Click to run f.seek(0, 2) (EOF = ${content.length})`}
              className={`min-w-[44px] h-14 rounded-lg border border-dashed flex flex-col items-center justify-center transition cursor-pointer ${
                cursor === content.length
                  ? "bg-emerald-500/20 border-emerald-400 ring-2 ring-emerald-400/40 text-emerald-200"
                  : "bg-slate-950/60 border-slate-700 text-slate-500 hover:border-slate-500"
              }`}
            >
              {cursor === content.length && (
                <span className="text-[9px] font-bold text-amber-300 uppercase leading-none mb-0.5">PTR</span>
              )}
              <span className="font-mono text-[11px] font-bold">EOF</span>
              <span className="text-[10px] font-mono">{content.length}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Action Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
        {/* Read Controls */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="font-semibold text-sky-300 flex items-center gap-1.5">
            <Play size={13} /> Read &amp; Inspect
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={20}
              value={customReadN}
              onChange={(e) => setCustomReadN(e.target.value)}
              className="w-14 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono"
            />
            <button
              onClick={() => handleRead(customReadN)}
              className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-mono font-semibold cursor-pointer"
            >
              f.read({customReadN})
            </button>
            <button
              onClick={handleReadLine}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-semibold cursor-pointer"
            >
              f.readline()
            </button>
            <button
              onClick={handleTell}
              className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-semibold cursor-pointer"
            >
              f.tell()
            </button>
          </div>
        </div>

        {/* Seek Controls */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
            <Navigation size={13} /> Jump Cursor: <code>seek(offset, whence)</code>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              type="number"
              value={seekOffset}
              onChange={(e) => setSeekOffset(e.target.value)}
              className="w-14 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono"
              title="offset"
            />
            <select
              value={seekWhence}
              onChange={(e) => setSeekWhence(Number(e.target.value))}
              className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono"
            >
              <option value={0}>0 (Start)</option>
              <option value={1}>1 (Current)</option>
              <option value={2}>2 (End)</option>
            </select>
            <button
              onClick={() => handleSeek(seekOffset, seekWhence)}
              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-semibold cursor-pointer"
            >
              f.seek({seekOffset}, {seekWhence})
            </button>
          </div>
        </div>

        {/* Dynamic Write Controls */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-2">
          <div className="font-semibold text-amber-300 flex items-center gap-1.5">
            <Edit3 size={13} /> Dynamic Overwrite: <code>f.write(...)</code>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              type="text"
              maxLength={12}
              value={writeText}
              onChange={(e) => setWriteText(e.target.value)}
              className="w-24 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono"
            />
            <button
              onClick={handleWrite}
              className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-mono font-semibold cursor-pointer"
            >
              f.write(&quot;{writeText}&quot;)
            </button>
          </div>
        </div>
      </div>

      {/* Live Execution Log */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-1.5 font-mono text-xs">
        <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
          Python Live Execution Trace
        </div>
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={`flex flex-wrap items-start justify-between gap-2 px-2.5 py-1 rounded-lg border ${
              entry.type === "err"
                ? "bg-rose-950/30 border-rose-500/30 text-rose-300"
                : entry.type === "warn"
                ? "bg-amber-950/30 border-amber-500/30 text-amber-200"
                : "bg-slate-950/80 border-slate-800/80 text-slate-200"
            }`}
          >
            <span className="text-sky-300 font-semibold">{entry.cmd}</span>
            <span className={entry.type === "err" ? "text-rose-300 flex items-center gap-1" : "text-emerald-300"}>
              {entry.type === "err" && <AlertCircle size={12} />}
              {entry.output}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
