import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "007_001_encapsulation";

const javaCode = `// Scope & Visibility of Class (Static), Instance, Argument, and Local/Block Variables
class VariableScopeRules {
    static int classRate = 10;   // 1. Class (Static) Variable: shared across all objects
    int instanceMarks = 85;      // 2. Instance Variable: belongs to each object

    void compute(int bonus) {    // 3. Argument (Formal Parameter) Variable: method scope
        int total = instanceMarks + bonus; // 4. Local Variable inside method

        if (total > 80) {
            String grade = "A+"; // 5. Block-scoped local variable (dies at '}')
            System.out.println("Grade inside block: " + grade);
        }
        // System.out.println(grade); // ERROR: 'grade' is out of scope here!
        System.out.println("Total=" + total + ", Rate=" + classRate);
    }

    public static void main(String[] args) {
        VariableScopeRules v = new VariableScopeRules();
        v.compute(10);
    }
}`;

const questions = [
  {
    id: 1,
    question: "Order the 4 Java variable scopes in the ICSE syllabus from widest lifetime/visibility to narrowest.",
    options: [
      "Class (static) Variable -> Instance Variable -> Argument (Parameter) Variable -> Local / Block Variable",
      "Local -> Class -> Argument -> Instance",
      "Block -> Instance -> Argument -> Class",
      "Argument -> Local -> Class -> Instance"
    ],
    answer: "Class (static) Variable -> Instance Variable -> Argument (Parameter) Variable -> Local / Block Variable",
    explanation: "Class (`static`) variables persist for the whole program run; instance fields tie to objects; parameters tie to method calls; block locals exist only inside `{ ... }`."
  },
  {
    id: 2,
    question: "What happens if an Argument variable or Local variable has the EXACT same name as an Instance variable?",
    options: [
      "Variable Shadowing: the local/parameter hides the instance field unless `this.fieldName` is used",
      "Java merges both variables into one",
      "Program crashes with NullPointerException",
      "Syntax error always"
    ],
    answer: "Variable Shadowing: the local/parameter hides the instance field unless `this.fieldName` is used",
    explanation: "Using `this.marks = marks;` disambiguates the instance variable from the formal parameter."
  },
  {
    id: 3,
    question: "Can a `for (int i = 0; i < 5; i++)` loop variable `i` be printed AFTER the closing `}` of the `for` loop?",
    options: [
      "No — `i` is block-scoped to the `for` loop and causes a 'cannot find symbol' compile error outside it",
      "Yes, it retains value 5 outside",
      "Only if `i` is int",
      "Returns 0"
    ],
    answer: "No — `i` is block-scoped to the `for` loop and causes a 'cannot find symbol' compile error outside it",
    explanation: "Loop header declarations live strictly inside that loop block."
  }
];

const noteText = `ICSE CLASS X · UNIT 6: ENCAPSULATION
TOPIC 5: VARIABLE SCOPE & VISIBILITY RULES

1. Class (Static) Variables -> Declared with 'static' inside class. Shared across all instances.
2. Instance Variables       -> Declared without 'static' inside class. Separate copy per object.
3. Argument Variables       -> Declared in method/constructor parameter list. Exist for method call.
4. Local / Block Variables  -> Declared inside method body or '{ ... }' block (no default values!).`;

export default function Topic5() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={5}
      categoryLabel="Encapsulation & Access Control"
      title="Scope & Visibility Rules: Class, Instance, Argument & Local Variables"
      subtitle="Master every scope rule from CISCE Unit 6: identify variable lifetimes, spot out-of-scope compile errors, and solve `this.` shadowing traps in output questions."
      signatureProto={"static int a;        // Class scope\nint b;               // Instance scope\nvoid fn(int c) {     // Argument scope\n  int d = 1;         // Local / Block scope\n}"}
      returnDesc="Inner blocks see enclosing fields, while outer lines NEVER see block-scoped locals."
      scopeDesc="ICSE 2027 Unit 6: Section A Variable Scope & Error Identification Questions"
      scenarioText="Think of nested security badges: Class variable `classRate` stays valid in every room of the school building; Instance variable stays valid inside one student object; Argument `bonus` vanishes once `compute()` exits; Block variable `grade` vanishes the instant `}` closes its `if` block!"
      comparisonRows={{
        title: "Comparison of All 4 Variable Scopes (CISCE Unit 6)",
        headers: ["Scope Type", "Where Declared", "Lifetime", "Default Value?"],
        rows: [
          ["Class (Static)", "Inside class with `static`", "Entire program run", "Yes (0 / false / null)"],
          ["Instance", "Inside class without `static`", "While object lives on Heap", "Yes (0 / false / null)"],
          ["Argument (Parameter)", "Inside method `(...)` header", "Single method invocation", "Initialized by caller"],
          ["Local / Block", "Inside method or `{ ... }` block", "Until enclosing `}` finishes", "NO (must initialize!)"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="VariableScopeRules.java"
      highlightLines={[3, 4, 6, 7, 10]}
      questions={questions}
      faqTitle="Topic 5 Mastery Check: Variable Scope Rules"
      noteText={noteText}
      noteTitle="Module 007_001 Topic 5: Variable Scope & Visibility Rules"
      noteDownloadName="007_001_topic5_variable_scope.txt"
      teacherNote="Section A favourite error-spotting question: `int sum;` inside a method followed by `sum = sum + 10;` fails compilation because Local variables have NO automatic default value `0` — only Instance and Static variables do! — Sukanta Hui"
    />
  );
}
