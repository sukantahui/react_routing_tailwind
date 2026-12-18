const questions = [
  {
    "id": 1,
    "question": "In a freshly opened file in \"r\" mode containing \"HELLO PYTHON\", what does f.tell() return before any read?",
    "options": [
      "1",
      "0",
      "12",
      "-1"
    ],
    "correctAnswer": 1,
    "explanation": "File indices are 0-based. In \"r\" mode, the file pointer starts at byte offset 0.",
    "hint": "First byte is index 0."
  },
  {
    "id": 2,
    "question": "After calling f.read(5) from offset 0 in \"HELLO PYTHON\", where does the pointer stand?",
    "options": [
      "At byte 4",
      "At byte 5",
      "At byte 0",
      "At byte 12"
    ],
    "correctAnswer": 1,
    "explanation": "Reading 5 bytes (indices 0,1,2,3,4) leaves the pointer waiting at byte 5.",
    "hint": "0 + 5 = 5."
  },
  {
    "id": 3,
    "question": "Why does calling f.read() a second time immediately after f.read() return an empty string \"\"?",
    "options": [
      "Python deletes file contents after reading",
      "The file pointer is already sitting at End of File (EOF)",
      "read() can only run once per program",
      "File must be renamed first"
    ],
    "correctAnswer": 1,
    "explanation": "The first read() moves the pointer to EOF. Without f.seek(0), the second read() starts at EOF and reads nothing.",
    "hint": "Use f.seek(0) to rewind."
  }
];

export default questions;
