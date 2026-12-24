// ============================================================================
// LinkedListVisualizer.jsx - Expert-Grade Singly Linked List Interactive Studio
// Features:
// - Silky-Smooth Animated Traversal Engine (Speed Controls: 0.5x, 1x, 2x, Step Mode)
// - Step-by-Step Visual Pointer Tracking: HEAD, TAIL, curr, prev, next, slow 🐢, fast 🐇
// - Animated In-Place Reversal (3 Pointers step-by-step with real-time arrow flip)
// - Animated Middle Node Finder (Tortoise & Hare two-pointer race)
// - Animated Search Scan (node-by-node scanner with hit/miss effects)
// - Animated Insert & Delete (smooth spring layout transitions & bypass logic)
// - Optional, Collapsible Expert Algorithm & Deep Explanation Studio (C Code, Invariants, Complexities, Pitfalls)
// - Live C Pointer Execution Trace Console
// - 64-Bit Memory Architecture Inspector
// ============================================================================

import React, { useState, useCallback, memo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  BookOpen,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  Search,
  Plus,
  ArrowRight,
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
  ChevronDown,
  ChevronUp,
  FastForward,
  Sliders,
  Square
} from "lucide-react";

// Realistic non-contiguous 64-bit-style 16-byte aligned Heap Address Allocator
const HEAP_INITIAL_ADDRESSES = ["0x7a4120", "0x7a4890", "0x7a43d0", "0x7a4c60"];

const createScatteredHeapAddress = (usedAddresses = new Set()) => {
  for (let attempt = 0; attempt < 64; attempt++) {
    // Scatter across 0x7a4000..0x7a6ff0 aligned cleanly to 16-byte (0x10) boundaries
    const pageOffset = Math.floor(Math.random() * 0x300) * 0x10;
    const candidate = `0x${(0x7a4000 + pageOffset).toString(16)}`;
    if (!usedAddresses.has(candidate)) {
      return candidate;
    }
  }
  let fallback = 0x7a7000;
  while (usedAddresses.has(`0x${fallback.toString(16)}`)) {
    fallback += 0x20;
  }
  return `0x${fallback.toString(16)}`;
};

// ============================================================================
// EXPERT ALGORITHM REPOSITORY
// ============================================================================
const ALGORITHMS = {
  insert_head: {
    id: "insert_head",
    title: "Insert at Head (Prepend)",
    badge: "O(1) Constant Time",
    category: "Insertion",
    summary: "Adds a new node at the very beginning of the list, making it the new head.",
    steps: [
      "Allocate memory on the heap for the new node: Node* newNode = malloc(sizeof(Node));",
      "Set the node's payload: newNode->data = val;",
      "Point the new node's next pointer to the current head: newNode->next = head;",
      "Update the head pointer to point to the new node: head = newNode;",
      "Return the updated head pointer (takes O(1) time, no traversal required)."
    ],
    cCode: `// Insert a new node at the beginning of the list
// Time: O(1) | Space: O(1)
Node* insertAtHead(Node *head, int val) {
    // 1. Allocate node on heap
    Node *newNode = (Node *)malloc(sizeof(Node));
    if (newNode == NULL) {
        fprintf(stderr, "Heap allocation failed!\\n");
        exit(EXIT_FAILURE);
    }
    
    // 2. Initialize data and link to current head
    newNode->data = val;
    newNode->next = head;
    
    // 3. New node is now the head of the list
    head = newNode;
    return head;
}`,
    timeComplexity: {
      best: "O(1)",
      worst: "O(1)",
      average: "O(1)",
      auxSpace: "O(1)"
    },
    invariant: "At completion, head points to newNode, and head->next points to the previous head (or NULL).",
    pitfall: "Forgetting to check if malloc() returned NULL, or failing to return the updated head to the caller function."
  },

  insert_tail: {
    id: "insert_tail",
    title: "Insert at Tail (Append)",
    badge: "O(N) Traversal / O(1) with Tail",
    category: "Insertion",
    summary: "Walks to the final node in the chain and links its next pointer to the new node.",
    steps: [
      "Allocate memory for newNode, assign newNode->data = val, and set newNode->next = NULL.",
      "Check if head is NULL (empty list). If so, head = newNode and return.",
      "Otherwise, create a temporary pointer: Node* curr = head;",
      "Traverse while curr->next != NULL to land on the exact last node.",
      "Link the last node to the new node: curr->next = newNode;"
    ],
    cCode: `// Insert a new node at the end of the list
// Time: O(N) | Space: O(1)
Node* insertAtTail(Node *head, int val) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = val;
    newNode->next = NULL; // Tail must always terminate with NULL
    
    // Edge Case: Empty List
    if (head == NULL) {
        return newNode;
    }
    
    // Traverse to the last node
    Node *curr = head;
    while (curr->next != NULL) {
        curr = curr->next;
    }
    
    // Attach new node to the tail
    curr->next = newNode;
    return head;
}`,
    timeComplexity: {
      best: "O(1) (when list is empty)",
      worst: "O(N) (must traverse all N nodes)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "The previous tail node now points to newNode, and newNode->next is NULL.",
    pitfall: "Writing while (curr != NULL) instead of while (curr->next != NULL). This causes curr to become NULL, resulting in a fatal SIGSEGV crash when writing curr->next = newNode!"
  },

  insert_index: {
    id: "insert_index",
    title: "Insert at Arbitrary Index",
    badge: "O(N) Traversal",
    category: "Insertion",
    summary: "Inserts a new node at any zero-based position in the list.",
    steps: [
      "If index == 0, delegate immediately to insertAtHead().",
      "Traverse with prev = head for (index - 1) steps to reach the node just before the insertion spot.",
      "If prev is NULL before finishing steps, the requested index is out of bounds.",
      "Allocate newNode and set newNode->data = val.",
      "CRITICAL ORDER: Point newNode->next = prev->next FIRST!",
      "Then point prev->next = newNode."
    ],
    cCode: `// Insert node at specific 0-based index
// Time: O(N) | Space: O(1)
Node* insertAtIndex(Node *head, int index, int val) {
    if (index < 0) return head;
    if (index == 0) return insertAtHead(head, val);
    
    Node *prev = head;
    for (int i = 0; prev != NULL && i < index - 1; i++) {
        prev = prev->next;
    }
    
    if (prev == NULL) {
        printf("Index out of bounds!\\n");
        return head;
    }
    
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = val;
    
    // MUST execute in this exact order:
    newNode->next = prev->next; // 1. Link new node to subsequent chain
    prev->next = newNode;       // 2. Link previous node to new node
    
    return head;
}`,
    timeComplexity: {
      best: "O(1) (index = 0)",
      worst: "O(N) (index = N)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Node at (index - 1) points to newNode, and newNode points to the old node at index.",
    pitfall: "THE FATAL ORDER-OF-ASSIGNMENT TRAP! If you write prev->next = newNode before newNode->next = prev->next, you permanently orphan and leak the entire rest of the list in memory!"
  },

  delete_value: {
    id: "delete_value",
    title: "Delete by Value / Key",
    badge: "O(N) Search & Relink",
    category: "Deletion",
    summary: "Finds the first node matching a target value, unlinks it, and frees its heap memory.",
    steps: [
      "If head == NULL, list is empty; return NULL.",
      "If head->data == target, save temp = head, update head = head->next, free(temp), and return head.",
      "Traverse with curr = head while curr->next != NULL and curr->next->data != target.",
      "If curr->next == NULL, target was not found in the list.",
      "Save target pointer: Node *targetNode = curr->next;",
      "Relink: curr->next = targetNode->next; (bypasses the target node)",
      "Free memory: free(targetNode); to prevent heap memory leaks."
    ],
    cCode: `// Delete first occurrence of target value
// Time: O(N) | Space: O(1)
Node* deleteByValue(Node *head, int target) {
    if (head == NULL) return NULL;
    
    // Edge Case: Target is at Head
    if (head->data == target) {
        Node *temp = head;
        head = head->next;
        free(temp); // Always free removed heap memory!
        return head;
    }
    
    Node *curr = head;
    while (curr->next != NULL && curr->next->data != target) {
        curr = curr->next;
    }
    
    if (curr->next != NULL) {
        Node *targetNode = curr->next;
        curr->next = targetNode->next; // Bypass
        free(targetNode);              // Free
    }
    
    return head;
}`,
    timeComplexity: {
      best: "O(1) (target is at head)",
      worst: "O(N) (target is at tail or absent)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "The node containing target is removed from the chain and its heap block is freed.",
    pitfall: "Calling free(targetNode) BEFORE relinking curr->next = targetNode->next (Use-After-Free bug: reading freed memory)."
  },

  reverse: {
    id: "reverse",
    title: "Reverse Linked List In-Place",
    badge: "O(N) Time · O(1) Space (3 Pointers)",
    category: "Transformation",
    summary: "Reverses the direction of all pointers in the list using the classic 3-pointer technique.",
    steps: [
      "Initialize 3 pointers: prev = NULL, curr = head, next = NULL.",
      "Enter a loop while curr != NULL:",
      "  a. Store next node: next = curr->next;",
      "  b. Reverse current link: curr->next = prev;",
      "  c. Advance prev to current: prev = curr;",
      "  d. Advance curr to next: curr = next;",
      "When curr hits NULL, update head = prev (the old tail is now the new head!)."
    ],
    cCode: `// Reverse linked list in-place (3-pointer method)
// Time: O(N) | Space: O(1) Auxiliary
Node* reverseList(Node *head) {
    Node *prev = NULL;
    Node *curr = head;
    Node *next = NULL;
    
    while (curr != NULL) {
        next = curr->next; // 1. Save next node
        curr->next = prev; // 2. Reverse link direction
        prev = curr;       // 3. Step prev forward
        curr = next;       // 4. Step curr forward
    }
    
    head = prev; // New head is the last non-null node
    return head;
}`,
    timeComplexity: {
      best: "O(N)",
      worst: "O(N)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Sublist ending at prev is fully reversed; curr points to remaining unprocessed chain.",
    pitfall: "Losing the next pointer by writing curr->next = prev before saving next = curr->next."
  },

  middle: {
    id: "middle",
    title: "Find Middle Node (Tortoise & Hare)",
    badge: "O(N) Single-Pass · O(1) Space",
    category: "Two-Pointer",
    summary: "Finds the center node in a single traversal using Slow (1x) and Fast (2x) pointers.",
    steps: [
      "Initialize both pointers at head: slow = head, fast = head;",
      "While fast != NULL and fast->next != NULL:",
      "  a. Advance slow by 1 step: slow = slow->next;",
      "  b. Advance fast by 2 steps: fast = fast->next->next;",
      "When fast reaches the end, slow is standing on the EXACT middle node!",
      "Odd length (e.g. 5 nodes): slow lands on node 3.",
      "Even length (e.g. 6 nodes): slow lands on node 4 (the second middle node)."
    ],
    cCode: `// Find middle node in a single pass (Tortoise & Hare)
// Time: O(N) | Space: O(1)
Node* findMiddle(Node *head) {
    if (head == NULL) return NULL;
    
    Node *slow = head;
    Node *fast = head;
    
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;       // 1 step
        fast = fast->next->next; // 2 steps
    }
    
    return slow; // Middle node
}`,
    timeComplexity: {
      best: "O(1) (empty or 1 node)",
      worst: "O(N/2) = O(N) comparisons",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Fast pointer distance is always 2x the distance traveled by the slow pointer.",
    pitfall: "Omitting fast != NULL in the loop condition, causing fast->next to segfault on even-sized lists."
  },

  search: {
    id: "search",
    title: "Linear Search Element",
    badge: "O(N) Sequential Scan",
    category: "Query",
    summary: "Sequentially inspects each node's data until target is found or NULL is reached.",
    steps: [
      "Initialize curr = head and index = 0.",
      "While curr != NULL:",
      "  If curr->data == target, return index (found!).",
      "  curr = curr->next; index++;",
      "If loop finishes without a match, return -1 (not present)."
    ],
    cCode: `// Search for target value, return index or -1
// Time: O(N) | Space: O(1)
int search(Node *head, int target) {
    Node *curr = head;
    int index = 0;
    
    while (curr != NULL) {
        if (curr->data == target) {
            return index; // Found at index
        }
        curr = curr->next;
        index++;
    }
    
    return -1; // Not found
}`,
    timeComplexity: {
      best: "O(1) (found at head)",
      worst: "O(N) (at tail or not in list)",
      average: "O(N/2) = O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Nodes prior to curr have already been verified to NOT contain the target value.",
    pitfall: "Linked lists lack random access (O(1) indexing); binary search cannot be applied directly even if sorted."
  }
};

// ============================================================================
// MEMOIZED NODE COMPONENT (With visual pointers, index labels, and animations)
// ============================================================================
const VisualNode = memo(
  ({
    id,
    value,
    index,
    totalNodes,
    nodeAddress,
    nextAddress,
    onDelete,
    onSelect,
    isSelected,
    isHighlighted,
    activePointers, // Array of strings e.g. ["HEAD", "curr", "slow"]
    isTarget,
    isScanning,
    isReversedLink
  }) => {
    const isHead = index === 0;
    const isTail = index === totalNodes - 1;

    return (
      <motion.div
        layout
        initial={{ scale: 0.6, opacity: 0, y: -25 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: 25 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        onClick={onSelect}
        title="Click to inspect this node in C struct inspector"
        className="relative group flex-shrink-0 flex flex-col items-center select-none cursor-pointer"
        style={{ width: "135px" }}
      >
        {/* Floating Active Pointer Badges (HEAD, TAIL, curr, prev, next, slow, fast) */}
        <div className="h-8 flex items-center justify-center gap-1 mb-1">
          <AnimatePresence>
            {activePointers.map((ptr) => {
              let badgeStyle = "bg-sky-500/20 border-sky-400 text-sky-300 shadow-sky-500/20";
              if (ptr === "HEAD") badgeStyle = "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-emerald-500/20";
              if (ptr === "TAIL") badgeStyle = "bg-purple-500/20 border-purple-400 text-purple-300 shadow-purple-500/20";
              if (ptr.includes("curr")) badgeStyle = "bg-amber-500/30 border-amber-400 text-amber-200 ring-2 ring-amber-400/50 shadow-amber-500/30 animate-pulse";
              if (ptr.includes("prev")) badgeStyle = "bg-rose-500/20 border-rose-400 text-rose-300";
              if (ptr.includes("next")) badgeStyle = "bg-indigo-500/20 border-indigo-400 text-indigo-300";
              if (ptr.includes("slow")) badgeStyle = "bg-emerald-500/30 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/50 shadow-emerald-500/30";
              if (ptr.includes("fast")) badgeStyle = "bg-cyan-500/30 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/50 shadow-cyan-500/30 animate-bounce";

              return (
                <motion.span
                  key={ptr}
                  initial={{ scale: 0.5, opacity: 0, y: -5 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border shadow-sm ${badgeStyle}`}
                >
                  {ptr}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Node Address & Index Header */}
        <div className="flex items-center justify-between w-full px-1 mb-1 text-[10px] font-mono text-slate-400">
          <span className="text-slate-500">[{index}]</span>
          <span className="bg-slate-900 border border-slate-800 px-1 rounded text-cyan-400/90">
            {nodeAddress}
          </span>
        </div>

        {/* Node Container Box */}
        <motion.div
          animate={{
            scale: isTarget ? 1.06 : isScanning ? 1.04 : 1,
            y: isTarget ? -4 : 0
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={`w-full bg-gradient-to-br from-slate-900 via-slate-850 to-slate-950 border-2 rounded-xl shadow-xl overflow-hidden transition-colors duration-300 ${
              isTarget
              ? "border-emerald-400 shadow-emerald-400/50 ring-4 ring-emerald-400/30"
              : isScanning
              ? "border-amber-400 shadow-amber-400/50 ring-2 ring-amber-400/30"
              : isSelected
              ? "border-cyan-400 shadow-cyan-400/40 ring-2 ring-cyan-400/60"
              : isHighlighted
              ? "border-amber-400 shadow-amber-400/50 ring-2 ring-amber-400"
              : isHead
              ? "border-emerald-500/70"
              : isTail
              ? "border-purple-500/70"
              : "border-slate-700 hover:border-slate-500"
          }`}
        >
          {/* Data Compartment */}
          <div className="border-b border-slate-800 p-2 text-center bg-slate-950/40 relative overflow-hidden">
            {isScanning && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent pointer-events-none"
              />
            )}
            <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Data (int)</div>
            <div className="text-lg font-black text-white tracking-tight">{value}</div>
          </div>

          {/* Next Pointer Compartment */}
          <div className="p-1.5 text-center bg-slate-900/60">
            <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Next (Node*)</div>
            <div
              className={`font-mono text-[10px] font-semibold truncate transition-colors duration-300 ${
                isReversedLink
                  ? "text-purple-300 font-bold"
                  : nextAddress === "NULL"
                  ? "text-rose-400"
                  : "text-cyan-300"
              }`}
            >
              {nextAddress}
            </div>
          </div>
        </motion.div>

        {/* Delete Quick Button on Hover */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(index);
          }}
          title={`Delete node at index ${index}`}
          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-xs font-bold shadow-md hover:bg-rose-600 cursor-pointer"
        >
          ×
        </button>
      </motion.div>
    );
  }
);
VisualNode.displayName = "VisualNode";

// ============================================================================
// ANIMATED SVG CONNECTION ARROW COMPONENT
// ============================================================================
const AnimatedArrow = memo(({ isActive, isReversed }) => {
  return (
    <div className="flex-shrink-0 flex items-center justify-center px-1.5 py-4">
      <svg
        width="36"
        height="24"
        viewBox="0 0 36 24"
        className={`transition-all duration-300 ${
          isReversed ? "rotate-180" : ""
        }`}
      >
        <defs>
          <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="arrowActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>

        {/* Arrow Line */}
        <line
          x1="2"
          y1="12"
          x2="28"
          y2="12"
          stroke={isActive ? "url(#arrowActiveGrad)" : "url(#arrowGrad)"}
          strokeWidth={isActive ? "3" : "2"}
          strokeDasharray={isActive ? "4,4" : "none"}
          className={isActive ? "animate-pulse" : ""}
        />

        {/* Arrow Head */}
        <polygon
          points="26,6 35,12 26,18"
          fill={isActive ? "#10b981" : "#38bdf8"}
          className="transition-colors duration-300"
        />
      </svg>
    </div>
  );
});
AnimatedArrow.displayName = "AnimatedArrow";

// ============================================================================
// MAIN VISUALIZER COMPONENT
// ============================================================================
export default function LinkedListVisualizer() {
  // State: Initial list with persistent non-contiguous heap memory addresses
  const [nodes, setNodes] = useState([
    { id: "n0", value: 10, address: HEAP_INITIAL_ADDRESSES[0] },
    { id: "n1", value: 20, address: HEAP_INITIAL_ADDRESSES[1] },
    { id: "n2", value: 30, address: HEAP_INITIAL_ADDRESSES[2] },
    { id: "n3", value: 40, address: HEAP_INITIAL_ADDRESSES[3] }
  ]);
  const [freedAddresses, setFreedAddresses] = useState([]);
  const [reuseFreeBlocks, setReuseFreeBlocks] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState("n0");
  const [showNodeStructPanel, setShowNodeStructPanel] = useState(true);
  const [structCopied, setStructCopied] = useState(false);

  const allocateNodeAddress = useCallback(
    (currentNodes) => {
      const used = new Set(currentNodes.map((n) => n.address));
      if (reuseFreeBlocks && freedAddresses.length > 0) {
        // LIFO tcache reuse like modern glibc malloc()
        const reused = freedAddresses[freedAddresses.length - 1];
        setFreedAddresses((prev) => prev.slice(0, -1));
        if (!used.has(reused)) {
          return { address: reused, reused: true };
        }
      }
      return { address: createScatteredHeapAddress(used), reused: false };
    },
    [reuseFreeBlocks, freedAddresses]
  );

  // Form Inputs
  const [inputValue, setInputValue] = useState("");
  const [insertIndex, setInsertIndex] = useState("");
  const [deleteValue, setDeleteValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  // Expert Mode & Animation States
  const [showAlgorithmStudio, setShowAlgorithmStudio] = useState(false);
  const [selectedAlgoKey, setSelectedAlgoKey] = useState("insert_head");
  const [algoSubTab, setAlgoSubTab] = useState("c_code"); // "c_code" | "steps" | "complexity" | "pitfalls"
  const [isCopied, setIsCopied] = useState(false);

  // Animation Engine States
  const [animationSpeed, setAnimationSpeed] = useState(450); // ms per step: 800 (slow), 450 (normal), 200 (fast)
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const isCancelledRef = useRef(false);

  // Active Pointer Map: { [nodeIndex]: ["curr 📍", "prev ◀", ...] }
  const [pointerMap, setPointerMap] = useState({});
  const [scanningIndex, setScanningIndex] = useState(null);
  const [targetIndex, setTargetIndex] = useState(null);
  const [activeArrowIndex, setActiveArrowIndex] = useState(null);
  const [reversedNodeIndices, setReversedNodeIndices] = useState([]);

  // Live Step Commentary
  const [stepCommentary, setStepCommentary] = useState(
    "Interactive studio ready. Add, delete, reverse, or search nodes with smooth animations."
  );

  // Execution Trace Terminal logs
  const [executionLogs, setExecutionLogs] = useState([
    { time: "00:00", text: "Linked List Visualizer initialized with 4 non-contiguous Heap blocks." },
    { time: "00:00", text: `Head = ${HEAP_INITIAL_ADDRESSES[0]} | Tail = ${HEAP_INITIAL_ADDRESSES[3]} (next -> NULL).` }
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

  // Reset pointers and animation flags
  const clearPointers = () => {
    setPointerMap({});
    setScanningIndex(null);
    setTargetIndex(null);
    setActiveArrowIndex(null);
    setReversedNodeIndices([]);
  };

  const handleStopAnimation = () => {
    isCancelledRef.current = true;
    setIsProcessing(false);
    setIsPaused(false);
    isPausedRef.current = false;
    clearPointers();
    setStepCommentary("Animation stopped. State preserved.");
    addLog("[Execution] Animation cancelled by user.");
  };

  // ==========================================================================
  // ANIMATED OPERATION 1: INSERT AT HEAD (Prepend)
  // ==========================================================================
  const handleAddAtHead = async () => {
    if (!inputValue.trim()) {
      setError("Please enter a value to insert.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const val = inputValue.trim();
    const newId = `node_${Date.now()}`;
    const { address: newAddr, reused } = allocateNodeAddress(nodes);
    const oldHeadAddr = nodes[0]?.address ?? "NULL";

    setStepCommentary(`[Insert at Head] Step 1: Allocating new node on Heap with data = ${val} at ${newAddr}...`);
    addLog(
      `[insertAtHead] malloc(sizeof(Node)) -> ${newAddr}${reused ? " (reused freed block!)" : " (non-contiguous heap block)"} data=${val}.`
    );
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Head] Step 2: Pointing newNode->next to current Head (${oldHeadAddr})...`);
    addLog(`[insertAtHead] newNode->next = head (${oldHeadAddr}).`);
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    // Prepend node smoothly preserving every existing node's real heap address
    setNodes((prev) => [{ id: newId, value: val, address: newAddr }, ...prev]);
    setInputValue("");
    setTargetIndex(0);

    setStepCommentary(`[Insert at Head] Step 3: Head updated to ${newAddr}! All existing node addresses remain unchanged.`);
    addLog(`[insertAtHead] head = newNode (New Head at ${newAddr}).`);
    await sleep(animationSpeed);

    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 2: INSERT AT TAIL (Append with traversal)
  // ==========================================================================
  const handleAddAtTail = async () => {
    if (!inputValue.trim()) {
      setError("Please enter a value to append.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const val = inputValue.trim();
    const newId = `node_${Date.now()}`;
    const { address: newAddr, reused } = allocateNodeAddress(nodes);

    if (nodes.length === 0) {
      setStepCommentary(`[Insert at Tail] List empty; allocating Head at ${newAddr}...`);
      addLog(`[insertAtTail] malloc -> ${newAddr}. Head = ${newAddr}.`);
      setNodes([{ id: newId, value: val, address: newAddr }]);
      setInputValue("");
      setIsProcessing(false);
      return;
    }

    // Step-by-step traversal to tail
    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr 📍"] });
      setScanningIndex(i);
      setActiveArrowIndex(i);
      setStepCommentary(`[Insert at Tail] Traversing: curr is at Node [${i}] (${nodes[i].address}, val=${nodes[i].value})...`);
      addLog(`[insertAtTail] curr = curr->next (now at [${i}] addr=${nodes[i].address}).`);
      await sleep(animationSpeed);
    }

    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Tail] Linking ${nodes[nodes.length - 1].address}->next = ${newAddr}${reused ? " (reused free block)" : ""}...`);
    addLog(`[insertAtTail] malloc -> ${newAddr}. Reached tail (${nodes[nodes.length - 1].address}); linking next = ${newAddr}.`);
    await sleep(animationSpeed);

    setNodes((prev) => [...prev, { id: newId, value: val, address: newAddr }]);
    setInputValue("");
    setTargetIndex(nodes.length);
    setPointerMap({ [nodes.length]: ["NEW TAIL"] });

    await sleep(animationSpeed);
    clearPointers();
    setIsProcessing(false);
    setStepCommentary(`Node [${val}] successfully appended to tail!`);
  };

  // ==========================================================================
  // ANIMATED OPERATION 3: INSERT AT ARBITRARY INDEX
  // ==========================================================================
  const handleInsertAtIndex = async () => {
    if (!inputValue.trim()) {
      setError("Please enter a value to insert.");
      return;
    }
    const idx = parseInt(insertIndex, 10);
    if (isNaN(idx) || idx < 0 || idx > nodes.length) {
      setError(`Index must be an integer between 0 and ${nodes.length}.`);
      return;
    }
    if (isProcessing) return;

    if (idx === 0) {
      await handleAddAtHead();
      setInsertIndex("");
      return;
    }

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const val = inputValue.trim();
    const newId = `node_${Date.now()}`;
    const { address: newAddr, reused } = allocateNodeAddress(nodes);
    const nextNodeAddr = idx < nodes.length ? nodes[idx].address : "NULL";

    // Step-by-step traversal to index - 1
    for (let i = 0; i < idx; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["prev 📍"] });
      setScanningIndex(i);
      setStepCommentary(`[Insert at Index ${idx}] Walking prev: currently at ${nodes[i].address} (Node [${i}])...`);
      addLog(`[insertAtIndex] prev = prev->next (at ${nodes[i].address}).`);
      await sleep(animationSpeed);
    }

    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Index ${idx}] CRITICAL: Allocated ${newAddr}${reused ? " (reused)" : ""}; setting newNode->next = ${nextNodeAddr} FIRST!`);
    addLog(`[insertAtIndex] malloc -> ${newAddr}. Setting newNode->next = prev->next (${nextNodeAddr}).`);
    await sleep(animationSpeed);

    setStepCommentary(`[Insert at Index ${idx}] Setting ${nodes[idx - 1].address}->next = ${newAddr}. Relinking complete!`);
    addLog(`[insertAtIndex] prev->next = ${newAddr}. Existing addresses unchanged.`);

    setNodes((prev) => {
      const nextList = [...prev];
      nextList.splice(idx, 0, { id: newId, value: val, address: newAddr });
      return nextList;
    });

    setInputValue("");
    setInsertIndex("");
    setTargetIndex(idx);
    setPointerMap({ [idx]: ["NEW NODE"] });

    await sleep(animationSpeed);
    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 4: DELETE BY VALUE (Scan & Bypass)
  // ==========================================================================
  const handleDeleteByValue = async () => {
    if (!deleteValue.trim()) return;
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const targetVal = deleteValue.trim();
    let foundIdx = -1;

    // Scan node by node
    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr 📍"] });
      setScanningIndex(i);
      setStepCommentary(`[Delete by Value] Checking Node [${i}] (value: ${nodes[i].value}) vs target "${targetVal}"...`);
      addLog(`[deleteByValue] Checking curr->data (${nodes[i].value}) == ${targetVal}?`);
      await sleep(animationSpeed);

      if (nodes[i].value.toString() === targetVal) {
        foundIdx = i;
        break;
      }
    }

    if (isCancelledRef.current) return;

    if (foundIdx === -1) {
      setStepCommentary(`[Delete by Value] Target "${targetVal}" was NOT found in the linked list.`);
      addLog(`[deleteByValue] Value "${targetVal}" not found. No nodes removed.`);
      clearPointers();
      setIsProcessing(false);
      return;
    }

    const targetAddr = nodes[foundIdx].address;
    // Found node: highlight for removal
    setTargetIndex(foundIdx);
    setPointerMap({ [foundIdx]: ["TARGET TO FREE"] });
    setStepCommentary(`[Delete by Value] Found at ${targetAddr} (index [${foundIdx}])! Relinking & calling free(${targetAddr})...`);
    addLog(`[deleteByValue] Target found at ${targetAddr}. Bypassing link and calling free(${targetAddr}).`);
    await sleep(animationSpeed * 1.2);

    if (isCancelledRef.current) return;

    setFreedAddresses((prev) => [...prev.slice(-7), targetAddr]);
    setNodes((prev) => {
      const nextList = [...prev];
      nextList.splice(foundIdx, 1);
      return nextList;
    });

    setDeleteValue("");
    await sleep(300);
    clearPointers();
    setIsProcessing(false);
    setStepCommentary(`Freed heap block ${targetAddr} (value "${targetVal}"). Neighbor addresses preserved!`);
  };

  // Quick Delete at index
  const handleDeleteAtIndex = useCallback((index) => {
    setNodes((prev) => {
      const nextList = [...prev];
      const removed = nextList.splice(index, 1);
      if (removed[0]?.address) {
        setFreedAddresses((f) => [...f.slice(-7), removed[0].address]);
        addLog(`[deleteAtIndex] free(${removed[0].address}) -> removed [${index}] (data=${removed[0]?.value}).`);
      }
      return nextList;
    });
  }, []);

  // Clear All
  const handleClearList = useCallback(() => {
    setNodes([]);
    setFreedAddresses([]);
    clearPointers();
    setError("");
    setStepCommentary("List cleared. All heap memory freed.");
    addLog("[clearList] All nodes freed from memory. Head is now NULL.");
  }, []);

  // Generate 5 Random Nodes with realistic non-contiguous heap addresses
  const handleGenerateRandom = useCallback(() => {
    const used = new Set();
    const randomVals = Array.from({ length: 5 }, () => Math.floor(Math.random() * 90) + 10);
    const newNodes = randomVals.map((v, i) => {
      const address = createScatteredHeapAddress(used);
      used.add(address);
      return { id: `rand_${Date.now()}_${i}`, value: v, address };
    });
    setNodes(newNodes);
    setFreedAddresses([]);
    clearPointers();
    setError("");
    setStepCommentary("Allocated 5 non-contiguous random heap nodes.");
    addLog(`[generateRandom] Allocated 5 scattered blocks: ${newNodes.map(n => `${n.value}@${n.address}`).join(" -> ")} -> NULL.`);
  }, []);

  // ==========================================================================
  // ANIMATED OPERATION 5: IN-PLACE REVERSAL (3 Pointers step-by-step)
  // ==========================================================================
  const handleReverseAnimation = async () => {
    if (nodes.length <= 1) {
      setError("Need at least 2 nodes to demonstrate pointer reversal.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");
    addLog("[reverseList] Starting In-Place Reversal (3-pointer: prev, curr, next)...");

    const reversedIndices = [];

    // Step-by-step walkthrough of 3 pointers
    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;

      const pMap = {
        [i]: ["curr 📍"]
      };
      if (i > 0) pMap[i - 1] = ["prev ◀"];
      if (i < nodes.length - 1) pMap[i + 1] = ["next ▶"];

      setPointerMap(pMap);
      setScanningIndex(i);

      setStepCommentary(
        `[Reverse Step ${i + 1}/${nodes.length}] 1. next = curr->next | 2. Inverting curr->next to point back to prev!`
      );
      addLog(`[reverseList] Node ${nodes[i].address}: curr->next = prev (${i > 0 ? nodes[i - 1].address : "NULL"}).`);

      reversedIndices.push(i);
      setReversedNodeIndices([...reversedIndices]);
      await sleep(animationSpeed * 1.1);

      if (isCancelledRef.current) return;
      setStepCommentary(`[Reverse Step ${i + 1}/${nodes.length}] 3. Advancing prev = curr, curr = next...`);
      await sleep(animationSpeed * 0.7);
    }

    if (isCancelledRef.current) return;

    // Flip the array state to finalize reversed list
    setNodes((prev) => [...prev].reverse());
    setStepCommentary("🎉 In-Place Reversal Complete! Head pointer updated to old tail (O(N) time, O(1) space).");
    addLog("[reverseList] Finished! head = prev. List successfully inverted.");

    await sleep(500);
    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 6: FIND MIDDLE NODE (Tortoise & Hare 1x & 2x)
  // ==========================================================================
  const handleFindMiddle = async () => {
    if (nodes.length === 0) {
      setError("Cannot find middle of an empty list.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");
    addLog("[findMiddle] Running Tortoise (1x) & Hare (2x) single-pass middle finder...");

    let slow = 0;
    let fast = 0;
    let round = 1;

    while (fast < nodes.length && fast + 1 < nodes.length) {
      if (isCancelledRef.current) return;

      setPointerMap({
        [slow]: ["slow 🐢"],
        [fast]: ["fast 🐇"]
      });

      setStepCommentary(
        `[Middle Finder - Round ${round}] 🐢 slow at [${slow}] (${nodes[slow].value}), 🐇 fast at [${fast}] (${nodes[fast].value}). Fast moves +2, Slow moves +1...`
      );
      addLog(`[findMiddle] Round ${round}: slow=${slow}, fast=${fast}.`);
      await sleep(animationSpeed * 1.2);

      if (isCancelledRef.current) return;

      slow += 1;
      fast += 2;
      round += 1;
    }

    if (isCancelledRef.current) return;

    // Final position
    setPointerMap({ [slow]: ["🎯 MIDDLE NODE"] });
    setTargetIndex(slow);
    setStepCommentary(
      `🎯 Middle Node Found at index [${slow}] (Value: ${nodes[slow].value}) in a single pass without counting list size!`
    );
    addLog(`[findMiddle] slow landed on index [${slow}] (value=${nodes[slow].value}). Complete!`);

    await sleep(animationSpeed * 1.5);
    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 7: SEARCH ELEMENT
  // ==========================================================================
  const handleAnimatedSearch = async () => {
    if (!searchTerm.trim()) {
      setError("Please type an element in the search box to scan.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const targetVal = searchTerm.trim().toLowerCase();
    let foundIndex = -1;

    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr 🔍"] });
      setScanningIndex(i);
      setStepCommentary(`[Linear Search] Scanning Node [${i}] (value: ${nodes[i].value})...`);
      addLog(`[search] Checking Node [${i}] data (${nodes[i].value}) == target (${targetVal})...`);
      await sleep(animationSpeed);

      if (nodes[i].value.toString().toLowerCase() === targetVal) {
        foundIndex = i;
        break;
      }
    }

    if (isCancelledRef.current) return;

    if (foundIndex !== -1) {
      setTargetIndex(foundIndex);
      setPointerMap({ [foundIndex]: ["MATCH FOUND! 🎯"] });
      setStepCommentary(`🎯 Element "${searchTerm}" found at index [${foundIndex}]!`);
      addLog(`[search] Element found at index [${foundIndex}]. Search successful.`);
    } else {
      setStepCommentary(`❌ Element "${searchTerm}" was NOT found in the linked list.`);
      addLog(`[search] Reached NULL without finding "${searchTerm}". Return -1.`);
    }

    await sleep(animationSpeed * 1.4);
    clearPointers();
    setIsProcessing(false);
  };

  // Copy code to clipboard
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const currentAlgo = ALGORITHMS[selectedAlgoKey] || ALGORITHMS.insert_head;

  const inspectedIdx = nodes.length > 0 ? Math.max(0, nodes.findIndex((n) => n.id === selectedNodeId)) : -1;
  const inspectedNode = inspectedIdx >= 0 ? nodes[inspectedIdx] : null;
  const inspectedNextAddr =
    inspectedIdx >= 0 && inspectedIdx < nodes.length - 1 ? nodes[inspectedIdx + 1].address : "NULL";

  const cNodeStructCode = [
    "typedef struct Node {",
    "    int data;           // +0x00 (4 bytes)",
    "    // 4-byte padding   // +0x04 (alignment)",
    "    struct Node *next;  // +0x08 (8 bytes, 64-bit ptr)",
    "} Node;                 // sizeof(Node) == 16 bytes",
    "",
    "// Heap allocation (non-contiguous):",
    "Node *ptr = (Node *)malloc(sizeof(Node));",
    inspectedNode
      ? `// Inspecting [${inspectedIdx}] @ ${inspectedNode.address}:`
      : "// List is empty (head == NULL)",
    inspectedNode
      ? `ptr->data = ${inspectedNode.value};`
      : "Node *head = NULL;",
    inspectedNode
      ? `ptr->next = ${inspectedNextAddr === "NULL" ? "NULL" : `(Node *)${inspectedNextAddr}`};`
      : "// Click 'Random 5' or insert a node"
  ].join("\n");

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-3 sm:p-6 md:p-8 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="w-full max-w-7xl flex-1 flex flex-col space-y-6">

        {/* ================================================================== */}
        {/* TOP HEADER & STUDIO CONTROLS */}
        {/* ================================================================== */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-semibold font-mono tracking-wider">
                DSA STUDIO · SINGLY LINKED LIST
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight">
              Linked List Visualizer &amp; Algorithm Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Interactive memory pointer playground with silky-smooth step-by-step animations, dynamic layout physics, and optional expert algorithmic breakdown.
            </p>
          </div>

          {/* Toggle Node Struct & Expert Algorithm Studio Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowNodeStructPanel((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer border ${
                showNodeStructPanel
                  ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/60"
                  : "bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500/40"
              }`}
            >
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>{showNodeStructPanel ? "Hide C Node Struct" : "View C Node Struct"}</span>
            </button>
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
                    C / O(1)
                  </span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Error Alert Box */}
        {error && (
          <div className="flex items-center gap-2 bg-rose-950/60 border border-rose-500/50 text-rose-300 px-4 py-2.5 rounded-xl text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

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
                
                {/* Panel Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-cyan-300 font-bold text-base sm:text-lg">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <h2>Expert Algorithm &amp; Production C Implementation</h2>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    Select an operation below to view its step-by-step logic and C code:
                  </span>
                </div>

                {/* Operation Selector Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {Object.values(ALGORITHMS).map((algo) => (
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
                      <span className="text-[10px] opacity-75 font-mono">({algo.timeComplexity.worst})</span>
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

                    {/* Sub-tabs: Code vs Steps vs Complexity vs Pitfall */}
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

                  {/* SUB-TAB 1: C CODE */}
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

                  {/* SUB-TAB 2: STEPS */}
                  {algoSubTab === "steps" && (
                    <div className="space-y-3">
                      <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                        <Zap className="w-4 h-4" /> Step-by-Step Pointer Execution Logic:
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

                  {/* SUB-TAB 3: COMPLEXITY */}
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
                        <div className="text-[11px] text-slate-400 italic">
                          An invariant is a condition that remains true before and after each loop iteration.
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUB-TAB 4: PITFALLS */}
                  {algoSubTab === "pitfalls" && (
                    <div className="p-4 bg-rose-950/40 border border-rose-500/40 rounded-xl space-y-2 text-xs">
                      <div className="text-rose-400 font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Common Student &amp; Interview Trap:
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
        {/* INTERACTIVE CONTROLS TOOLBAR & ANIMATION SPEED BAR */}
        {/* ================================================================== */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <span>🎮</span> Operations &amp; Animation Controller
            </span>

            {/* Animation Speed Selector & Stop Button */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" /> Speed:
              </span>
              {[
                { label: "0.5x Slow", ms: 800 },
                { label: "1x Normal", ms: 450 },
                { label: "2x Fast", ms: 200 }
              ].map((sp) => (
                <button
                  key={sp.ms}
                  onClick={() => setAnimationSpeed(sp.ms)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                    animationSpeed === sp.ms
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-sm"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  {sp.label}
                </button>
              ))}

              {/* Pause / Resume Controls during active animation */}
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

          {/* Operation Inputs Form */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs sm:text-sm">
            
            {/* Value Insert Block (5 cols) */}
            <div className="md:col-span-5 flex flex-wrap items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
              <input
                type="text"
                value={inputValue}
                disabled={isProcessing}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Value (e.g. 25)"
                className="flex-1 min-w-[90px] px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 text-xs disabled:opacity-50"
              />
              <button
                onClick={handleAddAtHead}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition shadow font-bold text-xs cursor-pointer disabled:opacity-50 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Head
              </button>
              <button
                onClick={handleAddAtTail}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition shadow font-bold text-xs cursor-pointer disabled:opacity-50 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Tail
              </button>
            </div>

            {/* Insert At Index Block (4 cols) */}
            <div className="md:col-span-4 flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
              <input
                type="number"
                value={insertIndex}
                disabled={isProcessing}
                onChange={(e) => setInsertIndex(e.target.value)}
                placeholder="Index"
                min="0"
                max={nodes.length}
                className="w-16 px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400 text-xs disabled:opacity-50"
              />
              <button
                onClick={handleInsertAtIndex}
                disabled={isProcessing}
                className="flex-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition shadow font-bold text-xs cursor-pointer disabled:opacity-50"
              >
                Insert at Index
              </button>
            </div>

            {/* Delete By Value Block (3 cols) */}
            <div className="md:col-span-3 flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
              <input
                type="text"
                value={deleteValue}
                disabled={isProcessing}
                onChange={(e) => setDeleteValue(e.target.value)}
                placeholder="Val"
                className="w-16 px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-rose-400 text-xs disabled:opacity-50"
              />
              <button
                onClick={handleDeleteByValue}
                disabled={isProcessing}
                className="flex-1 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition shadow font-bold text-xs cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

          </div>

          {/* Quick Animated Action Buttons & Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-800/60">
            {/* Search scan input */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  disabled={isProcessing}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAnimatedSearch()}
                  placeholder="Type element & hit Scan..."
                  className="pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-amber-400 w-48 disabled:opacity-50"
                />
              </div>
              <button
                onClick={handleAnimatedSearch}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition shadow flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Search className="w-3.5 h-3.5" /> Scan
              </button>
            </div>

            {/* In-Place Reversal & Find Middle Buttons */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={handleReverseAnimation}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition shadow flex items-center gap-1.5 cursor-pointer font-semibold disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reverse (3-Pointer)</span>
              </button>
              <button
                onClick={handleFindMiddle}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg transition shadow flex items-center gap-1.5 cursor-pointer font-semibold disabled:opacity-50"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Find Middle (🐢 / 🐇)</span>
              </button>
              <button
                onClick={handleGenerateRandom}
                disabled={isProcessing}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition border border-slate-700 disabled:opacity-50"
              >
                Random 5
              </button>
              <button
                onClick={handleClearList}
                disabled={isProcessing}
                className="px-2.5 py-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 rounded-lg transition border border-rose-800/80 flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* VISUALIZATION CANVAS (Flex wrapping chain with animated SVG arrows) */}
        {/* ================================================================== */}
        <section className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
          
          {/* Live Step Commentary Pill */}
          <div className="bg-gradient-to-r from-cyan-950/80 via-slate-950 to-indigo-950/80 border border-cyan-500/40 rounded-2xl p-3.5 font-mono text-xs sm:text-sm text-cyan-200 flex items-center gap-3 shadow-inner">
            <span className="text-lg animate-pulse">⚡</span>
            <div className="flex-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 block mb-0.5">
                Live Pointer State &amp; Invariant Commentary
              </span>
              <p className="leading-relaxed text-slate-100 font-semibold">{stepCommentary}</p>
            </div>
            {isProcessing && (
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-bold animate-pulse">
                ANIMATING
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-cyan-300 font-bold">
              <span>🔗</span> Memory Chain (Non-Contiguous Heap Blocks)
            </span>
            <div className="flex items-center gap-3">
              <span>Head: <strong className="text-emerald-400">{nodes.length > 0 ? nodes[0].address : "NULL"}</strong></span>
              <span>Tail: <strong className="text-purple-400">{nodes.length > 0 ? nodes[nodes.length - 1].address : "NULL"}</strong></span>
              <span>Size: <strong className="text-cyan-300">{nodes.length}</strong></span>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-slate-950/90 rounded-2xl border border-slate-800/80 min-h-[300px] overflow-x-auto flex items-center">
            {nodes.length === 0 ? (
              <div className="w-full text-center py-16 space-y-2">
                <div className="text-3xl text-slate-600">∅</div>
                <p className="text-slate-400 text-sm font-mono">List is currently EMPTY (head == NULL).</p>
                <p className="text-xs text-slate-500">Use the toolbar above to insert nodes or click 'Random 5'.</p>
              </div>
            ) : (
              <motion.div layout className="flex flex-wrap items-center gap-y-8 py-4">
                <AnimatePresence mode="popLayout">
                  {nodes.map((node, index) => {
                    const nodeAddress = node.address;
                    const nextAddress =
                      index < nodes.length - 1 ? nodes[index + 1].address : "NULL";

                    // Gather pointers for this node
                    const activePtrs = [];
                    if (index === 0) activePtrs.push("HEAD");
                    if (index === nodes.length - 1) activePtrs.push("TAIL");
                    if (pointerMap[index]) activePtrs.push(...pointerMap[index]);

                    const isScanning = scanningIndex === index;
                    const isTarget = targetIndex === index;
                    const isArrowActive = activeArrowIndex === index;
                    const isReversedLink = reversedNodeIndices.includes(index);

                    return (
                      <motion.div
                        layout
                        key={node.id}
                        initial={{ opacity: 0, scale: 0.7, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.6, y: 20 }}
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        className="flex items-center"
                      >
                        <VisualNode
                          id={node.id}
                          value={node.value}
                          index={index}
                          totalNodes={nodes.length}
                          nodeAddress={nodeAddress}
                          nextAddress={nextAddress}
                          onDelete={handleDeleteAtIndex}
                          onSelect={() => setSelectedNodeId(node.id)}
                          isSelected={inspectedNode?.id === node.id}
                          isHighlighted={false}
                          activePointers={activePtrs}
                          isTarget={isTarget}
                          isScanning={isScanning}
                          isReversedLink={isReversedLink}
                        />

                        {/* Animated SVG Connection Arrow */}
                        <AnimatedArrow
                          isActive={isArrowActive}
                          isReversed={isReversedLink}
                        />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Final NULL Terminator Node */}
                <motion.div layout className="flex-shrink-0 flex flex-col items-center select-none">
                  <div className="h-8 mb-1" />
                  <div className="text-[10px] font-mono text-slate-500 mb-1">Tail Link</div>
                  <div className="px-4 py-3 bg-slate-900 border-2 border-dashed border-rose-500/60 rounded-xl text-center shadow-md">
                    <div className="text-[9px] font-mono text-rose-400">GROUND</div>
                    <div className="text-sm font-bold text-rose-300 font-mono">NULL</div>
                  </div>
                </motion.div>

              </motion.div>
            )}
          </div>
        </section>

        {/* ================================================================== */}
        {/* C LANGUAGE NODE STRUCTURE VIEWER (struct Node) */}
        {/* ================================================================== */}
        <AnimatePresence>
          {showNodeStructPanel && (
            <motion.section
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900/95 border border-emerald-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white">
                      C Language Node Structure (<code className="text-emerald-300 font-mono">struct Node</code>)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Click any node in the visualizer above to inspect its live <code className="text-cyan-300">data</code> and <code className="text-cyan-300">next</code> pointer values in C.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(cNodeStructCode);
                    setStructCopied(true);
                    setTimeout(() => setStructCopied(false), 1800);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 flex items-center gap-1.5 cursor-pointer"
                >
                  {structCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                  <span>{structCopied ? "Copied struct!" : "Copy C Struct"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs overflow-x-auto">
                  <pre className="text-emerald-200 leading-relaxed whitespace-pre">{cNodeStructCode}</pre>
                </div>

                <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
                      Live Selected Heap Node
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 font-mono text-cyan-300 text-[11px]">
                      {inspectedNode ? `[${inspectedIdx}] @ ${inspectedNode.address}` : "NULL"}
                    </span>
                  </div>

                  {inspectedNode ? (
                    <div className="space-y-2 font-mono text-[11px]">
                      <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-slate-400">&amp;node (Heap Addr)</span>
                        <span className="text-cyan-300 font-bold">{inspectedNode.address}</span>
                      </div>
                      <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-slate-400">node-&gt;data (4B int)</span>
                        <span className="text-white font-bold">{inspectedNode.value}</span>
                      </div>
                      <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-slate-400">node-&gt;next (8B ptr)</span>
                        <span className={inspectedNextAddr === "NULL" ? "text-rose-400 font-bold" : "text-purple-300 font-bold"}>
                          {inspectedNextAddr}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-500 font-mono text-xs py-6 text-center">
                      No active node in memory (head == NULL).
                    </p>
                  )}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ================================================================== */}
        {/* LOWER SPLIT: EXECUTION TRACE TERMINAL & MEMORY ARCHITECTURE */}
        {/* ================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Execution Trace Terminal (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Terminal className="w-4 h-4" /> Live C Execution Trace Console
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

          {/* Memory Architecture & Node Breakdown (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>64-Bit Node Memory Architecture</span>
              </span>
              <span className="font-mono text-emerald-400 text-[10px] font-bold">16 Bytes Total</span>
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-cyan-300">• int data</span>
                  <span className="text-slate-400">4 bytes</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-500">• Structure Alignment Padding</span>
                  <span className="text-slate-500">4 bytes</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-purple-300">• struct Node *next</span>
                  <span className="text-slate-400">8 bytes (64-bit address)</span>
                </div>
              </div>

              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-300">
                    Heap Allocator Mode: <strong className="text-cyan-300">{reuseFreeBlocks ? "Recycle free() Pool (tcache)" : "Fresh Scattered Blocks"}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setReuseFreeBlocks((prev) => !prev)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer ${
                      reuseFreeBlocks
                        ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
                        : "bg-slate-900 border-slate-700 text-slate-400"
                    }`}
                  >
                    {reuseFreeBlocks ? "Free-List ON" : "Free-List OFF"}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                  <span className="text-slate-500">Freed Slots:</span>
                  {freedAddresses.length === 0 ? (
                    <span className="text-slate-600 italic">None (delete a node to free a block)</span>
                  ) : (
                    freedAddresses.map((addr, idx) => (
                      <span
                        key={`${addr}_${idx}`}
                        className="px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-600/50 text-amber-300"
                      >
                        {addr}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                💡 <strong className="text-slate-200">Non-Contiguous RAM:</strong> Unlike arrays, <code className="text-cyan-300 font-mono">malloc()</code> grabs scattered heap addresses that persist across insertions, deletions, and reversals—the <code className="text-cyan-300 font-mono">next</code> pointer stores the true jump target.
              </div>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
