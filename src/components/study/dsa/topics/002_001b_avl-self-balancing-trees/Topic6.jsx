import React, { useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { AvlModuleNav, AvlTreeSvg, insertAVLWithLog } from "./avlShared";
import questions from "./topic6_files/topic6_questions";
import noteText from "./topic6_files/topic6_note.txt?raw";
import demoCode from "./topic6_files/avl_classroom_exam_demo.c?raw";
import { PenTool, Lightbulb, Terminal, Eye, EyeOff, RotateCcw, ChevronRight } from "lucide-react";

const EXAM_SEQ = [21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7];

export default function Topic6() {
  const [stepCount, setStepCount] = useState(5);
  const [showDrills, setShowDrills] = useState({});

  let curTree = null;
  let lastLog = "Empty AVL Tree";
  for (let i = 0; i < stepCount; i++) {
    const res = insertAVLWithLog(curTree, EXAM_SEQ[i]);
    curTree = res.root;
    if (i === stepCount - 1) {
      lastLog = res.events.length > 0 ? `Inserted ${EXAM_SEQ[i]} -> ${res.events.join(" | ")}` : `Inserted ${EXAM_SEQ[i]} (Balanced, no rotation)`;
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-12">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/50 border border-amber-500/30 p-7 sm:p-10 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold">
            AVL SELF-BALANCING TREES · TOPIC 6
          </span>
          <span className="px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-300 font-bold">
            PEN &amp; PAPER EXAM MASTERCLASS + CLASSROOM Q&amp;A
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
          AVL Pen &amp; Paper Exam Lab &amp; <span className="text-amber-400">Classroom Dialogue</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Step through a classic 13-key university exam problem <code className="font-mono text-cyan-300">[21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7]</code> one pencil stroke at a time, and learn the exact exam presentation marks scheme!
        </p>
        <AvlModuleNav current={6} />
      </header>

      {/* Step-by-Step 13-Key University Exam Walkthrough */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <PenTool className="w-6 h-6 text-amber-400" /> Interactive University Exam Walkthrough (13 Keys)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Click any prefix step or advance one key at a time to see how your notebook drawing evolves!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stepCount <= 1}
              onClick={() => setStepCount((c) => Math.max(1, c - 1))}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs disabled:opacity-40"
            >
              Prev Key
            </button>
            <button
              type="button"
              disabled={stepCount >= EXAM_SEQ.length}
              onClick={() => setStepCount((c) => Math.min(EXAM_SEQ.length, c + 1))}
              className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold disabled:opacity-40 flex items-center gap-1"
            >
              Next Key ({stepCount < EXAM_SEQ.length ? EXAM_SEQ[stepCount] : "Done"}) <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStepCount(1)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restart
            </button>
          </div>
        </div>

        {/* Key Pills */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {EXAM_SEQ.map((k, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStepCount(idx + 1)}
              className={`px-2.5 py-1 rounded-lg border ${
                idx < stepCount ? "bg-teal-950/70 border-teal-400 text-teal-200 font-bold" : "bg-slate-950 border-slate-800 text-slate-500"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs font-mono text-amber-200">
          Step {stepCount}/{EXAM_SEQ.length}: {lastLog}
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
          <AvlTreeSvg tree={curTree} showBF={true} showHeight={true} highlightNodes={[EXAM_SEQ[stepCount - 1]]} />
        </div>
      </section>

      {/* Classroom Lab Dialogue */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-2xl font-bold text-indigo-300 flex items-center gap-2"><Lightbulb className="w-6 h-6" /> Barrackpore Classroom Lab Dialogue</h2>
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
            <div className="font-bold text-sky-300">Student (Srijita): &quot;Sir, how do I quickly tell LR vs RL apart on exam paper?&quot;</div>
            <p className="text-slate-300 mt-1"><strong>Sukanta Sir:</strong> &quot;Stand on the <code className="font-mono">+2</code> or <code className="font-mono">-2</code> unbalanced node and walk JUST TWO STEPS toward the newly added node. Left then Right? That&apos;s LR! Right then Left? RL! Straight Left twice? LL! Straight Right twice? RR!&quot;</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
            <div className="font-bold text-amber-300">Student (Souvik): &quot;Should I redraw the whole tree after every single rotation in the exam?&quot;</div>
            <p className="text-slate-300 mt-1"><strong>Sukanta Sir:</strong> &quot;Only redraw whenever a rotation happens (or once per few non-rotating inserts), and ALWAYS write the Balance Factor next to the rotated node so the examiner awards full step marks!&quot;</p>
          </div>
        </div>
      </section>

      {/* Self-Test Drills */}
      <section className="max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-white">Self-Test Notebook Drills (Draw First, Then Reveal!)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start text-xs">
          {[
            { id: "d1", keys: [50, 40, 30, 20, 10], q: "Insert [50, 40, 30, 20, 10] into an empty AVL tree.", a: "Step 1: [50,40,30] -> LL at 50 -> 40(30,50). Step 2: add 20,10 -> LL at 30 -> 20(10,30). Final Root=40 (L=20(10,30), R=50), Height=3!" },
            { id: "d2", keys: [15, 20, 24, 10, 13, 7, 30, 36, 25], q: "Insert [15, 20, 24, 10, 13, 7, 30, 36, 25] into an empty AVL tree.", a: "[15,20,24]->RR->20(15,24); +10,13->LR->13(10,15); +7->LL at 20->Root 13; +30,36->RR->30; +25->RL at 24 -> Balanced Height=4!" }
          ].map((item) => {
            const shown = Boolean(showDrills[item.id]);
            let solTree = null;
            if (shown) {
              for (const kv of item.keys) solTree = insertAVLWithLog(solTree, kv).root;
            }
            return (
              <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-white">{item.q}</div>
                  <button type="button" onClick={() => setShowDrills((p) => ({ ...p, [item.id]: !p[item.id] }))} className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold shrink-0 flex items-center gap-1 cursor-pointer">
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {shown ? "Hide" : "Reveal"}
                  </button>
                </div>
                {shown && (
                  <div className="space-y-3">
                    <div className="font-mono text-emerald-300 bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/30">{item.a}</div>
                    <AvlTreeSvg tree={solTree} showBF={true} heightPx={260} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-amber-400 flex items-center gap-2"><Terminal className="w-6 h-6" /> C Code: Exam Sequence Trace</h2>
        <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="avl_classroom_exam_demo.c" />
      </section>

      <section className="max-w-6xl mx-auto">
        <FAQTemplate title="Topic 6: Exam & Pen-and-Paper Mastery — 8 Questions" subtitle="Verify step-marking, two-edge rotation rule, and sanity checks" questions={questions} />
      </section>

      <section className="max-w-6xl mx-auto">
        <PlainTextPrint content={noteText} title="AVL Topic 6: Pen & Paper Exam Study Note" downloadFileName="AVL_Topic6_Exam_Guide_Note.txt" />
      </section>

      <section className="max-w-6xl mx-auto">
        <Teacher topicName="AVL Exam & Pen-and-Paper Lab" mentorAdvice="Always run the 2-step edge check from the unbalanced pivot (+2/-2) toward the new node, and circle your rotation clearly on the exam sheet!" />
      </section>
    </div>
  );
}
