import React from "react";
import { Compass, Bookmark, AlertTriangle, CheckCircle2, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import FilePointerSimulator from "./FilePointerSimulator";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import pythonCode from "./topic0_files/easy_pointer_intro.py?raw";

export default function Topic0() {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* 1. Header */}
        <div className="bg-gradient-to-r from-slate-950 via-sky-950/40 to-slate-950 border border-sky-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 0
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            What is Dynamic File Handling? (The Bookmark Analogy + Live Simulator)
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            Learn how Python tracks its exact reading/writing position inside any file using an invisible cursor called the <strong>File Pointer</strong>, and how <code>tell()</code> and <code>seek()</code> let you jump anywhere dynamically in milliseconds!
          </p>
        </div>

        {/* 2. Super Easy Everyday Analogy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950/80 border border-emerald-500/25 rounded-2xl p-5 space-y-3">
            <h2 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
              <Bookmark size={18} /> Think of a Book + Bookmark!
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Imagine reading a 100-page book. When you stop at page 12, you put a <strong>bookmark</strong> there. Tomorrow, you open straight to page 12 — you don&apos;t re-read pages 1 to 11!
            </p>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li>• <strong className="text-white"><code>f.tell()</code></strong> = Asking: <em>&ldquo;Which byte/page is my bookmark on right now?&rdquo;</em></li>
              <li>• <strong className="text-white"><code>f.seek(pos)</code></strong> = Moving the bookmark straight to byte <code>pos</code> without reading what&apos;s in between!</li>
            </ul>
          </div>

          <div className="bg-slate-950/80 border border-sky-500/25 rounded-2xl p-5 space-y-3">
            <h2 className="text-lg font-bold text-sky-300 flex items-center gap-2">
              <Compass size={18} /> Static vs Dynamic Access
            </h2>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <strong className="text-amber-300">Sequential (Static):</strong> Reads from byte <code>0</code> to end, one line at a time. You can&apos;t jump directly to the middle or update one line easily.
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <strong className="text-emerald-300">Dynamic (Random Access):</strong> Inspects current cursor via <code>tell()</code>, jumps with <code>seek()</code>, re-reads, or overwrites exact fields instantly!
              </div>
            </div>
          </div>
        </div>

        {/* 3. Animated Tape SVG */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-200 mb-3">
            Visualizing How a File Looks in Memory (0-Indexed Byte Tape)
          </h3>
          <svg viewBox="0 0 760 120" className="w-full h-auto max-h-36">
            {"HELLO PYTHON".split("").map((ch, idx) => {
              const x = 20 + idx * 58;
              const isFocus = idx === 5;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y="38"
                    width="50"
                    height="44"
                    rx="8"
                    fill={isFocus ? "#0369a1" : "#0f172a"}
                    stroke={isFocus ? "#38bdf8" : "#334155"}
                    strokeWidth={isFocus ? "2" : "1"}
                  />
                  <text x={x + 25} y="64" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="bold" fontFamily="monospace">
                    {ch === " " ? "␣" : ch}
                  </text>
                  <text x={x + 25} y="100" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
                    {idx}
                  </text>
                </g>
              );
            })}
            <g>
              <text x="335" y="18" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="bold">
                f.tell() = 5 after f.read(5)
              </text>
              <line x1="335" y1="22" x2="335" y2="36" stroke="#fbbf24" strokeWidth="2" />
            </g>
          </svg>
        </div>

        {/* 4. Interactive Simulator */}
        <FilePointerSimulator initialPreset="hello" defaultMode="r+" />

        {/* 5. Easy Examples */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-sky-400" /> Quick Walkthrough Program
          </h3>
          <PythonFileLoader fileModule={pythonCode} title="easy_pointer_intro.py" highlightLines={[6, 9, 10, 12, 14]} />
        </div>

        {/* 6. Pitfalls & Tip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-2 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <AlertTriangle size={16} /> Common Beginner Mistake
            </h3>
            <p>Calling <code>f.read()</code> twice in a row expecting the same file text twice! Once the first <code>f.read()</code> finishes, the bookmark is at EOF, so the second call returns <code>&quot;&quot;</code> unless you rewind with <code>f.seek(0)</code>.</p>
          </div>
          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-2 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 size={16} /> Golden Rule
            </h3>
            <p>Whenever you forget where the cursor is inside a file, call <code>print(f.tell())</code>. Whenever you want to jump back or skip ahead, call <code>f.seek(byte_number)</code>.</p>
          </div>
        </div>

        <FAQTemplate title="Dynamic File Pointer – Quick Check" questions={questions} />
        <PlainTextPrint content={noteText} title="Dynamic File Handling – Topic 0 Revision Note" downloadFileName="topic0_pointer_basics.txt" />
        <Teacher note="Remember: A file works just like a tape recorder! read() and write() always happen wherever the cursor sits, and tell()/seek() let you control that cursor directly. — Sukanta Hui" />
      </div>
    </div>
  );
}
