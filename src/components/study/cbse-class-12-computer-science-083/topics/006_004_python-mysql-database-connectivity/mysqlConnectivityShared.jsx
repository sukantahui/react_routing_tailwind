import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Copy,
  Database,
  Play,
  RefreshCw,
  RotateCcw,
  Terminal,
} from "lucide-react";
import {
  CBSE_MYSQL_EXAMPLES,
  MYSQL_MODULE_SLUG,
  MYSQL_TOPIC_TITLES,
  TOPIC_EXTRA_EXAMPLES,
} from "./mysqlConnectivityData";

function SafeCopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Ignore clipboard permission errors cleanly
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-500 text-xs font-mono text-slate-300 hover:text-white transition cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-300">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-slate-400" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export function MysqlTopicNav({ currentIndex }) {
  return (
    <nav className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <Link
          to={`/cbse-class-12-computer-science-083/module/${MYSQL_MODULE_SLUG}`}
          className="text-sky-400 hover:text-sky-300 font-semibold transition"
        >
          ← Back to Python-MySQL Module Overview
        </Link>
        <span className="text-slate-400">
          Topic {currentIndex + 1} of {MYSQL_TOPIC_TITLES.length} · CBSE Class XII CS (083)
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {MYSQL_TOPIC_TITLES.map((title, idx) => (
          <Link
            key={title}
            to={`/cbse-class-12-computer-science-083/topic/${MYSQL_MODULE_SLUG}/${idx}`}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
              idx === currentIndex
                ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            {idx}. {title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function MysqlTopicFooter({ currentIndex }) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < MYSQL_TOPIC_TITLES.length - 1;

  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950/80 border border-slate-800 p-4 mt-4">
      {hasPrev ? (
        <Link
          to={`/cbse-class-12-computer-science-083/topic/${MYSQL_MODULE_SLUG}/${currentIndex - 1}`}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm font-semibold text-sky-300 hover:border-sky-400 transition"
        >
          ← Topic {currentIndex - 1}: {MYSQL_TOPIC_TITLES[currentIndex - 1]}
        </Link>
      ) : (
        <span className="text-xs font-mono text-slate-500">Module Start · Topic 0</span>
      )}
      {hasNext ? (
        <Link
          to={`/cbse-class-12-computer-science-083/topic/${MYSQL_MODULE_SLUG}/${currentIndex + 1}`}
          className="px-4 py-2 rounded-xl bg-sky-500/20 border border-sky-400/50 text-xs sm:text-sm font-semibold text-sky-200 hover:bg-sky-500/30 transition"
        >
          Topic {currentIndex + 1}: {MYSQL_TOPIC_TITLES[currentIndex + 1]} →
        </Link>
      ) : (
        <Link
          to={`/cbse-class-12-computer-science-083/module/${MYSQL_MODULE_SLUG}`}
          className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
        >
          Completed All 15 Topics · Back to Module →
        </Link>
      )}
    </section>
  );
}

const INITIAL_STUDENTS = [
  { roll: 101, name: "Aarav Das", stream: "Science", marks: 95.0 },
  { roll: 102, name: "Riya Roy", stream: "Commerce", marks: 88.5 },
  { roll: 103, name: "Kabir Bose", stream: "Science", marks: 91.0 },
  { roll: 104, name: "Meera Nair", stream: "Humanities", marks: 84.0 },
];

export function LivePythonMysqlSimulator() {
  const [committedRows, setCommittedRows] = useState(INITIAL_STUDENTS);
  const [workingRows, setWorkingRows] = useState(INITIAL_STUDENTS);
  const [uncommittedCount, setUncommittedCount] = useState(0);

  const [newRoll, setNewRoll] = useState("105");
  const [newName, setNewName] = useState("Ananya Sen");
  const [newStream, setNewStream] = useState("Science");
  const [newMarks, setNewMarks] = useState("94.5");
  const [targetRoll, setTargetRoll] = useState("102");

  const [cursorIndex, setCursorIndex] = useState(0);
  const [lastCode, setLastCode] = useState(
`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()
print("Connected:", con.is_connected())`
  );
  const [consoleLog, setConsoleLog] = useState("Connected: True\nServer Ready: MySQL 8.0 (SchoolDB.STUDENT)");
  const [rowcountDisplay, setRowcountDisplay] = useState(0);

  const runConnect = () => {
    setLastCode(
`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
if con.is_connected():
    print("Connected to SchoolDB successfully!")
cur = con.cursor()`
    );
    setConsoleLog(`Connected to SchoolDB successfully!\ncon.is_connected() -> True`);
    setRowcountDisplay(0);
  };

  const runFetchAll = () => {
    setLastCode(
`cur.execute("SELECT RollNo, SName, Stream, Marks FROM STUDENT;")
rows = cur.fetchall()
print("cur.rowcount =", cur.rowcount)
for row in rows:
    print(row)`
    );
    const lines = workingRows.map(
      (r) => `(${r.roll}, '${r.name}', '${r.stream}', ${r.marks.toFixed(1)})`
    );
    setConsoleLog(`cur.rowcount = ${workingRows.length}\n${lines.join("\n") || "[]"}`);
    setCursorIndex(workingRows.length);
    setRowcountDisplay(workingRows.length);
  };

  const runFetchOne = () => {
    setLastCode(
`cur.execute("SELECT * FROM STUDENT;")
row = cur.fetchone()   # Reads next unread tuple or None at EOF
print(row)`
    );
    if (cursorIndex < workingRows.length) {
      const r = workingRows[cursorIndex];
      setConsoleLog(
        `fetchone() [Row #${cursorIndex + 1} of ${workingRows.length}]:\n(${r.roll}, '${r.name}', '${r.stream}', ${r.marks.toFixed(1)})`
      );
      setCursorIndex((prev) => prev + 1);
    } else {
      setConsoleLog(
        `fetchone() returned: None   # Cursor exhausted! Click SELECT * or Reset Pointer to start from Row 1.`
      );
    }
    setRowcountDisplay(workingRows.length);
  };

  const runFetchMany2 = () => {
    setLastCode(
`cur.execute("SELECT * FROM STUDENT;")
batch = cur.fetchmany(2)
print(batch)`
    );
    const slice = workingRows.slice(cursorIndex, cursorIndex + 2);
    if (slice.length > 0) {
      const formatted = slice
        .map((r) => `(${r.roll}, '${r.name}', '${r.stream}', ${r.marks.toFixed(1)})`)
        .join(", ");
      setConsoleLog(`fetchmany(2) returned ${slice.length} row(s):\n[${formatted}]`);
      setCursorIndex((prev) => prev + slice.length);
    } else {
      setConsoleLog(`fetchmany(2) returned: []   # End of result set`);
    }
    setRowcountDisplay(workingRows.length);
  };

  const runInsertStaged = () => {
    const rno = parseInt(newRoll, 10) || 105;
    const mk = parseFloat(newMarks) || 90.0;
    const nm = newName.trim() || "Student";
    setLastCode(
`sql = "INSERT INTO STUDENT (RollNo, SName, Stream, Marks) VALUES (%s, %s, %s, %s);"
cur.execute(sql, (${rno}, '${nm}', '${newStream}', ${mk}))
# Note: Changes remain pending in session until con.commit()!`
    );
    if (workingRows.some((r) => r.roll === rno)) {
      setConsoleLog(`mysql.connector.IntegrityError: Duplicate entry '${rno}' for key 'PRIMARY'`);
      setRowcountDisplay(-1);
      return;
    }
    const updated = [...workingRows, { roll: rno, name: nm, stream: newStream, marks: mk }];
    setWorkingRows(updated);
    setUncommittedCount((c) => c + 1);
    setRowcountDisplay(1);
    setConsoleLog(`1 row inserted into transaction buffer.\nWARNING: Pending commit! Click con.commit() to save permanently.`);
  };

  const runUpdateStaged = () => {
    const rno = parseInt(targetRoll, 10) || 102;
    setLastCode(
`cur.execute("UPDATE STUDENT SET Marks = Marks + 5 WHERE RollNo = %s;", (${rno},))
print("Modified rows:", cur.rowcount)`
    );
    const exists = workingRows.some((r) => r.roll === rno);
    if (!exists) {
      setRowcountDisplay(0);
      setConsoleLog(`Modified rows: 0  (RollNo ${rno} not found)`);
      return;
    }
    setWorkingRows((prev) =>
      prev.map((r) => (r.roll === rno ? { ...r, marks: Math.min(100, r.marks + 5) } : r))
    );
    setUncommittedCount((c) => c + 1);
    setRowcountDisplay(1);
    setConsoleLog(`Modified rows: 1\nRollNo ${rno} marks +5 in buffer. Call con.commit() to persist!`);
  };

  const runDeleteStaged = () => {
    const rno = parseInt(targetRoll, 10) || 102;
    setLastCode(
`cur.execute("DELETE FROM STUDENT WHERE RollNo = %s;", (${rno},))
print("Deleted rows:", cur.rowcount)`
    );
    const beforeLen = workingRows.length;
    const filtered = workingRows.filter((r) => r.roll !== rno);
    const removed = beforeLen - filtered.length;
    setWorkingRows(filtered);
    if (removed > 0) setUncommittedCount((c) => c + 1);
    setRowcountDisplay(removed);
    setConsoleLog(
      removed > 0
        ? `Deleted rows: ${removed}\nPending con.commit() — you can still undo via con.rollback()!`
        : `Deleted rows: 0 (RollNo ${rno} not found)`
    );
  };

  const runCommit = () => {
    setLastCode(`con.commit()   # Saves all pending INSERT / UPDATE / DELETE changes to disk`);
    setCommittedRows(workingRows);
    setUncommittedCount(0);
    setConsoleLog(`con.commit() executed.\nAll ${workingRows.length} rows are now permanently saved to MySQL!`);
  };

  const runRollback = () => {
    setLastCode(`con.rollback() # Cancels all uncommitted changes since last commit()`);
    setWorkingRows(committedRows);
    setUncommittedCount(0);
    setConsoleLog(`con.rollback() executed.\nReverted table cleanly back to last committed snapshot (${committedRows.length} rows).`);
  };

  const resetLab = () => {
    setCommittedRows(INITIAL_STUDENTS);
    setWorkingRows(INITIAL_STUDENTS);
    setUncommittedCount(0);
    setCursorIndex(0);
    setRowcountDisplay(0);
    setConsoleLog(`Lab Reset -> 4 committed sample rows ready.`);
  };

  return (
    <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/35 border border-sky-500/40 p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono font-bold uppercase text-sky-400 flex items-center gap-1.5">
            <Database className="w-4 h-4" />
            <span>Interactive CBSE Class XII Sandbox · Python + MySQL Simulator</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Execute Python Connectivity Commands &amp; Watch Cursor, Table &amp; Commit State Live
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
              uncommittedCount > 0
                ? "bg-amber-500/15 border-amber-400/60 text-amber-300"
                : "bg-emerald-500/15 border-emerald-400/60 text-emerald-300"
            }`}
          >
            {uncommittedCount > 0
              ? `${uncommittedCount} Uncommitted Change(s)`
              : "All Changes Committed"}
          </span>
          <button
            type="button"
            onClick={resetLab}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-slate-300 hover:border-sky-400 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset DB
          </button>
        </div>
      </div>

      {/* Operation Buttons */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <button onClick={runConnect} className="px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/50 text-sky-200 hover:bg-sky-500/30 cursor-pointer font-semibold">
            1. connect() &amp; is_connected()
          </button>
          <button onClick={runFetchAll} className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30 cursor-pointer font-semibold">
            2. SELECT * + fetchall()
          </button>
          <button onClick={runFetchOne} className="px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 hover:bg-indigo-500/30 cursor-pointer font-semibold">
            3. Next row: fetchone()
          </button>
          <button onClick={runFetchMany2} className="px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-400/50 text-purple-200 hover:bg-purple-500/30 cursor-pointer font-semibold">
            4. Batch: fetchmany(2)
          </button>
          <button
            onClick={() => { setCursorIndex(0); setConsoleLog("Cursor pointer reset to Row #0 (execute SELECT again)."); }}
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer"
          >
            ↻ Reset Cursor Pointer
          </button>
        </div>

        {/* Custom Input Row for INSERT / UPDATE / DELETE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 rounded-xl bg-slate-950/90 border border-slate-800 p-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400 font-bold">INSERT (%s):</span>
            <input value={newRoll} onChange={(e) => setNewRoll(e.target.value)} className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" placeholder="Roll" />
            <input value={newName} onChange={(e) => setNewName(e.target.value)} className="w-28 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" placeholder="Name" />
            <select value={newStream} onChange={(e) => setNewStream(e.target.value)} className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white">
              <option>Science</option>
              <option>Commerce</option>
              <option>Humanities</option>
            </select>
            <input value={newMarks} onChange={(e) => setNewMarks(e.target.value)} className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" placeholder="Marks" />
            <button onClick={runInsertStaged} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold cursor-pointer">
              <Play className="w-3 h-3" /> INSERT
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400 font-bold">Target RollNo:</span>
            <input value={targetRoll} onChange={(e) => setTargetRoll(e.target.value)} className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white" />
            <button onClick={runUpdateStaged} className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold cursor-pointer">
              UPDATE (+5 Marks)
            </button>
            <button onClick={runDeleteStaged} className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer">
              DELETE
            </button>
            <button onClick={runCommit} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer">
              con.commit()
            </button>
            <button onClick={runRollback} className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 text-amber-200 font-bold cursor-pointer">
              con.rollback()
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Live Output View: Python Code | Console Output | Live MySQL STUDENT Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-sky-400 font-bold">
            <span>Executed Python Code</span>
            <SafeCopyButton text={lastCode} />
          </div>
          <pre className="text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {lastCode}
          </pre>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-amber-400 font-bold">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              Python Console Output
            </span>
            <span className="text-slate-400">rowcount: {rowcountDisplay}</span>
          </div>
          <pre className="text-xs font-mono text-amber-200 overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {consoleLog}
          </pre>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 overflow-x-auto">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-emerald-400 font-bold">
            <span>SchoolDB.STUDENT ({workingRows.length} rows)</span>
            <span className="text-slate-400">ptr: {cursorIndex}</span>
          </div>
          <table className="w-full text-[11px] font-mono text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-1.5 pr-2">RollNo</th>
                <th className="py-1.5 pr-2">SName</th>
                <th className="py-1.5 pr-2">Stream</th>
                <th className="py-1.5">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {workingRows.map((row, idx) => (
                <tr
                  key={row.roll}
                  className={idx === cursorIndex - 1 ? "bg-sky-500/15 text-sky-200" : "text-slate-200"}
                >
                  <td className="py-1.5 pr-2 font-bold text-cyan-300">{row.roll}</td>
                  <td className="py-1.5 pr-2">{row.name}</td>
                  <td className="py-1.5 pr-2 text-slate-400">{row.stream}</td>
                  <td className="py-1.5 font-semibold text-emerald-300">{row.marks.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const EXAMPLE_CATEGORIES = [
  "All (12)",
  "Setup & Connect",
  "INSERT & Parameters",
  "SELECT & Fetch",
  "UPDATE & DELETE",
  "CBSE 5-Mark Board Programs",
];

export function CbseExamplesGallery() {
  const [selectedCat, setSelectedCat] = useState("All (12)");

  const visibleExamples = useMemo(() => {
    if (selectedCat === "All (12)") return CBSE_MYSQL_EXAMPLES;
    return CBSE_MYSQL_EXAMPLES.filter((e) => e.category === selectedCat);
  }, [selectedCat]);

  return (
    <section className="rounded-2xl bg-slate-900/90 border border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs font-mono font-bold uppercase text-emerald-400">
            CBSE Class XII (Code 083) Complete Worked Examples Bank
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            12 Exam-Ready Python-MySQL Programs with Outputs &amp; Marking Rules
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {EXAMPLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg border cursor-pointer transition ${
                selectedCat === cat
                  ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {visibleExamples.map((ex) => (
          <div
            key={ex.id}
            className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono mb-1">
                  <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-700/60 text-sky-300 font-bold">
                    {ex.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-300">
                    {ex.examWeight}
                  </span>
                  <span className="text-slate-400">{ex.syllabusTag}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{ex.title}</h3>
              </div>
              <SafeCopyButton text={ex.code} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              <pre className="lg:col-span-3 rounded-xl bg-slate-900/90 border border-slate-800 p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                {ex.code}
              </pre>
              <div className="lg:col-span-2 flex flex-col justify-between gap-3">
                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                    Sample Console Output
                  </div>
                  <pre className="font-mono text-xs text-amber-200 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {ex.output}
                  </pre>
                </div>
                <div className="rounded-xl bg-sky-950/35 border border-sky-700/40 p-3 text-xs text-sky-200 leading-relaxed">
                  <strong className="text-sky-300">CBSE Examiner Tip:</strong> {ex.boardTip}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TopicExtraExamplesBlock({ topicIndex }) {
  const list = TOPIC_EXTRA_EXAMPLES[topicIndex];
  if (!list || list.length === 0) return null;

  return (
    <section className="bg-slate-800/60 border border-sky-500/35 rounded-xl p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase font-bold text-sky-400">
            CBSE Class XII Practical Examples · Topic {topicIndex}
          </span>
          <h2 className="text-xl font-bold text-white">
            Additional Solved Python-MySQL Examples &amp; Outputs
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {list.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-cyan-300">{item.title}</h3>
              <SafeCopyButton text={item.code} />
            </div>
            <pre className="rounded-lg bg-slate-900 border border-slate-800 p-3 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
              {item.code}
            </pre>
            <div className="rounded-lg bg-slate-900/70 border border-slate-800 p-2.5">
              <div className="text-[10px] font-mono uppercase text-amber-400 mb-1">
                Expected Output
              </div>
              <pre className="font-mono text-xs text-amber-200 whitespace-pre-wrap leading-relaxed">
                {item.output}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
