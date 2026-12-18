// ============================================================================
// CJavaProgrammingPage.jsx — Dedicated SEO landing page for C & Java Programming
// ============================================================================
import React from "react";
import CoursePage from "./CoursePage";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "C & Java Programming with DSA — Barrackpore, Sodepore & Kolkata",
    description:
      "Hands-on C Programming and Core/Advanced Java training in Barrackpore (Pin 700122 & 700121) covering pointers, memory management, OOP, Collections, File Handling, and Data Structures & Algorithms for B.Tech, BCA, ICSE & ISC students.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Coder & AccoTax",
      url: "https://codernaccotax.co.in/",
      address: {
        "@type": "PostalAddress",
        streetAddress: "25(10/A) Shibtala Road, Nona Chandan Pukur",
        addressLocality: "Barrackpore",
        addressRegion: "West Bengal",
        postalCode: "700122",
        addressCountry: "IN",
      },
    },
    educationalLevel: "Beginner to Advanced",
    courseMode: ["Blended", "Onsite", "Online"],
    availableLanguage: ["English", "Bengali"],
    offers: { "@type": "Offer", priceCurrency: "INR", availability: "https://schema.org/InStock" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where can I learn C programming and Java near Barrackpore or Sodepore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Coder & AccoTax in Barrackpore (Pin 700122, serving Titagarh 700119, Sodepore 700110, Barasat, and Ichapore) provides 1-on-1 lab-driven classes for C Programming, Core Java, OOP, and DSA in both offline and online modes.",
        },
      },
      {
        "@type": "Question",
        name: "Does the Java course cover B.Tech, BCA, ICSE, and ISC board requirements?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Separate focused tracks align with B.Tech/BCA university syllabi, ICSE Class IX–X BlueJ, ISC Class XI–XII, CBSE IT 802, and software placement coding interviews.",
        },
      },
    ],
  },
];

export default function CJavaProgrammingPage() {
  return (
    <CoursePage
      title="C & Java Programming Institute in Barrackpore | Core Java, OOP & DSA | Coder & AccoTax"
      metaDescription="Master C Programming and Core/Advanced Java with DSA at Barrackpore's leading computer institute Coder & AccoTax (ISO 9001:2015). Learn pointers, OOP, multithreading & interview coding. Call +91-9432456083."
      metaKeywords="c programming course Barrackpore, java training institute near me, core java classes Sodepore, c and java coding institute 700122, java oop dsa coaching Kolkata, btech c java tuition Barasat, icse bluej java classes"
      canonical="https://codernaccotax.co.in/courses/c-java-programming"
      ogImage="https://codernaccotax.co.in/og-courses.png"
      schema={schema}
      heroIcon="☕"
      heroBadge="C & Java Programming"
      heroColor="from-sky-500 to-indigo-500"
      heroTitle={
        <>
          Master{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
            C &amp; Java Programming
          </span>{" "}
          &amp; Logic
          <br />
          <span className="text-2xl sm:text-3xl font-semibold text-slate-300">
            from Pointers to OOP &amp; DSA
          </span>
        </>
      }
      heroSubtitle="Build rock-solid programming logic in C and Java. Covers pointers, arrays, recursion, OOP principles, collections, exception handling, and DSA interview problems — available offline in Barrackpore (700122) & live online."
      highlights={[
        { icon: "💻", label: "Core Stack", value: "C + Java + DSA" },
        { icon: "✅", label: "Mode", value: "Offline + Online" },
        { icon: "🏅", label: "Certification", value: "ISO Certified" },
        { icon: "⭐", label: "Google Rating", value: "4.9 / 5" },
      ]}
      audience={[
        "B.Tech & BE (CSE, IT, ECE) semester students",
        "BCA, B.Sc Computer Science & MCA learners",
        "ICSE (Class IX–X) & ISC (Class XI–XII) students",
        "CBSE Class XII IT (802) & CS students",
        "Beginners building first coding foundation",
        "Job seekers preparing for campus placement rounds",
      ]}
      modules={[
        {
          title: "C Language & Memory Mastery",
          topics: [
            "Variables, data types, operators & bitwise logic",
            "Conditionals, loops & dry-run trace tables",
            "1D/2D arrays, strings & matrix algorithms",
            "Functions, recursion & stack frame tracing",
            "Pointers, structures, unions & file handling",
          ],
        },
        {
          title: "Core Java & JVM Internals",
          topics: [
            "JDK, JRE, JVM architecture & bytecode execution",
            "Scanner I/O, Math library & type casting",
            "Methods, pass-by-value & overloading",
            "Arrays, String, StringBuilder & wrapper classes",
            "BlueJ & VS Code / IntelliJ debugging",
          ],
        },
        {
          title: "Object-Oriented Programming & Collections",
          topics: [
            "Classes, constructors & access specifiers",
            "Encapsulation, inheritance & super keyword",
            "Polymorphism, abstract classes & interfaces",
            "Exception handling & multithreading basics",
            "Collections Framework (ArrayList, HashMap, HashSet)",
          ],
        },
        {
          title: "Data Structures & Placement Coding",
          topics: [
            "Time & space complexity (Big-O analysis)",
            "Searching, sorting & two-pointer patterns",
            "Linked lists, stacks, queues & recursion",
            "Binary Search Trees, AVL rotations & graphs",
            "LeetCode / campus coding test simulation",
          ],
        },
      ]}
      faqs={[
        {
          q: "Should beginners start with C Programming or Java?",
          a: "Starting with C teaches how memory, arrays, pointers, and loops really work under the hood, making Java and Python much easier afterward. School ICSE/CBSE students can also start directly with Java.",
        },
        {
          q: "Do students practice coding hands-on in class?",
          a: "Yes. Every session runs in our coding lab with live dry-runs, interactive DSA visualizers on this platform, and graded programming assignments.",
        },
        {
          q: "Is coaching available near Sodepore, Titagarh, Ichapore, and Barasat?",
          a: "Yes. Our Barrackpore campus (Pin 700122) is minutes from Barrackpore & Titagarh stations, serving Sodepore, Barasat, Ichapore, Shyamnagar, and Sreerampore, plus live online batches.",
        },
      ]}
      whatsappMessage="Hi Coder & AccoTax! I am interested in the C & Java Programming course. Please share syllabus, batch timings, and fees."
    />
  );
}
