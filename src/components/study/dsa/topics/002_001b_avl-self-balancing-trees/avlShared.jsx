// ============================================================================
// avlShared.jsx - Shared Pure AVL Engine, Layout & Reusable SVG Components
// Used across Module 2.1b: AVL Self-Balancing Trees (Topics 0-6)
// ============================================================================

import React from "react";
import { Link } from "react-router-dom";

// ----------------------------------------------------------------------------
// PURE AVL MATH & TREE ENGINE (1-based height: NULL = 0, Leaf = 1)
// BF(node) = height(left) - height(right)
// ----------------------------------------------------------------------------
export const makeNode = (val, left = null, right = null) => ({
  val,
  left,
  right,
  height: 1 + Math.max(left ? left.height : 0, right ? right.height : 0),
});

export const cloneTree = (n) =>
  n ? { val: n.val, left: cloneTree(n.left), right: cloneTree(n.right), height: n.height } : null;

export const getH = (n) => (n ? n.height : 0);

export const computeDynamicH = (n) =>
  n ? 1 + Math.max(computeDynamicH(n.left), computeDynamicH(n.right)) : 0;

export const getBF = (n) => (n ? computeDynamicH(n.left) - computeDynamicH(n.right) : 0);

export const countNodes = (n) => (n ? 1 + countNodes(n.left) + countNodes(n.right) : 0);

export const getInorder = (n, out = []) => {
  if (!n) return out;
  getInorder(n.left, out);
  out.push(n.val);
  getInorder(n.right, out);
  return out;
};

export const rotateRight = (y) => {
  const x = y.left;
  const T2 = x.right;
  const newY = makeNode(y.val, T2, y.right);
  return makeNode(x.val, x.left, newY);
};

export const rotateLeft = (x) => {
  const y = x.right;
  const T2 = y.left;
  const newX = makeNode(x.val, x.left, T2);
  return makeNode(y.val, newX, y.right);
};

export const insertRawBST = (n, key) => {
  if (!n) return makeNode(key);
  if (key < n.val) return makeNode(n.val, insertRawBST(n.left, key), n.right);
  if (key > n.val) return makeNode(n.val, n.left, insertRawBST(n.right, key));
  return n;
};

export const insertAVLWithLog = (root, key) => {
  const events = [];
  const rec = (node) => {
    if (!node) return makeNode(key);
    let next;
    if (key < node.val) next = makeNode(node.val, rec(node.left), node.right);
    else if (key > node.val) next = makeNode(node.val, node.left, rec(node.right));
    else {
      events.push(`Duplicate ${key} ignored`);
      return node;
    }

    const bf = getBF(next);
    if (bf > 1 && key < next.left.val) {
      events.push(`LL Imbalance at ${next.val} (BF=${bf}) -> RightRotate(${next.val})`);
      return rotateRight(next);
    }
    if (bf < -1 && key > next.right.val) {
      events.push(`RR Imbalance at ${next.val} (BF=${bf}) -> LeftRotate(${next.val})`);
      return rotateLeft(next);
    }
    if (bf > 1 && key > next.left.val) {
      events.push(
        `LR Imbalance at ${next.val} (BF=${bf}) -> LeftRotate(${next.left.val}) then RightRotate(${next.val})`
      );
      const step1 = makeNode(next.val, rotateLeft(next.left), next.right);
      return rotateRight(step1);
    }
    if (bf < -1 && key < next.right.val) {
      events.push(
        `RL Imbalance at ${next.val} (BF=${bf}) -> RightRotate(${next.right.val}) then LeftRotate(${next.val})`
      );
      const step1 = makeNode(next.val, next.left, rotateRight(next.right));
      return rotateLeft(step1);
    }
    return next;
  };
  const updated = rec(root);
  return { root: updated, events };
};

export const deleteAVLWithLog = (root, key) => {
  const events = [];
  const findMin = (n) => {
    let c = n;
    while (c && c.left) c = c.left;
    return c;
  };

  const rec = (node, target) => {
    if (!node) return null;
    let next = node;
    if (target < node.val) {
      next = makeNode(node.val, rec(node.left, target), node.right);
    } else if (target > node.val) {
      next = makeNode(node.val, node.left, rec(node.right, target));
    } else {
      if (!node.left || !node.right) {
        events.push(`Removed node ${node.val} (${!node.left && !node.right ? "Leaf" : "1 Child"})`);
        return node.left || node.right;
      }
      const succ = findMin(node.right);
      events.push(`Replaced ${node.val} with Inorder Successor ${succ.val}`);
      next = makeNode(succ.val, node.left, rec(node.right, succ.val));
    }

    const bf = getBF(next);
    if (bf > 1) {
      const lbf = getBF(next.left);
      if (lbf >= 0) {
        events.push(`Post-Delete L${lbf === 0 ? "0" : "+1"} at ${next.val} (BF=${bf}) -> RightRotate(${next.val})`);
        return rotateRight(next);
      } else {
        events.push(
          `Post-Delete L-1 (LR) at ${next.val} (BF=${bf}) -> LeftRotate(${next.left.val}) + RightRotate(${next.val})`
        );
        return rotateRight(makeNode(next.val, rotateLeft(next.left), next.right));
      }
    }
    if (bf < -1) {
      const rbf = getBF(next.right);
      if (rbf <= 0) {
        events.push(`Post-Delete R${rbf === 0 ? "0" : "-1"} at ${next.val} (BF=${bf}) -> LeftRotate(${next.val})`);
        return rotateLeft(next);
      } else {
        events.push(
          `Post-Delete R+1 (RL) at ${next.val} (BF=${bf}) -> RightRotate(${next.right.val}) + LeftRotate(${next.val})`
        );
        return rotateLeft(makeNode(next.val, next.left, rotateRight(next.right)));
      }
    }
    return next;
  };

  const updated = rec(root, key);
  return { root: updated, events };
};

// Build minimal-node Fibonacci AVL tree of height h
export const buildMinimalFibonacciAVL = (h, counter = { v: 1 }) => {
  if (h <= 0) return null;
  if (h === 1) return makeNode(counter.v++ * 10);
  const left = buildMinimalFibonacciAVL(h - 1, counter);
  const rootVal = counter.v++ * 10;
  const right = buildMinimalFibonacciAVL(h - 2, counter);
  return makeNode(rootVal, left, right);
};

export const layoutAVLTree = (node, depth = 0, minX = 36, maxX = 724, yStep = 66) => {
  if (!node) return { nodes: [], edges: [] };
  const x = (minX + maxX) / 2;
  const y = 46 + depth * yStep;
  const h = computeDynamicH(node);
  const bf = getBF(node);
  const sz = countNodes(node);
  const cur = { val: node.val, x, y, h, bf, sz, unbalanced: Math.abs(bf) > 1 };
  const nodes = [cur];
  const edges = [];

  if (node.left) {
    const l = layoutAVLTree(node.left, depth + 1, minX, x, yStep);
    nodes.push(...l.nodes);
    edges.push(...l.edges, {
      fromVal: node.val,
      toVal: node.left.val,
      x1: x,
      y1: y,
      x2: l.nodes[0].x,
      y2: l.nodes[0].y,
    });
  }
  if (node.right) {
    const r = layoutAVLTree(node.right, depth + 1, x, maxX, yStep);
    nodes.push(...r.nodes);
    edges.push(...r.edges, {
      fromVal: node.val,
      toVal: node.right.val,
      x1: x,
      y1: y,
      x2: r.nodes[0].x,
      y2: r.nodes[0].y,
    });
  }
  return { nodes, edges };
};

// ----------------------------------------------------------------------------
// REUSABLE INTERACTIVE AVL SVG CANVAS WITH BF & HEIGHT BADGES
// ----------------------------------------------------------------------------
export function AvlTreeSvg({
  tree,
  highlightNodes = [],
  dangerNodes = [],
  successNodes = [],
  showBF = true,
  showHeight = false,
  showSize = false,
  onNodeClick = null,
  heightPx = 360,
}) {
  const depth = computeDynamicH(tree);
  const viewH = Math.max(360, 76 + depth * 64);
  const layout = layoutAVLTree(tree, 0, 36, 724, 64);

  return (
    <svg viewBox={`0 0 760 ${viewH}`} className="w-full h-auto bg-slate-950 rounded-xl" style={{ maxHeight: `${Math.max(heightPx, viewH)}px` }}>
      {layout.edges.map((e, idx) => (
        <line key={idx} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#334155" strokeWidth="2.2" />
      ))}

      {layout.nodes.length === 0 ? (
        <text x="380" y="180" textAnchor="middle" fill="#64748b" fontSize="15" fontFamily="monospace">
          root == NULL (Empty AVL Tree)
        </text>
      ) : (
        layout.nodes.map((n, idx) => {
          const isDanger = dangerNodes.includes(n.val) || n.unbalanced;
          const isSuccess = successNodes.includes(n.val);
          const isHighlight = highlightNodes.includes(n.val);

          let fill = "#0f172a";
          let stroke = "#38bdf8";
          if (isDanger) {
            fill = "#881337";
            stroke = "#fb7185";
          } else if (isSuccess) {
            fill = "#064e3b";
            stroke = "#34d399";
          } else if (isHighlight) {
            fill = "#451a03";
            stroke = "#fbbf24";
          }

          return (
            <g
              key={`${n.val}-${idx}`}
              onClick={onNodeClick ? () => onNodeClick(n.val) : undefined}
              className={onNodeClick ? "cursor-pointer" : undefined}
            >
              <circle cx={n.x} cy={n.y} r="20" fill={fill} stroke={stroke} strokeWidth={isDanger || isSuccess ? "3" : "2.2"} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold" fontFamily="monospace">
                {n.val}
              </text>
              {showBF && (
                <g>
                  <rect
                    x={n.x + 13}
                    y={n.y - 24}
                    width="34"
                    height="15"
                    rx="4"
                    fill={n.unbalanced ? "#be123c" : "#0f172a"}
                    stroke={n.unbalanced ? "#fda4af" : "#475569"}
                    strokeWidth="1"
                  />
                  <text
                    x={n.x + 30}
                    y={n.y - 13}
                    textAnchor="middle"
                    fill={n.unbalanced ? "#fff" : n.bf === 0 ? "#34d399" : "#fbbf24"}
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {n.bf > 0 ? `+${n.bf}` : n.bf}
                  </text>
                </g>
              )}
              {showHeight && (
                <text x={n.x - 24} y={n.y - 13} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  h={n.h}
                </text>
              )}
              {showSize && (
                <text x={n.x} y={n.y + 33} textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                  sz={n.sz}
                </text>
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}

// ----------------------------------------------------------------------------
// MINI DIAGRAM FOR CONCEPT CARDS & PEN-AND-PAPER SOLUTIONS
// ----------------------------------------------------------------------------
export function MiniAvlSvg({ nodes = [], edges = [], label = "", subtrees = [] }) {
  return (
    <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 flex flex-col items-center">
      {label && (
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
          {label}
        </span>
      )}
      <svg viewBox="0 0 240 155" className="w-full max-w-[230px] h-auto">
        {edges.map((e, idx) => (
          <line
            key={idx}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke={e.highlight ? "#34d399" : "#334155"}
            strokeWidth={e.highlight ? "2.4" : "1.8"}
            strokeDasharray={e.dashed ? "4 3" : undefined}
          />
        ))}
        {subtrees.map((t, idx) => (
          <g key={`t-${idx}`}>
            <polygon points={`${t.x},${t.y - 11} ${t.x - 14},${t.y + 13} ${t.x + 14},${t.y + 13}`} fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x={t.x} y={t.y + 9} textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace" fontWeight="bold">
              {t.label}
            </text>
          </g>
        ))}
        {nodes.map((n, idx) => {
          let fill = "#0f172a";
          let stroke = "#38bdf8";
          if (n.role === "danger") {
            fill = "#881337";
            stroke = "#fb7185";
          } else if (n.role === "ok") {
            fill = "#064e3b";
            stroke = "#34d399";
          } else if (n.role === "warn") {
            fill = "#451a03";
            stroke = "#fbbf24";
          }
          return (
            <g key={idx}>
              <circle cx={n.x} cy={n.y} r="14" fill={fill} stroke={stroke} strokeWidth="2" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
                {n.v}
              </text>
              {n.bf !== undefined && (
                <text x={n.x + 19} y={n.y - 8} fill={Math.abs(Number(n.bf)) > 1 ? "#fda4af" : "#94a3b8"} fontSize="9" fontFamily="monospace" fontWeight="bold">
                  {n.bf}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ----------------------------------------------------------------------------
// NAVIGATION PILLS ACROSS ALL 8 AVL TOPICS
// ----------------------------------------------------------------------------
const AVL_CHAPTERS = [
  { idx: 0, label: "0: Fundamentals & BF" },
  { idx: 1, label: "1: Single Rotations (LL/RR)" },
  { idx: 2, label: "2: Double Rotations (LR/RL)" },
  { idx: 3, label: "3: AVL Insertion" },
  { idx: 4, label: "4: AVL Deletion" },
  { idx: 5, label: "5: Complexity & AVL vs BST" },
  { idx: 6, label: "6: Pen & Paper Exam Lab" },
  { idx: 7, label: "7: 12 C Practical Projects" },
  { idx: 8, label: "8: Order-Statistic AVL (K-th)" },
  { idx: 9, label: "9: Bug Hunter & Conventions" },
];

export function AvlModuleNav({ current }) {
  return (
    <div className="space-y-2.5 pt-2">
      <div className="flex flex-wrap gap-1.5">
        {AVL_CHAPTERS.map((ch) =>
          ch.idx === current ? (
            <span
              key={ch.idx}
              className="px-2.5 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold"
            >
              {ch.label}
            </span>
          ) : (
            <Link
              key={ch.idx}
              to={`/dsa/topic/002_001b_avl-self-balancing-trees/${ch.idx}`}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
            >
              {ch.label}
            </Link>
          )
        )}
      </div>
      <div>
        <Link
          to="/BinaryTreeVisualizer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-teal-500/20 to-indigo-500/20 border border-teal-400/40 text-teal-200 hover:text-white text-xs font-bold transition"
        >
          Open Full Interactive AVL &amp; Binary Tree Visualizer Tool &rarr;
        </Link>
      </div>
    </div>
  );
}
