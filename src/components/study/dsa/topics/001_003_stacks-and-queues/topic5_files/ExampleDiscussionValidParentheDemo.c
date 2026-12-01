/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 5: Example & Discussion: Valid Parentheses Verification
 *          and Call Stack Overflow Simulation in C
 * Module: Stacks, Queues & Priority Buffers (001_003)
 * ============================================================================
 */

#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ----------------------------------------------------------------------------
 * PART 1: Heap-Backed Character Stack for Valid Parentheses Verification
 * ---------------------------------------------------------------------------- */

typedef struct {
    char *data;
    int top;
    int capacity;
} CharStack;

CharStack *createCharStack(int capacity) {
    if (capacity <= 0) {
        return NULL;
    }
    CharStack *st = (CharStack *)malloc(sizeof(CharStack));
    if (st == NULL) {
        return NULL;
    }
    st->data = (char *)malloc((size_t)capacity * sizeof(char));
    if (st->data == NULL) {
        free(st);
        return NULL;
    }
    st->top = -1;
    st->capacity = capacity;
    return st;
}

void destroyCharStack(CharStack *st) {
    if (st == NULL) {
        return;
    }
    free(st->data);
    free(st);
}

bool isStackEmpty(const CharStack *st) {
    return st->top == -1;
}

bool pushChar(CharStack *st, char ch) {
    if (st->top + 1 >= st->capacity) {
        int newCap = st->capacity * 2;
        char *grown = (char *)realloc(st->data, (size_t)newCap * sizeof(char));
        if (grown == NULL) {
            return false;
        }
        st->data = grown;
        st->capacity = newCap;
    }
    st->data[++(st->top)] = ch;
    return true;
}

bool popChar(CharStack *st, char *out) {
    if (isStackEmpty(st)) {
        return false;
    }
    *out = st->data[(st->top)--];
    return true;
}

bool isOpener(char ch) {
    return ch == '(' || ch == '[' || ch == '{';
}

bool isCloser(char ch) {
    return ch == ')' || ch == ']' || ch == '}';
}

bool matchesPair(char openCh, char closeCh) {
    return (openCh == '(' && closeCh == ')') ||
           (openCh == '[' && closeCh == ']') ||
           (openCh == '{' && closeCh == '}');
}

void printStackContents(const CharStack *st) {
    printf("[");
    for (int i = 0; i <= st->top; i++) {
        printf("'%c'%s", st->data[i], (i < st->top) ? ", " : "");
    }
    printf("]");
}

bool verifyParentheses(const char *expr, bool traceSteps) {
    int len = (int)strlen(expr);
    int initialCap = (len > 4) ? len : 4;
    CharStack *st = createCharStack(initialCap);
    if (st == NULL) {
        fprintf(stderr, "Memory allocation failed for CharStack.\n");
        return false;
    }

    if (traceSteps) {
        printf("\n--- Tracing Expression: \"%s\" ---\n", expr);
    }

    for (int i = 0; i < len; i++) {
        char ch = expr[i];

        if (isOpener(ch)) {
            if (!pushChar(st, ch)) {
                destroyCharStack(st);
                return false;
            }
            if (traceSteps) {
                printf("  idx %2d '%c' -> PUSH opener   | Stack: ", i, ch);
                printStackContents(st);
                printf("\n");
            }
        } else if (isCloser(ch)) {
            char topCh = '\0';
            if (!popChar(st, &topCh)) {
                if (traceSteps) {
                    printf("  idx %2d '%c' -> FAIL: Closer found when stack is EMPTY!\n", i, ch);
                }
                destroyCharStack(st);
                return false;
            }
            if (!matchesPair(topCh, ch)) {
                if (traceSteps) {
                    printf("  idx %2d '%c' -> FAIL: Expected closer for '%c', got '%c'!\n",
                           i, ch, topCh, ch);
                }
                destroyCharStack(st);
                return false;
            }
            if (traceSteps) {
                printf("  idx %2d '%c' -> POP '%c' match | Stack: ", i, ch, topCh);
                printStackContents(st);
                printf("\n");
            }
        }
    }

    bool valid = isStackEmpty(st);
    if (traceSteps) {
        if (valid) {
            printf("  END     -> VALID: Stack is empty; every opener matched in LIFO order.\n");
        } else {
            printf("  END     -> FAIL: %d unclosed opener(s) left on stack: ", st->top + 1);
            printStackContents(st);
            printf("\n");
        }
    }

    destroyCharStack(st);
    return valid;
}

/* ----------------------------------------------------------------------------
 * PART 2: Safe Call Stack Frame & Overflow Simulation in C
 * ---------------------------------------------------------------------------- */

typedef struct {
    char funcName[32];
    int argValue;
    int frameBytes;
    int depth;
} CallFrame;

typedef struct {
    CallFrame *frames;
    int sp;          /* Stack pointer: index of top active frame, -1 if empty */
    int maxFrames;   /* Simulated OS call stack limit (guard page boundary) */
    int totalBytesUsed;
} CallStackSim;

CallStackSim *createCallStackSim(int maxFrames) {
    CallStackSim *sim = (CallStackSim *)malloc(sizeof(CallStackSim));
    if (sim == NULL) {
        return NULL;
    }
    sim->frames = (CallFrame *)malloc((size_t)maxFrames * sizeof(CallFrame));
    if (sim->frames == NULL) {
        free(sim);
        return NULL;
    }
    sim->sp = -1;
    sim->maxFrames = maxFrames;
    sim->totalBytesUsed = 0;
    return sim;
}

void destroyCallStackSim(CallStackSim *sim) {
    if (sim == NULL) {
        return;
    }
    free(sim->frames);
    free(sim);
}

bool pushFrame(CallStackSim *sim, const char *name, int argVal, int frameBytes) {
    if (sim->sp + 1 >= sim->maxFrames) {
        printf("  [STACK OVERFLOW] Cannot push %s(%d): reached limit (%d frames, %d bytes)!\n",
               name, argVal, sim->maxFrames, sim->totalBytesUsed);
        printf("  [OS BEHAVIOR] In real C, RSP crosses the guard page -> SIGSEGV crash.\n");
        return false;
    }
    sim->sp++;
    snprintf(sim->frames[sim->sp].funcName, sizeof(sim->frames[sim->sp].funcName), "%s", name);
    sim->frames[sim->sp].argValue = argVal;
    sim->frames[sim->sp].frameBytes = frameBytes;
    sim->frames[sim->sp].depth = sim->sp + 1;
    sim->totalBytesUsed += frameBytes;

    printf("  PUSH Frame #%d: %s(%d) | +%dB (Total: %dB)\n",
           sim->frames[sim->sp].depth, name, argVal, frameBytes, sim->totalBytesUsed);
    return true;
}

void popFrame(CallStackSim *sim) {
    if (sim->sp < 0) {
        return;
    }
    CallFrame f = sim->frames[sim->sp];
    sim->totalBytesUsed -= f.frameBytes;
    sim->sp--;
    printf("  POP  Frame #%d: %s(%d) returned | -%dB (Total: %dB)\n",
           f.depth, f.funcName, f.argValue, f.frameBytes, sim->totalBytesUsed);
}

void simulateRecursiveRun(int startN, int maxFrames, bool hasBaseCase) {
    CallStackSim *sim = createCallStackSim(maxFrames);
    if (sim == NULL) {
        fprintf(stderr, "Memory allocation failed for CallStackSim.\n");
        return;
    }

    printf("\n=== Call Stack Simulation (startN=%d, maxFrames=%d, baseCase=%s) ===\n",
           startN, maxFrames, hasBaseCase ? "ON" : "MISSING");

    int currentN = startN;
    const int frameSizeBytes = 48; /* Simulated return addr + saved RBP + local vars */

    while (true) {
        if (!pushFrame(sim, "recurse", currentN, frameSizeBytes)) {
            break;
        }
        if (hasBaseCase && currentN <= 0) {
            printf("  [BASE CASE HIT] recurse(0) stops calling itself and begins unwinding!\n");
            break;
        }
        currentN--;
    }

    if (hasBaseCase && sim->sp >= 0) {
        while (sim->sp >= 0) {
            popFrame(sim);
        }
        printf("  [CLEAN EXIT] All stack frames unwound safely. Total bytes left: %dB\n",
               sim->totalBytesUsed);
    } else {
        printf("  [CRASH SUMMARY] %d leaked/active frames froze at overflow boundary.\n",
               sim->sp + 1);
    }

    destroyCallStackSim(sim);
}

int main(void) {
    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C           \n");
    printf("   Topic 5: Valid Parentheses & Call Stack Overflow Simulation   \n");
    printf("   Mentor: Sukanta Hui | Barrackpore Lab                         \n");
    printf("=================================================================\n");

    const char *tests[] = {
        "{[()]}",
        "([)]",
        "(((",
        ")(",
        "{a + [b * (c - d)]}",
        ""
    };
    int numTests = (int)(sizeof(tests) / sizeof(tests[0]));

    for (int i = 0; i < numTests; i++) {
        bool ok = verifyParentheses(tests[i], true);
        printf("Result for \"%s\": %s\n", tests[i], ok ? "VALID" : "INVALID");
    }

    /* Safe recursion: 4 frames fit comfortably in a 5-frame simulated stack */
    simulateRecursiveRun(3, 5, true);

    /* Missing base case: simulates infinite recursion hitting the stack guard */
    simulateRecursiveRun(3, 5, false);

    return 0;
}
