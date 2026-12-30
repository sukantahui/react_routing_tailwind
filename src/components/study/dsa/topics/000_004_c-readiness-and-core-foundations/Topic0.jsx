import React, { useState } from "react";
import { ReadinessLayout } from "./readinessShared";
import { ShieldCheck, CheckCircle2, XCircle } from "lucide-react";

const C_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next; // Self-referential pointer (8 bytes on 64-bit)
} Node;

// Double pointer (**headRef) allows modifying caller's head pointer cleanly
void pushFront(Node **headRef, int val) {
    Node *n = (Node *)malloc(sizeof(*n));
    if (!n) exit(EXIT_FAILURE);
    n->data = val;
    n->next = *headRef;
    *headRef = n;
}

int main(void) {
    // 1. Dynamic array with calloc + safe realloc
    int *arr = (int *)calloc(3, sizeof(int));
    if (!arr) return 1;
    for (int i = 0; i < 3; i++) *(arr + i) = (i + 1) * 10;

    int *tmp = (int *)realloc(arr, 5 * sizeof(int));
    if (!tmp) { free(arr); return 1; }
    arr = tmp;

    // 2. Linked Node allocation + cleanup
    Node *head = NULL;
    pushFront(&head, arr[2]);
    printf("arr[2]=%d, head=%p, head->data=%d\\n", arr[2], (void *)head, head->data);

    free(head);
    free(arr);
    return 0;
}`;

const CHECKS = [
  {
    q: "What is the exact value of *(arr + 2) when `int arr[] = {10, 20, 30, 40}`?",
    opts: ["12", "30", "Address of arr + 2 bytes", "40"],
    ans: 1,
    why: "Pointer arithmetic scales automatically by `sizeof(int)` (4 bytes), so `arr + 2` points to `arr[2] = 30`.",
  },
  {
    q: "Why MUST you assign `realloc()`'s return value to a temporary pointer `tmp` first?",
    opts: [
      "realloc() always frees your original pointer even when returning NULL",
      "If realloc() fails and returns NULL, overwriting `arr = realloc(arr, ...)` leaks the original block forever",
      "C99 forbids assigning realloc directly",
      "tmp automatically zeroes new elements",
    ],
    ans: 1,
    why: "On allocation failure, `realloc()` returns NULL while leaving the old block alive — saving into `tmp` preserves `arr` so you can `free(arr)` cleanly.",
  },
  {
    q: "When passing `head` (`Node *head`) to a function that changes where `head` points, what parameter type must the function accept?",
    opts: ["Node *head", "Node **headRef", "Node head", "void *head"],
    ans: 1,
    why: "C passes arguments by value: passing `Node *` copies only the address locally; passing `&head` (`Node **headRef`) lets `*headRef = newNode` update the caller's pointer.",
  },
  {
    q: "What is the key difference between `malloc(n * sizeof(int))` and `calloc(n, sizeof(int))`?",
    opts: [
      "calloc allocates on the stack instead of heap",
      "calloc zero-initializes every allocated byte to 0; malloc leaves garbage bytes",
      "malloc cannot be freed",
      "calloc automatically resizes on overflow",
    ],
    ans: 1,
    why: "`calloc()` clears all bits to zero — ideal for frequency arrays, visited flags, or NULL pointer arrays.",
  },
  {
    q: "Why does `struct Node { int data; struct Node next; };` fail to compile while `struct Node *next;` compiles?",
    opts: [
      "Structs cannot have more than 1 field",
      "Direct nesting gives infinite recursive size; a pointer has a fixed size (4B/8B) regardless of struct body",
      "next is a reserved C keyword",
      "Missing typedef",
    ],
    ans: 1,
    why: "Self-referential structs store the ADDRESS (`struct Node *next`) of the next node, never an embedded copy.",
  },
];

const QUESTIONS = [
  {
    level: "basic",
    question: "Why should students verify C Pointers, Structs (`->`), and `malloc`/`free` BEFORE starting Segment 1?",
    shortAnswer: "Every linked list, tree, stack, and graph in C relies directly on heap pointers, double pointers (`**`), and leak-free `free()` cleanup.",
    explanation: "Mastering pointer indirection upfront prevents 90% of Segmentation Faults and dangling-pointer bugs during Linked Lists and Trees.",
  },
  {
    level: "moderate",
    question: "What happens if you dereference a pointer right after calling `free(ptr)` without resetting `ptr = NULL`?",
    shortAnswer: "Undefined Behavior (Use-After-Free / Dangling Pointer) that may silently read corrupted data or crash.",
    explanation: "Always set `ptr = NULL;` right after `free(ptr)` so subsequent NULL guards catch any invalid reuse.",
  },
];

const NOTE = `C READINESS CHECK FOR DSA:
- arr[i] == *(arr + i) == i[arr] (scales by sizeof(element)).
- structPtr->field == (*structPtr).field.
- malloc() leaves uninitialized bytes; calloc() zeroes bytes; realloc() MUST use a temp pointer check.
- Modifying a caller's pointer (head/root/tail) requires passing Node **ptrRef (&ptr).`;

export default function Topic0() {
  const [answers, setAnswers] = useState({});
  const score = CHECKS.reduce((acc, c, i) => acc + (answers[i] === c.ans ? 1 : 0), 0);
  const answered = Object.keys(answers).length;

  return (
    <ReadinessLayout
      topicNumber={0}
      badgeText="GATE CHECK · POINTERS · STRUCTS · MALLOC / FREE"
      title="DSA Prerequisite Gate:"
      highlightWord="C Pointers, Structs & Heap Readiness"
      subtitle="Verify your readiness in C pointer arithmetic, arrow dereferencing (`->`), double pointers (`**`), and dynamic memory (`malloc`/`calloc`/`realloc`/`free`) before coding data structures."
      rules={[
        { title: "Pass by Reference (**)", detail: "Changing a caller's `head` or `root` pointer requires passing its address (`Node **ref`)." },
        { title: "Zero Dangling Pointers", detail: "Pair every `malloc()`/`calloc()` with `NULL` guard checks and reset freed pointers to `NULL`." },
        { title: "Safe realloc() Temp", detail: "Never assign `arr = realloc(arr, ...)` directly; check `tmp != NULL` first." },
      ]}
      codeTitle="c_readiness_diagnostics.c"
      cCode={C_CODE}
      faqTitle="Topic 0 Readiness Questions"
      faqSubtitle="Essential C memory habits before entering Linear & Non-Linear DSA"
      questions={QUESTIONS}
      noteTitle="DSA Readiness Note: C Pointers & Heap Allocation"
      noteText={NOTE}
      noteFileName="DSA_Topic0_C_Readiness.txt"
      teacherTopic="C Pointers & Heap Readiness for DSA"
      mentorAdvice="Aim for 5/5 on this readiness diagnostic below! If any question surprises you, review the C code blueprint right underneath before moving to Linked Lists and Trees."
    >
      <section className="rounded-3xl bg-slate-900/80 border border-teal-500/30 p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-400" /> 5-Question C Readiness Diagnostic
          </h2>
          <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
            Score: <strong className={score >= 4 ? "text-emerald-400" : "text-amber-300"}>{score} / {CHECKS.length}</strong>{" "}
            <span className="text-slate-400">({answered}/{CHECKS.length} answered)</span>
          </div>
        </div>

        <div className="space-y-4">
          {CHECKS.map((item, idx) => {
            const picked = answers[idx];
            return (
              <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2.5">
                <div className="text-xs sm:text-sm font-bold text-slate-100">
                  {idx + 1}. {item.q}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.opts.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isCorrect = oIdx === item.ans;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setAnswers((a) => ({ ...a, [idx]: oIdx }))}
                        className={`text-left px-3 py-2 rounded-xl border text-xs transition cursor-pointer flex items-center gap-2 ${
                          picked === undefined
                            ? "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300"
                            : isCorrect
                            ? "bg-emerald-950/50 border-emerald-400 text-emerald-200 font-semibold"
                            : isPicked
                            ? "bg-rose-950/50 border-rose-400 text-rose-200"
                            : "bg-slate-900/50 border-slate-800 text-slate-500"
                        }`}
                      >
                        {picked !== undefined && isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                        {picked !== undefined && isPicked && !isCorrect && <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-[11px] text-sky-300 bg-sky-950/30 border border-sky-500/20 rounded-lg px-3 py-2">
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </ReadinessLayout>
  );
}
