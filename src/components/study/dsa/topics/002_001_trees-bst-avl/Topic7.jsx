import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic7_files/topic7_questions";
import noteText from "./topic7_files/topic7_note.txt?raw";
import demoCode from "./topic7_files/AvlSelfBalancingTreesBalanceFaDemo.c?raw";

// ============================================================================
// Pure AVL Tree Logic (1-based node height: NULL = 0, Leaf = 1)
// BF(node) = height(left) - height(right)
// ============================================================================
const makeNode = (value, left = null, right = null, tag = "") => ({
  value,
  left,
  right,
  tag,
  id: `node-${value}`,
});

const cloneTree = (node) => {
  if (!node) return null;
  return {
    value: node.value,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
    tag: node.tag || "",
    id: node.id || `node-${node.value}`,
  };
};

const getHeight = (node) => {
  if (!node) return 0;
  return 1 + Math.max(getHeight(node.left), getHeight(node.right));
};

const getBalanceFactor = (node) => {
  if (!node) return 0;
  return getHeight(node.left) - getHeight(node.right);
};

const getInorder = (node, acc = []) => {
  if (!node) return acc;
  getInorder(node.left, acc);
  acc.push(node.value);
  getInorder(node.right, acc);
  return acc;
};

const rotateRightAtKey = (node, targetKey) => {
  if (!node) return null;
  if (node.value === targetKey && node.left) {
    const z = cloneTree(node);
    const y = z.left;
    const T3 = y.right;
    y.right = z;
    z.left = T3;
    return y;
  }
  return {
    ...node,
    left: rotateRightAtKey(node.left, targetKey),
    right: rotateRightAtKey(node.right, targetKey),
  };
};

const rotateLeftAtKey = (node, targetKey) => {
  if (!node) return null;
  if (node.value === targetKey && node.right) {
    const z = cloneTree(node);
    const y = z.right;
    const T2 = y.left;
    y.left = z;
    z.right = T2;
    return y;
  }
  return {
    ...node,
    left: rotateLeftAtKey(node.left, targetKey),
    right: rotateLeftAtKey(node.right, targetKey),
  };
};

const insertRawBST = (node, val) => {
  if (!node) return makeNode(val);
  if (val < node.value) {
    return { ...node, left: insertRawBST(node.left, val) };
  }
  if (val > node.value) {
    return { ...node, right: insertRawBST(node.right, val) };
  }
  return node;
};

// Find lowest (deepest) node with |BF| > 1 using postorder traversal
const findLowestImbalance = (node) => {
  if (!node) return null;
  const leftIssue = findLowestImbalance(node.left);
  if (leftIssue) return leftIssue;
  const rightIssue = findLowestImbalance(node.right);
  if (rightIssue) return rightIssue;

  const bf = getBalanceFactor(node);
  if (bf > 1 || bf < -1) {
    if (bf > 1) {
      const childBF = getBalanceFactor(node.left);
      return {
        nodeKey: node.value,
        bf,
        caseType: childBF >= 0 ? "LL" : "LR",
        childKey: node.left ? node.left.value : null,
      };
    } else {
      const childBF = getBalanceFactor(node.right);
      return {
        nodeKey: node.value,
        bf,
        caseType: childBF <= 0 ? "RR" : "RL",
        childKey: node.right ? node.right.value : null,
      };
    }
  }
  return null;
};

// Compute 2D layout with height & BF per node
const calculateAVLLayout = (node, depth = 0, leftBound = 50, rightBound = 750) => {
  if (!node) return { nodes: [], edges: [] };

  const x = (leftBound + rightBound) / 2;
  const y = 58 + depth * 82;
  const h = getHeight(node);
  const lh = getHeight(node.left);
  const rh = getHeight(node.right);
  const bf = lh - rh;

  const currentNode = {
    id: node.id || `node-${node.value}`,
    value: node.value,
    tag: node.tag || "",
    x,
    y,
    depth,
    height: h,
    leftHeight: lh,
    rightHeight: rh,
    bf,
    isImbalanced: bf > 1 || bf < -1,
  };

  let nodes = [currentNode];
  let edges = [];

  if (node.left) {
    const leftRes = calculateAVLLayout(node.left, depth + 1, leftBound, x);
    nodes = nodes.concat(leftRes.nodes);
    edges.push({
      id: `edge-${node.value}-L-${node.left.value}`,
      fromX: x,
      fromY: y,
      toX: leftRes.nodes[0].x,
      toY: leftRes.nodes[0].y,
      branch: "L",
      fromValue: node.value,
      toValue: node.left.value,
    });
    edges = edges.concat(leftRes.edges);
  }

  if (node.right) {
    const rightRes = calculateAVLLayout(node.right, depth + 1, x, rightBound);
    nodes = nodes.concat(rightRes.nodes);
    edges.push({
      id: `edge-${node.value}-R-${node.right.value}`,
      fromX: x,
      fromY: y,
      toX: rightRes.nodes[0].x,
      toY: rightRes.nodes[0].y,
      branch: "R",
      fromValue: node.value,
      toValue: node.right.value,
    });
    edges = edges.concat(rightRes.edges);
  }

  return { nodes, edges };
};

// ============================================================================
// Preset Case Builders (Simple 3-Node & Realistic 6-Node With Subtree Transfer)
// ============================================================================
const buildPresetSteps = (caseKey, withSubtrees) => {
  if (caseKey === "LL") {
    if (!withSubtrees) {
      const initial = makeNode(
        30,
        makeNode(20, makeNode(10, null, null, "x"), null, "y"),
        null,
        "z"
      );
      const balanced = rotateRightAtKey(initial, 30);
      return {
        label: "LL (Left-Left) Imbalance",
        badge: "Single Right Rotation",
        accent: "cyan",
        zKey: 30,
        yKey: 20,
        xKey: 10,
        transferredKey: null,
        summary: "Inserted 30 → 20 → 10. Node 30 has BF = +2 and its left child 20 has BF = +1.",
        steps: [
          {
            title: "Before Rotation (Imbalanced: BF(30) = +2)",
            tree: initial,
            highlightKeys: [30],
            cCode: "/* Imbalance detected at z = 30 */\nbf = height(30->left) - height(30->right) = 2 - 0 = +2;\n// Left child 20 has BF = +1 (>= 0) => LL Case",
            note: "30 is top-heavy on its left-left path (30 → 20 → 10). Click 'Apply Rotation' to perform rotateRight(30).",
          },
          {
            title: "After rotateRight(30) — Balanced!",
            tree: balanced,
            highlightKeys: [20, 10, 30],
            cCode: "AVLNode* y = z->left;      // y = 20\nAVLNode* T3 = y->right;  // NULL\ny->right = z;            // 20->right = 30\nz->left = T3;            // 30->left = NULL\nupdateHeight(z); updateHeight(y);",
            note: "20 rises to become the new subtree root! Node 30 rotates clockwise down to 20->right. Every node now has BF = 0.",
          },
        ],
      };
    } else {
      // 40(z) -> left 20(y) [left 10(x)->5, right 30(T3)], right 50(T4)
      const initial = makeNode(
        40,
        makeNode(
          20,
          makeNode(10, makeNode(5, null, null, "T1"), null, "x"),
          makeNode(30, null, null, "T3"),
          "y"
        ),
        makeNode(50, null, null, "T4"),
        "z"
      );
      const balanced = rotateRightAtKey(initial, 40);
      return {
        label: "LL (Left-Left) With Subtree T3",
        badge: "Single Right Rotation",
        accent: "cyan",
        zKey: 40,
        yKey: 20,
        xKey: 10,
        transferredKey: 30,
        summary: "Node 40 has BF = 3 - 1 = +2. Watch how inner subtree T3 (key 30) transfers from 20->right to 40->left!",
        steps: [
          {
            title: "Before Rotation (Imbalanced: BF(40) = +2)",
            tree: initial,
            highlightKeys: [40, 30],
            cCode: "/* z = 40, y = 20, T3 = 30 */\nbf(40) = height(20) - height(50) = 3 - 1 = +2;\n// Notice T3 (30) is currently y->right (20 < 30 < 40)",
            note: "When 40 moves down to become 20->right, what happens to 20's old right child (30)? Since 20 < 30 < 40, 30 safely becomes 40->left!",
          },
          {
            title: "After rotateRight(40) — T3 Transferred & Balanced!",
            tree: balanced,
            highlightKeys: [20, 40, 30],
            cCode: "y->right = z;   // 20->right = 40\nz->left = T3;   // 40->left = 30 (T3 adopted!)\nupdateHeight(40); updateHeight(20);",
            note: "Subtree 30 transferred cleanly to 40->left! Notice BF(40) = 0, BF(20) = 0, and Inorder [5, 10, 20, 30, 40, 50] is unchanged.",
          },
        ],
      };
    }
  }

  if (caseKey === "RR") {
    if (!withSubtrees) {
      const initial = makeNode(
        10,
        null,
        makeNode(20, null, makeNode(30, null, null, "x"), "y"),
        "z"
      );
      const balanced = rotateLeftAtKey(initial, 10);
      return {
        label: "RR (Right-Right) Imbalance",
        badge: "Single Left Rotation",
        accent: "sky",
        zKey: 10,
        yKey: 20,
        xKey: 30,
        transferredKey: null,
        summary: "Inserted 10 → 20 → 30. Node 10 has BF = -2 and its right child 20 has BF = -1.",
        steps: [
          {
            title: "Before Rotation (Imbalanced: BF(10) = -2)",
            tree: initial,
            highlightKeys: [10],
            cCode: "/* Imbalance detected at z = 10 */\nbf = height(10->left) - height(10->right) = 0 - 2 = -2;\n// Right child 20 has BF = -1 (<= 0) => RR Case",
            note: "10 leans steeply right-right (10 → 20 → 30). Click 'Apply Rotation' to perform rotateLeft(10).",
          },
          {
            title: "After rotateLeft(10) — Balanced!",
            tree: balanced,
            highlightKeys: [20, 10, 30],
            cCode: "AVLNode* y = z->right;     // y = 20\nAVLNode* T2 = y->left;   // NULL\ny->left = z;             // 20->left = 10\nz->right = T2;           // 10->right = NULL\nupdateHeight(z); updateHeight(y);",
            note: "20 lifts counter-clockwise to become the root, pulling 10 down as 20->left. All Balance Factors become 0!",
          },
        ],
      };
    } else {
      // 20(z) -> left 10(T1), right 40(y) [left 30(T2), right 50(x)->60]
      const initial = makeNode(
        20,
        makeNode(10, null, null, "T1"),
        makeNode(
          40,
          makeNode(30, null, null, "T2"),
          makeNode(50, null, makeNode(60, null, null, "T4"), "x"),
          "y"
        ),
        "z"
      );
      const balanced = rotateLeftAtKey(initial, 20);
      return {
        label: "RR (Right-Right) With Subtree T2",
        badge: "Single Left Rotation",
        accent: "sky",
        zKey: 20,
        yKey: 40,
        xKey: 50,
        transferredKey: 30,
        summary: "Node 20 has BF = 1 - 3 = -2. Watch inner subtree T2 (key 30) transfer from 40->left to 20->right!",
        steps: [
          {
            title: "Before Rotation (Imbalanced: BF(20) = -2)",
            tree: initial,
            highlightKeys: [20, 30],
            cCode: "/* z = 20, y = 40, T2 = 30 */\nbf(20) = height(10) - height(40) = 1 - 3 = -2;\n// T2 (30) sits between 20 and 40 (20 < 30 < 40)",
            note: "When 40 becomes root and 20 becomes 40->left, 30 (which was 40->left) must move to 20->right to keep BST order intact.",
          },
          {
            title: "After rotateLeft(20) — T2 Transferred & Balanced!",
            tree: balanced,
            highlightKeys: [40, 20, 30],
            cCode: "y->left = z;    // 40->left = 20\nz->right = T2;  // 20->right = 30 (T2 adopted!)\nupdateHeight(20); updateHeight(40);",
            note: "Subtree 30 transferred to 20->right! Now BF(20) = 0, BF(40) = 0, and Inorder [10, 20, 30, 40, 50, 60] is preserved.",
          },
        ],
      };
    }
  }

  if (caseKey === "LR") {
    if (!withSubtrees) {
      const initial = makeNode(
        30,
        makeNode(10, null, makeNode(20, null, null, "x"), "y"),
        null,
        "z"
      );
      const mid = {
        ...initial,
        left: rotateLeftAtKey(initial.left, 10),
      };
      const balanced = rotateRightAtKey(mid, 30);
      return {
        label: "LR (Left-Right) Zig-Zag Imbalance",
        badge: "Double Rotation (Left + Right)",
        accent: "amber",
        zKey: 30,
        yKey: 10,
        xKey: 20,
        transferredKey: null,
        summary: "Inserted 30 → 10 → 20. Node 30 has BF = +2, while left child 10 has opposite sign BF = -1 (zig-zag!).",
        steps: [
          {
            title: "Before Rotation (LR Zig-Zag: BF(30) = +2, BF(10) = -1)",
            tree: initial,
            highlightKeys: [30, 10],
            cCode: "/* Imbalance at z = 30, left child y = 10 */\nbf(30) = +2, bf(10) = -1 (opposite signs!)\n// Single rotateRight(30) would fail! Straighten y first.",
            note: "Because 30 → 10 → 20 bends left then right, a single Right Rotation on 30 would just flip the imbalance to -2. We need 2 steps!",
          },
          {
            title: "Step 1: rotateLeft(10) — Straightened into LL Shape!",
            tree: mid,
            highlightKeys: [20, 10],
            cCode: "/* Step 1 of Double Rotation: Left Rotate child y=10 */\nz->left = rotateLeft(z->left);\n// Tree is now 30 -> 20 -> 10 (a clean LL chain!)",
            note: "rotateLeft(10) lifted 20 above 10. Notice 30 still has BF = +2, but the zig-zag is now straightened into a classic LL line!",
          },
          {
            title: "Step 2: rotateRight(30) — Fully Balanced!",
            tree: balanced,
            highlightKeys: [20, 10, 30],
            cCode: "/* Step 2 of Double Rotation: Right Rotate z=30 */\nreturn rotateRight(z);\n// Grandchild x=20 is now the balanced root!",
            note: "rotateRight(30) lifts grandchild 20 to the root, placing 10 on the left and 30 on the right. Every node has BF = 0!",
          },
        ],
      };
    } else {
      // 50(z) -> left 20(y) [left 10(T1), right 30(x)->40(T3)], right 60(T4)
      const initial = makeNode(
        50,
        makeNode(
          20,
          makeNode(10, null, null, "T1"),
          makeNode(30, null, makeNode(40, null, null, "T3"), "x"),
          "y"
        ),
        makeNode(60, null, null, "T4"),
        "z"
      );
      const mid = {
        ...initial,
        left: rotateLeftAtKey(initial.left, 20),
      };
      const balanced = rotateRightAtKey(mid, 50);
      return {
        label: "LR (Left-Right) With Subtree T3",
        badge: "Double Rotation (Left + Right)",
        accent: "amber",
        zKey: 50,
        yKey: 20,
        xKey: 30,
        transferredKey: 40,
        summary: "BF(50) = +2 and BF(20) = -1. Grandchild 30 carries child 40 (T3), which transfers to 50->left in Step 2!",
        steps: [
          {
            title: "Before Rotation (LR Zig-Zag: BF(50) = +2, BF(20) = -1)",
            tree: initial,
            highlightKeys: [50, 20, 30],
            cCode: "/* z = 50, y = 20, x = 30, T3 = 40 */\nbf(50) = 3 - 1 = +2; bf(20) = 1 - 2 = -1;\n// Step 1 will rotateLeft(20) to pull x=30 up.",
            note: "Notice 30 has right child 40 (T3). Watch 30 rise in two steps while 40 safely lands on 50->left.",
          },
          {
            title: "Step 1: rotateLeft(20) — Converted LR into LL",
            tree: mid,
            highlightKeys: [30, 20, 40],
            cCode: "z->left = rotateLeft(20);\n// 30 is now 50->left; 20 became 30->left; 40 stays 30->right",
            note: "rotateLeft(20) puts 30 directly under 50. Now 50 (BF=+2) has left child 30 (BF=+1), a textbook LL shape!",
          },
          {
            title: "Step 2: rotateRight(50) — T3 (40) Transferred & Balanced!",
            tree: balanced,
            highlightKeys: [30, 50, 40],
            cCode: "return rotateRight(50);\n// 30 becomes root; 40 (30->right) moves to 50->left!",
            note: "rotateRight(50) promotes 30 to root and attaches 40 onto 50->left. All BFs are in {-1, 0, +1}!",
          },
        ],
      };
    }
  }

  // RL Case
  if (!withSubtrees) {
    const initial = makeNode(
      10,
      null,
      makeNode(30, makeNode(20, null, null, "x"), null, "y"),
      "z"
    );
    const mid = {
      ...initial,
      right: rotateRightAtKey(initial.right, 30),
    };
    const balanced = rotateLeftAtKey(mid, 10);
    return {
      label: "RL (Right-Left) Zig-Zag Imbalance",
      badge: "Double Rotation (Right + Left)",
      accent: "emerald",
      zKey: 10,
      yKey: 30,
      xKey: 20,
      transferredKey: null,
      summary: "Inserted 10 → 30 → 20. Node 10 has BF = -2, while right child 30 has opposite sign BF = +1 (zig-zag!).",
      steps: [
        {
          title: "Before Rotation (RL Zig-Zag: BF(10) = -2, BF(30) = +1)",
          tree: initial,
          highlightKeys: [10, 30],
          cCode: "/* Imbalance at z = 10, right child y = 30 */\nbf(10) = -2, bf(30) = +1 (opposite signs!)\n// Straighten y=30 first with rotateRight(30).",
          note: "10 → 30 → 20 bends right then left. A single Left Rotation on 10 cannot balance it; we first straighten 30 → 20.",
        },
        {
          title: "Step 1: rotateRight(30) — Straightened into RR Shape!",
          tree: mid,
          highlightKeys: [20, 30],
          cCode: "/* Step 1 of Double Rotation: Right Rotate child y=30 */\nz->right = rotateRight(z->right);\n// Tree is now 10 -> 20 -> 30 (clean RR chain!)",
          note: "rotateRight(30) pulls 20 up above 30. Now 10 (BF=-2) has a pure RR chain (10 → 20 → 30).",
        },
        {
          title: "Step 2: rotateLeft(10) — Fully Balanced!",
          tree: balanced,
          highlightKeys: [20, 10, 30],
          cCode: "/* Step 2 of Double Rotation: Left Rotate z=10 */\nreturn rotateLeft(z);\n// Grandchild x=20 is now the balanced root!",
          note: "rotateLeft(10) lifts grandchild 20 to the root with 10 on the left and 30 on the right. Balanced with BF = 0 everywhere!",
        },
      ],
    };
  } else {
    // 20(z) -> left 10(T1), right 50(y) [left 40(x)->30(T2), right 60(T4)]
    const initial = makeNode(
      20,
      makeNode(10, null, null, "T1"),
      makeNode(
        50,
        makeNode(40, makeNode(30, null, null, "T2"), null, "x"),
        makeNode(60, null, null, "T4"),
        "y"
      ),
      "z"
    );
    const mid = {
      ...initial,
      right: rotateRightAtKey(initial.right, 50),
    };
    const balanced = rotateLeftAtKey(mid, 20);
    return {
      label: "RL (Right-Left) With Subtree T2",
      badge: "Double Rotation (Right + Left)",
      accent: "emerald",
      zKey: 20,
      yKey: 50,
      xKey: 40,
      transferredKey: 30,
      summary: "BF(20) = -2 and BF(50) = +1. Grandchild 40 carries child 30 (T2), which transfers to 20->right in Step 2!",
      steps: [
        {
          title: "Before Rotation (RL Zig-Zag: BF(20) = -2, BF(50) = +1)",
          tree: initial,
          highlightKeys: [20, 50, 40],
          cCode: "/* z = 20, y = 50, x = 40, T2 = 30 */\nbf(20) = 1 - 3 = -2; bf(50) = 2 - 1 = +1;\n// Step 1 rotates right at y=50 to lift x=40.",
          note: "Grandchild 40 has left child 30 (T2). Step 1 straightens the right branch; Step 2 lifts 40 and moves 30 to 20->right.",
        },
        {
          title: "Step 1: rotateRight(50) — Converted RL into RR",
          tree: mid,
          highlightKeys: [40, 50, 30],
          cCode: "z->right = rotateRight(50);\n// 40 is now 20->right; 50 became 40->right; 30 stays 40->left",
          note: "rotateRight(50) aligns 20 → 40 → 50 into a pure RR configuration!",
        },
        {
          title: "Step 2: rotateLeft(20) — T2 (30) Transferred & Balanced!",
          tree: balanced,
          highlightKeys: [40, 20, 30],
          cCode: "return rotateLeft(20);\n// 40 becomes root; 30 (40->left) moves to 20->right!",
          note: "rotateLeft(20) promotes 40 to root and attaches 30 to 20->right. Every node satisfies |BF| <= 1!",
        },
      ],
    };
  }
};

export default function Topic7() {
  const sectionRefs = useRef([]);

  // Explorer State
  const [explorerMode, setExplorerMode] = useState("cases"); // "cases" | "sandbox"
  const [selectedCase, setSelectedCase] = useState("LL"); // LL | RR | LR | RL
  const [withSubtrees, setWithSubtrees] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  // Custom Sandbox State
  const [sandboxTree, setSandboxTree] = useState(() => makeNode(30, makeNode(20), null));
  const [sandboxInput, setSandboxInput] = useState("10");
  const [sandboxMessage, setSandboxMessage] = useState(
    "Tree has 30 and 20. Try inserting 10 to trigger an LL imbalance, then click Apply Rotation!"
  );

  // Mechanics Tab State
  const [activeMechanic, setActiveMechanic] = useState("LL");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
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
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  // Current preset case data
  const caseData = useMemo(
    () => buildPresetSteps(selectedCase, withSubtrees),
    [selectedCase, withSubtrees]
  );

  const safeStepIdx = Math.min(stepIdx, caseData.steps.length - 1);
  const activeCaseStep = caseData.steps[safeStepIdx];

  // Determine active tree & diagnostics based on mode
  const sandboxImbalance = useMemo(() => findLowestImbalance(sandboxTree), [sandboxTree]);

  const activeTree = explorerMode === "cases" ? activeCaseStep.tree : sandboxTree;
  const layout = useMemo(() => calculateAVLLayout(activeTree, 0, 50, 750), [activeTree]);
  const inorderList = useMemo(() => getInorder(activeTree, []), [activeTree]);
  const initialInorder = useMemo(
    () => getInorder(caseData.steps[0].tree, []),
    [caseData]
  );

  // Switch case handler
  const handleSelectCase = (c) => {
    setExplorerMode("cases");
    setSelectedCase(c);
    setStepIdx(0);
  };

  // Apply Rotation button in Case Explorer
  const handleApplyCaseRotation = () => {
    if (safeStepIdx < caseData.steps.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      // Already balanced; reset back to unbalanced if clicked again? Better: keep explicit Reset button, or advance to final if at step 0
      setStepIdx(caseData.steps.length - 1);
    }
  };

  const handleResetCase = () => {
    setStepIdx(0);
  };

  // Sandbox handlers
  const handleSandboxInsert = () => {
    const val = parseInt(sandboxInput, 10);
    if (isNaN(val)) return;
    if (sandboxImbalance) {
      setSandboxMessage(
        `Imbalance (${sandboxImbalance.caseType} at node ${sandboxImbalance.nodeKey}) is active! Click 'Apply Rotation' first before inserting another key.`
      );
      return;
    }
    const existing = getInorder(sandboxTree, []);
    if (existing.includes(val)) {
      setSandboxMessage(`Key ${val} already exists in the tree. AVL ignores duplicate keys.`);
      return;
    }
    const updated = insertRawBST(sandboxTree, val);
    setSandboxTree(updated);
    const issue = findLowestImbalance(updated);
    if (issue) {
      setSandboxMessage(
        `Inserted ${val}! Node ${issue.nodeKey} now has BF = ${issue.bf > 0 ? `+${issue.bf}` : issue.bf} (${issue.caseType} Imbalance). Click 'Apply Rotation' to rebalance!`
      );
    } else {
      setSandboxMessage(`Inserted ${val}. All nodes still satisfy |BF| <= 1 (Tree remains balanced).`);
    }
    setSandboxInput("");
  };

  const handleSandboxRotate = () => {
    if (!sandboxImbalance) {
      setSandboxMessage("Every node already has BF in {-1, 0, +1}. No rotation needed!");
      return;
    }
    const { nodeKey, caseType, childKey } = sandboxImbalance;
    let nextTree = cloneTree(sandboxTree);
    if (caseType === "LL") {
      nextTree = rotateRightAtKey(nextTree, nodeKey);
      setSandboxMessage(`Applied Single Right Rotation at node ${nodeKey} (LL fixed!).`);
    } else if (caseType === "RR") {
      nextTree = rotateLeftAtKey(nextTree, nodeKey);
      setSandboxMessage(`Applied Single Left Rotation at node ${nodeKey} (RR fixed!).`);
    } else if (caseType === "LR") {
      // Apply first left rotation on child, or full double rotation?
      // Applying one logical step at a time or full LR: let's check if childKey is ready,
      // actually applying rotateLeft on child then rotateRight on nodeKey fixes LR in one click cleanly,
      // and updates the log explaining both steps!
      nextTree = rotateLeftAtKey(nextTree, childKey);
      nextTree = rotateRightAtKey(nextTree, nodeKey);
      setSandboxMessage(
        `Applied Double Rotation (LR): rotateLeft(${childKey}) followed by rotateRight(${nodeKey})!`
      );
    } else if (caseType === "RL") {
      nextTree = rotateRightAtKey(nextTree, childKey);
      nextTree = rotateLeftAtKey(nextTree, nodeKey);
      setSandboxMessage(
        `Applied Double Rotation (RL): rotateRight(${childKey}) followed by rotateLeft(${nodeKey})!`
      );
    }
    setSandboxTree(nextTree);
  };

  const handleSandboxReset = () => {
    setSandboxTree(makeNode(30, makeNode(20), null));
    setSandboxInput("10");
    setSandboxMessage(
      "Sandbox reset to [30, 20]. Insert 10 to trigger LL, or insert 25 to trigger LR!"
    );
  };

  const isBalancedNow =
    explorerMode === "cases"
      ? safeStepIdx === caseData.steps.length - 1
      : !sandboxImbalance;

  return (
    <>
      <style>{`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.45s ease-out, transform 0.45s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes imbalancePulse {
          0%, 100% {
            r: 25px;
            filter: drop-shadow(0 0 10px rgba(244, 63, 94, 0.85));
          }
          50% {
            r: 29px;
            filter: drop-shadow(0 0 22px rgba(251, 113, 133, 1));
          }
        }
        .imbalance-glow {
          animation: imbalancePulse 1.2s infinite ease-in-out;
        }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/70 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚖️</span>
            <span>DSA Segment 2 · Topic 7</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            AVL Self-Balancing Trees: Balance Factor calculation and Single Rotations (LL, RR) &amp; Double Rotations (LR, RL)
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Prevent a Binary Search Tree from collapsing into an O(N) skewed chain. Measure node heights, compute Balance Factors, and restore O(log N) balance locally with Single (LL, RR) and Double (LR, RL) pointer rotations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course Code: DSA-C-203
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Center: Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY + TEACHER'S DESK DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Why Trees Tilt &amp; How Rotations Fix Them
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Mental Model &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            {/* Plain-English Analogy */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                <span>⚖️</span> Plain-English Analogy: The Hanging Sculpture Mobile
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Imagine three numbered weights — <strong>10, 20, 30</strong> — hanging from a ceiling rod. In a plain Binary Search Tree, if you hang 10 at the top, then attach 20 to its right, and 30 to 20&apos;s right, the entire right side drops two levels deeper than the empty left side! Like an overloaded seesaw, searching down that long chain becomes slow.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                An <strong>AVL Rotation</strong> acts like sliding the ceiling hook over to the middle weight (<strong>20</strong>). Weight 10 stays on the left, weight 30 stays on the right, and suddenly both sides hang at the exact same depth — <em>without changing the left-to-right sorted order of a single weight!</em>
              </p>
            </div>

            {/* Classroom Dialogue with all 4 students */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion: BF, Single &amp; Double Rotations
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &ldquo;Sir, in our last BST lab, inserting 10, 20, 30, 40, 50 in order made a straight line! How does an AVL tree know the exact moment a branch gets too tall?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Hui:</strong>{" "}
                  <em>
                    &ldquo;Every node keeps track of its height and computes a single number called the <strong>Balance Factor</strong>: <code className="text-cyan-300 font-mono">BF = height(Left) - height(Right)</code>. As long as every node stays within <code className="text-emerald-300 font-mono">-1, 0, +1</code>, the tree is healthy. The moment any node hits <code className="text-rose-400 font-mono">+2</code> or <code className="text-rose-400 font-mono">-2</code>, we trigger a local rotation.&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-amber-300">Tuhina:</strong>{" "}
                  <em>
                    &ldquo;Wait, Sir — if node 30 has a left child 20, and 20 already has a right child 25 (subtree T3), where does 25 go when we rotate 20 up to replace 30?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Hui:</strong>{" "}
                  <em>
                    &ldquo;Brilliant question, Tuhina! Because 25 is greater than 20 and smaller than 30, when 30 drops down to become 20&apos;s right child, 30&apos;s left slot opens up — and 25 snaps right into <code className="text-amber-300 font-mono">30-&gt;left</code>!&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-sky-300">Abhronila:</strong>{" "}
                  <em>
                    &ldquo;Then why do we need Double Rotations like LR and RL? Can&apos;t one rotation always fix BF = +2?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-purple-300">Debangshu:</strong>{" "}
                  <em>
                    &ldquo;I tested 30 → 10 → 20 on paper! A single right rotation on 30 just swings the heavy middle node 20 onto 10&apos;s right side, giving 10 a BF of -2! You have to rotate left at 10 first to straighten the zig-zag into LL, and THEN rotate right at 30!&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Hui:</strong>{" "}
                  <em>
                    &ldquo;Spot on, Debangshu and Abhronila! Try all four cases — LL, RR, LR, and RL — in the Interactive AVL Balance Factor &amp; Rotation Explorer below, with and without subtree transfers.&rdquo;
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE AVL BALANCE FACTOR & ROTATION EXPLORER */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header & Mode Switch */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Interactive AVL Balance Factor &amp; Rotation Explorer
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Inspect node heights (h), Balance Factors (BF = h(L) - h(R)), and apply Single or Double Rotations
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => setExplorerMode("cases")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    explorerMode === "cases"
                      ? "bg-cyan-600 text-slate-950 font-bold shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  4 Imbalance Cases (LL / RR / LR / RL)
                </button>
                <button
                  onClick={() => setExplorerMode("sandbox")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    explorerMode === "sandbox"
                      ? "bg-emerald-600 text-slate-950 font-bold shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Custom Insert Sandbox
                </button>
              </div>
            </div>

            {/* Controls for 4 Cases Explorer */}
            {explorerMode === "cases" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/75 border border-slate-800 rounded-xl">
                  {/* Case Selector Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
                      Imbalance Case:
                    </span>
                    {[
                      { id: "LL", label: "LL (Left-Left)", sub: "Right Rotate" },
                      { id: "RR", label: "RR (Right-Right)", sub: "Left Rotate" },
                      { id: "LR", label: "LR (Left-Right)", sub: "Left + Right" },
                      { id: "RL", label: "RL (Right-Left)", sub: "Right + Left" },
                    ].map((item) => {
                      const active = selectedCase === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelectCase(item.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                            active
                              ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-md"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="ml-1.5 text-[10px] opacity-75">[{item.sub}]</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Complexity Toggle: 3-node vs 6-node with subtree transfer */}
                  <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-[11px] font-mono">
                    <button
                      onClick={() => {
                        setWithSubtrees(false);
                        setStepIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded-md transition-all ${
                        !withSubtrees
                          ? "bg-sky-600 text-slate-950 font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      3-Node Core
                    </button>
                    <button
                      onClick={() => {
                        setWithSubtrees(true);
                        setStepIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded-md transition-all ${
                        withSubtrees
                          ? "bg-amber-500 text-slate-950 font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      6-Node (Subtree Transfer)
                    </button>
                  </div>
                </div>

                {/* Action Bar: Apply Rotation + Step Progress + Reset */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/30 rounded-xl">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-950 border border-cyan-700 text-cyan-300">
                        {caseData.badge}
                      </span>
                      <span className="text-sm font-bold text-slate-100">
                        {activeCaseStep.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{caseData.summary}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleApplyCaseRotation}
                      disabled={isBalancedNow}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 ${
                        isBalancedNow
                          ? "bg-emerald-900/50 border border-emerald-700/60 text-emerald-300 cursor-default"
                          : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer"
                      }`}
                    >
                      <span>{isBalancedNow ? "✅" : "🔄"}</span>
                      <span>
                        {isBalancedNow
                          ? "Tree Balanced!"
                          : caseData.steps.length === 3 && safeStepIdx === 0
                          ? "Apply Rotation (Step 1 of 2)"
                          : caseData.steps.length === 3 && safeStepIdx === 1
                          ? "Apply Rotation (Step 2 of 2)"
                          : "Apply Rotation"}
                      </span>
                    </button>

                    <button
                      onClick={handleResetCase}
                      disabled={safeStepIdx === 0}
                      className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 text-xs font-mono border border-slate-700 transition-all"
                    >
                      ↺ Reset Before
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Controls for Custom Insert Sandbox */
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    value={sandboxInput}
                    onChange={(e) => setSandboxInput(e.target.value)}
                    placeholder="Key (e.g. 10)"
                    className="w-32 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    onClick={handleSandboxInsert}
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-all"
                  >
                    + Insert Key
                  </button>
                  <button
                    onClick={handleSandboxRotate}
                    disabled={!sandboxImbalance}
                    className={`px-4 py-2 rounded-lg font-bold text-xs transition-all ${
                      sandboxImbalance
                        ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    🔄 Apply Rotation {sandboxImbalance ? `(${sandboxImbalance.caseType})` : ""}
                  </button>
                  <button
                    onClick={handleSandboxReset}
                    className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono"
                  >
                    ↺ Reset
                  </button>
                </div>

                <div className="text-xs font-mono">
                  {sandboxImbalance ? (
                    <span className="px-3 py-1.5 rounded-lg bg-rose-950/80 border border-rose-500/50 text-rose-300">
                      ⚠️ {sandboxImbalance.caseType} Imbalance at {sandboxImbalance.nodeKey} (BF ={" "}
                      {sandboxImbalance.bf > 0 ? `+${sandboxImbalance.bf}` : sandboxImbalance.bf})
                    </span>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-600/50 text-emerald-300">
                      ✅ Valid AVL Tree (All |BF| &lt;= 1)
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* SVG Canvas */}
            <div className="relative w-full bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col items-center shadow-inner">
              {/* Legend */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-2 mb-1 border-b border-slate-800/80 text-[11px] font-mono text-slate-400 px-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 inline-block" />
                    <span>Balanced (BF ∈ &#123;-1, 0, +1&#125;)</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-900 border border-rose-400 inline-block" />
                    <span>Critical Imbalance (|BF| &gt;= 2)</span>
                  </span>
                  {explorerMode === "cases" && withSubtrees && caseData.transferredKey && (
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-amber-900 border border-amber-400 inline-block" />
                      <span>Transferred Subtree ({caseData.transferredKey})</span>
                    </span>
                  )}
                </div>
                <span className="text-cyan-400">
                  Formula: BF = height(L) - height(R), height(NULL) = 0
                </span>
              </div>

              <svg viewBox="0 0 800 365" className="w-full h-auto max-h-[390px] select-none">
                <defs>
                  <filter id="avlGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Edges */}
                {layout.edges.map((edge) => (
                  <g key={edge.id}>
                    <line
                      x1={edge.fromX}
                      y1={edge.fromY}
                      x2={edge.toX}
                      y2={edge.toY}
                      stroke="#334155"
                      strokeWidth="2.5"
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={(edge.fromX + edge.toX) / 2}
                      cy={(edge.fromY + edge.toY) / 2}
                      r="9"
                      fill="#0f172a"
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    <text
                      x={(edge.fromX + edge.toX) / 2}
                      y={(edge.fromY + edge.toY) / 2 + 3.5}
                      fontSize="9.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fill={edge.branch === "L" ? "#38bdf8" : "#34d399"}
                    >
                      {edge.branch}
                    </text>
                  </g>
                ))}

                {/* Nodes */}
                {layout.nodes.map((node) => {
                  const isTransferred =
                    explorerMode === "cases" &&
                    withSubtrees &&
                    caseData.transferredKey === node.value;

                  let fill = "#064e3b";
                  let stroke = "#34d399";
                  if (node.isImbalanced) {
                    fill = "#881337";
                    stroke = "#fb7185";
                  } else if (isTransferred) {
                    fill = "#78350f";
                    stroke = "#fbbf24";
                  }

                  const bfText = node.bf > 0 ? `+${node.bf}` : `${node.bf}`;

                  return (
                    <g key={node.id} className="transition-all duration-300">
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="23"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={node.isImbalanced ? "3.5" : "2.5"}
                        className={node.isImbalanced ? "imbalance-glow" : ""}
                        filter={node.isImbalanced ? "url(#avlGlow)" : undefined}
                      />

                      {/* Role tag above node (z, y, x, T1..T4) */}
                      {node.tag && (
                        <text
                          x={node.x}
                          y={node.y - 29}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="bold"
                          fontFamily="monospace"
                          fill={node.isImbalanced ? "#fda4af" : "#94a3b8"}
                        >
                          {node.tag}
                        </text>
                      )}

                      {/* Key inside node */}
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="bold"
                        fontFamily="monospace"
                        fill="#ffffff"
                      >
                        {node.value}
                      </text>

                      {/* Height & BF Pill below node */}
                      <rect
                        x={node.x - 42}
                        y={node.y + 27}
                        width="84"
                        height="20"
                        rx="6"
                        fill={node.isImbalanced ? "#4c0519" : "#0f172a"}
                        stroke={node.isImbalanced ? "#f43f5e" : "#334155"}
                        strokeWidth="1"
                      />
                      <text
                        x={node.x}
                        y={node.y + 40}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="monospace"
                        fill={node.isImbalanced ? "#fda4af" : "#cbd5e1"}
                      >
                        h={node.height} BF={bfText}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Inorder Invariant Bar */}
              <div className="w-full mt-2 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-mono">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-cyan-400 font-bold">Inorder Check (Sorted):</span>
                  <span className="text-slate-100 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    [ {inorderList.join(", ")} ]
                  </span>
                  {explorerMode === "cases" && (
                    <span className="text-emerald-400 text-[11px]">
                      {JSON.stringify(inorderList) === JSON.stringify(initialInorder)
                        ? "✓ Identical to pre-rotation order"
                        : "Mismatch"}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400">
                  Root Height: <strong className="text-sky-300">{getHeight(activeTree)}</strong>
                </div>
              </div>
            </div>

            {/* Step Explanation & C Pointer Code Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                  Step Diagnosis &amp; Mental Check
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {explorerMode === "cases" ? activeCaseStep.note : sandboxMessage}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  C Pointer &amp; Height Update Trace
                </div>
                <pre className="text-[11px] font-mono text-emerald-300 whitespace-pre-wrap leading-snug">
                  {explorerMode === "cases"
                    ? activeCaseStep.cCode
                    : sandboxImbalance
                    ? `// Lowest imbalanced node: z = ${sandboxImbalance.nodeKey} (BF = ${
                        sandboxImbalance.bf > 0 ? `+${sandboxImbalance.bf}` : sandboxImbalance.bf
                      })\n// Case: ${sandboxImbalance.caseType} => Click 'Apply Rotation'`
                    : "// All nodes satisfy -1 <= getBalanceFactor(node) <= +1"}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BALANCE FACTOR FORMULA & THE 4 ROTATION MECHANICS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-6">
          {/* Balance Factor Rule Card */}
          <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 space-y-5 shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2">
              <span>📐</span> Calculating Height &amp; Balance Factor (BF)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold font-mono">1. Node Height</div>
                <p className="text-slate-300">
                  Using 1-based node height: <code className="text-cyan-300">height(NULL) = 0</code> and{" "}
                  <code className="text-cyan-300">height(leaf) = 1</code>. For any node:
                </p>
                <div className="bg-slate-900 p-2 rounded font-mono text-[11px] text-emerald-300">
                  h(N) = 1 + max(h(N-&gt;left), h(N-&gt;right))
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-amber-300 font-bold font-mono">2. Balance Factor</div>
                <p className="text-slate-300">
                  Subtract right subtree height from left subtree height:
                </p>
                <div className="bg-slate-900 p-2 rounded font-mono text-[11px] text-amber-300">
                  BF(N) = h(N-&gt;left) - h(N-&gt;right)
                </div>
                <p className="text-[11px] text-slate-400">
                  Note: Even if a book defines <code className="text-slate-300">h(NULL) = -1</code>,{" "}
                  <code className="text-slate-300">BF(N)</code> gives the exact same value!
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold font-mono">3. Valid vs Critical</div>
                <ul className="space-y-1 text-slate-300 font-mono text-[11px]">
                  <li>
                    <span className="text-emerald-400">BF ∈ &#123;-1, 0, +1&#125;</span> → Balanced
                  </li>
                  <li>
                    <span className="text-rose-400">BF &gt;= +2</span> → Left-heavy (LL or LR)
                  </li>
                  <li>
                    <span className="text-rose-400">BF &lt;= -2</span> → Right-heavy (RR or RL)
                  </li>
                </ul>
                <p className="text-[11px] text-slate-400">
                  Always repair the <strong>lowest</strong> ancestor whose |BF| reaches 2.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Rotation Mechanics Tabs */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                🔄 Mechanics of Single (LL, RR) &amp; Double (LR, RL) Rotations
              </h2>
              <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                {["LL", "RR", "LR", "RL"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveMechanic(tab)}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeMechanic === tab
                        ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 font-bold"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab} Case
                  </button>
                ))}
              </div>
            </div>

            {activeMechanic === "LL" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-cyan-300">
                    Case 1: LL (Left-Left) → Single Right Rotation
                  </h3>
                  <p>
                    <strong>Detection Condition:</strong> <code className="text-rose-300">BF(z) &gt; +1</code> and{" "}
                    <code className="text-emerald-300">BF(z-&gt;left) &gt;= 0</code> (insertion landed in Left subtree of Left child).
                  </p>
                  <p>
                    <strong>Action:</strong> Pull <code className="text-cyan-300">y = z-&gt;left</code> clockwise up to become the new root, make <code className="text-cyan-300">z</code> the right child of <code className="text-cyan-300">y</code>, and attach <code className="text-amber-300">y-&gt;right (T3)</code> onto <code className="text-amber-300">z-&gt;left</code>.
                  </p>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto">
{`AVLNode* rotateRight(AVLNode* z) {
    AVLNode* y  = z->left;
    AVLNode* T3 = y->right;

    y->right = z;
    z->left  = T3;

    updateHeight(z); // z is now child: update FIRST!
    updateHeight(y); // y is new root: update SECOND!
    return y;
}`}
                  </pre>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center">
                  <div className="text-cyan-400 font-bold mb-2">Structural Transformation (LL)</div>
                  <pre className="text-slate-200 leading-relaxed overflow-x-auto">
{`        z (BF=+2)                   y (BF=0)
       / \\                         / \\
   y(+1)  T4    rotateRight(z)    x   z
    / \\         =============>   / \\ / \\
   x   T3                       T1 T2 T3 T4
  / \\
 T1  T2`}
                  </pre>
                </div>
              </div>
            )}

            {activeMechanic === "RR" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-sky-300">
                    Case 2: RR (Right-Right) → Single Left Rotation
                  </h3>
                  <p>
                    <strong>Detection Condition:</strong> <code className="text-rose-300">BF(z) &lt; -1</code> and{" "}
                    <code className="text-emerald-300">BF(z-&gt;right) &lt;= 0</code> (insertion landed in Right subtree of Right child).
                  </p>
                  <p>
                    <strong>Action:</strong> Pull <code className="text-sky-300">y = z-&gt;right</code> counter-clockwise up to become the new root, make <code className="text-sky-300">z</code> the left child of <code className="text-sky-300">y</code>, and attach <code className="text-amber-300">y-&gt;left (T2)</code> onto <code className="text-amber-300">z-&gt;right</code>.
                  </p>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto">
{`AVLNode* rotateLeft(AVLNode* z) {
    AVLNode* y  = z->right;
    AVLNode* T2 = y->left;

    y->left  = z;
    z->right = T2;

    updateHeight(z); // z is now child: update FIRST!
    updateHeight(y); // y is new root: update SECOND!
    return y;
}`}
                  </pre>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center">
                  <div className="text-sky-400 font-bold mb-2">Structural Transformation (RR)</div>
                  <pre className="text-slate-200 leading-relaxed overflow-x-auto">
{`   z (BF=-2)                        y (BF=0)
  / \\                              / \\
 T1  y(-1)      rotateLeft(z)     z   x
    / \\         =============>   / \\ / \\
   T2  x                        T1 T2 T3 T4
      / \\
     T3  T4`}
                  </pre>
                </div>
              </div>
            )}

            {activeMechanic === "LR" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-amber-300">
                    Case 3: LR (Left-Right) → Double Rotation (Left + Right)
                  </h3>
                  <p>
                    <strong>Detection Condition:</strong> <code className="text-rose-300">BF(z) &gt; +1</code> and{" "}
                    <code className="text-amber-300">BF(z-&gt;left) &lt; 0</code> (opposite signs = zig-zag bend).
                  </p>
                  <p>
                    <strong>Two-Step Fix:</strong> First call <code className="text-amber-300">z-&gt;left = rotateLeft(z-&gt;left)</code> to straighten the zig-zag into an LL chain. Then call <code className="text-cyan-300">rotateRight(z)</code> to lift grandchild <code className="text-emerald-300">x</code> to the top!
                  </p>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-amber-300 overflow-x-auto">
{`AVLNode* rotateLeftRight(AVLNode* z) {
    z->left = rotateLeft(z->left); // Step 1: LR -> LL
    return rotateRight(z);         // Step 2: Fix LL
}`}
                  </pre>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center">
                  <div className="text-amber-400 font-bold mb-2">Two-Step Transformation (LR)</div>
                  <pre className="text-slate-200 leading-relaxed overflow-x-auto">
{`    z(+2)               z(+2)                x(0)
   / \\    Left(y)      / \\    Right(z)      /   \\
 y(-1) T4 ======>    x(+1) T4 ========>    y     z
 / \\                 / \\                  / \\   / \\
T1  x               y   T3               T1 T2 T3 T4
   / \\             / \\
  T2  T3          T1  T2`}
                  </pre>
                </div>
              </div>
            )}

            {activeMechanic === "RL" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-emerald-300">
                    Case 4: RL (Right-Left) → Double Rotation (Right + Left)
                  </h3>
                  <p>
                    <strong>Detection Condition:</strong> <code className="text-rose-300">BF(z) &lt; -1</code> and{" "}
                    <code className="text-emerald-300">BF(z-&gt;right) &gt; 0</code> (opposite signs = zig-zag bend).
                  </p>
                  <p>
                    <strong>Two-Step Fix:</strong> First call <code className="text-emerald-300">z-&gt;right = rotateRight(z-&gt;right)</code> to straighten the zig-zag into an RR chain. Then call <code className="text-sky-300">rotateLeft(z)</code> to lift grandchild <code className="text-emerald-300">x</code> to the top!
                  </p>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto">
{`AVLNode* rotateRightLeft(AVLNode* z) {
    z->right = rotateRight(z->right); // Step 1: RL -> RR
    return rotateLeft(z);           // Step 2: Fix RR
}`}
                  </pre>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs flex flex-col justify-center">
                  <div className="text-emerald-400 font-bold mb-2">Two-Step Transformation (RL)</div>
                  <pre className="text-slate-200 leading-relaxed overflow-x-auto">
{`  z(-2)                z(-2)                  x(0)
 / \\     Right(y)     / \\     Left(z)        /   \\
T1  y(+1) ======>    T1  x(-1) =======>     z     y
   / \\                  / \\                / \\   / \\
  x   T4               T2  y              T1 T2 T3 T4
 / \\                      / \\
T2  T3                   T3  T4`}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Corner Cases */}
          <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xl font-bold text-amber-300 flex items-center gap-2">
              <span>⚠️</span> Common Bugs &amp; Edge Cases in C
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
                <strong className="text-rose-400">1. Updating Height in the Wrong Order:</strong>{" "}
                Inside <code className="text-cyan-300">rotateRight(z)</code>, <code className="text-cyan-300">z</code> becomes a child of <code className="text-cyan-300">y</code>. Always call <code className="text-emerald-300">updateHeight(z)</code> <em>before</em> <code className="text-emerald-300">updateHeight(y)</code>, otherwise <code className="text-cyan-300">y</code> reads <code className="text-cyan-300">z</code>&apos;s stale height!
              </li>
              <li className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
                <strong className="text-rose-400">2. NULL Dereference in getHeight():</strong>{" "}
                Every leaf has <code className="text-cyan-300">NULL</code> children. Always guard with <code className="text-emerald-300">node ? node-&gt;height : 0</code> before reading <code className="text-cyan-300">node-&gt;height</code>.
              </li>
              <li className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
                <strong className="text-amber-300">3. Insertion vs Deletion Rotation Count:</strong>{" "}
                Insertion needs <strong>at most 1</strong> single or double rotation (subtree height returns to original). Deletion can shrink a subtree and cascade up to <strong>O(log N)</strong> rotations back to the root.
              </li>
              <li className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
                <strong className="text-amber-300">4. Use Child BF for Universal Checks:</strong>{" "}
                Checking <code className="text-emerald-300">BF(z-&gt;left) &gt;= 0</code> (for LL) and <code className="text-emerald-300">BF(z-&gt;right) &lt;= 0</code> (for RR) handles both insertion and deletion (where child BF can equal 0!).
              </li>
            </ul>
          </div>

          {/* Complexity Summary */}
          <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xl font-bold text-emerald-300 flex items-center gap-2">
              <span>📊</span> Complexity &amp; Memory Guarantee
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Because every node maintains <code className="text-emerald-300 font-mono">|BF| &lt;= 1</code>, the height <code className="text-cyan-300 font-mono">h</code> of an AVL tree with <code className="text-cyan-300 font-mono">N</code> nodes is strictly bounded by <code className="text-emerald-300 font-mono">h &lt;= 1.44 * log2(N + 2)</code>.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse border border-slate-800 font-mono">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="p-2.5 border border-slate-800">Operation</th>
                    <th className="p-2.5 border border-slate-800">Worst Case</th>
                    <th className="p-2.5 border border-slate-800">Pointer Work</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr className="bg-slate-950/40">
                    <td className="p-2.5 font-bold">Search</td>
                    <td className="p-2.5 text-emerald-400">O(log N)</td>
                    <td className="p-2.5">0 rotations</td>
                  </tr>
                  <tr className="bg-slate-950/20">
                    <td className="p-2.5 font-bold">Insertion</td>
                    <td className="p-2.5 text-emerald-400">O(log N)</td>
                    <td className="p-2.5">At most 1 single or double rotation</td>
                  </tr>
                  <tr className="bg-slate-950/40">
                    <td className="p-2.5 font-bold">Deletion</td>
                    <td className="p-2.5 text-emerald-400">O(log N)</td>
                    <td className="p-2.5">Up to O(log N) rotations to root</td>
                  </tr>
                  <tr className="bg-slate-950/20">
                    <td className="p-2.5 font-bold">Single Rotation (LL/RR)</td>
                    <td className="p-2.5 text-cyan-400">O(1)</td>
                    <td className="p-2.5">2 pointers + 2 height updates</td>
                  </tr>
                  <tr className="bg-slate-950/40">
                    <td className="p-2.5 font-bold">Double Rotation (LR/RL)</td>
                    <td className="p-2.5 text-amber-300">O(1)</td>
                    <td className="p-2.5">4 pointers + 3 height updates</td>
                  </tr>
                  <tr className="bg-slate-950/20">
                    <td className="p-2.5 font-bold">Struct Size (64-bit)</td>
                    <td className="p-2.5 text-sky-300">24 Bytes/node</td>
                    <td className="p-2.5">key(4) + height(4) + L(8) + R(8)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 6: RUNNABLE PRODUCTION C CODE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Complete AVL C Implementation (LL, RR, LR, RL &amp; Leak-Free)
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              Compiles cleanly with -Wall -Wextra -Werror
            </span>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="AvlSelfBalancingTreesBalanceFaDemo.c"
          />
        </section>

        {/* SECTION 7: 25 INTERACTIVE PRACTICE QUESTIONS */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <FAQTemplate
            title="AVL Balance Factor & Rotations Mastery Quiz (30 Questions)"
            subtitle="Test your grasp of BF calculation, LL/RR single rotations, LR/RL double rotations, and C pointer invariants"
            questions={questions}
          />
        </section>

        {/* SECTION 8: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Printable Note: AVL Balance Factor & Rotations (LL, RR, LR, RL)"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-6xl mx-auto mb-12">
          <div className="mb-8 rounded-2xl bg-gradient-to-r from-teal-950/70 via-slate-900 to-sky-950/70 border border-teal-500/40 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-teal-300 font-bold">
                Dedicated 10-Chapter AVL Deep-Dive Module
              </div>
              <div className="text-sm sm:text-base font-bold text-white">
                Explore AVL Insertion, Cascading Deletion (L0/L+1/L-1), Order-Statistics (k-th Smallest), &amp; Bug Hunter
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/dsa/module/002_001b_avl-self-balancing-trees"
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition"
              >
                Open Full AVL Module (10 Chapters) &rarr;
              </Link>
              <Link
                to="/BinaryTreeVisualizer"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-cyan-300 text-xs font-bold transition"
              >
                Interactive AVL Visualizer
              </Link>
            </div>
          </div>
          <Teacher
            topicName="AVL Balance Factor & Rotations (LL, RR, LR, RL)"
            note="Whenever you trace an AVL rotation on paper, write the Inorder sequence first! A valid rotation never changes left-to-right sorted order — it only lifts the middle key to equalize left and right subtree heights."
          />
        </section>
      </div>
    </>
  );
}
