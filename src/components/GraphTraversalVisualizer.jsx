import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Plus,
  Trash2,
  GitBranch,
  Layers,
  Sliders,
  ArrowRight,
  Undo2,
  Hand,
} from "lucide-react";
import { GRAPH_PRESETS } from "./graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "./graph-algorithms/graphStepGenerators";
import GraphCanvas from "./graph-algorithms/GraphCanvas";
import TraversalAuxVisualizer from "./graph-algorithms/TraversalAuxVisualizer";
import EditableCCodeBlock from "../common/EditableCCodeBlock";

const BFS_VS_DFS_CODE = `#include <stdio.h>
#include <stdbool.h>
#define MAXV 26

// 1. BFS uses a FIFO Queue (marks visited ON ENQUEUE -> shortest unweighted path!)
void BFS(int adj[MAXV][MAXV], int n, int start) {
    bool visited[MAXV] = { false };
    int q[MAXV], front = 0, rear = 0;

    visited[start] = true;
    q[rear++] = start; // Enqueue at REAR

    while (front < rear) {
        int u = q[front++]; // Dequeue from FRONT
        printf("%c ", 'A' + u);
        for (int v = 0; v < n; v++) {
            if (adj[u][v] && !visited[v]) {
                visited[v] = true; // MUST mark before pushing!
                q[rear++] = v;
            }
        }
    }
}

// 2. DFS uses a LIFO Stack / Recursion Call Stack (explores full depth first)
void DFS(int adj[MAXV][MAXV], int n, int u, bool visited[]) {
    visited[u] = true;
    printf("%c ", 'A' + u);
    for (int v = 0; v < n; v++) {
        if (adj[u][v] && !visited[v]) {
            DFS(adj, n, v, visited);
        }
    }
}`;

export default function GraphTraversalVisualizer() {
  const [controlMode, setControlMode] = useState("guided"); // 'guided' | 'manual'
  const [mode, setMode] = useState("compare"); // 'bfs' | 'dfs' | 'compare'
  const [activePresetId, setActivePresetId] = useState("unweighted_network");
  const [nodes, setNodes] = useState(GRAPH_PRESETS.unweighted_network.nodes);
  const [edges, setEdges] = useState(GRAPH_PRESETS.unweighted_network.edges);
  const [isDirected, setIsDirected] = useState(false);
  const [startVertex, setStartVertex] = useState("A");
  const [selectedNodeForEdge, setSelectedNodeForEdge] = useState(null);
  const [deleteMode, setDeleteMode] = useState(false);

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(850);

  // Build adjacency helper for Manual Mode
  const adjList = useMemo(() => {
    const adj = {};
    nodes.forEach((n) => { adj[n.id] = []; });
    edges.forEach((e) => {
      adj[e.from]?.push({ edgeId: e.id, to: e.to });
      if (!isDirected && e.from !== e.to) {
        adj[e.to]?.push({ edgeId: e.id, to: e.from });
      }
    });
    Object.keys(adj).forEach((k) => adj[k].sort((a, b) => a.to.localeCompare(b.to)));
    return adj;
  }, [nodes, edges, isDirected]);

  const initManualBfsState = (start) => ({
    queue: [start],
    visited: [start],
    active: null,
    dist: { [start]: 0 },
    order: [],
    treeEdges: [],
    msg: `Ready: [${start}] is in FIFO Queue (Level 0). Click "Dequeue Front" to start!`,
  });

  const initManualDfsState = (start) => ({
    stack: [start],
    visited: [],
    active: null,
    order: [],
    treeEdges: [],
    msg: `Ready: [${start}] is pushed onto Top of Stack. Click "Pop Top" to start!`,
  });

  const [mBfs, setMBfs] = useState(() => initManualBfsState("A"));
  const [mBfsHist, setMBfsHist] = useState([]);
  const [mDfs, setMDfs] = useState(() => initManualDfsState("A"));
  const [mDfsHist, setMDfsHist] = useState([]);

  const resetManualAll = useCallback((start) => {
    const s = start || "A";
    setMBfs(initManualBfsState(s));
    setMBfsHist([]);
    setMDfs(initManualDfsState(s));
    setMDfsHist([]);
  }, []);

  useEffect(() => {
    resetManualAll(startVertex);
  }, [nodes, edges, isDirected, startVertex, resetManualAll]);

  const handleManualBfsDequeue = () => {
    if (mBfs.queue.length === 0) return;
    setMBfsHist((h) => [...h, mBfs]);
    const u = mBfs.queue[0];
    const nextQ = mBfs.queue.slice(1);
    const nbrCount = (adjList[u] || []).filter((e) => !mBfs.visited.includes(e.to)).length;
    setMBfs({
      ...mBfs,
      queue: nextQ,
      active: u,
      order: [...mBfs.order, u],
      msg:
        nbrCount > 0
          ? `Dequeued ${u} (L=${mBfs.dist[u]}). Now enqueue its unvisited neighbors by clicking them!`
          : `Dequeued ${u} (L=${mBfs.dist[u]}). All neighbors of ${u} are already visited — click Dequeue Front next!`,
    });
  };

  const handleManualBfsEnqueue = (v) => {
    const u = mBfs.active;
    if (!u) {
      setMBfs((s) => ({ ...s, msg: "Tip: Click 'Dequeue Front' first to pick an active vertex before enqueueing neighbors!" }));
      return;
    }
    const edge = (adjList[u] || []).find((e) => e.to === v);
    if (!edge) {
      setMBfs((s) => ({ ...s, msg: `Rule Check: ${v} is NOT an outgoing neighbor of current vertex ${u}!` }));
      return;
    }
    if (mBfs.visited.includes(v)) {
      setMBfs((s) => ({ ...s, msg: `Skipped ${v}: ${v} is already marked visited (prevents duplicate queue items!).` }));
      return;
    }
    setMBfsHist((h) => [...h, mBfs]);
    const nextLevel = (mBfs.dist[u] || 0) + 1;
    setMBfs({
      ...mBfs,
      queue: [...mBfs.queue, v],
      visited: [...mBfs.visited, v],
      dist: { ...mBfs.dist, [v]: nextLevel },
      treeEdges: [...mBfs.treeEdges, edge.edgeId],
      msg: `Enqueued ${v} (L=${nextLevel}) at REAR and marked visited[${v}] = true!`,
    });
  };

  const handleManualDfsPop = () => {
    if (mDfs.stack.length === 0) return;
    setMDfsHist((h) => [...h, mDfs]);
    const u = mDfs.stack[mDfs.stack.length - 1];
    const nextStack = mDfs.stack.slice(0, -1);
    if (mDfs.visited.includes(u)) {
      setMDfs({
        ...mDfs,
        stack: nextStack,
        msg: `Popped ${u} — already visited along a deeper branch, skipped safely!`,
      });
      return;
    }
    const nextVisited = [...mDfs.visited, u];
    const nextOrder = [...mDfs.order, u];
    setMDfs({
      ...mDfs,
      stack: nextStack,
      visited: nextVisited,
      active: u,
      order: nextOrder,
      msg: `Popped & Visited ${u} (#${nextOrder.length})! Now push any unvisited neighbor of ${u} onto the Stack.`,
    });
  };

  const handleManualDfsPush = (v) => {
    const u = mDfs.active;
    if (!u) {
      setMDfs((s) => ({ ...s, msg: "Tip: Click 'Pop Top' first to visit a vertex before pushing neighbors!" }));
      return;
    }
    const edge = (adjList[u] || []).find((e) => e.to === v);
    if (!edge) {
      setMDfs((s) => ({ ...s, msg: `Rule Check: ${v} is NOT an outgoing neighbor of current vertex ${u}!` }));
      return;
    }
    if (mDfs.visited.includes(v)) {
      setMDfs((s) => ({ ...s, msg: `Skipped ${v}: ${v} is already visited — avoid cycling back!` }));
      return;
    }
    setMDfsHist((h) => [...h, mDfs]);
    setMDfs({
      ...mDfs,
      stack: [...mDfs.stack, v],
      treeEdges: [...mDfs.treeEdges, edge.edgeId],
      msg: `Pushed ${v} onto TOP of Stack!`,
    });
  };

  const manualBfsStep = useMemo(() => {
    const nodeStates = {};
    const edgeStates = {};
    const badges = {};
    nodes.forEach((n) => {
      if (mBfs.active === n.id) nodeStates[n.id] = "active";
      else if (mBfs.queue.includes(n.id)) nodeStates[n.id] = "frontier";
      else if (mBfs.visited.includes(n.id)) nodeStates[n.id] = "visited";
      else nodeStates[n.id] = "unvisited";
      if (mBfs.dist[n.id] !== undefined) badges[n.id] = `L=${mBfs.dist[n.id]}`;
    });
    mBfs.treeEdges.forEach((eid) => { edgeStates[eid] = "tree"; });
    return {
      title: `Manual BFS · Active: ${mBfs.active || "None"}`,
      explanation: mBfs.msg,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Manual FIFO Queue",
      auxItems: mBfs.queue.length ? mBfs.queue : ["(empty)"],
      resultOrder: mBfs.order,
    };
  }, [nodes, mBfs]);

  const manualDfsStep = useMemo(() => {
    const nodeStates = {};
    const edgeStates = {};
    const badges = {};
    nodes.forEach((n) => {
      if (mDfs.active === n.id) nodeStates[n.id] = "active";
      else if (mDfs.stack.includes(n.id)) nodeStates[n.id] = "frontier";
      else if (mDfs.visited.includes(n.id)) nodeStates[n.id] = "visited";
      else nodeStates[n.id] = "unvisited";
      const oIdx = mDfs.order.indexOf(n.id);
      if (oIdx !== -1) badges[n.id] = `#${oIdx + 1}`;
    });
    mDfs.treeEdges.forEach((eid) => { edgeStates[eid] = "tree"; });
    return {
      title: `Manual DFS · Active: ${mDfs.active || "None"}`,
      explanation: mDfs.msg,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Manual LIFO Stack",
      auxItems: mDfs.stack.length ? mDfs.stack : ["(empty)"],
      resultOrder: mDfs.order,
    };
  }, [nodes, mDfs]);

  useEffect(() => {
    document.title = "Graph Traversal Visualizer: BFS Queue vs DFS Stack | Coder & AccoTax";
    window.scrollTo(0, 0);
  }, []);

  const bfsSteps = useMemo(
    () => generateAlgorithmSteps("bfs", nodes, edges, isDirected, startVertex),
    [nodes, edges, isDirected, startVertex]
  );
  const dfsSteps = useMemo(
    () => generateAlgorithmSteps("dfs", nodes, edges, isDirected, startVertex),
    [nodes, edges, isDirected, startVertex]
  );

  const totalSteps =
    mode === "bfs"
      ? bfsSteps.length
      : mode === "dfs"
      ? dfsSteps.length
      : Math.max(bfsSteps.length, dfsSteps.length);

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [mode, nodes, edges, isDirected, startVertex]);

  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) return undefined;
    if (stepIdx >= totalSteps - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx, totalSteps, speedMs]);

  // ArrowLeft / ArrowRight / Spacebar one-by-one stepping shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIsPlaying(false);
        setStepIdx((p) => Math.max(0, p - 1));
      } else if (e.key === " ") {
        e.preventDefault();
        setStepIdx((p) => (p >= totalSteps - 1 ? 0 : p));
        setIsPlaying((pl) => !pl);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [totalSteps]);

  const bfsCur = bfsSteps[Math.min(stepIdx, bfsSteps.length - 1)] || bfsSteps[0];
  const dfsCur = dfsSteps[Math.min(stepIdx, dfsSteps.length - 1)] || dfsSteps[0];

  const loadPreset = (key) => {
    const p = GRAPH_PRESETS[key];
    if (!p) return;
    setActivePresetId(key);
    setNodes(p.nodes.map((n) => ({ ...n })));
    setEdges(p.edges.map((e) => ({ ...e })));
    setIsDirected(p.isDirected);
    setStartVertex(p.nodes[0]?.id || "A");
    setSelectedNodeForEdge(null);
    setDeleteMode(false);
  };

  const handleAddVertex = () => {
    const used = new Set(nodes.map((n) => n.id));
    let nextId = null;
    for (let code = 65; code <= 90; code++) {
      const ch = String.fromCharCode(code);
      if (!used.has(ch)) {
        nextId = ch;
        break;
      }
    }
    if (!nextId) return;
    setNodes((prev) => [
      ...prev,
      { id: nextId, x: 140 + ((prev.length * 75) % 420), y: 95 + ((prev.length * 55) % 180) },
    ]);
  };

  const handleVertexClick = (id) => {
    if (deleteMode) {
      if (nodes.length <= 1) return;
      const nextNodes = nodes.filter((n) => n.id !== id);
      setNodes(nextNodes);
      setEdges((prev) => prev.filter((e) => e.from !== id && e.to !== id));
      if (startVertex === id && nextNodes[0]) setStartVertex(nextNodes[0].id);
      setSelectedNodeForEdge(null);
      return;
    }
    if (!selectedNodeForEdge) {
      setSelectedNodeForEdge(id);
      return;
    }
    if (selectedNodeForEdge === id) {
      setSelectedNodeForEdge(null);
      return;
    }
    const exists = edges.some(
      (e) =>
        (e.from === selectedNodeForEdge && e.to === id) ||
        (!isDirected && e.from === id && e.to === selectedNodeForEdge)
    );
    if (!exists) {
      setEdges((prev) => [...prev, { id: `e-${Date.now()}`, from: selectedNodeForEdge, to: id, weight: 1 }]);
    }
    setSelectedNodeForEdge(null);
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-bold inline-flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" /> INTERACTIVE GRAPH TRAVERSAL STUDIO
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white pt-1">
              BFS <span className="text-cyan-400">FIFO Queue</span> vs DFS <span className="text-purple-400">LIFO Stack</span> Visualizer
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-3xl">
              Watch step-by-step how Breadth-First Search maintains a <strong className="text-cyan-300">FIFO Queue (FRONT/REAR)</strong> to explore level-by-level, and compare it live side-by-side against Depth-First Search&apos;s <strong className="text-purple-300">LIFO Stack (TOP/BOTTOM)</strong>!
            </p>
          </div>
          <Link
            to="/tools/graph-algorithm-visualizer"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-300 inline-flex items-center gap-1.5 shrink-0"
          >
            <span>All 8 Graph Algorithms</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mode Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setControlMode("guided"); setIsPlaying(false); }}
              className={`px-3.5 py-2 rounded-xl border font-bold cursor-pointer transition ${
                controlMode === "guided"
                  ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow"
                  : "bg-slate-950 border-slate-700 text-slate-300"
              }`}
            >
              Guided Auto-Steps
            </button>
            <button
              type="button"
              onClick={() => { setControlMode("manual"); setIsPlaying(false); resetManualAll(startVertex); }}
              className={`px-3.5 py-2 rounded-xl border font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                controlMode === "manual"
                  ? "bg-amber-400 text-slate-950 border-amber-200 shadow"
                  : "bg-slate-950 border-slate-700 text-amber-300 hover:border-amber-400/50"
              }`}
            >
              <Hand className="w-3.5 h-3.5" />
              <span>You Drive Every Step (Manual)</span>
            </button>

            {[
              { id: "compare", label: "Side-by-Side Race" },
              { id: "bfs", label: "BFS Queue Only" },
              { id: "dfs", label: "DFS Stack Only" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-3.5 py-2 rounded-xl border font-bold cursor-pointer transition ${
                  mode === m.id
                    ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow"
                    : "bg-slate-950 border-slate-700 text-slate-300 hover:border-cyan-500/40"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 mr-1">Presets:</span>
            {Object.entries(GRAPH_PRESETS).slice(0, 4).map(([key, p]) => (
              <button
                key={key}
                type="button"
                onClick={() => loadPreset(key)}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  activePresetId === key
                    ? "bg-sky-600 text-white border-sky-400 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-300"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Controls + Builder */}
      <section className="max-w-7xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDirected((d) => !d)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 font-bold cursor-pointer"
            >
              {isDirected ? "Directed (→)" : "Undirected (—)"}
            </button>
            <label className="flex items-center gap-1.5 text-slate-300">
              <span>Start Node:</span>
              <select
                value={startVertex}
                onChange={(e) => setStartVertex(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 font-mono font-bold"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>{n.id}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={handleAddVertex}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold cursor-pointer inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Vertex
            </button>
            <button
              type="button"
              onClick={() => { setDeleteMode((d) => !d); setSelectedNodeForEdge(null); }}
              className={`px-2.5 py-1.5 rounded-xl border font-bold cursor-pointer inline-flex items-center gap-1 ${
                deleteMode ? "bg-rose-600 text-white border-rose-400" : "bg-slate-950 border-slate-700 text-slate-300"
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" /> {deleteMode ? "Done Deleting" : "Delete"}
            </button>
            <span className="text-[11px] text-slate-400">
              {selectedNodeForEdge ? `Connecting from ${selectedNodeForEdge} — click target vertex` : "Tip: Click two nodes to connect edge, or drag nodes"}
            </span>
          </div>

          {controlMode === "guided" ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <button type="button" onClick={() => { setIsPlaying(false); setStepIdx(0); }} title="First Step" className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-mono text-[11px] cursor-pointer"><RotateCcw className="w-3.5 h-3.5 inline" /></button>
              <button type="button" disabled={stepIdx <= 0} onClick={() => { setIsPlaying(false); setStepIdx((p) => Math.max(0, p - 1)); }} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev (←)</button>
              <button type="button" onClick={() => { if (stepIdx >= totalSteps - 1) setStepIdx(0); setIsPlaying((p) => !p); }} className="px-4 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-extrabold cursor-pointer inline-flex items-center gap-1">
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>
              <button type="button" disabled={stepIdx >= totalSteps - 1} onClick={() => { setIsPlaying(false); setStepIdx((p) => Math.min(totalSteps - 1, p + 1)); }} className="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next (→) <SkipForward className="w-3.5 h-3.5" /></button>
              <span className="font-mono text-cyan-300 font-bold ml-2">Step {stepIdx + 1}/{totalSteps}</span>
              <Sliders className="w-3.5 h-3.5 text-slate-400 ml-1" />
              {[{ l: "0.5x", ms: 1300 }, { l: "1x", ms: 850 }, { l: "2x", ms: 400 }].map((sp) => (
                <button key={sp.ms} type="button" onClick={() => setSpeedMs(sp.ms)} className={`px-2 py-1 rounded-lg border font-mono cursor-pointer ${speedMs === sp.ms ? "bg-cyan-500 text-slate-950 font-bold border-cyan-300" : "bg-slate-950 border-slate-800 text-slate-400"}`}>{sp.l}</button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 font-bold">
                Manual Practice Active — click Dequeue / Pop &amp; click neighbors directly!
              </span>
              <button
                type="button"
                onClick={() => resetManualAll(startVertex)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold cursor-pointer inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Both
              </button>
            </div>
          )}
        </div>

        {controlMode === "guided" && (
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80 text-xs">
            <span className="font-mono text-slate-400 shrink-0">Scrub Every Step:</span>
            <input
              type="range"
              min={0}
              max={Math.max(0, totalSteps - 1)}
              value={stepIdx}
              onChange={(e) => {
                setIsPlaying(false);
                setStepIdx(Number(e.target.value));
              }}
              className="flex-1 accent-cyan-400 cursor-pointer"
            />
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              Tip: Use <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">←</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">→</kbd> keys or click any step below
            </span>
          </div>
        )}
      </section>

      {/* Visual Canvases + Dedicated Queue / Stack Diagrams */}
      <main className={`max-w-7xl mx-auto grid gap-6 ${mode === "compare" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
        {(mode === "bfs" || mode === "compare") && (
          <div className="rounded-3xl bg-slate-900/95 border border-cyan-500/40 p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-cyan-300 flex items-center gap-2">
                <Layers className="w-5 h-5" /> Breadth-First Search (BFS · FIFO Queue)
              </h2>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-200">
                Level-by-Level
              </span>
            </div>
            {(controlMode === "manual" ? manualBfsStep : bfsCur) && (
              <div className="rounded-xl bg-cyan-950/35 border border-cyan-500/30 p-3 text-xs text-slate-100 space-y-0.5">
                <div className="font-bold text-cyan-200">{(controlMode === "manual" ? manualBfsStep : bfsCur).title}</div>
                <p className="text-slate-300">{(controlMode === "manual" ? manualBfsStep : bfsCur).explanation}</p>
              </div>
            )}

            {controlMode === "manual" && (
              <div className="rounded-2xl bg-slate-950 border border-cyan-500/30 p-3.5 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={mBfs.queue.length === 0}
                    onClick={handleManualBfsDequeue}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-extrabold cursor-pointer"
                  >
                    1. Dequeue Front {mBfs.queue[0] ? `(${mBfs.queue[0]})` : ""}
                  </button>
                  <button
                    type="button"
                    disabled={mBfsHist.length === 0}
                    onClick={() => {
                      const prev = mBfsHist[mBfsHist.length - 1];
                      if (prev) { setMBfs(prev); setMBfsHist((h) => h.slice(0, -1)); }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 text-slate-200 font-bold cursor-pointer inline-flex items-center gap-1"
                  >
                    <Undo2 className="w-3.5 h-3.5" /> Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMBfs(initManualBfsState(startVertex)); setMBfsHist([]); }}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 cursor-pointer"
                  >
                    Reset BFS
                  </button>
                </div>
                {mBfs.active && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800">
                    <span className="text-slate-400 font-mono">2. Neighbors of {mBfs.active}:</span>
                    {(adjList[mBfs.active] || []).map((e) => {
                      const vis = mBfs.visited.includes(e.to);
                      return (
                        <button
                          key={e.to}
                          type="button"
                          onClick={() => handleManualBfsEnqueue(e.to)}
                          className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${
                            vis
                              ? "bg-slate-900 border-slate-800 text-slate-500"
                              : "bg-cyan-500/20 hover:bg-cyan-500/35 border-cyan-400 text-cyan-200"
                          }`}
                        >
                          {vis ? `${e.to} (Visited)` : `+ Enqueue ${e.to}`}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <GraphCanvas
              nodes={nodes}
              edges={edges}
              isDirected={isDirected}
              startVertex={startVertex}
              needsStartVertex={true}
              currentStep={controlMode === "manual" ? manualBfsStep : bfsCur}
              viewMode="canvas"
              selectedNodeForEdge={selectedNodeForEdge}
              deleteMode={deleteMode}
              onVertexClick={controlMode === "manual" ? handleManualBfsEnqueue : handleVertexClick}
              onMoveVertex={(id, x, y) => setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x, y } : n)))}
              onDeleteEdge={(edgeId) => setEdges((prev) => prev.filter((e) => e.id !== edgeId))}
            />
            <TraversalAuxVisualizer step={controlMode === "manual" ? manualBfsStep : bfsCur} nodes={nodes} />
          </div>
        )}

        {(mode === "dfs" || mode === "compare") && (
          <div className="rounded-3xl bg-slate-900/95 border border-purple-500/40 p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-purple-300 flex items-center gap-2">
                <GitBranch className="w-5 h-5" /> Depth-First Search (DFS · LIFO Stack)
              </h2>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-purple-950 border border-purple-500/40 text-purple-200">
                Branch-First Deep Dive
              </span>
            </div>
            {(controlMode === "manual" ? manualDfsStep : dfsCur) && (
              <div className="rounded-xl bg-purple-950/35 border border-purple-500/30 p-3 text-xs text-slate-100 space-y-0.5">
                <div className="font-bold text-purple-200">{(controlMode === "manual" ? manualDfsStep : dfsCur).title}</div>
                <p className="text-slate-300">{(controlMode === "manual" ? manualDfsStep : dfsCur).explanation}</p>
              </div>
            )}

            {controlMode === "manual" && (
              <div className="rounded-2xl bg-slate-950 border border-purple-500/30 p-3.5 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={mDfs.stack.length === 0}
                    onClick={handleManualDfsPop}
                    className="px-3.5 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 disabled:opacity-40 text-white font-extrabold cursor-pointer"
                  >
                    1. Pop Top {mDfs.stack.length ? `(${mDfs.stack[mDfs.stack.length - 1]})` : ""}
                  </button>
                  <button
                    type="button"
                    disabled={mDfsHist.length === 0}
                    onClick={() => {
                      const prev = mDfsHist[mDfsHist.length - 1];
                      if (prev) { setMDfs(prev); setMDfsHist((h) => h.slice(0, -1)); }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 text-slate-200 font-bold cursor-pointer inline-flex items-center gap-1"
                  >
                    <Undo2 className="w-3.5 h-3.5" /> Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMDfs(initManualDfsState(startVertex)); setMDfsHist([]); }}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 cursor-pointer"
                  >
                    Reset DFS
                  </button>
                </div>
                {mDfs.active && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800">
                    <span className="text-slate-400 font-mono">2. Neighbors of {mDfs.active}:</span>
                    {(adjList[mDfs.active] || []).map((e) => {
                      const vis = mDfs.visited.includes(e.to);
                      return (
                        <button
                          key={e.to}
                          type="button"
                          onClick={() => handleManualDfsPush(e.to)}
                          className={`px-2.5 py-1 rounded-lg border font-mono font-bold cursor-pointer ${
                            vis
                              ? "bg-slate-900 border-slate-800 text-slate-500"
                              : "bg-purple-500/20 hover:bg-purple-500/35 border-purple-400 text-purple-200"
                          }`}
                        >
                          {vis ? `${e.to} (Visited)` : `+ Push ${e.to}`}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <GraphCanvas
              nodes={nodes}
              edges={edges}
              isDirected={isDirected}
              startVertex={startVertex}
              needsStartVertex={true}
              currentStep={controlMode === "manual" ? manualDfsStep : dfsCur}
              viewMode="canvas"
              selectedNodeForEdge={selectedNodeForEdge}
              deleteMode={deleteMode}
              onVertexClick={controlMode === "manual" ? handleManualDfsPush : handleVertexClick}
              onMoveVertex={(id, x, y) => setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x, y } : n)))}
              onDeleteEdge={(edgeId) => setEdges((prev) => prev.filter((e) => e.id !== edgeId))}
            />
            <TraversalAuxVisualizer step={controlMode === "manual" ? manualDfsStep : dfsCur} nodes={nodes} />
          </div>
        )}
      </main>

      {/* Complete Clickable Step-by-Step Timeline Log (Guided Mode) */}
      {controlMode === "guided" && (
      <section className="max-w-7xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white">Every Step One-by-One Timeline (Click Any Step to Inspect)</h2>
            <p className="text-xs text-slate-400">
              See every Enqueue, Dequeue, Push, Pop, and Skip operation with its exact Queue/Stack snapshot.
            </p>
          </div>
        </div>

        <div className={`grid gap-4 ${mode === "compare" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
          {(mode === "bfs" || mode === "compare") && (
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              <div className="text-xs font-mono font-bold text-cyan-300 uppercase mb-1">
                BFS Queue Steps ({bfsSteps.length})
              </div>
              {bfsSteps.map((st, idx) => {
                const active = Math.min(stepIdx, bfsSteps.length - 1) === idx;
                const qText = st.auxItems.filter((x) => x !== "(empty)").join(", ") || "empty";
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => { setIsPlaying(false); setStepIdx(idx); }}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-mono transition cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? "bg-cyan-500/20 border-cyan-400 text-white font-bold"
                        : "bg-slate-950/80 hover:bg-slate-900 border-slate-800 text-slate-300"
                    }`}
                  >
                    <span className="truncate">{idx + 1}. {st.title}</span>
                    <span className="text-[11px] text-cyan-300 shrink-0">Queue: [{qText}]</span>
                  </button>
                );
              })}
            </div>
          )}

          {(mode === "dfs" || mode === "compare") && (
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              <div className="text-xs font-mono font-bold text-purple-300 uppercase mb-1">
                DFS Stack Steps ({dfsSteps.length})
              </div>
              {dfsSteps.map((st, idx) => {
                const active = Math.min(stepIdx, dfsSteps.length - 1) === idx;
                const sText = st.auxItems.filter((x) => x !== "(empty)").join(", ") || "empty";
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => { setIsPlaying(false); setStepIdx(idx); }}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-mono transition cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? "bg-purple-500/20 border-purple-400 text-white font-bold"
                        : "bg-slate-950/80 hover:bg-slate-900 border-slate-800 text-slate-300"
                    }`}
                  >
                    <span className="truncate">{idx + 1}. {st.title}</span>
                    <span className="text-[11px] text-purple-300 shrink-0">Stack: [{sText}]</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
      )}

      {/* C Implementation Comparison */}
      <section className="max-w-7xl mx-auto space-y-3">
        <h2 className="text-xl font-bold text-cyan-300">BFS (Queue) vs DFS (Stack) in C</h2>
        <EditableCCodeBlock code={BFS_VS_DFS_CODE} initialCode={BFS_VS_DFS_CODE} title="bfs_queue_vs_dfs_stack.c" />
      </section>
    </div>
  );
}
