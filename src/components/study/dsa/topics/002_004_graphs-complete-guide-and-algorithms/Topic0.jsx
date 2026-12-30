import React, { useMemo, useRef, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART1 } from "./graphCurriculumDataPart1";
import {
  GRAPH_TYPE_CATEGORIES,
  GRAPH_SVG_PRESETS,
  DESCRIPTIVE_GRAPH_CATALOG,
} from "./graphTypesCatalog";
import { Network, Calculator, Layers, Search, Eye, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function Topic0() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [presetId, setPresetId] = useState("simple_undir");
  const inspectorRef = useRef(null);
  const data = TOPIC_DATA_PART1[0];

  const preset = useMemo(
    () => GRAPH_SVG_PRESETS.find((p) => p.id === presetId) || GRAPH_SVG_PRESETS[0],
    [presetId]
  );

  const filteredSvgPresets = useMemo(
    () =>
      categoryFilter === "All"
        ? GRAPH_SVG_PRESETS
        : GRAPH_SVG_PRESETS.filter((p) => p.category === categoryFilter),
    [categoryFilter]
  );

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESCRIPTIVE_GRAPH_CATALOG.filter((item) => {
      const catOk = categoryFilter === "All" || item.category === categoryFilter;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.formal.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [categoryFilter, searchQuery]);

  const metrics = useMemo(() => {
    const badges = {};
    let degSum = 0;
    preset.nodes.forEach((n) => {
      if (preset.isDirected) {
        const ind = preset.edges.filter((e) => e.to === n.id).length;
        const out = preset.edges.filter((e) => e.from === n.id).length;
        badges[n.id] = `in:${ind} out:${out}`;
        degSum += out;
      } else {
        let deg = 0;
        preset.edges.forEach((e) => {
          if (e.from === n.id && e.to === n.id) deg += 2;
          else if (e.from === n.id || e.to === n.id) deg += 1;
        });
        badges[n.id] = `deg=${deg}`;
        degSum += deg;
      }
    });
    const maxSimple = preset.isDirected
      ? preset.nodes.length * (preset.nodes.length - 1)
      : (preset.nodes.length * (preset.nodes.length - 1)) / 2;
    const density = maxSimple > 0 ? Math.min(100, Math.round((preset.edges.length / maxSimple) * 100)) : 0;
    return { badges, degSum, maxSimple, density };
  }, [preset]);

  const jumpToPreset = (id) => {
    setPresetId(id);
    inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <GraphTopicLayout
      topicNumber={0}
      badgeText="G = (V, E) · COMPLETE 20-TYPE ENCYCLOPEDIA · HANDSHAKING PROOFS"
      title="All Types of Graphs:"
      highlightWord="Deep Definitions, Worked Examples & Visual Studio"
      subtitle="Master every graph classification in Computer Science with formal math definitions, real engineering analogies, worked Handshaking & Planarity calculations, memory trade-offs, and interactive SVG diagrams."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 0 Mastery Check (8 Questions)"
      faqSubtitle="Verify Graph types, max-edge formulas, planarity, and Handshaking proofs"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic0_All_Graph_Types.txt"
      teacherTopic="All Types of Graphs & Taxonomy"
      mentorAdvice="Before writing a single line of C or picking an algorithm, classify the graph cleanly: (1) Direction (Undirected vs Directed vs Mixed), (2) Weights (Unweighted vs >=0 vs Negative), (3) Cycles (Tree/DAG vs Cyclic), and (4) Density (Sparse Adj List vs Dense Matrix)."
    >
      <RuleBanner
        rules={[
          { title: "Handshaking Lemma", detail: "Undirected sum(deg(v)) = 2|E| is ALWAYS even (self-loops add +2). Directed sum(inDeg) = sum(outDeg) = |E|." },
          { title: "Simple vs Multi vs Pseudo", detail: "Simple forbids loops & parallel edges; Multigraph allows parallel edges; Pseudograph allows BOTH parallel edges & self-loops." },
          { title: "Tree, DAG & Bipartite Rules", detail: "Tree = Connected + Acyclic (|E|=|V|-1); DAG = Directed + Acyclic (Topo Sort); Bipartite = Zero odd-length cycles." },
        ]}
      />

      {/* Interactive SVG Inspector */}
      <section
        ref={inspectorRef}
        className="bg-slate-900/85 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Network className="w-6 h-6 text-cyan-400" /> Interactive SVG Graph Inspector (20 Live Diagrams)
          </h2>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-950 border border-slate-700 text-amber-300">
            Active: {preset.label}
          </span>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap gap-1.5">
          {GRAPH_TYPE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                categoryFilter === cat
                  ? "bg-indigo-500 text-white"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {filteredSvgPresets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                presetId === p.id
                  ? "bg-cyan-500 text-slate-950 border-cyan-400"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-3">
            <StudyGraphSvg
              nodes={preset.nodes}
              edges={preset.edges}
              isDirected={preset.isDirected}
              nodeStates={preset.nodeStates || {}}
              badges={metrics.badges}
              showWeights={preset.showWeights}
            />
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className={`px-2.5 py-1 rounded-lg border ${preset.isConnected ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300" : "bg-rose-950/40 border-rose-500/40 text-rose-300"}`}>
                {preset.isConnected ? "Connected ✓" : "Disconnected Islands"}
              </span>
              <span className={`px-2.5 py-1 rounded-lg border ${preset.isAcyclic ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300" : "bg-amber-950/40 border-amber-500/40 text-amber-300"}`}>
                {preset.isAcyclic ? "Acyclic ✓" : "Contains Cycles"}
              </span>
              <span className={`px-2.5 py-1 rounded-lg border ${preset.isBipartite ? "bg-sky-950/50 border-sky-500/40 text-sky-300" : "bg-slate-950 border-slate-700 text-slate-400"}`}>
                {preset.isBipartite ? "Bipartite (2-Colorable) ✓" : "Not Bipartite"}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-cyan-300">
                Edge Density: {metrics.density}%
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2">
              <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                <Calculator className="w-4 h-4" /> Live Metrics &amp; Handshaking Check
              </div>
              <div className="font-mono space-y-1 text-slate-300">
                <div className="flex justify-between"><span>Vertices |V|:</span><strong className="text-white">{preset.nodes.length}</strong></div>
                <div className="flex justify-between"><span>Edges |E|:</span><strong className="text-white">{preset.edges.length}</strong></div>
                <div className="flex justify-between" title="Maximum edges possible without self-loops or parallel edges">
                  <span>Simple Graph Cap:</span>
                  <strong className="text-amber-300">{metrics.maxSimple}</strong>
                </div>
                <div className="flex justify-between">
                  <span>{preset.isDirected ? "Sum(Out-Degree):" : "Sum(Degrees):"}</span>
                  <strong className="text-emerald-300">{metrics.degSum}</strong>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                Max edges without loops or parallel edges ({preset.isDirected ? "V×(V-1)" : "V×(V-1)/2"}).
                {preset.edges.length > metrics.maxSimple && (
                  <span className="block text-amber-300 font-semibold mt-0.5">
                    Since |E| ({preset.edges.length}) &gt; Cap ({metrics.maxSimple}), this graph contains parallel edges or self-loops!
                  </span>
                )}
              </p>
              <p className="text-[11px] text-slate-400">
                {preset.isDirected
                  ? `Directed Law: Sum(inDeg) = Sum(outDeg) = |E| = ${preset.edges.length}.`
                  : `Undirected Law: Sum(deg) = ${metrics.degSum} = 2 × ${preset.edges.length}!`}
              </p>
            </div>

            <div className="rounded-2xl bg-indigo-950/30 border border-indigo-500/30 p-4 text-slate-200 leading-relaxed space-y-1.5">
              <div><strong className="text-indigo-300">Rule &amp; Structure:</strong> {preset.note}</div>
              <div><strong className="text-emerald-300">Real Example:</strong> {preset.example}</div>
              <div><strong className="text-amber-300">Memory Tip:</strong> {preset.storageTip}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Deep-Dive: Simple Graph Cap Explained */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 border border-amber-500/30 p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" /> Concept Focus: What Is &quot;Simple Graph Cap&quot;?
          </h2>
          <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold">
            Maximum Simple Edge Upper Bound
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          <strong>Simple Graph Cap</strong> is the <strong>maximum number of edges</strong> a graph with <code className="text-cyan-300 font-mono">n = |V|</code> vertices can possibly contain while remaining a <strong>Simple Graph</strong> (meaning <strong>zero self-loops</strong> and <strong>at most 1 edge</strong> between any pair of distinct vertices).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">1. Undirected Simple Cap</div>
            <div className="font-mono text-amber-300 text-sm font-bold">Cap = n × (n - 1) / 2</div>
            <p className="text-slate-400 leading-relaxed">
              Each of the <code className="text-slate-200">n</code> vertices can connect to at most <code className="text-slate-200">n - 1</code> other vertices. Dividing by 2 avoids double-counting <code className="text-slate-200">{`{u, v}`}</code> and <code className="text-slate-200">{`{v, u}`}</code>.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
            <div className="font-bold text-indigo-300">2. Directed Simple Cap</div>
            <div className="font-mono text-amber-300 text-sm font-bold">Cap = n × (n - 1)</div>
            <p className="text-slate-400 leading-relaxed">
              In a Digraph, <code className="text-slate-200">(u → v)</code> and <code className="text-slate-200">(v → u)</code> are distinct ordered arcs, so there is no division by 2.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">3. Worked Rule Check Examples</div>
            <ul className="text-slate-300 space-y-1 leading-relaxed">
              <li>• <strong>Complete K4 (n=4):</strong> Cap = 4×3/2 = <strong>6</strong> (100% full!).</li>
              <li>• <strong>Multigraph / Pseudograph (n=3):</strong> Cap = 3×2/2 = <strong>3</strong>; having <strong>|E|=5 &gt; 3</strong> proves parallel edges or loops exist!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Rich Searchable 20-Type Encyclopedia Cards */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Layers className="w-6 h-6 text-emerald-400" /> Complete Encyclopedia: All 20 Types of Graphs
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Deep definitions, formal mathematical notation, worked numerical checks, real-world analogies, and algorithm pitfalls.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter graph type (e.g. Planar, DAG)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:border-cyan-400 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCatalog.map((item) => {
            const cardPreset = GRAPH_SVG_PRESETS.find((p) => p.id === item.presetId);
            return (
            <article
              key={item.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition p-5 flex flex-col justify-between space-y-3 shadow-lg"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-indigo-300">
                      {item.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white mt-1.5">{item.name}</h3>
                    <p className="text-xs text-cyan-300 italic">{item.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToPreset(item.presetId)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Inspect
                  </button>
                </div>

                {cardPreset && (
                  <StudyGraphSvg
                    nodes={cardPreset.nodes}
                    edges={cardPreset.edges}
                    isDirected={cardPreset.isDirected}
                    showWeights={cardPreset.showWeights}
                    nodeStates={cardPreset.nodeStates || {}}
                    edgeStates={cardPreset.edgeStates || {}}
                    height={165}
                  />
                )}

                <div className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-[11px] font-mono text-amber-300">
                  Formal: {item.formal}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

                <div className="text-xs text-emerald-200 bg-emerald-950/25 border border-emerald-500/20 rounded-xl p-3 space-y-1">
                  <div><strong>Real Example:</strong> {item.example}</div>
                  <div className="flex items-start gap-1.5 text-cyan-200 font-mono text-[11px] pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item.workedCheck}</span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-rose-200 bg-rose-950/30 border border-rose-500/25 rounded-xl p-2.5 flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span><strong>Pitfall:</strong> {item.pitfall}</span>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* Quick Exam Reference Summary Table */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-2xl overflow-x-auto">
        <h2 className="text-lg sm:text-xl font-bold text-white">Fast Revision Table (All 20 Types)</h2>
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
              <th className="p-2.5">Graph Type</th>
              <th className="p-2.5">Formal Rule / Bound</th>
              <th className="p-2.5">Concrete Example</th>
            </tr>
          </thead>
          <tbody>
            {DESCRIPTIVE_GRAPH_CATALOG.map((row) => (
              <tr key={row.id} className="border-b border-slate-800/80 text-slate-300">
                <td className="p-2.5 font-bold text-white whitespace-nowrap">{row.name}</td>
                <td className="p-2.5 font-mono text-amber-300">{row.formal}</td>
                <td className="p-2.5 text-emerald-300">{row.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </GraphTopicLayout>
  );
}
