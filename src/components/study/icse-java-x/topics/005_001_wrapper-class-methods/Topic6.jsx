import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "005_001_wrapper-class-methods";

const javaCode = `// CISCE Unit 5 Library Classes: Complete Wrapper Classes, Autoboxing & Unboxing
class AutoboxingUnboxingDemo {
    public static void main(String[] args) {
        int p = 42;

        // 1. AUTOBOXING: Automatic Primitive -> Wrapper Object
        Integer obj = p;
        Character chObj = 'A';
        Double dObj = 98.6;

        // 2. UNBOXING: Automatic Wrapper Object -> Primitive
        int unpacked = obj;
        int sum = obj + 8; // Unboxes obj to int, adds 8 -> 50

        // 3. Using Wrapper String Parsing + toString
        int parsed = Integer.parseInt("2027");
        double dec = Double.parseDouble("99.5");
        String text = Integer.toString(sum);

        System.out.println("Autoboxed: " + obj + ", " + chObj + ", " + dObj);
        System.out.println("Unboxed Sum: " + unpacked + " + 8 = " + text);
        System.out.println("Parsed Year + Score: " + parsed + ", " + dec);
    }
}`;

const questions = [
  {
    id: 1,
    question: "Which package automatically contains all 8 Java Wrapper Classes (`Integer`, `Character`, `Double`, etc.) without needing an `import` statement?",
    options: ["java.lang", "java.util", "java.io", "java.math"],
    answer: "java.lang",
    explanation: "`java.lang` is imported implicitly in every Java program — that's why `Integer`, `Double`, `Character`, `String`, and `Math` work directly."
  },
  {
    id: 2,
    question: "What is Autoboxing vs Unboxing in the ICSE Class X 2027 syllabus?",
    options: [
      "Autoboxing converts primitive -> wrapper object automatically (`Integer x = 5;`); Unboxing converts wrapper object -> primitive (`int a = x;`)",
      "Autoboxing removes classes from RAM; Unboxing installs BlueJ",
      "Both convert Strings into chars",
      "Autoboxing converts `int` to `String`"
    ],
    answer: "Autoboxing converts primitive -> wrapper object automatically (`Integer x = 5;`); Unboxing converts wrapper object -> primitive (`int a = x;`)",
    explanation: "Think of putting a gift inside a Wrapper box (Autoboxing) and taking the gift back out (Unboxing)."
  },
  {
    id: 3,
    question: "Name the exact Wrapper Classes for primitives `int` and `char` (the ONLY two whose full names change!).",
    options: ["Integer and Character", "Int and Char", "Number and String", "Byte and Short"],
    answer: "Integer and Character",
    explanation: "`byte -> Byte`, `short -> Short`, `long -> Long`, `float -> Float`, `double -> Double`, `boolean -> Boolean` keep the same spelling capitalized; ONLY `int -> Integer` and `char -> Character` expand!"
  }
];

const noteText = `ICSE CLASS X · UNIT 5: LIBRARY CLASSES
TOPIC 6: ALL 8 WRAPPER CLASSES, AUTOBOXING & UNBOXING

1. Need for Wrapper Classes:
   - Convert primitive types into full Java Objects (and vice versa).
   - Provide utility conversion/testing methods like Integer.parseInt(), Character.isDigit().

2. All 8 Primitive <-> Wrapper Pairs (java.lang package):
   byte    -> Byte       | float   -> Float
   short   -> Short      | double  -> Double
   int     -> Integer    | char    -> Character
   long    -> Long       | boolean -> Boolean

3. Autoboxing & Unboxing:
   - Autoboxing: Integer obj = 25;   (Primitive wrapped into Object automatically)
   - Unboxing:   int num = obj;      (Object unwrapped back into primitive automatically)`;

export default function Topic6() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={6}
      categoryLabel="Wrapper & Library Classes"
      title="Autoboxing, Unboxing & Complete 8 Wrapper Classes (`java.lang`)"
      subtitle="Explicitly prescribed in CISCE Unit 5: understand why Java wraps all 8 primitives into `java.lang` Objects, and how Autoboxing & Unboxing convert them seamlessly."
      signatureProto={"Integer box = 42;   // Autoboxing (int -> Integer)\nint raw = box;      // Unboxing   (Integer -> int)"}
      returnDesc="Bridges primitive performance with object-based APIs inside `java.lang`."
      scopeDesc="ICSE 2027 Unit 5: Mandatory Definitions, All 8 Wrapper Names & Conversion Snippets"
      scenarioText="Imagine mailing cash (`primitive int`) safely by slipping it into a sealed envelope (`Wrapper Object`). Putting cash inside is **Autoboxing**; taking cash out at the shop is **Unboxing**! And remember: ONLY `int -> Integer` and `char -> Character` change spellings!"
      comparisonRows={{
        title: "Complete CISCE Reference Table: All 8 Primitives & Wrapper Classes",
        headers: ["Primitive Type", "Wrapper Class (`java.lang`)", "Example Parsing / Method"],
        rows: [
          ["byte / short", "Byte / Short", "Byte.parseByte(\"12\"), Short.parseShort(\"100\")"],
          ["int", "Integer", "Integer.parseInt(\"42\"), Integer.toString(42)"],
          ["long", "Long", "Long.parseLong(\"9999999999\")"],
          ["float / double", "Float / Double", "Double.parseDouble(\"98.6\")"],
          ["char", "Character", "Character.isDigit(ch), Character.toUpperCase(ch)"],
          ["boolean", "Boolean", "Boolean.parseBoolean(\"true\")"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="AutoboxingUnboxingDemo.java"
      highlightLines={[7, 8, 12, 13, 16]}
      questions={questions}
      faqTitle="Topic 6 Mastery Check: Autoboxing, Unboxing & Wrappers"
      noteText={noteText}
      noteTitle="Module 005_001 Topic 6: Autoboxing, Unboxing & All 8 Wrappers"
      noteDownloadName="005_001_topic6_autoboxing_unboxing.txt"
      teacherNote="Section A classic trap: Which package contains `Character` and `Integer`? Answer `java.lang` — NOT `java.util`! And NEVER confuse `Character.toUpperCase(ch)` (returns `char`) with `String.toUpperCase()` (returns `String`)! — Sukanta Hui"
    />
  );
}
