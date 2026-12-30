import React, { useState } from "react";
import { GreedyLayout } from "./greedyShared";
import { Network } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct HuffNode {
    char ch;
    int freq;
    struct HuffNode *left, *right;
} HuffNode;

// Core O(N log N) Algorithm with Min-Heap of HuffNode*:
// 1. Push all N symbol nodes into Min-Heap ordered by freq.
// 2. While heap size > 1:
//    a = extractMin(heap);
//    b = extractMin(heap);
//    merged = newNode('$', a->freq + b->freq, a, b);
//    insertHeap(heap, merged);
// 3. Root left = remaining optimal Prefix Tree; print DFS ('0' left, '1' right)!`;

const QUESTIONS = [
  {
    level: "basic",
    question: "What guarantees that Huffman binary codes are uniquely decodable WITHOUT separator delimiters?",
    shortAnswer: "The Prefix-Free Property: every character sits strictly at a LEAF node, so no codeword can ever be a prefix of another.",
    explanation: "Wait-free streaming decoding starts at root and walks left (`0`) / right (`1`) until hitting a leaf, outputting one character immediately!",
  },
  {
    level: "moderate",
    question: "What are the total bit count and frequency-merge steps for classic `{f:5, e:9, c:12, b:13, d:16, a:45}`?",
    shortAnswer: "224 bits total across 100 symbols (avg 2.24 bits/char vs 3 bits fixed-width = 25.3% compression).",
    explanation: "Extracting the two lowest frequencies at each step builds depth-1 for `a` (`0`, 1 bit!) while placing rare `{f, e}` at depth 4 (`1100`, `1101`).",
  },
];

const NOTE = `GREEDY TOPIC 4: HUFFMAN CODING PREFIX TREES
- Repeatedly extract TWO minimum-frequency nodes from a Min-Heap and merge into parent (freq = f1 + f2).
- Assign '0' to Left edge, '1' to Right edge -> Only LEAVES represent characters (Prefix-Free!).
- Total Encoded Bits = Sum(freq[ch] * depth[ch]) over all characters.`;

const CODES = [
  { ch: "a", freq: 45, code: "0", bits: 45 * 1 },
  { ch: "c", freq: 12, code: "100", bits: 12 * 3 },
  { ch: "b", freq: 13, code: "101", bits: 13 * 3 },
  { ch: "f", freq: 5, code: "1100", bits: 5 * 4 },
  { ch: "e", freq: 9, code: "1101", bits: 9 * 4 },
  { ch: "d", freq: 16, code: "111", bits: 16 * 3 },
];

export default function Topic4() {
  const [selectedChar, setSelectedChar] = useState("a");

  return (
    <GreedyLayout
      topicNumber={4}
      badgeText="MIN-HEAP MERGE · PREFIX-FREE CODES · COMPRESSION"
      title="Optimal Variable Codes:"
      highlightWord="Huffman Prefix Trees"
      subtitle="Build minimum-redundancy binary prefix trees bottom-up using a Min-Heap so frequent letters get 1-bit codes while rare symbols move deeper."
      rules={[
        { title: "Prefix-Free = Leaves Only", detail: "Putting symbols exclusively at leaves guarantees no code is a prefix of another." },
        { title: "Merge Two Smallest", detail: "Always pop the two smallest frequencies from the Min-Heap in O(log N) per merge." },
        { title: "Total Bits Formula", detail: "Total length = Σ(frequency × code_length) — saving 25%+ over fixed-width 3-bit ASCII." },
      ]}
      codeTitle="huffman_prefix_tree.c"
      cCode={C_CODE}
      faqTitle="Topic 4 Mastery Check"
      faqSubtitle="Verify Min-Heap merging, Prefix-Free safety, and weighted path length"
      questions={QUESTIONS}
      noteTitle="Greedy Topic 4: Huffman Coding Note"
      noteText={NOTE}
      noteFileName="Greedy_Topic4_HuffmanCoding.txt"
      teacherTopic="Huffman Coding Optimal Prefix Trees"
      mentorAdvice="Click any character badge below to trace its 0/1 root-to-leaf bit code in the Huffman Prefix Tree!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Network className="w-5 h-5 text-amber-400" /> Interactive Huffman Tree (224 bits vs 300 fixed bits)
          </h2>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {CODES.map((c) => (
              <button
                key={c.ch}
                type="button"
                onClick={() => setSelectedChar(c.ch)}
                className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${selectedChar === c.ch ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-950 border-slate-700 text-slate-300"}`}
              >
                {c.ch}({c.freq}) = {c.code}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 640 280" className="w-full max-h-[300px] bg-slate-950 border border-slate-800 rounded-2xl">
          {[
            [320, 32, 160, 92, "0"], [320, 32, 460, 92, "1"],
            [460, 92, 340, 154, "0"], [460, 92, 540, 154, "1"],
            [340, 154, 280, 218, "0"], [340, 154, 400, 218, "1"],
            [540, 154, 480, 218, "0"], [540, 154, 600, 218, "1"],
            [480, 218, 435, 260, "0"], [480, 218, 525, 260, "1"],
          ].map(([x1, y1, x2, y2, bit], i) => (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="2" />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 4} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {bit}
              </text>
            </g>
          ))}
          {[
            { x: 320, y: 32, label: "100", leaf: false },
            { x: 160, y: 92, label: "a:45", ch: "a", leaf: true },
            { x: 460, y: 92, label: "55", leaf: false },
            { x: 340, y: 154, label: "25", leaf: false },
            { x: 540, y: 154, label: "30", leaf: false },
            { x: 280, y: 218, label: "c:12", ch: "c", leaf: true },
            { x: 400, y: 218, label: "b:13", ch: "b", leaf: true },
            { x: 480, y: 218, label: "14", leaf: false },
            { x: 600, y: 218, label: "d:16", ch: "d", leaf: true },
            { x: 435, y: 260, label: "f:5", ch: "f", leaf: true },
            { x: 525, y: 260, label: "e:9", ch: "e", leaf: true },
          ].map((n, i) => {
            const hl = n.leaf && n.ch === selectedChar;
            return (
              <g key={i} transform={`translate(${n.x}, ${n.y})`}>
                <rect
                  x="-26"
                  y="-14"
                  width="52"
                  height="28"
                  rx="8"
                  fill={hl ? "#f59e0b" : n.leaf ? "#064e3b" : "#0f172a"}
                  stroke={hl ? "#ffffff" : n.leaf ? "#10b981" : "#64748b"}
                  strokeWidth="2"
                />
                <text textAnchor="middle" dominantBaseline="central" fill={hl ? "#020617" : "#f8fafc"} fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </section>
    </GreedyLayout>
  );
}
