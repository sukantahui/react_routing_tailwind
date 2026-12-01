import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ClassroomLabDialogueSukantaSirDemo.c?raw";

const BASE_ADDR = 0x1000;

const TYPE_CONFIGS = {
  int: { label: "int", size: 4, initialValues: [15, 30, 45, 60, 75] },
  char: { label: "char", size: 1, initialValues: [65, 66, 67, 68, 69] },
  double: { label: "double", size: 8, initialValues: [12, 24, 36, 48, 60] },
};

const FORM_OPTIONS = [
  { id: "arr_i", badge: "Standard Subscript", color: "cyan" },
  { id: "ptr_add", badge: "Pointer + Index", color: "sky" },
  { id: "add_ptr", badge: "Index + Pointer", color: "emerald" },
  { id: "i_arr", badge: "Reversed Subscript", color: "amber" },
];

const toHex = (num) => "0x" + num.toString(16).toUpperCase().padStart(4, "0");

export default function Topic5() {
  const sectionRefs = useRef([]);

  // Interactive Pointer-Addition Equivalence Explorer State
  const [elemType, setElemType] = useState("int");
  const [values, setValues] = useState(TYPE_CONFIGS.int.initialValues);
  const [selectedIndex, setSelectedIndex] = useState(2);
  const [activeForms, setActiveForms] = useState(["arr_i", "ptr_add", "add_ptr", "i_arr"]);
  const [focusedForm, setFocusedForm] = useState("arr_i");
  const [showPrecedenceTrap, setShowPrecedenceTrap] = useState(false);
  const [writeInput, setWriteInput] = useState("99");
  const [statusMessage, setStatusMessage] = useState(
    "Index i = 2 selected: arr[2], *(arr + 2), *(2 + arr), and 2[arr] all lower to 0x1000 + 2 * 4 = 0x1008."
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.08 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const typeInfo = TYPE_CONFIGS[elemType];
  const elemSize = typeInfo.size;
  const byteOffset = selectedIndex * elemSize;
  const targetAddr = BASE_ADDR + byteOffset;
  const currentVal = values[selectedIndex];

  const formatFormText = (formId, idx) => {
    if (formId === "arr_i") return `arr[${idx}]`;
    if (formId === "ptr_add") return `*(arr + ${idx})`;
    if (formId === "add_ptr") return `*(${idx} + arr)`;
    return `${idx}[arr]`;
  };

  const getDesugarPipeline = (formId, idx) => {
    if (formId === "arr_i") {
      return {
        source: `arr[${idx}]`,
        cRule: `*((arr) + (${idx}))`,
        scaled: `*(${toHex(BASE_ADDR)} + ${idx} * sizeof(${typeInfo.label}))`,
        resolved: `*(${toHex(BASE_ADDR)} + ${idx} * ${elemSize}) → *(${toHex(targetAddr)})`,
      };
    }
    if (formId === "ptr_add") {
      return {
        source: `*(arr + ${idx})`,
        cRule: `Already pointer addition: *(arr + ${idx})`,
        scaled: `*(${toHex(BASE_ADDR)} + ${idx} * sizeof(${typeInfo.label}))`,
        resolved: `*(${toHex(BASE_ADDR)} + ${idx} * ${elemSize}) → *(${toHex(targetAddr)})`,
      };
    }
    if (formId === "add_ptr") {
      return {
        source: `*(${idx} + arr)`,
        cRule: `Commutative swap → *(arr + ${idx})`,
        scaled: `*(${idx} * sizeof(${typeInfo.label}) + ${toHex(BASE_ADDR)})`,
        resolved: `*(${idx} * ${elemSize} + ${toHex(BASE_ADDR)}) → *(${toHex(targetAddr)})`,
      };
    }
    return {
      source: `${idx}[arr]`,
      cRule: `*((${idx}) + (arr)) → *(arr + ${idx})`,
      scaled: `*(${idx} * sizeof(${typeInfo.label}) + ${toHex(BASE_ADDR)})`,
      resolved: `*(${idx} * ${elemSize} + ${toHex(BASE_ADDR)}) → *(${toHex(targetAddr)})`,
    };
  };

  const handleSelectIndex = (idx) => {
    setSelectedIndex(idx);
    const offset = idx * elemSize;
    const addr = BASE_ADDR + offset;
    setStatusMessage(
      `Picked i = ${idx}: All toggled forms compute ${toHex(BASE_ADDR)} + ${idx} * ${elemSize} = ${toHex(addr)} (value ${values[idx]}).`
    );
  };

  const handleToggleForm = (formId) => {
    setFocusedForm(formId);
    setActiveForms((prev) => {
      if (prev.includes(formId)) {
        if (prev.length === 1) return prev; // Keep at least 1 active
        const next = prev.filter((f) => f !== formId);
        setFocusedForm(next[0]);
        return next;
      }
      return [...prev, formId];
    });
    setStatusMessage(
      `Inspecting ${formatFormText(formId, selectedIndex)}: compiler lowers it to Base (${toHex(BASE_ADDR)}) + ${selectedIndex} * ${elemSize} = ${toHex(targetAddr)}.`
    );
  };

  const handleSwitchType = (nextType) => {
    setElemType(nextType);
    const nextCfg = TYPE_CONFIGS[nextType];
    setValues(nextCfg.initialValues);
    const addr = BASE_ADDR + selectedIndex * nextCfg.size;
    setStatusMessage(
      `Switched array type to ${nextCfg.label} (sizeof(${nextCfg.label}) = ${nextCfg.size} B). At i = ${selectedIndex}, address is ${toHex(addr)}.`
    );
  };

  const handleWriteViaFocusedForm = () => {
    const parsed = parseInt(writeInput, 10);
    if (isNaN(parsed)) {
      setStatusMessage("Enter a valid integer value to assign through the selected expression.");
      return;
    }
    const updated = [...values];
    updated[selectedIndex] = parsed;
    setValues(updated);
    const expr = formatFormText(focusedForm, selectedIndex);
    setStatusMessage(
      `Executed ${expr} = ${parsed}; → wrote ${parsed} into ${toHex(targetAddr)}. Every other equivalent form now reads ${parsed}!`
    );
  };

  const handleReset = () => {
    setElemType("int");
    setValues(TYPE_CONFIGS.int.initialValues);
    setSelectedIndex(2);
    setActiveForms(["arr_i", "ptr_add", "add_ptr", "i_arr"]);
    setFocusedForm("arr_i");
    setShowPrecedenceTrap(false);
    setWriteInput("99");
    setStatusMessage(
      "Reset to int arr[5] at Base 0x1000 (sizeof(int) = 4 B), i = 2 → Target 0x1008."
    );
  };

  const activePipeline = getDesugarPipeline(focusedForm, selectedIndex);
  const trapResult = values[0] + selectedIndex;

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Module 001_001 · Topic 5</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Classroom Lab Dialogue: Sukanta Sir &amp; Barrackpore Students on arr[i] vs *(arr + i) vs i[arr] Equivalence in C
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover why C treats <code className="text-cyan-300 font-mono">arr[i]</code>,{" "}
            <code className="text-sky-300 font-mono">*(arr + i)</code>,{" "}
            <code className="text-emerald-300 font-mono">*(i + arr)</code>, and{" "}
            <code className="text-amber-300 font-mono">i[arr]</code> as the exact same memory address calculation—and how to avoid the sneaky operator-precedence and decay traps!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course: DSA-C-101
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🏘️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The Street Plot Analogy &amp; Classroom Dialogue
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            {/* 3 Analogy Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. House Number + Plot Width</div>
                <p className="leading-relaxed">
                  Picture 5 identical houses on a street. Each plot is <strong>4 bytes</strong> wide (<code className="text-cyan-300 font-mono">sizeof(int)</code>), and House #0 sits at <code className="text-sky-300 font-mono">0x1000</code>. Stepping <code className="font-mono">i</code> houses ahead means jumping <code className="text-emerald-300 font-mono">i * 4</code> bytes—never <code className="font-mono">i</code> single bytes!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Brackets Are Just Shorthand</div>
                <p className="leading-relaxed">
                  The CPU has no special &quot;array bracket&quot; instruction. The C compiler literally rewrites <code className="text-cyan-300 font-mono">E1[E2]</code> into <code className="text-sky-300 font-mono">*((E1) + (E2))</code> before generating machine code.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Addition Doesn&apos;t Care About Order</div>
                <p className="leading-relaxed">
                  Saying &quot;start at House 0x1000 and walk 2 plots&quot; (<code className="font-mono">arr + 2</code>) lands at the exact same door as &quot;walk 2 plots from House 0x1000&quot; (<code className="font-mono">2 + arr</code>). That single fact explains <code className="text-amber-300 font-mono">2[arr]</code>!
                </p>
              </div>
            </div>

            {/* Barrackpore Lab Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3.5">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Dialogue
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &quot;Sir, I typed <code className="text-amber-300 font-mono">2[arr]</code> by mistake during today&apos;s lab test, and GCC didn&apos;t throw an error—it printed <code className="text-cyan-300 font-mono">arr[2]</code>! How can an integer have square brackets?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Great catch, Swadeep! Remember the C Standard rule: <code className="text-sky-300 font-mono">E1[E2]</code> is strictly defined as <code className="text-sky-300 font-mono">*((E1) + (E2))</code>. So <code className="font-mono">arr[2]</code> becomes <code className="font-mono">*(arr + 2)</code>, addition is commutative so that equals <code className="font-mono">*(2 + arr)</code>, and applying the bracket rule in reverse gives <code className="text-amber-300 font-mono">2[arr]</code>!&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>
                    &quot;Wait Sir, earlier I omitted the parentheses and wrote <code className="text-rose-300 font-mono">*arr + 2</code> instead of <code className="text-emerald-300 font-mono">*(arr + 2)</code>, and got 17 instead of 45! Why?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Because unary <code className="font-mono">*</code> binds tighter than <code className="font-mono">+</code>! Without parentheses, <code className="text-rose-300 font-mono">*arr + 2</code> means <code className="font-mono">(*arr) + 2</code>—it reads <code className="font-mono">arr[0]</code> (15) and adds the number 2 to get 17.&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-purple-400">Abhronila:</strong>{" "}
                  <em>
                    &quot;Does that mean <code className="font-mono">arr</code> IS literally a pointer variable? Why did <code className="font-mono">sizeof(arr)</code> give 20 while <code className="font-mono">sizeof(p)</code> gave 8?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;An array is NOT a pointer—it <strong>decays</strong> into a pointer to its first element in arithmetic like <code className="font-mono">arr + 2</code>. Inside <code className="font-mono">sizeof(arr)</code> and <code className="font-mono">&amp;arr</code>, it stays the full 20-byte array!&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-amber-400">Debangshu:</strong>{" "}
                  <em>
                    &quot;Since <code className="font-mono">i[arr]</code> and <code className="font-mono">*(arr + i)</code> generate the exact same assembly, should we use <code className="font-mono">i[arr]</code> in our project code?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Never in production! Know <code className="font-mono">i[arr]</code> so you master how C compilers lower pointer arithmetic—and can ace tricky viva questions—but always write clean <code className="text-emerald-300 font-mono">arr[i]</code> for your teammates.&quot;
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE POINTER-ADDITION EQUIVALENCE EXPLORER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header & Live Stats */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Pointer-Addition Equivalence Explorer
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Pick index <code className="text-cyan-300 font-mono">i</code> and toggle{" "}
                  <code className="text-cyan-300 font-mono">arr[i]</code>,{" "}
                  <code className="text-sky-300 font-mono">*(arr + i)</code>,{" "}
                  <code className="text-emerald-300 font-mono">*(i + arr)</code>, and{" "}
                  <code className="text-amber-300 font-mono">i[arr]</code> to trace how the compiler lowers all 4 into{" "}
                  <code className="text-white font-mono">Base + i * sizeof({typeInfo.label})</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  Base: <strong className="text-white">{toHex(BASE_ADDR)}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400">
                  sizeof({typeInfo.label}): <strong className="text-white">{elemSize} B</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400">
                  Target: <strong className="text-white">{toHex(targetAddr)}</strong>
                </span>
              </div>
            </div>

            {/* Step 1: Pick Index i & Element Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  1. Pick Index <span className="text-cyan-300 font-bold">i</span> (or click a cell below)
                </div>
                <div className="flex flex-wrap gap-2">
                  {values.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-bold transition border ${
                        selectedIndex === idx
                          ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20"
                          : "bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500/50"
                      }`}
                    >
                      i = {idx}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  2. Element Type &amp; Stride (<span className="text-sky-300">sizeof(T)</span>)
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {Object.entries(TYPE_CONFIGS).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => handleSwitchType(key)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition border ${
                        elemType === key
                          ? "bg-sky-500 text-slate-950 border-sky-400"
                          : "bg-slate-900 text-slate-300 border-slate-700 hover:border-sky-500/50"
                      }`}
                    >
                      {cfg.label} ({cfg.size} B)
                    </button>
                  ))}
                  <button
                    onClick={() => setShowPrecedenceTrap((p) => !p)}
                    className={`ml-auto px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition border ${
                      showPrecedenceTrap
                        ? "bg-rose-500/20 text-rose-300 border-rose-500"
                        : "bg-slate-900 text-slate-400 border-slate-700 hover:text-rose-300"
                    }`}
                  >
                    {showPrecedenceTrap ? "Hide *arr + i Trap" : "Show *arr + i Trap"}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Toggle the 4 Equivalent Expressions */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  3. Toggle Expressions to Compare Compiler Lowering (click card to focus)
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveForms(["arr_i", "ptr_add", "add_ptr", "i_arr"])}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300 hover:bg-slate-800"
                  >
                    Enable All 4
                  </button>
                  <button
                    onClick={handleReset}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-400 hover:text-slate-200"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {FORM_OPTIONS.map((opt) => {
                  const isActive = activeForms.includes(opt.id);
                  const isFocused = focusedForm === opt.id;
                  const pipeline = getDesugarPipeline(opt.id, selectedIndex);

                  return (
                    <div
                      key={opt.id}
                      onClick={() => {
                        if (!isActive) {
                          handleToggleForm(opt.id);
                        } else {
                          setFocusedForm(opt.id);
                        }
                      }}
                      className={`cursor-pointer rounded-xl p-3.5 border transition-all ${
                        isActive
                          ? isFocused
                            ? "bg-cyan-950/50 border-cyan-400 shadow-lg shadow-cyan-950/60"
                            : "bg-slate-900 border-slate-700 hover:border-cyan-500/50"
                          : "bg-slate-950/40 border-slate-800/60 opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {opt.badge}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleForm(opt.id);
                          }}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            isActive
                              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                              : "bg-slate-900 border-slate-700 text-slate-400"
                          }`}
                        >
                          {isActive ? "ON" : "OFF"}
                        </button>
                      </div>

                      <div className="font-mono text-base font-bold text-white mb-1">
                        {pipeline.source}
                      </div>

                      {isActive ? (
                        <div className="space-y-1 text-[11px] font-mono">
                          <div className="text-sky-300 truncate" title={pipeline.cRule}>
                            {pipeline.cRule}
                          </div>
                          <div className="text-emerald-300">
                            → {toHex(targetAddr)} = <strong className="text-white">{currentVal}</strong>
                          </div>
                        </div>
                      ) : (
                        <div className="text-[11px] font-mono text-slate-500">
                          Toggled off — click to enable
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compiler Lowering Pipeline Box */}
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-4 sm:p-5 space-y-3">
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                Compiler Lowering Pipeline for{" "}
                <span className="text-white bg-cyan-950 px-2 py-0.5 rounded border border-cyan-700">
                  {activePipeline.source}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 mb-1">Step 1: C Source</div>
                  <div className="text-cyan-300 font-bold text-sm">{activePipeline.source}</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 mb-1">Step 2: Desugar / Swap</div>
                  <div className="text-sky-300 font-semibold">{activePipeline.cRule}</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 mb-1">Step 3: Address Math</div>
                  <div className="text-emerald-300 font-semibold">
                    {toHex(BASE_ADDR)} + {selectedIndex} * {elemSize} = {toHex(targetAddr)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-emerald-500/40">
                  <div className="text-[10px] text-slate-400 mb-1">Step 4: Dereference *</div>
                  <div className="text-amber-300 font-bold text-sm">
                    Read {elemSize}B → {currentVal}
                  </div>
                </div>
              </div>

              {/* Optional Precedence Trap Callout */}
              {showPrecedenceTrap && (
                <div className="mt-3 p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/50 text-xs font-mono space-y-1.5">
                  <div className="text-rose-300 font-bold">
                    ⚠️ Precedence Trap Comparison: *(arr + {selectedIndex}) vs *arr + {selectedIndex}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                    <div className="p-2 rounded bg-slate-950 border border-emerald-500/30">
                      <span className="text-emerald-300 font-bold">*(arr + {selectedIndex})</span>{" "}
                      → Jumps +{byteOffset} B to {toHex(targetAddr)} → Value ={" "}
                      <strong className="text-white">{currentVal}</strong>
                    </div>
                    <div className="p-2 rounded bg-slate-950 border border-rose-500/40">
                      <span className="text-rose-300 font-bold">*arr + {selectedIndex}</span>{" "}
                      → Parses as (*arr) + {selectedIndex} = {values[0]} + {selectedIndex} ={" "}
                      <strong className="text-rose-200">{trapResult}</strong> (WRONG ELEMENT!)
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Contiguous Memory Strip */}
            <div className="p-5 bg-slate-950/90 rounded-2xl border border-slate-800 space-y-4 overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-400">
                  Contiguous Memory Map ({typeInfo.label} arr[5] @ {toHex(BASE_ADDR)})
                </span>
                <span className="text-cyan-300">
                  Jump from arr: +{selectedIndex} slot{selectedIndex === 1 ? "" : "s"} (+{byteOffset} bytes)
                </span>
              </div>

              <div className="grid grid-cols-5 gap-3 min-w-[540px]">
                {values.map((val, idx) => {
                  const cellAddr = BASE_ADDR + idx * elemSize;
                  const cellOffset = idx * elemSize;
                  const isTarget = idx === selectedIndex;
                  const isBase = idx === 0;

                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => handleSelectIndex(idx)}
                      className={`text-left rounded-xl p-3 border transition-all ${
                        isTarget
                          ? "bg-cyan-950/60 border-cyan-400 shadow-lg shadow-cyan-950/70 scale-[1.03]"
                          : "bg-slate-900 border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                        <span className="text-slate-400">idx {idx}</span>
                        <span className={isTarget ? "text-cyan-300 font-bold" : "text-slate-500"}>
                          +{cellOffset} B
                        </span>
                      </div>
                      <div className="text-lg font-extrabold text-white font-mono text-center py-2 rounded-lg bg-slate-950/80 border border-slate-800">
                        {val}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                        <span className={isTarget ? "text-emerald-300 font-bold" : "text-sky-400"}>
                          {toHex(cellAddr)}
                        </span>
                        {isBase && (
                          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/40">
                            arr
                          </span>
                        )}
                        {isTarget && (
                          <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400">
                            target
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Write-Equivalence Tester */}
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-slate-400">
                  Test Write-Equivalence:
                </span>
                <code className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-300">
                  {formatFormText(focusedForm, selectedIndex)} =
                </code>
                <input
                  type="number"
                  value={writeInput}
                  onChange={(e) => setWriteInput(e.target.value)}
                  className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={handleWriteViaFocusedForm}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
                >
                  Assign Value
                </button>
              </div>
            </div>

            {/* Narration Bar */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span>💡</span>
              <span className="leading-relaxed">{statusMessage}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS, TRAPS & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics, Traps &amp; Complexity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ The 4-Way Equivalence Chain</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                By ISO C (6.5.2.1), <code className="font-mono text-cyan-300">E1[E2]</code> always expands to{" "}
                <code className="font-mono text-sky-300">*((E1) + (E2))</code>. Because pointer-plus-integer addition is commutative:
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1">
                <div>arr[i] &nbsp;&nbsp;&nbsp;&nbsp;=== *(arr + i)</div>
                <div>*(arr + i) === *(i + arr)</div>
                <div>*(i + arr) === i[arr]</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Automatic Type Scaling (sizeof)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Adding <code className="font-mono">i</code> to a pointer <code className="font-mono">T *p</code> never adds <code className="font-mono">i</code> raw bytes—the compiler multiplies <code className="font-mono">i</code> by <code className="text-sky-300 font-mono">sizeof(T)</code>:
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1">
                <div>char *c: &nbsp;&nbsp;c + 3 → Base + 3 * 1 = +3 B</div>
                <div>int *a: &nbsp;&nbsp;&nbsp;a + 3 → Base + 3 * 4 = +12 B</div>
                <div>double *d: d + 3 → Base + 3 * 8 = +24 B</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">3️⃣ Array Decay vs Whole-Array (&amp;arr)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                In most expressions <code className="font-mono">arr</code> decays to <code className="font-mono">int *</code>, EXCEPT inside <code className="text-amber-300 font-mono">sizeof(arr)</code> and <code className="text-amber-300 font-mono">&amp;arr</code>:
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>
                  <code className="font-mono text-cyan-300">arr + 1</code> jumps by <code className="font-mono">sizeof(int)</code> (+4 bytes).
                </li>
                <li>
                  <code className="font-mono text-amber-300">&amp;arr + 1</code> jumps by <code className="font-mono">sizeof(arr)</code> (+20 bytes for <code className="font-mono">int[5]</code>).
                </li>
                <li>
                  <code className="font-mono text-rose-300">arr++</code> fails to compile because <code className="font-mono">arr</code> is not a modifiable pointer variable.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps &amp; Corner Cases</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Precedence trap:</strong> <code className="font-mono text-rose-300">*arr + i</code> means <code className="font-mono">(*arr) + i</code>, NOT <code className="font-mono">*(arr + i)</code>.
                </li>
                <li>
                  <strong>Adding two pointers:</strong> <code className="font-mono text-rose-300">p + q</code> is illegal; only <code className="font-mono">p + int</code> or <code className="font-mono">p - q</code> is valid.
                </li>
                <li>
                  <strong>Out-of-bounds UB:</strong> Computing <code className="font-mono">arr + n</code> (one past the end) is legal for comparison, but dereferencing it is Undefined Behavior.
                </li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 overflow-x-auto">
            <h3 className="text-lg font-bold text-emerald-400">⏱️ Time &amp; Space Complexity Summary</h3>
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Expression Form</th>
                  <th className="py-2 pr-4">Lowered Address Formula</th>
                  <th className="py-2 pr-4">Time</th>
                  <th className="py-2">Extra Space</th>
                </tr>
              </thead>
              <tbody className="text-slate-200 divide-y divide-slate-800/70">
                <tr>
                  <td className="py-2 pr-4 text-cyan-300">arr[i]</td>
                  <td className="py-2 pr-4">Base + i * sizeof(T)</td>
                  <td className="py-2 pr-4 text-emerald-400">O(1)</td>
                  <td className="py-2">O(1)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-sky-300">*(arr + i)</td>
                  <td className="py-2 pr-4">Base + i * sizeof(T)</td>
                  <td className="py-2 pr-4 text-emerald-400">O(1)</td>
                  <td className="py-2">O(1)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-emerald-300">*(i + arr)</td>
                  <td className="py-2 pr-4">Base + i * sizeof(T)</td>
                  <td className="py-2 pr-4 text-emerald-400">O(1)</td>
                  <td className="py-2">O(1)</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-amber-300">i[arr]</td>
                  <td className="py-2 pr-4">Base + i * sizeof(T)</td>
                  <td className="py-2 pr-4 text-emerald-400">O(1)</td>
                  <td className="py-2">O(1)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="ClassroomLabDialogueSukantaSirDemo.c"
          />
        </section>

        {/* SECTION 6: FAQS / 25 MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: arr[i] vs *(arr + i) vs *(i + arr) vs i[arr] Equivalence in C"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
