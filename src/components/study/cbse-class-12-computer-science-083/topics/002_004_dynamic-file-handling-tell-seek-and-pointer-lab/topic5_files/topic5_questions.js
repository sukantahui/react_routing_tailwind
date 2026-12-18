const questions = [
  {
    "id": 1,
    "question": "Does calling f.tell() move the file pointer?",
    "options": [
      "Yes, advances by 1",
      "No, it only returns current offset",
      "Resets cursor to 0",
      "Moves to EOF"
    ],
    "correctAnswer": 1,
    "explanation": "tell() is purely read-only inspection and never alters the cursor location.",
    "hint": "Read-only status check."
  },
  {
    "id": 2,
    "question": "Given b\"COMPUTER\", f.seek(3); f.read(2); what does f.tell() print?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "f.seek(3) moves to index 3 (\"P\"). f.read(2) reads 2 bytes (\"PU\"), leaving cursor at 3 + 2 = 5.",
    "hint": "3 + 2 = 5."
  },
  {
    "id": 3,
    "question": "Given \"CS083\\nEXAM\" (10 bytes in text/ASCII), if f.seek(6) runs, what does f.read(4) output?",
    "options": [
      "\"CS08\"",
      "\"EXAM\"",
      "\"\\nEXA\"",
      "\"\""
    ],
    "correctAnswer": 1,
    "explanation": "Indices: C(0) S(1) 0(2) 8(3) 3(4) \\n(5) E(6) X(7) A(8) M(9). Starting at byte 6 reads \"EXAM\".",
    "hint": "\\n is index 5, so E starts at index 6."
  }
];

export default questions;
