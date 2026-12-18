const questions = [
  {
    "id": 1,
    "question": "When updating a pickled record in-place in \"rb+\" mode, when must you call pos = f.tell()?",
    "options": [
      "After pickle.load(f)",
      "BEFORE calling pickle.load(f)",
      "After closing the file",
      "Only once at EOF"
    ],
    "correctAnswer": 1,
    "explanation": "You must save the starting byte of the record BEFORE pickle.load(f) advances the pointer to the next record.",
    "hint": "Bookmark where the record begins."
  },
  {
    "id": 2,
    "question": "Which exception marks the end of records when reading repeatedly with pickle.load(f)?",
    "options": [
      "FileNotFoundError",
      "ValueError",
      "EOFError",
      "IndexError"
    ],
    "correctAnswer": 2,
    "explanation": "pickle.load() raises EOFError when there are no more pickled objects left in the file.",
    "hint": "End Of File Error."
  },
  {
    "id": 3,
    "question": "Why must an in-place binary overwrite with seek(pos) avoid writing a much longer string than the original record?",
    "options": [
      "Python forbids strings in pickle",
      "Longer bytes overwrite and corrupt the start of the NEXT record in the file",
      "pickle.dump deletes earlier records",
      "seek() slows down"
    ],
    "correctAnswer": 1,
    "explanation": "Extra bytes spill over into adjacent bytes on disk, corrupting the subsequent pickled header.",
    "hint": "Files are flat byte streams without automatic shifting."
  }
];

export default questions;
