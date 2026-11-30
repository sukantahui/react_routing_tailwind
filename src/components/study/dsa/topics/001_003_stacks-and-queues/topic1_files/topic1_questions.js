const questions = [
  {
    id: 1,
    question: "Who invented the Shunting-Yard algorithm for converting Infix expressions to Postfix?",
    options: [
      "Edsger W. Dijkstra",
      "Donald Knuth",
      "Dennis Ritchie",
      "Alan Turing"
    ],
    answer: "Edsger W. Dijkstra",
    explanation: "Edsger W. Dijkstra named the Shunting-Yard algorithm after railway shunting yards where train cars are temporarily parked on a siding track (the operator stack)."
  },
  {
    id: 2,
    question: "What is the Postfix (Reverse Polish Notation) form of '(A + B) * C - D'?",
    options: [
      "A B + C * D -",
      "A B C * + D -",
      "A B + C D - *",
      "A + B * C - D"
    ],
    answer: "A B + C * D -",
    explanation: "Parentheses force A + B first (A B +), then multiply by C (A B + C *), and finally subtract D (A B + C * D -)."
  },
  {
    id: 3,
    question: "Why do compilers and stack-based virtual machines prefer Postfix over Infix?",
    options: [
      "Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan",
      "Postfix always uses fewer characters than Infix even without parentheses",
      "Postfix requires no stack during evaluation",
      "Postfix prevents integer overflow automatically"
    ],
    answer: "Postfix removes all parentheses and precedence ambiguity in a single left-to-right scan",
    explanation: "In Postfix, operator order is encoded directly by position, so evaluation needs only one value stack and no precedence checks or parentheses."
  },
  {
    id: 4,
    question: "In the Shunting-Yard algorithm, what happens immediately when an operand (like 'A' or '42') is read?",
    options: [
      "It is appended directly to the Postfix output",
      "It is pushed onto the operator stack",
      "It is discarded until a closing parenthesis arrives",
      "It swaps places with the previous operator"
    ],
    answer: "It is appended directly to the Postfix output",
    explanation: "Relative order of operands never changes between Infix and Postfix, so operands pass straight through to the output."
  },
  {
    id: 5,
    question: "What is the value of the Postfix expression '3 4 + 2 * 5 -'?",
    options: [
      "9",
      "6",
      "19",
      "2"
    ],
    answer: "9",
    explanation: "3 + 4 = 7, then 7 * 2 = 14, then 14 - 5 = 9. This matches the Infix expression '(3 + 4) * 2 - 5'."
  },
  {
    id: 6,
    question: "Which Postfix expression corresponds to 'A ^ B ^ C' given that '^' is right-associative?",
    options: [
      "A B C ^ ^",
      "A B ^ C ^",
      "A ^ B C ^",
      "C B A ^ ^"
    ],
    answer: "A B C ^ ^",
    explanation: "Because '^' is right-associative, A ^ B ^ C means A ^ (B ^ C). When the second '^' arrives, we do NOT pop the first '^', producing 'A B C ^ ^'."
  },
  {
    id: 7,
    question: "During Postfix evaluation of '10 3 -', which operand is popped FIRST from the value stack?",
    options: [
      "3 (the right-hand operand)",
      "10 (the left-hand operand)",
      "'-' (the operator)",
      "Both are popped simultaneously in C"
    ],
    answer: "3 (the right-hand operand)",
    explanation: "10 was pushed first, then 3 on top. Because a stack is LIFO, the first pop returns 3 (right operand) and the second pop returns 10 (left operand), computing 10 - 3 = 7."
  },
  {
    id: 8,
    question: "In Shunting-Yard, when a right parenthesis ')' is encountered, what happens to the matching '(' on the stack?",
    options: [
      "Operators are popped to output until '(' is reached, then '(' is popped and discarded",
      "'(' is appended to the Postfix output string",
      "Both '(' and ')' are pushed onto the stack together",
      "The entire output buffer is reversed"
    ],
    answer: "Operators are popped to output until '(' is reached, then '(' is popped and discarded",
    explanation: "Parentheses never appear in Postfix notation. '(' only acts as a barrier on the operator stack until ')' clears the sub-expression."
  },
  {
    id: 9,
    question: "When an operator 'op' arrives and the stack top is '+' (same precedence as '-'), what does Shunting-Yard do for 'A + B - C'?",
    options: [
      "Pop '+' to output first, then push '-' onto the stack",
      "Push '-' directly on top of '+' without popping",
      "Discard '+' because '-' arrived later",
      "Pop both '+' and '-' immediately"
    ],
    answer: "Pop '+' to output first, then push '-' onto the stack",
    explanation: "'+' and '-' are left-associative with equal precedence, so the earlier '+' must finish before '-' starts, giving 'A B + C -'."
  },
  {
    id: 10,
    question: "What is the Postfix form of 'A + B * C - D / E'?",
    options: [
      "A B C * + D E / -",
      "A B + C * D - E /",
      "A B C * D E / + -",
      "A B + C D - * E /"
    ],
    answer: "A B C * + D E / -",
    explanation: "B * C and D / E have higher precedence than + and -. '+' is popped before '-' arrives, yielding 'A B C * + D E / -'."
  },
  {
    id: 11,
    question: "What is the Prefix (Polish) form of '(A + B) * (C - D)'?",
    options: [
      "* + A B - C D",
      "+ A B * - C D",
      "* + A B C - D",
      "- * + A B C D"
    ],
    answer: "* + A B - C D",
    explanation: "Top-level operator is '*', its left child is '+ A B', and its right child is '- C D', producing '* + A B - C D'."
  },
  {
    id: 12,
    question: "Which 4-step trick converts an Infix expression to Prefix using Shunting-Yard?",
    options: [
      "Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result",
      "Run Shunting-Yard normally, then swap all operands with operators",
      "Reverse infix, run normal Shunting-Yard without swapping brackets, stop",
      "Push operands onto the stack and operators to the output"
    ],
    answer: "Reverse infix, swap '(' and ')', run modified Shunting-Yard, then reverse the result",
    explanation: "Reversing flips '(' and ')' roles and reverses evaluation order; flipping the associativity check for equal-precedence operators and reversing the result yields valid Prefix."
  },
  {
    id: 13,
    question: "What is the asymptotic time complexity of converting an N-token Infix expression to Postfix using Shunting-Yard?",
    options: [
      "O(N)",
      "O(N log N)",
      "O(N^2)",
      "O(2^N)"
    ],
    answer: "O(N)",
    explanation: "Although there is an inner while loop, every operator and parenthesis is pushed onto the stack at most once and popped at most once, giving amortized O(N) time."
  },
  {
    id: 14,
    question: "Evaluate the Postfix expression: '5 1 2 + 4 * + 3 -'",
    options: [
      "14",
      "21",
      "11",
      "27"
    ],
    answer: "14",
    explanation: "1 + 2 = 3; 3 * 4 = 12; 5 + 12 = 17; 17 - 3 = 14."
  },
  {
    id: 15,
    question: "In the C implementation of Shunting-Yard, what bug occurs if you convert '12 + 3' into '123+' without spaces?",
    options: [
      "The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'",
      "The C compiler refuses to compile strings containing digits",
      "The '+' operator gets evaluated before '12'",
      "The stack overflows immediately"
    ],
    answer: "The Postfix evaluator cannot tell whether '123' is one number or '12' and '3'",
    explanation: "Multi-digit numbers require token delimiters (such as spaces) in Postfix output so '12 3 +' stays distinct from '123 +'."
  },
  {
    id: 16,
    question: "How do you detect mismatched parentheses such as '(A + B' or 'A + B)' in Shunting-Yard?",
    options: [
      "For ')', stack empties without finding '('; at end of input, '(' still remains on stack",
      "The output length becomes odd",
      "Two operands appear consecutively in the output",
      "The precedence function returns 1"
    ],
    answer: "For ')', stack empties without finding '('; at end of input, '(' still remains on stack",
    explanation: "An unmatched ')' causes the pop loop to hit an empty stack without seeing '(', while an unclosed '(' remains on the stack during final flushing."
  },
  {
    id: 17,
    question: "What is the maximum number of operators simultaneously on the stack while converting 'A + B * C ^ D'?",
    options: [
      "3",
      "1",
      "2",
      "4"
    ],
    answer: "3",
    explanation: "Precedence strictly increases (+ is 1, * is 2, ^ is 3), so '+', '*', and '^' all stay stacked together until the end of the expression."
  },
  {
    id: 18,
    question: "What does the Prefix expression '- * + 3 4 2 5' evaluate to?",
    options: [
      "9",
      "19",
      "-9",
      "11"
    ],
    answer: "9",
    explanation: "Scanning right-to-left: + 3 4 = 7, * 7 2 = 14, - 14 5 = 9."
  },
  {
    id: 19,
    question: "When evaluating a Prefix expression with a single stack, in which direction should you scan tokens?",
    options: [
      "Right to Left (and first pop is the LEFT operand)",
      "Left to Right (and first pop is the RIGHT operand)",
      "Inside out starting from the middle token",
      "Operators first, then operands"
    ],
    answer: "Right to Left (and first pop is the LEFT operand)",
    explanation: "Prefix puts operators before operands; scanning Right to Left pushes operands first and pops leftOp before rightOp when an operator arrives."
  },
  {
    id: 20,
    question: "What happens if an operator '+' arrives when the stack top is '('?",
    options: [
      "'+' is pushed onto the stack on top of '(' without popping '('",
      "'(' is popped and discarded immediately",
      "'+' is sent directly to the Postfix output",
      "'(' has higher precedence than '+' so it gets popped to output"
    ],
    answer: "'+' is pushed onto the stack on top of '(' without popping '('",
    explanation: "'(' acts as a protected floor on the stack; operators inside parentheses wait above '(' until the matching ')' arrives."
  },
  {
    id: 21,
    question: "Which value does '2 3 2 ^ ^' evaluate to?",
    options: [
      "512",
      "64",
      "12",
      "81"
    ],
    answer: "512",
    explanation: "Pop 2 and 3 -> 3 ^ 2 = 9. Then pop 9 and 2 -> 2 ^ 9 = 512. This matches right-associative 2 ^ (3 ^ 2)."
  },
  {
    id: 22,
    question: "Which statement correctly compares Postfix and Prefix expressions?",
    options: [
      "Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands",
      "Postfix needs parentheses while Prefix does not",
      "Prefix is always O(N^2) to evaluate while Postfix is O(N)",
      "Postfix only works for addition and subtraction"
    ],
    answer: "Both eliminate parentheses, but Postfix places operators after operands while Prefix places operators before operands",
    explanation: "Postfix (post-order traversal of the expression tree) puts operators last; Prefix (pre-order traversal) puts operators first. Neither uses parentheses."
  },
  {
    id: 23,
    question: "What is the Postfix form of '((A))'?",
    options: [
      "A",
      "(A)",
      "A ()",
      "Empty string"
    ],
    answer: "A",
    explanation: "Both pairs of '(' are pushed and then discarded when matching ')' tokens arrive, leaving only the operand 'A'."
  },
  {
    id: 24,
    question: "If a Postfix expression has K binary operators (all valid), how many operands must it contain?",
    options: [
      "K + 1",
      "K - 1",
      "2 * K",
      "K"
    ],
    answer: "K + 1",
    explanation: "Each binary operator consumes 2 values and pushes 1 result (net stack change of -1). Starting from 0 and ending with 1 final answer requires K + 1 operands."
  },
  {
    id: 25,
    question: "In the expression '(8 / 2) * (5 - 1)', what is the Postfix string and final evaluated result?",
    options: [
      "Postfix: '8 2 / 5 1 - *', Result: 16",
      "Postfix: '8 2 5 1 - * /', Result: 1",
      "Postfix: '8 2 / 5 - 1 *', Result: -1",
      "Postfix: '8 2 * 5 1 - /', Result: 4"
    ],
    answer: "Postfix: '8 2 / 5 1 - *', Result: 16",
    explanation: "8 / 2 = 4 and 5 - 1 = 4, then 4 * 4 = 16. The Postfix tokens are '8 2 / 5 1 - *'."
  }
];

export default questions;
