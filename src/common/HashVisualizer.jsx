// ============================================================================
// HashVisualizer.jsx - Pro-Grade Interactive Hash Table & Collision Studio
// Features:
// - Multiple Collision Resolution Techniques:
//     • Separate Chaining (Linked Lists / Buckets)
//     • Open Addressing - Linear Probing: h(k, i) = (h(k) + i) mod m
//     • Open Addressing - Quadratic Probing: h(k, i) = (h(k) + i + i²) mod m
//     • Open Addressing - Double Hashing: h(k, i) = (h1(k) + i * h2(k)) mod m
// - Configurable Hash Functions:
//     • Division Method (k mod m)
//     • DJB2 Polynomial Rolling Hash
//     • Knuth's Multiplication Method
//     • Mid-Square Method
// - Step-by-Step Animated Operations: Insert, Search, Delete (with Tombstones)
// - Dynamic Rehash & Table Resizing (Auto & Manual prime re-allocation)
// - Real-Time Telemetry: Load Factor (α), Capacity (m), Collisions, Max Chain/Cluster
// - Interactive "How to Use" Collapsible Guide with Step Cards & Color Legend
// - Collapsible "Algorithm Studio" with ANSI C Code, Complexities & Theory Notes
// - Live Pointer Trace & Execution Console
// ============================================================================

import React, { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hash,
  Database,
  Plus,
  Search,
  Trash2,
  RefreshCw,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  BookOpen,
  Code2,
  CheckCircle2,
  AlertTriangle,
  Terminal,
  Cpu,
  Layers,
  ArrowRight,
  Sliders,
  Copy,
  Check,
  HelpCircle,
  Lightbulb,
  X,
  Zap,
  Info,
  Maximize2
} from "lucide-react";

// ============================================================================
// PRIME NUMBERS FOR REHASHING
// ============================================================================
const PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

const getNextPrime = (current) => {
  const next = PRIMES.find((p) => p > current);
  return next || current * 2 + 1;
};

// ============================================================================
// HASH CALCULATION ENGINES
// ============================================================================
const computeHash = (key, m, method = "division") => {
  const isNumeric = typeof key === "number" || (!isNaN(Number(key)) && key !== "");
  const numVal = isNumeric ? Math.abs(parseInt(key, 10)) : 0;
  
  // Calculate ASCII sum for string
  let asciiSum = 0;
  const strKey = String(key);
  for (let i = 0; i < strKey.length; i++) {
    asciiSum += strKey.charCodeAt(i);
  }

  let rawHash = 0;
  let breakdown = "";

  switch (method) {
    case "division": {
      if (isNumeric) {
        rawHash = numVal % m;
        breakdown = `h(${numVal}) = ${numVal} % ${m} = ${rawHash}`;
      } else {
        rawHash = asciiSum % m;
        breakdown = `ASCII sum("${strKey}") = ${asciiSum} -> ${asciiSum} % ${m} = ${rawHash}`;
      }
      break;
    }
    case "djb2": {
      let hash = 5381;
      for (let i = 0; i < strKey.length; i++) {
        hash = ((hash << 5) + hash) + strKey.charCodeAt(i);
        hash = hash & hash; // Convert to 32bit int
      }
      const positiveHash = Math.abs(hash);
      rawHash = positiveHash % m;
      breakdown = `djb2("${strKey}") = ${positiveHash} % ${m} = ${rawHash}`;
      break;
    }
    case "multiplication": {
      // Knuth's multiplicative method: floor(m * (key * A mod 1)), A ≈ 0.6180339887
      const val = isNumeric ? numVal : asciiSum;
      const A = 0.6180339887;
      const product = val * A;
      const fractional = product - Math.floor(product);
      rawHash = Math.floor(m * fractional);
      breakdown = `Knuth: ⌊${m} * ((${val} * 0.618) mod 1)⌋ = ${rawHash}`;
      break;
    }
    case "mid_square": {
      const val = isNumeric ? numVal : (asciiSum % 100);
      const squared = val * val;
      const sqStr = String(squared);
      // Extract middle digits
      let mid = squared;
      if (sqStr.length > 2) {
        const start = Math.floor(sqStr.length / 4);
        const midStr = sqStr.substring(start, start + 2);
        mid = parseInt(midStr, 10) || squared;
      }
      rawHash = mid % m;
      breakdown = `(${val})² = ${squared} -> Mid-digits ${mid} % ${m} = ${rawHash}`;
      break;
    }
    default:
      rawHash = (isNumeric ? numVal : asciiSum) % m;
      breakdown = `${rawHash}`;
  }

  return { hash: Math.abs(rawHash) % m, breakdown, rawHash: Math.abs(rawHash) };
};

// Secondary hash for Double Hashing: h2(k) = R - (k % R), where R is a prime < m
const computeSecondaryHash = (key, m) => {
  const isNumeric = typeof key === "number" || (!isNaN(Number(key)) && key !== "");
  const val = isNumeric ? Math.abs(parseInt(key, 10)) : String(key).split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const R = m > 5 ? 5 : 3;
  const step = R - (val % R);
  return {
    step: step === 0 ? 1 : step,
    breakdown: `h2(k) = ${R} - (${val} % ${R}) = ${step === 0 ? 1 : step}`
  };
};

// ============================================================================
// EXPERT ALGORITHM REPOSITORY (C Code, Invariants, Complexities)
// ============================================================================
const HASH_ALGORITHMS = {
  chaining: {
    name: "Separate Chaining",
    subtitle: "Closed Addressing via Singly Linked Lists",
    cCode: `// ============================================================
// ANSI C: Hash Table with Separate Chaining
// ============================================================
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TABLE_SIZE 11

typedef struct Node {
    char key[64];
    int value;
    struct Node* next;
} Node;

typedef struct HashTable {
    Node* buckets[TABLE_SIZE];
    int count;
} HashTable;

unsigned int hash_function(const char* key, int m) {
    unsigned int sum = 0;
    for (int i = 0; key[i] != '\\0'; i++) {
        sum += (unsigned char)key[i];
    }
    return sum % m;
}

HashTable* create_table() {
    HashTable* ht = (HashTable*)malloc(sizeof(HashTable));
    ht->count = 0;
    for (int i = 0; i < TABLE_SIZE; i++) ht->buckets[i] = NULL;
    return ht;
}

void insert(HashTable* ht, const char* key, int value) {
    unsigned int idx = hash_function(key, TABLE_SIZE);
    Node* curr = ht->buckets[idx];
    
    // Check if key already exists, update value
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            curr->value = value;
            return;
        }
        curr = curr->next;
    }
    
    // Prepend new node
    Node* new_node = (Node*)malloc(sizeof(Node));
    strncpy(new_node->key, key, sizeof(new_node->key) - 1);
    new_node->value = value;
    new_node->next = ht->buckets[idx];
    ht->buckets[idx] = new_node;
    ht->count++;
}

int search(HashTable* ht, const char* key, int* out_val) {
    unsigned int idx = hash_function(key, TABLE_SIZE);
    Node* curr = ht->buckets[idx];
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            *out_val = curr->value;
            return 1; // Found
        }
        curr = curr->next;
    }
    return 0; // Not Found
}

int delete_key(HashTable* ht, const char* key) {
    unsigned int idx = hash_function(key, TABLE_SIZE);
    Node* curr = ht->buckets[idx];
    Node* prev = NULL;
    
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            if (prev) prev->next = curr->next;
            else ht->buckets[idx] = curr->next;
            free(curr);
            ht->count--;
            return 1;
        }
        prev = curr;
        curr = curr->next;
    }
    return 0;
}`,
    timeComplexity: {
      average: "O(1 + α)",
      worst: "O(n)",
      insert: "O(1)",
      search: "O(1 + α)",
      delete: "O(1 + α)"
    },
    spaceComplexity: "O(m + n)",
    invariants: [
      "Load Factor α = n / m can safely exceed 1.0 without breaking.",
      "Collisions append to independent linked chains at bucket indices.",
      "Worst-case O(n) occurs when all keys generate the same hash value."
    ],
    pitfalls: [
      "Cache locality is suboptimal due to linked list pointer indirection.",
      "High α (> 1.5) degrades lookups to linear linked list searches."
    ]
  },
  linear: {
    name: "Linear Probing",
    subtitle: "Open Addressing: h(k, i) = (h(k) + i) mod m",
    cCode: `// ============================================================
// ANSI C: Hash Table with Linear Probing & Tombstones
// ============================================================
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TABLE_SIZE 11

typedef enum { EMPTY, OCCUPIED, DELETED } SlotState;

typedef struct {
    char key[64];
    int value;
    SlotState state;
} Entry;

typedef struct {
    Entry slots[TABLE_SIZE];
    int count;
} OpenTable;

unsigned int hash_function(const char* key, int m) {
    unsigned int sum = 0;
    for (int i = 0; key[i]; i++) sum += (unsigned char)key[i];
    return sum % m;
}

void insert_linear(OpenTable* ht, const char* key, int val) {
    if (ht->count >= TABLE_SIZE) return; // Table full
    unsigned int h = hash_function(key, TABLE_SIZE);
    
    int first_deleted = -1;
    for (int i = 0; i < TABLE_SIZE; i++) {
        int idx = (h + i) % TABLE_SIZE;
        if (ht->slots[idx].state == OCCUPIED) {
            if (strcmp(ht->slots[idx].key, key) == 0) {
                ht->slots[idx].value = val;
                return;
            }
        } else if (ht->slots[idx].state == DELETED) {
            if (first_deleted == -1) first_deleted = idx;
        } else {
            // EMPTY slot found
            int target = (first_deleted != -1) ? first_deleted : idx;
            strncpy(ht->slots[target].key, key, 63);
            ht->slots[target].value = val;
            ht->slots[target].state = OCCUPIED;
            ht->count++;
            return;
        }
    }
}

int search_linear(OpenTable* ht, const char* key, int* out_val) {
    unsigned int h = hash_function(key, TABLE_SIZE);
    for (int i = 0; i < TABLE_SIZE; i++) {
        int idx = (h + i) % TABLE_SIZE;
        if (ht->slots[idx].state == EMPTY) return 0; // End of cluster
        if (ht->slots[idx].state == OCCUPIED && strcmp(ht->slots[idx].key, key) == 0) {
            *out_val = ht->slots[idx].value;
            return 1;
        }
    }
    return 0;
}`,
    timeComplexity: {
      average: "O(1 / (1 - α))",
      worst: "O(n)",
      insert: "O(1 / (1 - α))",
      search: "O(1 / (1 - α))",
      delete: "O(1 / (1 - α))"
    },
    spaceComplexity: "O(m)",
    invariants: [
      "Strict capacity limit: Load factor α must remain strictly < 1.0 (recommended α ≤ 0.7).",
      "Deletions require Tombstones (DELETED state) to prevent breaking future probe chains.",
      "Subject to Primary Clustering: consecutive occupied blocks grow progressively larger."
    ],
    pitfalls: [
      "Primary clustering causes lookup times to spike drastically as α approaches 0.75.",
      "Accumulation of tombstone markers wastes probe time; periodic rehashing is required."
    ]
  },
  quadratic: {
    name: "Quadratic Probing",
    subtitle: "Open Addressing: h(k, i) = (h(k) + c1*i + c2*i²) mod m",
    cCode: `// Quadratic Probing Offset Sequence:
// idx = (h(k) + i + i*i) % TABLE_SIZE
// Mitigates primary clustering by jumping with increasing offsets (+1, +4, +9, +16...)`,
    timeComplexity: {
      average: "O(1 / (1 - α))",
      worst: "O(n)",
      insert: "O(1 / (1 - α))",
      search: "O(1 / (1 - α))",
      delete: "O(1 / (1 - α))"
    },
    spaceComplexity: "O(m)",
    invariants: [
      "Table size m should be prime to maximize probe coverage.",
      "Eliminates Primary Clustering by expanding probe intervals quadratically.",
      "Subject to Secondary Clustering: keys with the same initial hash follow the identical probe sequence."
    ],
    pitfalls: [
      "May fail to find an empty slot even if the table is not completely full if m is not prime and α > 0.5."
    ]
  },
  double_hash: {
    name: "Double Hashing",
    subtitle: "Open Addressing: h(k, i) = (h1(k) + i * h2(k)) mod m",
    cCode: `// Double Hashing:
// Step size depends on secondary hash h2(k).
// h1(k) = k % m
// h2(k) = R - (k % R), where R is prime < m
// idx = (h1(k) + i * h2(k)) % m`,
    timeComplexity: {
      average: "O(1 / (1 - α))",
      worst: "O(n)",
      insert: "O(1 / (1 - α))",
      search: "O(1 / (1 - α))",
      delete: "O(1 / (1 - α))"
    },
    spaceComplexity: "O(m)",
    invariants: [
      "Secondary hash h2(k) MUST NOT evaluate to 0 (otherwise infinite loop at slot h1(k)).",
      "Eliminates both Primary AND Secondary Clustering through key-dependent step intervals.",
      "Approximates uniform hashing closest to ideal theoretical limits."
    ],
    pitfalls: [
      "Computationally slightly more expensive due to computing two distinct hash evaluations."
    ]
  }
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HashVisualizer() {
  // Table Configuration State
  const [tableSize, setTableSize] = useState(11);
  const [collisionMode, setCollisionMode] = useState("chaining"); // chaining | linear | quadratic | double_hash
  const [hashFunction, setHashFunction] = useState("division"); // division | djb2 | multiplication | mid_square
  
  // Data State:
  // For chaining: Array of arrays [ [{ id, key, value }, ...] ] of length tableSize
  // For open addressing: Array of objects [ { key, value, state: 'EMPTY' | 'OCCUPIED' | 'DELETED', originalHash, probeCount } ]
  const [buckets, setBuckets] = useState(() => Array.from({ length: 11 }, () => []));
  const [openSlots, setOpenSlots] = useState(() => 
    Array.from({ length: 11 }, () => ({ key: null, value: null, state: "EMPTY", originalHash: null, probeCount: 0 }))
  );

  const bucketsRef = useRef(buckets);
  bucketsRef.current = buckets;
  const openSlotsRef = useRef(openSlots);
  openSlotsRef.current = openSlots;

  // User input states
  const [inputKey, setInputKey] = useState("");
  const [inputValue, setInputValue] = useState("");

  // Animation & Visual Highlights
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1); // 0.5x, 1x, 2x
  const [statusMessage, setStatusMessage] = useState("Hash visualizer ready. Insert keys or pick a preset.");
  const [hashBreakdown, setHashBreakdown] = useState(null);

  // Highlighting targets
  const [activeSlot, setActiveSlot] = useState(null); // Current probed slot index
  const [visitedSlots, setVisitedSlots] = useState([]); // Array of probed indices
  const [highlightedNodeId, setHighlightedNodeId] = useState(null); // Node id in chaining
  const [successSlot, setSuccessSlot] = useState(null); // Target slot
  const [notFoundHighlight, setNotFoundHighlight] = useState(false);

  // UI Panels
  const [showHowToUse, setShowHowToUse] = useState(false);
  const [showAlgoStudio, setShowAlgoStudio] = useState(false);
  const [selectedAlgoTab, setSelectedAlgoTab] = useState("chaining");
  const [isCopied, setIsCopied] = useState(false);

  // Logs & Metrics
  const [logs, setLogs] = useState([
    { time: "00:00", text: "Hash Table visualizer initialized (m = 11, Separate Chaining)." }
  ]);
  const [collisionCount, setCollisionCount] = useState(0);

  const pauseRef = useRef(isPaused);
  pauseRef.current = isPaused;

  const logConsole = useCallback((text) => {
    const time = new Date().toLocaleTimeString([], { minute: "2-digit", second: "2-digit" });
    setLogs((prev) => [{ time, text }, ...prev.slice(0, 49)]);
  }, []);

  // Sleep utility respecting speed and pause
  const sleep = useCallback(
    async (ms) => {
      const adjusted = ms / speed;
      const step = 50;
      let elapsed = 0;
      while (elapsed < adjusted) {
        while (pauseRef.current) {
          await new Promise((r) => setTimeout(r, 100));
        }
        await new Promise((r) => setTimeout(r, step));
        elapsed += step;
      }
    },
    [speed]
  );

  // Clear all highlights
  const clearHighlights = useCallback(() => {
    setActiveSlot(null);
    setVisitedSlots([]);
    setHighlightedNodeId(null);
    setSuccessSlot(null);
    setNotFoundHighlight(false);
  }, []);

  // Calculate telemetry metrics
  const totalElements = useMemo(() => {
    if (collisionMode === "chaining") {
      return buckets.reduce((acc, bucket) => acc + bucket.length, 0);
    }
    return openSlots.filter((s) => s.state === "OCCUPIED").length;
  }, [collisionMode, buckets, openSlots]);

  const loadFactor = useMemo(() => {
    return Number((totalElements / tableSize).toFixed(2));
  }, [totalElements, tableSize]);

  const maxChainOrCluster = useMemo(() => {
    if (collisionMode === "chaining") {
      return buckets.reduce((max, b) => Math.max(max, b.length), 0);
    }
    // Calculate longest continuous cluster of OCCUPIED slots in open addressing
    let maxCluster = 0;
    let curr = 0;
    for (let i = 0; i < openSlots.length; i++) {
      if (openSlots[i].state === "OCCUPIED") {
        curr++;
        maxCluster = Math.max(maxCluster, curr);
      } else {
        curr = 0;
      }
    }
    return maxCluster;
  }, [collisionMode, buckets, openSlots]);

  // Reset table for specified size and mode
  const handleResetTable = useCallback(
    (newSize = tableSize, newMode = collisionMode) => {
      clearHighlights();
      setIsProcessing(false);
      setTableSize(newSize);
      const newB = Array.from({ length: newSize }, () => []);
      const newS = Array.from({ length: newSize }, () => ({
        key: null,
        value: null,
        state: "EMPTY",
        originalHash: null,
        probeCount: 0
      }));
      bucketsRef.current = newB;
      openSlotsRef.current = newS;
      setBuckets(newB);
      setOpenSlots(newS);
      setCollisionCount(0);
      setHashBreakdown(null);
      setStatusMessage(`Table cleared and reset to capacity m = ${newSize} (${newMode}).`);
      logConsole(`Reset table to capacity m = ${newSize} (${newMode}).`);
    },
    [tableSize, collisionMode, clearHighlights, logConsole]
  );

  // ============================================================================
  // INSERT OPERATION
  // ============================================================================
  const handleInsert = async (manualKey, manualVal) => {
    const rawKey = manualKey !== undefined ? manualKey : inputKey;
    const rawVal = manualVal !== undefined ? manualVal : (inputValue || "100");

    if (!rawKey || String(rawKey).trim() === "") {
      setStatusMessage("Please enter a valid key to insert.");
      return;
    }

    const key = isNaN(Number(rawKey)) ? String(rawKey).trim() : Number(rawKey);
    const val = String(rawVal).trim();

    setIsProcessing(true);
    clearHighlights();

    const { hash: initialHash, breakdown } = computeHash(key, tableSize, hashFunction);
    setHashBreakdown(breakdown);
    setStatusMessage(`Hashing key '${key}' -> Initial slot h(k) = ${initialHash}`);
    logConsole(`[INSERT] Key: '${key}', Val: '${val}' -> Calculated hash slot: ${initialHash}`);

    setActiveSlot(initialHash);
    setVisitedSlots([initialHash]);
    await sleep(700);

    // MODE 1: SEPARATE CHAINING
    if (collisionMode === "chaining") {
      const currentChain = bucketsRef.current[initialHash] || [];
      let collisionOccurred = false;

      if (currentChain.length > 0) {
        collisionOccurred = true;
        setCollisionCount((prev) => prev + 1);
        setStatusMessage(`Collision detected at bucket ${initialHash}! Traversing chain...`);
        logConsole(`Collision at bucket ${initialHash}. Traversing existing ${currentChain.length} node(s)...`);
      }

      // Check for duplicate key update
      let existingIndex = -1;
      for (let i = 0; i < currentChain.length; i++) {
        setHighlightedNodeId(currentChain[i].id);
        setStatusMessage(`Comparing with node key '${currentChain[i].key}'...`);
        await sleep(500);

        if (String(currentChain[i].key) === String(key)) {
          existingIndex = i;
          break;
        }
      }

      if (existingIndex !== -1) {
        // Update existing node
        const updatedBuckets = [...bucketsRef.current];
        updatedBuckets[initialHash] = currentChain.map((node, idx) =>
          idx === existingIndex ? { ...node, value: val } : node
        );
        bucketsRef.current = updatedBuckets;
        setBuckets(updatedBuckets);
        setSuccessSlot(initialHash);
        setStatusMessage(`Updated key '${key}' with new value '${val}' at bucket ${initialHash}!`);
        logConsole(`Key '${key}' already existed in bucket ${initialHash}. Value updated to '${val}'.`);
      } else {
        // Prepend new node to chain
        const newNode = {
          id: `${key}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          key,
          value: val
        };
        const updatedBuckets = [...bucketsRef.current];
        updatedBuckets[initialHash] = [newNode, ...currentChain];
        bucketsRef.current = updatedBuckets;
        setBuckets(updatedBuckets);
        setHighlightedNodeId(newNode.id);
        setSuccessSlot(initialHash);
        setStatusMessage(
          collisionOccurred
            ? `Inserted '${key}' into bucket ${initialHash} after resolving collision!`
            : `Inserted '${key}' directly into empty bucket ${initialHash}!`
        );
        logConsole(`Successfully inserted '${key}' : '${val}' at bucket ${initialHash}.`);
      }

      await sleep(600);
      setHighlightedNodeId(null);
    } else {
      // MODE 2, 3, 4: OPEN ADDRESSING (Linear, Quadratic, Double Hashing)
      const secHash = collisionMode === "double_hash" ? computeSecondaryHash(key, tableSize) : null;
      if (secHash) {
        setHashBreakdown(`${breakdown} | Step size ${secHash.breakdown}`);
      }

      let inserted = false;
      let firstDeletedSlot = -1;
      const visited = [];

      for (let i = 0; i < tableSize; i++) {
        let slot = initialHash;
        if (collisionMode === "linear") {
          slot = (initialHash + i) % tableSize;
        } else if (collisionMode === "quadratic") {
          slot = (initialHash + i + i * i) % tableSize;
        } else if (collisionMode === "double_hash") {
          slot = (initialHash + i * secHash.step) % tableSize;
        }

        visited.push(slot);
        setVisitedSlots([...visited]);
        setActiveSlot(slot);

        const currentEntry = openSlotsRef.current[slot];

        if (currentEntry.state === "OCCUPIED") {
          if (String(currentEntry.key) === String(key)) {
            // Update existing key
            const nextSlots = [...openSlotsRef.current];
            nextSlots[slot] = { ...currentEntry, value: val };
            openSlotsRef.current = nextSlots;
            setOpenSlots(nextSlots);
            setSuccessSlot(slot);
            setStatusMessage(`Key '${key}' found at slot ${slot}. Value updated to '${val}'!`);
            logConsole(`Key '${key}' matched at slot ${slot}. Updated value.`);
            inserted = true;
            break;
          } else {
            // Collision!
            setCollisionCount((prev) => prev + 1);
            setStatusMessage(`Collision at slot ${slot} (occupied by '${currentEntry.key}'). Probing next...`);
            logConsole(`Probe #${i}: Collision at slot ${slot}. Occupied by '${currentEntry.key}'.`);
            await sleep(550);
          }
        } else if (currentEntry.state === "DELETED") {
          if (firstDeletedSlot === -1) firstDeletedSlot = slot;
          setStatusMessage(`Slot ${slot} contains Tombstone [DEL]. Probing further for existing key...`);
          await sleep(400);
        } else {
          // EMPTY slot found
          const targetSlot = firstDeletedSlot !== -1 ? firstDeletedSlot : slot;
          const nextSlots = [...openSlotsRef.current];
          nextSlots[targetSlot] = {
            key,
            value: val,
            state: "OCCUPIED",
            originalHash: initialHash,
            probeCount: i
          };
          openSlotsRef.current = nextSlots;
          setOpenSlots(nextSlots);
          setSuccessSlot(targetSlot);
          setStatusMessage(
            targetSlot === initialHash
              ? `Inserted '${key}' directly into empty slot ${targetSlot} (0 collisions)!`
              : `Inserted '${key}' at slot ${targetSlot} after ${i} probe step(s)!`
          );
          logConsole(`Successfully inserted '${key}' : '${val}' into slot ${targetSlot} (Probes: ${i}).`);
          inserted = true;
          break;
        }
      }

      if (!inserted) {
        if (firstDeletedSlot !== -1) {
          const nextSlots = [...openSlotsRef.current];
          nextSlots[firstDeletedSlot] = {
            key,
            value: val,
            state: "OCCUPIED",
            originalHash: initialHash,
            probeCount: tableSize
          };
          openSlotsRef.current = nextSlots;
          setOpenSlots(nextSlots);
          setSuccessSlot(firstDeletedSlot);
          setStatusMessage(`Inserted '${key}' into recycled tombstone slot ${firstDeletedSlot}!`);
          logConsole(`Recycled tombstone at slot ${firstDeletedSlot} for key '${key}'.`);
        } else {
          setNotFoundHighlight(true);
          setStatusMessage(`Table full! Could not find an empty slot for key '${key}'.`);
          logConsole(`Insertion failed: Table is completely full or probe sequence exhausted.`);
        }
      }
    }

    if (manualKey === undefined) {
      setInputKey("");
      setInputValue("");
    }
    await sleep(600);
    setIsProcessing(false);
  };

  // ============================================================================
  // SEARCH OPERATION
  // ============================================================================
  const handleSearch = async () => {
    if (!inputKey || String(inputKey).trim() === "") {
      setStatusMessage("Please enter a key to search for.");
      return;
    }

    const key = isNaN(Number(inputKey)) ? String(inputKey).trim() : Number(inputKey);

    setIsProcessing(true);
    clearHighlights();

    const { hash: initialHash, breakdown } = computeHash(key, tableSize, hashFunction);
    setHashBreakdown(breakdown);
    setStatusMessage(`Searching for '${key}' -> Initial hash bucket: ${initialHash}`);
    logConsole(`[SEARCH] Key: '${key}' -> Calculated hash: ${initialHash}`);

    setActiveSlot(initialHash);
    setVisitedSlots([initialHash]);
    await sleep(650);

    if (collisionMode === "chaining") {
      const currentChain = bucketsRef.current[initialHash] || [];
      let found = false;

      for (let i = 0; i < currentChain.length; i++) {
        setHighlightedNodeId(currentChain[i].id);
        setStatusMessage(`Inspecting bucket ${initialHash}, node #${i + 1} (key: '${currentChain[i].key}')...`);
        await sleep(550);

        if (String(currentChain[i].key) === String(key)) {
          found = true;
          setSuccessSlot(initialHash);
          setStatusMessage(`FOUND! Key '${key}' with value '${currentChain[i].value}' at bucket ${initialHash}!`);
          logConsole(`[SUCCESS] Found key '${key}' = '${currentChain[i].value}' in bucket ${initialHash}.`);
          break;
        }
      }

      if (!found) {
        setNotFoundHighlight(true);
        setStatusMessage(`NOT FOUND: Key '${key}' does not exist in bucket ${initialHash}.`);
        logConsole(`[MISS] Key '${key}' not found in hash table.`);
      }
    } else {
      // OPEN ADDRESSING SEARCH
      const secHash = collisionMode === "double_hash" ? computeSecondaryHash(key, tableSize) : null;
      let found = false;
      const visited = [];

      for (let i = 0; i < tableSize; i++) {
        let slot = initialHash;
        if (collisionMode === "linear") slot = (initialHash + i) % tableSize;
        else if (collisionMode === "quadratic") slot = (initialHash + i + i * i) % tableSize;
        else if (collisionMode === "double_hash") slot = (initialHash + i * secHash.step) % tableSize;

        visited.push(slot);
        setVisitedSlots([...visited]);
        setActiveSlot(slot);

        const currentEntry = openSlotsRef.current[slot];

        if (currentEntry.state === "EMPTY") {
          // Reached empty slot; key is guaranteed not to exist
          setStatusMessage(`Reached EMPTY slot ${slot}. Key '${key}' is NOT in table.`);
          logConsole(`Probe stopped at empty slot ${slot}. Key not found.`);
          break;
        } else if (currentEntry.state === "OCCUPIED" && String(currentEntry.key) === String(key)) {
          found = true;
          setSuccessSlot(slot);
          setStatusMessage(`FOUND! Key '${key}' with value '${currentEntry.value}' at slot ${slot} (${i} probes)!`);
          logConsole(`[SUCCESS] Key '${key}' found at slot ${slot} after ${i} probe steps.`);
          break;
        } else {
          setStatusMessage(`Slot ${slot} (${currentEntry.state === "DELETED" ? "DEL" : `'${currentEntry.key}'`}) != '${key}'. Probing next...`);
          await sleep(550);
        }
      }

      if (!found) {
        setNotFoundHighlight(true);
        setStatusMessage(`NOT FOUND: Key '${key}' does not exist in table.`);
        logConsole(`[MISS] Key '${key}' not found after probing sequence.`);
      }
    }

    await sleep(600);
    setIsProcessing(false);
  };

  // ============================================================================
  // DELETE OPERATION
  // ============================================================================
  const handleDelete = async () => {
    if (!inputKey || String(inputKey).trim() === "") {
      setStatusMessage("Please enter a key to delete.");
      return;
    }

    const key = isNaN(Number(inputKey)) ? String(inputKey).trim() : Number(inputKey);

    setIsProcessing(true);
    clearHighlights();

    const { hash: initialHash, breakdown } = computeHash(key, tableSize, hashFunction);
    setHashBreakdown(breakdown);
    setStatusMessage(`Deleting '${key}' -> Initial hash bucket: ${initialHash}`);
    logConsole(`[DELETE] Key: '${key}' -> Hashing to slot ${initialHash}`);

    setActiveSlot(initialHash);
    setVisitedSlots([initialHash]);
    await sleep(650);

    if (collisionMode === "chaining") {
      const currentChain = bucketsRef.current[initialHash] || [];
      const targetIndex = currentChain.findIndex((n) => String(n.key) === String(key));

      if (targetIndex !== -1) {
        setHighlightedNodeId(currentChain[targetIndex].id);
        setStatusMessage(`Found node '${key}' in bucket ${initialHash}. Unlinking pointer...`);
        await sleep(500);

        const updatedBuckets = [...bucketsRef.current];
        updatedBuckets[initialHash] = currentChain.filter((_, idx) => idx !== targetIndex);
        bucketsRef.current = updatedBuckets;
        setBuckets(updatedBuckets);
        setSuccessSlot(initialHash);
        setStatusMessage(`Successfully deleted key '${key}' from bucket ${initialHash}!`);
        logConsole(`Deleted key '${key}' from bucket ${initialHash}.`);
      } else {
        setNotFoundHighlight(true);
        setStatusMessage(`Cannot delete: Key '${key}' does not exist in bucket ${initialHash}.`);
        logConsole(`Key '${key}' not found for deletion.`);
      }
    } else {
      // OPEN ADDRESSING DELETION (TOMBSTONING)
      const secHash = collisionMode === "double_hash" ? computeSecondaryHash(key, tableSize) : null;
      let foundSlot = -1;
      const visited = [];

      for (let i = 0; i < tableSize; i++) {
        let slot = initialHash;
        if (collisionMode === "linear") slot = (initialHash + i) % tableSize;
        else if (collisionMode === "quadratic") slot = (initialHash + i + i * i) % tableSize;
        else if (collisionMode === "double_hash") slot = (initialHash + i * secHash.step) % tableSize;

        visited.push(slot);
        setVisitedSlots([...visited]);
        setActiveSlot(slot);

        const currentEntry = openSlotsRef.current[slot];
        if (currentEntry.state === "EMPTY") break;
        if (currentEntry.state === "OCCUPIED" && String(currentEntry.key) === String(key)) {
          foundSlot = slot;
          break;
        }
        await sleep(450);
      }

      if (foundSlot !== -1) {
        const nextSlots = [...openSlotsRef.current];
        nextSlots[foundSlot] = {
          key: null,
          value: null,
          state: "DELETED", // Lazy Deletion Tombstone
          originalHash: null,
          probeCount: 0
        };
        openSlotsRef.current = nextSlots;
        setOpenSlots(nextSlots);
        setSuccessSlot(foundSlot);
        setStatusMessage(`Deleted '${key}' from slot ${foundSlot} and placed Tombstone [DEL]!`);
        logConsole(`Deleted key '${key}' at slot ${foundSlot}. Set state to DELETED (Tombstone).`);
      } else {
        setNotFoundHighlight(true);
        setStatusMessage(`Cannot delete: Key '${key}' not found in table.`);
        logConsole(`Key '${key}' not found for deletion.`);
      }
    }

    setInputKey("");
    await sleep(600);
    setIsProcessing(false);
  };

  // ============================================================================
  // REHASHING & DYNAMIC RESIZING
  // ============================================================================
  const handleRehash = async () => {
    const newCapacity = getNextPrime(tableSize);
    setIsProcessing(true);
    clearHighlights();
    setStatusMessage(`Rehashing table: resizing capacity from ${tableSize} -> ${newCapacity} (Next Prime)...`);
    logConsole(`[REHASH] Initiating table expansion from m = ${tableSize} to prime m = ${newCapacity}...`);

    // Collect all existing key-value pairs
    const existingEntries = [];
    if (collisionMode === "chaining") {
      bucketsRef.current.forEach((chain) => {
        chain.forEach((node) => existingEntries.push({ key: node.key, value: node.value }));
      });
    } else {
      openSlotsRef.current.forEach((slot) => {
        if (slot.state === "OCCUPIED") {
          existingEntries.push({ key: slot.key, value: slot.value });
        }
      });
    }

    await sleep(700);

    // Reset table with new size
    setTableSize(newCapacity);
    const newB = Array.from({ length: newCapacity }, () => []);
    const newS = Array.from({ length: newCapacity }, () => ({
      key: null,
      value: null,
      state: "EMPTY",
      originalHash: null,
      probeCount: 0
    }));
    bucketsRef.current = newB;
    openSlotsRef.current = newS;
    setBuckets(newB);
    setOpenSlots(newS);
    setCollisionCount(0);

    await sleep(500);

    // Re-insert entries sequentially into new table
    for (let i = 0; i < existingEntries.length; i++) {
      const item = existingEntries[i];
      setStatusMessage(`Rehashing entry ${i + 1}/${existingEntries.length}: '${item.key}'...`);
      const { hash: newHash } = computeHash(item.key, newCapacity, hashFunction);
      setActiveSlot(newHash);

      if (collisionMode === "chaining") {
        const nextB = [...bucketsRef.current];
        const newNode = {
          id: `${item.key}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          key: item.key,
          value: item.value
        };
        nextB[newHash] = [newNode, ...nextB[newHash]];
        bucketsRef.current = nextB;
        setBuckets(nextB);
      } else {
        const nextS = [...openSlotsRef.current];
        let target = newHash;
        for (let step = 0; step < newCapacity; step++) {
          const probeIdx = (newHash + step) % newCapacity;
          if (nextS[probeIdx].state === "EMPTY") {
            target = probeIdx;
            break;
          }
        }
        nextS[target] = {
          key: item.key,
          value: item.value,
          state: "OCCUPIED",
          originalHash: newHash,
          probeCount: 0
        };
        openSlotsRef.current = nextS;
        setOpenSlots(nextS);
      }
      await sleep(300);
    }

    clearHighlights();
    setStatusMessage(`Rehashing complete! New capacity: m = ${newCapacity}, Load factor: ${(existingEntries.length / newCapacity).toFixed(2)}.`);
    logConsole(`[REHASH COMPLETED] Re-inserted ${existingEntries.length} elements into table of size ${newCapacity}.`);
    setIsProcessing(false);
  };

  // ============================================================================
  // PRESETS
  // ============================================================================
  const loadPreset = async (presetType) => {
    if (isProcessing) return;
    handleResetTable(11, collisionMode);
    await sleep(300);

    if (presetType === "classic_numbers") {
      const items = [
        { k: 15, v: "Alpha" },
        { k: 26, v: "Beta" },
        { k: 37, v: "Gamma" },
        { k: 48, v: "Delta" },
        { k: 59, v: "Epsilon" }
      ];
      for (const item of items) {
        await handleInsert(item.k, item.v);
      }
    } else if (presetType === "collision_heavy") {
      // 11, 22, 33, 44 all have k % 11 == 0
      const items = [
        { k: 11, v: "Root" },
        { k: 22, v: "Branch1" },
        { k: 33, v: "Branch2" },
        { k: 44, v: "Leaf" }
      ];
      for (const item of items) {
        await handleInsert(item.k, item.v);
      }
    } else if (presetType === "words") {
      const items = [
        { k: "apple", v: "Fruit" },
        { k: "banana", v: "Tropical" },
        { k: "cherry", v: "Berry" },
        { k: "date", v: "Palm" },
        { k: "fig", v: "Sweet" }
      ];
      for (const item of items) {
        await handleInsert(item.k, item.v);
      }
    } else if (presetType === "even_spread") {
      const items = [
        { k: 1, v: "One" },
        { k: 13, v: "Two" },
        { k: 25, v: "Three" },
        { k: 38, v: "Four" },
        { k: 50, v: "Five" }
      ];
      for (const item of items) {
        await handleInsert(item.k, item.v);
      }
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* ==================================================================== */}
      {/* HEADER SECTION */}
      {/* ==================================================================== */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-400 p-[1px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Hash className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  Hash Table Visualizer
                  <span className="text-xs px-2 py-0.5 rounded-full font-mono font-medium bg-cyan-950 border border-cyan-800 text-cyan-400">
                    O(1) Studio
                  </span>
                </h1>
              </div>
              <p className="text-xs text-slate-400">
                Interactive Chaining, Open Addressing, Hash Functions & Load Factor Resizing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* How to Use Toggle */}
            <button
              onClick={() => setShowHowToUse((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all border cursor-pointer ${
                showHowToUse
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 font-semibold shadow-md shadow-emerald-500/20"
                  : "bg-slate-900 hover:bg-slate-800 text-emerald-400 border-emerald-800/60"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showHowToUse ? "Close Guide" : "How to Use"}</span>
            </button>

            {/* Algorithm Studio Toggle */}
            <button
              onClick={() => setShowAlgoStudio((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all border cursor-pointer ${
                showAlgoStudio
                  ? "bg-cyan-500 text-slate-950 border-cyan-400 font-semibold shadow-md shadow-cyan-500/20"
                  : "bg-slate-900 hover:bg-slate-800 text-cyan-400 border-cyan-800/60"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Algorithm Studio</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* ==================================================================== */}
        {/* HOW TO USE GUIDE (COLLAPSIBLE) */}
        {/* ==================================================================== */}
        <AnimatePresence>
          {showHowToUse && (
            <motion.div
              layout
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-emerald-500/30 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white flex items-center gap-2">
                        How to Use the Hash Table Visualizer
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono font-semibold">
                          QUICK GUIDE
                        </span>
                      </h2>
                      <p className="text-xs text-slate-400">
                        Master collision resolution, probe intervals, hash functions, and load factor dynamics.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowHowToUse(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 4-Step Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {/* Step 1 */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                        STEP 1
                      </span>
                      <Plus className="w-4 h-4 text-cyan-400" />
                    </div>
                    <h3 className="text-xs font-semibold text-slate-200">Insert, Search & Delete</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Enter any integer or string key (e.g. <code className="text-cyan-300">42</code> or{" "}
                      <code className="text-cyan-300">"apple"</code>). Click <b>Insert</b>, <b>Search</b>, or{" "}
                      <b>Delete</b> to trace step-by-step executions.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                        STEP 2
                      </span>
                      <Layers className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="text-xs font-semibold text-slate-200">Collision Strategies</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Toggle between <b>Separate Chaining</b> (linked lists per bucket) and <b>Open Addressing</b>{" "}
                      (Linear Probing, Quadratic Probing, or Double Hashing).
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800 font-bold">
                        STEP 3
                      </span>
                      <Cpu className="w-4 h-4 text-amber-400" />
                    </div>
                    <h3 className="text-xs font-semibold text-slate-200">Hash Functions & Breakdown</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Choose between <b>Division (k % m)</b>, <b>DJB2</b>, <b>Knuth Multiplication</b>, or{" "}
                      <b>Mid-Square</b>. Watch the real-time arithmetic breakdown banner below.
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800 font-bold">
                        STEP 4
                      </span>
                      <Maximize2 className="w-4 h-4 text-purple-400" />
                    </div>
                    <h3 className="text-xs font-semibold text-slate-200">Load Factor & Rehash</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Keep an eye on Load Factor <code className="text-purple-300">α = n/m</code>. When α &gt; 0.75,
                      hit <b>Rehash Table</b> to double capacity to the next prime and clear tombstones!
                    </p>
                  </div>
                </div>

                {/* Color Legend Bar */}
                <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                  <span className="text-slate-400 font-mono text-[11px] flex items-center gap-1.5 font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> COLOR LEGEND:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-slate-800 border border-slate-600 inline-block" />
                    <span className="text-slate-300 text-[11px]">Empty Slot</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-cyan-500/20 border border-cyan-400 inline-block" />
                    <span className="text-cyan-300 text-[11px]">Primary Hash Slot h(k)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-amber-500/20 border border-amber-400 inline-block" />
                    <span className="text-amber-300 text-[11px]">Probing / Collision</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-400 inline-block" />
                    <span className="text-emerald-300 text-[11px]">Target Found / Inserted</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-rose-500/20 border border-rose-400 inline-block" />
                    <span className="text-rose-300 text-[11px]">Tombstone (DEL)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================================================================== */}
        {/* ALGORITHM STUDIO & EXPLANATION (COLLAPSIBLE) */}
        {/* ==================================================================== */}
        <AnimatePresence>
          {showAlgoStudio && (
            <motion.div
              layout
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="p-5 rounded-2xl bg-slate-900 border border-cyan-500/30 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white flex items-center gap-2">
                        Hash Table Algorithm Studio & Complexity Theory
                      </h2>
                      <p className="text-xs text-slate-400">
                        Production C code, asymptotic bounds, clustering analysis, and load factor invariants.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAlgoStudio(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Algo Select Tabs */}
                <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
                  {Object.entries(HASH_ALGORITHMS).map(([key, algo]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedAlgoTab(key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                        selectedAlgoTab === key
                          ? "bg-cyan-500 text-slate-950 font-semibold"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                      }`}
                    >
                      {algo.name}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                {(() => {
                  const currentAlgo = HASH_ALGORITHMS[selectedAlgoTab];
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Left: Code Box */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <Code2 className="w-4 h-4 text-cyan-400" />
                            <span>{currentAlgo.name} (ANSI C Implementation)</span>
                          </span>
                          <button
                            onClick={() => handleCopyCode(currentAlgo.cCode)}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs flex items-center gap-1 transition cursor-pointer"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopied ? "Copied!" : "Copy Code"}</span>
                          </button>
                        </div>
                        <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono overflow-x-auto max-h-[380px] leading-relaxed">
                          <code>{currentAlgo.cCode}</code>
                        </pre>
                      </div>

                      {/* Right: Complexities & Invariants */}
                      <div className="space-y-4">
                        {/* Time Complexity Card */}
                        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                          <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Zap className="w-4 h-4 text-amber-400" /> Complexity Analysis
                          </h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">Average Case Time</span>
                              <span className="font-mono font-bold text-emerald-400 text-sm">
                                {currentAlgo.timeComplexity.average}
                              </span>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">Worst Case Time</span>
                              <span className="font-mono font-bold text-rose-400 text-sm">
                                {currentAlgo.timeComplexity.worst}
                              </span>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">Lookup / Search</span>
                              <span className="font-mono font-bold text-cyan-400">
                                {currentAlgo.timeComplexity.search}
                              </span>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">Auxiliary Space</span>
                              <span className="font-mono font-bold text-purple-400">
                                {currentAlgo.spaceComplexity}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Invariants & Pitfalls */}
                        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                          <h4 className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" /> Core Invariants
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-300">
                            {currentAlgo.invariants.map((inv, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-emerald-400 font-bold">•</span>
                                <span>{inv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                          <h4 className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4" /> Pitfalls & Mitigations
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-300">
                            {currentAlgo.pitfalls.map((pit, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-amber-400 font-bold">•</span>
                                <span>{pit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================================================================== */}
        {/* TOP CONFIGURATION & PRESET TOOLBAR */}
        {/* ==================================================================== */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Strategy & Function Pickers */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Collision Strategy */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Strategy:</span>
                <select
                  value={collisionMode}
                  disabled={isProcessing}
                  onChange={(e) => {
                    const newMode = e.target.value;
                    setCollisionMode(newMode);
                    handleResetTable(tableSize, newMode);
                  }}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium text-cyan-400 focus:outline-none focus:border-cyan-500 cursor-pointer"
                >
                  <option value="chaining">Separate Chaining</option>
                  <option value="linear">Linear Probing</option>
                  <option value="quadratic">Quadratic Probing</option>
                  <option value="double_hash">Double Hashing</option>
                </select>
              </div>

              {/* Hash Function */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Hash Func:</span>
                <select
                  value={hashFunction}
                  disabled={isProcessing}
                  onChange={(e) => setHashFunction(e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium text-emerald-400 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="division">Division Method (k % m)</option>
                  <option value="djb2">DJB2 Polynomial Hash</option>
                  <option value="multiplication">Knuth Multiplication</option>
                  <option value="mid_square">Mid-Square Method</option>
                </select>
              </div>

              {/* Capacity Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Capacity m:</span>
                <select
                  value={tableSize}
                  disabled={isProcessing}
                  onChange={(e) => handleResetTable(Number(e.target.value), collisionMode)}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs font-medium text-purple-400 focus:outline-none focus:border-purple-500 cursor-pointer"
                >
                  {PRIMES.map((p) => (
                    <option key={p} value={p}>
                      m = {p} (Prime)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Presets & Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Presets:</span>
              <button
                disabled={isProcessing}
                onClick={() => loadPreset("classic_numbers")}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition cursor-pointer disabled:opacity-50"
              >
                Numbers
              </button>
              <button
                disabled={isProcessing}
                onClick={() => loadPreset("collision_heavy")}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-amber-800 text-xs text-amber-300 transition cursor-pointer disabled:opacity-50"
              >
                Collisions (Same Slot)
              </button>
              <button
                disabled={isProcessing}
                onClick={() => loadPreset("words")}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition cursor-pointer disabled:opacity-50"
              >
                Words
              </button>
              <button
                disabled={isProcessing}
                onClick={() => loadPreset("even_spread")}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition cursor-pointer disabled:opacity-50"
              >
                Even Spread
              </button>

              {/* Speed Buttons */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 ml-2">
                {[0.5, 1, 2].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono transition cursor-pointer ${
                      speed === s ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              {/* Clear */}
              <button
                disabled={isProcessing}
                onClick={() => handleResetTable(tableSize, collisionMode)}
                className="p-1.5 rounded-lg bg-slate-950 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-800 text-rose-400 transition cursor-pointer disabled:opacity-50"
                title="Clear Table"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Operation Input Form */}
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Key:</span>
              <input
                type="text"
                disabled={isProcessing}
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleInsert()}
                placeholder="e.g. 42 or 'apple'"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-36"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Value:</span>
              <input
                type="text"
                disabled={isProcessing}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleInsert()}
                placeholder="e.g. 'fruit'"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-28"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 ml-auto">
              <button
                disabled={isProcessing}
                onClick={() => handleInsert()}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-md shadow-cyan-600/20 disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>Insert</span>
              </button>

              <button
                disabled={isProcessing}
                onClick={handleSearch}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-cyan-800 text-cyan-300 font-medium text-xs flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>

              <button
                disabled={isProcessing}
                onClick={handleDelete}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/50 border border-rose-900 text-rose-300 font-medium text-xs flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>

              <button
                disabled={isProcessing}
                onClick={handleRehash}
                className="px-3 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-700 text-purple-300 font-medium text-xs flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                title="Expand table capacity to next prime and rehash all elements"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? "animate-spin" : ""}`} />
                <span>Rehash (2x Prime)</span>
              </button>
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* TELEMETRY & LIVE STATE BANNER */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {/* Metric 1: Load Factor */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              Load Factor (α = n / m)
            </span>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-xl font-bold font-mono ${
                  loadFactor > 0.75 ? "text-rose-400" : loadFactor > 0.5 ? "text-amber-400" : "text-emerald-400"
                }`}
              >
                {loadFactor}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                {loadFactor > 0.75 ? "(High - Rehash!)" : "(Optimal)"}
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  loadFactor > 0.75 ? "bg-rose-500" : loadFactor > 0.5 ? "bg-amber-500" : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min(loadFactor * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Metric 2: Capacity m */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Table Capacity (m)</span>
            <span className="text-xl font-bold font-mono text-purple-400 block">{tableSize}</span>
            <span className="text-[10px] text-slate-500 font-mono">Prime Array Slots</span>
          </div>

          {/* Metric 3: Elements n */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Elements (n)</span>
            <span className="text-xl font-bold font-mono text-cyan-400 block">{totalElements}</span>
            <span className="text-[10px] text-slate-500 font-mono">Stored Key-Values</span>
          </div>

          {/* Metric 4: Total Collisions */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Total Collisions</span>
            <span className="text-xl font-bold font-mono text-amber-400 block">{collisionCount}</span>
            <span className="text-[10px] text-slate-500 font-mono">Slot Contentions</span>
          </div>

          {/* Metric 5: Max Chain / Cluster */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              {collisionMode === "chaining" ? "Max Chain Depth" : "Max Cluster Size"}
            </span>
            <span className="text-xl font-bold font-mono text-teal-400 block">{maxChainOrCluster}</span>
            <span className="text-[10px] text-slate-500 font-mono">
              {collisionMode === "chaining" ? "Deepest Bucket" : "Longest Contiguous"}
            </span>
          </div>
        </div>

        {/* Live Calculation & Status Banner */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-800/40 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${isProcessing ? "bg-amber-500/20 text-amber-400 animate-pulse" : "bg-cyan-500/20 text-cyan-400"}`}>
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold text-white block">{statusMessage}</span>
              {hashBreakdown && (
                <span className="text-[11px] font-mono text-cyan-300 block mt-0.5">
                  Calculation: {hashBreakdown}
                </span>
              )}
            </div>
          </div>

          {isProcessing && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused((prev) => !prev)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1 cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
                <span>{isPaused ? "Resume" : "Pause"}</span>
              </button>
            </div>
          )}
        </div>

        {/* ==================================================================== */}
        {/* MAIN VISUALIZATION CANVAS */}
        {/* ==================================================================== */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>
                {collisionMode === "chaining"
                  ? "Separate Chaining Bucket Array & Linked Chains"
                  : `Open Addressing Array (${HASH_ALGORITHMS[collisionMode]?.name})`}
              </span>
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Capacity: <span className="text-cyan-400 font-bold">{tableSize}</span> slots
            </span>
          </div>

          {/* VIEW A: SEPARATE CHAINING (BUCKETS WITH LINKED LIST CHAINS) */}
          {collisionMode === "chaining" ? (
            <div className="space-y-3 max-h-[580px] overflow-y-auto pr-2">
              {buckets.map((chain, index) => {
                const isCurrentHash = activeSlot === index;
                const isProbed = visitedSlots.includes(index);
                const isSuccess = successSlot === index;

                return (
                  <div
                    key={index}
                    className={`p-3 rounded-xl border transition-all duration-300 flex flex-wrap items-center gap-3 ${
                      isSuccess
                        ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10"
                        : isCurrentHash
                        ? "bg-cyan-950/50 border-cyan-400 shadow-lg shadow-cyan-500/20"
                        : isProbed
                        ? "bg-amber-950/30 border-amber-500/60"
                        : "bg-slate-950/70 border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    {/* Bucket Slot Header */}
                    <div className="flex items-center gap-2 w-28 shrink-0">
                      <div
                        className={`w-8 h-8 rounded-lg font-mono font-bold text-xs flex items-center justify-center border ${
                          isSuccess
                            ? "bg-emerald-500 text-slate-950 border-emerald-400"
                            : isCurrentHash
                            ? "bg-cyan-500 text-slate-950 border-cyan-400 animate-pulse"
                            : "bg-slate-900 text-slate-300 border-slate-700"
                        }`}
                      >
                        [{index}]
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        <span>Head</span>
                        <span className="block text-[10px] text-slate-500">
                          {chain.length} {chain.length === 1 ? "item" : "items"}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />

                    {/* Chain Node Items */}
                    <div className="flex flex-wrap items-center gap-2 flex-1">
                      {chain.length === 0 ? (
                        <div className="text-xs font-mono text-slate-600 italic px-2 py-1 rounded bg-slate-900/50 border border-slate-800/50">
                          NULL (Empty Bucket)
                        </div>
                      ) : (
                        chain.map((node, nodeIdx) => {
                          const isNodeActive = highlightedNodeId === node.id;
                          return (
                            <React.Fragment key={node.id}>
                              <motion.div
                                layout
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                className={`px-3 py-2 rounded-xl border flex items-center gap-2 transition-all duration-200 ${
                                  isNodeActive
                                    ? "bg-amber-500 text-slate-950 border-amber-300 shadow-md shadow-amber-500/30 scale-105 font-bold"
                                    : "bg-slate-900 border-slate-700 hover:border-slate-600 text-slate-200"
                                }`}
                              >
                                <span className="font-mono text-xs font-bold text-cyan-300">
                                  {String(node.key)}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">:</span>
                                <span className="font-mono text-xs text-emerald-300">
                                  "{String(node.value)}"
                                </span>
                              </motion.div>

                              {nodeIdx < chain.length - 1 ? (
                                <ArrowRight className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                              ) : (
                                <span className="text-[10px] font-mono text-slate-600 px-1.5 py-0.5 rounded bg-slate-900">
                                  → NULL
                                </span>
                              )}
                            </React.Fragment>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* VIEW B: OPEN ADDRESSING (FLAT ARRAY WITH PROBE TRAIL) */
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {openSlots.map((slot, index) => {
                  const isCurrentProbe = activeSlot === index;
                  const isVisited = visitedSlots.includes(index);
                  const isSuccess = successSlot === index;
                  const isTombstone = slot.state === "DELETED";
                  const isOccupied = slot.state === "OCCUPIED";

                  return (
                    <motion.div
                      key={index}
                      layout
                      className={`p-3 rounded-xl border relative flex flex-col justify-between min-h-[110px] transition-all duration-200 ${
                        isSuccess
                          ? "bg-emerald-950/60 border-emerald-400 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/40"
                          : isCurrentProbe
                          ? "bg-cyan-950/80 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105 ring-2 ring-cyan-400"
                          : isVisited
                          ? "bg-amber-950/40 border-amber-500/60"
                          : isTombstone
                          ? "bg-rose-950/30 border-rose-900/60"
                          : "bg-slate-950 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      {/* Slot Header */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          Index [{index}]
                        </span>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-semibold ${
                            isOccupied
                              ? "bg-cyan-950 text-cyan-400 border border-cyan-800"
                              : isTombstone
                              ? "bg-rose-950 text-rose-400 border border-rose-800"
                              : "bg-slate-900 text-slate-500 border border-slate-800"
                          }`}
                        >
                          {slot.state}
                        </span>
                      </div>

                      {/* Content Body */}
                      <div className="my-2">
                        {isOccupied ? (
                          <div className="space-y-0.5">
                            <div className="text-sm font-bold font-mono text-white truncate">
                              {String(slot.key)}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 truncate">
                              val: <span className="text-emerald-400">"{String(slot.value)}"</span>
                            </div>
                          </div>
                        ) : isTombstone ? (
                          <div className="text-center py-1">
                            <span className="text-xs font-mono font-bold text-rose-400 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-800/60">
                              DEL (Tombstone)
                            </span>
                          </div>
                        ) : (
                          <div className="text-xs font-mono text-slate-600 italic text-center py-1">
                            — EMPTY —
                          </div>
                        )}
                      </div>

                      {/* Footer: Original Hash & Probes */}
                      <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between border-t border-slate-800/80 pt-1.5">
                        {isOccupied && slot.originalHash !== null ? (
                          <>
                            <span>h(k): {slot.originalHash}</span>
                            <span>+{slot.probeCount} probe</span>
                          </>
                        ) : (
                          <span>Available</span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ==================================================================== */}
        {/* EXECUTION LOG & TRACE CONSOLE */}
        {/* ==================================================================== */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-semibold">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Live Hash Execution Trace Console</span>
            </span>
            <button
              onClick={() => setLogs([])}
              className="text-[11px] font-mono text-slate-500 hover:text-slate-300 transition cursor-pointer"
            >
              Clear Log
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 font-mono text-xs max-h-40 overflow-y-auto space-y-1">
            {logs.length === 0 ? (
              <span className="text-slate-600 italic">No events logged yet.</span>
            ) : (
              logs.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-300 leading-relaxed">
                  <span className="text-slate-500 text-[11px]">[{item.time}]</span>
                  <span className="text-cyan-400">&gt;</span>
                  <span>{item.text}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
