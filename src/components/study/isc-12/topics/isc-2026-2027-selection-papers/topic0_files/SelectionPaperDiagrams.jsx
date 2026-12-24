import React, { useState } from "react";

function NandSymbol({ x, y, label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M 0 0 L 24 0 A 16 16 0 0 1 24 32 L 0 32 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
      <circle cx="44" cy="16" r="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="16" y="20" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
        {label}
      </text>
    </g>
  );
}

export default function SelectionPaperDiagrams({ showTreeTab = true }) {
  const [activeTab, setActiveTab] = useState(showTreeTab ? "tree" : "xor");

  return (
    <section className="mt-8 bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Visual Reference Panel · Diagrams for Part II Questions
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Logic Gate Circuits &amp; Binary Tree Reference
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ...(showTreeTab ? [{ id: "tree", label: "Q11(b) Binary Tree" }] : []),
            { id: "xor", label: "Q4(b) XOR via NAND" },
            { id: "fulladder", label: "Full Adder Logic" },
            { id: "encoder", label: "A-to-F Encoder" },
            { id: "mux", label: "8:1 Multiplexer" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white border-indigo-400 shadow"
                  : "bg-slate-950 text-slate-300 border-slate-700 hover:border-indigo-500/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "tree" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> Internal Nodes: H, E, T, L, S, V
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Leaf Nodes: A, G, I, X
            </span>
          </div>
          <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4">
            <svg viewBox="0 0 680 330" className="w-full min-w-[540px] max-w-3xl mx-auto h-auto">
              {/* Edges */}
              <line x1="340" y1="44" x2="210" y2="104" stroke="#64748b" strokeWidth="2" />
              <line x1="340" y1="44" x2="490" y2="104" stroke="#64748b" strokeWidth="2" />
              <line x1="210" y1="104" x2="120" y2="174" stroke="#64748b" strokeWidth="2" />
              <line x1="210" y1="104" x2="300" y2="174" stroke="#64748b" strokeWidth="2" />
              <line x1="300" y1="174" x2="240" y2="244" stroke="#64748b" strokeWidth="2" />
              <line x1="300" y1="174" x2="365" y2="244" stroke="#64748b" strokeWidth="2" />
              <line x1="365" y1="244" x2="325" y2="302" stroke="#64748b" strokeWidth="2" />
              <line x1="490" y1="104" x2="430" y2="174" stroke="#64748b" strokeWidth="2" />
              <line x1="430" y1="174" x2="485" y2="244" stroke="#64748b" strokeWidth="2" />

              {/* Internal Nodes */}
              {[
                { id: "H", x: 340, y: 44, internal: true },
                { id: "E", x: 210, y: 104, internal: true },
                { id: "T", x: 490, y: 104, internal: true },
                { id: "A", x: 120, y: 174, internal: false },
                { id: "L", x: 300, y: 174, internal: true },
                { id: "V", x: 430, y: 174, internal: true },
                { id: "G", x: 240, y: 244, internal: false },
                { id: "S", x: 365, y: 244, internal: true },
                { id: "X", x: 485, y: 244, internal: false },
                { id: "I", x: 325, y: 302, internal: false },
              ].map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="20"
                    fill={n.internal ? "#1e1b4b" : "#064e3b"}
                    stroke={n.internal ? "#6366f1" : "#10b981"}
                    strokeWidth="2.2"
                  />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="14"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {n.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}

      {activeTab === "xor" && (
        <div className="space-y-3">
          <p className="text-xs text-slate-300">
            2-Input XOR realized using <strong>4 NAND gates only</strong>: G1 = (A·B)&apos;, G2 = (A·G1)&apos;, G3 = (B·G1)&apos;, Y = (G2·G3)&apos; = A ⊕ B.
          </p>
          <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4">
            <svg viewBox="0 0 640 210" className="w-full min-w-[520px] max-w-2xl mx-auto h-auto">
              <text x="20" y="54" fill="#38bdf8" fontSize="13" fontFamily="monospace" fontWeight="bold">A</text>
              <text x="20" y="160" fill="#34d399" fontSize="13" fontFamily="monospace" fontWeight="bold">B</text>

              {/* Inputs to G1 */}
              <line x1="38" y1="50" x2="120" y2="96" stroke="#38bdf8" strokeWidth="1.8" />
              <line x1="38" y1="156" x2="120" y2="112" stroke="#34d399" strokeWidth="1.8" />

              {/* Inputs to G2 and G3 */}
              <line x1="38" y1="50" x2="290" y2="44" stroke="#38bdf8" strokeWidth="1.8" />
              <line x1="38" y1="156" x2="290" y2="164" stroke="#34d399" strokeWidth="1.8" />

              <NandSymbol x={120} y={88} label="G1" />
              {/* G1 output fan-out */}
              <line x1="168" y1="104" x2="225" y2="104" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="225" y1="104" x2="225" y2="62" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="225" y1="62" x2="290" y2="62" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="225" y1="104" x2="225" y2="146" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="225" y1="146" x2="290" y2="146" stroke="#fbbf24" strokeWidth="1.8" />

              <NandSymbol x={290} y={36} label="G2" />
              <NandSymbol x={290} y={138} label="G3" />

              {/* G2/G3 to G4 */}
              <line x1="338" y1="52" x2="430" y2="96" stroke="#a5b4fc" strokeWidth="1.8" />
              <line x1="338" y1="154" x2="430" y2="112" stroke="#a5b4fc" strokeWidth="1.8" />

              <NandSymbol x={430} y={88} label="G4" />
              <line x1="478" y1="104" x2="555" y2="104" stroke="#10b981" strokeWidth="2.2" />
              <text x="565" y="109" fill="#10b981" fontSize="13" fontFamily="monospace" fontWeight="bold">
                Y = A ⊕ B
              </text>
            </svg>
          </div>
        </div>
      )}

      {activeTab === "fulladder" && (
        <div className="space-y-3">
          <p className="text-xs text-slate-300">
            <strong>Full Adder Circuit:</strong> Built from 2 Half Adders + 1 OR gate: Sum = A ⊕ B ⊕ C_in, Carry = (A · B) + C_in · (A ⊕ B).
          </p>
          <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4">
            <svg viewBox="0 0 640 210" className="w-full min-w-[520px] max-w-2xl mx-auto h-auto">
              <text x="20" y="55" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">A</text>
              <text x="20" y="95" fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">B</text>
              <text x="20" y="158" fill="#fbbf24" fontSize="12" fontFamily="monospace" fontWeight="bold">C_in</text>

              <rect x="115" y="34" width="120" height="80" rx="10" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.8" />
              <text x="175" y="70" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">Half Adder 1</text>
              <text x="175" y="88" textAnchor="middle" fill="#a5b4fc" fontSize="9.5" fontFamily="monospace">S1=A⊕B, C1=A·B</text>

              <line x1="40" y1="51" x2="115" y2="51" stroke="#38bdf8" strokeWidth="1.8" />
              <line x1="40" y1="91" x2="115" y2="91" stroke="#34d399" strokeWidth="1.8" />

              <rect x="295" y="34" width="120" height="80" rx="10" fill="#083344" stroke="#22d3ee" strokeWidth="1.8" />
              <text x="355" y="70" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">Half Adder 2</text>
              <text x="355" y="88" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">S=S1⊕C_in</text>

              <line x1="235" y1="56" x2="295" y2="56" stroke="#22d3ee" strokeWidth="1.8" />
              <line x1="56" y1="154" x2="265" y2="154" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="265" y1="154" x2="265" y2="92" stroke="#fbbf24" strokeWidth="1.8" />
              <line x1="265" y1="92" x2="295" y2="92" stroke="#fbbf24" strokeWidth="1.8" />

              {/* Sum Output */}
              <line x1="415" y1="58" x2="545" y2="58" stroke="#10b981" strokeWidth="2.2" />
              <text x="554" y="62" fill="#6ee7b7" fontSize="12" fontFamily="monospace" fontWeight="bold">Sum</text>

              {/* OR Gate for Carry */}
              <line x1="235" y1="98" x2="235" y2="175" stroke="#a5b4fc" strokeWidth="1.6" />
              <line x1="235" y1="175" x2="455" y2="175" stroke="#a5b4fc" strokeWidth="1.6" />
              <line x1="415" y1="96" x2="435" y2="96" stroke="#fb7185" strokeWidth="1.6" />
              <line x1="435" y1="96" x2="435" y2="156" stroke="#fb7185" strokeWidth="1.6" />
              <line x1="435" y1="156" x2="455" y2="156" stroke="#fb7185" strokeWidth="1.6" />

              <rect x="455" y="142" width="58" height="44" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="1.8" />
              <text x="484" y="168" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">OR</text>

              <line x1="513" y1="164" x2="545" y2="164" stroke="#fbbf24" strokeWidth="2.2" />
              <text x="554" y="168" fill="#fbbf24" fontSize="12" fontFamily="monospace" fontWeight="bold">Carry</text>
            </svg>
          </div>
        </div>
      )}

      {activeTab === "encoder" && (
        <div className="space-y-3">
          <p className="text-xs text-slate-300">
            <strong>A-to-F Hexadecimal Encoder:</strong> 6 active-HIGH symbol lines (A–F representing 1010–1111) mapped cleanly via OR gates.
          </p>
          <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4">
            <svg viewBox="0 0 640 230" className="w-full min-w-[520px] max-w-2xl mx-auto h-auto">
              {[
                { label: "A (1010)", y: 30 },
                { label: "B (1011)", y: 64 },
                { label: "C (1100)", y: 98 },
                { label: "D (1101)", y: 132 },
                { label: "E (1110)", y: 166 },
                { label: "F (1111)", y: 200 },
              ].map((inp) => (
                <g key={inp.label}>
                  <text x="16" y={inp.y + 4} fill="#cbd5e1" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    {inp.label}
                  </text>
                  <line x1="80" y1={inp.y} x2="260" y2={inp.y} stroke="#475569" strokeWidth="1.5" />
                </g>
              ))}

              <rect x="260" y="20" width="160" height="190" rx="14" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
              <text x="340" y="108" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">A-to-F</text>
              <text x="340" y="128" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">OR-Matrix Encoder</text>

              {[
                { out: "B3 = A+B+C+D+E+F", y: 46 },
                { out: "B2 = C+D+E+F", y: 92 },
                { out: "B1 = A+B+E+F", y: 138 },
                { out: "B0 = B+D+F", y: 184 },
              ].map((o) => (
                <g key={o.out}>
                  <line x1="420" y1={o.y} x2="465" y2={o.y} stroke="#10b981" strokeWidth="2" />
                  <text x="472" y={o.y + 4} fill="#6ee7b7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                    {o.out}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}

      {activeTab === "mux" && (
        <div className="space-y-3">
          <p className="text-xs text-slate-300">
            <strong>8:1 Multiplexer:</strong> 8 data inputs (D0–D7) gated by decoded select lines (S2, S1, S0) into a single output line Y.
          </p>
          <div className="overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-4">
            <svg viewBox="0 0 640 240" className="w-full min-w-[520px] max-w-2xl mx-auto h-auto">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const y = 24 + i * 24;
                return (
                  <g key={i}>
                    <text x="30" y={y + 4} fill="#cbd5e1" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                      D{i}
                    </text>
                    <line x1="52" y1={y} x2="210" y2={y} stroke="#38bdf8" strokeWidth="1.5" />
                    <rect x="210" y={y - 8} width="76" height="16" rx="4" fill="#0f172a" stroke="#6366f1" strokeWidth="1.3" />
                    <text x="248" y={y + 3.5} textAnchor="middle" fill="#a5b4fc" fontSize="8.5" fontFamily="monospace">
                      AND (m{i})
                    </text>
                    <line x1="286" y1={y} x2="395" y2="110" stroke="#475569" strokeWidth="1.3" />
                  </g>
                );
              })}

              {/* 8-input OR block */}
              <path d="M 395 62 Q 422 110 395 158 L 455 158 Q 492 110 455 62 Z" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="438" y="114" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">OR</text>

              <line x1="476" y1="110" x2="565" y2="110" stroke="#10b981" strokeWidth="2.4" />
              <text x="572" y="114" fill="#6ee7b7" fontSize="13" fontFamily="monospace" fontWeight="bold">Y</text>

              {/* Select lines */}
              <line x1="110" y1="224" x2="248" y2="224" stroke="#fbbf24" strokeWidth="1.6" />
              <line x1="248" y1="224" x2="248" y2="196" stroke="#fbbf24" strokeWidth="1.6" />
              <text x="16" y="228" fill="#fbbf24" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                Select Lines: S2, S1, S0
              </text>
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}
