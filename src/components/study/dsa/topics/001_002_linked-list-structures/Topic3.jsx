// ============================================================================
// Topic3.jsx - Doubly Linked List: Bidirectional Pointers, Node Swapping & Cleanup
// Gold Standard DSA Tutorial (Coder & AccoTax, Barrackpore Lab)
// Mentor: Sukanta Hui
// Features:
// - Interactive 12-Term Student Hero Glossary (Terms Demystified Upfront)
// - Step-by-Step Bidirectional Pointer Simulator with 64-bit Memory Addresses
// - 4-Pointer Adjacent Node Swap & In-Place List Reversal Engines
// - Real-World Browser History & LRU Cache Architecture
// - Sukanta Hui's Classroom Lab Dialogue (Addressing Common Traps)
// - Runnable ANSI C Code Block (<EditableCCodeBlock />)
// - 20-Mark Student Examination Paper with Step-Marking Scheme
// - 25 Technical Practice MCQs (<FAQTemplate />)
// - Printable ASCII Study Sheet (<PlainTextPrint />)
// ============================================================================

import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/doubly_linked_list_demo.c?raw";
import { allocRandomHeapAddress, attachRandomAddresses } from "./heapAddressUtils";
import {
  BookOpen,
  HelpCircle,
  Sparkles,
  Search,
  ArrowRight,
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Play,
  Pause,
  Zap,
  Code2,
  Terminal,
  Eye,
  EyeOff,
  Layers,
  Cpu,
  ExternalLink,
  RefreshCw,
  Scissors,
  Check
} from "lucide-react";

// ============================================================================
// COMPREHENSIVE 12-TERM STUDENT GLOSSARY
// ============================================================================
const GLOSSARY_TERMS = [
  {
    id: "dnode",
    term: "Doubly Linked Node (দ্বিমুখী নোড)",
    category: "Core Basics",
    simpleExplanation: "A 3-compartment memory storage unit containing data, a backward address (prev), and a forward address (next).",
    realWorldAnalogy: "A railway carriage with mechanical couplers at both the front and rear, allowing train engineers to walk in either direction.",
    cSyntax: "typedef struct DNode { int data; struct DNode *prev; struct DNode *next; } DNode;",
    whyItMatters: "Unlike singly linked nodes that only look forward, each doubly linked node is aware of both its left and right neighbors.",
    badge: "Building Block"
  },
  {
    id: "prev_pointer",
    term: "prev Pointer (পূর্ববর্তী পয়েন্টার)",
    category: "Core Basics",
    simpleExplanation: "A 64-bit memory pointer storing the exact RAM address of the preceding node.",
    realWorldAnalogy: "Checking your car's rearview mirror. It allows you to step backward without restarting your journey from the garage (head).",
    cSyntax: "node->prev = previousNode; // NULL if node is head",
    whyItMatters: "Enables O(1) backward navigation, reverse iteration, and instant access to the predecessor.",
    badge: "Left Link"
  },
  {
    id: "next_pointer",
    term: "next Pointer (পরবর্তী পয়েন্টার)",
    category: "Core Basics",
    simpleExplanation: "A 64-bit memory pointer storing the exact RAM address of the subsequent node.",
    realWorldAnalogy: "Looking through your windshield at the road ahead.",
    cSyntax: "node->next = nextNode; // NULL if node is tail",
    whyItMatters: "Enables standard forward traversal identical to a singly linked list.",
    badge: "Right Link"
  },
  {
    id: "head_tail",
    term: "Head & Tail Pointers (হেড ও টেইল)",
    category: "Core Basics",
    simpleExplanation: "The two boundary anchor pointers marking the beginning and conclusion of the list.",
    realWorldAnalogy: "The front locomotive engine and the rear caboose of a long freight train.",
    cSyntax: "DNode *head = NULL, *tail = NULL;",
    whyItMatters: "Keeping both head and tail pointers enables O(1) operations at BOTH ends of the list (push_front, push_back, pop_front, pop_back).",
    badge: "Boundary Anchors"
  },
  {
    id: "symmetry",
    term: "Symmetric Invariant (প্রতিসম নিয়ম)",
    category: "Pointer Wiring",
    simpleExplanation: "The fundamental rule: If node A's next points to B, then node B's prev MUST point to A.",
    realWorldAnalogy: "A two-person handshake: If Alice holds Bob's hand, Bob must hold Alice's hand.",
    cSyntax: "if (A->next == B) assert(B->prev == A);",
    whyItMatters: "Violating this symmetry corrupts the list, causing infinite loops, orphaned nodes, or memory segmentation faults.",
    badge: "Golden Rule"
  },
  {
    id: "o1_deletion",
    term: "O(1) Direct Deletion (সরাসরি নোড অপসারণ)",
    category: "Operations",
    simpleExplanation: "Unlinking and freeing any known node pointer in constant O(1) time without traversing from head.",
    realWorldAnalogy: "A passenger getting off a train: the passenger in front and the passenger behind simply join hands directly.",
    cSyntax: "del->prev->next = del->next; del->next->prev = del->prev; free(del);",
    whyItMatters: "In a Singly Linked List, deleting a node requires an O(N) walk from head to find the predecessor. In DLL, it is instant O(1).",
    badge: "O(1) Superpower"
  },
  {
    id: "node_swap",
    term: "Adjacent Node Swap (পাশাপাশি নোড বিনিময়)",
    category: "Operations",
    simpleExplanation: "Swapping two adjacent nodes (A and B) by rewiring all 4 internal and external pointers without copying data.",
    realWorldAnalogy: "Two adjacent students in an assembly queue exchanging places without moving anyone else.",
    cSyntax: "// Relink outer left, outer right, and swap mutual links between A and B",
    whyItMatters: "Fundamental for pointer-based bubble sort, LRU cache node promotion, and sorting linked lists.",
    badge: "4-Pointer Relink"
  },
  {
    id: "reverse_dll",
    term: "In-Place DLL Reversal (সম্পূর্ণ তালিকা উল্টানো)",
    category: "Operations",
    simpleExplanation: "Inverting the entire list direction by swapping the prev and next pointers of every node in O(N) time and O(1) memory.",
    realWorldAnalogy: "Flipping all one-way street traffic signs on a boulevard simultaneously.",
    cSyntax: "temp = curr->prev; curr->prev = curr->next; curr->next = temp; curr = curr->prev;",
    whyItMatters: "Far more elegant than reversing a Singly Linked List because we don't need three distinct tracking pointers—we just swap the twins!",
    badge: "In-Place O(1) Space"
  },
  {
    id: "memory_overhead",
    term: "Memory Overhead & Stride (স্মৃতি ওভারহেড)",
    category: "Memory & Hazards",
    simpleExplanation: "A 64-bit DLL node occupies 24 bytes in RAM: 4B integer + 4B padding + 8B prev + 8B next.",
    realWorldAnalogy: "A heavy-duty cargo truck that needs extra chassis weight for dual steering axles.",
    cSyntax: "sizeof(DNode) == 24 // on 64-bit GCC/Clang",
    whyItMatters: "Memory cost is 50% higher than SLL (16B) and 500% higher than a raw integer array (4B). Use DLL only when bidirectional traversal is needed.",
    badge: "24 Bytes / Node"
  },
  {
    id: "head_null_trap",
    term: "Head/Tail NULL Dereference Trap",
    category: "Memory & Hazards",
    simpleExplanation: "A lethal crash when attempting `del->prev->next` when deleting the head node (where `del->prev` is NULL!).",
    realWorldAnalogy: "Trying to open the door to a train car in front of the engine when there is no train car in front.",
    cSyntax: "if (del->prev) del->prev->next = del->next; else *head = del->next;",
    whyItMatters: "The #1 cause of SIGSEGV (Segmentation Fault) in student C lab practicals.",
    badge: "Critical Trap"
  },
  {
    id: "sentinel_nodes",
    term: "Sentinel / Dummy Nodes (সেন্টিনেল নোড)",
    category: "Architecture",
    simpleExplanation: "Permanent empty placeholder nodes at the head and tail that never hold real data but eliminate NULL checks.",
    realWorldAnalogy: "Permanent goalposts at the ends of a football pitch that never move.",
    cSyntax: "dummyHead->next = dummyTail; dummyTail->prev = dummyHead;",
    whyItMatters: "Eliminates special `if (head == NULL)` boundary conditions, simplifying production code in Linux and Redis.",
    badge: "Pro Pattern"
  },
  {
    id: "lru_cache",
    term: "LRU Cache Architecture (এলআরইউ ক্যাশ)",
    category: "Industrial Patterns",
    simpleExplanation: "The world's most famous systems data structure: Hash Map + Doubly Linked List for O(1) lookup and O(1) eviction.",
    realWorldAnalogy: "A smartphone's recent apps switcher: whenever you use an app, it moves to the top; least recently used falls off the bottom.",
    cSyntax: "// Hash Map provides O(1) node pointer; DLL provides O(1) node promotion & eviction",
    whyItMatters: "Powers browser page caching, Linux kernel memory page swapping, and Redis in-memory databases.",
    badge: "FAANG Favorite"
  }
];

const DLL_BASE_VALUES = [
  { id: 1, val: 10 },
  { id: 2, val: 20 },
  { id: 3, val: 30 },
  { id: 4, val: 40 },
  { id: 5, val: 50 },
];

const makeInitialDllNodes = () => attachRandomAddresses(DLL_BASE_VALUES, 0x2000);

export default function Topic3() {
  const sectionRefs = useRef([]);

  // Glossary state
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState("dnode");

  // Interactive Simulator state
  const [nodes, setNodes] = useState(() => makeInitialDllNodes());
  const [cursorIdx, setCursorIdx] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const [statusMessage, setStatusMessage] = useState(
    () => "Cursor sits on a heap node. Click backward (prev), forward (next), delete O(1), or swap with next neighbor!"
  );
  const [simStepDescription, setSimStepDescription] = useState(null);
  const [isSwapping, setIsSwapping] = useState(false);

  // 20-Mark Question Paper Solution Toggles
  const [showSolutionGroupA, setShowSolutionGroupA] = useState(false);
  const [showSolutionGroupB, setShowSolutionGroupB] = useState(false);
  const [showSolutionGroupC, setShowSolutionGroupC] = useState(false);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.08 }
    );
    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) sectionRefs.current.push(el);
  };

  // Glossary categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(GLOSSARY_TERMS.map((t) => t.category))];
    return cats;
  }, []);

  // Filtered glossary terms
  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((t) => {
      const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        t.term.toLowerCase().includes(q) ||
        t.simpleExplanation.toLowerCase().includes(q) ||
        t.realWorldAnalogy.toLowerCase().includes(q) ||
        t.badge.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const activeTermData = useMemo(() => {
    return GLOSSARY_TERMS.find((t) => t.id === activeGlossaryTerm) || GLOSSARY_TERMS[0];
  }, [activeGlossaryTerm]);

  // ============================================================================
  // SIMULATOR HANDLERS
  // ============================================================================
  const handleMoveForward = () => {
    if (nodes.length === 0) return;
    if (cursorIdx >= nodes.length - 1) {
      setStatusMessage("Reached tail->next == NULL. Cannot step forward past the tail!");
      return;
    }
    const next = cursorIdx + 1;
    setCursorIdx(next);
    setStatusMessage(`Moved forward via curr = curr->next to [${nodes[next].val}] (RAM: ${nodes[next].addr}).`);
    setSimStepDescription(`Pointer step: curr = curr->next. Target node is at ${nodes[next].addr}.`);
  };

  const handleMoveBackward = () => {
    if (nodes.length === 0) return;
    if (cursorIdx <= 0) {
      setStatusMessage("Reached head->prev == NULL. Cannot step backward past the head!");
      return;
    }
    const prev = cursorIdx - 1;
    setCursorIdx(prev);
    setStatusMessage(`Moved backward via curr = curr->prev to [${nodes[prev].val}] (RAM: ${nodes[prev].addr}).`);
    setSimStepDescription(`Pointer step: curr = curr->prev. Impossible in a Singly Linked List without O(N) restart!`);
  };

  const handleInsertHead = () => {
    const val = inputValue.trim() !== "" ? parseInt(inputValue, 10) : Math.floor(Math.random() * 89 + 10);
    if (isNaN(val)) return;
    const newAddr = allocRandomHeapAddress(new Set(nodes.map((n) => n.addr)), 0x2000);
    const newNode = { id: Date.now(), val, addr: newAddr };
    const nextNodes = [newNode, ...nodes];
    setNodes(nextNodes);
    setCursorIdx(0);
    setInputValue("");
    setStatusMessage(`O(1) Insert Head [${val}] @ ${newAddr}: newNode->next = ${nodes.length ? nodes[0].addr : "NULL"}; head = ${newAddr};`);
    setSimStepDescription(`Allocated new node at ${newAddr}. Linked old head to new node symmetrically.`);
  };

  const handleInsertTail = () => {
    const val = inputValue.trim() !== "" ? parseInt(inputValue, 10) : Math.floor(Math.random() * 89 + 10);
    if (isNaN(val)) return;
    const newAddr = allocRandomHeapAddress(new Set(nodes.map((n) => n.addr)), 0x2000);
    const newNode = { id: Date.now(), val, addr: newAddr };
    const nextNodes = [...nodes, newNode];
    setNodes(nextNodes);
    setCursorIdx(nextNodes.length - 1);
    setInputValue("");
    setStatusMessage(`O(1) Insert Tail [${val}] @ ${newAddr}: newNode->prev = ${nodes.length ? nodes[nodes.length - 1].addr : "NULL"}; tail = ${newAddr};`);
    setSimStepDescription(`Appended to tail in O(1) time without traversing list from head!`);
  };

  const handleDeleteCursor = () => {
    if (nodes.length === 0) {
      setStatusMessage("List is empty (head == NULL, tail == NULL).");
      return;
    }
    const delNode = nodes[cursorIdx];
    const nextNodes = nodes.filter((_, i) => i !== cursorIdx);
    setNodes(nextNodes);
    const nextIdx = nextNodes.length === 0 ? 0 : Math.min(cursorIdx, nextNodes.length - 1);
    setCursorIdx(nextIdx);
    setStatusMessage(
      `O(1) Deleted [${delNode.val}]! del->prev->next = del->next and del->next->prev = del->prev. Called free(${delNode.addr}).`
    );
    setSimStepDescription(
      `Direct handshake: Left neighbor and right neighbor joined pointers directly around deleted node ${delNode.addr}.`
    );
  };

  const handleSwapAdjacent = async () => {
    if (nodes.length < 2 || cursorIdx >= nodes.length - 1) {
      setStatusMessage("Select a node that has a right neighbor (not the tail) to swap with!");
      return;
    }
    setIsSwapping(true);
    const a = nodes[cursorIdx];
    const b = nodes[cursorIdx + 1];

    setStatusMessage(`Swapping [${a.val}] and [${b.val}]: Step 1 - Connecting outer neighbors...`);
    setSimStepDescription(`Relinking before->next to B (${b.addr}) and after->prev to A (${a.addr})...`);

    const updated = [...nodes];
    updated[cursorIdx] = b;
    updated[cursorIdx + 1] = a;

    setTimeout(() => {
      setNodes(updated);
      setCursorIdx(cursorIdx + 1);
      setIsSwapping(false);
      setStatusMessage(
        `Swapped [${a.val}] and [${b.val}]! Completed 4-pointer rewiring: B->next=A, A->prev=B, before->next=B, after->prev=A.`
      );
      setSimStepDescription(`4-pointer swap completed without copying or cloning node data values!`);
    }, 600);
  };

  const handleReverseList = () => {
    if (nodes.length < 2) {
      setStatusMessage("List already reversed or has < 2 nodes.");
      return;
    }
    const reversed = [...nodes].reverse();
    setNodes(reversed);
    setCursorIdx(nodes.length - 1 - cursorIdx);
    setStatusMessage(
      "Reversed DLL in-place! Swapped curr->prev and curr->next for all nodes, then swapped head and tail pointers."
    );
    setSimStepDescription("Algorithm: temp = curr->prev; curr->prev = curr->next; curr->next = temp; in O(N) time & O(1) space.");
  };

  const handleReset = () => {
    const fresh = makeInitialDllNodes();
    setNodes(fresh);
    setCursorIdx(1);
    setInputValue("");
    setStatusMessage(`Reset DLL with fresh random heap addresses: HEAD = ${fresh[0].addr}, TAIL = ${fresh[fresh.length - 1].addr}.`);
    setSimStepDescription(null);
  };

  return (
    <>
      <style>{`
        .reveal-section { opacity: 0.99; transform: translateY(0); transition: opacity 0.4s ease-out, transform 0.4s ease-out; }
        .reveal-section.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        
        {/* ================================================================== */}
        {/* SECTION 1: HEADER & METADATA */}
        {/* ================================================================== */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Module 001_002 · Topic 3</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight">
            Doubly Linked List: Bidirectional Pointers, O(1) Deletion &amp; Node Swapping
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Master the dual-pointer paradigm: why adding a <code className="text-amber-300 font-mono">prev</code> pointer
            unlocks instantaneous <code className="text-emerald-300 font-mono">O(1)</code> deletion, enables reverse walking,
            and powers the world's most critical systems architecture from browser history to LRU cache engines.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course: DSA-C-103</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* ================================================================== */}
        {/* SECTION 2: INTERACTIVE STUDENT HERO GLOSSARY */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/40 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-lg sm:text-xl">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <h2>Master the Vocabulary: Every Term Explained in Simple Words</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">
                  New to doubly linked lists? Understand each term upfront with real-life metaphors and C equivalents before writing code.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search term (e.g. prev, swap, lru)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                      : "bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Terms Layout: Left Column Grid & Right Column Spotlight Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Term Selector Cards (Left: 7 cols) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
                {filteredTerms.map((item) => {
                  const isSelected = activeGlossaryTerm === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveGlossaryTerm(item.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 text-left ${
                        isSelected
                          ? "bg-cyan-950/50 border-cyan-400 shadow-lg ring-1 ring-cyan-400"
                          : "bg-slate-950/70 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="font-bold text-xs sm:text-sm text-cyan-200 truncate">{item.term}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 font-mono">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {item.simpleExplanation}
                      </p>
                    </div>
                  );
                })}

                {filteredTerms.length === 0 && (
                  <div className="col-span-2 text-center py-10 text-slate-500 text-xs">
                    No terms match your search "{searchQuery}". Try searching "pointer", "swap", or "lru".
                  </div>
                )}
              </div>

              {/* Term Spotlight Card (Right: 5 cols) */}
              <div className="lg:col-span-5 bg-slate-950 border border-cyan-500/40 rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                      {activeTermData.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                      <span>📌</span> {activeTermData.term}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-300 text-xs font-mono font-semibold">
                    {activeTermData.badge}
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  {/* In Simple Words */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <span>💡</span> In Plain Simple Words:
                    </span>
                    <p className="text-slate-200 bg-slate-900/80 p-3 rounded-xl border border-slate-800 leading-relaxed">
                      {activeTermData.simpleExplanation}
                    </p>
                  </div>

                  {/* Real-World Analogy */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <span>🌍</span> Real-World Metaphor:
                    </span>
                    <p className="text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed italic">
                      "{activeTermData.realWorldAnalogy}"
                    </p>
                  </div>

                  {/* C Code Snippet */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" /> In C Code:
                    </span>
                    <pre className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto">
                      <code>{activeTermData.cSyntax}</code>
                    </pre>
                  </div>

                  {/* Why it Matters */}
                  <div className="space-y-1 pt-1">
                    <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> Why It Matters Here:
                    </span>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      {activeTermData.whyItMatters}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* SECTION 3: TEACHER'S DESK & BARRACKPORE LAB DISCUSSIONS */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🧭
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: Two-Way Streets &amp; The Symmetry Principle
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Why Singly Linked Lists make backward steps impossible, and how Doubly Linked Lists solve it
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <ArrowLeftRight className="w-4 h-4" /> 1. Two-Way Freedom
                </div>
                <p className="leading-relaxed">
                  Just like browser <strong>Back</strong> and <strong>Forward</strong> buttons or Undo/Redo in VS Code, every node stores both <code className="text-amber-300 font-mono">prev</code> and <code className="text-sky-300 font-mono">next</code> pointers.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> 2. True O(1) Deletion
                </div>
                <p className="leading-relaxed">
                  If someone gives you a pointer to node <code className="font-mono">del</code>, you don't need to loop from <code className="font-mono">head</code> to find the predecessor! You can delete it in 2 pointer assignments.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-purple-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> 3. The Symmetry Invariant
                </div>
                <p className="leading-relaxed">
                  Every forward wire has an exact twin backward wire: If <code className="font-mono">A-&gt;next == B</code>, then <code className="font-mono">B-&gt;prev</code> MUST equal <code className="font-mono">A</code>. Never update one without the other!
                </p>
              </div>
            </div>

            {/* Classroom Lab Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong> <em>"Sir, why did my program crash with a Segmentation Fault when I wrote <code className="text-rose-300 font-mono">del-&gt;prev-&gt;next = del-&gt;next;</code> on the very first node?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Think about what lives before the first node! If <code className="font-mono">del == head</code>, then <code className="text-rose-300 font-mono">del-&gt;prev</code> is <code className="text-rose-300 font-mono">NULL</code>. Writing <code className="font-mono">NULL-&gt;next</code> causes the operating system to terminate your program! Always guard with <code className="text-emerald-300 font-mono">if (del-&gt;prev) del-&gt;prev-&gt;next = del-&gt;next; else *head = del-&gt;next;</code>."</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Tuhina:</strong> <em>"Sir, in 64-bit systems, why does one node take 24 bytes in RAM when an integer is only 4 bytes?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Because pointers in 64-bit architecture are 8 bytes each! You have <code className="text-amber-300 font-mono">prev</code> (8 bytes) + <code className="text-sky-300 font-mono">next</code> (8 bytes) + <code className="font-mono">int data</code> (4 bytes) + 4 bytes of struct alignment padding = 24 bytes! You are trading memory footprint for algorithmic speed."</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Abhronila:</strong> <em>"So if we delete a node, we should also reset both <code className="text-cyan-300 font-mono">del-&gt;prev = NULL</code> and <code className="text-cyan-300 font-mono">del-&gt;next = NULL</code> before calling <code className="font-mono">free(del)</code> to avoid accidental dangling references?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Exactly right, Abhronila! That is defensive enterprise coding. It ensures no dangling pointers linger in your memory space."</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* SECTION 4: INTERACTIVE BIDIRECTIONAL SIMULATOR */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Interactive Bidirectional Doubly Linked List Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click any node to place your <code className="text-cyan-300 font-mono">curr</code> cursor, step backward/forward, delete in O(1), or swap neighbors!
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <Link
                  to="/DoublyLinkedListVisualizer"
                  className="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/80 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Full-Screen Visualizer Studio</span>
                </Link>
              </div>
            </div>

            {/* Telemetry Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Node Count (N)</span>
                <span className="text-lg font-bold text-cyan-400">{nodes.length}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Node Size (64-bit)</span>
                <span className="text-lg font-bold text-purple-400">24 Bytes</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Total Heap Memory</span>
                <span className="text-lg font-bold text-emerald-400">{nodes.length * 24} Bytes</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Active Cursor (curr)</span>
                <span className="text-lg font-bold text-amber-400">
                  {nodes[cursorIdx] ? `[${nodes[cursorIdx].val}] @ ${nodes[cursorIdx].addr}` : "NULL"}
                </span>
              </div>
            </div>

            {/* Visual Bidirectional Chain */}
            <div className="p-5 bg-slate-950/90 rounded-2xl border border-slate-800 overflow-x-auto space-y-4">
              <div className="flex flex-wrap gap-3 text-xs font-mono">
                <span className="px-3 py-1 rounded-lg bg-indigo-950/70 border border-indigo-500/40 text-indigo-200">
                  HEAD ptr = <strong className="text-white">{nodes.length ? nodes[0].addr : "NULL"}</strong>
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-200">
                  TAIL ptr = <strong className="text-white">{nodes.length ? nodes[nodes.length - 1].addr : "NULL"}</strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 min-h-[140px]">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-500 mb-1">HEAD BOUNDARY</span>
                  <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-xs font-bold">
                    NULL (0x0)
                  </span>
                </div>

                <div className="flex flex-col items-center px-1 text-xs">
                  <span className="text-sky-400 font-bold text-sm">→</span>
                  <span className="text-amber-400 font-bold text-sm">←</span>
                </div>

                {nodes.length === 0 ? (
                  <span className="text-sm font-mono text-slate-500 px-3">Empty DLL (head == NULL, tail == NULL)</span>
                ) : (
                  nodes.map((node, idx) => {
                    const isCursor = idx === cursorIdx;
                    const prevAddr = idx === 0 ? "NULL" : nodes[idx - 1].addr;
                    const nextAddr = idx === nodes.length - 1 ? "NULL" : nodes[idx + 1].addr;

                    return (
                      <React.Fragment key={node.id}>
                        <div className="flex flex-col items-center gap-1">
                          {/* Role Tag Header */}
                          <div className="h-5 flex items-center gap-1 text-[10px] font-mono">
                            {idx === 0 && (
                              <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400 text-indigo-300 font-bold">
                                HEAD
                              </span>
                            )}
                            {isCursor && (
                              <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold animate-pulse">
                                curr
                              </span>
                            )}
                            {idx === nodes.length - 1 && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-bold">
                                TAIL
                              </span>
                            )}
                          </div>

                          {/* Node Card */}
                          <button
                            type="button"
                            onClick={() => {
                              setCursorIdx(idx);
                              setStatusMessage(`Selected node [${node.val}] at RAM ${node.addr}.`);
                            }}
                            className={`flex flex-col rounded-xl border overflow-hidden transition-all duration-200 cursor-pointer text-left ${
                              isCursor
                                ? "border-cyan-400 bg-cyan-950/60 shadow-lg scale-105 ring-2 ring-cyan-400/50"
                                : "border-slate-700 bg-slate-900 hover:border-slate-500"
                            }`}
                          >
                            {/* Address banner */}
                            <div className="px-2 py-0.5 bg-slate-950 text-[9px] font-mono text-slate-400 text-center border-b border-slate-800">
                              {node.addr}
                            </div>

                            {/* Node compartments */}
                            <div className="flex items-stretch">
                              {/* prev compartment */}
                              <div className="px-2 py-2 bg-slate-950/70 border-r border-slate-800 text-center w-16">
                                <div className="text-[8px] font-mono uppercase text-amber-400">prev</div>
                                <div className="text-[10px] font-mono text-slate-300 truncate">{prevAddr}</div>
                              </div>

                              {/* data compartment */}
                              <div className="px-3 py-2 text-center border-r border-slate-800 w-16 flex flex-col justify-center">
                                <div className="text-[8px] font-mono uppercase text-slate-400">data</div>
                                <div className="text-base font-bold text-white">{node.val}</div>
                              </div>

                              {/* next compartment */}
                              <div className="px-2 py-2 bg-slate-950/70 text-center w-16">
                                <div className="text-[8px] font-mono uppercase text-sky-400">next</div>
                                <div className="text-[10px] font-mono text-slate-300 truncate">{nextAddr}</div>
                              </div>
                            </div>
                          </button>
                        </div>

                        {idx < nodes.length - 1 && (
                          <div className="flex flex-col items-center px-1 text-xs">
                            <span className="text-sky-400 font-bold text-sm">→</span>
                            <span className="text-amber-400 font-bold text-sm">←</span>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })
                )}

                <div className="flex flex-col items-center px-1 text-xs">
                  <span className="text-sky-400 font-bold text-sm">→</span>
                  <span className="text-amber-400 font-bold text-sm">←</span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-500 mb-1">TAIL BOUNDARY</span>
                  <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-xs font-bold">
                    NULL (0x0)
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Control Buttons */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleMoveBackward}
                  className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-semibold text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Step Backward (curr-&gt;prev)</span>
                </button>

                <button
                  onClick={handleMoveForward}
                  className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 font-semibold text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>Step Forward (curr-&gt;next)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1 ml-auto">
                  <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Val"
                    className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-16"
                  />
                  <button
                    onClick={handleInsertHead}
                    className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer"
                  >
                    + Head
                  </button>
                  <button
                    onClick={handleInsertTail}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition cursor-pointer"
                  >
                    + Tail
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  disabled={isSwapping}
                  onClick={handleSwapAdjacent}
                  className="px-3.5 py-2 rounded-xl bg-purple-600/80 hover:bg-purple-500 text-white font-semibold text-xs transition cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>Swap curr with Next Neighbor (4-Pointer Swap)</span>
                </button>

                <button
                  onClick={handleReverseList}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600/80 hover:bg-indigo-500 text-white font-semibold text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reverse Entire List (In-Place)</span>
                </button>

                <button
                  onClick={handleDeleteCursor}
                  className="px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700 font-semibold text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Delete curr in O(1)</span>
                </button>

                <button
                  onClick={handleReset}
                  className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 text-xs border border-slate-800 transition cursor-pointer ml-auto flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset List</span>
                </button>
              </div>
            </div>

            {/* Status Message & Simulation Step Banner */}
            <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
              <div className="font-mono text-xs text-cyan-300 flex items-start gap-2">
                <span className="text-cyan-400">⚡</span>
                <span>{statusMessage}</span>
              </div>
              {simStepDescription && (
                <div className="font-mono text-[11px] text-slate-400 pl-5">
                  &gt; {simStepDescription}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* SECTION 5: DEEP TECHNICAL EXPLANATIONS & MEMORY DIAGRAMS */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Mechanical Mastery: Swapping, Reversal &amp; Physical Stride
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: 4-Pointer Swap Mechanics */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-base">
                <ArrowLeftRight className="w-5 h-5" />
                <h3>1. The Adjacent Node Swap Algorithm</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Swapping two nodes A and B (where B = A-&gt;next) without modifying data requires updating exactly <strong>4 distinct pointers</strong>:
              </p>
              
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1.5">
                <div className="text-slate-500">// Step 1: Cache outer neighbors</div>
                <div>DNode *before = A-&gt;prev;</div>
                <div>DNode *after = B-&gt;next;</div>
                <div className="text-slate-500 pt-1">// Step 2: Relink outer neighbors to new inner nodes</div>
                <div>if (before) before-&gt;next = B; else *head = B;</div>
                <div>if (after) after-&gt;prev = A; else *tail = A;</div>
                <div className="text-slate-500 pt-1">// Step 3: Rewire internal twins between B and A</div>
                <div>B-&gt;prev = before;</div>
                <div>B-&gt;next = A;</div>
                <div>A-&gt;prev = B;</div>
                <div>A-&gt;next = after;</div>
              </div>

              <div className="p-3 bg-cyan-950/30 rounded-xl border border-cyan-800/40 text-xs text-cyan-200">
                <strong>Why not just swap `val`?</strong> In enterprise C and Linux kernel drivers, nodes represent massive payloads or hardware locks. Swapping pointers avoids copying hundreds of bytes or invalidating external handle references.
              </div>
            </div>

            {/* Box 2: 64-bit RAM Stride & Memory Overhead */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-base">
                <Cpu className="w-5 h-5" />
                <h3>2. Physical 64-bit Memory Layout (24 Bytes)</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Understanding compiler struct alignment and memory strides on x86-64 hardware:
              </p>

              {/* Memory Layout Diagram */}
              <div className="space-y-2">
                <div className="grid grid-cols-6 text-center font-mono text-[10px] text-slate-400">
                  <div className="col-span-1 p-1 bg-slate-950 border border-slate-800 rounded-l">Byte 0..3</div>
                  <div className="col-span-1 p-1 bg-rose-950/40 border border-rose-900/40 text-rose-300">Byte 4..7</div>
                  <div className="col-span-2 p-1 bg-amber-950/40 border border-amber-900/40 text-amber-300">Byte 8..15</div>
                  <div className="col-span-2 p-1 bg-cyan-950/40 border border-cyan-900/40 text-cyan-300 rounded-r">Byte 16..23</div>
                </div>

                <div className="grid grid-cols-6 text-center font-mono text-xs font-bold">
                  <div className="col-span-1 p-2 bg-slate-800 border border-slate-700 rounded-l text-white">int data (4B)</div>
                  <div className="col-span-1 p-2 bg-rose-950 border border-rose-800 text-rose-300">Padding (4B)</div>
                  <div className="col-span-2 p-2 bg-amber-900/80 border border-amber-700 text-amber-200">prev* (8B)</div>
                  <div className="col-span-2 p-2 bg-cyan-900/80 border border-cyan-700 rounded-r text-cyan-200">next* (8B)</div>
                </div>
              </div>

              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li><strong>Data Efficiency:</strong> Only 4 / 24 ≈ 16.6% of the RAM stores payload data; 83.4% is pointer and alignment overhead!</li>
                <li><strong>Cache Locality:</strong> Nodes scattered across heap memory cause CPU cache line misses compared to contiguous arrays.</li>
                <li><strong>Trade-Off:</strong> Use DLL when you require O(1) random node eviction (like LRU Cache) where arrays would require slow O(N) element shifts.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* SECTION 6: RUNNABLE C IMPLEMENTATION */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <Code2 className="w-6 h-6" />
              <span>Runnable C99 Implementation: Doubly Linked List</span>
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
              doubly_linked_list_demo.c
            </span>
          </div>

          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="doubly_linked_list_demo.c" />
        </section>

        {/* ================================================================== */}
        {/* SECTION 7: 20-MARK EXAMINATION QUESTION PAPER & MODEL SOLUTIONS */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/30 border border-indigo-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                  Lab Practical &amp; University Semester Examination
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 mt-0.5">
                  <span>📝</span> Doubly Linked List Assessment Paper
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-3 py-1 rounded-lg bg-indigo-950 border border-indigo-700 text-indigo-300 font-bold">
                  Time: 45 Mins
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-700 text-emerald-300 font-bold">
                  Full Marks: 20
                </span>
              </div>
            </div>

            {/* Question Sets */}
            <div className="space-y-6">
              
              {/* GROUP A: Short Conceptual (4 Marks) */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
                    Group A: Conceptual Fundamentals (2 × 2 = 4 Marks)
                  </span>
                  <button
                    onClick={() => setShowSolutionGroupA((prev) => !prev)}
                    className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                  >
                    {showSolutionGroupA ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showSolutionGroupA ? "Hide Solution" : "Show Model Answer"}</span>
                  </button>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <p><strong>Q1(a):</strong> State the Symmetric Invariant of a Doubly Linked List. What specific runtime fault occurs if this invariant is broken? <span className="text-cyan-400 font-mono">[2 Marks]</span></p>
                  <p><strong>Q1(b):</strong> Why is node deletion in a Doubly Linked List considered O(1) while in a Singly Linked List it is O(N), even when a direct pointer to the target node is provided? <span className="text-cyan-400 font-mono">[2 Marks]</span></p>
                </div>

                {showSolutionGroupA && (
                  <div className="mt-3 p-3.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs text-slate-300 space-y-2 font-sans">
                    <div className="font-bold text-emerald-400 font-mono">Model Solution &amp; Step Marking:</div>
                    <p>
                      <strong>Q1(a) [2 Marks]:</strong> The invariant states: For any adjacent nodes A and B, if A-&gt;next == B, then B-&gt;prev == A <span className="text-emerald-400">[1 Mark]</span>. If broken, forward and backward traversals yield inconsistent views of the list, leading to dangling pointers, orphaned memory leaks, or infinite loops <span className="text-emerald-400">[1 Mark]</span>.
                    </p>
                    <p>
                      <strong>Q1(b) [2 Marks]:</strong> In SLL, to delete node P, you must modify P's predecessor (P_prev-&gt;next = P-&gt;next). Since SLL has no backward pointer, finding the predecessor requires an O(N) walk from head <span className="text-emerald-400">[1 Mark]</span>. In DLL, the predecessor is directly accessible via P-&gt;prev in O(1) time without traversing <span className="text-emerald-400">[1 Mark]</span>.
                    </p>
                  </div>
                )}
              </div>

              {/* GROUP B: Memory Layout & Diagnostics (6 Marks) */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                    Group B: Physical Memory Allocation (6 Marks)
                  </span>
                  <button
                    onClick={() => setShowSolutionGroupB((prev) => !prev)}
                    className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                  >
                    {showSolutionGroupB ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showSolutionGroupB ? "Hide Solution" : "Show Model Answer"}</span>
                  </button>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <p><strong>Q2:</strong> Consider the standard node structure on a 64-bit compiler:</p>
                  <pre className="p-2 bg-slate-900 rounded font-mono text-xs text-cyan-300">
{`typedef struct DNode {
    int data;            // 4 bytes
    struct DNode *prev;  // 8 bytes
    struct DNode *next;  // 8 bytes
} DNode;`}
                  </pre>
                  <p>
                    (i) Calculate <code className="font-mono text-cyan-300">sizeof(DNode)</code> and explain the presence of internal compiler padding bytes. <span className="text-amber-400 font-mono">[3 Marks]</span><br />
                    (ii) If a doubly linked list contains 100,000 integer elements, calculate the total heap memory consumed and contrast it with an equivalent 100,000-element raw C integer array. <span className="text-amber-400 font-mono">[3 Marks]</span>
                  </p>
                </div>

                {showSolutionGroupB && (
                  <div className="mt-3 p-3.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs text-slate-300 space-y-2 font-sans">
                    <div className="font-bold text-emerald-400 font-mono">Model Solution &amp; Step Marking:</div>
                    <p>
                      <strong>Q2(i) [3 Marks]:</strong> On 64-bit systems, pointers require 8-byte natural alignment. <code className="font-mono">int data</code> occupies 4 bytes, so the compiler inserts <strong>4 bytes of padding</strong> between data and <code className="font-mono">prev</code> <span className="text-emerald-400">[1.5 Marks]</span>. Total size = 4B (data) + 4B (padding) + 8B (prev) + 8B (next) = <strong>24 Bytes</strong> <span className="text-emerald-400">[1.5 Marks]</span>.
                    </p>
                    <p>
                      <strong>Q2(ii) [3 Marks]:</strong> 100,000 DLL nodes × 24B = <strong>2,400,000 Bytes (≈ 2.4 MB)</strong> <span className="text-emerald-400">[1.5 Marks]</span>. A raw integer array takes 100,000 × 4B = <strong>400,000 Bytes (≈ 400 KB)</strong>. DLL requires <strong>6 times more memory</strong> due to pointers and alignment <span className="text-emerald-400">[1.5 Marks]</span>.
                    </p>
                  </div>
                )}
              </div>

              {/* GROUP C: Algorithm Implementation (10 Marks) */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-purple-400 uppercase">
                    Group C: Algorithm Implementation &amp; Traversal (10 Marks)
                  </span>
                  <button
                    onClick={() => setShowSolutionGroupC((prev) => !prev)}
                    className="text-xs font-mono text-purple-400 hover:text-purple-300 flex items-center gap-1 cursor-pointer"
                  >
                    {showSolutionGroupC ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showSolutionGroupC ? "Hide Solution" : "Show Model Answer"}</span>
                  </button>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <p>
                    <strong>Q3:</strong> Write a fully safe ANSI C function <code className="text-cyan-300 font-mono">void swapAdjacent(DNode **headRef, DNode **tailRef, DNode *a)</code> that swaps node <code className="font-mono">a</code> with its next neighbor <code className="font-mono">b = a-&gt;next</code> by pointer manipulation. Your function must handle all boundary conditions: when <code className="font-mono">a</code> is the head, when <code className="font-mono">b</code> is the tail, and when the list has only 2 nodes. <span className="text-purple-400 font-mono">[10 Marks]</span>
                  </p>
                </div>

                {showSolutionGroupC && (
                  <div className="mt-3 p-3.5 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-300 space-y-2 font-sans">
                    <div className="font-bold text-emerald-400 font-mono">Model Solution &amp; Step Marking:</div>
                    <pre className="p-3 bg-slate-950 rounded-lg text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">
{`void swapAdjacent(DNode **headRef, DNode **tailRef, DNode *a) {
    if (!headRef || !tailRef || !a || !a->next) return; // [2 Marks - Guard checks]

    DNode *b = a->next;
    DNode *before = a->prev;
    DNode *after = b->next;

    // Relink outer left neighbor [2 Marks]
    if (before) before->next = b;
    else *headRef = b; // a was head, now b is head!

    // Relink outer right neighbor [2 Marks]
    if (after) after->prev = a;
    else *tailRef = a; // b was tail, now a is tail!

    // Rewire mutual twin links between B and A [4 Marks]
    b->prev = before;
    b->next = a;
    a->prev = b;
    a->next = after;
}`}
                    </pre>
                    <p className="text-slate-400 text-xs">
                      Marking Scheme: 2 Marks for input validation; 2 Marks for head/before update; 2 Marks for tail/after update; 4 Marks for accurate inner pointer assignments.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* SECTION 8: 25 PRACTICE MCQS */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* ================================================================== */}
        {/* SECTION 9: PRINTABLE STUDY NOTE */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Doubly Linked List — prev/next Pointers, Node Swapping & Cleanup"
          />
        </section>

        {/* ================================================================== */}
        {/* SECTION 10: MENTOR FOOTER */}
        {/* ================================================================== */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
