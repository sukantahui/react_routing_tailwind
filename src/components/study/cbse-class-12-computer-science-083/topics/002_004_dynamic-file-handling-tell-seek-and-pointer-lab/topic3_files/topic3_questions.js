const questions = [
  {
    "id": 1,
    "question": "Which mode allows BOTH reading and writing WITHOUT erasing existing file contents when opened?",
    "options": [
      "\"w+\"",
      "\"r+\"",
      "\"w\"",
      "\"r\""
    ],
    "correctAnswer": 1,
    "explanation": "\"w+\" truncates the file immediately upon open, whereas \"r+\" preserves existing data and starts cursor at byte 0.",
    "hint": "Read-Write preserving existing content."
  },
  {
    "id": 2,
    "question": "In \"a+\" mode, if you call f.seek(0) and then f.write(\"NEW\"), where does \"NEW\" get written?",
    "options": [
      "At byte 0 overwriting the start",
      "At the very End of File (EOF)",
      "Raises an error",
      "At byte 1"
    ],
    "correctAnswer": 1,
    "explanation": "In append (\"a\" / \"a+\") mode, OS/Python always forces writes to EOF regardless of seek(). seek(0) only moves the read position!",
    "hint": "Append writes always land at EOF."
  },
  {
    "id": 3,
    "question": "What does f.flush() do?",
    "options": [
      "Deletes the file content",
      "Closes the file permanently",
      "Forces data waiting in memory buffer to be written to disk immediately",
      "Moves pointer to byte 0"
    ],
    "correctAnswer": 2,
    "explanation": "flush() empties the internal output buffer onto physical disk immediately without closing the file.",
    "hint": "Clears RAM write buffer -> disk."
  }
];

export default questions;
