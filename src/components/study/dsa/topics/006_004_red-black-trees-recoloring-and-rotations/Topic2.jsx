import React from "react";
import { RbLayout } from "./rbShared";
import { Scale } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef enum { RED, BLACK } Color;
typedef struct RBNode {
    int key;
    Color color;
    struct RBNode *left, *right, *parent;
} RBNode;

void leftRotate(RBNode **root, RBNode *x) {
    RBNode *y = x->right;
    x->right = y->left;
    if (y->left != NULL) y->left->parent = x;
    y->parent = x->parent;
    if (x->parent == NULL) *root = y;
    else if (x == x->parent->left) x->parent->left = y;
    else x->parent->right = y;
    y->left = x;
    x->parent = y;
}

void rightRotate(RBNode **root, RBNode *y) {
    RBNode *x = y->left;
    y->left = x->right;
    if (x->right != NULL) x->right->parent = y;
    x->parent = y->parent;
    if (y->parent == NULL) *root = x;
    else if (y == y->parent->left) y->parent->left = x;
    else y->parent->right = x;
    x->right = y;
    y->parent = x;
}`;

const QUESTIONS = [
  {
    level: "moderate",
    question: "Why do Linux kernel (`CFS` scheduler, `epoll`), C++ `std::map`, and Java `TreeMap` use Red-Black Trees instead of AVL Trees?",
    shortAnswer: "Red-Black guarantees AT MOST 2 rotations on insertion and 3 on deletion (plus cheap bit recoloring), making write-heavy workloads significantly faster than AVL's O(log N) cascading delete rotations.",
    explanation: "Read-heavy databases or static dictionaries favor AVL (~1.44 log2 N tight height); frequent insert/delete systems favor Red-Black Trees.",
  },
  {
    level: "basic",
    question: "Does a Red-Black Tree node require 8 extra bytes for `color` in C?",
    shortAnswer: "Wait: storing `enum` adds 4 bytes + alignment padding, OR advanced implementations pack the 1-bit `RED/BLACK` flag inside the unused lowest bit of an aligned pointer (`uintptr_t`)!",
    explanation: "Every aligned 8-byte pointer ends in binary `000`, letting kernel code like Linux `struct rb_node` embed `color` directly inside `__rb_parent_color` at zero extra struct size!",
  },
];

const NOTE = `AVL VS RED-BLACK TREE ENGINEERING COMPARISON
- Max Height: AVL <= 1.44 log2(N+2) vs RB <= 2.00 log2(N+1)
- Insert Rotations: AVL <= 2 vs RB <= 2
- Delete Rotations: AVL up to O(log N) cascading vs RB <= 3 worst-case!
- Pick AVL: Read/Lookup heavy workloads.
- Pick Red-Black: Write/Insert/Delete heavy OS schedulers, C++ std::map, Java TreeMap.`;

const TABLE = [
  { metric: "Max Height Bound", avl: "1.44 log2(N+2) (Stricter)", rb: "2.00 log2(N+1)" },
  { metric: "Lookup Speed", avl: "Slightly Faster (Shorter)", rb: "O(log N)" },
  { metric: "Insertion Rotations", avl: "At most 2 (1 double)", rb: "At most 2 (recolors mostly)" },
  { metric: "Deletion Rotations", avl: "Up to O(log N) upward", rb: "At most 3 (Constant!)" },
  { metric: "Real-World Use", avl: "Read-heavy in-memory indexes", rb: "Linux CFS/epoll, std::map, TreeMap" },
];

export default function Topic2() {
  return (
    <RbLayout
      topicNumber={2}
      badgeText="SYSTEMS TRADE-OFFS · LINUX CFS / STD::MAP · C ROTATIONS"
      title="Engineering Trade-Offs:"
      highlightWord="AVL vs Red-Black Trees & C Rotations"
      subtitle="Compare AVL and Red-Black rotation budgets head-to-head and write clean parent-tracked Left/Right rotations in C."
      rules={[
        { title: "AVL Wins Lookups", detail: "Tighter 1.44 log2 N balance shaves tree height on pure search-dominant workloads." },
        { title: "RB Wins Updates", detail: "Deletion needs at most 3 rotations vs O(log N) cascading AVL rebalancing." },
        { title: "Parent Pointer Needed", detail: "Iterative bottom-up RB fixup stores `node->parent` to inspect Uncle and Grandparent." },
      ]}
      codeTitle="red_black_rotations.c"
      cCode={C_CODE}
      faqTitle="Topic 2 Mastery Check"
      faqSubtitle="Verify AVL vs RB rotation bounds and kernel pointer optimizations"
      questions={QUESTIONS}
      noteTitle="Red-Black Topic 2: AVL vs RB Matrix Note"
      noteText={NOTE}
      noteFileName="RBTree_Topic2_AVLvsRB.txt"
      teacherTopic="AVL vs Red-Black Trees"
      mentorAdvice="Memorize the deletion headline fact for interviews: AVL deletion can cascade O(log N) rotations to the root, whereas Red-Black deletion NEVER exceeds 3 rotations!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-rose-500/30 p-6 space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Scale className="w-5 h-5 text-rose-400" /> AVL vs Red-Black Tree Engineering Matrix
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-rose-300">
                <th className="py-2.5 pr-4">Metric</th>
                <th className="py-2.5 pr-4">AVL Tree</th>
                <th className="py-2.5">Red-Black Tree</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map((r, i) => (
                <tr key={i} className="border-b border-slate-800/80">
                  <td className="py-2.5 pr-4 text-slate-200 font-sans font-semibold">{r.metric}</td>
                  <td className="py-2.5 pr-4 text-teal-300">{r.avl}</td>
                  <td className="py-2.5 text-rose-300">{r.rb}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </RbLayout>
  );
}
