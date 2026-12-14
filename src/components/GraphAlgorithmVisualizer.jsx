import React, { useEffect, useMemo, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Plus,
  Trash2,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Sliders,
} from "lucide-react";
import { GRAPH_ALGORITHM_LIST, GRAPH_ALGORITHM_MAP } from "./graph-algorithms/graphAlgorithmsData";
import { GRAPH_PRESETS } from "./graph-algorithms/graphPresets";
import { generateAlgorithmSteps, validateGraphRules } from "./graph-algorithms/graphStepGenerators";
import GraphCanvas from "./graph-algorithms/GraphCanvas";
import AlgorithmRulesPanel from "./graph-algorithms/AlgorithmRulesPanel";

const ALGO_CATEGORIES = ["All", "Traversal", "Shortest Path", "Spanning Tree (MST)", "Structural & DAG"];

export default function GraphAlgorithmVisualizer() {
  const [selectedAlgoId, setSelectedAlgoId] = useState("bfs");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [activePresetId, setActivePresetId] = useState("unweighted_network");

  const [nodes, setNodes] = useState(GRAPH_PRESETS.unweighted_network.nodes);
  const [edges, setEdges] = useState(GRAPH_PRESETS.unweighted_network.edges);
  const [isDirected, setIsDirected] = useState(GRAPH_PRESETS.unweighted_network.isDirected);
  const [startVertex, setStartVertex] = useState("A");

  // Interactive graph editor state
  const [viewMode, setViewMode] = useState("canvas"); // 'canvas' | 'adj_list' | 'adj_matrix'
  const [selectedNodeForEdge, setSelectedNodeForEdge] = useState(null);
  const [edgeWeightDraft, setEdgeWeightDraft] = useState(4);
  const [deleteMode, setDeleteMode] = useState(false);

  // Playback state
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(850);

  useEffect(() => {
    document.title = "Graph Algorithm Visualizer with Rules & Explanations | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  const currentAlgo = GRAPH_ALGORITHM_MAP[selectedAlgoId] || GRAPH_ALGORITHM_LIST[0];

  const ruleValidation = useMemo(
    () => validateGraphRules(selectedAlgoId, nodes, edges, isDirected),
    [selectedAlgoId, nodes, edges, isDirected]
  );

  const steps = useMemo(
    () => generateAlgorithmSteps(selectedAlgoId, nodes, edges, isDirected, startVertex),
    [selectedAlgoId, nodes, edges, isDirected, startVertex]
  );

  useEffect(() => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [selectedAlgoId, nodes, edges, isDirected, startVertex]);

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return undefined;
    if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps.length, speedMs]);

  const currentStep = steps[currentStepIdx] || steps[0] || null;

  const loadPreset = (presetKey) => {
    const preset = GRAPH_PRESETS[presetKey];
    if (!preset) return;
    setActivePresetId(presetKey);
    setNodes(preset.nodes.map((n) => ({ ...n })));
    setEdges(preset.edges.map((e) => ({ ...e })));
    setIsDirected(preset.isDirected);
    setStartVertex(preset.nodes[0]?.id || "A");
    setSelectedNodeForEdge(null);
    setDeleteMode(false);
  };

  const handleSelectAlgorithm = (algoId) => {
    setSelectedAlgoId(algoId);
    const targetAlgo = GRAPH_ALGORITHM_MAP[algoId];
    if (targetAlgo?.recommendedPreset) {
      loadPreset(targetAlgo.recommendedPreset);
    }
  };

  const handleAddVertex = () => {
    if (nodes.length >= 12) return;
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const used = new Set(nodes.map((n) => n.id));
    const nextLabel = alphabet.split("").find((ch) => !used.has(ch)) || `N${nodes.length + 1}`;
    const x = 100 + ((nodes.length * 95) % 480);
    const y = 75 + ((nodes.length * 65) % 210);
    setNodes((prev) => [...prev, { id: nextLabel, label: nextLabel, x, y }]);
  };

  const handleMoveVertex = (nodeId, x, y) => {
    setNodes((prev) => prev.map((n) => (n.id === nodeId ? { ...n, x, y } : n)));
  };

  const handleDeleteNode = (nodeId) => {
    const remaining = nodes.filter((n) => n.id !== nodeId);
    setNodes(remaining);
    setEdges((prev) => prev.filter((e) => e.from !== nodeId && e.to !== nodeId));
    if (startVertex === nodeId && remaining[0]) {
      setStartVertex(remaining[0].id);
    }
    setSelectedNodeForEdge(null);
  };

  const handleDeleteEdge = (edgeId) => {
    setEdges((prev) => prev.filter((e) => e.id !== edgeId));
  };

  const handleVertexClick = (nodeId) => {
    if (deleteMode) {
      handleDeleteNode(nodeId);
      return;
    }

    if (!selectedNodeForEdge) {
      setSelectedNodeForEdge(nodeId);
      return;
    }

    if (selectedNodeForEdge === nodeId) {
      setSelectedNodeForEdge(null);
      return;
    }

    const parsedWeight = Number(edgeWeightDraft);
    const w = Number.isFinite(parsedWeight) ? parsedWeight : 1;
    const exists = edges.some((e) =>
      isDirected
        ? e.from === selectedNodeForEdge && e.to === nodeId
        : (e.from === selectedNodeForEdge && e.to === nodeId) ||
          (e.from === nodeId && e.to === selectedNodeForEdge)
    );

    if (!exists) {
      setEdges((prev) => [
        ...prev,
        { id: `e-${Date.now()}-${prev.length}`, from: selectedNodeForEdge, to: nodeId, weight: w },
      ]);
    }
    setSelectedNodeForEdge(null);
  };

  const visibleAlgorithms = useMemo(
    () =>
      categoryFilter === "All"
        ? GRAPH_ALGORITHM_LIST
        : GRAPH_ALGORITHM_LIST.filter((a) => a.category === categoryFilter),
    [categoryFilter]
  );

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Header */}
        <header className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 p-5 sm:p-7 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DSA TOOLS · 8 GRAPH ALGORITHMS WITH RULES &amp; EXPLANATIONS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Graph Algorithm Visualizer &amp; Rule Studio
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
                Step forward and backward through BFS, DFS, Dijkstra, Bellman-Ford, Kruskal MST, Prim MST, Kahn&apos;s Topological Sort, and Bipartite 2-Coloring with live rule verification.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ALGO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Algorithm Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
            {visibleAlgorithms.map((algo) => (
              <button
                key={algo.id}
                type="button"
                onClick={() => handleSelectAlgorithm(algo.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border flex items-center gap-2 ${
                  selectedAlgoId === algo.id
                    ? "bg-gradient-to-r from-cyan-500 to-sky-400 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-500/20"
                    : "bg-slate-950/90 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white"
                }`}
              >
                <span>{algo.shortName}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    selectedAlgoId === algo.id ? "bg-slate-950/20 text-slate-950" : "bg-slate-900 text-cyan-400"
                  }`}
                >
                  {algo.badge}
                </span>
              </button>
            ))}
          </div>
        </header>

        {/* Live Precondition Rule Status Banner */}
        <div
          className={`rounded-2xl px-4 py-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm ${
            ruleValidation.status === "violation"
              ? "bg-rose-950/60 border-rose-500/50 text-rose-200"
              : ruleValidation.status === "warning"
              ? "bg-amber-950/50 border-amber-500/40 text-amber-200"
              : "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {ruleValidation.status === "ok" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <span>{ruleValidation.message}</span>
          </div>

          {ruleValidation.status !== "ok" && (
            <button
              type="button"
              onClick={() => loadPreset(currentAlgo.recommendedPreset)}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shrink-0 cursor-pointer"
            >
              Load Valid Preset for {currentAlgo.shortName}
            </button>
          )}
        </div>

        {/* Main 2-Column Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Controls + Stepper + Canvas + Auxiliary Structure */}
          <div className="lg:col-span-7 space-y-4">
            {/* Graph Preset & Editor Controls */}
            <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-slate-400 font-mono">Preset:</span>
                  <select
                    value={activePresetId}
                    onChange={(e) => loadPreset(e.target.value)}
                    aria-label="Graph preset"
                    className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-semibold outline-none focus:border-cyan-400"
                  >
                    {Object.values(GRAPH_PRESETS).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {currentAlgo.needsStartVertex && (
                    <select
                      value={startVertex}
                      onChange={(e) => setStartVertex(e.target.value)}
                      aria-label="Start vertex"
                      className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 font-mono font-bold outline-none"
                    >
                      {nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          Start: {n.label}
                        </option>
                      ))}
                    </select>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsDirected((d) => !d)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-semibold cursor-pointer ${
                      isDirected
                        ? "bg-purple-950/70 border-purple-500 text-purple-300"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>{isDirected ? "Directed" : "Undirected"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAddVertex}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Vertex
                  </button>

                  <label className="inline-flex items-center gap-1 bg-slate-950 border border-slate-700 rounded-xl px-2 py-1 text-slate-300 font-mono">
                    <span>w=</span>
                    <input
                      type="number"
                      value={edgeWeightDraft}
                      onChange={(e) => setEdgeWeightDraft(e.target.value)}
                      className="w-12 bg-transparent text-amber-300 font-bold outline-none text-center"
                      aria-label="New edge weight"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setDeleteMode((d) => !d);
                      setSelectedNodeForEdge(null);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border cursor-pointer ${
                      deleteMode
                        ? "bg-rose-600 text-white border-rose-400 font-bold"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white"
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{deleteMode ? "Done Deleting" : "Delete"}</span>
                  </button>
                </div>
              </div>

              {/* Playback Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentStepIdx(0);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    title="Reset to Step 1"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentStepIdx((prev) => Math.max(0, prev - 1));
                    }}
                    disabled={currentStepIdx <= 0}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-white cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    Prev
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (currentStepIdx >= steps.length - 1) setCurrentStepIdx(0);
                      setIsPlaying((p) => !p);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? "Pause" : "Play"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                    }}
                    disabled={currentStepIdx >= steps.length - 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-white cursor-pointer"
                  >
                    Next
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-cyan-300 font-bold">
                    Step {steps.length > 0 ? currentStepIdx + 1 : 0} / {steps.length}
                  </span>
                  <Sliders className="w-3.5 h-3.5 text-slate-400 ml-1" />
                  {[
                    { label: "0.5x", ms: 1300 },
                    { label: "1x", ms: 850 },
                    { label: "2x", ms: 400 },
                  ].map((s) => (
                    <button
                      key={s.ms}
                      type="button"
                      onClick={() => setSpeedMs(s.ms)}
                      className={`px-2 py-1 rounded-lg border cursor-pointer ${
                        speedMs === s.ms
                          ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                          : "bg-slate-950 border-slate-800 text-slate-400"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Step Explanation + Rule Applied Card */}
            {currentStep && (
              <div
                className={`rounded-2xl p-4 border space-y-1.5 ${
                  currentStep.ruleStatus === "violation"
                    ? "bg-rose-950/50 border-rose-500/50"
                    : currentStep.ruleStatus === "warning"
                    ? "bg-amber-950/40 border-amber-500/40"
                    : "bg-gradient-to-r from-cyan-950/60 to-slate-900 border-cyan-500/40"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{currentStep.title}</span>
                  {currentStep.ruleApplied && (
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-[11px] font-mono text-cyan-300">
                      {currentStep.ruleApplied}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{currentStep.explanation}</p>
              </div>
            )}

            {/* Canvas + Representation Tabs */}
            <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-4 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5">
                  {[
                    { id: "canvas", label: "Interactive Graph" },
                    { id: "adj_list", label: "Adjacency List" },
                    { id: "adj_matrix", label: "Adjacency Matrix" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setViewMode(m.id)}
                      className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                        viewMode === m.id ? "bg-cyan-500 text-slate-950 font-bold" : "bg-slate-950 text-slate-400"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-slate-400">
                  V={nodes.length} · E={edges.length}
                </span>
              </div>

              <GraphCanvas
                nodes={nodes}
                edges={edges}
                isDirected={isDirected}
                startVertex={startVertex}
                needsStartVertex={currentAlgo.needsStartVertex}
                currentStep={currentStep}
                viewMode={viewMode}
                selectedNodeForEdge={selectedNodeForEdge}
                deleteMode={deleteMode}
                onVertexClick={handleVertexClick}
                onMoveVertex={handleMoveVertex}
                onDeleteEdge={handleDeleteEdge}
              />

              {/* Auxiliary Data Structure Live Strip */}
              {currentStep && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-300 font-bold uppercase">{currentStep.auxTitle}</span>
                    {currentStep.resultOrder?.length > 0 && (
                      <span className="text-emerald-300">
                        Result: {currentStep.resultOrder.join(" → ")}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentStep.auxItems.length === 0 ? (
                      <span className="text-xs font-mono text-slate-500">(empty)</span>
                    ) : (
                      currentStep.auxItems.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200"
                        >
                          {item}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Explanations, Rules, Live Code & Comparison */}
          <div className="lg:col-span-5">
            <AlgorithmRulesPanel
              algo={currentAlgo}
              currentStep={currentStep}
              steps={steps}
              currentStepIdx={currentStepIdx}
              onJumpStep={(idx) => {
                setIsPlaying(false);
                setCurrentStepIdx(idx);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
