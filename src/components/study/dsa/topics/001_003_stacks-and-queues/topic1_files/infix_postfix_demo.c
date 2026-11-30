#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#include <string.h>

#define MAX_EXPR 256

/* Character stack for operators and parentheses */
typedef struct {
    char data[MAX_EXPR];
    int top;
} CharStack;

/* Value stack for postfix expression evaluation */
typedef struct {
    long data[MAX_EXPR];
    int top;
} NumStack;

static void initCharStack(CharStack *s) { s->top = -1; }
static int isCharEmpty(const CharStack *s) { return s->top == -1; }

static void pushChar(CharStack *s, char c) {
    if (s->top < MAX_EXPR - 1) {
        s->data[++(s->top)] = c;
    }
}

static char popChar(CharStack *s) {
    return isCharEmpty(s) ? '\0' : s->data[(s->top)--];
}

static char peekChar(const CharStack *s) {
    return isCharEmpty(s) ? '\0' : s->data[s->top];
}

static void initNumStack(NumStack *s) { s->top = -1; }
static int isNumEmpty(const NumStack *s) { return s->top == -1; }

static void pushNum(NumStack *s, long val) {
    if (s->top < MAX_EXPR - 1) {
        s->data[++(s->top)] = val;
    }
}

static long popNum(NumStack *s) {
    return isNumEmpty(s) ? 0 : s->data[(s->top)--];
}

static int isOperator(char ch) {
    return ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '^';
}

static int precedence(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    if (op == '^') return 3;
    return 0;
}

static int isRightAssociative(char op) {
    return op == '^';
}

static long intPow(long base, long exp) {
    long res = 1;
    for (long i = 0; i < exp; i++) {
        res *= base;
    }
    return res;
}

/*
 * Shunting-Yard Algorithm: Infix -> Space-separated Postfix
 * Supports single-letter variables, multi-digit integers, and ^ right-associativity.
 */
void infixToPostfix(const char *infix, char *postfix) {
    CharStack ops;
    initCharStack(&ops);
    int k = 0;
    int len = (int)strlen(infix);

    for (int i = 0; i < len; i++) {
        char ch = infix[i];
        if (isspace((unsigned char)ch)) {
            continue;
        }

        if (isalnum((unsigned char)ch)) {
            /* Copy full multi-digit number or identifier token */
            while (i < len && isalnum((unsigned char)infix[i])) {
                postfix[k++] = infix[i++];
            }
            postfix[k++] = ' ';
            i--; /* Compensate for outer loop increment */
        } else if (ch == '(') {
            pushChar(&ops, ch);
        } else if (ch == ')') {
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {
                postfix[k++] = popChar(&ops);
                postfix[k++] = ' ';
            }
            if (!isCharEmpty(&ops) && peekChar(&ops) == '(') {
                popChar(&ops); /* Discard '(' */
            }
        } else if (isOperator(ch)) {
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {
                char topOp = peekChar(&ops);
                int pTop = precedence(topOp);
                int pCur = precedence(ch);

                if (pTop > pCur || (pTop == pCur && !isRightAssociative(ch))) {
                    postfix[k++] = popChar(&ops);
                    postfix[k++] = ' ';
                } else {
                    break;
                }
            }
            pushChar(&ops, ch);
        }
    }

    while (!isCharEmpty(&ops)) {
        char op = popChar(&ops);
        if (op != '(') {
            postfix[k++] = op;
            postfix[k++] = ' ';
        }
    }

    if (k > 0 && postfix[k - 1] == ' ') {
        k--;
    }
    postfix[k] = '\0';
}

/*
 * Infix -> Prefix using Reverse -> Swap '(' and ')' -> Modified Postfix -> Reverse
 */
void infixToPrefix(const char *infix, char *prefix) {
    int n = (int)strlen(infix);
    char *rev = (char *)malloc((size_t)(n + 1));
    char *temp = (char *)malloc(MAX_EXPR);
    if (!rev || !temp) {
        free(rev);
        free(temp);
        prefix[0] = '\0';
        return;
    }

    /* Step 1 & 2: Reverse infix and flip parentheses */
    for (int i = 0; i < n; i++) {
        char ch = infix[n - 1 - i];
        if (ch == '(') ch = ')';
        else if (ch == ')') ch = '(';
        rev[i] = ch;
    }
    rev[n] = '\0';

    /* Step 3: Postfix on reversed string (note: '^' flips associativity rule when reversed) */
    CharStack ops;
    initCharStack(&ops);
    int k = 0;
    for (int i = 0; rev[i] != '\0'; i++) {
        char ch = rev[i];
        if (isspace((unsigned char)ch)) continue;

        if (isalnum((unsigned char)ch)) {
            while (rev[i] != '\0' && isalnum((unsigned char)rev[i])) {
                temp[k++] = rev[i++];
            }
            temp[k++] = ' ';
            i--;
        } else if (ch == '(') {
            pushChar(&ops, ch);
        } else if (ch == ')') {
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {
                temp[k++] = popChar(&ops);
                temp[k++] = ' ';
            }
            if (!isCharEmpty(&ops)) popChar(&ops);
        } else if (isOperator(ch)) {
            while (!isCharEmpty(&ops) && peekChar(&ops) != '(') {
                char topOp = peekChar(&ops);
                int pTop = precedence(topOp);
                int pCur = precedence(ch);
                /* When reversed: pop strictly higher, OR equal ONLY if right-associative '^' */
                if (pTop > pCur || (pTop == pCur && isRightAssociative(ch))) {
                    temp[k++] = popChar(&ops);
                    temp[k++] = ' ';
                } else {
                    break;
                }
            }
            pushChar(&ops, ch);
        }
    }
    while (!isCharEmpty(&ops)) {
        char op = popChar(&ops);
        if (op != '(') {
            temp[k++] = op;
            temp[k++] = ' ';
        }
    }
    if (k > 0 && temp[k - 1] == ' ') k--;
    temp[k] = '\0';

    /* Step 4: Reverse token characters cleanly for single-char tokens */
    for (int i = 0; i < k; i++) {
        prefix[i] = temp[k - 1 - i];
    }
    prefix[k] = '\0';

    free(rev);
    free(temp);
}

/*
 * Postfix Evaluator (for space-separated integer postfix expressions)
 * Crucial order: rightOp = pop(), leftOp = pop(), push(leftOp OP rightOp)
 */
long evaluatePostfix(const char *postfix) {
    NumStack vals;
    initNumStack(&vals);
    int len = (int)strlen(postfix);

    for (int i = 0; i < len; i++) {
        if (isspace((unsigned char)postfix[i])) continue;

        if (isdigit((unsigned char)postfix[i])) {
            long num = 0;
            while (i < len && isdigit((unsigned char)postfix[i])) {
                num = num * 10 + (postfix[i] - '0');
                i++;
            }
            pushNum(&vals, num);
            i--;
        } else if (isOperator(postfix[i])) {
            long rightOp = popNum(&vals);
            long leftOp  = popNum(&vals);
            long res = 0;
            switch (postfix[i]) {
                case '+': res = leftOp + rightOp; break;
                case '-': res = leftOp - rightOp; break;
                case '*': res = leftOp * rightOp; break;
                case '/': res = (rightOp != 0) ? (leftOp / rightOp) : 0; break;
                case '^': res = intPow(leftOp, rightOp); break;
                default: break;
            }
            pushNum(&vals, res);
        }
    }
    return popNum(&vals);
}

int main(void) {
    char postfix[MAX_EXPR];
    char prefix[MAX_EXPR];

    printf("=== Expression Parsing Engine (Shunting-Yard + Evaluation) ===\n\n");

    const char *symbolic = "(A+B)*C-D^E^F";
    infixToPostfix(symbolic, postfix);
    infixToPrefix(symbolic, prefix);
    printf("Symbolic Infix   : %s\n", symbolic);
    printf("Postfix (RPN)    : %s\n", postfix);
    printf("Prefix (Polish)  : %s\n\n", prefix);

    const char *numeric = "(3+4)*2-5";
    infixToPostfix(numeric, postfix);
    long result = evaluatePostfix(postfix);
    printf("Numeric Infix    : %s\n", numeric);
    printf("Postfix (RPN)    : %s\n", postfix);
    printf("Evaluated Result : %ld\n", result);

    return 0;
}
