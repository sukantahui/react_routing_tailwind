import React from "react";
import IcseTopicLayout from "../IcseTopicLayout";

const SLUG = "005_002_character-class-methods";

const javaCode = `// Character Classification + ASCII / Unicode Arithmetic in BlueJ (ICSE Board Standard)
import java.util.Scanner;

class CharacterAsciiAnalyzer {
    public static void main(String[] args) {
        String text = "ICSE 2027 Java!";
        int upper = 0, lower = 0, digits = 0, spaces = 0, special = 0;

        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            if (Character.isUpperCase(ch)) upper++;
            else if (Character.isLowerCase(ch)) lower++;
            else if (Character.isDigit(ch)) digits++;
            else if (Character.isWhitespace(ch)) spaces++;
            else special++;
        }

        // Toggle case manually using ASCII difference (32)
        char capA = 'A';
        char lowA = (char) (capA + 32); // 65 + 32 = 97 -> 'a'
        int asciiDiff = 'a' - 'A';      // Always 32

        System.out.println("Upper=" + upper + ", Lower=" + lower + ", Digits=" + digits + ", Spaces=" + spaces + ", Special=" + special);
        System.out.println("'A' + 32 = " + lowA + " | 'a' - 'A' = " + asciiDiff);
    }
}`;

const questions = [
  {
    id: 1,
    question: "What are the exact ASCII codes for `'A'`, `'a'`, and `'0'` in Java (frequently tested in Section A output questions)?",
    options: ["'A' = 65, 'a' = 97, '0' = 48", "'A' = 64, 'a' = 96, '0' = 0", "'A' = 97, 'a' = 65, '0' = 48", "'A' = 1, 'a' = 27, '0' = 48"],
    answer: "'A' = 65, 'a' = 97, '0' = 48",
    explanation: "'A'..'Z' = 65..90; 'a'..'z' = 97..122 (difference = 32); '0'..'9' = 48..57."
  },
  {
    id: 2,
    question: "Evaluate: `char ch = 'F'; int x = ch + 4; System.out.print((char)x + \" \" + x);`",
    options: ["J 74", "F4 70", "j 106", "Error"],
    answer: "J 74",
    explanation: "'F' is ASCII 70. `70 + 4 = 74`, and `(char) 74` is `'J'`!"
  },
  {
    id: 3,
    question: "What does `Character.isLetterOrDigit('@')` return?",
    options: ["false", "true", "0", "'@'"],
    answer: "false",
    explanation: "'@' is neither an alphabet letter nor a decimal digit, so it returns boolean `false`."
  }
];

const noteText = `ICSE CLASS X · CHARACTER CLASS & ASCII ARITHMETIC
TOPIC 8: COMPLETE CHARACTER CLASSIFICATION & ASCII RANGES

1. Exact ASCII Ranges (Memorize for Section A Output Tracing!):
   - Uppercase 'A' to 'Z' -> 65 to 90
   - Lowercase 'a' to 'z' -> 97 to 122  (Case gap = +32 / -32)
   - Digits    '0' to '9' -> 48 to 57
   - Space     ' '        -> 32

2. Character.is... Returns boolean | Character.to... Returns char:
   - isUpperCase(ch), isLowerCase(ch), isLetter(ch), isDigit(ch)
   - isLetterOrDigit(ch), isWhitespace(ch)
   - toUpperCase(ch), toLowerCase(ch) -> non-letters stay unchanged!`;

export default function Topic8() {
  return (
    <IcseTopicLayout
      moduleSlug={SLUG}
      topicIndex={8}
      categoryLabel="Character Handling & ASCII"
      title="Character Classification, ASCII Ranges (65/97/48) & Complete Frequency Counter"
      subtitle="Bridge `Character` class methods with Java ASCII arithmetic: predict Section A char-casting outputs (`(char)(ch + 32)`) and solve complete Section B character-counter programs cleanly."
      signatureProto={"'A'..'Z' = 65..90  |  'a'..'z' = 97..122  |  '0'..'9' = 48..57\nchar lower = (char) ('G' + 32); // 'g'"}
      returnDesc="`Character.is*()` returns `boolean`; `Character.to*()` returns `char`; char math auto-promotes to `int`."
      scopeDesc="ICSE 2027 Unit 5: Character Methods + Section A ASCII Output Tracing + Section B Counter Programs"
      scenarioText="Every `char` inside Java occupies 2 bytes (`0..65535` Unicode) whose first 128 values match ASCII! So writing `(char) ('A' + 2)` yields `'C'`, and `(int) '0'` yields `48` — NOT `0`!"
      comparisonRows={{
        title: "ICSE Character Methods Quick-Reference Return Type Guide",
        headers: ["Static Method Call", "Sample Input", "Return Type", "Output"],
        rows: [
          ["Character.isUpperCase('M')", "'M'", "boolean", "true"],
          ["Character.isLowerCase('m')", "'m'", "boolean", "true"],
          ["Character.isDigit('8')", "'8'", "boolean", "true"],
          ["Character.isLetterOrDigit('#')", "'#'", "boolean", "false"],
          ["Character.isWhitespace('\\t')", "'\\t'", "boolean", "true"],
          ["Character.toUpperCase('b')", "'b'", "char", "'B'"],
          ["Character.toLowerCase('5')", "'5'", "char", "'5' (unchanged!)"],
        ],
      }}
      javaCode={javaCode}
      javaTitle="CharacterAsciiAnalyzer.java"
      highlightLines={[11, 12, 13, 14, 20, 21]}
      questions={questions}
      faqTitle="Topic 8 Mastery Check: Character Methods & ASCII"
      noteText={noteText}
      noteTitle="Module 005_002 Topic 8: Character ASCII & Counter Programs"
      noteDownloadName="005_002_topic8_character_ascii.txt"
      teacherNote="Classic ICSE trick question: What does `Character.toUpperCase('9')` return? Many students guess error or '0'. Actually it safely returns `'9'` unchanged! Also remember: `'0' - 0` is 48, whereas `'5' - '0'` converts digit character `'5'` to integer `5`! — Sukanta Hui"
    />
  );
}
