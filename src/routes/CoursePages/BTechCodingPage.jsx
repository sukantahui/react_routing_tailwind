// ============================================================================
// BTechCodingPage.jsx — Dedicated SEO page for B.Tech (CSE / IT) Coding & Mentoring
// ============================================================================
import React from "react";
import CoursePage from "./CoursePage";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "B.Tech (CSE / IT) Coding, DSA, DBMS & Project Mentoring — Barrackpore",
    description:
      "Specialized B.Tech Computer Science & Engineering (CSE / IT / ECE) coding coaching at Coder & AccoTax (Barrackpore 700122) covering C, C++, Java, Python, Data Structures & Algorithms, MySQL DBMS, OS/CN & Final Year Capstone Projects.",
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
    educationalLevel: "Undergraduate Engineering (B.Tech / BCA / MCA)",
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
        name: "Which computer subjects are covered in B.Tech coding tuition at Coder & AccoTax?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We mentor B.Tech students across C Programming, Core/Advanced Java, Python, Data Structures & Algorithms (DSA), MySQL & DBMS, Computer Organization, Operating Systems, Networking, and React/Node Full Stack Final Year Projects.",
        },
      },
    ],
  },
];

export default function BTechCodingPage() {
  return (
    <CoursePage
      title="B.Tech CSE / IT Coding Classes in Barrackpore | C, Java, DSA, MySQL & Projects | Coder & AccoTax"
      metaDescription="Excel in B.Tech (CSE / IT / ECE) semester exams & technical placements at Coder & AccoTax (Barrackpore 700122). Master C, Java, Python, DSA, MySQL DBMS, Computer Architecture & Final Year Projects. Call +91-9432456083."
      metaKeywords="btech coaching Barrackpore, btech coding classes Kolkata, engineering cs tuition Sodepore, makaut cse tuition 700122, btech dsa dbms java classes Barasat, btech final year project mentorship"
      canonical="https://codernaccotax.co.in/courses/btech-coding"
      ogImage="https://codernaccotax.co.in/og-courses.png"
      schema={schema}
      heroIcon="🎓"
      heroBadge="B.Tech (CSE / IT) Mentoring"
      heroColor="from-purple-500 to-sky-500"
      heroTitle={
        <>
          Complete{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400">
            B.Tech CSE / IT Coding
          </span>
          <br />
          <span className="text-2xl sm:text-3xl font-semibold text-slate-300">
            Semester Mastery, DSA &amp; Placement Prep
          </span>
        </>
      }
      heroSubtitle="From 1st-year C & OOP fundamentals to Data Structures, DBMS/MySQL, Operating Systems, GATE foundations, and production React/Java/Python final-year projects — guided 1-on-1."
      highlights={[
        { icon: "🚀", label: "Engineering Core", value: "C, Java, DSA, SQL" },
        { icon: "✅", label: "Mode", value: "Offline + Online" },
        { icon: "🏅", label: "Certification", value: "Project + ISO Cert" },
        { icon: "⭐", label: "Google Rating", value: "4.9 / 5" },
      ]}
      audience={[
        "MAKAUT & University B.Tech (1st to 4th Year) students",
        "Diploma, BCA & MCA engineering aspirants",
        "Students preparing for TCS, Cognizant, Infosys & product interviews",
        "GATE CSE aspirants strengthening core algorithms & architecture",
      ]}
      modules={[
        {
          title: "Semester Coding Foundation (C, Java & Python)",
          topics: [
            "Pointers, structures & dynamic memory in C",
            "Object-Oriented Programming in Java",
            "Python scripting, file I/O & problem solving",
            "University lab practical files & viva readiness",
          ],
        },
        {
          title: "Data Structures & Algorithms (DSA)",
          topics: [
            "Linked lists, stacks, queues & expression evaluation",
            "Trees (BST, AVL rotations, Heaps) & visual tracing",
            "Graphs (BFS, DFS, shortest paths) & Hashing",
            "Sorting algorithms, recursion & dynamic programming",
          ],
        },
        {
          title: "Core CS Theory & MySQL DBMS",
          topics: [
            "ER diagrams, normalization, SQL joins & transactions",
            "Computer Organization, COA, UNIX & OS fundamentals",
            "Computer Networks & Cyber Security basics",
            "GATE CSE topic practice & Big-O complexity proofs",
          ],
        },
        {
          title: "Final Year Projects & Campus Placement",
          topics: [
            "Full Stack Web Apps (React, Node.js, Express, MySQL)",
            "Java / Python ML / Data Analytics capstone projects",
            "GitHub portfolio, resume review & mock coding interviews",
          ],
        },
      ]}
      faqs={[
        {
          q: "Do you cover MAKAUT & autonomous university semester syllabi?",
          a: "Yes. Batches are structured for MAKAUT, CU, WBSU, and private engineering colleges in Kolkata & North 24 Parganas, blending university exam rigor with practical industry coding.",
        },
        {
          q: "Can B.Tech students join for Final Year Project mentorship?",
          a: "Yes. Students build original full-stack, Java, MySQL, or Python Data Analysis applications from architecture design through documentation and viva prep.",
        },
      ]}
      whatsappMessage="Hi Coder & AccoTax! I am a B.Tech student interested in coding, DSA, DBMS & semester coaching. Please share batch details."
    />
  );
}
