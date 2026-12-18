// ============================================================================
// HomeSeo.jsx - Advanced SEO, Local Business & Rich Structured Data (JSON-LD)
// Updated: Full GST, TDS, Income Tax, Tally + Local area coverage
// Target areas: Barrackpore, Sodepore, Ichapore, Barasat, Sreerampore, 700122, 700121
// ============================================================================

import React from "react";
import { Helmet } from "react-helmet-async";

export default function HomeSEO() {
  const schemaObjects = [
    // 1. EducationalOrganization + LocalBusiness + ComputerLanguageSchool Schema (with areaServed, Review Stars & Geo)
    {
      "@context": "https://schema.org",
      "@type": ["EducationalOrganization", "LocalBusiness", "ComputerLanguageSchool"],
      name: "Coder & AccoTax",
      alternateName: [
        "CNAT",
        "Coder and AccoTax",
        "Best Computer Institute in Barrackpore",
        "Best Coding Institute in Barrackpore",
        "Programming Classes Barrackpore",
        "B.Tech Coding & CSE Tuition Kolkata",
        "C Programming & Java Training Institute",
        "MySQL Database & SQL Training",
        "Data Analysis & Advanced Excel Institute",
        "Python Training Institute Sodepore",
        "Java and DSA Classes Barasat",
        "Full Stack Web Development Kolkata",
        "ICSE ISC CBSE Computer Science Tuition",
        "TallyPrime GST & Income Tax Training",
      ],
      url: "https://codernaccotax.co.in/",
      logo: "https://codernaccotax.co.in/cnat.ico",
      image: "https://codernaccotax.co.in/og-home.png",
      foundingDate: "1998",
      priceRange: "₹₹",
      telephone: ["+91-9432456083", "+91-7003756860"],
      email: "sukantahui@codernaccotax.co.in",
      description:
        "Coder & AccoTax is an ISO 9001:2015 certified computer education, coding & corporate accounting institute in Barrackpore (Pin 700122 & 700121) with 28+ years of legacy. We teach C, Core & Advanced Java, Python, MySQL, Data Structures & Algorithms (DSA), Data Analysis, Advanced Excel, Full Stack Web Development, B.Tech (CSE/IT), ICSE/ISC/CBSE Computer Science, and practical TallyPrime, GST, TDS & Income Tax.",
      sameAs: [
        "https://www.facebook.com/profile.php?id=61561702110617",
        "https://www.instagram.com/codernaccotax/",
        "https://www.youtube.com/@CodernAccotax",
        "https://github.com/codernaccotax",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ground Floor, 25(10/A) Shibtala Road, P.O - Nona Chandan Pukur",
        addressLocality: "Barrackpore, Kolkata",
        addressRegion: "West Bengal",
        postalCode: "700122",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "22.7686414",
        longitude: "88.3745876",
      },
      hasMap: "https://www.google.com/maps?cid=8531776991060935728",
      areaServed: [
        { "@type": "City", name: "Barrackpore" },
        { "@type": "City", name: "Sodepore" },
        { "@type": "City", name: "Ichapore" },
        { "@type": "City", name: "Barasat" },
        { "@type": "City", name: "Sreerampore" },
        { "@type": "City", name: "Nonachandanpukur" },
        { "@type": "City", name: "Titagarh" },
        { "@type": "City", name: "Shyamnagar" },
        { "@type": "City", name: "Naihati" },
        { "@type": "City", name: "Palta" },
        { "@type": "City", name: "Agarpara" },
        { "@type": "City", name: "Belgharia" },
        { "@type": "City", name: "Dum Dum" },
        { "@type": "City", name: "Kolkata" },
        { "@type": "AdministrativeArea", name: "North 24 Parganas" },
        { "@type": "PostalAddress", postalCode: "700122", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700121", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700120", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700119", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700110", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700124", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700109", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "743144", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "743127", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "743165", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "712203", addressCountry: "IN" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:30",
          closes: "21:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "171",
        bestRating: "5",
        worstRating: "1",
      },
      founder: [
        {
          "@type": "Person",
          name: "Sukanta Hui",
          jobTitle: "Head of Software Training & Mentorship",
        },
        {
          "@type": "Person",
          name: "Tanusree Hui",
          jobTitle: "Co-Founder & DSA Mentor",
        },
      ],
    },

    // 2. Service Schema for Accounting & Tax (Tally, GST, TDS, Income Tax)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Tally and GST Course | TDS & Income Tax Accounting Training",
      serviceType: "Accounting & Tax Training",
      provider: {
        "@type": "EducationalOrganization",
        name: "Coder & AccoTax",
        url: "https://codernaccotax.co.in/",
      },
      description:
        "Comprehensive Tally and GST Course with practical return filing (GSTR-1, GSTR-3B), TDS deduction & challan, Income Tax return preparation (ITR-1, ITR-4), and TallyPrime bookkeeping with real company ledgers.",
      areaServed: [
        { "@type": "City", name: "Barrackpore" },
        { "@type": "City", name: "Sodepore" },
        { "@type": "City", name: "Ichapore" },
        { "@type": "City", name: "Barasat" },
        { "@type": "City", name: "Sreerampore" },
        { "@type": "City", name: "Titagarh" },
        { "@type": "City", name: "Nonachandanpukur" },
        { "@type": "PostalAddress", postalCode: "700122", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700121", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700120", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700119", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700110", addressCountry: "IN" },
      ],
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },

    // 3. Service Schema for Programming & Coding
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Programming & Coding Training — Python, Java, C, Web Development",
      serviceType: "IT & Computer Training",
      provider: {
        "@type": "EducationalOrganization",
        name: "Coder & AccoTax",
        url: "https://codernaccotax.co.in/",
      },
      description:
        "Expert programming classes in Python, Java, C, React, Full Stack Web Development, and Data Structures & Algorithms for students and professionals near Barrackpore, Sodepore, Barasat, and Sreerampore.",
      areaServed: [
        { "@type": "City", name: "Barrackpore" },
        { "@type": "City", name: "Sodepore" },
        { "@type": "City", name: "Ichapore" },
        { "@type": "City", name: "Barasat" },
        { "@type": "City", name: "Sreerampore" },
        { "@type": "PostalAddress", postalCode: "700122", addressCountry: "IN" },
        { "@type": "PostalAddress", postalCode: "700121", addressCountry: "IN" },
      ],
    },

    // 4. WebSite Schema (with live Courses SearchAction)
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Coder & AccoTax",
      url: "https://codernaccotax.co.in/",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://codernaccotax.co.in/courses?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },

    // 5. Breadcrumb Schema
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://codernaccotax.co.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "All Courses",
          item: "https://codernaccotax.co.in/courses",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Study & Coding Roadmaps",
          item: "https://codernaccotax.co.in/study",
        },
      ],
    },

    // 6. Featured Course Catalog ItemList
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Professional & Academic Courses at Coder & AccoTax — near Barrackpore, Sodepore, Barasat, 700121",
      itemListElement: [
        {
          "@type": "Course",
          position: 1,
          name: "Tally and GST Course (TallyPrime with Practical GST & TDS Filing)",
          description:
            "Complete practical Tally and GST course covering TallyPrime bookkeeping, live GSTR-1 & GSTR-3B filing, ITC reconciliation, e-way bill, TDS entries, and balance sheet preparation. Best Tally and GST training near Barrackpore, Sodepore, Titagarh, and Pin 700121 / 700122.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 2,
          name: "GST Filing & Compliance Training",
          description:
            "Practical GSTR-1 and GSTR-3B return filing, Input Tax Credit (ITC) reconciliation, e-way bill, GST audit, and GST on TDS. Available near Barrackpore, Sodepore, Ichapore, Barasat, Sreerampore, and 700121.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 3,
          name: "TDS & Income Tax Return Filing",
          description:
            "Learn TDS deduction under various sections (194C, 194J, etc.), TDS challan payment, Form 16, 26AS, ITR-1 and ITR-4 filing. Expert coaching near Barasat, Sreerampore, Ichapore, 700122, 700121.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 4,
          name: "TallyPrime & Practical Corporate Accounting",
          description:
            "Corporate bookkeeping in TallyPrime, inventory management, payroll, balance sheet, profit & loss, and integration with GST/TDS. Best Tally institute near Barrackpore and Sodepore.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 5,
          name: "Full Stack Web Development",
          description:
            "Master React, Angular, Node.js, Express, Laravel, MySQL, Prisma ORM, and deployment with live capstone projects.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 6,
          name: "Python Programming (Core to Advance)",
          description:
            "Learn Python syntax, OOP, Pandas, NumPy, Django Web Framework, and applied Machine Learning foundations.",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 7,
          name: "Data Structures & Algorithms (DSA)",
          description:
            "Comprehensive problem solving in C/C++/Java covering linked lists, trees, graphs, dynamic programming, and interview prep.",
          url: "https://codernaccotax.co.in/dsa/roadmap",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 8,
          name: "Data Analysis & Advanced Excel with Power Query & BI",
          description:
            "Master Advanced Excel (XLOOKUP, Pivot Tables, MIS), Power Query ETL, SQL queries, Python Pandas data analysis, and executive dashboards.",
          url: "https://codernaccotax.co.in/courses/data-analysis-excel",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 9,
          name: "C & Core Java Programming (OOP & Logic)",
          description:
            "Learn C pointers, memory management, Core & Advanced Java OOP, Collections, File Handling, and coding fundamentals for school, college & jobs.",
          url: "https://codernaccotax.co.in/courses/c-java-programming",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 10,
          name: "MySQL Database & Relational Query Mastery",
          description:
            "Practical SQL DDL, DML, Normalization, Primary/Foreign Keys, GROUP BY, Multi-Table Joins, and application database design.",
          url: "https://codernaccotax.co.in/courses/mysql-database",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 11,
          name: "B.Tech (CSE / IT) Coding, DSA, DBMS & Project Mentoring",
          description:
            "Targeted MAKAUT and university B.Tech computer engineering coaching covering C, Java, Python, DSA, DBMS/MySQL, COA, OS & final year projects.",
          url: "https://codernaccotax.co.in/courses/btech-coding",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
        {
          "@type": "Course",
          position: 12,
          name: "ICSE, ISC & CBSE Class IX–XII Computer Science & IT (802)",
          description:
            "Board syllabus guidance in BlueJ Java, Python CS (083), MySQL IT (802), trace tables, and solved mock question banks.",
          url: "https://codernaccotax.co.in/information-technology-802/roadmap",
          provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax" },
        },
      ],
    },

    // 7. FAQPage Schema — expanded with locality + Tally & GST near-me Q&As
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which is the best Tally and GST course near me?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coder & AccoTax (ISO 9001:2015 certified, located in Barrackpore, Pin 700122, serving 700121, Titagarh, Sodepore, Barasat, and Ichapore) is widely regarded as the top-rated institute for Tally and GST courses. It offers 100% practical training on TallyPrime, live GSTR-1, GSTR-3B return filing, ITC reconciliation, e-way bills, TDS, and corporate accounts with a 4.9/5 Google rating.",
          },
        },
        {
          "@type": "Question",
          name: "Is Tally and GST course training available for students from Pin 700121, Titagarh, and Barrackpore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Coder & AccoTax serves students across PIN 700121, 700122, 700120, 700119 (Titagarh), 700110 (Sodepur), Barasat, and North 24 Parganas. Both offline hands-on classroom lab sessions and live online batches are available.",
          },
        },
        {
          "@type": "Question",
          name: "Which is the best GST and TDS training institute near Barrackpore and Sodepore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coder & AccoTax (ISO 9001:2015 certified, Pin 700122) is the top-rated institute near Barrackpore and Sodepore for practical GST filing (GSTR-1, GSTR-3B), TDS deduction, challan payment, and Income Tax return filing. We have 28+ years of legacy and a 4.9/5 Google rating.",
          },
        },
        {
          "@type": "Question",
          name: "Is Income Tax return filing course available near Sreerampore, Barasat, and Ichapore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Coder & AccoTax, located in Barrackpore (Pin 700122), serves students from Sreerampore, Barasat, Ichapore, Sodepore, Nonachandanpukur, and surrounding areas. Our Income Tax course covers ITR-1, ITR-4, Form 16, 26AS, advance tax, and TDS certificates with hands-on practice.",
          },
        },
        {
          "@type": "Question",
          name: "Which is the best Tally and Accounting institute near Ichapore and Barasat (pin 700122)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coder & AccoTax is the leading TallyPrime and practical accounting training institute near Ichapore, Barasat, and Barrackpore (pin 700122). Our course includes GST in Tally, TDS entries, inventory, payroll, final accounts, and GSTR filing directly from Tally software.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I learn programming and coding near Barrackpore, Sodepore, or Barasat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coder & AccoTax at Barrackpore (pin 700122) offers programming courses in Python, Java, C, React.js, and Full Stack Web Development. Students from Sodepore, Barasat, Ichapore, Sreerampore, Titagarh, and Naihati regularly attend our hands-on coding batches.",
          },
        },
        {
          "@type": "Question",
          name: "Which is the best coding and IT training institute in Barrackpore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coder & AccoTax (ISO 9001:2015 certified) is widely regarded as the leading IT and computer training institute in Barrackpore, with over 28 years of teaching legacy, 4.9/5.0 Google rating, and 1-on-1 mentorship by industry experts Sukanta Hui and Tanusree Hui.",
          },
        },
        {
          "@type": "Question",
          name: "Are courses available in both Online and Offline modes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Coder & AccoTax offers flexible learning modes including offline classroom lab sessions at the Barrackpore campus and interactive online batches with live doubt clearing for students from Barasat, Sreerampore, Sodepore, Ichapore, 700121, and beyond.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer practical GST filing and Tally training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our Accounts & Taxation track covers practical accounting on TallyPrime, live GSTR-1 and GSTR-3B return filing simulation, Input Tax Credit (ITC) reconciliation, TDS entries in Tally, Income Tax basics, and corporate payroll.",
          },
        },
        {
          "@type": "Question",
          name: "Does Coder & AccoTax provide B.Tech, C, Java, and MySQL programming coaching?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We provide specialized coaching for B.Tech (CSE/IT), BCA, and MCA students in C Programming, Core & Advanced Java, MySQL RDBMS queries & joins, Data Structures & Algorithms (DSA), and full-stack capstone projects.",
          },
        },
        {
          "@type": "Question",
          name: "Is Advanced Excel and Data Analysis training available at your computer institute?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our Data Analysis & Advanced Excel program covers XLOOKUP, SUMIFS, Pivot Tables, Power Query ETL, MIS Reporting Dashboards, MySQL analytics, and Python Pandas for corporate careers.",
          },
        },
      ],
    },
  ];

  return (
    <Helmet>
      {/* Primary Titles & Description */}
      <title>Best Computer Institute & Coding Training in Barrackpore | C, Java, Python, MySQL, Data Analysis, Excel, Tally GST & B.Tech | Coder & AccoTax</title>
      <meta
        name="description"
        content="Looking for the best coding & computer education institute? Coder & AccoTax (28+ years legacy, ISO 9001:2015) offers C, Java, Python, MySQL, DSA, Data Analysis, Advanced Excel, B.Tech CSE/IT, ICSE/ISC/CBSE IT, plus TallyPrime, GST & Income Tax training in Barrackpore (700122/700121). Call +91-9432456083."
      />
      <meta
        name="keywords"
        content="best computer institute near me, best coding institute, coding education Barrackpore, btech coding classes, C programming course, Java training Sodepore, MySQL database course, data analysis course Kolkata, advanced excel training Barasat, GST and Tally course near me, income tax training, python dsa full stack, coder accotax"
      />
      <meta name="author" content="Coder & AccoTax" />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="geo.region" content="IN-WB" />
      <meta name="geo.placename" content="Barrackpore, Kolkata, West Bengal" />
      <meta name="geo.position" content="22.7686414;88.3745876" />
      <meta name="ICBM" content="22.7686414, 88.3745876" />

      {/* Canonical & Regional Alternates */}
      <link rel="canonical" href="https://codernaccotax.co.in/" />
      <link rel="alternate" href="https://codernaccotax.co.in/" hrefLang="en-in" />
      <link rel="alternate" href="https://codernaccotax.co.in/" hrefLang="x-default" />
      <meta name="theme-color" content="#030712" />

      {/* Open Graph (Facebook, LinkedIn) */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Coder & AccoTax" />
      <meta property="og:title" content="Coder & AccoTax | Best Coding & Programming Institute in Barrackpore" />
      <meta
        property="og:description"
        content="Barrackpore's top coding institute for Python, Java, DSA, React, Full Stack Web Dev, ICSE/ISC, & TallyPrime GST accounting. 28+ years legacy. ISO 9001:2015 certified."
      />
      <meta property="og:url" content="https://codernaccotax.co.in/" />
      <meta property="og:image" content="https://codernaccotax.co.in/og-home.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@codernaccotax" />
      <meta name="twitter:title" content="Coder & AccoTax | Best Coding & Programming Institute in Barrackpore" />
      <meta
        name="twitter:description"
        content="Premier coding, DSA, Python, Java, React, Web Dev & Tally GST accounting institute near Barrackpore, Sodepore, Barasat (700122, 700121)."
      />
      <meta name="twitter:image" content="https://codernaccotax.co.in/og-home.png" />

      {/* JSON-LD Schema Graphs */}
      <script type="application/ld+json">{JSON.stringify(schemaObjects)}</script>
    </Helmet>
  );
}


