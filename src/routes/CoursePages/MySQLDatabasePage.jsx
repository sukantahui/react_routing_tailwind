// ============================================================================
// MySQLDatabasePage.jsx — Dedicated SEO landing page for MySQL & RDBMS
// ============================================================================
import React from "react";
import CoursePage from "./CoursePage";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "MySQL Database & SQL Query Mastery — Barrackpore, Kolkata",
    description:
      "Practical MySQL and Relational Database (RDBMS) training in Barrackpore covering database design, ER diagrams, normalization, DDL/DML queries, GROUP BY, multi-table JOINs, and backend integration.",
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
        name: "What skills are taught in the MySQL Database course at Coder & AccoTax?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The MySQL course covers relational modeling, Primary & Foreign Keys, Normalization (1NF–BCNF), DDL/DML commands, WHERE/LIKE/BETWEEN filtering, Aggregate Functions, GROUP BY/HAVING, Subqueries, Multi-Table JOINs, Views, and Python/Java connectivity.",
        },
      },
    ],
  },
];

export default function MySQLDatabasePage() {
  return (
    <CoursePage
      title="MySQL & RDBMS Training Institute in Barrackpore | SQL Queries & Joins | Coder & AccoTax"
      metaDescription="Learn MySQL & Relational Database Management practically at Coder & AccoTax Barrackpore (700122). Covers SQL DDL/DML, Keys, Joins, Group By, Normalization, B.Tech DBMS, CBSE CS/IT & Backend Projects. Call +91-9432456083."
      metaKeywords="mysql course near me, sql training Barrackpore, rdbms coaching Sodepore, database management system course Kolkata, mysql joins course 700122, cbse sql coaching, btech dbms mysql classes"
      canonical="https://codernaccotax.co.in/courses/mysql-database"
      ogImage="https://codernaccotax.co.in/og-courses.png"
      schema={schema}
      heroIcon="🗄️"
      heroBadge="MySQL & RDBMS"
      heroColor="from-cyan-500 to-blue-600"
      heroTitle={
        <>
          Practical{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
            MySQL &amp; SQL Queries
          </span>{" "}
          Mastery
          <br />
          <span className="text-2xl sm:text-3xl font-semibold text-slate-300">
            from Schema Design to Complex Joins
          </span>
        </>
      }
      heroSubtitle="Master relational databases for Software Development, Data Analysis, B.Tech DBMS exams, and CBSE Class XII Computer Science (083) & IT (802) with live query labs."
      highlights={[
        { icon: "⚡", label: "Core Focus", value: "MySQL 8 + SQL" },
        { icon: "✅", label: "Mode", value: "Offline + Online" },
        { icon: "🏅", label: "Certification", value: "ISO Certified" },
        { icon: "⭐", label: "Google Rating", value: "4.9 / 5" },
      ]}
      audience={[
        "B.Tech, BCA & MCA students studying DBMS",
        "Aspiring Data Analysts & MIS executives",
        "Full Stack Web & Java/Python backend developers",
        "CBSE Class XII CS (083) & IT (802) board candidates",
        "Software job seekers preparing SQL interviews",
      ]}
      modules={[
        {
          title: "Relational Model & Schema Design",
          topics: [
            "Tables, tuples, attributes, degree & cardinality",
            "Primary Key, Candidate Key, Alternate & Foreign Keys",
            "Referential integrity & ON DELETE CASCADE",
            "Normalization (1NF, 2NF, 3NF) & ER modeling",
          ],
        },
        {
          title: "MySQL DDL, DML & Filtering",
          topics: [
            "CREATE DATABASE, CREATE TABLE, ALTER & DROP",
            "Constraints: NOT NULL, UNIQUE, DEFAULT, CHECK",
            "INSERT, UPDATE, DELETE vs TRUNCATE",
            "WHERE, BETWEEN, IN, IS NULL, LIKE wildcards & ORDER BY",
          ],
        },
        {
          title: "Aggregates, Grouping & Multi-Table Joins",
          topics: [
            "SUM, AVG, MIN, MAX, COUNT(*) vs COUNT(col)",
            "GROUP BY buckets & HAVING aggregate filters",
            "Equi-Joins, INNER JOIN, LEFT/RIGHT JOIN & Self Joins",
            "Nested subqueries & practical analytics queries",
          ],
        },
        {
          title: "Application Integration & Real Projects",
          topics: [
            "Connecting MySQL with Java (JDBC) & Python",
            "Hospital, Library, Payroll & Retail database schemas",
            "Solved CBSE & B.Tech board query case studies",
          ],
        },
      ]}
      faqs={[
        {
          q: "Is MySQL taught with live database execution or only theory?",
          a: "100% hands-on! Students install/run MySQL Workbench & Server, design multi-table schemas, populate sample datasets, and execute real analytical SQL queries.",
        },
        {
          q: "Does this cover CBSE Class XII IT (802) & CS (083) SQL questions?",
          a: "Yes. Every DDL/DML question pattern, output trace, degree/cardinality problem, and 4–6 mark multi-table join query is covered thoroughly.",
        },
      ]}
      whatsappMessage="Hi Coder & AccoTax! I am interested in the MySQL & RDBMS course. Please share batch details and fees."
    />
  );
}
