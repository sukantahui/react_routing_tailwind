import React from "react";
import { Navigation, AlertTriangle, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import FilePointerSimulator from "./FilePointerSimulator";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import pythonCode from "./topic2_files/seek_whence_examples.py?raw";

export default function Topic2() {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border border-emerald-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 2
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            <code>f.seek(offset, whence)</code> Made Easy — All 3 Reference Modes (0, 1, 2)
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            <code>seek(offset, whence=0)</code> moves the cursor <code>offset</code> bytes starting from one of three anchor points: <strong>0 (Start)</strong>, <strong>1 (Current)</strong>, or <strong>2 (End)</strong>.
          </p>
        </div>

        {/* 3 Whence Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono font-bold">
              whence = 0 (Start)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Counts from <strong>byte 0 (beginning)</strong>. Default if omitted: <code>f.seek(5)</code> equals <code>f.seek(5, 0)</code>. Works in both Text &amp; Binary mode!
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg font-mono text-amber-200">
              f.seek(0)    # Start (byte 0)<br />
              f.seek(6, 0) # Jump to byte 6
            </div>
          </div>

          <div className="bg-slate-950/80 border border-sky-500/30 rounded-2xl p-5 space-y-2">
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono font-bold">
              whence = 1 (Current)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Counts relative to <strong>current pointer</strong>. Supports <code>+</code> (skip ahead) and <code>-</code> (step back). Requires <strong>binary mode</strong> (<code>&apos;rb&apos;</code>).
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg font-mono text-sky-200">
              f.seek(4, 1)  # +4 bytes ahead<br />
              f.seek(-2, 1) # -2 bytes back
            </div>
          </div>

          <div className="bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono font-bold">
              whence = 2 (End / EOF)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Counts from <strong>End of File</strong> (usually negative offset like <code>-4</code>). Nonzero offsets require <strong>binary mode</strong> (<code>&apos;rb&apos;</code>).
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg font-mono text-emerald-200">
              f.seek(0, 2)  # Jump to EOF<br />
              f.seek(-4, 2) # Last 4 bytes (rb)
            </div>
          </div>
        </div>

        {/* Try binary seek in live simulator */}
        <FilePointerSimulator initialPreset="hello" defaultMode="rb+" />

        <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-2 text-xs text-slate-300">
          <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
            <AlertTriangle size={16} /> Most Tested CBSE Pitfall: Text Mode Seek Restriction!
          </h3>
          <p>
            Try clicking <code>&apos;r+&apos;</code> in the simulator above and running <code>f.seek(-3, 2)</code>. Python raises <code>io.UnsupportedOperation</code>! In Python 3 text mode, <strong>only <code>whence = 0</code> (or <code>seek(0, 2)</code>)</strong> is allowed. Switch to <code>&apos;rb+&apos;</code> (Binary mode) whenever you need relative or backward seeking!
          </p>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-emerald-400" /> Hands-On Python Example (Modes 0, 1, 2)
          </h3>
          <PythonFileLoader fileModule={pythonCode} title="seek_whence_examples.py" highlightLines={[7, 11, 14, 18]} />
        </div>

        <FAQTemplate title="seek(offset, whence) – Quick Quiz" questions={questions} />
        <PlainTextPrint content={noteText} title="seek(offset, whence) Revision Note" downloadFileName="topic2_seek_whence.txt" />
        <Teacher note="Remember this tiny formula: 0 = Start, 1 = Current, 2 = End. For 1 and 2 with non-zero offsets, always open the file in binary mode ('rb' or 'rb+')! — Sukanta Hui" />
      </div>
    </div>
  );
}
