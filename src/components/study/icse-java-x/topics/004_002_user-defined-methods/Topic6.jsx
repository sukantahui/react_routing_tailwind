import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "004_002_user-defined-methods";

const javaCode = `// Classic ICSE Section B Method Overloading Program (Polymorphism)
class VolumeOverload {
    // 1. Cube volume
    double volume(double s) {
        return s * s * s;
    }

    // 2. Sphere volume
    double volume(double r, boolean isSphere) {
        return (4.0 / 3.0) * 3.14 * r * r * r;
    }

    // 3. Cuboid volume
    double volume(double l, double b, double h) {
        return l * b * h;
    }

    public static void main(String[] args) {
        VolumeOverload ob = new VolumeOverload();
        System.out.println("Cube   : " + ob.volume(5.0));
        System.out.println("Sphere : " + ob.volume(3.0, true));
        System.out.println("Cuboid : " + ob.volume(4.0, 5.0, 6.0));
    }
}`;

const questions = [
  {
    id: 1,
    question: "Which rule strictly determines whether two overloaded methods are valid in Java?",
    options: [
      "They must share the SAME name and DIFFER in number, type, or sequence of parameters (Method Signature)",
      "They must differ ONLY in their return type",
      "They must have different method names",
      "Only constructors can be overloaded"
    ],
    answer: "They must share the SAME name and DIFFER in number, type, or sequence of parameters (Method Signature)",
    explanation: "Return type alone is NOT part of the method signature; parameters must differ."
  },
  {
    id: 2,
    question: "Method Overloading implements which pillar of Object-Oriented Programming?",
    options: ["Compile-Time Polymorphism", "Encapsulation", "Inheritance", "Garbage Collection"],
    answer: "Compile-Time Polymorphism",
    explanation: "The Java compiler binds the exact method version at compile time based on arguments passed (Static/Compile-time Polymorphism)."
  },
  {
    id: 3,
    question: "Given `void calc(int a, double b)` and `void calc(double a, int b)`, calling `calc(5, 2.5)` calls:",
    options: ["First method `calc(int, double)`", "Second method `calc(double, int)`", "Compile error always", "Both methods"],
    answer: "First method `calc(int, double)`",
    explanation: "5 is int and 2.5 is double, matching `(int, double)` directly!"
  }
];

const noteText = `ICSE CLASS X · USER-DEFINED METHODS
TOPIC 6: METHOD OVERLOADING (POLYMORPHISM)

Definition: Creating multiple methods inside the SAME class with the SAME name but DIFFERENT parameter lists (number, data type, or order of parameters).

Key ICSE Exam Rules:
1. Return type alone CANNOT overload methods -> int f(int x) vs double f(int x) causes Compile Error!
2. Implements Compile-Time Polymorphism.
3. Guaranteed Section B Question: Design a class to overload check(), display(), or area() with 3 forms.`;

export default function Topic6() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={6}
      categoryLabel="User Defined Methods"
      title="Method Overloading (Compile-Time Polymorphism & Signature Rules)"
      subtitle="Master one of ICSE Computer Applications' highest-scoring topics: writing multiple methods with the same name but distinct parameter signatures."
      signatureProto={"void display()                     // Form 1: no args\nvoid display(int n)                // Form 2: 1 int arg\nvoid display(int a, char ch)       // Form 3: 2 args"}
      returnDesc="Compiler resolves the exact matching signature automatically (Static Binding)."
      scopeDesc="ICSE 2027 Unit 3: Mandatory Polymorphism Theory + 15-Mark Section B Overloading Program"
      scenarioText="Notice how `(4.0 / 3.0)` uses `.0` in Sphere volume! Writing `4 / 3` in Java yields integer `1` instead of `1.333...`, a classic ICSE overloading trap that costs marks in Volume/Series Section B programs."
      javaCode={javaCode}
      javaTitle="VolumeOverload.java"
      highlightLines={[4, 9, 14, 20, 21, 22]}
      questions={questions}
      faqTitle="Topic 6 Mastery Check: Method Overloading"
      noteText={noteText}
      noteTitle="Module 004_002 Topic 6: Method Overloading"
      noteDownloadName="004_002_topic6_method_overloading.txt"
      teacherNote="Warning on Section B overloading questions like `void polygon(int n, char ch)` and `void polygon(int x, int y)`: NEVER confuse parameter names! `void f(int a)` and `void f(int b)` have the SAME signature and fail to compile! — Sukanta Hui"
    />
  );
}
