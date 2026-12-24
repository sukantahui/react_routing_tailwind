// ============================================================================
// DoublyLinkedListVisualizer.jsx - Expert-Grade Doubly Linked List Studio
// Features:
// - Silky-Smooth Animated Traversal Engine (Speed Controls: 0.5x, 1x, 2x, Pause/Stop)
// - True Bi-Directional Memory Chain with Dual Arrows (Forward next → & Backward prev ←)
// - Step-by-Step Pointer Tracking: HEAD, TAIL, curr 📍, prev ◀, next ▶, left ➡️, right ⬅️
// - Animated Operations:
//     • Forward Traversal (Head → Tail) & Backward Traversal (Tail → Head)
//     • Bidirectional Meet-in-the-Middle Search (2x faster O(N/2))
//     • In-Place Pointer Swapping Reversal (swap(prev, next) on every node)
//     • 4-Pointer Relink Insertion at Index
//     • Clean Bidirectional Deletion with zero memory leaks
// - Optional, Collapsible Expert Algorithm & Deep Explanation Studio (C Code, Invariants, Complexities, Pitfalls)
// - Live C Pointer Execution Trace Console
// - 64-Bit Memory Architecture Inspector (24 bytes per node: 8B prev + 4B data + 4B pad + 8B next)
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
  ArrowLeft,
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
  ChevronDown,
  ChevronUp,
  FastForward,
  Sliders,
  Square
} from "lucide-react";

// Realistic non-contiguous 64-bit aligned Heap Address Allocator (32-byte stride for 24-byte DLL nodes)
const DLL_HEAP_INITIAL_ADDRESSES = ["0x7b2040", "0x7b29a0", "0x7b2360", "0x7b2dc0"];

const createScatteredDllHeapAddress = (usedAddresses = new Set()) => {
  for (let attempt = 0; attempt < 64; attempt++) {
    const slotOffset = Math.floor(Math.random() * 0x200) * 0x20;
    const candidate = `0x${(0x7b2000 + slotOffset).toString(16)}`;
    if (!usedAddresses.has(candidate)) {
      return candidate;
    }
  }
  let fallback = 0x7b7000;
  while (usedAddresses.has(`0x${fallback.toString(16)}`)) {
    fallback += 0x20;
  }
  return `0x${fallback.toString(16)}`;
};

// ============================================================================
// EXPERT ALGORITHM REPOSITORY FOR DOUBLY LINKED LIST
// ============================================================================
const DLL_ALGORITHMS = {
  insert_head: {
    id: "insert_head",
    title: "Insert at Head (Prepend)",
    badge: "O(1) Constant Time",
    category: "Insertion",
    summary: "Adds a new node before the current head and updates bidirectional links.",
    steps: [
      "Allocate heap memory: Node *newNode = malloc(sizeof(Node));",
      "Initialize node: newNode->data = val; newNode->prev = NULL; newNode->next = head;",
      "If list is not empty (head != NULL), set head->prev = newNode; to link backward.",
      "Update head pointer: head = newNode;",
      "If tail was NULL (first node inserted), set tail = newNode as well."
    ],
    cCode: `// Insert at beginning of Doubly Linked List
// Time: O(1) | Space: O(1)
Node* insertAtHead(Node **headRef, Node **tailRef, int val) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    if (!newNode) {
        fprintf(stderr, "Heap allocation failed!\\n");
        exit(EXIT_FAILURE);
    }
    
    newNode->data = val;
    newNode->prev = NULL;      // Head's prev is always NULL
    newNode->next = *headRef;  // Next points to old head
    
    if (*headRef != NULL) {
        (*headRef)->prev = newNode; // Back-link old head to newNode
    } else {
        *tailRef = newNode;         // List was empty: newNode is also tail
    }
    
    *headRef = newNode;             // Update head pointer
    return *headRef;
}`,
    timeComplexity: {
      best: "O(1)",
      worst: "O(1)",
      average: "O(1)",
      auxSpace: "O(1)"
    },
    invariant: "newNode becomes head with prev = NULL; old head's prev points to newNode.",
    pitfall: "Forgetting to update old head->prev = newNode, creating an asymmetric link where forward traversal works but backward traversal breaks!"
  },

  insert_tail: {
    id: "insert_tail",
    title: "Insert at Tail (Append)",
    badge: "O(1) with Tail Pointer",
    category: "Insertion",
    summary: "Appends a new node after the current tail in O(1) time using a tail pointer.",
    steps: [
      "Allocate heap memory: Node *newNode = malloc(sizeof(Node));",
      "Initialize node: newNode->data = val; newNode->next = NULL; newNode->prev = tail;",
      "If list is empty (tail == NULL), set head = tail = newNode and return.",
      "Otherwise, set tail->next = newNode; to link forward.",
      "Update tail pointer: tail = newNode; (takes strictly O(1) time!)."
    ],
    cCode: `// Insert at end of Doubly Linked List in O(1)
// Time: O(1) | Space: O(1)
void insertAtTail(Node **headRef, Node **tailRef, int val) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = val;
    newNode->next = NULL;     // Tail's next is always NULL
    newNode->prev = *tailRef; // Back-link to current tail
    
    if (*tailRef != NULL) {
        (*tailRef)->next = newNode; // Forward link from old tail
    } else {
        *headRef = newNode;         // List was empty: newNode is also head
    }
    
    *tailRef = newNode;             // Update tail pointer
}`,
    timeComplexity: {
      best: "O(1)",
      worst: "O(1)",
      average: "O(1)",
      auxSpace: "O(1)"
    },
    invariant: "tail points to newNode with next = NULL; old tail's next points to newNode.",
    pitfall: "In DLL, never traverse from head to tail if you maintain a tail pointer! It reduces insertion from O(N) to O(1)."
  },

  insert_index: {
    id: "insert_index",
    title: "Insert at Arbitrary Index",
    badge: "O(N) - 4 Pointer Rewires",
    category: "Insertion",
    summary: "Inserts a node between two existing nodes by updating 4 separate pointers.",
    steps: [
      "If index == 0, call insertAtHead().",
      "Traverse curr to the node currently occupying the target index.",
      "Allocate newNode with newNode->data = val.",
      "Execute the 4 CRITICAL pointer assignments in order:",
      "  1. newNode->next = curr;",
      "  2. newNode->prev = curr->prev;",
      "  3. curr->prev->next = newNode;",
      "  4. curr->prev = newNode;"
    ],
    cCode: `// Insert at 0-based index in Doubly Linked List
// Time: O(N) | Space: O(1)
void insertAtIndex(Node **headRef, int index, int val) {
    if (index == 0) {
        insertAtHead(headRef, ...);
        return;
    }
    
    Node *curr = *headRef;
    for (int i = 0; curr != NULL && i < index; i++) {
        curr = curr->next;
    }
    
    if (curr == NULL) { /* Append at tail or index out of bounds */ return; }
    
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = val;
    
    // The Famous 4-Step DLL Relink:
    newNode->next = curr;        // 1. Link forward to curr
    newNode->prev = curr->prev;  // 2. Link backward to prev node
    curr->prev->next = newNode;  // 3. Link prev node forward to newNode
    curr->prev = newNode;        // 4. Link curr backward to newNode
}`,
    timeComplexity: {
      best: "O(1) (index = 0)",
      worst: "O(N) (index = N/2 if searching from closer end)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Node at index-1 points forward to newNode; curr points backward to newNode.",
    pitfall: "Updating curr->prev = newNode BEFORE setting newNode->prev = curr->prev. Doing so destroys your access to the previous node!"
  },

  delete_node: {
    id: "delete_node",
    title: "Delete Node / By Value",
    badge: "O(1) with Node Pointer / O(N) Search",
    category: "Deletion",
    summary: "Bypasses target node in both directions simultaneously without needing a previous pointer traversal.",
    steps: [
      "Locate target node (or receive direct pointer).",
      "If target is Head: update head = target->next; if head != NULL set head->prev = NULL;",
      "Otherwise: target->prev->next = target->next; (bypasses forward)",
      "If target is Tail: update tail = target->prev; if tail != NULL set tail->next = NULL;",
      "Otherwise: target->next->prev = target->prev; (bypasses backward)",
      "Free heap memory: free(target);"
    ],
    cCode: `// Delete a specific node in O(1) time
// Time: O(1) if pointer is given | Space: O(1)
void deleteNode(Node **headRef, Node **tailRef, Node *del) {
    if (!del || !headRef || !*headRef) return;
    
    // If node to be deleted is Head
    if (*headRef == del) {
        *headRef = del->next;
    }
    
    // If node to be deleted is Tail
    if (*tailRef == del) {
        *tailRef = del->prev;
    }
    
    // Bypass forward link
    if (del->prev != NULL) {
        del->prev->next = del->next;
    }
    
    // Bypass backward link
    if (del->next != NULL) {
        del->next->prev = del->prev;
    }
    
    free(del); // Free memory cleanly!
}`,
    timeComplexity: {
      best: "O(1) (when target pointer is already known)",
      worst: "O(N) (if searching by integer value first)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "Neighbors of del are directly linked to each other in both forward and backward directions.",
    pitfall: "Failing to check if target is head or tail before updating del->prev->next or del->next->prev, causing SIGSEGV crashes on boundary nodes."
  },

  reverse: {
    id: "reverse",
    title: "Reverse Doubly Linked List In-Place",
    badge: "O(N) Time · O(1) Space (Pointer Swap)",
    category: "Transformation",
    summary: "Inverts the list by swapping the prev and next pointers for every node in the chain.",
    steps: [
      "Initialize: Node *curr = head; Node *temp = NULL;",
      "While curr != NULL:",
      "  a. Swap prev and next: temp = curr->prev; curr->prev = curr->next; curr->next = temp;",
      "  b. Advance curr to next node (which is now stored in curr->prev!): curr = curr->prev;",
      "After the loop, update head = temp->prev (the old tail is the new head!)."
    ],
    cCode: `// Reverse Doubly Linked List by swapping pointers
// Time: O(N) | Space: O(1)
Node* reverseDLL(Node *head) {
    Node *curr = head;
    Node *temp = NULL;
    
    while (curr != NULL) {
        // Swap prev and next pointers
        temp = curr->prev;
        curr->prev = curr->next;
        curr->next = temp;
        
        // Move to next node (which is now curr->prev!)
        curr = curr->prev;
    }
    
    // temp points to the old head's prev (new head)
    if (temp != NULL) {
        head = temp->prev;
    }
    return head;
}`,
    timeComplexity: {
      best: "O(N)",
      worst: "O(N)",
      average: "O(N)",
      auxSpace: "O(1)"
    },
    invariant: "For every processed node, its original next becomes its prev, and its original prev becomes its next.",
    pitfall: "Writing curr = curr->next to advance inside the loop! Since you just swapped pointers, curr->next now points backward, creating an infinite loop. You must write curr = curr->prev!"
  },

  bidirectional_search: {
    id: "bidirectional_search",
    title: "Bidirectional Search (Meet-in-the-Middle)",
    badge: "O(N/2) - 2x Faster Scan",
    category: "Query",
    summary: "Starts two pointers simultaneously from Head (forward) and Tail (backward) to cut search iterations in half.",
    steps: [
      "Initialize left = head and right = tail.",
      "While left != NULL and right != NULL and left != right and left->prev != right:",
      "  a. Check if left->data == target -> return left index.",
      "  b. Check if right->data == target -> return right index.",
      "  c. Advance left = left->next; and retreat right = right->prev;",
      "If left == right, check middle element.",
      "Cuts traversal steps in half (N/2) compared to Singly Linked List!"
    ],
    cCode: `// Bidirectional Meet-in-the-Middle Search
// Time: O(N/2) = O(N) | Space: O(1)
int bidirectionalSearch(Node *head, Node *tail, int target) {
    Node *left = head;
    Node *right = tail;
    int leftIdx = 0, rightIdx = getLength(head) - 1;
    
    while (left && right && left != right && left->prev != right) {
        if (left->data == target) return leftIdx;
        if (right->data == target) return rightIdx;
        
        left = left->next;
        right = right->prev;
        leftIdx++;
        rightIdx--;
    }
    if (left && left->data == target) return leftIdx;
    return -1; // Not found
}`,
    timeComplexity: {
      best: "O(1) (target at head or tail)",
      worst: "O(N/2) comparisons",
      average: "O(N/4)",
      auxSpace: "O(1)"
    },
    invariant: "Target is guaranteed not to exist outside the shrinking boundary [left, right].",
    pitfall: "Failing to check left->prev != right, which causes the two pointers to cross each other without realizing on even-length lists."
  }
};

// ============================================================================
// MEMOIZED DOUBLY LINKED NODE COMPONENT (3-Compartment Box: Prev | Data | Next)
// ============================================================================
const VisualDLLNode = memo(
  ({
    id,
    value,
    index,
    totalNodes,
    nodeAddress,
    prevAddress,
    nextAddress,
    onDelete,
    onSelect,
    isSelected,
    isHighlighted,
    activePointers, // Array of strings e.g. ["HEAD", "curr", "left ➡️"]
    isTarget,
    isScanning,
    isSwapped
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
        style={{ width: "155px" }}
      >
        {/* Floating Active Pointer Badges (HEAD, TAIL, curr, prev, next, left, right) */}
        <div className="h-8 flex items-center justify-center gap-1 mb-1">
          <AnimatePresence>
            {activePointers.map((ptr) => {
              let badgeStyle = "bg-sky-500/20 border-sky-400 text-sky-300 shadow-sky-500/20";
              if (ptr === "HEAD") badgeStyle = "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-emerald-500/20";
              if (ptr === "TAIL") badgeStyle = "bg-purple-500/20 border-purple-400 text-purple-300 shadow-purple-500/20";
              if (ptr.includes("curr")) badgeStyle = "bg-amber-500/30 border-amber-400 text-amber-200 ring-2 ring-amber-400/50 shadow-amber-500/30 animate-pulse";
              if (ptr.includes("left")) badgeStyle = "bg-cyan-500/30 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/50 shadow-cyan-500/30 animate-pulse";
              if (ptr.includes("right")) badgeStyle = "bg-pink-500/30 border-pink-400 text-pink-200 ring-2 ring-pink-400/50 shadow-pink-500/30 animate-pulse";
              if (ptr.includes("prev")) badgeStyle = "bg-rose-500/20 border-rose-400 text-rose-300";
              if (ptr.includes("next")) badgeStyle = "bg-indigo-500/20 border-indigo-400 text-indigo-300";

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

        {/* Node Box (3 Compartments: Prev | Data | Next) */}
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
          {/* Top Compartment: Prev Pointer */}
          <div className="border-b border-slate-800 px-2 py-1 bg-slate-900/80 flex items-center justify-between">
            <span className="text-[9px] font-mono uppercase tracking-wider text-rose-400/90 font-semibold flex items-center gap-0.5">
              <span>◀</span> Prev
            </span>
            <span
              className={`font-mono text-[10px] font-semibold truncate ${
                prevAddress === "NULL" ? "text-rose-400" : "text-rose-300"
              }`}
            >
              {prevAddress}
            </span>
          </div>

          {/* Middle Compartment: Data */}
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
            <div className="text-xl font-black text-white tracking-tight">{value}</div>
          </div>

          {/* Bottom Compartment: Next Pointer */}
          <div className="px-2 py-1 bg-slate-900/80 flex items-center justify-between">
            <span className="text-[9px] font-mono uppercase tracking-wider text-cyan-400/90 font-semibold flex items-center gap-0.5">
              <span>▶</span> Next
            </span>
            <span
              className={`font-mono text-[10px] font-semibold truncate ${
                nextAddress === "NULL" ? "text-rose-400" : "text-cyan-300"
              }`}
            >
              {nextAddress}
            </span>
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
VisualDLLNode.displayName = "VisualDLLNode";

// ============================================================================
// ANIMATED DUAL CONNECTOR ARROWS (Forward Next → and Backward Prev ←)
// ============================================================================
const DualAnimatedArrow = memo(({ isActiveForward, isActiveBackward }) => {
  return (
    <div className="flex-shrink-0 flex flex-col items-center justify-center px-1.5 py-4 gap-1 select-none">
      {/* Top Arrow: Next Pointer (Left to Right →) */}
      <div className="flex items-center">
        <svg width="40" height="14" viewBox="0 0 40 14">
          <line
            x1="2"
            y1="7"
            x2="32"
            y2="7"
            stroke={isActiveForward ? "#10b981" : "#06b6d4"}
            strokeWidth={isActiveForward ? "2.5" : "1.8"}
            strokeDasharray={isActiveForward ? "3,3" : "none"}
            className={isActiveForward ? "animate-pulse" : ""}
          />
          <polygon
            points="30,3 38,7 30,11"
            fill={isActiveForward ? "#10b981" : "#06b6d4"}
          />
        </svg>
      </div>

      <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-tighter">
        next / prev
      </span>

      {/* Bottom Arrow: Prev Pointer (Right to Left ←) */}
      <div className="flex items-center">
        <svg width="40" height="14" viewBox="0 0 40 14">
          <line
            x1="8"
            y1="7"
            x2="38"
            y2="7"
            stroke={isActiveBackward ? "#f43f5e" : "#fb7185"}
            strokeWidth={isActiveBackward ? "2.5" : "1.8"}
            strokeDasharray={isActiveBackward ? "3,3" : "none"}
            className={isActiveBackward ? "animate-pulse" : ""}
          />
          <polygon
            points="10,3 2,7 10,11"
            fill={isActiveBackward ? "#f43f5e" : "#fb7185"}
          />
        </svg>
      </div>
    </div>
  );
});
DualAnimatedArrow.displayName = "DualAnimatedArrow";

// ============================================================================
// MAIN VISUALIZER COMPONENT
// ============================================================================
export default function DoublyLinkedListVisualizer() {
  // Initial DLL Nodes with persistent non-contiguous heap addresses
  const [nodes, setNodes] = useState([
    { id: "dll_0", value: 10, address: DLL_HEAP_INITIAL_ADDRESSES[0] },
    { id: "dll_1", value: 20, address: DLL_HEAP_INITIAL_ADDRESSES[1] },
    { id: "dll_2", value: 30, address: DLL_HEAP_INITIAL_ADDRESSES[2] },
    { id: "dll_3", value: 40, address: DLL_HEAP_INITIAL_ADDRESSES[3] }
  ]);
  const [freedAddresses, setFreedAddresses] = useState([]);
  const [reuseFreeBlocks, setReuseFreeBlocks] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState("dll_0");
  const [showNodeStructPanel, setShowNodeStructPanel] = useState(true);
  const [structCopied, setStructCopied] = useState(false);

  const allocateNodeAddress = useCallback(
    (currentNodes) => {
      const used = new Set(currentNodes.map((n) => n.address));
      if (reuseFreeBlocks && freedAddresses.length > 0) {
        const reused = freedAddresses[freedAddresses.length - 1];
        setFreedAddresses((prev) => prev.slice(0, -1));
        if (!used.has(reused)) {
          return { address: reused, reused: true };
        }
      }
      return { address: createScatteredDllHeapAddress(used), reused: false };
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

  // Animation Traversal Engine
  const [animationSpeed, setAnimationSpeed] = useState(450); // ms per step: 800 (slow), 450 (normal), 200 (fast)
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const isCancelledRef = useRef(false);

  // Active Pointer Maps
  const [pointerMap, setPointerMap] = useState({});
  const [scanningIndex, setScanningIndex] = useState(null);
  const [targetIndex, setTargetIndex] = useState(null);
  const [activeForwardArrow, setActiveForwardArrow] = useState(null);
  const [activeBackwardArrow, setActiveBackwardArrow] = useState(null);

  // Live Step Commentary
  const [stepCommentary, setStepCommentary] = useState(
    "Doubly Linked List studio ready. Each node stores prev pointer, data, and next pointer."
  );

  // Execution Trace Logs
  const [executionLogs, setExecutionLogs] = useState([
    { time: "00:00", text: "Doubly Linked List initialized with 4 non-contiguous Heap blocks." },
    { time: "00:00", text: `Head (${DLL_HEAP_INITIAL_ADDRESSES[0]})->prev = NULL | Tail (${DLL_HEAP_INITIAL_ADDRESSES[3]})->next = NULL.` }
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

  const clearPointers = () => {
    setPointerMap({});
    setScanningIndex(null);
    setTargetIndex(null);
    setActiveForwardArrow(null);
    setActiveBackwardArrow(null);
  };

  const handleStopAnimation = () => {
    isCancelledRef.current = true;
    setIsProcessing(false);
    setIsPaused(false);
    isPausedRef.current = false;
    clearPointers();
    setStepCommentary("Animation halted. State preserved.");
    addLog("[Execution] Animation cancelled by user.");
  };

  // Helper to read persistent node addresses from actual heap allocation
  const getNodeAddresses = (index) => {
    const nodeAddress = nodes[index]?.address ?? "NULL";
    const prevAddress = index > 0 ? nodes[index - 1].address : "NULL";
    const nextAddress = index < nodes.length - 1 ? nodes[index + 1].address : "NULL";
    return { nodeAddress, prevAddress, nextAddress };
  };

  // ==========================================================================
  // ANIMATED OPERATION 1: INSERT AT HEAD
  // ==========================================================================
  const handleAddAtHead = async () => {
    if (!inputValue.trim()) {
      setError("Please enter a value to prepend.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const val = inputValue.trim();
    const newId = `dll_${Date.now()}`;
    const { address: newAddr, reused } = allocateNodeAddress(nodes);
    const oldHeadAddr = nodes[0]?.address ?? "NULL";

    setStepCommentary(`[Insert at Head] Step 1: Allocating 24-byte DLL node at ${newAddr} (data = ${val})...`);
    addLog(`[insertAtHead] malloc(sizeof(Node)) -> ${newAddr}${reused ? " (reused freed block!)" : " (non-contiguous heap block)"} data=${val}.`);
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Head] Step 2: newNode->prev = NULL; newNode->next = head (${oldHeadAddr});`);
    addLog(`[insertAtHead] newNode->prev = NULL; newNode->next = ${oldHeadAddr};`);
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    if (nodes.length > 0) {
      setStepCommentary(`[Insert at Head] Step 3: Back-linking old head (${oldHeadAddr})->prev = ${newAddr};`);
      addLog(`[insertAtHead] (${oldHeadAddr})->prev = ${newAddr}. Bidirectional link established.`);
      await sleep(animationSpeed);
    }

    setNodes((prev) => [{ id: newId, value: val, address: newAddr }, ...prev]);
    setInputValue("");
    setTargetIndex(0);

    setStepCommentary(`[Insert at Head] Step 4: head updated to ${newAddr}! Existing node addresses preserved.`);
    addLog(`[insertAtHead] head = ${newAddr}. Insertion complete in O(1) time.`);
    await sleep(animationSpeed);

    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 2: INSERT AT TAIL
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
    const newId = `dll_${Date.now()}`;

    if (nodes.length === 0) {
      await handleAddAtHead();
      return;
    }

    const { address: newAddr, reused } = allocateNodeAddress(nodes);
    const oldTailAddr = nodes[nodes.length - 1].address;

    setStepCommentary(`[Insert at Tail] Step 1: Allocating newNode (${val}) at ${newAddr}. Tail is ${oldTailAddr}.`);
    addLog(`[insertAtTail] malloc -> ${newAddr}${reused ? " (reused free block)" : ""}. tail = ${oldTailAddr}.`);
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Tail] Step 2: newNode->prev = ${oldTailAddr}; newNode->next = NULL;`);
    addLog(`[insertAtTail] newNode->prev = ${oldTailAddr}; newNode->next = NULL;`);
    await sleep(animationSpeed);
    if (isCancelledRef.current) return;

    setStepCommentary(`[Insert at Tail] Step 3: (${oldTailAddr})->next = ${newAddr}; tail = ${newAddr};`);
    addLog(`[insertAtTail] tail->next = ${newAddr}; tail = ${newAddr}. Complete in O(1) time!`);
    await sleep(animationSpeed);

    setNodes((prev) => [...prev, { id: newId, value: val, address: newAddr }]);
    setInputValue("");
    setTargetIndex(nodes.length);
    setPointerMap({ [nodes.length]: ["NEW TAIL"] });

    await sleep(animationSpeed);
    clearPointers();
    setIsProcessing(false);
    setStepCommentary(`Node [${val}] allocated at ${newAddr} and linked to tail in O(1) time!`);
  };

  // ==========================================================================
  // ANIMATED OPERATION 3: INSERT AT ARBITRARY INDEX (4 Pointer Updates)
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
    if (idx === nodes.length) {
      await handleAddAtTail();
      setInsertIndex("");
      return;
    }

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const val = inputValue.trim();
    const newId = `dll_${Date.now()}`;
    const { address: newAddr, reused } = allocateNodeAddress(nodes);

    // Step-by-step traversal to target position
    for (let i = 0; i < idx; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr 📍"] });
      setScanningIndex(i);
      setActiveForwardArrow(i);
      setStepCommentary(`[Insert at Index ${idx}] Traversal: curr at ${nodes[i].address} (val=${nodes[i].value})...`);
      addLog(`[insertAtIndex] curr = curr->next (now at [${i}] addr=${nodes[i].address}).`);
      await sleep(animationSpeed);
    }

    if (isCancelledRef.current) return;

    const currAddr = nodes[idx].address;
    const prevAddr = nodes[idx - 1].address;
    setStepCommentary(`[Insert at Index ${idx}] Allocated ${newAddr}${reused ? " (reused)" : ""}. Executing 4 pointer assignments:`);
    addLog(`[insertAtIndex] malloc -> ${newAddr}. Rewiring between ${prevAddr} and ${currAddr}...`);
    await sleep(animationSpeed);

    setStepCommentary(`[Insert at Index ${idx}] 1. newNode->next = ${currAddr}; 2. newNode->prev = ${prevAddr};`);
    addLog(`[insertAtIndex] 1. newNode->next = ${currAddr}; 2. newNode->prev = ${prevAddr};`);
    await sleep(animationSpeed);

    setStepCommentary(`[Insert at Index ${idx}] 3. (${prevAddr})->next = ${newAddr}; 4. (${currAddr})->prev = ${newAddr};`);
    addLog(`[insertAtIndex] 3. prev->next = ${newAddr}; 4. curr->prev = ${newAddr};`);
    await sleep(animationSpeed);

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
    setStepCommentary(`Node [${val}] inserted cleanly at index [${idx}] with bidirectional links!`);
  };

  // ==========================================================================
  // ANIMATED OPERATION 4: DELETE BY VALUE
  // ==========================================================================
  const handleDeleteByValue = async () => {
    if (!deleteValue.trim()) return;
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const targetVal = deleteValue.trim();
    let foundIdx = -1;

    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr 📍"] });
      setScanningIndex(i);
      setStepCommentary(`[Delete by Value] Inspecting Node [${i}] (value: ${nodes[i].value}) vs "${targetVal}"...`);
      addLog(`[deleteByValue] Checking node [${i}]: data (${nodes[i].value}) == target (${targetVal})?`);
      await sleep(animationSpeed);

      if (nodes[i].value.toString() === targetVal) {
        foundIdx = i;
        break;
      }
    }

    if (isCancelledRef.current) return;

    if (foundIdx === -1) {
      setStepCommentary(`[Delete by Value] Target "${targetVal}" was NOT found in the list.`);
      addLog(`[deleteByValue] Value "${targetVal}" not found. No nodes removed.`);
      clearPointers();
      setIsProcessing(false);
      return;
    }

    const targetAddr = nodes[foundIdx].address;
    // Found node: highlight for removal
    setTargetIndex(foundIdx);
    setPointerMap({ [foundIdx]: ["TARGET TO FREE"] });
    setStepCommentary(`[Delete by Value] Target found at ${targetAddr} (index [${foundIdx}])! Bypassing links & calling free(${targetAddr})...`);
    addLog(`[deleteByValue] del=${targetAddr}: del->prev->next = del->next; del->next->prev = del->prev; free(${targetAddr});`);
    await sleep(animationSpeed * 1.3);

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

  // Quick delete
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
    setStepCommentary("Doubly linked list cleared. Head and Tail are NULL.");
    addLog("[clearList] All nodes freed. Head and Tail set to NULL.");
  }, []);

  // Generate 5 Random Nodes with realistic non-contiguous heap addresses
  const handleGenerateRandom = useCallback(() => {
    const used = new Set();
    const randomVals = Array.from({ length: 5 }, () => Math.floor(Math.random() * 90) + 10);
    const newNodes = randomVals.map((v, i) => {
      const address = createScatteredDllHeapAddress(used);
      used.add(address);
      return { id: `dll_rand_${Date.now()}_${i}`, value: v, address };
    });
    setNodes(newNodes);
    setFreedAddresses([]);
    clearPointers();
    setError("");
    setStepCommentary("Allocated 5 non-contiguous random DLL heap blocks.");
    addLog(`[generateRandom] Allocated 5 scattered blocks: ${newNodes.map(n => `${n.value}@${n.address}`).join(" ⇄ ")}.`);
  }, []);

  // ==========================================================================
  // ANIMATED OPERATION 5: FORWARD & BACKWARD TRAVERSALS
  // ==========================================================================
  const handleForwardTraversal = async () => {
    if (nodes.length === 0 || isProcessing) return;
    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");
    addLog("[forwardTraversal] Starting Head → Tail traversal (using curr = curr->next)...");

    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr ➡️"] });
      setScanningIndex(i);
      setActiveForwardArrow(i);
      setStepCommentary(`[Forward Traversal] At Node [${i}] (${nodes[i].value}). Next address: ${getNodeAddresses(i).nextAddress}`);
      addLog(`[forwardTraversal] Visiting [${i}] data=${nodes[i].value} (next=${getNodeAddresses(i).nextAddress}).`);
      await sleep(animationSpeed);
    }

    if (isCancelledRef.current) return;
    setStepCommentary("Forward traversal completed! Reached Tail (next == NULL).");
    await sleep(400);
    clearPointers();
    setIsProcessing(false);
  };

  const handleBackwardTraversal = async () => {
    if (nodes.length === 0 || isProcessing) return;
    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");
    addLog("[backwardTraversal] Starting Tail → Head traversal (using curr = curr->prev)...");

    for (let i = nodes.length - 1; i >= 0; i--) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["curr ⬅️"] });
      setScanningIndex(i);
      setActiveBackwardArrow(i > 0 ? i - 1 : null);
      setStepCommentary(`[Backward Traversal] At Node [${i}] (${nodes[i].value}). Prev address: ${getNodeAddresses(i).prevAddress}`);
      addLog(`[backwardTraversal] Visiting [${i}] data=${nodes[i].value} (prev=${getNodeAddresses(i).prevAddress}).`);
      await sleep(animationSpeed);
    }

    if (isCancelledRef.current) return;
    setStepCommentary("Backward traversal completed! Reached Head (prev == NULL).");
    await sleep(400);
    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 6: BIDIRECTIONAL SEARCH (Meet in the Middle O(N/2))
  // ==========================================================================
  const handleBidirectionalSearch = async () => {
    if (!searchTerm.trim()) {
      setError("Please enter a value to search.");
      return;
    }
    if (nodes.length === 0 || isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");

    const targetVal = searchTerm.trim().toLowerCase();
    let left = 0;
    let right = nodes.length - 1;
    let matchIdx = -1;

    addLog(`[bidirectionalSearch] Scanning simultaneously from Head [0] and Tail [${right}]...`);

    while (left <= right) {
      if (isCancelledRef.current) return;

      const pMap = {};
      pMap[left] = ["left ➡️"];
      pMap[right] = ["right ⬅️"];
      if (left === right) pMap[left] = ["left ➡️ & right ⬅️"];

      setPointerMap(pMap);
      setStepCommentary(
        `[Bidirectional Search] Left at [${left}] (${nodes[left].value}), Right at [${right}] (${nodes[right].value}). Scanning in parallel...`
      );
      addLog(`[bidirectionalSearch] Checking left [${left}] & right [${right}] against target "${targetVal}".`);
      await sleep(animationSpeed * 1.1);

      if (nodes[left].value.toString().toLowerCase() === targetVal) {
        matchIdx = left;
        break;
      }
      if (nodes[right].value.toString().toLowerCase() === targetVal) {
        matchIdx = right;
        break;
      }

      left++;
      right--;
    }

    if (isCancelledRef.current) return;

    if (matchIdx !== -1) {
      setTargetIndex(matchIdx);
      setPointerMap({ [matchIdx]: ["TARGET FOUND! 🎯"] });
      setStepCommentary(`🎯 Target "${searchTerm}" FOUND at index [${matchIdx}] in just ${Math.ceil(nodes.length / 2)} iterations!`);
      addLog(`[bidirectionalSearch] Target found at index [${matchIdx}]. 2x faster than singly linked list!`);
    } else {
      setStepCommentary(`❌ Target "${searchTerm}" not found in the list.`);
      addLog(`[bidirectionalSearch] Target not found after meeting in the middle.`);
    }

    await sleep(animationSpeed * 1.5);
    clearPointers();
    setIsProcessing(false);
  };

  // ==========================================================================
  // ANIMATED OPERATION 7: IN-PLACE REVERSAL (Swap prev & next)
  // ==========================================================================
  const handleReverseDLL = async () => {
    if (nodes.length <= 1) {
      setError("Need at least 2 nodes to demonstrate DLL reversal.");
      return;
    }
    if (isProcessing) return;

    setIsProcessing(true);
    isCancelledRef.current = false;
    setError("");
    addLog("[reverseDLL] Reversing Doubly Linked List by swapping (prev, next) on every node...");

    for (let i = 0; i < nodes.length; i++) {
      if (isCancelledRef.current) return;
      setPointerMap({ [i]: ["SWAPPING ⇄"] });
      setScanningIndex(i);

      setStepCommentary(
        `[Reverse DLL - Node ${i}] Swapping prev and next pointers for Node [${i}] (${nodes[i].value})...`
      );
      addLog(`[reverseDLL] Node [${i}]: temp=prev; prev=next; next=temp;`);
      await sleep(animationSpeed * 1.1);
    }

    if (isCancelledRef.current) return;

    // Flip the array to finalize reversed list
    setNodes((prev) => [...prev].reverse());
    setStepCommentary("🎉 Doubly Linked List In-Place Reversal Complete! Head and Tail exchanged.");
    addLog("[reverseDLL] Completed! Old tail is now head; all bidirectional links inverted.");

    await sleep(500);
    clearPointers();
    setIsProcessing(false);
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const currentAlgo = DLL_ALGORITHMS[selectedAlgoKey] || DLL_ALGORITHMS.insert_head;

  const inspectedIdx = nodes.length > 0 ? Math.max(0, nodes.findIndex((n) => n.id === selectedNodeId)) : -1;
  const inspectedNode = inspectedIdx >= 0 ? nodes[inspectedIdx] : null;
  const inspectedPrevAddr = inspectedIdx > 0 ? nodes[inspectedIdx - 1].address : "NULL";
  const inspectedNextAddr =
    inspectedIdx >= 0 && inspectedIdx < nodes.length - 1 ? nodes[inspectedIdx + 1].address : "NULL";

  const cDllStructCode = [
    "typedef struct Node {",
    "    struct Node *prev;  // +0x00 (8 bytes, 64-bit ptr)",
    "    int data;           // +0x08 (4 bytes payload)",
    "    // 4-byte padding   // +0x0C (alignment)",
    "    struct Node *next;  // +0x10 (8 bytes, 64-bit ptr)",
    "} Node;                 // sizeof(Node) == 24 bytes",
    "",
    "// Heap allocation (non-contiguous):",
    "Node *ptr = (Node *)malloc(sizeof(Node));",
    inspectedNode
      ? `// Inspecting [${inspectedIdx}] @ ${inspectedNode.address}:`
      : "// List is empty (head == tail == NULL)",
    inspectedNode
      ? `ptr->prev = ${inspectedPrevAddr === "NULL" ? "NULL" : `(Node *)${inspectedPrevAddr}`};`
      : "Node *head = NULL, *tail = NULL;",
    inspectedNode
      ? `ptr->data = ${inspectedNode.value};`
      : "// Click 'Random 5' or insert a node",
    inspectedNode
      ? `ptr->next = ${inspectedNextAddr === "NULL" ? "NULL" : `(Node *)${inspectedNextAddr}`};`
      : ""
  ].filter(Boolean).join("\n");

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-3 sm:p-6 md:p-8 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="w-full max-w-7xl flex-1 flex flex-col space-y-6">

        {/* ================================================================== */}
        {/* TOP HEADER & CONTROLS */}
        {/* ================================================================== */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-semibold font-mono tracking-wider">
                DSA STUDIO · DOUBLY LINKED LIST
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-pink-300 tracking-tight">
              Doubly Linked List Visualizer &amp; Algorithm Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Interactive bi-directional memory chain playground with dual pointers (prev &amp; next), meet-in-the-middle searches, and optional expert algorithmic breakdown.
            </p>
          </div>

          {/* Toggle Node Struct & Expert Algorithm Panel Buttons */}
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
                    DLL / O(1)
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
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-cyan-300 font-bold text-base sm:text-lg">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <h2>Doubly Linked List Expert Algorithms &amp; C Implementation</h2>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    Select an operation below to explore bidirectional pointer logic:
                  </span>
                </div>

                {/* Operation Selector Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {Object.values(DLL_ALGORITHMS).map((algo) => (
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
                        <Zap className="w-4 h-4" /> Bidirectional Pointer Logic:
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
                        <div className="text-[11px] text-slate-400 italic">
                          In DLL, for every node X (except boundaries): X-&gt;next-&gt;prev == X and X-&gt;prev-&gt;next == X!
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sub-tab 4: Pitfalls */}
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
        {/* INTERACTIVE CONTROLS TOOLBAR & SPEED CONTROLLER */}
        {/* ================================================================== */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <span>🎮</span> Operations &amp; Animation Controller
            </span>

            {/* Animation Speed Selector & Controls */}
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

          {/* Operation Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs sm:text-sm">
            
            {/* Insert Block (5 cols) */}
            <div className="md:col-span-5 flex flex-wrap items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
              <input
                type="text"
                value={inputValue}
                disabled={isProcessing}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Value (e.g. 50)"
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

            {/* Insert At Index (4 cols) */}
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
                Insert at Index (4-Ptr)
              </button>
            </div>

            {/* Delete By Value (3 cols) */}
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
                <Trash2 className="w-3.5 h-3.5" /> Delete Val
              </button>
            </div>

          </div>

          {/* Bi-directional Action Buttons & Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-800/60">
            {/* Meet-in-the-Middle Search */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  disabled={isProcessing}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleBidirectionalSearch()}
                  placeholder="Target & hit Meet-in-Middle..."
                  className="pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-amber-400 w-52 disabled:opacity-50"
                />
              </div>
              <button
                onClick={handleBidirectionalSearch}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold rounded-lg text-xs transition shadow flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" /> Meet in Middle
              </button>
            </div>

            {/* Traversal & Reversal Actions */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={handleForwardTraversal}
                disabled={isProcessing}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg transition border border-slate-700 flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <ArrowRight className="w-3.5 h-3.5" /> Head → Tail
              </button>
              <button
                onClick={handleBackwardTraversal}
                disabled={isProcessing}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-rose-300 rounded-lg transition border border-slate-700 flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Tail → Head
              </button>
              <button
                onClick={handleReverseDLL}
                disabled={isProcessing}
                className="px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg transition shadow flex items-center gap-1 cursor-pointer font-semibold disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reverse DLL (Swap Ptrs)</span>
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
        {/* VISUALIZATION CANVAS (Flex wrapping chain with dual next/prev arrows) */}
        {/* ================================================================== */}
        <section className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
          
          {/* Live Step Commentary Pill */}
          <div className="bg-gradient-to-r from-cyan-950/80 via-slate-950 to-indigo-950/80 border border-cyan-500/40 rounded-2xl p-3.5 font-mono text-xs sm:text-sm text-cyan-200 flex items-center gap-3 shadow-inner">
            <span className="text-lg animate-pulse">⚡</span>
            <div className="flex-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 block mb-0.5">
                Live Doubly Linked Pointer State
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
              <span>⇄</span> Bi-Directional Memory Chain (Non-Contiguous Heap Blocks)
            </span>
            <div className="flex items-center gap-3">
              <span>Head: <strong className="text-emerald-400">{nodes.length > 0 ? nodes[0].address : "NULL"}</strong></span>
              <span>Tail: <strong className="text-purple-400">{nodes.length > 0 ? nodes[nodes.length - 1].address : "NULL"}</strong></span>
              <span>Nodes: <strong className="text-cyan-300">{nodes.length}</strong></span>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-slate-950/90 rounded-2xl border border-slate-800/80 min-h-[320px] overflow-x-auto flex items-center">
            {nodes.length === 0 ? (
              <div className="w-full text-center py-16 space-y-2">
                <div className="text-3xl text-slate-600">∅</div>
                <p className="text-slate-400 text-sm font-mono">Doubly Linked List is currently EMPTY (head == tail == NULL).</p>
                <p className="text-xs text-slate-500">Use the toolbar above to prepend, append, or generate random nodes.</p>
              </div>
            ) : (
              <motion.div layout className="flex flex-wrap items-center gap-y-8 py-4">
                
                {/* Left NULL Ground Symbol for Head->prev */}
                <motion.div layout className="flex-shrink-0 flex flex-col items-center select-none pr-1">
                  <div className="h-8 mb-1" />
                  <div className="text-[10px] font-mono text-rose-400/80 mb-1">Head Prev</div>
                  <div className="px-3.5 py-2.5 bg-slate-900 border-2 border-dashed border-rose-500/50 rounded-xl text-center shadow-md">
                    <div className="text-[8px] font-mono text-rose-400">GROUND</div>
                    <div className="text-xs font-bold text-rose-300 font-mono">NULL ⟵</div>
                  </div>
                </motion.div>

                <AnimatePresence mode="popLayout">
                  {nodes.map((node, index) => {
                    const { nodeAddress, prevAddress, nextAddress } = getNodeAddresses(index);

                    // Gather active pointers
                    const activePtrs = [];
                    if (index === 0) activePtrs.push("HEAD");
                    if (index === nodes.length - 1) activePtrs.push("TAIL");
                    if (pointerMap[index]) activePtrs.push(...pointerMap[index]);

                    const isScanning = scanningIndex === index;
                    const isTarget = targetIndex === index;
                    const isFwdActive = activeForwardArrow === index;
                    const isBwdActive = activeBackwardArrow === index;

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
                        <VisualDLLNode
                          id={node.id}
                          value={node.value}
                          index={index}
                          totalNodes={nodes.length}
                          nodeAddress={nodeAddress}
                          prevAddress={prevAddress}
                          nextAddress={nextAddress}
                          onDelete={handleDeleteAtIndex}
                          onSelect={() => setSelectedNodeId(node.id)}
                          isSelected={inspectedNode?.id === node.id}
                          isHighlighted={false}
                          activePointers={activePtrs}
                          isTarget={isTarget}
                          isScanning={isScanning}
                        />

                        {/* Dual Arrows (Forward & Backward) between nodes */}
                        {index < nodes.length - 1 && (
                          <DualAnimatedArrow
                            isActiveForward={isFwdActive}
                            isActiveBackward={isBwdActive}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Right NULL Ground Symbol for Tail->next */}
                <motion.div layout className="flex-shrink-0 flex flex-col items-center select-none pl-1">
                  <div className="h-8 mb-1" />
                  <div className="text-[10px] font-mono text-cyan-400/80 mb-1">Tail Next</div>
                  <div className="px-3.5 py-2.5 bg-slate-900 border-2 border-dashed border-cyan-500/50 rounded-xl text-center shadow-md">
                    <div className="text-[8px] font-mono text-cyan-400">GROUND</div>
                    <div className="text-xs font-bold text-cyan-300 font-mono">⟶ NULL</div>
                  </div>
                </motion.div>

              </motion.div>
            )}
          </div>
        </section>

        {/* ================================================================== */}
        {/* C LANGUAGE DOUBLY NODE STRUCTURE VIEWER (struct Node) */}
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
                      C Language DLL Node Structure (<code className="text-emerald-300 font-mono">struct Node</code>)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Click any node above to inspect its live <code className="text-rose-300">prev</code>, <code className="text-white">data</code>, and <code className="text-cyan-300">next</code> values in C.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(cDllStructCode);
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
                  <pre className="text-emerald-200 leading-relaxed whitespace-pre">{cDllStructCode}</pre>
                </div>

                <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
                      Live Selected Heap Node
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 font-mono text-cyan-300 text-[11px]">
                      {inspectedNode ? `[${inspectedIdx}] @ ${inspectedNode.address}` : "NULL"}
                    </span>
                  </div>

                  {inspectedNode ? (
                    <div className="space-y-1.5 font-mono text-[11px]">
                      <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-slate-400">&amp;node (Heap Addr)</span>
                        <span className="text-cyan-300 font-bold">{inspectedNode.address}</span>
                      </div>
                      <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                        <span className="text-slate-400">node-&gt;prev (8B ptr)</span>
                        <span className={inspectedPrevAddr === "NULL" ? "text-rose-400 font-bold" : "text-rose-300 font-bold"}>
                          {inspectedPrevAddr}
                        </span>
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
                      No active node in memory (head == tail == NULL).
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
                <Terminal className="w-4 h-4" /> Live C Pointer Execution Trace Console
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
                <span>64-Bit DLL Node Memory Architecture</span>
              </span>
              <span className="font-mono text-emerald-400 text-[10px] font-bold">24 Bytes Total</span>
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-rose-300">• struct Node *prev</span>
                  <span className="text-slate-400">8 bytes (64-bit address)</span>
                </div>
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
                💡 <strong className="text-slate-200">Non-Contiguous 24-Byte Blocks:</strong> Each <code className="text-cyan-300 font-mono">malloc()</code> allocates scattered 24-byte heap blocks whose addresses persist across insertions, deletions, and pointer reversals.
              </div>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
