import React from "react";
import { Edit3, AlertTriangle, CheckCircle2, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import FilePointerSimulator from "./FilePointerSimulator";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import pythonCode from "./topic3_files/dynamic_rplus_edit.py?raw";

export default function Topic3() {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-slate-950 via-amber-950/35 to-slate-950 border border-amber-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 3
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            Dynamic Read &amp; Write Modes (<code>r+</code>, <code>w+</code>, <code>a+</code>) &amp; <code>flush()</code>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            Want to update marks inside a file without deleting everything? Understand the crucial cursor &amp; truncation rules of <code>r+</code>, <code>w+</code>, and <code>a+</code> with easy examples.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto bg-slate-950/80 border border-slate-800 rounded-2xl p-5">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-300 uppercase">
                <th className="py-2.5 px-3">Mode</th>
                <th className="py-2.5 px-3">Initial Pointer</th>
                <th className="py-2.5 px-3">Erases Old Data?</th>
                <th className="py-2.5 px-3">If File Missing?</th>
                <th className="py-2.5 px-3">Best Real-World Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr>
                <td className="py-2.5 px-3 font-mono font-bold text-emerald-300">&apos;r+&apos;</td>
                <td className="py-2.5 px-3 font-mono">0 (Start)</td>
                <td className="py-2.5 px-3 text-emerald-300">No (Preserved)</td>
                <td className="py-2.5 px-3 text-rose-300">FileNotFoundError</td>
                <td className="py-2.5 px-3">Read + overwrite specific bytes using <code>seek()</code></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-mono font-bold text-amber-300">&apos;w+&apos;</td>
                <td className="py-2.5 px-3 font-mono">0 (Start)</td>
                <td className="py-2.5 px-3 text-rose-300">Yes (Truncates!)</td>
                <td className="py-2.5 px-3 text-emerald-300">Creates new file</td>
                <td className="py-2.5 px-3">Write fresh report, then <code>seek(0)</code> to read it back</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-mono font-bold text-sky-300">&apos;a+&apos;</td>
                <td className="py-2.5 px-3 font-mono">EOF (End)</td>
                <td className="py-2.5 px-3 text-emerald-300">No (Preserved)</td>
                <td className="py-2.5 px-3 text-emerald-300">Creates new file</td>
                <td className="py-2.5 px-3">Append logs safely; use <code>seek(0)</code> before reading!</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Try r+ edit live! */}
        <div className="space-y-2">
          <div className="text-xs text-slate-400">
            Try this exercise in the live simulator below: Click <strong className="text-white"><code>f.readline()</code></strong> once (moves pointer to <code>MARKS=75</code>), notice <strong className="text-white"><code>f.tell()</code></strong>, then click <strong className="text-amber-300"><code>f.write(&quot;MARKS=95&quot;)</code></strong> after typing <code>MARKS=95</code>!
          </div>
          <FilePointerSimulator initialPreset="score" defaultMode="r+" />
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-amber-400" /> Dynamic Score Updater Example (<code>r+</code> + <code>flush()</code>)
          </h3>
          <PythonFileLoader fileModule={pythonCode} title="dynamic_rplus_edit.py" highlightLines={[6, 8, 12, 13, 14]} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <AlertTriangle size={16} /> Beware of <code>a+</code> Writing Trap!
            </h3>
            <p>Even if you call <code>f.seek(0)</code> in <code>&apos;a+&apos;</code> mode, calling <code>f.write(&quot;abc&quot;)</code> ALWAYS appends to the <strong>End of File</strong>! Switch to <code>&apos;r+&apos;</code> if you actually want to overwrite earlier positions.</p>
          </div>
          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={16} /> What does <code>f.flush()</code> do?
            </h3>
            <p>Python buffers small writes in RAM for speed. Calling <code>f.flush()</code> pushes pending writes onto the physical disk immediately — great for critical log files and live monitors.</p>
          </div>
        </div>

        <FAQTemplate title="r+ / w+ / a+ Modes & flush() – Practice Quiz" questions={questions} />
        <PlainTextPrint content={noteText} title="Dynamic Read/Write Modes Revision Note" downloadFileName="topic3_dynamic_modes.txt" />
        <Teacher note="To remember 'r+' vs 'w+': 'w' wipes the slate clean; 'r' respects existing records! Always save pos = f.tell() before reading a line you want to edit later. — Sukanta Hui" />
      </div>
    </div>
  );
}
