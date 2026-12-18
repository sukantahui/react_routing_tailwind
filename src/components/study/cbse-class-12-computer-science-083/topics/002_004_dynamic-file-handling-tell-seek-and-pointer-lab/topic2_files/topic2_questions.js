const questions = [
  {
    "id": 1,
    "question": "In f.seek(offset, whence), what is the default value of whence if omitted (e.g. f.seek(5))?",
    "options": [
      "0 (Beginning of file)",
      "1 (Current position)",
      "2 (End of file)",
      "-1"
    ],
    "correctAnswer": 0,
    "explanation": "Default whence is 0, meaning offset is counted from the beginning of the file.",
    "hint": "Start of file."
  },
  {
    "id": 2,
    "question": "File \"data.bin\" contains b\"0123456789\". After f.seek(-3, 2), what does f.read(2) return?",
    "options": [
      "b\"01\"",
      "b\"78\"",
      "b\"89\"",
      "b\"67\""
    ],
    "correctAnswer": 1,
    "explanation": "Length is 10. 10 - 3 = byte 7 (\"7\"). Reading 2 bytes gives b\"78\".",
    "hint": "Index 7 and 8."
  },
  {
    "id": 3,
    "question": "What happens in Python 3 if you execute f.seek(-2, 1) on a file opened in text mode (\"r\")?",
    "options": [
      "Moves 2 characters left",
      "Raises io.UnsupportedOperation error",
      "Returns None",
      "Jumps to byte 0"
    ],
    "correctAnswer": 1,
    "explanation": "Python 3 restricts nonzero relative seeks (whence=1 or 2) in text mode due to multi-byte UTF-8 decoding; use binary mode (\"rb\").",
    "hint": "Relative seeking requires binary mode."
  }
];

export default questions;
