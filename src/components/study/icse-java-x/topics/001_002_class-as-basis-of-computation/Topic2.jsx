import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "001_002_class-as-basis-of-computation";

const javaCode = `// Class as a User-Defined Data Type & Object Factory using 'new'
class Book {
    String title;
    double price;

    void setDetails(String t, double p) {
        title = t;
        price = p;
    }

    void show() {
        System.out.println(title + " -> Rs. " + price);
    }
}

public class BookStoreFactory {
    public static void main(String[] args) {
        Book b1 = new Book(); // Step 1: Allocate Heap, Step 2: Constructor init
        Book b2 = new Book();

        b1.setDetails("Java BlueJ X", 450.0);
        b2.setDetails("ICSE Solved Papers", 320.0);

        b1.show();
        b2.show();
    }
}`;

const questions = [
  {
    id: 1,
    question: "Break down the statement `Student s = new Student();` into its exact roles.",
    options: [
      "`Student s` declares a reference variable on Stack; `new` allocates Heap memory; `Student()` invokes the constructor to initialize fields",
      "`Student s` calls main(); `new` deletes old variables",
      "It declares a primitive integer named s",
      "It compiles without creating any object"
    ],
    answer: "`Student s` declares a reference variable on Stack; `new` allocates Heap memory; `Student()` invokes the constructor to initialize fields",
    explanation: "Three distinct steps happen: Reference declaration (`Student s`), Dynamic Heap allocation (`new`), and Constructor execution (`Student()`)."
  },
  {
    id: 2,
    question: "What happens if you declare `Book b1;` without `new Book()` and immediately run `b1.show()`?",
    options: [
      "Runtime NullPointerException (or compiler 'might not have been initialized' error if local variable)",
      "Java automatically guesses the book title",
      "Outputs 0 and continues cleanly",
      "Creates 2 objects automatically"
    ],
    answer: "Runtime NullPointerException (or compiler 'might not have been initialized' error if local variable)",
    explanation: "Declaring a reference variable does NOT create an object in memory until `new` is called."
  },
  {
    id: 3,
    question: "Can we create an array of User-Defined Class objects like `Book[] shelf = new Book[3];`?",
    options: [
      "Yes, and each slot `shelf[i]` must ALSO be initialized with `new Book()` before calling methods on it",
      "No, Java arrays only hold `int` and `double`",
      "Yes, and all 3 Book objects are already ready with non-null references",
      "Only inside constructors"
    ],
    answer: "Yes, and each slot `shelf[i]` must ALSO be initialized with `new Book()` before calling methods on it",
    explanation: "`new Book[3]` creates 3 null reference slots; each slot needs `shelf[i] = new Book();`."
  }
];

const noteText = `ICSE CLASS X · UNIT 2: CLASS AS THE BASIS OF ALL COMPUTATION
TOPIC 2: CLASS AS USER-DEFINED TYPE & OBJECT FACTORY

Syntax: ClassName objName = new ClassName();
- ClassName objName -> Reference variable declaration
- new               -> Dynamic Heap memory allocation keyword
- ClassName()       -> Invokes constructor to initialize object state

Why "Object Factory"?
Because a single Class definition produces unlimited independent objects (instances), just like one cookie cutter produces dozens of separate cookies.`;

export default function Topic2() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={2}
      categoryLabel="Class as Basis of All Computation"
      title="Class as a User-Defined Data Type & Object Factory (new Operator)"
      subtitle="See why Java treats every Class like your own custom data type — and how the `new` keyword turns blueprints into live Heap objects."
      signatureProto={"Book b1;              // Reference declaration (no object yet!)\nb1 = new Book();      // Heap object allocated + Constructor called"}
      returnDesc="Produces independent object instances `b1`, `b2` sharing methods while keeping separate field copies."
      scopeDesc="ICSE 2027 Unit 2: Syntax analysis of `new` + NullPointerException prevention"
      scenarioText="Suppose Java gives you `int` and `double`, but your Barrackpore library needs a `Book` type holding BOTH a `title` and a `price`. Writing `class Book` invents a brand-new composite data type `Book`, and `new Book()` acts as an Object Factory stamping out `b1`, `b2`, `b3`!"
      diagramTitle="3 Stages of Object Instantiation"
      diagramNodes={[
        { label: "1. Declaration", main: "Book b1;", sub: "Creates reference handle on Stack (initially unassigned / null)" },
        { label: "2. Instantiation", main: "new Book", sub: "Allocates contiguous Heap memory block for title & price" },
        { label: "3. Initialization", main: "Book()", sub: "Constructor sets default or supplied initial values" },
      ]}
      javaCode={javaCode}
      javaTitle="BookStoreFactory.java"
      highlightLines={[17, 18, 20, 21]}
      questions={questions}
      faqTitle="Topic 2 Mastery Check: `new` Operator & Object Factory"
      noteText={noteText}
      noteTitle="Unit 2 Topic 2 Revision Note: Class as User-Defined Type"
      noteDownloadName="001_002_topic2_object_factory.txt"
      teacherNote="Remember: `Book b1;` ONLY creates the remote control (reference). Calling `b1.show()` before `b1 = new Book()` throws NullPointerException because there is no TV on the Heap yet! — Sukanta Hui"
    />
  );
}
