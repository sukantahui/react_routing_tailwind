import React, { useState, useMemo } from "react";
import {
  StepCalcNav,
  StepCalcHeader,
  StepCalcTeacherDesk,
  StepCalcFooter,
} from "./stepCalcShared";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ClassicAlgorithmsBenchDemo.c?raw";

const WORKED_ALGS = [
  {
    id: 1,
    name: "1. Linear Search",
    category: "Searching",
    code: "for (i = 0; i < n; i++) if (a[i] == key) return i;\nreturn -1;",
    worstAns: "Θ(n)",
    choices: ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n²)"],
    steps: [
      "Step 1: Single loop with early return on match.",
      "Step 2 (Best Case): Match at i = 0 → 1 comparison ⇒ Θ(1).",
      "Step 3 (Worst Case): Absent or at n - 1 → n checks ⇒ Θ(n).",
      "Step 4 (Average Uniform Hit): (1+2+...+n)/n = (n+1)/2 ⇒ Θ(n).",
    ],
    summary: "Best Θ(1) · Avg Θ(n) · Worst Θ(n) · Aux Space O(1)",
  },
  {
    id: 2,
    name: "2. Binary Search",
    category: "Searching",
    code: "while (l <= r) { m=(l+r)/2; if(a[m]==k) return m; (a[m]<k) ? l=m+1 : r=m-1; }",
    worstAns: "Θ(log n)",
    choices: ["Θ(1)", "Θ(log n)", "Θ(√n)", "Θ(n)"],
    steps: [
      "Step 1: Window size r - l + 1 starts at n.",
      "Step 2: Every non-matching check halves remaining length: n -> n/2 -> n/4 -> ... -> 1.",
      "Step 3: Solve n / 2^k = 1 ⇒ k = log₂(n).",
      "Step 4: Best case hits first mid (Θ(1)); Avg & Worst both Θ(log n).",
    ],
    summary: "Best Θ(1) · Avg Θ(log n) · Worst Θ(log n) · Aux Space O(1) iter",
  },
  {
    id: 3,
    name: "3. Bubble Sort (With Early-Exit Flag)",
    category: "Sorting",
    code: "for(i=0; i<n-1; i++) {\n  swapped=0;\n  for(j=0; j<n-1-i; j++) if(a[j]>a[j+1]) { swap(); swapped=1; }\n  if(!swapped) break;\n}",
    worstAns: "Θ(n²)",
    choices: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n³)"],
    steps: [
      "Step 1 (Best Case · Sorted): Pass i = 0 runs n - 1 checks, swapped == 0 breaks immediately ⇒ Θ(n).",
      "Step 2 (Worst Case · Reverse): Inner trip counts (n-1) + (n-2) + ... + 1.",
      "Step 3: Arithmetic sum = n(n - 1)/2 ⇒ Θ(n²).",
    ],
    summary: "Best Θ(n) · Avg Θ(n²) · Worst Θ(n²) · Aux Space O(1)",
  },
  {
    id: 4,
    name: "4. Insertion Sort",
    category: "Sorting",
    code: "for(i=1; i<n; i++) {\n  key=a[i]; j=i-1;\n  while(j>=0 && a[j]>key) { a[j+1]=a[j]; j--; }\n  a[j+1]=key;\n}",
    worstAns: "Θ(n²)",
    choices: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(2ⁿ)"],
    steps: [
      "Step 1 (Best Case · Sorted): while fails immediately on check #1 for all n - 1 items ⇒ Θ(n).",
      "Step 2 (Worst Case · Reverse): j shifts i elements at each step 1..n-1.",
      "Step 3: Sum = 1 + 2 + ... + (n - 1) = n(n - 1)/2 ⇒ Θ(n²). (Exact: Θ(n + Inversions)!)",
    ],
    summary: "Best Θ(n) · Avg Θ(n²) · Worst Θ(n²) · Aux Space O(1)",
  },
  {
    id: 5,
    name: "5. Merge Sort",
    category: "Sorting",
    code: "mergeSort(l, m); mergeSort(m+1, r); merge(l, m, r); // linear merge O(n)",
    worstAns: "Θ(n log n)",
    choices: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
    steps: [
      "Step 1: Two recursive half calls + n linear merge ⇒ T(n) = 2T(n/2) + n.",
      "Step 2: Recursion tree has height log₂(n) and EVERY level sums to exact n merge steps.",
      "Step 3: n × log₂(n) ⇒ Θ(n log n) across Best, Avg & Worst!",
    ],
    summary: "All Cases Θ(n log n) · Aux Space O(n) temp buffer",
  },
  {
    id: 6,
    name: "6. Quick Sort (Naive Pivot)",
    category: "Sorting",
    code: "int p = partition(l, r); // O(n)\nquickSort(l, p-1); quickSort(p+1, r);",
    worstAns: "O(n²)",
    choices: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
    steps: [
      "Step 1: Partition scans subarray length in linear O(n).",
      "Step 2 (Best/Random Avg): Balanced halves T(n) = 2T(n/2) + n ⇒ Θ(n log n).",
      "Step 3 (Worst · Sorted with naive last pivot): (0, n-1) split ⇒ T(n) = T(n-1) + n ⇒ Θ(n²).",
    ],
    summary: "Best/Avg O(n log n) · Worst O(n²) · Stack O(log n) avg / O(n) worst",
  },
  {
    id: 7,
    name: "7. Heap Sort (Build + Extract)",
    category: "Sorting",
    code: "for(i=n/2-1; i>=0; i--) siftDown(a, n, i);\nfor(end=n-1; end>0; end--) { swap(0, end); siftDown(a, end, 0); }",
    worstAns: "Θ(n log n)",
    choices: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n √n)"],
    steps: [
      "Step 1 (Phase A · Build Heap): Bottom-up siftDown sums Σ(nodes at height h · h) <= 2n ⇒ Θ(n)!",
      "Step 2 (Phase B · N Extracts): Popping max & sifting down costs log2(end) across end = n-1..1 ⇒ log(n!) = Θ(n log n).",
      "Step 3 (Sum Rule): Θ(n) + Θ(n log n) ⇒ Θ(n log n) worst-case guaranteed + O(1) space!",
    ],
    summary: "All Cases Θ(n log n) · Aux Space O(1)",
  },
  {
    id: 8,
    name: "8. Sieve of Eratosthenes",
    category: "Number Theory",
    code: "for(p=2; p*p<=n; p++) if(!comp[p]) for(m=p*p; m<=n; m+=p) comp[m]=1;",
    worstAns: "Θ(n log log n)",
    choices: ["Θ(√n)", "Θ(n log log n)", "Θ(n log n)", "Θ(n²)"],
    steps: [
      "Step 1: Inner loop triggers ONLY when p is prime.",
      "Step 2: Inner iterations for prime p = n / p.",
      "Step 3: Total = Σ_{p<=√n} (n/p) = n · Σ(1/p) = Θ(n log log n) (Mertens' Theorem)!",
    ],
    summary: "Time Θ(n log log n) · Space O(n)",
  },
  {
    id: 9,
    name: "9. Naive Pattern Match (vs KMP)",
    category: "Strings",
    code: "for(i=0; i<=N-M; i++) { for(j=0; j<M; j++) if(txt[i+j]!=pat[j]) break; }",
    worstAns: "O(N · M)",
    choices: ["O(N + M)", "O(N log M)", "O(N · M)", "O(M²)"],
    steps: [
      "Step 1: Outer runs N - M + 1 offsets; inner j compares up to M chars.",
      "Step 2 (Worst Case · AAAA..AB in AAA..A): O(N · M) (quadratic when M ≈ N/2!).",
      "Step 3 (KMP Upgrade): Monotonic len fallback keeps total steps <= 2(N + M) ⇒ Θ(N + M)!",
    ],
    summary: "Naive O(N·M) | KMP Θ(N + M) · Space O(M)",
  },
  {
    id: 10,
    name: "10. Graph BFS / DFS (Adjacency List)",
    category: "Graphs",
    code: "while(!empty(Q)) { u=pop(Q); for(v : adj[u]) if(!vis[v]) { vis[v]=1; push(Q,v); } }",
    worstAns: "Θ(V + E)",
    choices: ["Θ(V)", "Θ(V + E)", "Θ(V · E)", "Θ(V²)"],
    steps: [
      "Step 1: vis[v] guarantees every vertex enters/leaves queue AT MOST ONCE ⇒ O(V) outer pops.",
      "Step 2: Edge loop runs deg(u) times for vertex u; summed over ALL vertices = 2E (or E) ⇒ O(E)!",
      "Step 3 (Sum): Total = Θ(V + E)! (Note: Adjacency Matrix turns this into Θ(V²)!)",
    ],
    summary: "Adj List Θ(V + E) · Adj Matrix Θ(V²) · Space O(V)",
  },
  {
    id: 11,
    name: "11. Dijkstra Shortest Path (Min-Heap)",
    category: "Graphs",
    code: "while(!empty(PQ)) { (d,u)=pop(PQ); for((v,w) : adj[u]) if(d+w < dist[v]) push(PQ,(d+w,v)); }",
    worstAns: "O((V + E) log V)",
    choices: ["O(V + E)", "O((V + E) log V)", "O(V · E)", "O(V³)"],
    steps: [
      "Step 1: Up to V vertices (and <= E stale entries) popped from heap (log V per pop).",
      "Step 2: Up to E relaxations push updated pairs onto heap (log V per push).",
      "Step 3: (V + E) · log V ⇒ O((V + E) log V) [Connected: O(E log V)].",
    ],
    summary: "Time O((V + E) log V) · Space O(V + E)",
  },
  {
    id: 12,
    name: "12. 0/1 Knapsack DP",
    category: "Dynamic Programming",
    code: "for(i=0; i<n; i++) for(w=W; w>=wt[i]; w--) dp[w] = max(dp[w], dp[w-wt[i]] + val[i]);",
    worstAns: "Θ(n · W)",
    choices: ["Θ(n + W)", "Θ(n · W)", "Θ(n²)", "Θ(2ⁿ)"],
    steps: [
      "Step 1 (Brute Force Include/Exclude): 2 choices per item across n items ⇒ O(2ⁿ) Time.",
      "Step 2 (DP Table): Outer runs n items, inner runs W - wt[i] + 1 <= W times with O(1) body.",
      "Step 3: Total DP = Θ(n · W) Time (Pseudo-Polynomial!), compressed to Θ(W) Space!",
    ],
    summary: "DP Time Θ(n · W) · Aux Space Θ(W) · Brute Force Θ(2ⁿ)",
  },
];

const CATEGORIES = ["All", "Searching", "Sorting", "Graphs", "Strings", "Number Theory", "Dynamic Programming"];

export default function Topic5() {
  const [openIds, setOpenIds] = useState({ 1: true });
  const [cat, setCat] = useState("All");
  const [picks, setPicks] = useState({});

  const visibleAlgs = useMemo(
    () => (cat === "All" ? WORKED_ALGS : WORKED_ALGS.filter((a) => a.category === cat)),
    [cat]
  );

  const score = WORKED_ALGS.reduce((acc, a) => (picks[a.id] === a.worstAns ? acc + 1 : acc), 0);
  const answeredCount = Object.keys(picks).length;

  const toggle = (id) => setOpenIds((p) => ({ ...p, [id]: !p[id] }));
  const expandAll = () => {
    const m = {};
    WORKED_ALGS.forEach((a) => (m[a.id] = true));
    setOpenIds(m);
  };
  const collapseAll = () => setOpenIds({});

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <StepCalcNav currentTopicIndex={5} />

      <StepCalcHeader
        topicIndex={5}
        title={
          <>
            12 Worked Classic Algorithms:{" "}
            <span className="text-emerald-400">Calculate &amp; Score Yourself</span>
          </>
        }
        subtitle="Test your derivation skill on Searching, Sorting, Sieve, Strings, Graphs, and DP: pick each algorithm's Worst-Case complexity to track your 12/12 score, then open the step-by-step derivation!"
        badges={["12 Worked Algorithms", "Live Self-Scorer", "Category Filters", "Step-by-Step Proofs"]}
      />

      <StepCalcTeacherDesk
        metaphorTitle="Try Solving Before Peeking!"
        metaphorBody="To master Time Complexity permanently, read each algorithm snippet below, derive its T(n) on scratch paper using Topic 0–4 tools (Frequency Tables, Σ Summations, Unrolling, or State × Transition), click your Worst-Case answer button, and then expand Show Step-by-Step Calculation!"
        dialogue={[
          {
            speaker: "Tuhina",
            text: "Sir, I used to memorize a giant table of sorting & graph complexities before exams — and always forgot Dijkstra vs Bellman-Ford or Heap Build vs Heap Sort!",
          },
          {
            speaker: "Sukanta Sir",
            text: "Never memorize blind tables! Derive them live in 10 seconds: Dijkstra pops V and pushes E into a log V heap = O((V+E) log V); HeapSort runs O(n) build + n pops of O(log n) = O(n log n); BFS visits every vertex once and scans total adjacency list size 2E = O(V + E)! Once you derive it, you NEVER forget!",
          },
        ]}
      />

      {/* Interactive 12-Algorithm Practice Workbench */}
      <section className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
              12 Classic Algorithm Complexity Self-Check &amp; Derivations
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              Answered: {answeredCount} / {WORKED_ALGS.length} · Score:{" "}
              <strong className="text-emerald-300">
                {score} / {WORKED_ALGS.length}
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <button
              onClick={expandAll}
              className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 cursor-pointer"
            >
              Show All Derivations
            </button>
            <button
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 cursor-pointer"
            >
              Hide All
            </button>
            {answeredCount > 0 && (
              <button
                onClick={() => setPicks({})}
                className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200 cursor-pointer"
              >
                Reset Quiz
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition ${
                cat === c
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleAlgs.map((alg) => {
            const isOpen = !!openIds[alg.id];
            const picked = picks[alg.id];
            return (
              <div
                key={alg.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3 shadow-lg"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">{alg.name}</h3>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                    {alg.category}
                  </span>
                </div>

                <pre className="text-xs font-mono text-cyan-200 bg-slate-950 p-3.5 rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
                  {alg.code}
                </pre>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-slate-400">
                    Pick Worst-Case Complexity:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {alg.choices.map((ch) => {
                      const isSel = picked === ch;
                      const isCorrect = ch === alg.worstAns;
                      let cls = "bg-slate-950 border-slate-700 text-slate-300 hover:border-cyan-500/50";
                      if (picked) {
                        if (isSel && isCorrect) {
                          cls = "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold";
                        } else if (isSel && !isCorrect) {
                          cls = "bg-rose-500/25 border-rose-400 text-rose-200 font-bold";
                        } else if (isCorrect) {
                          cls = "bg-emerald-950/60 border-emerald-500/50 text-emerald-300";
                        }
                      }
                      return (
                        <button
                          key={ch}
                          onClick={() => setPicks((p) => ({ ...p, [alg.id]: ch }))}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer transition ${cls}`}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => toggle(alg.id)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 cursor-pointer transition"
                >
                  {isOpen ? "Hide Step-by-Step Calculation" : "Show Step-by-Step Calculation"}
                </button>

                {isOpen && (
                  <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-4 space-y-2">
                    <ul className="space-y-1.5 text-xs font-mono text-slate-200 list-disc list-inside">
                      {alg.steps.map((s, idx) => (
                        <li key={idx} className="leading-relaxed">{s}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-800 text-xs font-mono font-bold text-amber-300">
                      {alg.summary}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <StepCalcFooter
        currentTopicIndex={5}
        demoCode={demoCode}
        codeTitle="ClassicAlgorithmsBenchDemo.c"
        questions={questions}
        faqTitle="Topic 5 Final Mastery Quiz: Classic Algorithm Complexities (30 Questions)"
        faqSubtitle="Deriving Search, Sort, Sieve, KMP, BFS/DFS, Dijkstra, MST, and DP complexities live"
        noteText={noteText}
        noteTitle="Step-by-Step Complexity Note 5: 12 Classic Algorithms"
      />
    </div>
  );
}
