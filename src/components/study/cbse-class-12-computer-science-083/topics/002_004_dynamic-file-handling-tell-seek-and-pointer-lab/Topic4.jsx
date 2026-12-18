import React from "react";
import { Database, AlertTriangle, CheckCircle2, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import pythonCode from "./topic4_files/binary_pickle_dynamic_update.py?raw";

export default function Topic4() {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-slate-950 via-purple-950/40 to-slate-950 border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 4
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            Dynamic Binary Updates: Combining <code>pickle</code> + <code>tell()</code> + <code>seek()</code>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            One of the highest-weightage CBSE Class XII CS (083) coding patterns: updating a student&apos;s marks directly inside a binary <code>.dat</code> file using <code>&apos;rb+&apos;</code>, <code>tell()</code>, and <code>seek()</code>!
          </p>
        </div>

        {/* 4-Step Visual Workflow SVG */}
        <div className="bg-slate-950/80 border border-purple-500/25 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-purple-300 flex items-center gap-2">
            <Database size={16} /> The 4-Step In-Place Update Flow (Why Bookmark BEFORE Reading!)
          </h3>
          <svg viewBox="0 0 780 130" className="w-full h-auto max-h-40">
            {[
              { x: 15, title: "1. Save Start Pos", code: "pos = f.tell()", sub: "Before load() moves cursor!", color: "#0284c7" },
              { x: 205, title: "2. Load Record", code: "rec = pickle.load(f)", sub: "Pointer jumps to NEXT record", color: "#7c3aed" },
              { x: 395, title: "3. Check & Rewind", code: "f.seek(pos)", sub: "Jump back to start of rec!", color: "#d97706" },
              { x: 585, title: "4. Overwrite Safely", code: "pickle.dump(rec, f)", sub: "Writes exact updated record", color: "#059669" },
            ].map((b, idx) => (
              <g key={idx}>
                <rect x={b.x} y="16" width="175" height="96" rx="12" fill="#0f172a" stroke={b.color} strokeWidth="1.5" />
                <text x={b.x + 12} y="38" fill="#f8fafc" fontSize="11.5" fontWeight="bold">{b.title}</text>
                <text x={b.x + 12} y="64" fill="#7dd3fc" fontSize="11" fontFamily="monospace" fontWeight="bold">{b.code}</text>
                <text x={b.x + 12} y="90" fill="#94a3b8" fontSize="9.5">{b.sub}</text>
                {idx < 3 && (
                  <line x1={b.x + 175} y1="64" x2={b.x + 190} y2="64" stroke="#64748b" strokeWidth="2" markerEnd="url(#arr)" />
                )}
              </g>
            ))}
          </svg>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-purple-400" /> Complete CBSE 5-Mark Binary Update Solution
          </h3>
          <PythonFileLoader
            fileModule={pythonCode}
            title="binary_pickle_dynamic_update.py"
            highlightLines={[15, 16, 17, 19, 20]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <AlertTriangle size={16} /> Crucial Caution on Size Change
            </h3>
            <p>
              In-place overwrite with <code>seek(pos)</code> works cleanly when updating fixed-size integers (like <code>marks: 74 → 94</code>). If a name changes from <code>&quot;Ali&quot;</code> to <code>&quot;Alexandria&quot;</code>, extra bytes spill into the next pickled object! Use a temporary file copy when record byte lengths grow.
            </p>
          </div>
          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={16} /> Always Catch <code>EOFError</code>
            </h3>
            <p>
              Always wrap your <code>while True:</code> loop with <code>try: ... except EOFError:</code> so Python exits gracefully after inspecting the last record in the file.
            </p>
          </div>
        </div>

        <FAQTemplate title="Binary seek/tell Updates – Practice Quiz" questions={questions} />
        <PlainTextPrint content={noteText} title="Dynamic Binary Updates Revision Note" downloadFileName="topic4_binary_seek_tell.txt" />
        <Teacher note="Memorize these 3 lines for Board Exams: pos = f.tell() BEFORE pickle.load(f), then f.seek(pos) BEFORE pickle.dump(rec, f)! Examiners specifically look for that exact sequence. — Sukanta Hui" />
      </div>
    </div>
  );
}
