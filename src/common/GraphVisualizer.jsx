// ============================================================================
// GraphVisualizer.jsx - Expert-Grade Interactive Graph Algorithm Studio
// Features:
// - Interactive SVG Canvas with Draggable Vertices & Dynamic Edge Physics
// - Multi-Algorithm Step-by-Step Animation Engine:
//     • Breadth-First Search (BFS) with Live Queue & Level Tracker
//     • Depth-First Search (DFS) with Call Stack & Backtracking
//     • Dijkstra's Shortest Path with Dynamic Distance Table & Edge Relaxation
//     • Cycle Detection (3-Color DFS Back-Edge Finder)
//     • Topological Sort (Kahn's In-Degree Algorithm for DAGs)
// - Tri-View Graph Representations: Visual Canvas, Adjacency List, Adjacency Matrix
// - Presets: Classic 6-Node, Weighted Graph, Cycle Graph, Directed DAG, Bipartite, Complete K5
// - Optional, Collapsible Expert Algorithm & Deep Explanation Studio (C/C++ Code, Invariants, Complexities, Pitfalls)
// - Live C Pointer & Graph Execution Trace Console
// ============================================================================

import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  BookOpen,
  Sparkles,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Trash2,
  Plus,
  ArrowRight,
  ArrowLeftRight,
  CheckCircle2,
  AlertTriangle,
  Terminal,
  Cpu,
  Layers,
  Eye,
  EyeOff,
  Copy,
  Check,
  Compass,
  Zap,
  Info,
  Sliders,
  Square,
  Network,
  GitBranch,
  Route,
  Table,
  ListFilter,
  Move,
  HelpCircle,
  Lightbulb,
  MousePointer,
  Share2,
  X
} from "lucide-react";

// ============================================================================
// EXPERT GRAPH ALGORITHMS REPOSITORY (C Code, Invariants, Complexities)
// ============================================================================
const GRAPH_ALGORITHMS = {
  bfs: {
    id: "bfs",
    title: "Breadth-First Search (BFS)",
    badge: "O(V + E) Linear Time",
    category: "Traversal",
    summary: "Explores vertices level-by-level using a FIFO Queue to find shortest paths in unweighted graphs.",
    steps: [
      "Initialize a boolean visited[] array to false and an empty FIFO Queue.",
      "Mark the start vertex as visited and push it into the Queue.",
      "While Queue is not empty:",
      "  a. Dequeue the front vertex u.",
      "  b. For each adjacent vertex v connected to u via an edge:",
      "     • If v is not yet visited, mark visited[v] = true and enqueue v.",
      "Terminates when all reachable vertices across all concentric levels are explored."
    ],
    cCode: `// Breadth-First Search (BFS) in C using Adjacency List
// Time: O(V + E) | Space: O(V)
void BFS(Graph *g, int startVertex) {
    bool visited[MAX_VERTICES] = { false };
    Queue *q = createQueue();
    
    visited[startVertex] = true;
    enqueue(q, startVertex);
    
    while (!isQueueEmpty(q)) {
        int u = dequeue(q);
        printf("Visited Vertex: %d\\n", u);
        
        Node *curr = g->adjLists[u];
        while (curr != NULL) {
            int v = curr->vertex;
            if (!visited[v]) {
                visited[v] = true;
                enqueue(q, v); // Add unvisited neighbor
            }
            curr = curr->next;
        }
    }
    freeQueue(q);
}`,
    timeComplexity: {
      best: "O(V + E)",
      worst: "O(V + E) using Adj List / O(V^2) using Adj Matrix",
      average: "O(V + E)",
      auxSpace: "O(V) (Queue + visited array)"
    },
    invariant: "All vertices at distance k from source are visited before any vertex at distance k + 1.",
    pitfall: "Failing to mark a node as visited at the moment it is ENQUEUED (doing it upon dequeue allows duplicate nodes to flood the queue, exploding memory to exponential size!)."
  },

  dfs: {
    id: "dfs",
    title: "Depth-First Search (DFS)",
    badge: "O(V + E) Linear Time",
    category: "Traversal",
    summary: "Plunges as deep as possible along each branch before backtracking using a Call Stack.",
    steps: [
      "Initialize visited[] array to false.",
      "Call DFSUtil(startVertex):",
      "  a. Mark current vertex u as visited.",
      "  b. Process/print vertex u.",
      "  c. For each neighbor v of u:",
      "     • If v is not visited, recursively call DFSUtil(v).",
      "When a vertex has no unvisited neighbors, the call stack naturally backtracks to previous caller."
    ],
    cCode: `// Depth-First Search (DFS) in C
// Time: O(V + E) | Space: O(V) Call Stack
void DFSUtil(Graph *g, int u, bool visited[]) {
    visited[u] = true;
    printf("Visited Vertex: %d\\n", u);
    
    Node *curr = g->adjLists[u];
    while (curr != NULL) {
        int v = curr->vertex;
        if (!visited[v]) {
            DFSUtil(g, v, visited); // Recurse deeper
        }
        curr = curr->next;
    }
}

void DFS(Graph *g, int startVertex) {
    bool visited[MAX_VERTICES] = { false };
    DFSUtil(g, startVertex, visited);
}`,
    timeComplexity: {
      best: "O(V + E)",
      worst: "O(V + E)",
      average: "O(V + E)",
      auxSpace: "O(V) (Recursion call stack in degenerate path)"
    },
    invariant: "At any moment, vertices currently on the call stack form a continuous directed path from start to current node.",
    pitfall: "Omitting the visited[] array causes infinite recursion (Stack Overflow) on any graph containing a cycle!"
  },

  dijkstra: {
    id: "dijkstra",
    title: "Dijkstra's Shortest Path",
    badge: "O((V + E) log V) with Min-Heap",
    category: "Shortest Path",
    summary: "Greedily finds the minimum-weight path from a source to all other vertices in non-negative weighted graphs.",
    steps: [
      "Initialize dist[] array to infinity (INT_MAX), and dist[start] = 0.",
      "Insert (0, start) into a Min-Priority Queue.",
      "While priority queue is not empty:",
      "  a. Extract vertex u with minimum dist[u].",
      "  b. For each neighbor v with edge weight w:",
      "     • Relaxation step: if dist[u] + w < dist[v]:",
      "       update dist[v] = dist[u] + w, parent[v] = u, and push to min-heap.",
      "Terminates when shortest paths to all reachable vertices are solidified."
    ],
    cCode: `// Dijkstra's Algorithm in C using Min-Heap
// Time: O((V + E) log V) | Space: O(V)
void dijkstra(Graph *g, int start) {
    int dist[MAX_VERTICES];
    bool visited[MAX_VERTICES] = { false };
    
    for (int i = 0; i < g->numVertices; i++) {
        dist[i] = INT_MAX;
    }
    dist[start] = 0;
    
    MinHeap *pq = createMinHeap();
    insertMinHeap(pq, start, 0);
    
    while (!isHeapEmpty(pq)) {
        int u = extractMin(pq);
        if (visited[u]) continue;
        visited[u] = true;
        
        Node *curr = g->adjLists[u];
        while (curr != NULL) {
            int v = curr->vertex;
            int weight = curr->weight;
            
            // Edge Relaxation
            if (!visited[v] && dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                decreaseKey(pq, v, dist[v]);
            }
            curr = curr->next;
        }
    }
}`,
    timeComplexity: {
      best: "O((V + E) log V)",
      worst: "O(V^2) with array / O((V + E) log V) with Min-Heap",
      average: "O((V + E) log V)",
      auxSpace: "O(V) (Distance array + Priority Queue)"
    },
    invariant: "Once a vertex u is extracted from the min-heap, dist[u] is guaranteed to be the optimal global shortest distance.",
    pitfall: "Dijkstra DOES NOT WORK with negative edge weights! It can get trapped in an infinite cycle or yield incorrect shortest paths (use Bellman-Ford for negative weights)."
  },

  cycle_detection: {
    id: "cycle_detection",
    title: "Cycle Detection (3-Color / Back-Edge)",
    badge: "O(V + E) Linear Time",
    category: "Topological",
    summary: "Detects cycles by identifying back-edges pointing to an active ancestor in the recursion stack.",
    steps: [
      "Color all vertices WHITE (unvisited = 0).",
      "For each vertex, if it is WHITE, run 3-Color DFS:",
      "  a. Paint current vertex GRAY (currently in recursion stack = 1).",
      "  b. For each neighbor v:",
      "     • If v is GRAY: a BACK-EDGE exists! Cycle detected!",
      "     • If v is WHITE: recursively visit v.",
      "  c. Paint current vertex BLACK (finished processing = 2).",
      "If no gray node is ever re-encountered, the graph is a Directed Acyclic Graph (DAG)."
    ],
    cCode: `// Cycle Detection using 3 Colors (0=WHITE, 1=GRAY, 2=BLACK)
// Time: O(V + E) | Space: O(V)
enum Color { WHITE, GRAY, BLACK };

bool hasCycleDFS(Graph *g, int u, int color[]) {
    color[u] = GRAY; // Entering recursion stack
    
    Node *curr = g->adjLists[u];
    while (curr != NULL) {
        int v = curr->vertex;
        if (color[v] == GRAY) {
            return true; // Found back-edge to active ancestor!
        }
        if (color[v] == WHITE && hasCycleDFS(g, v, color)) {
            return true;
        }
        curr = curr->next;
    }
    
    color[u] = BLACK; // Finished processing
    return false;
}`,
    timeComplexity: {
      best: "O(1) (cycle at start)",
      worst: "O(V + E)",
      average: "O(V + E)",
      auxSpace: "O(V)"
    },
    invariant: "A cycle exists if and only if a vertex encounters an adjacent vertex currently marked GRAY.",
    pitfall: "In undirected graphs, encountering parent node u from v is trivial (u-v is bidirectional), not a cycle! Always check neighbor != parent in undirected graphs."
  },

  topological_sort: {
    id: "topological_sort",
    title: "Topological Sort (Kahn's In-Degree Algorithm)",
    badge: "O(V + E) Linear Time",
    category: "Topological",
    summary: "Linearly orders vertices such that for every directed edge u -> v, u appears before v in the order.",
    steps: [
      "Compute in-degree for every vertex in the DAG.",
      "Enqueue all vertices with in-degree == 0 into a Queue.",
      "While Queue is not empty:",
      "  a. Dequeue vertex u and append it to the topological ordering.",
      "  b. For each neighbor v of u, decrement in-degree[v] by 1.",
      "  c. If in-degree[v] becomes 0, enqueue v.",
      "If count of visited vertices != V, a cycle exists (topological order impossible)."
    ],
    cCode: `// Kahn's Algorithm for Topological Sort
// Time: O(V + E) | Space: O(V)
bool topologicalSort(Graph *g, int result[]) {
    int inDegree[MAX_VERTICES] = { 0 };
    
    // Compute in-degrees
    for (int u = 0; u < g->numVertices; u++) {
        Node *curr = g->adjLists[u];
        while (curr) {
            inDegree[curr->vertex]++;
            curr = curr->next;
        }
    }
    
    Queue *q = createQueue();
    for (int i = 0; i < g->numVertices; i++) {
        if (inDegree[i] == 0) enqueue(q, i);
    }
    
    int index = 0;
    while (!isQueueEmpty(q)) {
        int u = dequeue(q);
        result[index++] = u;
        
        Node *curr = g->adjLists[u];
        while (curr) {
            if (--inDegree[curr->vertex] == 0) {
                enqueue(q, curr->vertex);
            }
            curr = curr->next;
        }
    }
    return (index == g->numVertices); // True if DAG
}`,
    timeComplexity: {
      best: "O(V + E)",
      worst: "O(V + E)",
      average: "O(V + E)",
      auxSpace: "O(V) (Queue + in-degree array)"
    },
    invariant: "Vertices with in-degree 0 have all their dependencies satisfied and can be safely scheduled.",
    pitfall: "Topological sort is strictly defined ONLY for Directed Acyclic Graphs (DAGs). It fails on undirected graphs or cyclic graphs."
  }
};

// ============================================================================
// STANDARD GRAPH PRESETS
// ============================================================================
const GRAPH_PRESETS = {
  classic: {
    id: "classic",
    name: "Classic 6-Node Graph",
    isDirected: false,
    nodes: [
      { id: "A", label: "A", x: 120, y: 110 },
      { id: "B", label: "B", x: 280, y: 60 },
      { id: "C", label: "C", x: 280, y: 220 },
      { id: "D", label: "D", x: 440, y: 70 },
      { id: "E", label: "E", x: 440, y: 230 },
      { id: "F", label: "F", x: 580, y: 150 }
    ],
    edges: [
      { from: "A", to: "B", weight: 3 },
      { from: "A", to: "C", weight: 2 },
      { from: "B", to: "D", weight: 4 },
      { from: "C", to: "E", weight: 5 },
      { from: "D", to: "E", weight: 1 },
      { from: "D", to: "F", weight: 2 },
      { from: "E", to: "F", weight: 6 }
    ]
  },
  weighted: {
    id: "weighted",
    name: "Weighted Shortest Path Graph",
    isDirected: false,
    nodes: [
      { id: "S", label: "S", x: 90, y: 160 },
      { id: "A", label: "A", x: 230, y: 80 },
      { id: "B", label: "B", x: 230, y: 240 },
      { id: "C", label: "C", x: 410, y: 80 },
      { id: "D", label: "D", x: 410, y: 240 },
      { id: "T", label: "T", x: 560, y: 160 }
    ],
    edges: [
      { from: "S", to: "A", weight: 4 },
      { from: "S", to: "B", weight: 2 },
      { from: "A", to: "B", weight: 1 },
      { from: "A", to: "C", weight: 5 },
      { from: "B", to: "D", weight: 8 },
      { from: "B", to: "C", weight: 10 },
      { from: "C", to: "D", weight: 2 },
      { from: "C", to: "T", weight: 6 },
      { from: "D", to: "T", weight: 3 }
    ]
  },
  cycle: {
    id: "cycle",
    name: "Cycle Detection Graph",
    isDirected: true,
    nodes: [
      { id: "1", label: "1", x: 140, y: 80 },
      { id: "2", label: "2", x: 320, y: 80 },
      { id: "3", label: "3", x: 480, y: 150 },
      { id: "4", label: "4", x: 320, y: 240 },
      { id: "5", label: "5", x: 140, y: 240 }
    ],
    edges: [
      { from: "1", to: "2", weight: 1 },
      { from: "2", to: "3", weight: 1 },
      { from: "3", to: "4", weight: 1 },
      { from: "4", to: "2", weight: 1 }, // Back-edge causing cycle 2 -> 3 -> 4 -> 2!
      { from: "4", to: "5", weight: 1 }
    ]
  },
  dag: {
    id: "dag",
    name: "Directed Acyclic Graph (DAG)",
    isDirected: true,
    nodes: [
      { id: "A", label: "A", x: 100, y: 90 },
      { id: "B", label: "B", x: 100, y: 230 },
      { id: "C", label: "C", x: 280, y: 90 },
      { id: "D", label: "D", x: 280, y: 230 },
      { id: "E", label: "E", x: 460, y: 90 },
      { id: "F", label: "F", x: 460, y: 230 }
    ],
    edges: [
      { from: "A", to: "C", weight: 1 },
      { from: "A", to: "D", weight: 1 },
      { from: "B", to: "D", weight: 1 },
      { from: "C", to: "E", weight: 1 },
      { from: "D", to: "E", weight: 1 },
      { from: "D", to: "F", weight: 1 },
      { from: "E", to: "F", weight: 1 }
    ]
  }
};

// ============================================================================
// MAIN COMPONENT: GraphVisualizer
// ============================================================================
export default function GraphVisualizer() {
  // Graph Data State
  const [nodes, setNodes] = useState(GRAPH_PRESETS.classic.nodes);
  const [edges, setEdges] = useState(GRAPH_PRESETS.classic.edges);
  const [isDirected, setIsDirected] = useState(GRAPH_PRESETS.classic.isDirected);

  // Active UI & View States
  const [startVertex, setStartVertex] = useState("A");
  const [activeTab, setActiveTab] = useState("canvas"); // "canvas" | "adj_list" | "adj_matrix"
  const [showHowToUse, setShowHowToUse] = useState(false);
  const [showAlgorithmStudio, setShowAlgorithmStudio] = useState(false);
  const [selectedAlgoKey, setSelectedAlgoKey] = useState("bfs");
  const [algoSubTab, setAlgoSubTab] = useState("c_code");
  const [isCopied, setIsCopied] = useState(false);

  // Interactive Drag & Connect State
  const [selectedNodeForEdge, setSelectedNodeForEdge] = useState(null);
  const [draggingNodeId, setDraggingNodeId] = useState(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const svgRef = useRef(null);

  // Animation Traversal Engine State
  const [animationSpeed, setAnimationSpeed] = useState(550); // ms per step
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const isCancelledRef = useRef(false);

  // Visual Highlighting State
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [inQueueNodes, setInQueueNodes] = useState(new Set());
  const [activeExploringNode, setActiveExploringNode] = useState(null);
  const [activeEdges, setActiveEdges] = useState(new Set());
  const [treeEdges, setTreeEdges] = useState(new Set());
  const [checkingEdge, setCheckingEdge] = useState(null);
  const [rejectedEdges, setRejectedEdges] = useState(new Set());
  const [shortestPathEdges, setShortestPathEdges] = useState(new Set());
  const [cycleEdges, setCycleEdges] = useState(new Set());

  // Traversal Data Displays
  const [queueOrStackDisplay, setQueueOrStackDisplay] = useState([]);
  const [structureType, setStructureType] = useState("Queue"); // "Queue" | "Call Stack" | "Priority Queue"
  const [dijkstraDistances, setDijkstraDistances] = useState({});
  const [bfsMeta, setBfsMeta] = useState({
    action: "READY",
    levels: {},
    parents: {},
    order: [],
    activeCodeLine: 0,
    highlightQueueItem: null,
  });
  const [stepCommentary, setStepCommentary] = useState(
    "Graph visualizer ready. Choose a preset or algorithm, then click 'Run Algorithm' or 'Step BFS' to start."
  );
  const [bfsFrames, setBfsFrames] = useState([]);
  const [bfsCursor, setBfsCursor] = useState(0);
  const [bfsAutoPlay, setBfsAutoPlay] = useState(false);

  // Live Execution Logs
  const [executionLogs, setExecutionLogs] = useState([
    { time: "00:00", text: "Graph Visualizer initialized with 6 vertices and 7 edges." },
    { time: "00:00", text: "Ready for BFS, DFS, Dijkstra, or Cycle Detection." }
  ]);
  const logEndRef = useRef(null);

  const addLog = (text) => {
    const timeStr = new Date().toLocaleTimeString().split(" ")[0];
    setExecutionLogs((prev) => [...prev.slice(-35), { time: timeStr, text }]);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [executionLogs]);

  // Sleep utility that respects animation speed and pause
  const sleep = async (ms = animationSpeed) => {
    let elapsed = 0;
    const interval = 50;
    while (elapsed < ms) {
      if (isCancelledRef.current) return;
      while (isPausedRef.current) {
        if (isCancelledRef.current) return;
        await new Promise((r) => setTimeout(r, 100));
      }
      await new Promise((r) => setTimeout(r, interval));
      elapsed += interval;
    }
  };

  const clearVisualHighlights = () => {
    setBfsAutoPlay(false);
    setBfsFrames([]);
    setBfsCursor(0);
    setVisitedNodes(new Set());
    setInQueueNodes(new Set());
    setActiveExploringNode(null);
    setActiveEdges(new Set());
    setTreeEdges(new Set());
    setCheckingEdge(null);
    setRejectedEdges(new Set());
    setShortestPathEdges(new Set());
    setCycleEdges(new Set());
    setQueueOrStackDisplay([]);
    setDijkstraDistances({});
    setBfsMeta({ action: "READY", levels: {}, parents: {}, order: [], activeCodeLine: 0, highlightQueueItem: null });
  };

  const handleStopAnimation = () => {
    isCancelledRef.current = true;
    setIsProcessing(false);
    setIsPaused(false);
    isPausedRef.current = false;
    clearVisualHighlights();
    setStepCommentary("Animation stopped. Canvas reset.");
    addLog("[Execution] Graph algorithm cancelled by user.");
  };

  const applyBfsFrame = useCallback((frames, idx, writeLog = false) => {
    const f = frames[idx];
    if (!f) return;
    setStructureType("FIFO Queue");
    setVisitedNodes(new Set(f.visited));
    setInQueueNodes(new Set(f.inQueue));
    setActiveExploringNode(f.active);
    setActiveEdges(new Set(f.edges));
    setTreeEdges(new Set(f.tree || []));
    setCheckingEdge(f.checking || null);
    setRejectedEdges(new Set(f.rejected || []));
    setQueueOrStackDisplay([...f.queue]);
    setBfsMeta({
      action: f.action || "STEP",
      levels: f.levels || {},
      parents: f.parents || {},
      order: f.order || [],
      activeCodeLine: f.codeLine || 0,
      highlightQueueItem: f.highlightQueueItem || null,
    });
    setStepCommentary(f.commentary);
    if (writeLog && f.log) addLog(f.log);
  }, []);

  useEffect(() => {
    if (!bfsAutoPlay || bfsFrames.length === 0) return undefined;
    if (bfsCursor >= bfsFrames.length - 1) {
      setBfsAutoPlay(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      const next = bfsCursor + 1;
      setBfsCursor(next);
      applyBfsFrame(bfsFrames, next, true);
    }, animationSpeed);
    return () => clearTimeout(timer);
  }, [bfsAutoPlay, bfsCursor, bfsFrames, animationSpeed, applyBfsFrame]);

  // Switch Presets
  const loadPreset = (presetKey) => {
    const p = GRAPH_PRESETS[presetKey];
    if (!p) return;
    handleStopAnimation();
    setNodes(p.nodes);
    setEdges(p.edges);
    setIsDirected(p.isDirected);
    setStartVertex(p.nodes[0]?.id || "A");
    setStepCommentary(`Loaded preset "${p.name}". Ready for traversal.`);
    addLog(`[Preset] Loaded "${p.name}" with ${p.nodes.length} vertices.`);
  };

  // Helper to build adjacency map
  const getAdjacencyMap = useCallback(() => {
    const map = {};
    nodes.forEach((n) => (map[n.id] = []));
    edges.forEach((e) => {
      if (map[e.from]) map[e.from].push({ to: e.to, weight: e.weight || 1 });
      if (!isDirected && map[e.to]) {
        map[e.to].push({ to: e.from, weight: e.weight || 1 });
      }
    });
    return map;
  }, [nodes, edges, isDirected]);

  // ==========================================================================
  // DRAG & DROP VERTEX HANDLERS
  // ==========================================================================
  const handleMouseDownNode = (e, nodeId) => {
    if (isProcessing) return;
    e.stopPropagation();
    const node = nodes.find((n) => n.id === nodeId);
    if (!node || !svgRef.current) return;

    const svgRect = svgRef.current.getBoundingClientRect();
    dragOffsetRef.current = {
      x: e.clientX - svgRect.left - node.x,
      y: e.clientY - svgRect.top - node.y
    };
    setDraggingNodeId(nodeId);
  };

  const handleMouseMoveCanvas = (e) => {
    if (!draggingNodeId || !svgRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    const newX = Math.max(30, Math.min(svgRect.width - 30, e.clientX - svgRect.left - dragOffsetRef.current.x));
    const newY = Math.max(30, Math.min(svgRect.height - 30, e.clientY - svgRect.top - dragOffsetRef.current.y));

    setNodes((prev) =>
      prev.map((n) => (n.id === draggingNodeId ? { ...n, x: newX, y: newY } : n))
    );
  };

  const handleMouseUpCanvas = () => {
    setDraggingNodeId(null);
  };

  // Add Vertex
  const handleAddVertex = () => {
    const nextChar = String.fromCharCode(65 + nodes.length);
    const id = nextChar;
    const x = 80 + (nodes.length % 5) * 110;
    const y = 80 + Math.floor(nodes.length / 5) * 100;
    setNodes((prev) => [...prev, { id, label: id, x, y }]);
    addLog(`[Add Vertex] Added new vertex ${id}.`);
    setStepCommentary(`Added vertex ${id} to canvas.`);
  };

  // Connect Edge on click
  const handleClickNode = (nodeId) => {
    if (isProcessing) return;
    if (!selectedNodeForEdge) {
      setSelectedNodeForEdge(nodeId);
      setStepCommentary(`Selected vertex ${nodeId}. Click another vertex to create an edge.`);
    } else {
      if (selectedNodeForEdge !== nodeId) {
        const from = selectedNodeForEdge;
        const to = nodeId;
        // Check if edge already exists
        const exists = edges.some(
          (e) => (e.from === from && e.to === to) || (!isDirected && e.from === to && e.to === from)
        );
        if (!exists) {
          setEdges((prev) => [...prev, { from, to, weight: 1 }]);
          addLog(`[Add Edge] Connected edge (${from} -> ${to}).`);
          setStepCommentary(`Connected edge between ${from} and ${to}.`);
        }
      }
      setSelectedNodeForEdge(null);
    }
  };

  // ==========================================================================
  // ALGORITHM 1: BREADTH-FIRST SEARCH (BFS) — Rich Realizable Frames
  // ==========================================================================
  const buildBfsFrames = () => {
    const adj = getAdjacencyMap();
    const visited = new Set([startVertex]);
    const inQueue = new Set([startVertex]);
    const q = [startVertex];
    const activeE = new Set();
    const treeE = new Set();
    const rejectedE = new Set();
    const levels = { [startVertex]: 0 };
    const parents = { [startVertex]: "—" };
    const order = [];
    const frames = [];

    const snap = (extra) => ({
      visited: new Set(visited),
      inQueue: new Set(inQueue),
      edges: new Set(activeE),
      tree: new Set(treeE),
      rejected: new Set(rejectedE),
      queue: [...q],
      levels: { ...levels },
      parents: { ...parents },
      order: [...order],
      ...extra,
    });

    frames.push(
      snap({
        active: null,
        checking: null,
        action: `INIT · ENQUEUE ${startVertex}`,
        codeLine: 2,
        highlightQueueItem: startVertex,
        commentary: `Start BFS at ${startVertex}: Mark visited[${startVertex}] = true (Level 0) and push ${startVertex} into the empty FIFO Queue.`,
        log: `[BFS] Initialized Queue with ${startVertex} (Level 0).`,
      })
    );

    while (q.length > 0) {
      const u = q.shift();
      inQueue.delete(u);
      order.push(u);

      frames.push(
        snap({
          active: u,
          checking: null,
          action: `DEQUEUE ${u} (Level ${levels[u]})`,
          codeLine: 4,
          commentary: `Dequeue FRONT node ${u} (at distance ${levels[u]} hops from ${startVertex}) and add ${u} to Traversal Output #${order.length}.`,
          log: `[BFS] Dequeued ${u} (L=${levels[u]}) -> Output #${order.length}.`,
        })
      );

      const neighbors = adj[u] || [];
      for (const edge of neighbors) {
        const v = edge.to;
        const ek1 = `${u}->${v}`;
        const ek2 = `${v}->${u}`;

        if (!visited.has(v)) {
          visited.add(v);
          inQueue.add(v);
          q.push(v);
          levels[v] = levels[u] + 1;
          parents[v] = u;
          treeE.add(ek1);
          treeE.add(ek2);

          frames.push(
            snap({
              active: u,
              checking: ek1,
              action: `DISCOVER & ENQUEUE ${v} (Level ${levels[v]})`,
              codeLine: 7,
              highlightQueueItem: v,
              commentary: `Edge (${u} -> ${v}): ${v} is UNVISITED! Mark visited[${v}] = true, set Level = ${levels[v]}, and Enqueue ${v} at REAR.`,
              log: `[BFS] Discovered ${v} from ${u} (L=${levels[v]}) -> Enqueued.`,
            })
          );
        } else {
          if (!treeE.has(ek1) && !treeE.has(ek2)) {
            rejectedE.add(ek1);
            rejectedE.add(ek2);
          }
          frames.push(
            snap({
              active: u,
              checking: ek1,
              action: `SKIP ${v} (ALREADY VISITED)`,
              codeLine: 6,
              commentary: `Edge (${u} -> ${v}): ${v} is ALREADY visited (Level ${levels[v]}), so we skip it — preventing loops & duplicate Queue entries.`,
            })
          );
        }
      }
    }

    frames.push(
      snap({
        active: null,
        checking: null,
        action: `BFS COMPLETE (${visited.size} VISITED)`,
        codeLine: 8,
        commentary: `Queue is empty! BFS visited all ${visited.size} reachable vertices level-by-level in order: ${order.join(" → ")}.`,
        log: `[BFS] Complete! Order: ${order.join(" -> ")}.`,
      })
    );
    return frames;
  };

  const startBfsSession = (autoPlay) => {
    if (isProcessing) return;
    isCancelledRef.current = false;
    clearVisualHighlights();
    const frames = buildBfsFrames();
    setBfsFrames(frames);
    setBfsCursor(0);
    applyBfsFrame(frames, 0, true);
    setBfsAutoPlay(autoPlay);
  };

  const handleBfsPrev = () => {
    if (bfsFrames.length === 0 || bfsCursor <= 0) return;
    setBfsAutoPlay(false);
    const prevIdx = bfsCursor - 1;
    setBfsCursor(prevIdx);
    applyBfsFrame(bfsFrames, prevIdx, false);
  };

  const handleBfsNext = () => {
    if (bfsFrames.length === 0) {
      startBfsSession(false);
      return;
    }
    if (bfsCursor >= bfsFrames.length - 1) return;
    setBfsAutoPlay(false);
    const nextIdx = bfsCursor + 1;
    setBfsCursor(nextIdx);
    applyBfsFrame(bfsFrames, nextIdx, true);
  };

  const runBFS = () => startBfsSession(true);

  // ==========================================================================
  // ALGORITHM 2: DEPTH-FIRST SEARCH (DFS with Call Stack & Backtracking)
  // ==========================================================================
  const runDFS = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    isCancelledRef.current = false;
    clearVisualHighlights();
    setStructureType("Call Stack");

    const adj = getAdjacencyMap();
    const visited = new Set();
    const stack = [];
    const activeE = new Set();

    addLog(`[DFS] Starting Depth-First Search with backtracking from ${startVertex}...`);

    const dfsRecursive = async (u) => {
      if (isCancelledRef.current) return;

      visited.add(u);
      stack.push(u);
      setVisitedNodes(new Set(visited));
      setActiveExploringNode(u);
      setQueueOrStackDisplay([...stack]);

      setStepCommentary(`[DFS Call] Pushed ${u} to Call Stack. Marking visited and exploring deeper...`);
      addLog(`[DFS] Call DFS(${u}). Visited.`);
      await sleep(animationSpeed);

      const neighbors = adj[u] || [];
      for (const edge of neighbors) {
        if (isCancelledRef.current) return;
        const v = edge.to;
        const edgeKey = `${u}->${v}`;
        activeE.add(edgeKey);
        setActiveEdges(new Set(activeE));

        if (!visited.has(v)) {
          setStepCommentary(`[DFS] Unvisited neighbor ${v} found from ${u}! Recursing deeper into DFS(${v})...`);
          await sleep(animationSpeed * 0.7);
          await dfsRecursive(v);
          if (isCancelledRef.current) return;

          setActiveExploringNode(u);
          setStepCommentary(`[DFS Backtrack] Backtracked to ${u}. Continuing remaining branches...`);
          addLog(`[DFS] Backtracked to ${u}.`);
          await sleep(animationSpeed * 0.6);
        }
      }

      // Pop from stack
      stack.pop();
      setQueueOrStackDisplay([...stack]);
      setStepCommentary(`[DFS Return] Finished all branches for ${u}. Popping from Call Stack.`);
      addLog(`[DFS] Finished ${u}. Popped from stack.`);
      await sleep(animationSpeed * 0.5);
    };

    await dfsRecursive(startVertex);

    if (isCancelledRef.current) return;
    setActiveExploringNode(null);
    setStepCommentary(`🎉 DFS Traversal Complete! Explored ${visited.size} vertices with complete backtracking.`);
    addLog(`[DFS] Completed! Visited: ${Array.from(visited).join(" -> ")}.`);
    setIsProcessing(false);
  };

  // ==========================================================================
  // ALGORITHM 3: DIJKSTRA'S SHORTEST PATH (Edge Relaxation & Min-Dist)
  // ==========================================================================
  const runDijkstra = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    isCancelledRef.current = false;
    clearVisualHighlights();
    setStructureType("Priority Queue (Min-Heap)");

    const adj = getAdjacencyMap();
    const dist = {};
    const parent = {};
    const visited = new Set();
    const activeE = new Set();

    nodes.forEach((n) => {
      dist[n.id] = Infinity;
      parent[n.id] = null;
    });
    dist[startVertex] = 0;
    setDijkstraDistances({ ...dist });

    addLog(`[Dijkstra] Initialized distances to ∞; dist[${startVertex}] = 0.`);
    setStepCommentary(`[Dijkstra] Initialized distances to ∞. dist[${startVertex}] = 0.`);
    await sleep(animationSpeed);

    // Min-Priority queue simulation
    const pq = [{ id: startVertex, dist: 0 }];

    while (pq.length > 0) {
      if (isCancelledRef.current) return;

      // Extract min
      pq.sort((a, b) => a.dist - b.dist);
      const { id: u, dist: d } = pq.shift();

      if (visited.has(u)) continue;
      visited.add(u);
      setVisitedNodes(new Set(visited));
      setActiveExploringNode(u);
      setQueueOrStackDisplay(pq.map((p) => `${p.id} (${p.dist})`));

      setStepCommentary(`[Dijkstra] Extracted vertex ${u} with min dist = ${d}. Relaxing adjacent edges...`);
      addLog(`[Dijkstra] Extracted ${u} (dist=${d}). Finalized shortest path to ${u}.`);
      await sleep(animationSpeed);

      const neighbors = adj[u] || [];
      for (const edge of neighbors) {
        if (isCancelledRef.current) return;
        const v = edge.to;
        const w = edge.weight || 1;
        const edgeKey = `${u}->${v}`;
        activeE.add(edgeKey);
        setActiveEdges(new Set(activeE));

        if (!visited.has(v) && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          parent[v] = u;
          setDijkstraDistances({ ...dist });
          pq.push({ id: v, dist: dist[v] });
          setQueueOrStackDisplay(pq.map((p) => `${p.id} (${p.dist})`));

          setStepCommentary(`[Relaxation] Edge (${u}, ${v}, w=${w}): dist[${v}] reduced from ∞ to ${dist[v]}!`);
          addLog(`[Dijkstra] Relaxed edge (${u}, ${v}): dist[${v}] = ${dist[v]}.`);
          await sleep(animationSpeed * 1.1);
        }
      }

      setActiveExploringNode(null);
    }

    if (isCancelledRef.current) return;

    // Highlight all shortest path tree edges
    const spEdges = new Set();
    Object.entries(parent).forEach(([child, par]) => {
      if (par) {
        spEdges.add(`${par}->${child}`);
        if (!isDirected) spEdges.add(`${child}->${par}`);
      }
    });
    setShortestPathEdges(spEdges);

    setStepCommentary("🎉 Dijkstra Shortest Path Tree Computed! Shortest paths highlighted in glowing gold.");
    addLog("[Dijkstra] Complete! Optimal shortest path distances found for all reachable vertices.");
    setIsProcessing(false);
  };

  // ==========================================================================
  // ALGORITHM 4: CYCLE DETECTION (3-Color DFS)
  // ==========================================================================
  const runCycleDetection = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    isCancelledRef.current = false;
    clearVisualHighlights();
    setStructureType("Recursion Stack (3-Color)");

    const adj = getAdjacencyMap();
    const color = {}; // 0: White (unvisited), 1: Gray (in stack), 2: Black (finished)
    nodes.forEach((n) => (color[n.id] = 0));

    let cycleFound = false;
    const cEdges = new Set();

    addLog("[Cycle Detection] Running 3-Color DFS: White=Unvisited, Gray=In Stack, Black=Finished...");

    const checkCycle = async (u, par) => {
      if (isCancelledRef.current) return false;

      color[u] = 1; // Gray
      setInQueueNodes(new Set(Object.keys(color).filter((k) => color[k] === 1)));
      setActiveExploringNode(u);

      setStepCommentary(`[Cycle DFS] Entering ${u} (marked GRAY / Active in stack)...`);
      addLog(`[Cycle DFS] Vertex ${u} painted GRAY.`);
      await sleep(animationSpeed);

      const neighbors = adj[u] || [];
      for (const edge of neighbors) {
        if (isCancelledRef.current) return false;
        const v = edge.to;

        // In undirected graphs, ignore edge to immediate parent
        if (!isDirected && v === par) continue;

        if (color[v] === 1) {
          // Found back-edge to gray node!
          cycleFound = true;
          cEdges.add(`${u}->${v}`);
          if (!isDirected) cEdges.add(`${v}->${u}`);
          setCycleEdges(new Set(cEdges));

          setStepCommentary(`🚨 CYCLE DETECTED! Back-edge found from ${u} to active ancestor ${v}!`);
          addLog(`[Cycle Detection] 🚨 CYCLE FOUND! Back-edge (${u} -> ${v}) loops back to active ancestor.`);
          await sleep(animationSpeed * 1.5);
          return true;
        }

        if (color[v] === 0) {
          if (await checkCycle(v, u)) return true;
        }
      }

      color[u] = 2; // Black
      setInQueueNodes(new Set(Object.keys(color).filter((k) => color[k] === 1)));
      setVisitedNodes(new Set(Object.keys(color).filter((k) => color[k] === 2)));
      setStepCommentary(`[Cycle DFS] Finished ${u} (painted BLACK / Done). No back-edge in this branch.`);
      addLog(`[Cycle DFS] Vertex ${u} painted BLACK.`);
      await sleep(animationSpeed * 0.5);
      return false;
    };

    for (const node of nodes) {
      if (color[node.id] === 0) {
        if (await checkCycle(node.id, null)) break;
      }
    }

    if (isCancelledRef.current) return;
    setActiveExploringNode(null);

    if (!cycleFound) {
      setStepCommentary("✅ No cycles detected! The graph is a Directed Acyclic Graph (DAG) or a clean Forest.");
      addLog("[Cycle Detection] Graph is cycle-free!");
    }

    setIsProcessing(false);
  };

  // Copy code helper
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const currentAlgo = GRAPH_ALGORITHMS[selectedAlgoKey] || GRAPH_ALGORITHMS.bfs;

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-3 sm:p-6 md:p-8 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="w-full max-w-7xl flex-1 flex flex-col space-y-6">

        {/* ================================================================== */}
        {/* HEADER SECTION */}
        {/* ================================================================== */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-semibold font-mono tracking-wider">
                DSA STUDIO · GRAPH DATA STRUCTURES
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight">
              Graph Visualizer &amp; Algorithm Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Interactive topological playground for BFS, DFS, Dijkstra's Shortest Path, and Cycle Detection with live queue/stack tracking and dual representations.
            </p>
          </div>

          {/* Header Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* How to Use Toggle Button */}
            <button
              onClick={() => setShowHowToUse(!showHowToUse)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg flex items-center gap-1.5 cursor-pointer border ${
                showHowToUse
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 ring-2 ring-emerald-400/30"
                  : "bg-slate-900 hover:bg-slate-850 text-emerald-300 border-emerald-500/40 hover:border-emerald-400"
              }`}
            >
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>{showHowToUse ? "Close Guide" : "How to Use"}</span>
            </button>

            {/* Toggle Algorithm Studio Button */}
            <button
              onClick={() => setShowAlgorithmStudio(!showAlgorithmStudio)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer border ${
                showAlgorithmStudio
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-400 ring-2 ring-amber-400/30"
                  : "bg-slate-900 hover:bg-slate-850 text-cyan-300 border-cyan-500/40 hover:border-cyan-400"
              }`}
            >
              {showAlgorithmStudio ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  <span>Hide Algorithm &amp; Explanation</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Show Algorithm &amp; Explanation</span>
                  <span className="px-1.5 py-0.2 bg-cyan-950 text-cyan-300 border border-cyan-700 rounded text-[10px] font-mono">
                    C / O(V+E)
                  </span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* ================================================================== */}
        {/* HOW TO USE: STEP-BY-STEP USER GUIDE & INSTRUCTION MANUAL */}
        {/* ================================================================== */}
        <AnimatePresence>
          {showHowToUse && (
            <motion.section
              initial={{ opacity: 0, height: 0, scale: 0.98 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/30 border border-emerald-500/40 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
                
                {/* Guide Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                        How to Use the Graph Visualizer
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-700 text-emerald-300 uppercase tracking-wider">
                          Interactive Quick-Start Guide
                        </span>
                      </h2>
                      <p className="text-xs text-slate-400">
                        Follow these 4 simple steps to build graphs, run algorithms, and inspect data structures.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowHowToUse(false)}
                    className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition cursor-pointer self-start sm:self-auto"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 4 Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  
                  {/* Step 1 */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold font-mono text-[10px]">
                        STEP 1
                      </span>
                      <MousePointer className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="font-bold text-white text-sm">Move &amp; Add Vertices</h3>
                    <ul className="text-slate-300 space-y-1.5 leading-relaxed">
                      <li>• <strong>Drag to Move:</strong> Click &amp; hold any node circle to drag it anywhere on the canvas.</li>
                      <li>• <strong>Add Node:</strong> Click <code className="text-cyan-300 font-mono">+ Vertex</code> to spawn new nodes (A, B, C...).</li>
                      <li>• <strong>Start Ring:</strong> The selected start vertex has a spinning dashed ring around it.</li>
                    </ul>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold font-mono text-xs">
                        STEP 2
                      </span>
                      <Share2 className="w-4 h-4 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-white text-sm">Draw Edges &amp; Topologies</h3>
                    <ul className="text-slate-300 space-y-1.5 leading-relaxed">
                      <li>• <strong>Connect Edges:</strong> Click node 1 (glows red), then click node 2 to draw an edge!</li>
                      <li>• <strong>Directed Mode:</strong> Toggle <code className="text-purple-300 font-mono">Directed (→)</code> to add arrowheads.</li>
                      <li>• <strong>Instant Presets:</strong> Click <em>Classic</em>, <em>Weighted</em>, <em>Cycle</em>, or <em>DAG</em> for ready setups.</li>
                    </ul>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-500/40 text-amber-300 font-bold font-mono text-xs">
                        STEP 3
                      </span>
                      <Zap className="w-4 h-4 text-amber-400" />
                    </div>
                    <h3 className="font-bold text-white text-sm">Run Graph Algorithms</h3>
                    <ul className="text-slate-300 space-y-1.5 leading-relaxed">
                      <li>• <strong>Run BFS:</strong> Level-by-level breadth exploration with the live Queue.</li>
                      <li>• <strong>Run DFS:</strong> Deep branch exploration with Call Stack &amp; backtracking.</li>
                      <li>• <strong>Dijkstra:</strong> Relaxes edges and finds shortest paths with distance tags.</li>
                      <li>• <strong>Detect Cycle:</strong> Highlights loop back-edges in red.</li>
                    </ul>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-500/40 text-purple-300 font-bold font-mono text-xs">
                        STEP 4
                      </span>
                      <Sliders className="w-4 h-4 text-purple-400" />
                    </div>
                    <h3 className="font-bold text-white text-sm">Speed &amp; Representations</h3>
                    <ul className="text-slate-300 space-y-1.5 leading-relaxed">
                      <li>• <strong>Speed &amp; Pause:</strong> Toggle speed (0.5x, 1x, 2x) or hit Pause anytime.</li>
                      <li>• <strong>3 View Modes:</strong> Toggle between <em>Canvas</em>, <em>Adjacency List</em>, and <em>Matrix</em>.</li>
                      <li>• <strong>C Implementation:</strong> Click <em>Algorithm Studio</em> to inspect production C code!</li>
                    </ul>
                  </div>

                </div>

                {/* Color Legend Strip */}
                <div className="bg-slate-950/90 rounded-2xl border border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-cyan-400" /> Color Legend:
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span className="w-3 h-3 rounded-full bg-slate-700 border border-slate-600 inline-block" /> Unvisited
                    </span>
                    <span className="flex items-center gap-1.5 text-cyan-300">
                      <span className="w-3 h-3 rounded-full bg-cyan-500/50 border border-cyan-400 inline-block animate-pulse" /> In Queue / Stack
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-300">
                      <span className="w-3 h-3 rounded-full bg-amber-500/60 border border-amber-400 inline-block" /> Currently Exploring
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-300">
                      <span className="w-3 h-3 rounded-full bg-emerald-500/60 border border-emerald-400 inline-block" /> Visited
                    </span>
                    <span className="flex items-center gap-1.5 text-yellow-300">
                      <span className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-300 inline-block" /> Shortest Path Edge
                    </span>
                    <span className="flex items-center gap-1.5 text-rose-400">
                      <span className="w-3 h-3 rounded-full bg-rose-500 border border-rose-400 inline-block" /> Cycle Back-Edge
                    </span>
                  </div>
                </div>

              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ================================================================== */}
        {/* OPTIONAL: EXPERT ALGORITHM & DEEP EXPLANATION PANEL */}
        {/* ================================================================== */}
        <AnimatePresence>
          {showAlgorithmStudio && (
            <motion.section
              initial={{ opacity: 0, height: 0, scale: 0.98 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-cyan-300 font-bold text-base sm:text-lg">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <h2>Graph Theory &amp; Production C Implementation</h2>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    Select an algorithm below to view its logic, Big-O complexities, and ANSI C implementation:
                  </span>
                </div>

                {/* Algorithm Selector Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {Object.values(GRAPH_ALGORITHMS).map((algo) => (
                    <button
                      key={algo.id}
                      onClick={() => setSelectedAlgoKey(algo.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 border ${
                        selectedAlgoKey === algo.id
                          ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-md shadow-cyan-500/20"
                          : "bg-slate-950/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
                      }`}
                    >
                      <span>{algo.title}</span>
                      <span className="text-[10px] opacity-75 font-mono">({algo.badge})</span>
                    </button>
                  ))}
                </div>

                {/* Selected Algorithm Details Card */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-white">{currentAlgo.title}</h3>
                        <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-700 text-cyan-300 text-[10px] font-mono font-semibold">
                          {currentAlgo.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{currentAlgo.summary}</p>
                    </div>

                    {/* Sub-tabs */}
                    <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                      <button
                        onClick={() => setAlgoSubTab("c_code")}
                        className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                          algoSubTab === "c_code"
                            ? "bg-cyan-500 text-slate-950 font-bold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        C Code
                      </button>
                      <button
                        onClick={() => setAlgoSubTab("steps")}
                        className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                          algoSubTab === "steps"
                            ? "bg-cyan-500 text-slate-950 font-bold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Algorithm Steps
                      </button>
                      <button
                        onClick={() => setAlgoSubTab("complexity")}
                        className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                          algoSubTab === "complexity"
                            ? "bg-cyan-500 text-slate-950 font-bold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Complexity &amp; Invariants
                      </button>
                      <button
                        onClick={() => setAlgoSubTab("pitfalls")}
                        className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                          algoSubTab === "pitfalls"
                            ? "bg-rose-500 text-white font-bold"
                            : "text-rose-400 hover:text-rose-300"
                        }`}
                      >
                        ⚠️ Critical Pitfalls
                      </button>
                    </div>
                  </div>

                  {/* Sub-tab 1: C Code */}
                  {algoSubTab === "c_code" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Code2 className="w-4 h-4 text-cyan-400" />
                          <span>ANSI C99 / C11 Implementation</span>
                        </span>
                        <button
                          onClick={() => handleCopyCode(currentAlgo.cCode)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs flex items-center gap-1 transition cursor-pointer"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{isCopied ? "Copied!" : "Copy Code"}</span>
                        </button>
                      </div>
                      <pre className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl font-mono text-xs text-cyan-300 overflow-x-auto leading-relaxed">
                        <code>{currentAlgo.cCode}</code>
                      </pre>
                    </div>
                  )}

                  {/* Sub-tab 2: Steps */}
                  {algoSubTab === "steps" && (
                    <div className="space-y-3">
                      <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                        <Zap className="w-4 h-4" /> Step-by-Step Traversal Logic:
                      </div>
                      <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
                        {currentAlgo.steps.map((st, i) => (
                          <li key={i} className="p-2.5 bg-slate-900 rounded-xl border border-slate-800/80 leading-relaxed">
                            <span className="font-mono text-cyan-300">{st}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Sub-tab 3: Complexity */}
                  {algoSubTab === "complexity" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                        <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                          <Cpu className="w-4 h-4" /> Time &amp; Space Complexities
                        </div>
                        <div className="space-y-1 font-mono text-slate-300">
                          <div className="flex justify-between py-1 border-b border-slate-800">
                            <span>Best Case:</span>
                            <span className="text-emerald-400 font-bold">{currentAlgo.timeComplexity.best}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800">
                            <span>Worst Case:</span>
                            <span className="text-rose-400 font-bold">{currentAlgo.timeComplexity.worst}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800">
                            <span>Average Case:</span>
                            <span className="text-amber-400 font-bold">{currentAlgo.timeComplexity.average}</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span>Auxiliary Space:</span>
                            <span className="text-emerald-400 font-bold">{currentAlgo.timeComplexity.auxSpace}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                        <div className="text-emerald-300 font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Algorithmic Invariant
                        </div>
                        <p className="text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800">
                          {currentAlgo.invariant}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Sub-tab 4: Pitfalls */}
                  {algoSubTab === "pitfalls" && (
                    <div className="p-4 bg-rose-950/40 border border-rose-500/40 rounded-xl space-y-2 text-xs">
                      <div className="text-rose-400 font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Common Student &amp; Exam Trap:
                      </div>
                      <p className="text-rose-200 leading-relaxed bg-slate-950/80 p-3 rounded-lg border border-rose-900/60 font-mono">
                        {currentAlgo.pitfall}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ================================================================== */}
        {/* GRAPH CONTROLLER TOOLBAR */}
        {/* ================================================================== */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            
            {/* Presets & Graph Properties */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-bold uppercase font-mono text-[11px]">Presets:</span>
              <button
                onClick={() => loadPreset("classic")}
                disabled={isProcessing}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition border border-slate-700 cursor-pointer disabled:opacity-50"
              >
                Classic 6-Node
              </button>
              <button
                onClick={() => loadPreset("weighted")}
                disabled={isProcessing}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg transition border border-slate-700 cursor-pointer disabled:opacity-50"
              >
                Weighted (Dijkstra)
              </button>
              <button
                onClick={() => loadPreset("cycle")}
                disabled={isProcessing}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-rose-300 rounded-lg transition border border-slate-700 cursor-pointer disabled:opacity-50"
              >
                Cycle Graph
              </button>
              <button
                onClick={() => loadPreset("dag")}
                disabled={isProcessing}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg transition border border-slate-700 cursor-pointer disabled:opacity-50"
              >
                Directed DAG
              </button>
            </div>

            {/* Animation Speed Selector */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Speed:
              </span>
              {[
                { label: "0.5x", ms: 900 },
                { label: "1x", ms: 550 },
                { label: "2x", ms: 250 }
              ].map((sp) => (
                <button
                  key={sp.ms}
                  onClick={() => setAnimationSpeed(sp.ms)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                    animationSpeed === sp.ms
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  {sp.label}
                </button>
              ))}

              {isProcessing && (
                <>
                  <button
                    onClick={() => {
                      isPausedRef.current = !isPaused;
                      setIsPaused(!isPaused);
                    }}
                    className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg font-bold text-[11px] transition shadow flex items-center gap-1 cursor-pointer"
                  >
                    {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    <span>{isPaused ? "Resume" : "Pause"}</span>
                  </button>
                  <button
                    onClick={handleStopAnimation}
                    className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold text-[11px] transition shadow flex items-center gap-1 cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Action Row: Start Vertex, Directed Toggle, Algorithm Triggers */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            
            {/* Start Vertex Selector & Graph Modifiers */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-mono text-xs">Start Vertex:</span>
              <select
                value={startVertex}
                disabled={isProcessing}
                onChange={(e) => setStartVertex(e.target.value)}
                className="px-2.5 py-1 bg-slate-950 border border-slate-700 rounded-lg text-cyan-300 font-bold font-mono focus:outline-none focus:border-cyan-400 cursor-pointer disabled:opacity-50"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    Vertex {n.label}
                  </option>
                ))}
              </select>

              <button
                onClick={() => setIsDirected(!isDirected)}
                disabled={isProcessing}
                className={`px-3 py-1 rounded-lg border text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                  isDirected
                    ? "bg-purple-950/80 border-purple-500 text-purple-300"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>{isDirected ? "Directed (→)" : "Undirected (—)"}</span>
              </button>

              <button
                onClick={handleAddVertex}
                disabled={isProcessing}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Vertex
              </button>
            </div>

            {/* Run Algorithm Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={runBFS}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Network className="w-3.5 h-3.5" />
                <span>Run BFS</span>
              </button>

              <button
                onClick={() => startBfsSession(false)}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-sky-950/80 hover:bg-sky-900 border border-sky-500/50 text-sky-200 rounded-xl font-bold text-xs shadow transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                title="Initialize BFS and step Back / Next manually one step at a time"
              >
                <SkipForward className="w-3.5 h-3.5 text-sky-400" />
                <span>Step BFS</span>
              </button>

              <button
                onClick={runDFS}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Run DFS</span>
              </button>

              <button
                onClick={runDijkstra}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Route className="w-3.5 h-3.5" />
                <span>Dijkstra</span>
              </button>

              <button
                onClick={runCycleDetection}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Detect Cycle</span>
              </button>

              <button
                onClick={clearVisualHighlights}
                disabled={isProcessing}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs transition cursor-pointer"
              >
                Reset Visuals
              </button>
            </div>

          </div>

          {/* Interactive BFS Back / Next / Auto-Play Control Strip */}
          {bfsFrames.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-cyan-500/25 bg-cyan-950/20 px-3 py-2.5 rounded-xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-cyan-300 uppercase text-[11px] mr-1">
                  BFS Step Controls:
                </span>
                <button
                  type="button"
                  onClick={handleBfsPrev}
                  disabled={bfsCursor <= 0}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <SkipBack className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (bfsCursor >= bfsFrames.length - 1) {
                      setBfsCursor(0);
                      applyBfsFrame(bfsFrames, 0, true);
                    }
                    setBfsAutoPlay((p) => !p);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold inline-flex items-center gap-1 cursor-pointer"
                >
                  {bfsAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{bfsAutoPlay ? "Pause" : "Auto Play"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleBfsNext}
                  disabled={bfsCursor >= bfsFrames.length - 1}
                  className="px-3 py-1.5 rounded-xl bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/50 text-sky-100 disabled:opacity-40 font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  Next <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 flex-1 min-w-[180px] max-w-xs text-xs font-mono">
                <input
                  type="range"
                  min={0}
                  max={bfsFrames.length - 1}
                  value={bfsCursor}
                  onChange={(e) => {
                    setBfsAutoPlay(false);
                    const val = Number(e.target.value);
                    setBfsCursor(val);
                    applyBfsFrame(bfsFrames, val, false);
                  }}
                  className="flex-1 accent-cyan-400 cursor-pointer"
                />
                <span className="text-cyan-300 font-bold shrink-0">
                  Step {bfsCursor + 1} / {bfsFrames.length}
                </span>
              </div>
            </div>
          )}

          {/* View Mode Tabs: Canvas vs Adj List vs Adj Matrix */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-mono text-[11px]">View Mode:</span>
              <button
                onClick={() => setActiveTab("canvas")}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  activeTab === "canvas"
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
                }`}
              >
                Interactive Canvas
              </button>
              <button
                onClick={() => setActiveTab("adj_list")}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  activeTab === "adj_list"
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
                }`}
              >
                Adjacency List
              </button>
              <button
                onClick={() => setActiveTab("adj_matrix")}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  activeTab === "adj_matrix"
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
                }`}
              >
                Adjacency Matrix
              </button>
            </div>

            <div className="text-xs font-mono text-slate-400 hidden sm:flex items-center gap-3">
              <span>Vertices: <strong className="text-cyan-300">{nodes.length}</strong></span>
              <span>Edges: <strong className="text-purple-300">{edges.length}</strong></span>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* INTERACTIVE CANVAS / MULTI-VIEW SECTION */}
        {/* ================================================================== */}
        <section className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
          
          {/* Live Step Commentary Pill */}
          <div className="bg-gradient-to-r from-cyan-950/80 via-slate-950 to-indigo-950/80 border border-cyan-500/40 rounded-2xl p-3.5 font-mono text-xs sm:text-sm text-cyan-200 flex flex-wrap items-center gap-3 shadow-inner">
            <span className="text-lg">⚡</span>
            <div className="flex-1 min-w-[220px] space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400">
                  Live Graph Traversal State
                </span>
                {bfsFrames.length > 0 && (
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-200">
                    {bfsMeta.action}
                  </span>
                )}
                {bfsMeta.order?.length > 0 && (
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-[10px] font-bold text-emerald-300">
                    Output: {bfsMeta.order.join(" → ")}
                  </span>
                )}
              </div>
              <p className="leading-relaxed text-slate-100 font-semibold">{stepCommentary}</p>
            </div>
            {isProcessing && (
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-bold animate-pulse">
                TRAVERSING
              </span>
            )}
          </div>

          {/* TAB 1: VISUAL CANVAS */}
          {activeTab === "canvas" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-300">
                  <Move className="w-3.5 h-3.5" /> Drag nodes freely · Click a node to start an edge
                </span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" /> Unvisited</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Queue / Stack</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Exploring</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Visited</span>
                </div>
              </div>

              <div className="relative bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner h-[380px] sm:h-[420px]">
                <svg
                  ref={svgRef}
                  onMouseMove={handleMouseMoveCanvas}
                  onMouseUp={handleMouseUpCanvas}
                  className="w-full h-full select-none"
                >
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="22"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                    </marker>
                    <marker
                      id="arrowheadActive"
                      markerWidth="10"
                      markerHeight="7"
                      refX="22"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#38bdf8" />
                    </marker>
                    <marker
                      id="arrowheadShortest"
                      markerWidth="10"
                      markerHeight="7"
                      refX="22"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#fbbf24" />
                    </marker>
                    <marker
                      id="arrowheadCycle"
                      markerWidth="10"
                      markerHeight="7"
                      refX="22"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#f43f5e" />
                    </marker>
                  </defs>

                  {/* EDGES */}
                  {edges.map((e, idx) => {
                    const fromNode = nodes.find((n) => n.id === e.from);
                    const toNode = nodes.find((n) => n.id === e.to);
                    if (!fromNode || !toNode) return null;

                    const edgeKey = `${e.from}->${e.to}`;
                    const edgeKeyReverse = `${e.to}->${e.from}`;
                    const isChecking = checkingEdge === edgeKey || (!isDirected && checkingEdge === edgeKeyReverse);
                    const isTree = treeEdges.has(edgeKey) || (!isDirected && treeEdges.has(edgeKeyReverse));
                    const isRejected = rejectedEdges.has(edgeKey) || (!isDirected && rejectedEdges.has(edgeKeyReverse));
                    const isCycle = cycleEdges.has(edgeKey) || cycleEdges.has(edgeKeyReverse);
                    const isShortest = shortestPathEdges.has(edgeKey) || shortestPathEdges.has(edgeKeyReverse);
                    const isActive = activeEdges.has(edgeKey) || activeEdges.has(edgeKeyReverse);

                    let strokeColor = "#334155";
                    let strokeW = "2";
                    let dashArray = "none";
                    let markerId = "arrowhead";

                    if (isCycle) {
                      strokeColor = "#f43f5e";
                      strokeW = "3.5";
                      markerId = "arrowheadCycle";
                    } else if (isChecking) {
                      strokeColor = "#fbbf24";
                      strokeW = "4";
                      dashArray = "6,4";
                      markerId = "arrowheadShortest";
                    } else if (isShortest) {
                      strokeColor = "#fbbf24";
                      strokeW = "3.5";
                      markerId = "arrowheadShortest";
                    } else if (isTree) {
                      strokeColor = "#10b981";
                      strokeW = "3.5";
                      markerId = "arrowheadActive";
                    } else if (isRejected) {
                      strokeColor = "#475569";
                      strokeW = "1.8";
                      dashArray = "4,4";
                    } else if (isActive) {
                      strokeColor = "#38bdf8";
                      strokeW = "3";
                      dashArray = "4,4";
                      markerId = "arrowheadActive";
                    }

                    const midX = (fromNode.x + toNode.x) / 2;
                    const midY = (fromNode.y + toNode.y) / 2;

                    return (
                      <g key={idx}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke={strokeColor}
                          strokeWidth={strokeW}
                          strokeDasharray={dashArray}
                          strokeOpacity={isRejected && !isChecking ? 0.55 : 1}
                          markerEnd={isDirected ? `url(#${markerId})` : undefined}
                          className="transition-all duration-300"
                        />
                        {/* Edge weight badge if weighted */}
                        {e.weight !== undefined && (
                          <g transform={`translate(${midX}, ${midY})`}>
                            <rect
                              x="-10"
                              y="-8"
                              width="20"
                              height="16"
                              rx="4"
                              fill="#0f172a"
                              stroke={isShortest ? "#fbbf24" : "#475569"}
                              strokeWidth="1"
                            />
                            <text
                              textAnchor="middle"
                              dy="3.5"
                              fill={isShortest ? "#fde047" : "#94a3b8"}
                              fontSize="10"
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              {e.weight}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* VERTICES (NODES) */}
                  {nodes.map((n) => {
                    const isVisited = visitedNodes.has(n.id);
                    const isInQueue = inQueueNodes.has(n.id);
                    const isExploring = activeExploringNode === n.id;
                    const isStart = startVertex === n.id;
                    const isConnecting = selectedNodeForEdge === n.id;

                    let fillBg = "#1e293b";
                    let strokeBorder = "#475569";
                    let textCol = "#e2e8f0";

                    if (isExploring) {
                      fillBg = "#78350f";
                      strokeBorder = "#f59e0b";
                      textCol = "#fef3c7";
                    } else if (isInQueue) {
                      fillBg = "#083344";
                      strokeBorder = "#06b6d4";
                      textCol = "#cffafe";
                    } else if (isVisited) {
                      fillBg = "#064e3b";
                      strokeBorder = "#10b981";
                      textCol = "#d1fae5";
                    }

                    if (isConnecting) {
                      strokeBorder = "#f43f5e";
                    }

                    const distVal = dijkstraDistances[n.id];
                    const bfsLvl = bfsMeta.levels[n.id];

                    return (
                      <g
                        key={n.id}
                        transform={`translate(${n.x}, ${n.y})`}
                        onMouseDown={(e) => handleMouseDownNode(e, n.id)}
                        onClick={() => handleClickNode(n.id)}
                        className="cursor-grab active:cursor-grabbing"
                      >
                        {/* Start node indicator ring */}
                        {isStart && (
                          <circle
                            r="28"
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1.5"
                            strokeDasharray="3,3"
                            className="animate-spin"
                            style={{ animationDuration: "8s" }}
                          />
                        )}

                        {/* Node circle */}
                        <circle
                          r="20"
                          fill={fillBg}
                          stroke={strokeBorder}
                          strokeWidth={isExploring || isVisited || isInQueue ? "3" : "2"}
                          className="transition-colors duration-300 drop-shadow-lg"
                        />

                        {/* Node Label */}
                        <text
                          textAnchor="middle"
                          dy="5"
                          fill={textCol}
                          fontSize="13"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                          className="select-none pointer-events-none"
                        >
                          {n.label}
                        </text>

                        {/* BFS Level badge (L=0, L=1, L=2...) */}
                        {distVal === undefined && bfsLvl !== undefined && (
                          <g transform="translate(0, -28)">
                            <rect
                              x="-16"
                              y="-8"
                              width="32"
                              height="15"
                              rx="4"
                              fill="#0f172a"
                              stroke={isExploring ? "#fbbf24" : isInQueue ? "#22d3ee" : "#10b981"}
                              strokeWidth="1.2"
                            />
                            <text
                              textAnchor="middle"
                              dy="3"
                              fill="#e2e8f0"
                              fontSize="9"
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              L={bfsLvl}
                            </text>
                          </g>
                        )}

                        {/* Dijkstra distance badge above node */}
                        {distVal !== undefined && (
                          <g transform="translate(0, -26)">
                            <rect
                              x="-18"
                              y="-8"
                              width="36"
                              height="14"
                              rx="3"
                              fill="#0f172a"
                              stroke="#fbbf24"
                              strokeWidth="1"
                            />
                            <text
                              textAnchor="middle"
                              dy="3"
                              fill="#fde047"
                              fontSize="9"
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              {distVal === Infinity ? "∞" : distVal}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          )}

          {/* TAB 2: ADJACENCY LIST */}
          {activeTab === "adj_list" && (
            <div className="bg-slate-950 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="text-xs font-mono text-cyan-300 font-bold flex items-center gap-2">
                <ListFilter className="w-4 h-4" />
                <span>Adjacency List Representation (Memory: O(V + E))</span>
              </div>
              <div className="space-y-2">
                {nodes.map((n) => {
                  const adjMap = getAdjacencyMap();
                  const neighbors = adjMap[n.id] || [];
                  return (
                    <div
                      key={n.id}
                      className="flex items-center gap-2 p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono"
                    >
                      <span className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center font-bold text-cyan-300">
                        {n.label}
                      </span>
                      <span className="text-slate-500 font-bold">➔</span>
                      {neighbors.length === 0 ? (
                        <span className="text-rose-400">NULL (no outgoing edges)</span>
                      ) : (
                        neighbors.map((nb, i) => (
                          <React.Fragment key={i}>
                            <span className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-slate-200">
                              {nb.to} {nb.weight > 1 ? `(w=${nb.weight})` : ""}
                            </span>
                            {i < neighbors.length - 1 && <span className="text-slate-600">➔</span>}
                          </React.Fragment>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ADJACENCY MATRIX */}
          {activeTab === "adj_matrix" && (
            <div className="bg-slate-950 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-3 overflow-x-auto">
              <div className="text-xs font-mono text-cyan-300 font-bold flex items-center gap-2">
                <Table className="w-4 h-4" />
                <span>Adjacency Matrix (Memory: O(V²))</span>
              </div>
              <table className="min-w-full text-xs font-mono text-center border-collapse">
                <thead>
                  <tr>
                    <th className="p-2 border border-slate-800 text-slate-500">v \\ u</th>
                    {nodes.map((n) => (
                      <th key={n.id} className="p-2 border border-slate-800 text-cyan-300 font-bold">
                        {n.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nodes.map((rowNode) => (
                    <tr key={rowNode.id}>
                      <td className="p-2 border border-slate-800 text-cyan-300 font-bold bg-slate-900/60">
                        {rowNode.label}
                      </td>
                      {nodes.map((colNode) => {
                        const edge = edges.find(
                          (e) =>
                            (e.from === rowNode.id && e.to === colNode.id) ||
                            (!isDirected && e.from === colNode.id && e.to === rowNode.id)
                        );
                        return (
                          <td
                            key={colNode.id}
                            className={`p-2 border border-slate-800 ${
                              edge ? "bg-cyan-950/40 text-cyan-300 font-bold" : "text-slate-600"
                            }`}
                          >
                            {edge ? edge.weight || 1 : 0}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* ================================================================== */}
        {/* LOWER SPLIT: ACTIVE QUEUE/STACK & EXECUTION TRACE TERMINAL */}
        {/* ================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Active Data Structure Visualizer (Queue / Call Stack / PQ) + BFS Algorithm/State Table */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Active {structureType}</span>
              </span>
              <span className="font-mono text-cyan-400 text-[10px] font-bold">
                {queueOrStackDisplay.length} waiting
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 min-h-[84px] flex items-center justify-center overflow-x-auto">
              {queueOrStackDisplay.length === 0 ? (
                <span className="text-slate-500 font-mono text-xs">Queue / Stack is currently empty</span>
              ) : (
                <div className="flex items-center gap-1.5 min-w-max">
                  <div className="px-2 py-1 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold">
                    ◀ DEQUEUE (FRONT)
                  </div>
                  {queueOrStackDisplay.map((item, idx) => {
                    const isFront = idx === 0;
                    const isNewlyAdded = bfsMeta.highlightQueueItem === item;
                    const lvl = bfsMeta.levels[item];
                    return (
                      <div
                        key={`${item}-${idx}`}
                        className={`px-2.5 py-1.5 rounded-lg border font-mono text-center min-w-[46px] transition ${
                          isNewlyAdded
                            ? "bg-cyan-500/25 border-cyan-400 text-white shadow"
                            : isFront
                            ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                            : "bg-slate-900 border-slate-700 text-slate-200"
                        }`}
                      >
                        <div className="text-xs font-extrabold">{item}</div>
                        {lvl !== undefined && <div className="text-[9px] text-slate-400">L={lvl}</div>}
                      </div>
                    );
                  })}
                  <div className="px-2 py-1 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold">
                    (REAR) ENQUEUE ◀
                  </div>
                </div>
              )}
            </div>

            {/* Live BFS Line-by-Line Logic + Vertex Discovery Table */}
            {bfsFrames.length > 0 ? (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-[11px] space-y-1">
                  {[
                    { line: 2, code: "visited[start] = true; enqueue(Q, start);" },
                    { line: 4, code: "u = dequeue(Q); print(u);" },
                    { line: 6, code: "for each neighbor v of u: if (visited[v]) skip;" },
                    { line: 7, code: "else { visited[v] = true; L[v] = L[u]+1; enqueue(Q, v); }" },
                    { line: 8, code: "Queue empty -> BFS shortest-hop tree complete!" },
                  ].map((r) => (
                    <div
                      key={r.line}
                      className={`px-2 py-1 rounded ${
                        bfsMeta.activeCodeLine === r.line
                          ? "bg-cyan-500/20 border-l-2 border-cyan-400 text-cyan-200 font-bold"
                          : "text-slate-500"
                      }`}
                    >
                      {r.code}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 overflow-x-auto">
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-bold mb-1.5">
                    BFS Discovery Table (Level = Shortest Hops from {startVertex})
                  </div>
                  <table className="w-full text-[11px] font-mono text-center border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-1">Vertex</th>
                        <th className="py-1">Visited</th>
                        <th className="py-1">Level</th>
                        <th className="py-1">Parent</th>
                      </tr>
                    </thead>
                    <tbody>
                      {nodes.map((n) => {
                        const vis = visitedNodes.has(n.id);
                        return (
                          <tr key={n.id} className="border-b border-slate-900">
                            <td className="py-1 font-bold text-white">{n.label}</td>
                            <td className={vis ? "text-emerald-400 font-bold" : "text-slate-600"}>{vis ? "YES" : "NO"}</td>
                            <td className="text-sky-300">{bfsMeta.levels[n.id] ?? "—"}</td>
                            <td className="text-amber-300">{bfsMeta.parents[n.id] ?? "—"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                💡 <strong>BFS vs DFS Rule:</strong> Click <strong>Step BFS</strong> above to see every Level badge (<code>L=0, L=1, L=2</code>), discovery tree edges (green), skipped edges (dashed), active Queue Front/Rear, and live Vertex Table!
              </div>
            )}
          </div>

          {/* Live C Pointer Execution Trace Console (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Terminal className="w-4 h-4" /> Live Graph Execution Trace Console
              </span>
              <button
                onClick={() => setExecutionLogs([])}
                className="text-[10px] text-slate-500 hover:text-slate-300 transition cursor-pointer"
              >
                Clear Log
              </button>
            </div>

            <div className="h-44 overflow-y-auto space-y-1 font-mono text-xs text-slate-300 p-2.5 bg-slate-900/60 rounded-xl border border-slate-800">
              {executionLogs.map((log, i) => (
                <div key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-500 text-[10px]">[{log.time}]</span>
                  <span className="text-cyan-300 select-none">&gt;</span>
                  <span className="text-slate-200">{log.text}</span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
