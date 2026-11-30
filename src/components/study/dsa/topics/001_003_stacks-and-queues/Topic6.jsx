import React, { useEffect, useState } from "react";
import CProjectAnswerTemplateEnhanced from "../../../CProjectAnswerTemplateEnhanced";
import projectsData from "./topic6_files/dsa-stacks-queues-projects.json";

export default function Topic6() {
  const [enhancedData, setEnhancedData] = useState(null);
  const [showCircularLab, setShowCircularLab] = useState(true);

  useEffect(() => {
    // 1. Import all .c files from topic6_files/answers/ as raw text
    const modules = import.meta.glob("./topic6_files/answers/*.c", {
      query: "?raw",
      import: "default",
      eager: true,
    });

    // 2. Build lookup map: filename → source code string
    const fileMap = {};
    Object.keys(modules).forEach((path) => {
      const fileName = path.split("/").pop(); // e.g. "answer1.c"
      fileMap[fileName] = modules[path];
    });

    // 3. Merge source code into each project object's "answer" property
    const enhancedProjects = projectsData.projects.map((proj) => {
      const filePath = proj.answerFile || "";
      const fileName = filePath.split("/").pop();
      const code = fileMap[fileName];

      if (!code) {
        console.warn(`⚠ Missing C answer file: ${fileName}`);
      }

      return {
        ...proj,
        answer: code || `// Source file "${fileName}" not found in answers folder`,
      };
    });

    setEnhancedData({
      ...projectsData,
      projects: enhancedProjects,
    });
  }, []);

  if (!enhancedData) {
    return (
      <div className="p-6 text-slate-400 flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading Stacks &amp; Queues Practical Lab Projects...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-100">
      {/* Friendly Classroom Warm-Up: Circular Queue Full vs Empty Ambiguity */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/25 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔄</span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-cyan-300">
                  Barrackpore Lab Quick-Check: Circular Queue Full vs Empty Ambiguity (
                  <code className="font-mono text-amber-300">(rear + 1) % N == front</code>)
                </h2>
                <p className="text-xs text-slate-400">
                  Before coding the 25 Stacks &amp; Queues lab projects below, resolve why{" "}
                  <code className="font-mono text-slate-300">front == rear</code> cannot mean both Full and Empty!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowCircularLab((v) => !v)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-500 transition cursor-pointer"
            >
              {showCircularLab ? "Hide Dialogue ▲" : "Show Dialogue ▼"}
            </button>
          </div>

          {showCircularLab && (
            <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-7 space-y-2.5 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &ldquo;Sir, in a ring buffer of size <code className="font-mono">N</code>, if we keep advancing{" "}
                    <code className="font-mono">rear = (rear + 1) % N</code> until all <code className="font-mono">N</code> slots are filled,{" "}
                    <code className="font-mono text-rose-300">front == rear</code> happens both when the queue is EMPTY and when it is FULL!&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &ldquo;Sharp catch, Swadeep! There are <code className="font-mono">N + 1</code> possible sizes (<code className="font-mono">0..N</code>),
                    but only <code className="font-mono">N</code> possible relative gaps between <code className="font-mono">front</code> and{" "}
                    <code className="font-mono">rear</code>. Either sacrifice 1 empty sentinel slot so{" "}
                    <code className="font-mono text-amber-300">(rear + 1) % N == front</code> means Full (storing{" "}
                    <code className="font-mono">N - 1</code> items), or track an explicit{" "}
                    <code className="font-mono text-emerald-300">count</code> variable!&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-emerald-400">Tuhina:</strong>{" "}
                  <em>
                    &ldquo;So with the 1-slot sentinel, <code className="font-mono">front == rear</code> is ALWAYS Empty and{" "}
                    <code className="font-mono text-amber-300">(rear + 1) % N == front</code> is ALWAYS Full&mdash;even in lock-free single-producer/single-consumer ring buffers where no shared <code className="font-mono">count</code> is allowed!&rdquo;
                  </em>
                </p>
              </div>

              <div className="lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-3.5 font-mono text-xs space-y-2">
                <div className="text-amber-300">// Option A: 1-Slot Sentinel (Max N - 1 items)</div>
                <div className="text-slate-300">
                  isEmpty: front == rear
                  <br />
                  isFull : (rear + 1) % N == front
                </div>
                <div className="text-emerald-400 pt-1">// Option B: Explicit count (Max N items)</div>
                <div className="text-emerald-200">
                  isEmpty: count == 0
                  <br />
                  isFull : count == N
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <CProjectAnswerTemplateEnhanced data={enhancedData} />
    </div>
  );
}
