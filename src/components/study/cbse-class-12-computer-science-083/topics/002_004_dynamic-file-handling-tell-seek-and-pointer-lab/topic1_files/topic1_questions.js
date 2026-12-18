const questions = [
  {
    "id": 1,
    "question": "How many arguments does Python file method f.tell() accept?",
    "options": [
      "1 (whence)",
      "2 (offset, whence)",
      "0 (no arguments)",
      "Optional filename"
    ],
    "correctAnswer": 2,
    "explanation": "f.tell() takes zero arguments and simply returns the current integer byte offset.",
    "hint": "It only reads/reports position."
  },
  {
    "id": 2,
    "question": "If \"abc.txt\" already contains 10 bytes and is opened in \"a\" (append) mode, what does f.tell() return?",
    "options": [
      "0",
      "1",
      "10",
      "Error"
    ],
    "correctAnswer": 2,
    "explanation": "Append mode opens the file with the cursor positioned at EOF (byte 10).",
    "hint": "Append adds to the end."
  },
  {
    "id": 3,
    "question": "Which two statements find the total byte length of an open file f?",
    "options": [
      "f.seek(0); f.tell()",
      "f.seek(0, 2); f.tell()",
      "f.tell(0, 2)",
      "f.read(0); f.len()"
    ],
    "correctAnswer": 1,
    "explanation": "f.seek(0, 2) moves to the end of the file, and f.tell() reads that byte offset (= total size).",
    "hint": "whence = 2 means End of File."
  }
];

export default questions;
