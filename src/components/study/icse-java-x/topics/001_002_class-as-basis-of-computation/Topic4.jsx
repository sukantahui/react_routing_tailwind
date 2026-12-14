import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "001_002_class-as-basis-of-computation";

const javaCode = `// Classic ICSE 15-Mark Section B Pattern: ElectricBill Class
import java.util.Scanner;

class ElectricBill {
    String n;
    int units;
    double bill;

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter customer name: ");
        n = sc.nextLine();
        System.out.print("Enter units consumed: ");
        units = sc.nextInt();
    }

    void calculate() {
        if (units <= 100) {
            bill = units * 2.0;
        } else if (units <= 300) {
            bill = (100 * 2.0) + (units - 100) * 3.0;
        } else {
            bill = (100 * 2.0) + (200 * 3.0) + (units - 300) * 5.0;
            bill = bill + (0.025 * bill); // 2.5% surcharge above 300 units
        }
    }

    void print() {
        System.out.println("Name of the customer : " + n);
        System.out.println("Number of units      : " + units);
        System.out.println("Bill amount (Rs.)    : " + bill);
    }

    public static void main(String[] args) {
        ElectricBill obj = new ElectricBill();
        obj.accept();
        obj.calculate();
        obj.print();
    }
}
/* MANDATORY ICSE VARIABLE DESCRIPTION TABLE (VDT):
 * Variable | Data Type | Purpose
 * n        | String    | Stores customer name
 * units    | int       | Stores electricity units consumed
 * bill     | double    | Stores calculated total payable bill
 * sc       | Scanner   | Reads keyboard input from System.in
 * obj      | ElectricBill | Object instance created inside main()
 */`;

const questions = [
  {
    id: 1,
    question: "In CISCE Section B slab billing programs (`ElectricBill`, `ParkingLot`, `Library`), why do we compute `(100 * 2.0) + (units - 100) * 3.0` instead of `units * 3.0`?",
    options: [
      "Because ICSE slab tariffs apply incrementally: only units AFTER the first 100 are billed at the higher Rs. 3.0 rate",
      "Because Java refuses multiplying `units * 3.0`",
      "Because the first 100 units are always free",
      "To produce integer division"
    ],
    answer: "Because ICSE slab tariffs apply incrementally: only units AFTER the first 100 are billed at the higher Rs. 3.0 rate",
    explanation: "Slab billing charges Rs. 2.0 for the first 100 units (Rs. 200), Rs. 3.0 for the next 200 units (101–300), and Rs. 5.0 only for units beyond 300."
  },
  {
    id: 2,
    question: "Why should you ALWAYS write a Variable Description Table (VDT) at the end of a Section B class program?",
    options: [
      "CISCE board marking schemes reserve 2–3 marks per program specifically for variable documentation / mnemonic names & VDT",
      "Java compiler requires VDT comments to run",
      "BlueJ auto-deletes classes without VDT",
      "It speeds up CPU execution"
    ],
    answer: "CISCE board marking schemes reserve 2–3 marks per program specifically for variable documentation / mnemonic names & VDT",
    explanation: "Always list Variable Name, Data Type, and Purpose cleanly right below your Section B program."
  },
  {
    id: 3,
    question: "When an ICSE question asks you to define class `RailwayTicket` with `main()` creating an object and calling `accept()`, `update()`, `display()`, must you follow those EXACT method names?",
    options: [
      "Yes! Examiners deduct marks if prescribed class name, field types, or method names are altered",
      "No, you can rename all methods freely",
      "Only main() name matters",
      "You should delete instance variables"
    ],
    answer: "Yes! Examiners deduct marks if prescribed class name, field types, or method names are altered",
    explanation: "Always follow the exact class name, member names, data types, and method signatures stated in the question."
  }
];

const noteText = `ICSE CLASS X · UNIT 2: CLASS AS THE BASIS OF ALL COMPUTATION
TOPIC 4: BOARD SECTION B CLASS DESIGN CHECKLIST (15 MARKS)

1. Match exact Class Name, Instance Variables, and Member Methods given in the paper.
2. Separate responsibilities cleanly:
   - void accept() / input()  -> Read values using Scanner
   - void calculate() / update() -> Incremental slab math / commission / discount
   - void print() / display() -> Formatted output with labels
   - public static void main(String[] args) -> Create object & invoke methods in order
3. Write Variable Description Table (Variable | Type | Description) cleanly!`;

export default function Topic4() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={4}
      categoryLabel="Class as Basis of All Computation"
      title="CISCE Section B Class Design Programs (ElectricBill, ShowRoom & VDT)"
      subtitle="Step-by-step blueprint for solving ICSE Computer Applications' guaranteed 15-mark class-specification program cleanly with slab logic and Variable Description Table."
      signatureProto={"class <SpecifiedName> {\n  // exact data members\n  void accept() { ... }\n  void calculate() { ... }\n  void display() { ... }\n  public static void main(String[] args) { ... }\n}"}
      returnDesc="Guaranteed 15/15 blueprint combining OOP encapsulation, Scanner input, slab `if-else`, and VDT."
      scopeDesc="ICSE 2027 Section B Question 3/4 Standard (15 Marks)"
      scenarioText="Almost every single ICSE Computer Applications Board Paper contains a 15-mark question specifying a class like ElectricBill, ShowRoom, BookFair, or RailwayTicket with exact member names, slab calculations, and a `main()` driver. Mastering this exact template secures 15 marks effortlessly!"
      javaCode={javaCode}
      javaTitle="ElectricBillBoardDemo.java"
      highlightLines={[4, 9, 17, 23, 33, 34, 35, 36]}
      questions={questions}
      faqTitle="Topic 4 Mastery Check: Section B Class Design"
      noteText={noteText}
      noteTitle="Unit 2 Topic 4 Revision Note: Section B Class Design"
      noteDownloadName="001_002_topic4_section_b_class_design.txt"
      teacherNote="Watch the surcharge line in `ElectricBill`: `bill = bill + (0.025 * bill);` applies ONLY when `units > 300`! Beginners often add the 2.5% surcharge outside the `else` block, breaking test cases under 300 units. — Sukanta Hui"
    />
  );
}
