import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/floyd_cycle_demo.c?raw";
import { attachRandomAddresses } from "./heapAddressUtils";
import { 
  BookOpen, 
  HelpCircle, 
  Sparkles, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Play, 
  Pause, 
  FastForward, 
  Scissors, 
  Zap, 
  Compass, 
  Code2, 
  Terminal 
} from "lucide-react";

// Base list values (each node receives a realistic non-contiguous heap address on init/reset)
const BASE_CYCLE_VALUES = [
  { idx: 0, val: 10 },
  { idx: 1, val: 20 },
  { idx: 2, val: 30 },
  { idx: 3, val: 40 },
  { idx: 4, val: 50 },
];

const makeCycleNodes = () => attachRandomAddresses(BASE_CYCLE_VALUES, 0x4000);

// Comprehensive Glossary of Terms for Students
const GLOSSARY_TERMS = [
  {
    id: "node",
    term: "Node (নোড)",
    category: "Core Basics",
    simpleExplanation: "An individual two-compartment storage box in computer memory.",
    realWorldAnalogy: "Like a single passenger coach in a train, or a locker with two shelves: the top shelf stores your item, the bottom shelf has the keycard to the next locker.",
    cSyntax: "typedef struct Node { int data; struct Node *next; } Node;",
    whyItMatters: "Everything in a linked list is built out of nodes connected one after another.",
    badge: "Building Block"
  },
  {
    id: "pointer",
    term: "Pointer (পয়েন্টার)",
    category: "Core Basics",
    simpleExplanation: "A memory address card that points to where another node lives in RAM.",
    realWorldAnalogy: "A slip of paper with your friend's home GPS coordinates written on it. It is not the house itself; it just tells you where to find the house.",
    cSyntax: "Node *next; // stores the address of the next node",
    whyItMatters: "Instead of sitting next to each other in RAM (like an array), linked list nodes can be anywhere in memory, held together purely by pointers.",
    badge: "Memory Address"
  },
  {
    id: "head",
    term: "Head Pointer (হেড পয়েন্টার)",
    category: "Core Basics",
    simpleExplanation: "The starting entrance gate of the linked list.",
    realWorldAnalogy: "The engine at the front of a train, or the first clue in a treasure hunt. If you lose this clue, you lose the whole hunt!",
    cSyntax: "Node *head = createNode(10);",
    whyItMatters: "If you lose the head pointer, you cannot access any node in the list, creating a permanent memory leak.",
    badge: "Starting Point"
  },
  {
    id: "null",
    term: "NULL (নাল)",
    category: "Core Basics",
    simpleExplanation: "The universal dead-end sign in C (memory address 0x0).",
    realWorldAnalogy: "A signpost reading 'END OF THE ROAD — NO MORE PATHS AHEAD'.",
    cSyntax: "node->next = NULL; // signals the end of the list",
    whyItMatters: "In a healthy linear list, the final node's next pointer points to NULL, telling loops when to safely stop.",
    badge: "Dead End"
  },
  {
    id: "cycle",
    term: "Cycle / Loop (সাইকেল বা লুপ)",
    category: "Cycle Anatomy",
    simpleExplanation: "A defect where the last node loops back to an earlier node instead of pointing to NULL.",
    realWorldAnalogy: "A circular roundabout with no exit road. A driver enters and spins in circles forever without ever reaching home.",
    cSyntax: "tail->next = loopStart; // creates an infinite cycle!",
    whyItMatters: "Traversing a cyclic list with while (curr != NULL) will lock your CPU in an infinite loop and freeze your application.",
    badge: "Defect"
  },
  {
    id: "floyd",
    term: "Floyd's Algorithm (Tortoise & Hare)",
    category: "The Two Runners",
    simpleExplanation: "A clever method that detects loops using two runners moving at different speeds without eating up extra RAM.",
    realWorldAnalogy: "Aesop's fable in computer science: a steady Tortoise and a sprinting Hare running on a closed track.",
    cSyntax: "slow = slow->next; fast = fast->next->next;",
    whyItMatters: "Invented by Turing Award winner Robert W. Floyd in 1967, it solves cycle detection in O(1) memory instead of O(N) memory.",
    badge: "Classic Algorithm"
  },
  {
    id: "slow",
    term: "Slow Pointer (Tortoise 🐢)",
    category: "The Two Runners",
    simpleExplanation: "The steady runner that moves forward by exactly 1 node per step.",
    realWorldAnalogy: "A walker taking 1 step per beat of a metronome.",
    cSyntax: "slow = slow->next; // moves 1 node forward",
    whyItMatters: "Guarantees that no nodes are skipped on the straight path or inside the loop.",
    badge: "Speed = 1x"
  },
  {
    id: "fast",
    term: "Fast Pointer (Hare 🐇)",
    category: "The Two Runners",
    simpleExplanation: "The fast runner that leaps forward by exactly 2 nodes per step.",
    realWorldAnalogy: "A runner taking 2 steps per beat of the metronome (double the speed of the walker).",
    cSyntax: "fast = fast->next->next; // moves 2 nodes forward",
    whyItMatters: "Runs around the loop and catches up to the slow pointer from behind.",
    badge: "Speed = 2x"
  },
  {
    id: "relative_speed",
    term: "Relative Speed (আপেক্ষিক গতিবেগ)",
    category: "The Two Runners",
    simpleExplanation: "The speed difference between the two runners: Speed(Fast) - Speed(Slow) = 2 - 1 = 1 node per step.",
    realWorldAnalogy: "If you walk at 1 m/s and someone chases you at 2 m/s, they close the distance between you by exactly 1 meter every single second.",
    cSyntax: "Gap reduces: ... 4 -> 3 -> 2 -> 1 -> 0 (collision!)",
    whyItMatters: "Because the gap shrinks by exactly 1 node each step, the Hare can NEVER hop over or miss the Tortoise inside a cycle!",
    badge: "Gap Closes by 1"
  },
  {
    id: "meeting_point",
    term: "Meeting Point (M) (সংঘর্ষ বিন্দু)",
    category: "Cycle Anatomy",
    simpleExplanation: "The exact node where slow == fast inside the loop.",
    realWorldAnalogy: "The point on a circular track where the faster runner catches up and tags the slower runner on the back.",
    cSyntax: "if (slow == fast) { /* Collision! Loop detected */ }",
    whyItMatters: "Proves beyond any doubt that a loop exists. However, it is usually NOT the start of the loop!",
    badge: "Collision Node"
  },
  {
    id: "loop_start",
    term: "Loop Start / Entrance (S) (লুপের প্রবেশদ্বার)",
    category: "Cycle Anatomy",
    simpleExplanation: "The junction node where the straight path joins into the circular ring.",
    realWorldAnalogy: "The entrance ramp of a highway interchange where traffic from the city merges into the circular ring road.",
    cSyntax: "while (entry != slow) { entry = entry->next; slow = slow->next; }",
    whyItMatters: "This node has two incoming pointers (one from the straight line, one from the tail of the loop). Phase 2 pinpoints this exact node.",
    badge: "Entrance Node"
  },
  {
    id: "loop_removal",
    term: "Loop Removal (লুপ অপসারণ)",
    category: "Cycle Anatomy",
    simpleExplanation: "Fixing the defect by finding the node that loops back and setting its next pointer to NULL.",
    realWorldAnalogy: "Snipping the circular track with wire cutters and laying it flat so it has a clear, safe finish line.",
    cSyntax: "lastInLoop->next = NULL; // List is now healthy!",
    whyItMatters: "Restores a standard linear linked list so you can safely print, count, or free() memory without infinite loops.",
    badge: "Remediation"
  },
  {
    id: "aux_space",
    term: "Auxiliary Space O(1) (মেমোরি সাশ্রয়)",
    category: "Safety & Complexity",
    simpleExplanation: "Using a tiny, fixed amount of extra memory (just 2 or 3 pointer variables), no matter how big the list is.",
    realWorldAnalogy: "Remembering two numbers in your head instead of carrying a giant encyclopedia around.",
    cSyntax: "Node *slow, *fast, *entry; // Only 24 bytes in RAM!",
    whyItMatters: "A Hash Table storing addresses of 10 million nodes takes 80 MB of extra RAM. Floyd's algorithm uses 0 extra bytes beyond 3 pointers.",
    badge: "O(1) Memory"
  },
  {
    id: "time_complexity",
    term: "Time Complexity O(N) (সময় জটিলতা)",
    category: "Safety & Complexity",
    simpleExplanation: "The total number of steps taken is directly proportional to the number of nodes (linear time).",
    realWorldAnalogy: "Running two laps around a stadium takes twice as long as one lap, but not 10,000 times as long.",
    cSyntax: "Total iterations <= 2 * N",
    whyItMatters: "The Tortoise is caught before it even finishes one full lap around the loop, making this algorithm ultra-fast.",
    badge: "Linear Time"
  },
  {
    id: "sigsegv",
    term: "Segmentation Fault (SIGSEGV)",
    category: "Safety & Complexity",
    simpleExplanation: "A fatal crash that happens when your C program tries to read from an invalid or NULL memory address.",
    realWorldAnalogy: "Trying to open a locker door that doesn't exist; the computer security guard immediately shuts down your program.",
    cSyntax: "while (fast != NULL && fast->next != NULL) // Mandatory guard!",
    whyItMatters: "If fast is NULL, writing fast->next crashes instantly. The short-circuit && operator protects your program.",
    badge: "Critical Guard"
  },
  {
    id: "double_free",
    term: "Double-Free Heap Corruption",
    category: "Safety & Complexity",
    simpleExplanation: "A severe crash that occurs when free() is called twice on the exact same memory address.",
    realWorldAnalogy: "Trying to return an already returned book to the library clerk and causing an error in their ledger.",
    cSyntax: "free(node); // must only be called ONCE per allocated node",
    whyItMatters: "If you call freeList() on a list with an unbroken cycle, the traversal will visit already-freed nodes and crash the operating system heap.",
    badge: "Memory Safety"
  }
];

export default function Topic2() {
  const sectionRefs = useRef([]);

  // Glossary filter and search state
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState("floyd");

  // Simulator state:
  // loopTarget: 2 means node 4 (50) -> node 2 (30); 0 means node 4 -> node 0 (10); null means no cycle (-> NULL)
  const [loopTarget, setLoopTarget] = useState(2);
  const [phase, setPhase] = useState("phase1"); // "phase1" | "met" | "phase2" | "found_start" | "no_cycle" | "broken"
  const [slowIdx, setSlowIdx] = useState(0);
  const [fastIdx, setFastIdx] = useState(0);
  const [nodes, setNodes] = useState(() => makeCycleNodes());
  const [entryIdx, setEntryIdx] = useState(null);
  const [stepCount, setStepCount] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const autoPlayTimerRef = useRef(null);

  const [statusMessage, setStatusMessage] = useState(
    () => "Phase 1 Ready: Both 🐢 slow and 🐇 fast hold HEAD's address. Click 'Step Tortoise & Hare' or 'Auto Play'!"
  );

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

  const getNextIndex = (idx) => {
    if (idx === null || idx === -1) return -1;
    if (idx < nodes.length - 1) return idx + 1;
    return loopTarget !== null ? loopTarget : -1;
  };

  const resetSim = (target = loopTarget) => {
    if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    const fresh = makeCycleNodes();
    setNodes(fresh);
    setIsAutoPlaying(false);
    setLoopTarget(target);
    setPhase("phase1");
    setSlowIdx(0);
    setFastIdx(0);
    setEntryIdx(null);
    setStepCount(0);
    setStatusMessage(
      target === null
        ? `No-Cycle Mode: Tail (${fresh[fresh.length - 1].addr})->next = NULL. Watch fast safely reach NULL!`
        : `Cycle Mode: Tail (${fresh[fresh.length - 1].addr})->next = ${fresh[target].addr} (data=${fresh[target].val}). Both start at ${fresh[0].addr}.`
    );
  };

  const handleStep = () => {
    if (phase === "phase1") {
      const f1 = getNextIndex(fastIdx);
      if (fastIdx === -1 || f1 === -1) {
        setPhase("no_cycle");
        setIsAutoPlaying(false);
        setStatusMessage(
          "🐇 fast reached NULL! Safe termination: NO cycle exists in this linked list."
        );
        return;
      }
      const nextSlow = getNextIndex(slowIdx);
      const nextFast = getNextIndex(f1);
      const nextStep = stepCount + 1;
      setSlowIdx(nextSlow);
      setFastIdx(nextFast);
      setStepCount(nextStep);

      if (nextFast === -1) {
        setPhase("no_cycle");
        setIsAutoPlaying(false);
        setStatusMessage(
          `Step ${nextStep}: 🐇 fast stepped onto NULL! The list terminated safely with NO cycle.`
        );
      } else if (nextSlow === nextFast) {
        setPhase("met");
        setIsAutoPlaying(false);
        setStatusMessage(
          `Step ${nextStep}: 💥 COLLISION at ${nodes[nextSlow].addr} (data=${nodes[nextSlow].val})! slow == fast proves a cycle exists! Now click 'Start Phase 2'!`
        );
      } else {
        setStatusMessage(
          `Step ${nextStep}: 🐢 slow moved +1 to ${nodes[nextSlow].addr} (${nodes[nextSlow].val}), 🐇 fast sprinted +2 to ${nodes[nextFast].addr} (${nodes[nextFast].val}).`
        );
      }
    } else if (phase === "phase2") {
      if (entryIdx === slowIdx) {
        setPhase("found_start");
        setIsAutoPlaying(false);
        setStatusMessage(
          `🎯 FOUND LOOP START at ${nodes[entryIdx].addr} (data=${nodes[entryIdx].val})! entry == slow at the exact cycle entrance!`
        );
        return;
      }
      const nextEntry = getNextIndex(entryIdx);
      const nextSlow = getNextIndex(slowIdx);
      const nextStep = stepCount + 1;
      setEntryIdx(nextEntry);
      setSlowIdx(nextSlow);
      setStepCount(nextStep);

      if (nextEntry === nextSlow) {
        setPhase("found_start");
        setIsAutoPlaying(false);
        setStatusMessage(
          `Step ${nextStep}: 🎯 entry == slow at ${nodes[nextEntry].addr} (data=${nodes[nextEntry].val})! Exact Loop Start Node found — click 'Break Loop'.`
        );
      } else {
        setStatusMessage(
          `Phase 2 Step ${nextStep}: 📍 entry moved +1 to ${nodes[nextEntry].addr}, 🐢 slow moved +1 to ${nodes[nextSlow].addr}.`
        );
      }
    }
  };

  const handleStartPhase2 = () => {
    setPhase("phase2");
    setEntryIdx(0);
    setFastIdx(-1);
    if (slowIdx === 0) {
      setPhase("found_start");
      setStatusMessage(
        `📍 entry = Head (${nodes[0].addr}) and 🐢 slow is already at ${nodes[0].addr}! Head itself is the Loop Start!`
      );
    } else {
      setStatusMessage(
        `Phase 2 Initiated: 📍 entry placed at Head (${nodes[0].addr}), 🐢 slow remains at Meeting Point (${nodes[slowIdx].addr}). Both step +1!`
      );
    }
  };

  const handleBreakLoop = () => {
    setLoopTarget(null);
    setPhase("broken");
    setIsAutoPlaying(false);
    const tail = nodes[nodes.length - 1];
    setStatusMessage(
      `✂️ Phase 3 Complete: Loop Snipped! Located Tail (${tail.addr}) whose next pointed to loopStart, set ${tail.addr}->next = NULL!`
    );
  };

  // Toggle Auto-play
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayTimerRef.current = setInterval(() => {
        handleStep();
      }, 1200);
    } else {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, phase, slowIdx, fastIdx, entryIdx, stepCount, loopTarget]);

  // Filtered glossary terms
  const categories = ["All", "Core Basics", "The Two Runners", "Cycle Anatomy", "Safety & Complexity"];
  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.simpleExplanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.realWorldAnalogy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.whyItMatters.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const activeTermData = GLOSSARY_TERMS.find((t) => t.id === activeGlossaryTerm) || GLOSSARY_TERMS[5];

  return (
    <>
      <style>{`
        .reveal-section { opacity: 0.99; transform: translateY(0); transition: opacity 0.4s ease-out, transform 0.4s ease-out; }
        .reveal-section.is-visible { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 md:p-10 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        
        {/* HEADER SECTION */}
        <header ref={addRef} className="reveal-section max-w-6xl mx-auto mb-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>DSA Module 001_002 · Topic 2</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 tracking-tight leading-tight">
            Floyd's Cycle-Finding Algorithm (Tortoise &amp; Hare)
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive, beginner-friendly guide explaining <strong className="text-cyan-300">every single term in simple words</strong>, the intuitive mechanics of cycle detection, finding the loop entrance, and safe loop removal in <code className="text-emerald-400 font-mono">O(1)</code> space.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-slate-400 pt-2">
            <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> Course: DSA-C-102
            </span>
            <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 1: MASTER EVERY TERM IN SIMPLE WORDS (INTERACTIVE GLOSSARY) */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/40 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-lg sm:text-xl">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <h2>Master the Vocabulary: Every Single Term Explained in Simple Words</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">
                  New to linked lists or Floyd's algorithm? Read each term below with real-life metaphors and C code equivalents.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search any term (e.g. pointer, relative speed)..."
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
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
                    No terms match your search "{searchQuery}". Try searching "pointer", "loop", or "speed".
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

        {/* SECTION 2: CLASSROOM DIALOGUE (TEACHER & STUDENTS AT BARRACKPORE LAB) */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xl text-cyan-400">
                💬
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Barrackpore Lab Classroom Discussion: Unraveling the Mysteries
                </h2>
                <p className="text-xs text-slate-400">
                  Mentor Sukanta Hui clarifying common student doubts with Swadeep, Tuhina, and Abhronila.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              {/* Dialogue 1: Swadeep asks about Hare skipping Tortoise */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold">
                  <span>🙋‍♂️</span> Swadeep:
                  <span className="text-xs font-normal text-slate-400">
                    "Sir, the Hare moves 2 steps while the Tortoise moves 1 step. Isn't it possible that the Hare leaps right OVER the Tortoise inside a loop and they never collide?"
                  </span>
                </div>
                <div className="border-l-2 border-cyan-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5">
                  <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                    <span>👨‍🏫</span> Sukanta Sir:
                  </span>
                  <p className="leading-relaxed">
                    "Think about <strong>Relative Speed</strong>! If you run at 2 meters/sec and Swadeep walks at 1 meter/sec, from Swadeep's perspective, you are closing the gap between you by exactly <code className="text-cyan-300 font-mono">2 - 1 = 1 meter</code> on every single second!
                  </p>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    If the gap between them inside the loop starts at 5 nodes, the gap becomes 4 on the next step, then 3, then 2, then 1, and finally 0 (collision!). Because the gap decreases by <strong>integers of 1</strong>, it is mathematically impossible to skip past each other without hitting zero!"
                  </p>
                </div>
              </div>

              {/* Dialogue 2: Tuhina asks about Meeting Point vs Loop Start */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-rose-300 font-bold">
                  <span>🙋‍♀️</span> Tuhina:
                  <span className="text-xs font-normal text-slate-400">
                    "Sir, when slow == fast in Phase 1, does that meeting point tell us where the loop began? Can't we just return that node as the loop entrance?"
                  </span>
                </div>
                <div className="border-l-2 border-emerald-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5">
                  <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <span>👨‍🏫</span> Sukanta Sir:
                  </span>
                  <p className="leading-relaxed">
                    "NO, Tuhina! That is the <strong>#1 most common mistake in interviews</strong>. Think about it: the Tortoise takes time to walk down the straight tail (<code className="text-amber-300 font-mono">L</code> steps). By the time the Tortoise enters the circular loop, the fast Hare has already been spinning inside the loop for multiple laps!
                  </p>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    They collide somewhere <em>inside</em> the loop, not at the gate. That's why we need <strong>Phase 2</strong>: we reset an <code className="text-amber-300 font-mono">entry</code> pointer back to <code className="font-mono">head</code> and walk both pointers 1 step at a time to find the exact gate where the cycle starts!"
                  </p>
                </div>
              </div>

              {/* Dialogue 3: Abhronila asks about Hash Table */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-sky-300 font-bold">
                  <span>🙋‍♀️</span> Abhronila:
                  <span className="text-xs font-normal text-slate-400">
                    "Sir, why can't we just store visited node pointers in a Hash Table? If we see an address already in our set, that's our cycle!"
                  </span>
                </div>
                <div className="border-l-2 border-indigo-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5">
                  <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                    <span>👨‍🏫</span> Sukanta Sir:
                  </span>
                  <p className="leading-relaxed">
                    "A Hash Table works, but it costs <code className="text-rose-400 font-mono">O(N) Auxiliary Space</code>! If your list has 50 million records (like in high-frequency trading or Linux kernel routing tables), storing 50 million 64-bit pointers takes 400 Megabytes of extra RAM!
                  </p>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Floyd's algorithm uses <strong>just TWO pointer variables</strong> (<code className="text-emerald-400 font-mono">O(1) space = 16 bytes</code>) and still runs in fast linear time <code className="text-emerald-400 font-mono">O(N)</code>. That is the beauty of algorithmic elegance."
                  </p>
                </div>
              </div>

              {/* Dialogue 4: Debangshu asks about C pointer safety */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold">
                  <span>🙋‍♂️</span> Debangshu:
                  <span className="text-xs font-normal text-slate-400">
                    "Sir, why do we write while (fast != NULL && fast-&gt;next != NULL) instead of just while (fast != NULL)?"
                  </span>
                </div>
                <div className="border-l-2 border-amber-500/50 pl-3.5 py-1 text-slate-200 space-y-1.5">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <span>👨‍🏫</span> Sukanta Sir:
                  </span>
                  <p className="leading-relaxed">
                    "Because <code className="text-cyan-300 font-mono">fast-&gt;next-&gt;next</code> requires taking TWO jumps! If <code className="font-mono">fast-&gt;next</code> is NULL (like when you are standing on the last node of an odd-length linear list), evaluating <code className="text-rose-400 font-mono">NULL-&gt;next</code> will trigger an immediate <strong>Segmentation Fault (SIGSEGV)</strong> and crash your program! C's short-circuit <code className="font-mono text-cyan-300">&amp;&amp;</code> stops immediately if either condition is false."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: THE 3-PHASE ROADMAP */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300">
              The 3 Phases of Floyd's Cycle Algorithm
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
              Every cycle problem is solved in three deliberate, easy-to-understand stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Phase 1 Card */}
            <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold">
                  Phase 1
                </span>
                <span className="text-xl">🏃</span>
              </div>
              <h3 className="text-base font-bold text-white">Detection (Is there a cycle?)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Place 🐢 <code className="font-mono text-emerald-300">slow</code> and 🐇 <code className="font-mono text-cyan-300">fast</code> at <code className="font-mono">head</code>. Move slow by 1, fast by 2.
              </p>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
                <div>• If fast hits NULL: <span className="text-emerald-400">NO cycle</span></div>
                <div>• If slow == fast: <span className="text-cyan-400">Cycle confirmed (Node M)</span></div>
              </div>
            </div>

            {/* Phase 2 Card */}
            <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                  Phase 2
                </span>
                <span className="text-xl">🎯</span>
              </div>
              <h3 className="text-base font-bold text-white">Localization (Where is the Loop Start?)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Keep 🐢 <code className="font-mono text-emerald-300">slow</code> at meeting point M. Reset 📍 <code className="font-mono text-amber-300">entry = head</code>. Move BOTH by 1 step!
              </p>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
                <div>• entry = entry-&gt;next (1 step)</div>
                <div>• slow = slow-&gt;next (1 step)</div>
                <div>• Where they meet = <span className="text-amber-400">Loop Start S</span>!</div>
              </div>
            </div>

            {/* Phase 3 Card */}
            <div className="bg-slate-900/90 border border-rose-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-rose-950 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold">
                  Phase 3
                </span>
                <span className="text-xl">✂️</span>
              </div>
              <h3 className="text-base font-bold text-white">Remediation (Break the Loop Safely)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Walk around the loop to find the tail node whose <code className="font-mono text-rose-300">next == loopStart</code>, then set its <code className="font-mono text-emerald-400">next = NULL</code>.
              </p>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
                <div>• Find ptr where ptr-&gt;next == S</div>
                <div>• Set ptr-&gt;next = NULL;</div>
                <div>• <span className="text-emerald-400">List is cured &amp; safe to free()!</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: INTERACTIVE TORTOISE & HARE SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <div className="bg-slate-900/95 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
            
            {/* Top Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Interactive Step-by-Step Cycle Visualizer
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Watch Tortoise 🐢 and Hare 🐇 race node-by-node. Choose a topology below:
                </p>
              </div>

              {/* Topology selection buttons */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <button
                  onClick={() => resetSim(2)}
                  className={`px-3 py-1.5 rounded-xl border transition ${
                    loopTarget === 2
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-md"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  Loop → Node [30] (Mid)
                </button>
                <button
                  onClick={() => resetSim(0)}
                  className={`px-3 py-1.5 rounded-xl border transition ${
                    loopTarget === 0
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-md"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  Loop → Head [10] (Full)
                </button>
                <button
                  onClick={() => resetSim(null)}
                  className={`px-3 py-1.5 rounded-xl border transition ${
                    loopTarget === null
                      ? "bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  No Loop (NULL Finish)
                </button>
              </div>
            </div>

            {/* Visual Linked List Track */}
            <div className="p-5 md:p-6 bg-slate-950/95 rounded-2xl border border-slate-800/90 overflow-x-auto space-y-4">
              <div className="text-[11px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>📍 Memory Chain · HEAD ptr = <strong className="text-indigo-300">{nodes[0].addr}</strong> (Track Length: 5 Nodes)</span>
                <span className="text-cyan-400">Step Count: {stepCount}</span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 min-w-[700px] py-4">
                <div className="px-3 py-2 rounded-xl bg-indigo-950/70 border border-indigo-500/50 text-center shrink-0 mb-1">
                  <div className="text-[9px] font-mono text-indigo-300 font-bold">HEAD ptr</div>
                  <div className="text-xs font-mono font-bold text-white">{nodes[0].addr}</div>
                </div>
                <span className="text-cyan-500/80 font-bold text-lg select-none pb-1">→</span>

                {nodes.map((n, idx) => {
                  const hasSlow = slowIdx === idx;
                  const hasFast = fastIdx === idx && (phase === "phase1" || phase === "met");
                  const hasEntry = entryIdx === idx && (phase === "phase2" || phase === "found_start");
                  const isLoopTargetNode = loopTarget === idx;
                  const isCollisionNode = phase === "met" && hasSlow && hasFast;
                  const isStartFoundNode = phase === "found_start" && entryIdx === idx;
                  const nextAddr =
                    idx < nodes.length - 1
                      ? nodes[idx + 1].addr
                      : loopTarget !== null
                      ? nodes[loopTarget].addr
                      : "NULL";

                  return (
                    <React.Fragment key={n.idx}>
                      <div className="flex flex-col items-center gap-1.5 flex-1 max-w-[140px]">
                        
                        {/* Runner Badges Above Node */}
                        <div className="h-7 flex items-center justify-center gap-1">
                          {hasSlow && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold animate-pulse">
                              🐢 slow
                            </span>
                          )}
                          {hasFast && (
                            <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold animate-pulse">
                              🐇 fast
                            </span>
                          )}
                          {hasEntry && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold animate-pulse">
                              📍 entry
                            </span>
                          )}
                        </div>

                        {/* Node Box */}
                        <div
                          className={`w-full px-3 py-2.5 rounded-2xl border text-center transition-all duration-300 shadow-md ${
                            isStartFoundNode
                              ? "border-amber-400 bg-amber-950/70 ring-2 ring-amber-400 scale-105"
                              : isCollisionNode
                              ? "border-rose-400 bg-rose-950/70 ring-2 ring-rose-400 scale-105"
                              : hasSlow && hasFast
                              ? "border-cyan-400 bg-cyan-950/60 scale-105"
                              : hasSlow || hasFast || hasEntry
                              ? "border-cyan-500/50 bg-slate-900 scale-102"
                              : isLoopTargetNode && loopTarget !== null
                              ? "border-amber-600/40 bg-amber-950/20"
                              : "border-slate-800 bg-slate-900/80"
                          }`}
                        >
                          <div className="text-[10px] font-mono flex items-center justify-between text-cyan-400 mb-0.5">
                            <span>@ {n.addr}</span>
                            {isLoopTargetNode && loopTarget !== null && (
                              <span className="text-amber-300 font-bold">★ S</span>
                            )}
                          </div>
                          
                          <div className="text-xl font-extrabold text-white">{n.val}</div>

                          <div className={`text-[9px] font-mono mt-1 border-t border-slate-800 pt-1 ${nextAddr === "NULL" ? "text-rose-400 font-bold" : "text-sky-300"}`}>
                            next: {nextAddr}
                          </div>
                        </div>
                      </div>

                      {/* Arrow between nodes */}
                      {idx < nodes.length - 1 && (
                        <span className="text-cyan-500/80 font-bold text-lg select-none pb-4">→</span>
                      )}
                    </React.Fragment>
                  );
                })}

                {/* Final pointer indicator */}
                <span className="text-cyan-500 font-bold text-lg select-none pb-4">→</span>
                <div className="pb-4 shrink-0">
                  {loopTarget !== null ? (
                    <div className="px-3 py-2 rounded-xl bg-amber-950/70 border border-amber-500/60 text-amber-300 font-mono text-xs font-bold shadow-md">
                      ↩ tail-&gt;next = {nodes[loopTarget].addr} (data={nodes[loopTarget].val})
                    </div>
                  ) : (
                    <div className="px-3 py-2 rounded-xl bg-slate-900 border border-rose-500/50 text-rose-400 font-mono text-xs font-bold shadow-md">
                      NULL (0x0)
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Control Panel */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Step Button */}
                {(phase === "phase1" || phase === "phase2") && (
                  <button
                    onClick={handleStep}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer"
                  >
                    <FastForward className="w-4 h-4" />
                    <span>
                      {phase === "phase1"
                        ? "Next Step: Tortoise (+1) & Hare (+2)"
                        : "Next Step: Entry (+1) & Slow (+1)"}
                    </span>
                  </button>
                )}

                {/* Auto Play / Pause Toggle */}
                {(phase === "phase1" || phase === "phase2") && (
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer border ${
                      isAutoPlaying
                        ? "bg-amber-500 text-slate-950 border-amber-400"
                        : "bg-slate-900 text-slate-300 border-slate-700 hover:text-white"
                    }`}
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="w-4 h-4" /> <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" /> <span>Auto Play</span>
                      </>
                    )}
                  </button>
                )}

                {/* Start Phase 2 Button */}
                {phase === "met" && (
                  <button
                    onClick={handleStartPhase2}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer animate-bounce"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Start Phase 2: Find Loop Start Node</span>
                  </button>
                )}

                {/* Break Loop Button */}
                {phase === "found_start" && loopTarget !== null && (
                  <button
                    onClick={handleBreakLoop}
                    className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg flex items-center gap-1.5 cursor-pointer animate-pulse"
                  >
                    <Scissors className="w-4 h-4" />
                    <span>Phase 3: Break Loop ([50]-&gt;next = NULL)</span>
                  </button>
                )}
              </div>

              {/* Reset Button */}
              <button
                onClick={() => resetSim(loopTarget)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs sm:text-sm border border-slate-800 transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Simulation</span>
              </button>
            </div>

            {/* Live Explanation Status Box */}
            <div className="bg-slate-950 border border-cyan-500/40 rounded-2xl p-4 font-mono text-xs sm:text-sm text-cyan-200 flex items-start gap-3 shadow-inner">
              <span className="text-lg">📢</span>
              <div className="space-y-1">
                <span className="font-bold text-cyan-400">Live Commentary:</span>
                <p className="leading-relaxed text-slate-200">{statusMessage}</p>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 5: THE MATHEMATICAL PROOF MADE CRYSTAL CLEAR */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white flex items-center justify-center gap-2">
              <span>📐</span> The Mathematical Proof Made Crystal Clear (Why Phase 2 Works)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
              Students often find the algebra confusing. Here is the step-by-step breakdown using plain arithmetic and physical distances.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Card: Variable Definitions & Formula (7 cols) */}
            <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-5">
              <h3 className="text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2">
                <span>1️⃣</span> Understand the 4 Variables
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="font-bold text-cyan-300 font-mono text-sm">L</div>
                  <div className="text-slate-300 mt-1">
                    Distance (number of nodes) from <code className="font-mono text-cyan-400">head</code> to the loop entrance node <strong className="text-amber-300">S</strong>.
                  </div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="font-bold text-emerald-300 font-mono text-sm">C</div>
                  <div className="text-slate-300 mt-1">
                    Total circumference (number of nodes) inside the circular loop.
                  </div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="font-bold text-rose-300 font-mono text-sm">x</div>
                  <div className="text-slate-300 mt-1">
                    Distance from the loop entrance <strong className="text-amber-300">S</strong> to the meeting point <strong className="text-rose-300">M</strong>.
                  </div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="font-bold text-indigo-300 font-mono text-sm">d = C - x</div>
                  <div className="text-slate-300 mt-1">
                    Remaining distance from the meeting point <strong className="text-rose-300">M</strong> back to the loop entrance <strong className="text-amber-300">S</strong>.
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-white">The 4-Line Algebraic Derivation:</h4>
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 font-mono text-xs sm:text-sm text-amber-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span>1. Distance(slow)</span>
                    <span className="text-slate-400">= L + x</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>2. Distance(fast)</span>
                    <span className="text-slate-400">= L + x + m·C (m = full laps)</span>
                  </div>
                  <div className="flex items-center justify-between text-cyan-300">
                    <span>3. Since fast = 2·slow</span>
                    <span>2·(L + x) = L + x + m·C</span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-emerald-300 font-bold">
                    <span>4. Simplifying gives:</span>
                    <span className="text-base text-emerald-400">L = (m - 1)·C + (C - x)</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-emerald-200 leading-relaxed">
                <strong>Plain English Meaning:</strong> Walking <code className="font-mono text-cyan-300">L</code> steps forward from <code className="font-mono">head</code> lands on the EXACT same node as walking <code className="font-mono text-amber-300">d = (C - x)</code> steps forward from the meeting point (plus some number of full laps around the loop)!
              </div>
            </div>

            {/* Right Card: Concrete Numerical Example (5 cols) */}
            <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2">
                <span>2️⃣</span> Concrete Numerical Example
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Let us plug in real numbers so you can visualize the exact steps:
              </p>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
                <div>• Tail Length <span className="text-cyan-300">L = 3</span> (Nodes 10 → 20 → 30 → [40])</div>
                <div>• Loop Length <span className="text-emerald-300">C = 5</span> ([40] → 50 → 60 → 70 → 80 → [40])</div>
                <div>• Meeting Point distance <span className="text-rose-300">x = 2</span> (Slow meets at [60])</div>
                <div className="text-amber-300 font-bold">• Remaining distance d = C - x = 5 - 2 = 3 nodes!</div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="font-bold text-white">Watch Both Walkers in Phase 2:</div>
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300">
                    <strong className="text-cyan-400">Start:</strong> Runner 1 at Head [10], Runner 2 at M [60]
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300">
                    <strong className="text-cyan-400">Step 1:</strong> Runner 1 at [20], Runner 2 at [70]
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-slate-300">
                    <strong className="text-cyan-400">Step 2:</strong> Runner 1 at [30], Runner 2 at [80]
                  </div>
                  <div className="p-2.5 bg-emerald-950/60 rounded-lg border border-emerald-500/50 text-emerald-200 font-bold">
                    <span>Step 3:</span> Runner 1 at [40], Runner 2 at [40]! 💥 COLLISION AT LOOP START [40]!
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 italic">
                Because L = 3 and d = 3, taking 3 steps from both positions is guaranteed to collide right at Node 40 (the loop entrance)!
              </p>
            </div>

          </div>
        </section>

        {/* SECTION 6: RUNNABLE C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                <span>🛠️</span> Runnable C Implementation with Zero Memory Leaks
              </h2>
              <p className="text-xs text-slate-400">
                A complete, production-grade C implementation covering all 3 phases and safe node memory deallocation.
              </p>
            </div>
          </div>

          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="floyd_cycle_demo.c"
          />
        </section>

        {/* SECTION 7: PRACTICE QUESTIONS & FAQS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 8: PRINTABLE STUDY NOTES */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 2 Study Note: Floyd's Cycle-Finding Algorithm & Glossary"
          />
        </section>

        {/* SECTION 9: TEACHER PROFILE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <Teacher />
        </section>

      </div>
    </>
  );
}
