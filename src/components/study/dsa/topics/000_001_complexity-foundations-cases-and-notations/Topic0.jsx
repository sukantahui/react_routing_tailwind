import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "./complexityShared";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/TimeVsSpaceDemo.c?raw";
import { Clock, HardDrive, Layers } from "lucide-react";

const SLUG = "000_001_complexity-foundations-cases-and-notations";

const METHODS = [
  {
    id: "inplace",
    label: "1. In-Place Two-Pointer Reverse",
    time: "O(N)",
    auxSpace: "O(1)",
    totalSpace: "O(N)",
    calcOps: (n) => Math.floor(n / 2),
    calcAuxBytes: () => 12,
    stackFrames: () => 1,
    desc: "Mutates arr[] directly using only 3 ints (left, right, temp). Zero extra buffers!",
  },
  {
    id: "copy",
    label: "2. Out-of-Place Copy Array Reverse",
    time: "O(N)",
    auxSpace: "O(N)",
    totalSpace: "O(N)",
    calcOps: (n) => n,
    calcAuxBytes: (n) => n * 4 + 8,
    stackFrames: () => 1,
    desc: "Calls malloc(N * 4 bytes) for copy[]. Preserves original input at the price of O(N) auxiliary RAM.",
  },
  {
    id: "recursive",
    label: "3. Recursive Array Sum (No malloc!)",
    time: "O(N)",
    auxSpace: "O(N)",
    totalSpace: "O(N)",
    calcOps: (n) => n,
    calcAuxBytes: (n) => n * 32,
    stackFrames: (n) => n,
    desc: "Allocates zero arrays, yet pushes N live stack frames (~32 B each) simultaneously!",
  },
];

export default function Topic0() {
  const [nVal, setNVal] = useState(1000);
  const [methodId, setMethodId] = useState("inplace");
  const m = METHODS.find((x) => x.id === methodId) || METHODS[0];
  const inputBytes = nVal * 4;
  const auxBytes = m.calcAuxBytes(nVal);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={0} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={0}
        moduleLabel="Module 0.1 · Complexity Dimensions"
        title={
          <>
            Time vs <span className="text-cyan-400">Space Complexity</span> (Total vs Auxiliary)
          </>
        }
        subtitle="Every algorithm pays two distinct bills: how many steps it takes (Time) and how much peak extra memory it borrows (Auxiliary Space — local variables, heap buffers, AND recursive stack frames)."
        badges={["Time O(·)", "Input vs Auxiliary Space", "Stack Frame Trap"]}
      />

      <TeacherDeskSection
        metaphorTitle="Kitchen Analogy: Cooking Time vs Countertop Space"
        metaphorBody="Imagine chopping N vegetables. Time Complexity is how long your knife keeps moving (does chopping double when vegetables double?). Input Space is the crate holding the N raw vegetables. Auxiliary Space is ONLY the extra cutting boards and spare bowls you pull out onto the counter while cooking!"
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Sir, my recursive sum function didn't call malloc() anywhere and didn't create any array. So its Space Complexity is O(1), right?",
          },
          {
            speaker: "Sukanta Sir",
            text: "Careful trap! Every recursive call pauses and sits on the CPU Call Stack holding its return address and parameters. If recursion goes N levels deep, N stack frames sit in RAM simultaneously — that's O(N) Auxiliary Space, and for N = 500,000 it will crash with Stack Overflow!",
          },
          {
            speaker: "Tuhina",
            text: "Whereas an iterative for-loop reuses the same single stack frame and loop variable `i`, keeping Auxiliary Space strictly O(1)!",
          },
        ]}
      />

      {/* Interactive Time vs Space Simulator */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
              Interactive Time, Input Space &amp; Auxiliary Space Budget Lab
            </h2>
            <p className="text-xs text-slate-400">
              Slide input size N and switch C strategies to watch Input Space vs Heap/Stack Auxiliary Space diverge.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-slate-400">Input N =</span>
            <input
              type="range"
              min={10}
              max={100000}
              step={10}
              value={nVal}
              onChange={(e) => setNVal(Number(e.target.value))}
              className="w-36 sm:w-48 accent-cyan-400"
            />
            <span className="text-sm font-mono font-bold text-cyan-300">
              {nVal.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {METHODS.map((item) => (
            <button
              key={item.id}
              onClick={() => setMethodId(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                methodId === item.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <Clock size={14} className="text-sky-400" /> Time Complexity
            </div>
            <div className="text-2xl font-mono font-extrabold text-sky-300">{m.time}</div>
            <div className="text-xs font-mono text-slate-400">
              ~{m.calcOps(nVal).toLocaleString()} loop ops
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <HardDrive size={14} className="text-indigo-400" /> Input Space (`arr[N]`)
            </div>
            <div className="text-2xl font-mono font-extrabold text-indigo-300">O(N)</div>
            <div className="text-xs font-mono text-slate-400">
              {(inputBytes / 1024).toFixed(1)} KB ({inputBytes.toLocaleString()} B)
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <Layers size={14} className="text-emerald-400" /> Auxiliary Space (Extra)
            </div>
            <div className="text-2xl font-mono font-extrabold text-emerald-300">{m.auxSpace}</div>
            <div className="text-xs font-mono text-slate-400">
              {auxBytes < 1024
                ? `${auxBytes} B`
                : `${(auxBytes / 1024).toFixed(1)} KB (${m.stackFrames(nVal).toLocaleString()} frames)`}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-amber-500/30 p-4 space-y-1">
            <div className="text-xs text-slate-400">Total Space (Input + Aux)</div>
            <div className="text-2xl font-mono font-extrabold text-amber-300">{m.totalSpace}</div>
            <div className="text-xs font-mono text-slate-400">
              {((inputBytes + auxBytes) / 1024).toFixed(1)} KB peak RAM
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-cyan-200/90 bg-cyan-950/30 border border-cyan-500/20 rounded-xl px-4 py-3">
          {m.desc}
        </p>
      </section>

      {/* Deep Explanation Cards */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-4">
          <h3 className="text-xl font-bold text-sky-300">1. What Time Complexity Actually Counts</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            In the <strong>RAM (Random Access Machine) Model</strong>, each simple primitive operation
            (assignment, arithmetic, comparison, array index lookup, pointer dereference) costs{" "}
            <code className="text-emerald-300 font-mono">1 unit step</code>. Rather than timing in seconds
            (which changes between an i3 laptop and an Apple M4 or GCC <code>-O3</code>), we count{" "}
            <code className="text-cyan-300 font-mono">T(n)</code> = operations as a function of{" "}
            <strong>input size n</strong>.
          </p>
          <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 text-xs font-mono text-slate-300 space-y-1">
            <div>int x = arr[5]; // 1 step -&gt; O(1)</div>
            <div>for(i=0; i&lt;n; i++) sum += arr[i]; // ~n steps -&gt; O(n)</div>
            <div>for(i=0; i&lt;n; i++) for(j=0; j&lt;n; j++) ... // ~n² steps -&gt; O(n²)</div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 space-y-4">
          <h3 className="text-xl font-bold text-emerald-300">2. The 3 Components of Space Complexity</h3>
          <ul className="text-sm text-slate-300 space-y-2.5 leading-relaxed">
            <li>
              <strong className="text-indigo-300">Input Space:</strong> Memory already occupied by inputs
              (e.g., <code>int arr[N]</code> = <code>4N</code> bytes). Often ignored when comparing two algorithms on the same input.
            </li>
            <li>
              <strong className="text-emerald-300">Auxiliary Heap / Static Space:</strong> Extra arrays, hash tables,
              or <code>malloc</code> buffers allocated during execution (e.g. Merge Sort&apos;s <code>temp[N]</code>).
            </li>
            <li>
              <strong className="text-amber-300">Call Stack Depth:</strong> Peak simultaneous stack frames pushed
              during nested or recursive calls (e.g. Quick Sort averages <code>O(log N)</code>, worst <code>O(N)</code>).
            </li>
          </ul>
          <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-3 text-xs text-emerald-200 font-mono">
            Remember: Space is REUSABLE across sequential blocks, whereas Time ACCUMULATES!
          </div>
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="TimeVsSpaceDemo.c"
        questions={questions}
        faqTitle="Topic 0 Mastery Quiz: Time vs Space Complexity (30 Questions)"
        faqSubtitle="Test yourself on Total vs Auxiliary Space, In-Place rules, Stack Frames, and RAM operation counting"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.1.0: Time vs Space Complexity"
      />
    </div>
  );
}
