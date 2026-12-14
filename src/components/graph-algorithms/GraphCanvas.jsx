import React, { useRef, useState } from "react";
import { Move, Trash2 } from "lucide-react";

const NODE_STYLE_MAP = {
  unvisited: { fill: "#0f172a", stroke: "#475569", text: "#cbd5e1" },
  frontier: { fill: "#083344", stroke: "#22d3ee", text: "#cffafe" },
  active: { fill: "#451a03", stroke: "#fbbf24", text: "#fef3c7" },
  visited: { fill: "#064e3b", stroke: "#34d399", text: "#d1fae5" },
  colorA: { fill: "#0c4a6e", stroke: "#38bdf8", text: "#e0f2fe" },
  colorB: { fill: "#78350f", stroke: "#fbbf24", text: "#fef3c7" },
  conflict: { fill: "#881337", stroke: "#fb7185", text: "#ffe4e6" },
};

const EDGE_STYLE_MAP = {
  idle: { stroke: "#475569", width: 2.2, dash: undefined, opacity: 0.85 },
  checking: { stroke: "#fbbf24", width: 3.5, dash: "6 4", opacity: 1 },
  relaxed: { stroke: "#22d3ee", width: 4, dash: undefined, opacity: 1 },
  tree: { stroke: "#10b981", width: 4.2, dash: undefined, opacity: 1 },
  rejected: { stroke: "#64748b", width: 1.5, dash: "4 4", opacity: 0.45 },
  conflict: { stroke: "#f43f5e", width: 4.5, dash: undefined, opacity: 1 },
};

export default function GraphCanvas({
  nodes,
  edges,
  isDirected,
  startVertex,
  needsStartVertex,
  currentStep,
  viewMode,
  selectedNodeForEdge,
  deleteMode,
  onVertexClick,
  onMoveVertex,
  onDeleteEdge,
}) {
  const svgRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const movedRef = useRef(false);

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const nodeStates = currentStep?.nodeStates || {};
  const edgeStates = currentStep?.edgeStates || {};
  const badges = currentStep?.badges || {};

  const getSvgCoords = (e) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((e.clientX - rect.left) / rect.width) * 680;
    const y = ((e.clientY - rect.top) / rect.height) * 340;
    return {
      x: Math.max(32, Math.min(648, Math.round(x))),
      y: Math.max(32, Math.min(308, Math.round(y))),
    };
  };

  const handleMouseMove = (e) => {
    if (!draggingId) return;
    const coords = getSvgCoords(e);
    if (!coords) return;
    movedRef.current = true;
    onMoveVertex(draggingId, coords.x, coords.y);
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  if (viewMode === "adj_list") {
    return (
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 h-[350px] overflow-auto">
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
          Adjacency List ({isDirected ? "Directed" : "Undirected"})
        </h4>
        <div className="space-y-2">
          {nodes.map((n) => {
            const list = edges
              .filter((e) => e.from === n.id || (!isDirected && e.to === n.id))
              .map((e) => ({
                target: e.from === n.id ? e.to : e.from,
                weight: e.weight,
                id: e.id,
              }));
            return (
              <div key={n.id} className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold min-w-[44px] text-center">
                  {n.label}
                </span>
                <span className="text-slate-500">→</span>
                {list.length === 0 ? (
                  <span className="text-slate-600 italic">∅ (no outgoing edges)</span>
                ) : (
                  list.map((item, idx) => (
                    <span
                      key={`${item.id}-${idx}`}
                      className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"
                    >
                      {item.target} <span className="text-amber-300">(w:{item.weight})</span>
                    </span>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (viewMode === "adj_matrix") {
    const weightLookup = {};
    edges.forEach((e) => {
      weightLookup[`${e.from}->${e.to}`] = e.weight;
      if (!isDirected) weightLookup[`${e.to}->${e.from}`] = e.weight;
    });

    return (
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 h-[350px] overflow-auto">
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
          Adjacency Matrix ({nodes.length} × {nodes.length})
        </h4>
        <table className="w-full text-xs font-mono text-center border-collapse">
          <thead>
            <tr>
              <th className="p-2 border border-slate-800 text-slate-500">\</th>
              {nodes.map((col) => (
                <th key={col.id} className="p-2 border border-slate-800 text-cyan-300 bg-slate-900">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {nodes.map((row) => (
              <tr key={row.id}>
                <th className="p-2 border border-slate-800 text-cyan-300 bg-slate-900">{row.label}</th>
                {nodes.map((col) => {
                  const val = weightLookup[`${row.id}->${col.id}`];
                  const hasEdge = val !== undefined;
                  return (
                    <td
                      key={col.id}
                      className={`p-2 border border-slate-800 ${
                        hasEdge ? "bg-emerald-950/40 text-emerald-300 font-bold" : "text-slate-600"
                      }`}
                    >
                      {hasEdge ? val : "∞"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-cyan-300">
          {deleteMode ? (
            <>
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-rose-300">Delete Mode ON: click any node or edge weight to remove it</span>
            </>
          ) : (
            <>
              <Move className="w-3.5 h-3.5" />
              <span>
                {selectedNodeForEdge
                  ? `Edge start = ${selectedNodeForEdge}: click destination vertex`
                  : "Drag nodes to arrange · Click two vertices to connect edge"}
              </span>
            </>
          )}
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" /> Idle</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Frontier</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Active</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Done/Tree</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Conflict</span>
        </div>
      </div>

      <div className="relative bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner h-[350px]">
        <svg
          ref={svgRef}
          viewBox="0 0 680 340"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="w-full h-full select-none"
        >
          <defs>
            {["idle", "checking", "relaxed", "tree", "rejected", "conflict"].map((stateKey) => (
              <marker
                key={stateKey}
                id={`arrow-${stateKey}`}
                markerWidth="8"
                markerHeight="8"
                refX="23"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 8 3.5, 0 7" fill={EDGE_STYLE_MAP[stateKey].stroke} />
              </marker>
            ))}
          </defs>

          {/* Subtle grid */}
          <pattern id="ga-grid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#1e293b" strokeWidth="0.6" opacity="0.55" />
          </pattern>
          <rect width="680" height="340" fill="url(#ga-grid)" />

          {/* Edges */}
          {edges.map((edge) => {
            const u = nodeMap[edge.from];
            const v = nodeMap[edge.to];
            if (!u || !v) return null;

            const eState = edgeStates[edge.id] || "idle";
            const style = EDGE_STYLE_MAP[eState] || EDGE_STYLE_MAP.idle;
            const hasReverse =
              isDirected &&
              edges.some((other) => other.id !== edge.id && other.from === edge.to && other.to === edge.from);

            const dx = v.x - u.x;
            const dy = v.y - u.y;
            const dist = Math.hypot(dx, dy) || 1;
            const nx = -dy / dist;
            const ny = dx / dist;
            const curveOffset = hasReverse ? 22 : 0;
            const cx = (u.x + v.x) / 2 + nx * curveOffset;
            const cy = (u.y + v.y) / 2 + ny * curveOffset;

            const dPath = hasReverse
              ? `M ${u.x} ${u.y} Q ${cx} ${cy} ${v.x} ${v.y}`
              : `M ${u.x} ${u.y} L ${v.x} ${v.y}`;

            const labelX = hasReverse ? (u.x + 2 * cx + v.x) / 4 : (u.x + v.x) / 2;
            const labelY = hasReverse ? (u.y + 2 * cy + v.y) / 4 : (u.y + v.y) / 2;

            return (
              <g
                key={edge.id}
                className={deleteMode ? "cursor-pointer" : undefined}
                onClick={() => {
                  if (deleteMode) onDeleteEdge(edge.id);
                }}
              >
                <path
                  d={dPath}
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth={style.width}
                  strokeDasharray={style.dash}
                  opacity={style.opacity}
                  markerEnd={isDirected ? `url(#arrow-${eState})` : undefined}
                />
                {/* Weight Pill */}
                <g transform={`translate(${labelX}, ${labelY})`}>
                  <rect
                    x="-14"
                    y="-10"
                    width="28"
                    height="20"
                    rx="6"
                    fill={Number(edge.weight) < 0 ? "#4c0519" : "#0f172a"}
                    stroke={deleteMode ? "#f43f5e" : style.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={Number(edge.weight) < 0 ? "#fda4af" : "#f8fafc"}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {edge.weight}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Vertices */}
          {nodes.map((node) => {
            const stKey = nodeStates[node.id] || "unvisited";
            const st = NODE_STYLE_MAP[stKey] || NODE_STYLE_MAP.unvisited;
            const isStart = needsStartVertex && startVertex === node.id;
            const isEdgeOrigin = selectedNodeForEdge === node.id;
            const badgeText = badges[node.id];

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                className="cursor-pointer"
                onMouseDown={() => {
                  movedRef.current = false;
                  if (!deleteMode) setDraggingId(node.id);
                }}
                onClick={() => {
                  if (!movedRef.current) onVertexClick(node.id);
                }}
              >
                {isStart && (
                  <circle
                    r="26"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    opacity="0.85"
                  />
                )}
                {isEdgeOrigin && (
                  <circle r="27" fill="none" stroke="#f43f5e" strokeWidth="2.5" opacity="0.95" />
                )}
                <circle
                  r="20"
                  fill={st.fill}
                  stroke={deleteMode ? "#f43f5e" : st.stroke}
                  strokeWidth="2.8"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={st.text}
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>

                {badgeText && (
                  <g transform="translate(0, -31)">
                    <rect
                      x="-26"
                      y="-9"
                      width="52"
                      height="17"
                      rx="5"
                      fill="#020617"
                      stroke={st.stroke}
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#f8fafc"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {badgeText}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
