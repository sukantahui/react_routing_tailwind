// Deterministic snapshot-based step generator for 8 Graph Algorithms.
// Produces pure step arrays so users can Step Forward, Step Backward, Scrub, and Auto-Play
// while inspecting active pseudocode lines, auxiliary structures, and Rule checks.

function buildAdj(nodes, edges, isDirected) {
  const adj = {};
  for (const n of nodes) adj[n.id] = [];
  for (const e of edges) {
    adj[e.from]?.push({ edgeId: e.id, from: e.from, to: e.to, weight: Number(e.weight) || 0 });
    if (!isDirected && e.from !== e.to) {
      adj[e.to]?.push({ edgeId: e.id, from: e.to, to: e.from, weight: Number(e.weight) || 0 });
    }
  }
  for (const id of Object.keys(adj)) {
    adj[id].sort((a, b) => String(a.to).localeCompare(String(b.to)));
  }
  return adj;
}

function cloneObj(obj) {
  return { ...obj };
}

function makeStep(base) {
  return {
    title: base.title || "",
    explanation: base.explanation || "",
    ruleApplied: base.ruleApplied || "",
    ruleStatus: base.ruleStatus || "ok", // 'ok' | 'warning' | 'violation'
    activeLine: base.activeLine || 1,
    nodeStates: cloneObj(base.nodeStates || {}),
    edgeStates: cloneObj(base.edgeStates || {}),
    badges: cloneObj(base.badges || {}),
    auxTitle: base.auxTitle || "Execution State",
    auxItems: Array.isArray(base.auxItems) ? [...base.auxItems] : [],
    resultOrder: Array.isArray(base.resultOrder) ? [...base.resultOrder] : [],
  };
}

/**
 * Evaluate preconditions & rules before generating steps so users immediately know
 * if their current graph obeys or violates the selected algorithm's mathematical rules.
 */
export function validateGraphRules(algoId, nodes, edges, isDirected) {
  const hasNegative = edges.some((e) => Number(e.weight) < 0);

  if (!nodes || nodes.length === 0) {
    return {
      status: "violation",
      message: "Graph is empty — add at least 1 vertex or load a preset.",
    };
  }

  if (algoId === "dijkstra" && hasNegative) {
    return {
      status: "violation",
      message:
        "Rule Violated: Dijkstra requires ALL edge weights >= 0. Switch to Bellman-Ford or load Weighted Highway Grid.",
    };
  }

  if (algoId === "bellman_ford" && !isDirected && hasNegative) {
    return {
      status: "violation",
      message:
        "Rule Warning: Undirected negative edge acts as a bidirectional loop of total negative cost (-2|w|), triggering a negative cycle.",
    };
  }

  if ((algoId === "kruskal" || algoId === "prim") && isDirected) {
    return {
      status: "violation",
      message:
        "Rule Violated: MST algorithms (Kruskal / Prim) require an UNDIRECTED graph. Toggle Undirected (—) or load Weighted Highway Grid.",
    };
  }

  if (algoId === "topological_sort" && !isDirected) {
    return {
      status: "violation",
      message:
        "Rule Violated: Topological Sort works ONLY on Directed Acyclic Graphs (DAGs). Toggle Directed (→) or load Course Prerequisites DAG.",
    };
  }

  if (algoId === "bipartite" && isDirected) {
    return {
      status: "warning",
      message:
        "Rule Note: 2-Coloring Bipartite Check treats edges symmetrically as an undirected graph.",
    };
  }

  return {
    status: "ok",
    message: "All structural preconditions & mathematical rules satisfied for this graph.",
  };
}

function generateBfsSteps(nodes, edges, isDirected, startId) {
  const adj = buildAdj(nodes, edges, isDirected);
  const visited = new Set([startId]);
  const dist = { [startId]: 0 };
  const queue = [startId];
  const nodeStates = {};
  const edgeStates = {};
  const badges = { [startId]: "L=0" };
  const order = [];
  const steps = [];

  nodes.forEach((n) => (nodeStates[n.id] = "unvisited"));
  nodeStates[startId] = "frontier";

  steps.push(
    makeStep({
      title: `Initialize BFS at ${startId}`,
      explanation: `Mark ${startId} visited ON ENQUEUE with level L=0 and push into the FIFO Queue.`,
      ruleApplied: "Rule: Mark visited[start] = true immediately when enqueued",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "FIFO Queue",
      auxItems: [...queue],
      resultOrder: order,
    })
  );

  while (queue.length > 0) {
    const u = queue.shift();
    nodeStates[u] = "active";
    order.push(u);

    steps.push(
      makeStep({
        title: `Dequeue ${u}`,
        explanation: `Pop front vertex ${u} (level ${dist[u]}) from Queue and inspect its neighbors.`,
        ruleApplied: "Rule: FIFO Queue guarantees all level k nodes pop before level k + 1",
        activeLine: 4,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "FIFO Queue",
        auxItems: [...queue],
        resultOrder: order,
      })
    );

    for (const edge of adj[u] || []) {
      const v = edge.to;
      edgeStates[edge.edgeId] = "checking";

      if (!visited.has(v)) {
        visited.add(v);
        dist[v] = dist[u] + 1;
        badges[v] = `L=${dist[v]}`;
        queue.push(v);
        nodeStates[v] = "frontier";
        edgeStates[edge.edgeId] = "tree";

        steps.push(
          makeStep({
            title: `Discover & Enqueue ${v}`,
            explanation: `${v} is unvisited: mark visited[${v}] = true, assign level L=${dist[v]}, and push ${v} to Queue.`,
            ruleApplied: "Rule: Visit & mark on enqueue to block duplicate queue entries",
            activeLine: 7,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "FIFO Queue",
            auxItems: [...queue],
            resultOrder: order,
          })
        );
      } else {
        edgeStates[edge.edgeId] = edgeStates[edge.edgeId] === "tree" ? "tree" : "rejected";
        steps.push(
          makeStep({
            title: `Skip Visited Neighbor ${v}`,
            explanation: `Edge (${u}, ${v}) leads to already-visited ${v} — skip to avoid redundant revisits.`,
            ruleApplied: "Rule: Never re-enqueue a visited vertex",
            activeLine: 6,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "FIFO Queue",
            auxItems: [...queue],
            resultOrder: order,
          })
        );
      }
    }

    nodeStates[u] = "visited";
  }

  steps.push(
    makeStep({
      title: "BFS Complete",
      explanation: `Queue empty. Explored ${order.length} reachable vertices level-by-level: ${order.join(" → ")}.`,
      ruleApplied: "Invariant Verified: Shortest hop levels locked cleanly",
      activeLine: 8,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "FIFO Queue",
      auxItems: ["(empty)"],
      resultOrder: order,
    })
  );

  return steps;
}

function generateDfsSteps(nodes, edges, isDirected, startId) {
  const adj = buildAdj(nodes, edges, isDirected);
  const visited = new Set();
  const nodeStates = {};
  const edgeStates = {};
  const badges = {};
  const stack = [startId];
  const order = [];
  const steps = [];

  nodes.forEach((n) => (nodeStates[n.id] = "unvisited"));
  nodeStates[startId] = "frontier";

  steps.push(
    makeStep({
      title: `Push Start Vertex ${startId}`,
      explanation: `Initialize LIFO Stack with source vertex ${startId}.`,
      ruleApplied: "Rule: LIFO Stack plunges down first available branch",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "LIFO Stack",
      auxItems: [...stack],
      resultOrder: order,
    })
  );

  while (stack.length > 0) {
    const u = stack.pop();
    if (visited.has(u)) {
      steps.push(
        makeStep({
          title: `Ignore Already-Visited ${u}`,
          explanation: `Popped ${u}, but ${u} was already visited along a deeper branch — skip.`,
          ruleApplied: "Rule: Guard against cycles by skipping visited nodes",
          activeLine: 4,
          nodeStates,
          edgeStates,
          badges,
          auxTitle: "LIFO Stack",
          auxItems: [...stack],
          resultOrder: order,
        })
      );
      continue;
    }

    visited.add(u);
    order.push(u);
    nodeStates[u] = "active";
    badges[u] = `#${order.length}`;

    steps.push(
      makeStep({
        title: `Pop & Visit ${u} (Order #${order.length})`,
        explanation: `Pop ${u} from Top of Stack, mark visited[${u}] = true, then inspect outgoing neighbors (pushed in reverse lexical order so smallest letter sits on Top next).`,
        ruleApplied: "Rule: Pop Top -> Visit -> Push unvisited neighbors to Top",
        activeLine: 5,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "LIFO Stack",
        auxItems: [...stack],
        resultOrder: order,
      })
    );

    const neighbors = [...(adj[u] || [])].reverse();
    for (const edge of neighbors) {
      edgeStates[edge.edgeId] = "checking";
      if (!visited.has(edge.to)) {
        stack.push(edge.to);
        nodeStates[edge.to] = "frontier";
        edgeStates[edge.edgeId] = "tree";
        steps.push(
          makeStep({
            title: `Push ${edge.to} onto Stack`,
            explanation: `Edge (${u} -> ${edge.to}): ${edge.to} is unvisited — push ${edge.to} onto Top of LIFO Stack.`,
            ruleApplied: "Rule: Last pushed neighbor will be explored NEXT (deepest-first)",
            activeLine: 7,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "LIFO Stack",
            auxItems: [...stack],
            resultOrder: order,
          })
        );
      } else {
        edgeStates[edge.edgeId] = edgeStates[edge.edgeId] === "tree" ? "tree" : "rejected";
        steps.push(
          makeStep({
            title: `Skip Already-Visited ${edge.to}`,
            explanation: `Edge (${u} -> ${edge.to}): ${edge.to} is already visited — skip to prevent infinite cycle.`,
            ruleApplied: "Rule: Never revisit already-explored vertices",
            activeLine: 6,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "LIFO Stack",
            auxItems: [...stack],
            resultOrder: order,
          })
        );
      }
    }

    nodeStates[u] = "visited";
  }

  steps.push(
    makeStep({
      title: "DFS Complete",
      explanation: `Call/LIFO Stack empty. Depth-first order: ${order.join(" → ")}.`,
      ruleApplied: "Invariant Verified: Complete branch exploration finished",
      activeLine: 8,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "LIFO Stack",
      auxItems: ["(empty)"],
      resultOrder: order,
    })
  );

  return steps;
}

function generateDijkstraSteps(nodes, edges, isDirected, startId) {
  const ruleCheck = validateGraphRules("dijkstra", nodes, edges, isDirected);
  if (ruleCheck.status === "violation") {
    return [
      makeStep({
        title: "Dijkstra Rule Violation Detected",
        explanation: ruleCheck.message,
        ruleApplied: "STRICT RULE VIOLATED: Negative edge weight breaks Dijkstra greedy lock",
        ruleStatus: "violation",
        activeLine: 1,
        nodeStates: Object.fromEntries(nodes.map((n) => [n.id, "conflict"])),
        edgeStates: Object.fromEntries(
          edges.map((e) => [e.id, Number(e.weight) < 0 ? "conflict" : "idle"])
        ),
        auxTitle: "Precondition Blocker",
        auxItems: [ruleCheck.message],
      }),
    ];
  }

  const adj = buildAdj(nodes, edges, isDirected);
  const dist = {};
  const parentEdge = {};
  const finalized = new Set();
  const nodeStates = {};
  const edgeStates = {};
  const badges = {};
  const order = [];
  const steps = [];

  nodes.forEach((n) => {
    dist[n.id] = Infinity;
    nodeStates[n.id] = "unvisited";
    badges[n.id] = "∞";
  });
  dist[startId] = 0;
  badges[startId] = "d=0";
  nodeStates[startId] = "frontier";

  const formatDistTable = () =>
    nodes.map((n) => `${n.id}: ${dist[n.id] === Infinity ? "∞" : dist[n.id]}${finalized.has(n.id) ? " ✓" : ""}`);

  steps.push(
    makeStep({
      title: `Initialize Distances from ${startId}`,
      explanation: `Set dist[${startId}] = 0 and all other vertices to ∞.`,
      ruleApplied: "Rule: Non-negative weights allow greedy min-distance selection",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Distance Table",
      auxItems: formatDistTable(),
      resultOrder: order,
    })
  );

  while (finalized.size < nodes.length) {
    let u = null;
    let best = Infinity;
    for (const n of nodes) {
      if (!finalized.has(n.id) && dist[n.id] < best) {
        best = dist[n.id];
        u = n.id;
      }
    }
    if (!u) break;

    finalized.add(u);
    order.push(`${u}(${dist[u]})`);
    nodeStates[u] = "active";
    if (parentEdge[u]) edgeStates[parentEdge[u]] = "tree";

    steps.push(
      makeStep({
        title: `Finalize Min Vertex ${u} (d=${dist[u]})`,
        explanation: `Extract unfinalized vertex ${u} with minimum distance ${dist[u]}. Its shortest distance is now permanently locked.`,
        ruleApplied: "Rule: Greedy Min-Heap pop finalizes optimal distance",
        activeLine: 6,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Distance Table",
        auxItems: formatDistTable(),
        resultOrder: order,
      })
    );

    for (const edge of adj[u] || []) {
      const v = edge.to;
      if (finalized.has(v)) continue;
      edgeStates[edge.edgeId] = "checking";
      const alt = dist[u] + edge.weight;

      if (alt < dist[v]) {
        const prev = dist[v] === Infinity ? "∞" : dist[v];
        dist[v] = alt;
        badges[v] = `d=${alt}`;
        parentEdge[v] = edge.edgeId;
        nodeStates[v] = "frontier";
        edgeStates[edge.edgeId] = "relaxed";

        steps.push(
          makeStep({
            title: `Relax Edge (${u} → ${v}, w=${edge.weight})`,
            explanation: `dist[${u}] + ${edge.weight} = ${alt} < ${prev}. Update dist[${v}] = ${alt}!`,
            ruleApplied: `Relaxation Passed: ${alt} < ${prev}`,
            activeLine: 8,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "Distance Table",
            auxItems: formatDistTable(),
            resultOrder: order,
          })
        );
      } else {
        edgeStates[edge.edgeId] = parentEdge[v] === edge.edgeId ? "tree" : "rejected";
        steps.push(
          makeStep({
            title: `Keep Existing Distance for ${v}`,
            explanation: `dist[${u}] + ${edge.weight} = ${alt} >= dist[${v}] (${dist[v]}). No improvement.`,
            ruleApplied: "Relaxation Skipped: No shorter path",
            activeLine: 8,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "Distance Table",
            auxItems: formatDistTable(),
            resultOrder: order,
          })
        );
      }
    }

    nodeStates[u] = "visited";
  }

  Object.keys(parentEdge).forEach((v) => {
    if (parentEdge[v]) edgeStates[parentEdge[v]] = "tree";
  });

  steps.push(
    makeStep({
      title: "Dijkstra Shortest Paths Finalized",
      explanation: `Shortest distances locked: ${nodes.map((n) => `${n.id}=${dist[n.id] === Infinity ? "∞" : dist[n.id]}`).join(", ")}.`,
      ruleApplied: "Invariant Verified: Shortest path tree spans all reachable vertices",
      activeLine: 8,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Final Distance Table",
      auxItems: formatDistTable(),
      resultOrder: order,
    })
  );

  return steps;
}

function generateBellmanFordSteps(nodes, edges, isDirected, startId) {
  const dist = {};
  const parentEdge = {};
  const nodeStates = {};
  const edgeStates = {};
  const badges = {};
  const steps = [];

  nodes.forEach((n) => {
    dist[n.id] = Infinity;
    nodeStates[n.id] = "unvisited";
    badges[n.id] = "∞";
  });
  dist[startId] = 0;
  badges[startId] = "d=0";
  nodeStates[startId] = "active";

  const directedList = [];
  for (const e of edges) {
    directedList.push({ edgeId: e.id, u: e.from, v: e.to, w: Number(e.weight) || 0 });
    if (!isDirected && e.from !== e.to) {
      directedList.push({ edgeId: e.id, u: e.to, v: e.from, w: Number(e.weight) || 0 });
    }
  }

  const formatDist = () =>
    nodes.map((n) => `${n.id}: ${dist[n.id] === Infinity ? "∞" : dist[n.id]}`);

  steps.push(
    makeStep({
      title: `Bellman-Ford Init (V=${nodes.length}, Passes=${Math.max(0, nodes.length - 1)})`,
      explanation: `Set dist[${startId}] = 0. Prepare ${Math.max(0, nodes.length - 1)} complete relaxation passes across all ${directedList.length} directed edges.`,
      ruleApplied: "Rule: V - 1 passes resolve even negative edge weights cleanly",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Distance Array",
      auxItems: formatDist(),
    })
  );

  for (let pass = 1; pass <= nodes.length - 1; pass++) {
    let anyUpdate = false;
    edges.forEach((e) => (edgeStates[e.id] = "idle"));

    for (const item of directedList) {
      if (dist[item.u] === Infinity) continue;
      edgeStates[item.edgeId] = "checking";
      const alt = dist[item.u] + item.w;

      if (alt < dist[item.v]) {
        const old = dist[item.v] === Infinity ? "∞" : dist[item.v];
        dist[item.v] = alt;
        badges[item.v] = `d=${alt}`;
        parentEdge[item.v] = item.edgeId;
        nodeStates[item.v] = "frontier";
        edgeStates[item.edgeId] = "relaxed";
        anyUpdate = true;

        steps.push(
          makeStep({
            title: `Pass ${pass}: Relax (${item.u} → ${item.v}, w=${item.w})`,
            explanation: `${dist[item.u]} + (${item.w}) = ${alt} < ${old}. Improved dist[${item.v}] = ${alt}.`,
            ruleApplied: `Pass ${pass}/${nodes.length - 1}: Relaxation succeeded`,
            activeLine: 5,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: "Distance Array",
            auxItems: formatDist(),
          })
        );
      } else {
        edgeStates[item.edgeId] = "idle";
      }
    }

    if (!anyUpdate) {
      steps.push(
        makeStep({
          title: `Pass ${pass}: Early Convergence`,
          explanation: `No distance improved during Pass ${pass}. All shortest paths have already converged!`,
          ruleApplied: "Early Exit Optimization: Zero relaxations in full pass",
          activeLine: 2,
          nodeStates,
          edgeStates,
          badges,
          auxTitle: "Distance Array",
          auxItems: formatDist(),
        })
      );
      break;
    }
  }

  // Extra V-th pass checking for negative-weight cycle
  let negCycleEdge = null;
  for (const item of directedList) {
    if (dist[item.u] !== Infinity && dist[item.u] + item.w < dist[item.v]) {
      negCycleEdge = item;
      edgeStates[item.edgeId] = "conflict";
      nodeStates[item.u] = "conflict";
      nodeStates[item.v] = "conflict";
      break;
    }
  }

  if (negCycleEdge) {
    steps.push(
      makeStep({
        title: "Pass V: NEGATIVE CYCLE DETECTED!",
        explanation: `Edge (${negCycleEdge.u} → ${negCycleEdge.v}, w=${negCycleEdge.w}) STILL relaxes after V - 1 passes! Reachable negative-weight cycle exists.`,
        ruleApplied: "RULE TRIGGERED: Improvement on Pass V proves a Negative-Weight Cycle",
        ruleStatus: "violation",
        activeLine: 8,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Negative Cycle Verdict",
        auxItems: [`Cycle Edge: ${negCycleEdge.u} → ${negCycleEdge.v} (w=${negCycleEdge.w})`, ...formatDist()],
      })
    );
  } else {
    nodes.forEach((n) => {
      if (dist[n.id] < Infinity) nodeStates[n.id] = "visited";
    });
    Object.values(parentEdge).forEach((eid) => (edgeStates[eid] = "tree"));

    steps.push(
      makeStep({
        title: "Bellman-Ford Complete (No Negative Cycle)",
        explanation: `Pass V found zero further improvements. Optimal shortest distances guaranteed!`,
        ruleApplied: "Rule Passed: Zero negative cycles; shortest paths optimal",
        activeLine: 8,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Final Distances",
        auxItems: formatDist(),
      })
    );
  }

  return steps;
}

function generateKruskalSteps(nodes, edges, isDirected) {
  const ruleCheck = validateGraphRules("kruskal", nodes, edges, isDirected);
  if (ruleCheck.status === "violation") {
    return [
      makeStep({
        title: "Kruskal Rule Violation",
        explanation: ruleCheck.message,
        ruleApplied: "STRICT RULE VIOLATED: MST requires an UNDIRECTED graph",
        ruleStatus: "violation",
        activeLine: 1,
        nodeStates: Object.fromEntries(nodes.map((n) => [n.id, "conflict"])),
        auxTitle: "Precondition Blocker",
        auxItems: [ruleCheck.message],
      }),
    ];
  }

  const parent = {};
  nodes.forEach((n) => (parent[n.id] = n.id));
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };

  const sorted = [...edges].sort((a, b) => Number(a.weight) - Number(b.weight));
  const nodeStates = Object.fromEntries(nodes.map((n) => [n.id, "unvisited"]));
  const edgeStates = Object.fromEntries(edges.map((e) => [e.id, "idle"]));
  const badges = Object.fromEntries(nodes.map((n) => [n.id, `set=${n.id}`]));
  const mstEdges = [];
  let totalCost = 0;
  const steps = [];

  steps.push(
    makeStep({
      title: `Sort ${sorted.length} Edges Ascending`,
      explanation: `Sorted edges from smallest to largest weight; initialized ${nodes.length} disjoint Union-Find sets.`,
      ruleApplied: "Rule: Always consider globally cheapest remaining edge first",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Sorted Edges (Weight ↑)",
      auxItems: sorted.map((e) => `(${e.from}-${e.to}) w=${e.weight}`),
      resultOrder: [],
    })
  );

  for (const e of sorted) {
    edgeStates[e.id] = "checking";
    const ru = find(e.from);
    const rv = find(e.to);

    if (ru !== rv) {
      union(e.from, e.to);
      mstEdges.push(`${e.from}-${e.to}(${e.weight})`);
      totalCost += Number(e.weight);
      edgeStates[e.id] = "tree";
      nodeStates[e.from] = "visited";
      nodeStates[e.to] = "visited";
      nodes.forEach((n) => (badges[n.id] = `root=${find(n.id)}`));

      steps.push(
        makeStep({
          title: `Accept (${e.from} - ${e.to}, w=${e.weight})`,
          explanation: `find(${e.from})=${ru} != find(${e.to})=${rv}. Different components — safely unite them! MST Total = ${totalCost}.`,
          ruleApplied: "Union-Find Passed: Zero cycle formed",
          activeLine: 6,
          nodeStates,
          edgeStates,
          badges,
          auxTitle: `MST Cost = ${totalCost} (${mstEdges.length}/${nodes.length - 1})`,
          auxItems: sorted.map((s) => `${s.id === e.id ? "▶ " : ""}(${s.from}-${s.to}) w=${s.weight}`),
          resultOrder: mstEdges,
        })
      );

      if (mstEdges.length === nodes.length - 1) break;
    } else {
      edgeStates[e.id] = "rejected";
      steps.push(
        makeStep({
          title: `Reject (${e.from} - ${e.to}, w=${e.weight})`,
          explanation: `Both ${e.from} and ${e.to} already share root ${ru}. Adding (${e.from}-${e.to}) would create a CYCLE!`,
          ruleApplied: "Cycle Guard Rejected: find(u) == find(v)",
          ruleStatus: "warning",
          activeLine: 7,
          nodeStates,
          edgeStates,
          badges,
          auxTitle: `MST Cost = ${totalCost} (${mstEdges.length}/${nodes.length - 1})`,
          auxItems: sorted.map((s) => `${s.id === e.id ? "✕ " : ""}(${s.from}-${s.to}) w=${s.weight}`),
          resultOrder: mstEdges,
        })
      );
    }
  }

  steps.push(
    makeStep({
      title: `Kruskal MST Finished (Cost = ${totalCost})`,
      explanation: `Selected ${mstEdges.length} edges with minimum total spanning weight ${totalCost}.`,
      ruleApplied:
        mstEdges.length === nodes.length - 1
          ? "Rule Passed: Exactly V - 1 spanning edges selected"
          : "Note: Graph is disconnected — produced Minimum Spanning Forest",
      activeLine: 8,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: `Final MST Cost = ${totalCost}`,
      auxItems: mstEdges,
      resultOrder: mstEdges,
    })
  );

  return steps;
}

function generatePrimSteps(nodes, edges, isDirected, startId) {
  const ruleCheck = validateGraphRules("prim", nodes, edges, isDirected);
  if (ruleCheck.status === "violation") {
    return [
      makeStep({
        title: "Prim Rule Violation",
        explanation: ruleCheck.message,
        ruleApplied: "STRICT RULE VIOLATED: MST requires an UNDIRECTED graph",
        ruleStatus: "violation",
        activeLine: 1,
        nodeStates: Object.fromEntries(nodes.map((n) => [n.id, "conflict"])),
        auxTitle: "Precondition Blocker",
        auxItems: [ruleCheck.message],
      }),
    ];
  }

  const adj = buildAdj(nodes, edges, false);
  const key = {};
  const parentEdge = {};
  const parentNode = {};
  const inMST = new Set();
  const nodeStates = {};
  const edgeStates = {};
  const badges = {};
  const mstEdges = [];
  let totalCost = 0;
  const steps = [];

  nodes.forEach((n) => {
    key[n.id] = Infinity;
    nodeStates[n.id] = "unvisited";
    badges[n.id] = "k=∞";
  });
  edges.forEach((e) => (edgeStates[e.id] = "idle"));
  key[startId] = 0;
  badges[startId] = "k=0";
  nodeStates[startId] = "frontier";

  const formatKeys = () =>
    nodes.map((n) => `${n.id}: key=${key[n.id] === Infinity ? "∞" : key[n.id]}${inMST.has(n.id) ? " ✓" : ""}`);

  steps.push(
    makeStep({
      title: `Initialize Prim MST at ${startId}`,
      explanation: `Set key[${startId}] = 0 and all other cut keys to ∞.`,
      ruleApplied: "Rule: Grow one connected tree across cheapest Tree ↔ Non-Tree cut edge",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Vertex Cut Keys",
      auxItems: formatKeys(),
      resultOrder: mstEdges,
    })
  );

  while (inMST.size < nodes.length) {
    let u = null;
    let minK = Infinity;
    for (const n of nodes) {
      if (!inMST.has(n.id) && key[n.id] < minK) {
        minK = key[n.id];
        u = n.id;
      }
    }
    if (!u) break;

    inMST.add(u);
    nodeStates[u] = "active";
    if (parentEdge[u]) {
      edgeStates[parentEdge[u]] = "tree";
      mstEdges.push(`${parentNode[u]}-${u}(${key[u]})`);
      totalCost += key[u];
    }

    steps.push(
      makeStep({
        title: `Add ${u} to MST (Cut Weight = ${key[u]})`,
        explanation: parentNode[u]
          ? `Connect ${u} via cheapest cut edge (${parentNode[u]}-${u}, w=${key[u]}). Total MST Cost = ${totalCost}.`
          : `Seed MST root at ${u}.`,
        ruleApplied: "Cut Property: Minimum crossing edge is guaranteed safe for MST",
        activeLine: 4,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: `MST Cost = ${totalCost}`,
        auxItems: formatKeys(),
        resultOrder: mstEdges,
      })
    );

    for (const edge of adj[u] || []) {
      const v = edge.to;
      if (inMST.has(v)) continue;
      edgeStates[edge.edgeId] = "checking";

      if (edge.weight < key[v]) {
        key[v] = edge.weight;
        parentNode[v] = u;
        parentEdge[v] = edge.edgeId;
        badges[v] = `k=${edge.weight}`;
        nodeStates[v] = "frontier";
        edgeStates[edge.edgeId] = "relaxed";

        steps.push(
          makeStep({
            title: `Update Cut Key for ${v}: w=${edge.weight}`,
            explanation: `Single edge weight ${edge.weight} < current key[${v}]. Set parent[${v}]=${u}, key[${v}]=${edge.weight}.`,
            ruleApplied: "Prim Rule: Compare edge weight w directly (not cumulative dist[u]+w)",
            activeLine: 7,
            nodeStates,
            edgeStates,
            badges,
            auxTitle: `MST Cost = ${totalCost}`,
            auxItems: formatKeys(),
            resultOrder: mstEdges,
          })
        );
      } else {
        edgeStates[edge.edgeId] = parentEdge[v] === edge.edgeId ? "tree" : "idle";
      }
    }

    nodeStates[u] = "visited";
  }

  Object.values(parentEdge).forEach((eid) => (edgeStates[eid] = "tree"));

  steps.push(
    makeStep({
      title: `Prim MST Complete (Total Cost = ${totalCost})`,
      explanation: `Tree connected ${inMST.size} vertices across ${mstEdges.length} edges for total weight ${totalCost}.`,
      ruleApplied: "Invariant Verified: Optimal spanning tree completed",
      activeLine: 8,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: `Final MST Cost = ${totalCost}`,
      auxItems: mstEdges,
      resultOrder: mstEdges,
    })
  );

  return steps;
}

function generateTopoSteps(nodes, edges, isDirected) {
  const ruleCheck = validateGraphRules("topological_sort", nodes, edges, isDirected);
  if (ruleCheck.status === "violation") {
    return [
      makeStep({
        title: "Topological Sort Rule Violation",
        explanation: ruleCheck.message,
        ruleApplied: "STRICT RULE VIOLATED: Must be a Directed Acyclic Graph (DAG)",
        ruleStatus: "violation",
        activeLine: 1,
        nodeStates: Object.fromEntries(nodes.map((n) => [n.id, "conflict"])),
        auxTitle: "Precondition Blocker",
        auxItems: [ruleCheck.message],
      }),
    ];
  }

  const adj = buildAdj(nodes, edges, true);
  const inDeg = {};
  nodes.forEach((n) => (inDeg[n.id] = 0));
  edges.forEach((e) => {
    inDeg[e.to] = (inDeg[e.to] || 0) + 1;
  });

  const queue = nodes
    .map((n) => n.id)
    .filter((id) => inDeg[id] === 0)
    .sort();
  const nodeStates = {};
  const edgeStates = Object.fromEntries(edges.map((e) => [e.id, "idle"]));
  const badges = {};
  const order = [];
  const steps = [];

  nodes.forEach((n) => {
    badges[n.id] = `in=${inDeg[n.id]}`;
    nodeStates[n.id] = inDeg[n.id] === 0 ? "frontier" : "unvisited";
  });

  steps.push(
    makeStep({
      title: "Compute Initial In-Degrees",
      explanation: `Counted incoming edges. Ready Queue (inDegree == 0): [${queue.join(", ") || "none"}].`,
      ruleApplied: "Rule: Only vertices with 0 remaining prerequisites can be scheduled",
      activeLine: 2,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "In-Degree Queue (in=0)",
      auxItems: [...queue],
      resultOrder: order,
    })
  );

  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    nodeStates[u] = "active";

    steps.push(
      makeStep({
        title: `Schedule ${u} (#${order.length})`,
        explanation: `Dequeue zero-prerequisite vertex ${u} and append it to the Topological Sequence.`,
        ruleApplied: `Zero-Prerequisite Ready: inDegree[${u}] == 0`,
        activeLine: 4,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "In-Degree Queue (in=0)",
        auxItems: [...queue],
        resultOrder: order,
      })
    );

    for (const edge of adj[u] || []) {
      edgeStates[edge.edgeId] = "tree";
      inDeg[edge.to] -= 1;
      badges[edge.to] = `in=${inDeg[edge.to]}`;

      if (inDeg[edge.to] === 0) {
        queue.push(edge.to);
        nodeStates[edge.to] = "frontier";
      }

      steps.push(
        makeStep({
          title: `Resolve Dependency ${u} → ${edge.to}`,
          explanation: `Decrement inDegree[${edge.to}] to ${inDeg[edge.to]}${
            inDeg[edge.to] === 0 ? ` — ${edge.to} now has 0 prerequisites and joins Queue!` : "."
          }`,
          ruleApplied: inDeg[edge.to] === 0 ? `Unlocked ${edge.to} (inDegree == 0)` : "Decrement target in-degree",
          activeLine: 7,
          nodeStates,
          edgeStates,
          badges,
          auxTitle: "In-Degree Queue (in=0)",
          auxItems: [...queue],
          resultOrder: order,
        })
      );
    }

    nodeStates[u] = "visited";
  }

  if (order.length < nodes.length) {
    nodes.forEach((n) => {
      if (!order.includes(n.id)) nodeStates[n.id] = "conflict";
    });
    steps.push(
      makeStep({
        title: "Cycle Blocked Topological Sort!",
        explanation: `Scheduled ${order.length}/${nodes.length} vertices before Queue emptied. Remaining red vertices form a Directed Cycle!`,
        ruleApplied: "RULE PROVED CYCLE: output.length < V means Graph is NOT a DAG",
        ruleStatus: "violation",
        activeLine: 8,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Blocked Vertices",
        auxItems: nodes.filter((n) => !order.includes(n.id)).map((n) => `${n.id} (in=${inDeg[n.id]})`),
        resultOrder: order,
      })
    );
  } else {
    steps.push(
      makeStep({
        title: "Topological Ordering Complete",
        explanation: `Valid DAG schedule for all ${nodes.length} tasks: ${order.join(" → ")}.`,
        ruleApplied: "Invariant Verified: Every u precedes v for all edges u → v",
        activeLine: 8,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Topo Schedule",
        auxItems: order,
        resultOrder: order,
      })
    );
  }

  return steps;
}

function generateBipartiteSteps(nodes, edges, _isDirected, startId) {
  const adj = buildAdj(nodes, edges, false);
  const color = {};
  const nodeStates = {};
  const edgeStates = Object.fromEntries(edges.map((e) => [e.id, "idle"]));
  const badges = {};
  const steps = [];

  nodes.forEach((n) => {
    color[n.id] = 0;
    nodeStates[n.id] = "unvisited";
  });

  const seeds = [startId, ...nodes.map((n) => n.id).filter((id) => id !== startId)];
  let isBipartite = true;

  steps.push(
    makeStep({
      title: "Initialize 2-Coloring Bipartite Check",
      explanation: `Start with all vertices uncolored; assign alternating Team A / Team B via BFS.`,
      ruleApplied: "Rule: Neighbors MUST hold opposite colors (no odd-length cycles)",
      activeLine: 1,
      nodeStates,
      edgeStates,
      badges,
      auxTitle: "Color Assignments",
      auxItems: ["Team A (Cyan) vs Team B (Amber)"],
    })
  );

  for (const s of seeds) {
    if (!isBipartite) break;
    if (color[s] !== 0) continue;

    color[s] = 1;
    nodeStates[s] = "colorA";
    badges[s] = "Team A";
    const q = [s];

    steps.push(
      makeStep({
        title: `Seed Component at ${s} (Team A)`,
        explanation: `Assign ${s} to Team A and enqueue it to color connected neighbors.`,
        ruleApplied: "Rule: Color seed node Team A; cover disconnected components too",
        activeLine: 4,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "BFS Queue",
        auxItems: [...q],
      })
    );

    while (q.length > 0 && isBipartite) {
      const u = q.shift();
      const opp = color[u] === 1 ? 2 : 1;
      const oppLabel = opp === 1 ? "Team A" : "Team B";
      const oppState = opp === 1 ? "colorA" : "colorB";

      for (const edge of adj[u] || []) {
        const v = edge.to;
        if (color[v] === 0) {
          color[v] = opp;
          nodeStates[v] = oppState;
          badges[v] = oppLabel;
          edgeStates[edge.edgeId] = "tree";
          q.push(v);

          steps.push(
            makeStep({
              title: `Color ${v} as ${oppLabel}`,
              explanation: `Neighbor ${v} of ${u} gets opposite color (${oppLabel}).`,
              ruleApplied: `Valid Opposite Color: ${u}(${color[u] === 1 ? "A" : "B"}) — ${v}(${opp === 1 ? "A" : "B"})`,
              activeLine: 7,
              nodeStates,
              edgeStates,
              badges,
              auxTitle: "BFS Queue",
              auxItems: [...q],
            })
          );
        } else if (color[v] === color[u]) {
          isBipartite = false;
          edgeStates[edge.edgeId] = "conflict";
          nodeStates[u] = "conflict";
          nodeStates[v] = "conflict";

          steps.push(
            makeStep({
              title: `CONFLICT: ${u} & ${v} Share Same Color!`,
              explanation: `Edge (${u} — ${v}) joins two ${color[u] === 1 ? "Team A" : "Team B"} nodes! Odd-length cycle detected — NOT Bipartite.`,
              ruleApplied: "RULE VIOLATED: Same-color edge proves odd cycle exists",
              ruleStatus: "violation",
              activeLine: 8,
              nodeStates,
              edgeStates,
              badges,
              auxTitle: "Conflict Edge",
              auxItems: [`${u} — ${v} (Both ${color[u] === 1 ? "Team A" : "Team B"})`],
            })
          );
          break;
        }
      }
    }
  }

  if (isBipartite) {
    const teamA = nodes.filter((n) => color[n.id] === 1).map((n) => n.id);
    const teamB = nodes.filter((n) => color[n.id] === 2).map((n) => n.id);
    steps.push(
      makeStep({
        title: "Graph IS Bipartite!",
        explanation: `Successfully partitioned vertices with zero conflicts — Team A: [${teamA.join(", ")}], Team B: [${teamB.join(", ")}].`,
        ruleApplied: "Rule Passed: Zero odd-length cycles found",
        activeLine: 8,
        nodeStates,
        edgeStates,
        badges,
        auxTitle: "Bipartite Partition",
        auxItems: [`Team A: ${teamA.join(", ")}`, `Team B: ${teamB.join(", ")}`],
      })
    );
  }

  return steps;
}

export function generateAlgorithmSteps(algoId, nodes, edges, isDirected, startId) {
  if (!nodes || nodes.length === 0) return [];
  const validStart = nodes.some((n) => n.id === startId) ? startId : nodes[0].id;

  switch (algoId) {
    case "bfs":
      return generateBfsSteps(nodes, edges, isDirected, validStart);
    case "dfs":
      return generateDfsSteps(nodes, edges, isDirected, validStart);
    case "dijkstra":
      return generateDijkstraSteps(nodes, edges, isDirected, validStart);
    case "bellman_ford":
      return generateBellmanFordSteps(nodes, edges, isDirected, validStart);
    case "kruskal":
      return generateKruskalSteps(nodes, edges, isDirected);
    case "prim":
      return generatePrimSteps(nodes, edges, isDirected, validStart);
    case "topological_sort":
      return generateTopoSteps(nodes, edges, isDirected);
    case "bipartite":
      return generateBipartiteSteps(nodes, edges, isDirected, validStart);
    default:
      return [];
  }
}
