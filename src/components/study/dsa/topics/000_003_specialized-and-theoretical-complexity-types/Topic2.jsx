import React, { useState } from "react";
import {
  ComplexityAtlasNav,
  ComplexityHeader,
  TeacherDeskSection,
  ComplexityTopicFooter,
} from "../000_001_complexity-foundations-cases-and-notations/complexityShared";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/ComplexityClassesDemo.c?raw";

const SLUG = "000_003_specialized-and-theoretical-complexity-types";

const THEORY_CLASSES = [
  {
    id: "P",
    name: "P (Polynomial Time)",
    color: "#10b981",
    def: "Solvable deterministically in O(N^k) time for constant k.",
    ex: "Sorting, Dijkstra/BFS, MST, 2-SAT, Eulerian Cycle, Fractional Knapsack, AKS Primality.",
  },
  {
    id: "NP",
    name: "NP (Nondeterministic Polynomial)",
    color: "#38bdf8",
    def: "YES-answers can be VERIFIED deterministically in Polynomial time given a certificate. Every P problem is inside NP!",
    ex: "All of P + Sudoku Check, Factoring, Graph Isomorphism, Subset Sum, 3-SAT, TSP.",
  },
  {
    id: "NPC",
    name: "NP-Complete (NP ∩ NP-Hard)",
    color: "#f59e0b",
    def: "In NP AND every NP problem polynomial-reduces to it. Solve ANY one in P => P = NP!",
    ex: "SAT, 3-SAT, Hamiltonian Cycle, Vertex Cover, Clique, 3-Coloring, Decision TSP, Subset Sum.",
  },
  {
    id: "NPH",
    name: "NP-Hard",
    color: "#f43f5e",
    def: "At least as hard as every problem in NP — does NOT even have to be in NP (may be optimization or undecidable!).",
    ex: "Optimization TSP ('find shortest tour'), Halting Problem, Generalized Chess/Go.",
  },
  {
    id: "PSEUDO",
    name: "Pseudo-Polynomial & FPT",
    color: "#a78bfa",
    def: "Polynomial in numeric VALUE W (0/1 Knapsack DP O(n·W)), which is exponential O(n·2^b) in bit-length b = log₂ W! FPT quarantines explosion to small parameter k: O(f(k)·N^c).",
    ex: "0/1 Knapsack DP O(n·W) (Weakly NPC), Vertex Cover k-parameterized O(2^k · N).",
  },
];

export default function Topic2() {
  const [activeId, setActiveId] = useState("NPC");
  const active = THEORY_CLASSES.find((c) => c.id === activeId) || THEORY_CLASSES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <ComplexityAtlasNav currentSlug={SLUG} currentTopicIndex={2} />

      <ComplexityHeader
        moduleSlug={SLUG}
        topicIndex={2}
        moduleLabel="Module 0.3 · Complexity Theory"
        title={
          <>
            Complexity Classes:{" "}
            <span className="text-amber-400">P, NP, NP-Complete, NP-Hard</span> &amp; Pseudo-Polynomial
          </>
        }
        subtitle="Why NP means 'fast to CHECK', not 'Non-Polynomial' — plus how small rule twists turn P problems (2-SAT, MST, Euler) into NP-Complete ones (3-SAT, TSP, Hamilton)!"
        badges={["P ⊆ NP", "NP-Complete", "NP-Hard", "Pseudo-Polynomial", "FPT"]}
      />

      <TeacherDeskSection
        metaphorTitle="Jigsaw Puzzle vs Sudoku Verifier"
        metaphorBody="Solving a 100×100 Sudoku from scratch might take exponential backtracking, YET if a friend hands you a filled grid, you can VERIFY every row, column, and box in seconds (`O(N^2)` polynomial time)! That exact asymmetry — hard to FIND, instant to CHECK — is the soul of NP."
        dialogue={[
          {
            speaker: "Swadeep",
            text: "Wait Sir — 0/1 Knapsack DP takes O(n × W) time! Isn't `n × W` a polynomial? Did DP prove P = NP?!",
          },
          {
            speaker: "Sukanta Sir",
            text: "Aha! Famous trap! Complexity measures runtime against **INPUT BIT LENGTH**. Writing `W = 1,000,000,000` only takes 30 bits (`b = log2 W`), yet `O(n × W)` runs a billion loops (`O(n × 2^b)`)! That's why it is **Pseudo-Polynomial**, not true Polynomial!",
          },
        ]}
      />

      {/* Interactive P vs NP Euler Diagram */}
      <section className="max-w-6xl mx-auto rounded-2xl bg-slate-900/90 border border-amber-500/30 p-6 md:p-8 space-y-6 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4">
            <svg viewBox="0 0 420 280" className="w-full h-64">
              {/* NP-Hard upper zone */}
              <ellipse
                cx={210}
                cy={95}
                rx={165}
                ry={80}
                fill="#f43f5e20"
                stroke="#f43f5e"
                strokeWidth={activeId === "NPH" ? 3 : 1.5}
                onClick={() => setActiveId("NPH")}
                className="cursor-pointer"
              />
              <text x={210} y={40} textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="bold">
                NP-HARD (Halting Problem, Opt TSP)
              </text>

              {/* NP lower zone */}
              <ellipse
                cx={210}
                cy={175}
                rx={165}
                ry={85}
                fill="#38bdf820"
                stroke="#38bdf8"
                strokeWidth={activeId === "NP" ? 3 : 1.5}
                onClick={() => setActiveId("NP")}
                className="cursor-pointer"
              />
              <text x={210} y={248} textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="bold">
                NP (Sudoku, Factoring, Graph Iso)
              </text>

              {/* NP-Complete intersection */}
              <ellipse
                cx={210}
                cy={132}
                rx={110}
                ry={34}
                fill="#f59e0b35"
                stroke="#f59e0b"
                strokeWidth={activeId === "NPC" ? 3 : 2}
                onClick={() => setActiveId("NPC")}
                className="cursor-pointer"
              />
              <text x={210} y={136} textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="bold">
                NP-COMPLETE (3-SAT, Clique)
              </text>

              {/* P inside bottom of NP */}
              <ellipse
                cx={210}
                cy={205}
                rx={85}
                ry={26}
                fill="#10b98130"
                stroke="#10b981"
                strokeWidth={activeId === "P" ? 3 : 2}
                onClick={() => setActiveId("P")}
                className="cursor-pointer"
              />
              <text x={210} y={209} textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="bold">
                P (Sort, Dijkstra, 2-SAT)
              </text>
            </svg>
            <div className="text-center text-[11px] font-mono text-slate-400">
              Assuming P ≠ NP · Click any region or button to inspect!
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {THEORY_CLASSES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    activeId === c.id
                      ? "bg-amber-500/20 border-amber-400 text-amber-200"
                      : "bg-slate-950 border-slate-800 text-slate-300"
                  }`}
                >
                  {c.name.split(" ")[0]}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3">
              <h3 className="text-lg font-bold" style={{ color: active.color }}>
                {active.name}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">{active.def}</p>
              <div className="text-xs font-mono text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800">
                <strong className="text-cyan-300">Famous Examples: </strong>
                {active.ex}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ComplexityTopicFooter
        demoCode={demoCode}
        codeTitle="ComplexityClassesDemo.c"
        questions={questions}
        faqTitle="Topic 2 Mastery Quiz: P, NP, NP-Complete, NP-Hard & Pseudo-Polynomial (30 Questions)"
        faqSubtitle="Reductions, Cook-Levin, P vs NP cliffs, co-NP, PSPACE, Weakly/Strongly NPC, and Approximations"
        noteText={noteText}
        noteTitle="Special Complexity Note 0.3.2: P, NP, NP-Complete & Pseudo-Polynomial"
      />
    </div>
  );
}
