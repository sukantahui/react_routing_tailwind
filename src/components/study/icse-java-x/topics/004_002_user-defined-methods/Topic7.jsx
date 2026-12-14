import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "004_002_user-defined-methods";

const javaCode = `// Pure vs Impure Methods AND Call by Value vs Call by Reference (Arrays/Objects)
class MethodMechanicsDemo {
    int score = 50;

    // 1. PURE Method: returns computed result WITHOUT modifying object state
    int square(int x) {
        return x * x;
    }

    // 2. IMPURE Method (Mutator): alters object state 'this.score'
    void addBonus(int bonus) {
        score += bonus;
    }

    // 3. Call by Value (Primitive): caller's variable stays unchanged!
    static void tryChangeInt(int num) {
        num = 999;
    }

    // 4. Call by Reference Behaviour (Array/Object): mutates caller's array!
    static void doubleFirst(int[] arr) {
        arr[0] = arr[0] * 2;
    }

    public static void main(String[] args) {
        MethodMechanicsDemo m = new MethodMechanicsDemo();
        System.out.println("Pure square(4) = " + m.square(4));
        m.addBonus(15);
        System.out.println("After Impure addBonus(15), score = " + m.score);

        int a = 10;
        tryChangeInt(a);
        System.out.println("Primitive a after Call by Value = " + a); // Still 10!

        int[] arr = { 25, 40 };
        doubleFirst(arr);
        System.out.println("Array arr[0] after Call by Reference = " + arr[0]); // Becomes 50!
    }
}`;

const questions = [
  {
    id: 1,
    question: "What distinguishes a Pure Method from an Impure Method in ICSE Java?",
    options: [
      "A Pure method does NOT alter object state/data members and returns a value cleanly, whereas an Impure method modifies the calling object's state",
      "A Pure method has return type void only",
      "An Impure method cannot contain loops",
      "Pure methods require static keyword"
    ],
    answer: "A Pure method does NOT alter object state/data members and returns a value cleanly, whereas an Impure method modifies the calling object's state",
    explanation: "Getters and pure mathematical functions are Pure; setters and mutators (`score += bonus`) are Impure."
  },
  {
    id: 2,
    question: "How does Java pass Primitive arguments vs Composite (Array/Object) arguments in Section A exams?",
    options: [
      "Primitives pass by Value (copy of value — original unaffected); Composite Arrays/Objects pass by Reference (alias to Heap data — mutations affect caller)",
      "Both modify caller's local int variable",
      "Neither arrays nor objects can be modified inside a method",
      "Java passes all ints by reference"
    ],
    answer: "Primitives pass by Value (copy of value — original unaffected); Composite Arrays/Objects pass by Reference (alias to Heap data — mutations affect caller)",
    explanation: "In ICSE syllabus terminology: primitive passing exhibits Call-by-Value while passing arrays/objects exhibits Call-by-Reference (modifying Heap contents visible outside)."
  },
  {
    id: 3,
    question: "Predict output: `int x = 7; change(x);` where `change(int n) { n += 5; }` and then `System.out.print(x);`",
    options: ["7", "12", "5", "0"],
    answer: "7",
    explanation: "`n` receives a separate copy of `7`. Updating `n` leaves `x` untouched!"
  }
];

const noteText = `ICSE CLASS X · USER-DEFINED METHODS
TOPIC 7: PURE VS IMPURE METHODS & CALL BY VALUE VS REFERENCE

1. Pure vs Impure Methods:
   - Pure Method (Accessor): Takes arguments / state and computes a return value WITHOUT changing object's data members (zero side effects).
   - Impure Method (Mutator): Changes the state (fields) of the object (e.g., deposit(), addBonus()).

2. Actual Parameters vs Formal Parameters:
   - Actual Parameters: Values/variables listed in the method CALL (e.g. tryChangeInt(a) -> 'a').
   - Formal Parameters: Local variables declared in the method HEADER (e.g. int num).

3. Call by Value (Primitives) vs Call by Reference Behaviour (Objects/Arrays):
   - Modifying a primitive formal parameter does NOT change caller's actual primitive.
   - Modifying elements of a passed array or object fields DOES reflect in caller's data!`;

export default function Topic7() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={7}
      categoryLabel="User Defined Methods"
      title="Pure vs Impure Methods & Actual/Formal Parameters (Value vs Reference)"
      subtitle="Cover every CISCE Unit 3 Section A definition: Pure vs Impure methods, Actual vs Formal parameters, and predicting outputs when passing primitives vs arrays."
      signatureProto={"Actual Parameter (Caller):  calc(x, arr);\nFormal Parameter (Header):  void calc(int n, int[] a)"}
      returnDesc="Changes to `n` stay private; changes to `a[0]` mutate the caller's Heap array!"
      scopeDesc="ICSE 2027 Unit 3: Section A 2-Mark Difference & Output Tracing Questions"
      scenarioText="Giving your friend a photocopy of homework (`Call by Value`) lets them scribble on their copy without touching yours. Giving them the shared Google Doc link (`Call by Reference`) means any edits inside `a[0]` change the original!"
      comparisonRows={{
        title: "Call by Value vs Call by Reference (ICSE Board Exam Table)",
        headers: ["Criterion", "Call by Value (Primitives)", "Call by Reference Behaviour (Objects / Arrays)"],
        rows: [
          ["What is Passed", "Copy of primitive literal value", "Copy of memory address (reference) to Heap"],
          ["Effect of Change", "Formal parameter change does NOT affect actual parameter", "Mutating fields or array elements AFFECTS caller's original data"],
          ["Java Types", "byte, short, int, long, float, double, char, boolean", "Arrays (int[], String[]) & Class Objects"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="MethodMechanicsDemo.java"
      highlightLines={[6, 11, 16, 21, 32, 36]}
      questions={questions}
      faqTitle="Topic 7 Mastery Check: Pure/Impure & Parameter Passing"
      noteText={noteText}
      noteTitle="Module 004_002 Topic 7: Pure/Impure & Call by Value/Ref"
      noteDownloadName="004_002_topic7_pure_impure_call.txt"
      teacherNote="Examiners love asking: 'Differentiate between Actual and Formal parameters' and 'Differentiate between Pure and Impure methods'. Keep answers sharp in 2 clear bullet points! — Sukanta Hui"
    />
  );
}
