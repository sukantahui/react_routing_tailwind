import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "001_002_class-as-basis-of-computation";

const javaCode = `// BlueJ Example: Object Encapsulating State (Fields) & Behaviour (Methods)
class Student {
    // State (Instance Variables)
    String name;
    int rollNo;
    double marks;

    // Behaviour (Member Methods)
    void input(String n, int r, double m) {
        name = n;
        rollNo = r;
        marks = m;
    }

    void display() {
        System.out.println("Name: " + name + ", Roll: " + rollNo + ", Marks: " + marks);
    }

    public static void main(String[] args) {
        Student s1 = new Student(); // Object instantiation
        s1.input("Swadeep", 12, 94.5);
        s1.display();
    }
}`;

const questions = [
  {
    id: 1,
    question: "How does an object encapsulate state and behaviour in Java?",
    options: [
      "State is stored in instance variables (data members) and behaviour is defined in member methods bound inside one class",
      "State is stored in loops and behaviour is stored in import statements",
      "Objects contain only methods and never store variables",
      "Classes store primitive ints outside RAM"
    ],
    answer: "State is stored in instance variables (data members) and behaviour is defined in member methods bound inside one class",
    explanation: "In CISCE ICSE Class X theory, variables hold an object's attributes (state) and methods express what the object can do (behaviour)."
  },
  {
    id: 2,
    question: "Give two real-world examples of an object's State vs Behaviour.",
    options: [
      "Car: State = color, speed, fuel; Behaviour = accelerate(), brake()",
      "Car: State = accelerate(); Behaviour = color",
      "BankAccount: State = deposit(); Behaviour = balance",
      "Only primitives have state"
    ],
    answer: "Car: State = color, speed, fuel; Behaviour = accelerate(), brake()",
    explanation: "Nouns/properties represent State, while verbs/actions represent Behaviour."
  },
  {
    id: 3,
    question: "Which operator is used to access an object's member variables or call its methods?",
    options: ["Dot operator (.)", "Arrow operator (->)", "Colon (:)", "Scope operator (::)"],
    answer: "Dot operator (.)",
    explanation: "Java accesses instance members using dot notation, e.g., s1.display() or obj.marks."
  },
  {
    id: 4,
    question: "Which keyword allocates heap memory for a new object in Java?",
    options: ["new", "malloc", "class", "void"],
    answer: "new",
    explanation: "new instantiates a class on the Heap and invokes its constructor."
  },
  {
    id: 5,
    question: "In BlueJ / ICSE, why is a Class called an Object Factory?",
    options: [
      "Because once a class blueprint is defined, multiple distinct objects (instances) can be produced from it using new",
      "Because it manufactures hardware chips",
      "Because every class must have exactly one object",
      "Because classes run without compilation"
    ],
    answer: "Because once a class blueprint is defined, multiple distinct objects (instances) can be produced from it using new",
    explanation: "A single Student class blueprint can create s1, s2, s3... each with its own copy of instance variables."
  }
];

const noteText = `ICSE CLASS X · UNIT 2: CLASS AS THE BASIS OF ALL COMPUTATION
TOPIC 0: OBJECT ENCAPSULATING STATE AND BEHAVIOUR

1. Definition of a Class:
   A Class is a user-defined blueprint or template that groups data members (variables) and member methods operating on that data into a single logical unit.

2. Definition of an Object:
   An Object is a unique identifiable entity (instance of a class) having specific Characteristics (State) and Behaviour.
   - State     -> Represented by Instance Variables (e.g., name, balance, speed)
   - Behaviour -> Represented by Member Methods (e.g., input(), calculate(), display())

3. Real-Life Examples (CISCE Board Favourite Short Answers):
   - BankAccount -> State: accNo, holderName, balance | Behaviour: deposit(), withdraw()
   - Book        -> State: title, author, price       | Behaviour: issue(), returnBook()`;

export default function Topic0() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={0}
      categoryLabel="Class as Basis of All Computation"
      title="Object Encapsulating State and Behaviour (Blueprint & Instance)"
      subtitle="Transition from procedural scripts to true Object-Oriented Programming: learn how every Java object wraps its attributes (State) and actions (Behaviour) inside a Class blueprint."
      signatureProto={"class ClassName {\n  // State (Instance variables)\n  // Behaviour (Member methods)\n}"}
      returnDesc="Creates an independent Heap instance via `ClassName obj = new ClassName();`"
      scopeDesc="ICSE 2027 Unit 2: Section A definitions + real-world Object/State/Behaviour questions"
      scenarioText="Think of a Bicycle blueprint at an engineering workshop. The blueprint itself cannot be ridden, but using it you build bicycles b1 and b2. Each bicycle has its own color & gear state (instance fields) and actions like pedal() or brake() (methods)."
      conceptCards={[
        { heading: "1. Class = Blueprint", body: "Defines what fields and methods every object of that type will possess. Occupies zero object-instance heap space until `new` runs." },
        { heading: "2. State = Attributes", body: "Instance variables such as `balance`, `rollNo`, `speed`. Each object maintains its own private copy." },
        { heading: "3. Behaviour = Methods", body: "Member functions such as `calculate()`, `deposit()`, `display()` that inspect or update the object's state." },
      ]}
      diagramTitle="Blueprint vs Heap Object Instances"
      diagramNodes={[
        { label: "Class Blueprint", main: "class Student", sub: "Fields: name, rollNo, marks | Methods: input(), display()" },
        { label: "Heap Object s1", main: "Student s1 = new Student()", sub: 'name = "Swadeep", rollNo = 12, marks = 94.5' },
        { label: "Heap Object s2", main: "Student s2 = new Student()", sub: 'name = "Tuhina", rollNo = 18, marks = 97.0' },
      ]}
      javaCode={javaCode}
      javaTitle="StudentStateBehaviourDemo.java"
      highlightLines={[2, 3, 20, 21, 22]}
      questions={questions}
      faqTitle="Topic 0 Mastery Check: State, Behaviour & Objects"
      noteText={noteText}
      noteTitle="Unit 2 Topic 0 Revision Note: State & Behaviour"
      noteDownloadName="001_002_topic0_state_behaviour.txt"
      teacherNote="In ICSE Section A, 2-mark questions often ask: 'Give two differences between Class and Object' or 'Identify State and Behaviour for an object like Television/BankAccount'. Always mention 'Class is a logical blueprint / Object Factory; Object is a real physical instance in Heap memory'! — Sukanta Hui"
    />
  );
}
