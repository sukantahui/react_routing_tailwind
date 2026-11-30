import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/infix_postfix_demo.c?raw";

const PRESETS = [
  { label: "(A+B)*C-D", expr: "(A+B)*C-D", tag: "Classic Symbolic" },
  { label: "(3+4)*2-5", expr: "(3+4)*2-5", tag: "Evaluatable" },
  { label: "A^B^C+D*E", expr: "A^B^C+D*E", tag: "Right-Assoc ^" },
  { label: "(12+3)*4-10/2", expr: "(12+3)*4-10/2", tag: "Multi-Digit" },
];

const OPERATORS = new Set(["+", "-", "*", "/", "^"]);

function getPrecedence(op) {
  if (op === "+" || op === "-") return 1;
  if (op === "*" || op === "/") return 2;
  if (op === "^") return 3;
  return 0;
}

function isRightAssociative(op) {
  return op === "^";
}

function tokenizeInfix(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let num = "";
      while (i < input.length && /[0-9]/.test(input[i])) {
        num += input[i];
        i++;
      }
      tokens.push({ type: "operand", value: num, isNumeric: true });
      continue;
    }
    if (/[A-Za-z]/.test(ch)) {
      let id = "";
      while (i < input.length && /[A-Za-z0-9]/.test(input[i])) {
        id += input[i];
        i++;
      }
      tokens.push({ type: "operand", value: id, isNumeric: false });
      continue;
    }
    if (ch === "(") {
      tokens.push({ type: "lparen", value: "(" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen", value: ")" });
      i++;
      continue;
    }
    if (OPERATORS.has(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }
    return { error: `Unsupported character '${ch}'. Use operands, +, -, *, /, ^, and ( ).`, tokens: [] };
  }

  if (tokens.length === 0) {
    return { error: "Please enter an infix expression such as (3+4)*2-5.", tokens: [] };
  }

  let depth = 0;
  for (let idx = 0; idx < tokens.length; idx++) {
    const t = tokens[idx];
    const prev = idx > 0 ? tokens[idx - 1] : null;
    if (t.type === "lparen") {
      depth++;
      if (prev && (prev.type === "operand" || prev.type === "rparen")) {
        return { error: "Missing operator before '('. Try writing A*(B+C) instead of A(B+C).", tokens: [] };
      }
    } else if (t.type === "rparen") {
      depth--;
      if (depth < 0) {
        return { error: "Unmatched ')' found. Check your parentheses balance.", tokens: [] };
      }
      if (!prev || prev.type === "lparen" || prev.type === "op") {
        return { error: "Invalid token before ')'. Avoid empty () or trailing operators.", tokens: [] };
      }
    } else if (t.type === "op") {
      if (!prev || prev.type === "lparen" || prev.type === "op") {
        return { error: `Operator '${t.value}' is missing a left operand.`, tokens: [] };
      }
      if (idx === tokens.length - 1) {
        return { error: `Expression cannot end with operator '${t.value}'.`, tokens: [] };
      }
    } else if (t.type === "operand") {
      if (prev && (prev.type === "operand" || prev.type === "rparen")) {
        return { error: `Missing operator before '${t.value}'.`, tokens: [] };
      }
    }
  }

  if (depth !== 0) {
    return { error: "Unclosed '(' found. Add a matching ')' before converting.", tokens: [] };
  }

  return { error: null, tokens };
}

function buildShuntingYardSteps(tokens) {
  const steps = [];
  const stack = [];
  const output = [];

  steps.push({
    tokenIdx: -1,
    currentToken: null,
    stack: [],
    output: [],
    ruleTag: "READY",
    message: "Ready to scan left-to-right. Operator stack and Postfix output are empty.",
  });

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];

    if (tok.type === "operand") {
      output.push(tok);
      steps.push({
        tokenIdx: i,
        currentToken: tok,
        stack: [...stack],
        output: [...output],
        ruleTag: "OPERAND → OUTPUT",
        message: `Operand '${tok.value}' rolls straight onto the Postfix output track.`,
      });
    } else if (tok.type === "lparen") {
      stack.push(tok.value);
      steps.push({
        tokenIdx: i,
        currentToken: tok,
        stack: [...stack],
        output: [...output],
        ruleTag: "PUSH '(' BARRIER",
        message: "Left parenthesis '(' pushed onto the operator stack as a temporary wall.",
      });
    } else if (tok.type === "rparen") {
      while (stack.length > 0 && stack[stack.length - 1] !== "(") {
        const popped = stack.pop();
        output.push({ type: "op", value: popped });
        steps.push({
          tokenIdx: i,
          currentToken: tok,
          stack: [...stack],
          output: [...output],
          ruleTag: "POP UNTIL '('",
          message: `Saw ')': popped '${popped}' from stack to output while hunting for '('.`,
        });
      }
      if (stack.length > 0 && stack[stack.length - 1] === "(") {
        stack.pop();
        steps.push({
          tokenIdx: i,
          currentToken: tok,
          stack: [...stack],
          output: [...output],
          ruleTag: "DISCARD '('",
          message: "Matched '(' found on stack: popped and discarded both parentheses!",
        });
      }
    } else if (tok.type === "op") {
      while (stack.length > 0 && stack[stack.length - 1] !== "(") {
        const topOp = stack[stack.length - 1];
        const pTop = getPrecedence(topOp);
        const pCur = getPrecedence(tok.value);
        const shouldPop = pTop > pCur || (pTop === pCur && !isRightAssociative(tok.value));

        if (!shouldPop) {
          break;
        }
        stack.pop();
        output.push({ type: "op", value: topOp });
        steps.push({
          tokenIdx: i,
          currentToken: tok,
          stack: [...stack],
          output: [...output],
          ruleTag: pTop > pCur ? "HIGHER PREC POP" : "LEFT-ASSOC POP",
          message:
            pTop > pCur
              ? `'${topOp}' (prec ${pTop}) beats '${tok.value}' (prec ${pCur}) → pop '${topOp}' to output.`
              : `Equal prec (${pTop}) & left-associative '${tok.value}' → pop '${topOp}' to output first.`,
        });
      }

      const topAfter = stack.length > 0 ? stack[stack.length - 1] : null;
      const rightAssocHold =
        topAfter && topAfter !== "(" && getPrecedence(topAfter) === getPrecedence(tok.value) && isRightAssociative(tok.value);

      stack.push(tok.value);
      steps.push({
        tokenIdx: i,
        currentToken: tok,
        stack: [...stack],
        output: [...output],
        ruleTag: rightAssocHold ? "RIGHT-ASSOC PUSH" : "PUSH OPERATOR",
        message: rightAssocHold
          ? `'${tok.value}' is right-associative, so we keep '${topAfter}' waiting and push '${tok.value}' above it.`
          : `Pushed operator '${tok.value}' (prec ${getPrecedence(tok.value)}) onto the operator stack.`,
      });
    }
  }

  while (stack.length > 0) {
    const popped = stack.pop();
    output.push({ type: "op", value: popped });
    steps.push({
      tokenIdx: tokens.length,
      currentToken: null,
      stack: [...stack],
      output: [...output],
      ruleTag: "FLUSH STACK",
      message: `End of expression: flushed remaining operator '${popped}' from stack to output.`,
    });
  }

  return steps;
}

function buildPrefixFromTokens(tokens) {
  const reversed = [...tokens].reverse().map((t) => {
    if (t.type === "lparen") return { type: "rparen", value: ")" };
    if (t.type === "rparen") return { type: "lparen", value: "(" };
    return t;
  });

  const stack = [];
  const out = [];

  for (const tok of reversed) {
    if (tok.type === "operand") {
      out.push(tok.value);
    } else if (tok.type === "lparen") {
      stack.push("(");
    } else if (tok.type === "rparen") {
      while (stack.length > 0 && stack[stack.length - 1] !== "(") {
        out.push(stack.pop());
      }
      if (stack.length > 0) stack.pop();
    } else if (tok.type === "op") {
      while (stack.length > 0 && stack[stack.length - 1] !== "(") {
        const topOp = stack[stack.length - 1];
        const pTop = getPrecedence(topOp);
        const pCur = getPrecedence(tok.value);
        if (pTop > pCur || (pTop === pCur && isRightAssociative(tok.value))) {
          out.push(stack.pop());
        } else {
          break;
        }
      }
      stack.push(tok.value);
    }
  }
  while (stack.length > 0) {
    out.push(stack.pop());
  }
  return out.reverse().join(" ");
}

function buildEvalSteps(postfixTokens) {
  const steps = [];
  const valStack = [];

  steps.push({
    tokenIdx: -1,
    currentToken: null,
    valStack: [],
    operationText: null,
    ruleTag: "READY",
    message: "Value stack is empty. Scan Postfix tokens left-to-right to evaluate.",
  });

  for (let i = 0; i < postfixTokens.length; i++) {
    const tok = postfixTokens[i];
    if (tok.type === "operand") {
      const num = Number(tok.value);
      valStack.push(num);
      steps.push({
        tokenIdx: i,
        currentToken: tok,
        valStack: [...valStack],
        operationText: null,
        ruleTag: "PUSH NUMBER",
        message: `Read operand ${num} → pushed ${num} onto the value stack.`,
      });
    } else if (tok.type === "op") {
      const right = valStack.pop();
      const left = valStack.pop();
      let res = 0;
      if (tok.value === "+") res = left + right;
      else if (tok.value === "-") res = left - right;
      else if (tok.value === "*") res = left * right;
      else if (tok.value === "/") res = right === 0 ? NaN : Math.trunc(left / right);
      else if (tok.value === "^") res = Math.pow(left, right);

      valStack.push(res);
      const calcText = Number.isNaN(res)
        ? `${left} / 0 = Undefined`
        : `${left} ${tok.value} ${right} = ${res}`;
      steps.push({
        tokenIdx: i,
        currentToken: tok,
        valStack: [...valStack],
        operationText: { left, op: tok.value, right, res, text: calcText },
        ruleTag: "POP 2 → COMPUTE",
        message: `Operator '${tok.value}': 1st pop = ${right} (right), 2nd pop = ${left} (left) → ${calcText}. Pushed ${res}.`,
      });
    }
  }

  return steps;
}

export default function Topic1() {
  const sectionRefs = useRef([]);

  const [exprInput, setExprInput] = useState("(A+B)*C-D");
  const [activeExpr, setActiveExpr] = useState("(A+B)*C-D");
  const [inputError, setInputError] = useState(null);

  const [mode, setMode] = useState("convert"); // "convert" | "evaluate"
  const [stepIdx, setStepIdx] = useState(0);
  const [evalStepIdx, setEvalStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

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

  const parsed = useMemo(() => tokenizeInfix(activeExpr), [activeExpr]);
  const shuntingSteps = useMemo(() => buildShuntingYardSteps(parsed.tokens), [parsed.tokens]);
  const finalPostfixTokens = useMemo(
    () => (shuntingSteps.length > 0 ? shuntingSteps[shuntingSteps.length - 1].output : []),
    [shuntingSteps]
  );
  const prefixString = useMemo(
    () => (parsed.tokens.length > 0 ? buildPrefixFromTokens(parsed.tokens) : ""),
    [parsed.tokens]
  );
  const isAllNumeric = useMemo(
    () =>
      parsed.tokens.length > 0 &&
      parsed.tokens.every((t) => t.type !== "operand" || t.isNumeric),
    [parsed.tokens]
  );
  const evalSteps = useMemo(
    () => (isAllNumeric ? buildEvalSteps(finalPostfixTokens) : []),
    [isAllNumeric, finalPostfixTokens]
  );

  const currentStep = shuntingSteps[Math.min(stepIdx, shuntingSteps.length - 1)] || shuntingSteps[0];
  const currentEvalStep = evalSteps[Math.min(evalStepIdx, Math.max(evalSteps.length - 1, 0))];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      if (mode === "convert") {
        setStepIdx((prev) => {
          if (prev >= shuntingSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      } else {
        setEvalStepIdx((prev) => {
          if (prev >= evalSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }
    }, 850);
    return () => clearInterval(timer);
  }, [isPlaying, mode, shuntingSteps.length, evalSteps.length]);

  const applyExpression = (rawExpr, targetMode = "convert") => {
    const check = tokenizeInfix(rawExpr);
    if (check.error) {
      setInputError(check.error);
      setIsPlaying(false);
      return;
    }
    setInputError(null);
    setExprInput(rawExpr);
    setActiveExpr(rawExpr);
    setStepIdx(0);
    setEvalStepIdx(0);
    setIsPlaying(false);
    setMode(targetMode);
  };

  const handleLoadCustom = (e) => {
    e.preventDefault();
    applyExpression(exprInput, "convert");
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    if (mode === "convert") {
      setStepIdx((p) => Math.min(p + 1, shuntingSteps.length - 1));
    } else {
      setEvalStepIdx((p) => Math.min(p + 1, evalSteps.length - 1));
    }
  };

  const handleStepPrev = () => {
    setIsPlaying(false);
    if (mode === "convert") {
      setStepIdx((p) => Math.max(p - 1, 0));
    } else {
      setEvalStepIdx((p) => Math.max(p - 1, 0));
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    if (mode === "convert") setStepIdx(0);
    else setEvalStepIdx(0);
  };

  const handleJumpEnd = () => {
    setIsPlaying(false);
    if (mode === "convert") setStepIdx(shuntingSteps.length - 1);
    else setEvalStepIdx(evalSteps.length - 1);
  };

  const conversionDone = stepIdx === shuntingSteps.length - 1;
  const evalDone = evalSteps.length > 0 && evalStepIdx === evalSteps.length - 1;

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
            <span>🚂</span>
            <span>DSA Module 001_003 · Topic 1</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Expression Parsing Engine: Infix to Postfix/Prefix Conversion &amp; Postfix Evaluation
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover how Dijkstra's Shunting-Yard Algorithm uses a single operator stack to strip away parentheses, obey precedence, and prepare math expressions for blazing-fast stack evaluation.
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

        {/* SECTION 2: TEACHER'S DESK & RAILWAY SHUNTING-YARD ANALOGY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🛤️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Railway Shunting-Yard Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Main Track (Operands)</div>
                <p className="leading-relaxed">
                  Numbers and variables like <code className="text-cyan-300 font-mono">A, B, 3, 4</code> are cargo wagons. They never wait on the siding—they roll straight onto the <strong>Postfix Output Track</strong> in the exact order they arrive!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-amber-400 font-bold">2. Siding Track (Operator Stack)</div>
                <p className="leading-relaxed">
                  Operators (<code className="text-amber-300 font-mono">+ - * / ^</code>) are engines parked on a dead-end siding track. A weak engine like <code className="font-mono">+</code> cannot jump ahead of <code className="font-mono">*</code>; <code className="font-mono">*</code> must leave the siding first!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Why Postfix Wins</div>
                <p className="leading-relaxed">
                  Once converted to <code className="text-emerald-300 font-mono">A B + C * D -</code>, there are <strong>zero parentheses</strong> and <strong>zero precedence rules</strong> left. A CPU evaluates it in one clean pass!
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>"Sir, why can't a computer just solve <code className="text-cyan-300 font-mono">(3+4)*2-5</code> directly from left to right?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"If a dumb left-to-right scanner sees <code className="font-mono">3 + 4 * 2</code>, it would add <code className="font-mono">3 + 4 = 7</code> before noticing <code className="font-mono">* 2</code> waiting ahead! Putting <code className="font-mono">+</code> on a stack delays it until <code className="font-mono">4 * 2</code> finishes."</em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>"And what about <code className="text-amber-300 font-mono">A ^ B ^ C</code>? Shouldn't the second <code className="font-mono">^</code> pop the first <code className="font-mono">^</code> just like <code className="font-mono">+</code> pops <code className="font-mono">+</code>?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Great catch, Tuhina! Power <code className="font-mono">^</code> is <strong>right-associative</strong>: <code className="font-mono">2^3^2</code> means <code className="font-mono">2^(3^2) = 512</code>, not <code className="font-mono">(2^3)^2 = 64</code>. So when <code className="font-mono">^</code> meets <code className="font-mono">^</code>, we do NOT pop!"</em>
                </p>
                <p>
                  <strong className="text-amber-300">Abhronila:</strong>{" "}
                  <em>"And when evaluating <code className="font-mono">10 3 -</code>, Debangshu got <code className="font-mono">-7</code> yesterday because he popped <code className="font-mono">left</code> first instead of <code className="font-mono">right</code>!"</em>
                </p>
                <p>
                  <strong className="text-purple-300">Debangshu:</strong>{" "}
                  <em>"Lesson learned forever: the first value popped from the stack is ALWAYS the <strong>right</strong> operand, and the second pop is the <strong>left</strong> operand!"</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE SHUNTING-YARD + POSTFIX EVALUATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>⚙️</span> Step-by-Step Shunting-Yard Converter &amp; Postfix Evaluator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Pick a preset or type your own infix expression to trace the current token, operator stack, postfix output, and numeric evaluation.
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setMode("convert");
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    mode === "convert"
                      ? "bg-cyan-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  1. Infix → Postfix
                </button>
                <button
                  onClick={() => {
                    if (!isAllNumeric) return;
                    setIsPlaying(false);
                    setMode("evaluate");
                  }}
                  disabled={!isAllNumeric}
                  title={isAllNumeric ? "Step through Postfix Evaluation" : "Switch to a numeric preset like (3+4)*2-5 to evaluate"}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    mode === "evaluate"
                      ? "bg-emerald-500 text-slate-950 shadow"
                      : isAllNumeric
                      ? "text-emerald-300 hover:bg-emerald-950/50"
                      : "text-slate-600 cursor-not-allowed"
                  }`}
                >
                  2. Evaluate Postfix
                </button>
              </div>
            </div>

            {/* Preset Bar & Custom Expression Form */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 mr-1">Presets:</span>
                {PRESETS.map((p) => {
                  const isActive = activeExpr === p.expr;
                  return (
                    <button
                      key={p.expr}
                      onClick={() => applyExpression(p.expr, "convert")}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition flex items-center gap-2 ${
                        isActive
                          ? "bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      <span className="font-bold">{p.label}</span>
                      <span className="text-[10px] text-slate-400 hidden sm:inline">({p.tag})</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleLoadCustom} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={exprInput}
                  onChange={(e) => setExprInput(e.target.value)}
                  placeholder="Type infix, e.g. (3+4)*2-5 or A+B*C"
                  aria-label="Infix expression input"
                  className="flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs sm:text-sm transition"
                >
                  Load Expression
                </button>
              </form>

              {inputError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs font-mono">
                  ⚠️ {inputError}
                </div>
              )}
            </div>

            {mode === "convert" ? (
              <>
                {/* Infix Token Tape */}
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>INFIX INPUT TAPE (LEFT → RIGHT)</span>
                    <span>
                      Step {stepIdx} / {shuntingSteps.length - 1}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {parsed.tokens.map((tok, idx) => {
                      const isCurrent = currentStep.tokenIdx === idx;
                      const isPast = currentStep.tokenIdx > idx;
                      return (
                        <div
                          key={`${tok.value}-${idx}`}
                          className={`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${
                            isCurrent
                              ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/70"
                              : isPast
                              ? "bg-slate-900/50 border-slate-800 text-slate-500"
                              : "bg-slate-900 border-slate-700 text-slate-200"
                          }`}
                        >
                          {isCurrent && (
                            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded bg-cyan-400 text-slate-950 text-[9px] font-extrabold uppercase">
                              Curr
                            </span>
                          )}
                          {tok.value}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Main 3-Column Stage: Current Token | Operator Stack | Postfix Output */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Current Token & Rule Card */}
                  <div className="md:col-span-3 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Current Token
                    </div>
                    <div className="flex items-center justify-center py-3">
                      <div className="w-16 h-16 rounded-2xl bg-cyan-950/60 border-2 border-cyan-400/80 flex items-center justify-center text-2xl font-mono font-extrabold text-cyan-200 shadow-inner">
                        {currentStep.currentToken ? currentStep.currentToken.value : stepIdx === 0 ? "…" : "END"}
                      </div>
                    </div>
                    <div className="text-center">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-sky-950 border border-sky-700/60 text-sky-300 text-[10px] font-mono font-bold">
                        {currentStep.ruleTag}
                      </span>
                    </div>
                  </div>

                  {/* Operator Stack (LIFO Siding Track) */}
                  <div className="md:col-span-4 bg-slate-950 border border-amber-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-amber-300 uppercase tracking-wider font-bold">
                        Operator Stack (LIFO)
                      </span>
                      <span className="text-slate-500">Top ↑</span>
                    </div>

                    <div className="min-h-[130px] flex flex-col-reverse justify-start gap-1.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
                      {currentStep.stack.length === 0 ? (
                        <div className="m-auto text-xs font-mono text-slate-500 italic">
                          [ Stack Empty ]
                        </div>
                      ) : (
                        currentStep.stack.map((op, i) => {
                          const isTop = i === currentStep.stack.length - 1;
                          const isParen = op === "(";
                          return (
                            <div
                              key={`${op}-${i}`}
                              className={`flex items-center justify-between px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                                isTop
                                  ? "bg-amber-500/20 border-amber-400 text-amber-200"
                                  : isParen
                                  ? "bg-indigo-950/60 border-indigo-500/50 text-indigo-300"
                                  : "bg-slate-800 border-slate-700 text-slate-300"
                              }`}
                            >
                              <span>{op}</span>
                              <span className="text-[10px] text-slate-400">
                                {isTop ? "← TOP" : isParen ? "wall" : `prec ${getPrecedence(op)}`}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Postfix Output Queue */}
                  <div className="md:col-span-5 bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-emerald-300 uppercase tracking-wider font-bold">
                        Postfix Output (RPN)
                      </span>
                      <span className="text-slate-500">{currentStep.output.length} tokens</span>
                    </div>

                    <div className="min-h-[130px] p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-wrap content-start gap-2">
                      {currentStep.output.length === 0 ? (
                        <div className="m-auto text-xs font-mono text-slate-500 italic">
                          [ Output Empty ]
                        </div>
                      ) : (
                        currentStep.output.map((tok, i) => (
                          <span
                            key={`${tok.value}-${i}`}
                            className={`px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                              tok.type === "operand"
                                ? "bg-emerald-950/70 border-emerald-500/50 text-emerald-200"
                                : "bg-sky-950/70 border-sky-500/50 text-sky-200"
                            }`}
                          >
                            {tok.value}
                          </span>
                        ))
                      )}
                    </div>

                    <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
                      <span>String:</span>
                      <code className="text-emerald-300 font-bold">
                        {currentStep.output.map((t) => t.value).join(" ") || "—"}
                      </code>
                    </div>
                  </div>
                </div>

                {/* Completed Summary Banner (Postfix + Prefix + Evaluate CTA) */}
                {conversionDone && (
                  <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1 text-xs font-mono">
                      <div className="text-emerald-300 font-bold">
                        ✅ Conversion Complete!
                      </div>
                      <div className="text-slate-200">
                        Postfix: <span className="text-emerald-300 font-bold">{finalPostfixTokens.map((t) => t.value).join(" ")}</span>
                        {" · "}
                        Prefix: <span className="text-sky-300 font-bold">{prefixString}</span>
                      </div>
                    </div>
                    {isAllNumeric ? (
                      <button
                        onClick={() => {
                          setEvalStepIdx(0);
                          setMode("evaluate");
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition"
                      >
                        Evaluate This Postfix Step-by-Step →
                      </button>
                    ) : (
                      <button
                        onClick={() => applyExpression("(3+4)*2-5", "evaluate")}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 font-semibold text-xs transition"
                      >
                        Try Numeric (3+4)*2-5 in Evaluator →
                      </button>
                    )}
                  </div>
                )}
              </>
            ) : (
              /* PHASE 2: POSTFIX EVALUATOR */
              <>
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>POSTFIX TOKENS TO EVALUATE (LEFT → RIGHT)</span>
                    <span>
                      Step {evalStepIdx} / {Math.max(evalSteps.length - 1, 0)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {finalPostfixTokens.map((tok, idx) => {
                      const isCurrent = currentEvalStep && currentEvalStep.tokenIdx === idx;
                      const isPast = currentEvalStep && currentEvalStep.tokenIdx > idx;
                      return (
                        <div
                          key={`${tok.value}-${idx}`}
                          className={`relative px-3 py-2 rounded-xl font-mono text-sm font-bold border transition-all duration-200 ${
                            isCurrent
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 scale-110 shadow-lg"
                              : isPast
                              ? "bg-slate-900/50 border-slate-800 text-slate-500"
                              : "bg-slate-900 border-slate-700 text-slate-200"
                          }`}
                        >
                          {isCurrent && (
                            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 rounded bg-emerald-400 text-slate-950 text-[9px] font-extrabold uppercase">
                              Curr
                            </span>
                          )}
                          {tok.value}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* ALU / Pop Order Box */}
                  <div className="md:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-sky-300 font-bold uppercase">Stack ALU Operation</span>
                      <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]">
                        {currentEvalStep?.ruleTag}
                      </span>
                    </div>

                    {currentEvalStep?.operationText ? (
                      <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-500/40 space-y-2 font-mono text-center">
                        <div className="text-[11px] text-slate-400">
                          2nd Pop (Left) &nbsp;|&nbsp; Op &nbsp;|&nbsp; 1st Pop (Right)
                        </div>
                        <div className="text-xl sm:text-2xl font-extrabold text-white">
                          <span className="text-cyan-300">{currentEvalStep.operationText.left}</span>{" "}
                          <span className="text-amber-300">{currentEvalStep.operationText.op}</span>{" "}
                          <span className="text-rose-300">{currentEvalStep.operationText.right}</span>{" "}
                          ={" "}
                          <span className="text-emerald-300">{currentEvalStep.operationText.res}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs font-mono text-slate-400">
                        {currentEvalStep?.currentToken
                          ? `Pushing integer ${currentEvalStep.currentToken.value} directly onto Value Stack.`
                          : "Click Step Forward to push the first operand!"}
                      </div>
                    )}

                    {evalDone && (
                      <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/50 text-center font-mono text-sm text-emerald-200 font-bold">
                        Final Evaluated Result: {currentEvalStep.valStack[0]}
                      </div>
                    )}
                  </div>

                  {/* Value Stack */}
                  <div className="md:col-span-6 bg-slate-950 border border-emerald-500/30 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-300 font-bold uppercase">Value Stack (LIFO)</span>
                      <span className="text-slate-500">Top ↑</span>
                    </div>

                    <div className="min-h-[140px] flex flex-col-reverse justify-start gap-1.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800">
                      {!currentEvalStep || currentEvalStep.valStack.length === 0 ? (
                        <div className="m-auto text-xs font-mono text-slate-500 italic">
                          [ Value Stack Empty ]
                        </div>
                      ) : (
                        currentEvalStep.valStack.map((val, i) => {
                          const isTop = i === currentEvalStep.valStack.length - 1;
                          return (
                            <div
                              key={`${val}-${i}`}
                              className={`flex items-center justify-between px-4 py-2 rounded-lg font-mono text-sm font-bold border ${
                                isTop
                                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                                  : "bg-slate-800 border-slate-700 text-slate-300"
                              }`}
                            >
                              <span>{val}</span>
                              <span className="text-[10px] text-slate-400">
                                {isTop ? "← TOP" : `slot ${i}`}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={handleStepPrev}
                disabled={mode === "convert" ? stepIdx === 0 : evalStepIdx === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition"
              >
                ◀ Step Back
              </button>
              <button
                onClick={handleStepNext}
                disabled={mode === "convert" ? conversionDone : evalDone}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                Step Forward ▶
              </button>
              <button
                onClick={() => {
                  if (mode === "convert" && conversionDone) setStepIdx(0);
                  if (mode === "evaluate" && evalDone) setEvalStepIdx(0);
                  setIsPlaying((p) => !p);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                {isPlaying ? "⏸ Pause" : "▶ Auto-Play"}
              </button>
              <button
                onClick={handleJumpEnd}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition"
              >
                Skip to End ⏭
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs sm:text-sm transition"
              >
                Reset
              </button>
            </div>

            {/* Narration Bar */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span>💡</span>
              <span className="leading-relaxed">
                {mode === "convert" ? currentStep.message : currentEvalStep?.message}
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 4: MECHANICS, PREFIX CONVERSION & BEGINNER TRAPS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Core Mechanics, Prefix Bridge &amp; Common Traps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ The 4 Shunting-Yard Rules</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Operand:</strong> Append immediately to Postfix output.</li>
                <li><strong>Left Bracket <code className="font-mono text-indigo-300">(</code>:</strong> Push onto operator stack.</li>
                <li><strong>Right Bracket <code className="font-mono text-indigo-300">)</code>:</strong> Pop to output until <code className="font-mono">(</code>, then discard <code className="font-mono">(</code>.</li>
                <li><strong>Operator <code className="font-mono text-amber-300">op</code>:</strong> Pop while stack top has higher precedence, OR equal precedence and <code className="font-mono">op</code> is left-associative (<code className="font-mono">+ - * /</code>); then push <code className="font-mono">op</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Infix → Prefix (4-Step Reversal Trick)</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Reuse Shunting-Yard to produce Prefix (<code className="font-mono text-sky-300">* + A B C</code>) in 4 quick steps:
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1">
                <div>1. Reverse infix: (A+B)*C → C*)B+A(</div>
                <div>2. Swap brackets: C*(B+A)</div>
                <div>3. Run modified Postfix: C B A + *</div>
                <div>4. Reverse result: * + A B C</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">3️⃣ Precedence &amp; Associativity Table</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3">Operator</th>
                      <th className="py-2 pr-3">Level</th>
                      <th className="py-2">Associativity</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-200 divide-y divide-slate-800/70">
                    <tr>
                      <td className="py-2 pr-3 text-amber-300 font-bold">^ (Power)</td>
                      <td className="py-2 pr-3">3 (Highest)</td>
                      <td className="py-2 text-rose-300">Right-to-Left</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 text-sky-300 font-bold">*  /</td>
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 text-emerald-300">Left-to-Right</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 text-cyan-300 font-bold">+  -</td>
                      <td className="py-2 pr-3">1 (Lowest)</td>
                      <td className="py-2 text-emerald-300">Left-to-Right</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Swapping operands on <code className="font-mono">-</code> or <code className="font-mono">/</code>:</strong> In Postfix evaluation, 1st pop is <code className="text-rose-300 font-mono">right</code>, 2nd pop is <code className="text-cyan-300 font-mono">left</code>!</li>
                <li><strong>Popping on <code className="font-mono">^</code> vs <code className="font-mono">^</code>:</strong> <code className="font-mono">A^B^C</code> must become <code className="text-emerald-300 font-mono">A B C ^ ^</code>, not <code className="text-rose-300 font-mono">A B ^ C ^</code>.</li>
                <li><strong>Gluing multi-digit numbers:</strong> Always emit spaces between Postfix tokens so <code className="font-mono">12+3</code> becomes <code className="font-mono">12 3 +</code> instead of <code className="font-mono">123+</code>.</li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-lg font-bold text-cyan-300">⏱️ Time &amp; Space Complexity Summary</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Even though Shunting-Yard has a <code className="font-mono text-amber-300">while</code> loop inside a <code className="font-mono text-cyan-300">for</code> loop, each operator is pushed at most once and popped at most once—guaranteeing linear time!
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-4">Operation</th>
                    <th className="py-2 pr-4">Time Complexity</th>
                    <th className="py-2">Auxiliary Space</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-200">
                  <tr>
                    <td className="py-2.5 pr-4">Infix → Postfix (Shunting-Yard)</td>
                    <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(N)</td>
                    <td className="py-2.5 text-sky-300">O(N) operator stack</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Infix → Prefix (Reverse + Shunting-Yard)</td>
                    <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(N)</td>
                    <td className="py-2.5 text-sky-300">O(N) string + stack</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Postfix Evaluation (Single Scan)</td>
                    <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(N)</td>
                    <td className="py-2.5 text-sky-300">O(N) value stack</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="infix_postfix_demo.c" />
        </section>

        {/* SECTION 6: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Expression Parsing Engine — Infix, Postfix, Prefix & Shunting-Yard"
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
