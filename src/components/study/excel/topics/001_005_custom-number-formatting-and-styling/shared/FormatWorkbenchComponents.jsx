import React, { useState, useMemo } from "react";
import * as XLSX from "xlsx";
import ExcelFileLoader from "../../../../../../common/ExcelFileLoader";

function triggerDownload(url, filename) {
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function useCopyMask() {
  const [copiedKey, setCopiedKey] = useState(null);
  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1600);
  };
  return { copiedKey, copyText };
}

/**
 * Simulates Excel display + text color class safely using SheetJS SSF + color/Indian extensions.
 */
function simulateExcelFormat(maskInput, rawInput) {
  const mask = (maskInput || "General").trim();
  const strRaw = String(rawInput ?? "").trim();
  const isNumeric = strRaw !== "" && !Number.isNaN(Number(strRaw));
  const val = isNumeric ? Number(strRaw) : strRaw;

  // Detect active section color hint cleanly
  let colorClass = "text-emerald-300";
  const sections = mask.split(";");
  let activeSec = sections[0] || mask;
  if (!isNumeric) {
    activeSec = sections[3] || "@";
  } else if (sections.length > 1) {
    // Check explicit bracket conditions first
    const condMatch = (sec) => {
      const m = sec.match(/\[(>=|<=|<>|>|<|=)(-?\d+(?:\.\d+)?)\]/);
      if (!m) return null;
      const op = m[1];
      const rhs = Number(m[2]);
      if (op === ">=") return val >= rhs;
      if (op === "<=") return val <= rhs;
      if (op === "<>") return val !== rhs;
      if (op === ">") return val > rhs;
      if (op === "<") return val < rhs;
      return val === rhs;
    };
    const matched = sections.find((s) => condMatch(s) === true);
    if (matched) {
      activeSec = matched;
    } else if (val < 0 && sections[1] !== undefined) {
      activeSec = sections[1];
    } else if (val === 0 && sections[2] !== undefined) {
      activeSec = sections[2];
    } else if (condMatch(sections[0]) === false) {
      activeSec = sections[sections.length >= 3 ? 2 : 1] || "General";
    }
  }

  if (/\[Red\]|\[Color9\]/i.test(activeSec)) colorClass = "text-rose-400";
  else if (/\[Green\]|\[Color10\]/i.test(activeSec)) colorClass = "text-emerald-400";
  else if (/\[Blue\]/i.test(activeSec)) colorClass = "text-sky-400";
  else if (/\[Magenta\]/i.test(activeSec)) colorClass = "text-fuchsia-400";
  else if (/\[Cyan\]/i.test(activeSec)) colorClass = "text-cyan-400";
  else if (/\[Color15\]|\[Color16\]/i.test(activeSec)) colorClass = "text-slate-400";

  if (mask === ";;;" || (isNumeric && activeSec.trim() === "" && sections.length >= 2)) {
    return { text: "[Hidden Visually]", colorClass: "text-slate-500 italic", isNumeric };
  }

  // Indian Lakh/Crore helper when [$-en-IN] is present
  if (isNumeric && /\[-\$?en-IN\]/i.test(activeSec)) {
    const abs = Math.abs(val);
    const hasDecimals = /\.0+/.test(activeSec);
    const formattedIn = abs.toLocaleString("en-IN", {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    });
    const sym = activeSec.includes("₹") ? "₹ " : activeSec.includes('"INR "') ? "INR " : "";
    const isNegParen = val < 0 && /\(.*\)/.test(activeSec);
    const out = isNegParen ? `(${sym}${formattedIn})` : val < 0 ? `-${sym}${formattedIn}` : `${sym}${formattedIn}`;
    return { text: out, colorClass, isNumeric };
  }

  try {
    const cleanMask = mask.replace(/\[Color\d+\]/gi, "").replace(/\[-\$?en-IN\]/gi, "");
    const rendered = XLSX.SSF.format(cleanMask, val);
    return { text: rendered === "" ? "[Blank]" : String(rendered), colorClass, isNumeric };
  } catch {
    return { text: String(val), colorClass: "text-amber-300", isNumeric };
  }
}

export function ChapterWorksheetHub({
  topicLabel,
  topicTitle,
  topicWorkbookUrl,
  topicFileName,
  masterWorkbookUrl,
  defaultSheet = "Solved_Examples",
}) {
  return (
    <section className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/70 border border-emerald-900/40 space-y-4 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
              Real Excel Workbook + Ctrl+1 Lab
            </span>
            <span className="text-[11px] font-mono text-sky-300">{topicFileName}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span>Download Practice Worksheet &amp; Inspect Live Sheets ({topicLabel})</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Includes <strong>Solved_Examples</strong> (real <code className="text-cyan-300">numFmt</code> masks applied),{" "}
            <strong>Practice_Here</strong> (yellow raw cells to format via <kbd className="px-1 py-0.5 bg-slate-800 rounded text-[10px]">Ctrl+1</kbd>), and{" "}
            <strong>Answer_Key</strong> with live <code className="text-emerald-300">=ISNUMBER()</code> / <code className="text-emerald-300">=COUNT()</code> formulas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {topicWorkbookUrl && (
            <button
              type="button"
              onClick={() => triggerDownload(topicWorkbookUrl, topicFileName)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-md cursor-pointer"
            >
              <span>Download {topicLabel} Practice Lab (.xlsx)</span>
            </button>
          )}
          {masterWorkbookUrl && (
            <button
              type="button"
              onClick={() => triggerDownload(masterWorkbookUrl, "001_005_custom_number_formatting_and_styling_master.xlsx")}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-700/90 hover:bg-sky-600 text-white font-semibold text-xs transition-all shadow-md cursor-pointer"
            >
              <span>Full 15-Topic Master (.xlsx)</span>
            </button>
          )}
        </div>
      </div>

      <ExcelFileLoader
        fileModule={topicWorkbookUrl || masterWorkbookUrl}
        sheetName={defaultSheet}
        title={`${topicTitle} — Interactive Workbook Preview`}
        rowsPerPage={12}
        showSheetSelector={true}
      />
    </section>
  );
}

export function ExamplesMatrixTable({ title, subtitle, examples, badgeText = "20 Verified Scenarios" }) {
  const [filterText, setFilterText] = useState("");
  const { copiedKey, copyText } = useCopyMask();

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return examples;
    return examples.filter(
      (ex) =>
        ex.code.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.mask.toLowerCase().includes(q) ||
        ex.logic.toLowerCase().includes(q)
    );
  }, [examples, filterText]);

  return (
    <section className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 text-sm font-mono font-bold">20</span>
            {title}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter mask or scenario..."
            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800 shrink-0 font-bold">
            {filtered.length === examples.length ? badgeText : `${filtered.length} / ${examples.length}`}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950/70">
              <th className="py-2.5 px-3">#</th>
              <th className="py-2.5 px-3">Code &amp; Scenario</th>
              <th className="py-2.5 px-3">Raw Value</th>
              <th className="py-2.5 px-3">Applied Format Mask (Click Copy)</th>
              <th className="py-2.5 px-3">Visual Display</th>
              <th className="py-2.5 px-3">Formula Bar Reality</th>
              <th className="py-2.5 px-3 min-w-[260px]">Business Logic &amp; Why It Matters</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {filtered.map((ex) => (
              <tr key={ex.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-2.5 px-3 font-mono text-slate-500">{ex.id}</td>
                <td className="py-2.5 px-3 font-semibold text-sky-300">
                  <div className="font-mono text-[11px] text-slate-400">{ex.code}</div>
                  <div>{ex.category}</div>
                </td>
                <td className="py-2.5 px-3 font-mono text-amber-300 whitespace-nowrap">{String(ex.raw)}</td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-1.5">
                    <code className="font-mono text-cyan-300 font-bold bg-slate-950/80 border border-slate-800 rounded px-2 py-0.5 text-[11px]">
                      {ex.mask}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText(ex.mask, ex.id)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-sky-700 text-[10px] text-slate-300 hover:text-white transition cursor-pointer shrink-0"
                      title="Copy format code to paste into Excel Ctrl+1 Custom box"
                    >
                      {copiedKey === ex.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                </td>
                <td className="py-2.5 px-3 font-mono text-emerald-400 font-extrabold bg-emerald-950/25 rounded whitespace-nowrap">
                  {ex.formatted}
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-400 text-[11px] whitespace-nowrap">{ex.formulaBar}</td>
                <td className="py-2.5 px-3 text-slate-300 leading-relaxed text-[11px]">{ex.logic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function InteractiveFormatSandbox({ presets = [] }) {
  const initial = presets[0] || { label: "Default", raw: 125438.8765, mask: "₹#,##0.00" };
  const [rawVal, setRawVal] = useState(String(initial.raw));
  const [maskStr, setMaskStr] = useState(initial.mask);
  const { copiedKey, copyText } = useCopyMask();

  const sim = useMemo(() => simulateExcelFormat(maskStr, rawVal), [maskStr, rawVal]);

  return (
    <section className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/70 border border-indigo-900/40 space-y-3 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white">
            Interactive Format Mask Sandbox (Live Ctrl + 1 Simulator)
          </h2>
          <p className="text-xs text-slate-400">
            Test any numeric/serial input against a custom format mask and inspect Visual Display vs Formula Bar Reality.
          </p>
        </div>
        <span className="text-[10px] font-mono bg-indigo-950/80 text-indigo-300 border border-indigo-800 px-2.5 py-0.5 rounded-full">
          Live Excel Tester
        </span>
      </div>

      {presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setRawVal(String(p.raw));
                setMaskStr(p.mask);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-indigo-950 border border-slate-700 hover:border-indigo-600 text-[11px] text-slate-300 hover:text-indigo-200 transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-slate-400 block">1. Raw Stored Value</label>
          <input
            type="text"
            value={rawVal}
            onChange={(e) => setRawVal(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 font-mono text-amber-300 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-slate-400 block">2. Custom Format Mask (Ctrl + 1)</label>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={maskStr}
              onChange={(e) => setMaskStr(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 font-mono text-cyan-300 focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={() => copyText(maskStr, "sandbox")}
              className="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-sky-700 text-xs text-white font-semibold shrink-0 cursor-pointer"
            >
              {copiedKey === "sandbox" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">3. Rendered Cell &amp; Formula Bar</div>
          <div className={`font-mono text-base font-bold mt-0.5 truncate ${sim.colorClass}`}>{sim.text}</div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">
            Formula Bar: <span className="text-amber-300">{rawVal || "(empty)"}</span> | ISNUMBER:{" "}
            <span className={sim.isNumeric ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
              {sim.isNumeric ? "TRUE" : "FALSE"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PracticalChallengesLab({ challenges = [] }) {
  const [openSolutions, setOpenSolutions] = useState({});
  const { copiedKey, copyText } = useCopyMask();

  const toggle = (id) => setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="reveal-section rounded-xl p-4 sm:p-5 bg-slate-900/60 border border-slate-800 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 text-sm font-mono font-bold">10</span>
            10 Practical Workbook Challenges (With Solution Masks &amp; Verification Formulas)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Attempt each challenge inside the downloaded Practice Lab workbook first, then click Reveal Solution to verify your mask.
          </p>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-800 shrink-0 font-bold">
          10 Hands-On Challenges
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
        {challenges.map((ch) => {
          const isOpen = !!openSolutions[ch.id];
          return (
            <div key={ch.id} className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-sky-300">{ch.id} · {ch.title}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-emerald-300">
                    {ch.difficulty}
                  </span>
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">{ch.brief}</p>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 font-mono text-[11px] space-y-1">
                  <div>
                    <span className="text-slate-500">Inputs: </span>
                    <span className="text-amber-300">{ch.sampleRaw}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Target Display: </span>
                    <span className="text-emerald-300">{ch.expectedDisplay}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => toggle(ch.id)}
                  className="px-3 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-[11px] font-semibold transition cursor-pointer"
                >
                  {isOpen ? "Hide Solution Mask" : "Reveal Solution Mask"}
                </button>
                {isOpen && (
                  <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/50 space-y-1.5 font-mono text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-cyan-300 font-bold break-all">{ch.solutionMask}</code>
                      <button
                        type="button"
                        onClick={() => copyText(ch.solutionMask, ch.id)}
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-sky-700 text-[10px] text-white shrink-0 cursor-pointer"
                      >
                        {copiedKey === ch.id ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <div className="text-slate-300 text-[10px] font-sans">{ch.verifyFormula}</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CapstoneProjectsPanel({ projectsData, projectsWorkbookUrl }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const projects = projectsData?.projects || [];
  const active = projects[selectedIdx];

  return (
    <section className="rounded-3xl p-5 sm:p-7 bg-slate-900/90 border border-slate-800 space-y-5 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Workplace Capstone Projects (25 Practical Lab Assignments: EX301–EX325)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Download the companion projects workbook or pick any project below to review step-by-step formulas &amp; custom format rules.
          </p>
        </div>
        {projectsWorkbookUrl && (
          <button
            type="button"
            onClick={() => triggerDownload(projectsWorkbookUrl, "001_005_projects_master.xlsx")}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition shrink-0 cursor-pointer"
          >
            Download 25-Project Workbook (.xlsx)
          </button>
        )}
      </div>

      {projects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
            {projects.map((p, idx) => (
              <button
                key={p.projectId}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-3 py-2 rounded-lg border transition cursor-pointer ${
                  idx === selectedIdx
                    ? "bg-sky-950/80 border-sky-500 text-white"
                    : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="font-mono text-[10px] text-sky-400 font-bold">{p.projectId} · {p.difficulty}</div>
                <div className="font-semibold truncate">{p.title}</div>
              </button>
            ))}
          </div>

          {active && (
            <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-sky-300">{active.projectId}: {active.title}</h3>
                <code className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300 font-mono">
                  {active.formula}
                </code>
              </div>
              <p className="text-slate-300 leading-relaxed">{active.description}</p>
              <div className="space-y-1">
                <div className="font-semibold text-amber-300">Requirements:</div>
                <ul className="list-disc pl-5 space-y-1 text-slate-300">
                  {active.requirements?.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
              {active.proTip && (
                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/50 text-emerald-200 text-[11px]">
                  <strong>Pro Tip:</strong> {active.proTip}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {projectsWorkbookUrl && (
        <ExcelFileLoader
          fileModule={projectsWorkbookUrl}
          title="Capstone Projects Workbook Preview (EX301–EX325)"
          rowsPerPage={10}
          showSheetSelector={true}
        />
      )}
    </section>
  );
}
