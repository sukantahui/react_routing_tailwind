import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "001_002_class-as-basis-of-computation";

const javaCode = `// Primitive Data Types vs Composite (Reference) Data Types in Java
class DataTypeMemoryDemo {
    int count = 5;           // Primitive variable storing value directly

    public static void main(String[] args) {
        int a = 10;          // Primitive: stores value 10 directly
        int b = a;           // Copies value 10 (changing b does NOT change a)
        b = 99;
        System.out.println("Primitive a=" + a + ", b=" + b);

        // Composite / Reference Type (Class Object & Array)
        DataTypeMemoryDemo obj1 = new DataTypeMemoryDemo();
        DataTypeMemoryDemo obj2 = obj1; // Copies Heap ADDRESS (alias!)
        obj2.count = 500;
        System.out.println("Composite obj1.count=" + obj1.count); // Outputs 500!
    }
}`;

const questions = [
  {
    id: 1,
    question: "Which of the following pairs correctly lists Composite (Non-Primitive) Data Types in Java?",
    options: [
      "Class, Array, String, Interface",
      "int, double, char, boolean",
      "byte, short, long, float",
      "int and float only"
    ],
    answer: "Class, Array, String, Interface",
    explanation: "The 8 primitive types are built-in (`byte, short, int, long, float, double, char, boolean`); classes, arrays, and interfaces are composite/reference types."
  },
  {
    id: 2,
    question: "What is the key difference in how memory is stored for a Primitive variable vs a Reference (Composite) variable?",
    options: [
      "Primitive variables store the actual value directly, whereas composite variables store the memory address (reference) pointing to Heap data",
      "Primitive variables are stored only on hard disk",
      "Composite variables always take 4 bytes",
      "There is zero difference in Java"
    ],
    answer: "Primitive variables store the actual value directly, whereas composite variables store the memory address (reference) pointing to Heap data",
    explanation: "Reference variables point to object blocks on the Heap; copying a reference makes two aliases to the same object."
  },
  {
    id: 3,
    question: "What are the fixed sizes of Java primitive `int`, `char`, and `double`?",
    options: [
      "int = 4 bytes, char = 2 bytes (16-bit Unicode), double = 8 bytes",
      "int = 2 bytes, char = 1 byte, double = 4 bytes",
      "Depends on CPU architecture",
      "All take 8 bytes"
    ],
    answer: "int = 4 bytes, char = 2 bytes (16-bit Unicode), double = 8 bytes",
    explanation: "Unlike C/C++, Java fixes exact primitive sizes cross-platform (char is 2 bytes Unicode)."
  },
  {
    id: 4,
    question: "What is the default value of an uninitialized `String` or Class Reference instance variable vs `int`?",
    options: [
      "Reference defaults to `null`, whereas `int` defaults to `0`",
      "Both default to `0`",
      "Reference defaults to `\"\"`, `int` to `-1`",
      "Uninitialized instance fields refuse to compile"
    ],
    answer: "Reference defaults to `null`, whereas `int` defaults to `0`",
    explanation: "Class-level instance fields receive Java defaults (`0`, `0.0`, `false`, `'\\u0000'`, and `null` for objects)."
  },
  {
    id: 5,
    question: "Why is a Class called a Composite Data Type in the ICSE Class X syllabus?",
    options: [
      "Because it bundles multiple primitive and reference fields of different types together under one single user-defined type name",
      "Because it can hold only integers",
      "Because it is predefined inside java.lang",
      "Because composite means constant"
    ],
    answer: "Because it bundles multiple primitive and reference fields of different types together under one single user-defined type name",
    explanation: "A single Student type combines String name, int roll, and double marks cleanly."
  }
];

const noteText = `ICSE CLASS X · UNIT 2: CLASS AS THE BASIS OF ALL COMPUTATION
TOPIC 1: PRIMITIVE VS COMPOSITE (REFERENCE) DATA TYPES

1. Primitive Data Types (8 Predefined Types):
   - byte (1B), short (2B), int (4B), long (8B)
   - float (4B), double (8B), char (2B Unicode), boolean (1 bit)
   - Built into Java language; fixed size; store actual value directly; passed by Value.

2. Composite / Non-Primitive / Reference Data Types:
   - Class, Arrays, Strings, Interfaces.
   - Constructed by combining primitive/other types; size varies dynamically;
     variable stores Heap memory address (reference); passed by Reference (copy of address).`;

export default function Topic1() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={1}
      categoryLabel="Class as Basis of All Computation"
      title="Primitive Data Types vs Composite (Reference) Data Types"
      subtitle="Master one of CISCE's most frequently tested theory questions: comparing predefined 8 primitive types with user-defined composite types (Classes & Arrays) in size, default values, and reference behaviour."
      signatureProto={"Primitive: int x = 10;       // Direct value in Stack\nComposite: Student s = new Student(); // Heap address reference"}
      returnDesc="Assigning primitive `b = a` clones data; assigning composite `obj2 = obj1` shares the Heap object!"
      scopeDesc="ICSE 2027 Unit 2: Section A Difference Tables & Memory Tracing Questions"
      scenarioText="Think of writing the number `10` directly inside your pocket notebook (Primitive — copying writes a separate `10` in someone else's book) vs writing your home street address on a card (Composite Reference — handing a friend a photocopy of your address still leads to the SAME house!)."
      comparisonRows={{
        title: "Board Exam Comparison Table: Primitive vs Composite Types",
        headers: ["Criterion", "Primitive Data Type", "Composite / Reference Type"],
        rows: [
          ["Definition", "Predefined basic types provided by Java", "Built by programmer combining primitives/objects (Class, Array)"],
          ["Examples", "byte, short, int, long, float, double, char, boolean", "Class objects (Student, Car), String, int[] arrays"],
          ["Storage Size", "Fixed size (e.g. int = 4B, char = 2B)", "Variable size depending on fields/length"],
          ["Stored Content", "Actual literal value stored directly", "Memory address (reference) pointing to Heap object"],
          ["Default Value (Field)", "0 / 0.0 / false / '\\u0000'", "null"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="DataTypeMemoryDemo.java"
      highlightLines={[6, 7, 12, 13, 14]}
      questions={questions}
      faqTitle="Topic 1 Mastery Check: Primitive vs Composite"
      noteText={noteText}
      noteTitle="Unit 2 Topic 1 Revision Note: Primitive vs Composite"
      noteDownloadName="001_002_topic1_primitive_vs_composite.txt"
      teacherNote="ICSE Board Question Bank favourite: 'Give two differences between Primitive and Composite Data Types with examples'. Memorize fixed size vs variable size, and direct value vs reference address! — Sukanta Hui"
    />
  );
}
