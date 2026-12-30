import React from "react";
import { ArrowRight, ArrowDown, Layers, CheckCircle2 } from "lucide-react";

/**
 * Rich visual representation of BFS FIFO Queue, DFS LIFO Stack, or generic auxiliary state
 * plus live visited[] boolean array & traversal order strip for students.
 */
export default function TraversalAuxVisualizer({
  step,
  nodes = [],
  compact = false,
}) {
  if (!step) return null;

  const auxTitle = step.auxTitle || "Execution State";
  const isQueue = /queue/i.test(auxTitle);
  const isStack = /stack/i.test(auxTitle);
  const rawItems = Array.isArray(step.auxItems) ? step.auxItems : [];
  const items = rawItems.filter((x) => x !== "(empty)");
  const nodeStates = step.nodeStates || {};
  const badges = step.badges || {};
  const resultOrder = Array.isArray(step.resultOrder) ? step.resultOrder : [];

  return (
    <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-amber-300 font-bold uppercase flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          <span>{auxTitle}</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 normal-case">
            {isQueue ? "FIFO: Dequeue Front · Enqueue Rear" : isStack ? "LIFO: Push & Pop at Top" : `${items.length} items`}
          </span>
        </span>
        {resultOrder.length > 0 && (
          <span className="text-emerald-300 font-bold">
            Visited Order: {resultOrder.join(" → ")}
          </span>
        )}
      </div>

      {/* Visual FIFO Queue Rail */}
      {isQueue && (
        <div className="rounded-xl bg-slate-900/75 border border-cyan-500/30 p-3 space-y-2 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <div className="px-2.5 py-2 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-center shrink-0">
              <div className="text-[9px] font-mono text-emerald-300 font-bold">FRONT</div>
              <div className="text-[10px] font-mono text-slate-300">Dequeue ◀</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 rotate-180" />

            {items.length === 0 ? (
              <div className="px-4 py-2 rounded-lg border border-dashed border-slate-700 text-xs font-mono text-slate-500">
                Queue is EMPTY
              </div>
            ) : (
              items.map((item, idx) => {
                const isFront = idx === 0;
                const isRear = idx === items.length - 1;
                return (
                  <div
                    key={`${item}-${idx}`}
                    className={`px-3.5 py-2 rounded-xl border text-center font-mono min-w-[58px] transition-all ${
                      isFront
                        ? "bg-amber-500/20 border-amber-400 text-amber-100 shadow-md"
                        : isRear
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-100"
                        : "bg-slate-950 border-slate-700 text-slate-200"
                    }`}
                  >
                    <div className="text-sm font-extrabold">{item}</div>
                    <div className="text-[9px] text-slate-400">
                      {badges[item] || `#${idx}`}
                      {isFront ? " (F)" : isRear ? " (R)" : ""}
                    </div>
                  </div>
                );
              })
            )}

            <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0 rotate-180" />
            <div className="px-2.5 py-2 rounded-lg bg-cyan-950/70 border border-cyan-500/40 text-center shrink-0">
              <div className="text-[9px] font-mono text-cyan-300 font-bold">REAR</div>
              <div className="text-[10px] font-mono text-slate-300">◀ Enqueue</div>
            </div>
          </div>
        </div>
      )}

      {/* Visual LIFO Stack Frame */}
      {isStack && (
        <div className="rounded-xl bg-slate-900/75 border border-purple-500/30 p-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="px-2.5 py-1.5 rounded-lg bg-purple-950/70 border border-purple-400/50 text-center font-mono">
              <div className="text-[9px] text-purple-300 font-bold">TOP (Push / Pop)</div>
              <ArrowDown className="w-3.5 h-3.5 text-purple-300 mx-auto" />
            </div>

            {items.length === 0 ? (
              <div className="px-4 py-2 rounded-lg border border-dashed border-slate-700 text-xs font-mono text-slate-500">
                Stack is EMPTY
              </div>
            ) : (
              [...items].reverse().map((item, revIdx) => {
                const isTop = revIdx === 0;
                return (
                  <div
                    key={`${item}-${revIdx}`}
                    className={`px-3.5 py-2 rounded-xl border font-mono text-center min-w-[56px] ${
                      isTop
                        ? "bg-purple-500/25 border-purple-400 text-white font-bold shadow-md"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="text-sm font-extrabold">{item}</div>
                    <div className="text-[9px] text-slate-400">{isTop ? "TOP" : `Depth ${items.length - revIdx}`}</div>
                  </div>
                );
              })
            )}
            <span className="text-[10px] font-mono text-slate-500 ml-auto">BOTTOM</span>
          </div>
        </div>
      )}

      {/* Fallback generic chips for Priority Queue / DSU / Dist Table */}
      {!isQueue && !isStack && (
        <div className="flex flex-wrap gap-1.5">
          {rawItems.length === 0 ? (
            <span className="text-xs font-mono text-slate-500">(empty)</span>
          ) : (
            rawItems.map((item, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200"
              >
                {item}
              </span>
            ))
          )}
        </div>
      )}

      {/* Live visited[] Boolean Array Inspector */}
      {!compact && nodes.length > 0 && (
        <div className="pt-1 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          <span className="text-slate-400 font-bold mr-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> visited[]:
          </span>
          {nodes.map((n) => {
            const st = nodeStates[n.id] || "unvisited";
            const isVis = st === "visited" || st === "active" || st === "frontier";
            return (
              <span
                key={n.id}
                className={`px-2 py-0.5 rounded border ${
                  st === "active"
                    ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                    : st === "frontier"
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : st === "visited"
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                    : "bg-slate-900 border-slate-800 text-slate-500"
                }`}
              >
                {n.id}:{isVis ? "T" : "F"}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
