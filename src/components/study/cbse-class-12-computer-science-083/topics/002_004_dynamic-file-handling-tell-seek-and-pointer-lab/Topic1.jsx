import React from "react";
import { Compass, CheckCircle2, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import FilePointerSimulator from "./FilePointerSimulator";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import pythonCode from "./topic1_files/tell_easy_examples.py?raw";

export default function Topic1() {
  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 border border-cyan-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 1
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            Understanding <code>f.tell()</code> — Always Know Where Your Cursor Stands
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            <code>f.tell()</code> takes <strong>zero arguments</strong> and returns an integer telling you the exact byte distance from the beginning of the file (`byte 0`).
          </p>
        </div>

        {/* 4 Very Easy Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-cyan-300">Example 1: Freshly Opened File (&apos;r&apos; vs &apos;a&apos;)</h3>
            <pre className="bg-slate-900 p-3 rounded-xl text-sky-300 overflow-x-auto">{`# Suppose "data.txt" has 12 bytes ("HELLO PYTHON")
f1 = open("data.txt", "r")
print(f1.tell())   # Output: 0  (starts at beginning)

f2 = open("data.txt", "a")
print(f2.tell())   # Output: 12 (append starts at end!)`}</pre>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-emerald-300">Example 2: Step-by-Step Read Tracking</h3>
            <pre className="bg-slate-900 p-3 rounded-xl text-emerald-300 overflow-x-auto">{`f = open("data.txt", "r")  # "HELLO PYTHON"
print(f.read(2))   # Output: "HE"
print(f.tell())    # Output: 2
print(f.read(4))   # Output: "LLO "
print(f.tell())    # Output: 6`}</pre>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-amber-300">Example 3: Find File Size Without Counting Characters</h3>
            <pre className="bg-slate-900 p-3 rounded-xl text-amber-200 overflow-x-auto">{`f = open("data.txt", "rb")
f.seek(0, 2)               # Jump to End of File
size = f.tell()            # Ask where cursor is!
print("File size:", size)  # Output: File size: 12`}</pre>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-purple-300">Example 4: Recording Line Positions</h3>
            <pre className="bg-slate-900 p-3 rounded-xl text-purple-200 overflow-x-auto">{`# Saves starting byte of every line before reading it!
f = open("story.txt", "r")
pos1 = f.tell()         # 0
line1 = f.readline()    # Suppose 6 chars + newline -> 7 bytes
pos2 = f.tell()         # Now 7 (or 8 on Windows CRLF)`}</pre>
          </div>
        </div>

        <FilePointerSimulator initialPreset="abc" defaultMode="r+" />

        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-cyan-400" /> Complete Python Lab Script
          </h3>
          <PythonFileLoader fileModule={pythonCode} title="tell_easy_examples.py" highlightLines={[7, 8, 14, 15]} />
        </div>

        <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 flex items-start gap-3 text-xs text-slate-300">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-emerald-300 block mb-1">Key Exam Fact:</strong>
            <code>f.tell()</code> NEVER moves the cursor — it only <em>observes</em> and returns the current integer byte offset!
          </div>
        </div>

        <FAQTemplate title="f.tell() – Practice Questions" questions={questions} />
        <PlainTextPrint content={noteText} title="f.tell() Revision Note" downloadFileName="topic1_tell_notes.txt" />
        <Teacher note="Think of f.tell() as your GPS coordinate inside a file. Before updating any line or record dynamically, always bookmark your location with pos = f.tell()! — Sukanta Hui" />
      </div>
    </div>
  );
}
