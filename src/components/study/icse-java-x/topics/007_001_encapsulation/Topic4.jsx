import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "007_001_encapsulation";

const javaCode = `// CISCE Unit 6 Encapsulation: Access Specifiers (private, default, protected, public)
class BankAccount {
    private double balance = 5000.0; // Strictly private: hidden from outside classes
    String branchName = "Barrackpore"; // Default (package-private)
    protected int branchCode = 7001;   // Visible in same package + subclasses
    public String bank = "CNAT Bank";  // Accessible everywhere

    public double getBalance() {
        return balance; // Controlled read via public getter
    }

    public void deposit(double amt) {
        if (amt > 0) balance += amt; // Validation protects private state!
    }
}`;

const questions = [
  {
    id: 1,
    question: "Which access specifier restricts a data member so it can be accessed ONLY inside the same class where it is declared?",
    options: ["private", "default (no keyword)", "protected", "public"],
    answer: "private",
    explanation: "`private` enforces strict data hiding; external classes must interact via `public` getters/setters."
  },
  {
    id: 2,
    question: "When NO access modifier keyword (`public`, `private`, or `protected`) is written before a field or method in Java, what is its visibility?",
    options: ["Default (Package-Private — accessible anywhere inside the same package)", "Public everywhere", "Private to the class only", "Protected across all packages"],
    answer: "Default (Package-Private — accessible anywhere inside the same package)",
    explanation: "Package access (`default`) grants visibility to other classes inside the same package, unlike `private`."
  },
  {
    id: 3,
    question: "How does `protected` visibility differ from `default` visibility?",
    options: [
      "`protected` is ALSO accessible to subclasses residing in OTHER packages (unlike default)",
      "`protected` hides members from the class itself",
      "`protected` is identical to `private`",
      "`protected` cannot be applied to methods"
    ],
    answer: "`protected` is ALSO accessible to subclasses residing in OTHER packages (unlike default)",
    explanation: "`protected` combines package visibility + subclass inheritance visibility across packages."
  }
];

const noteText = `ICSE CLASS X · UNIT 6: ENCAPSULATION
TOPIC 4: ACCESS SPECIFIERS MATRIX (CISCE SYLLABUS)

Specifier  | Same Class | Same Package | Subclass (Other Pkg) | World (Other Pkg)
-----------|------------|--------------|----------------------|------------------
private    | YES        | NO           | NO                   | NO
default    | YES        | YES          | NO                   | NO
protected  | YES        | YES          | YES                  | NO
public     | YES        | YES          | YES                  | YES`;

export default function Topic4() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={4}
      categoryLabel="Encapsulation & Access Control"
      title="Access Specifiers Matrix (`private`, `default`, `protected`, `public`)"
      subtitle="Master Java's four access visibility levels explicitly prescribed by CISCE Unit 6: choose the exact modifier to protect data while supporting package reuse and inheritance."
      signatureProto={"private   // Class only\n(none)    // Same package (default)\nprotected // Same package + subclasses\npublic    // Everywhere"}
      returnDesc="Access modifiers enforce Data Hiding at compile time across classes and packages."
      scopeDesc="ICSE 2027 Unit 6: Section A Visibility Tables & Difference Questions"
      scenarioText="Compare a house: `private` is your personal diary inside a locked drawer (only you); `default` is the living room TV (same family/package); `protected` is heirloom jewelry shared with children even in another city (subclasses); `public` is the front signboard visible to the entire street!"
      comparisonRows={{
        title: "CISCE Visibility Table: private vs default vs protected vs public",
        headers: ["Access Modifier", "Same Class", "Same Package", "Subclass (Other Pkg)", "Outside World"],
        rows: [
          ["private", "Yes", "No", "No", "No"],
          ["default (no keyword)", "Yes", "Yes", "No", "No"],
          ["protected", "Yes", "Yes", "Yes", "No"],
          ["public", "Yes", "Yes", "Yes", "Yes"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="AccessSpecifiersDemo.java"
      highlightLines={[3, 4, 5, 6, 8, 12]}
      questions={questions}
      faqTitle="Topic 4 Mastery Check: Access Specifiers"
      noteText={noteText}
      noteTitle="Module 007_001 Topic 4: Access Specifiers Matrix"
      noteDownloadName="007_001_topic4_access_specifiers.txt"
      teacherNote="Remember: when an ICSE question asks 'Name the default access specifier when none is mentioned', write `default` (or friendly/package access) — do NOT confuse `protected` with `default`! — Sukanta Hui"
    />
  );
}
