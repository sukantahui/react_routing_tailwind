import React from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://codernaccotax.co.in";
const DEFAULT_IMAGE = `${SITE_URL}/og-home.png`;

const ROUTE_META = {
  "/courses": {
    title: "All Courses: C, Java, Python, MySQL, Data Analysis, Advanced Excel, B.Tech, Tally & GST | Coder & AccoTax",
    description:
      "Explore verified job-ready courses at Coder & AccoTax (Barrackpore): Coding & Programming (C, Java, Python, DSA, Full Stack Web Dev), B.Tech (CSE/IT), MySQL, Data Analysis, Advanced Excel, TallyPrime, GST Filing & Income Tax.",
    keywords:
      "coding courses Barrackpore, computer institute courses, btech coding classes, c java python mysql course, data analysis advanced excel training, tally gst income tax classes",
    ogImage: `${SITE_URL}/og-courses.png`,
  },
  "/catalog": {
    title: "Complete Course Catalog | Coding, Computer Institute, Data Analysis & Accounting | Coder & AccoTax",
    description:
      "Browse all programming, B.Tech, MySQL, Data Analysis, Advanced Excel, TallyPrime, GST & Income Tax training tracks at Coder & AccoTax.",
    canonicalPath: "/courses",
    ogImage: `${SITE_URL}/og-courses.png`,
  },
  "/study": {
    title: "Free Coding Roadmaps, Study Notes & Exam Question Banks | Coder & AccoTax",
    description:
      "Access interactive roadmaps and notes for C, Java, Python, DSA, MySQL, Data Analysis, Advanced Excel, TallyPrime, B.Tech, BCA, ICSE/ISC, CBSE IT 802, CS 083 & GATE CSE.",
    keywords:
      "free coding notes, java tutorial roadmap, c programming notes, mysql dbms guide, advanced excel study material, btech cse study hub",
  },
  "/study/bca": {
    title: "BCA Computer Science, Java & DBMS Study Hub | Coder & AccoTax",
    description:
      "Structured BCA notes, Java programming modules, MySQL DBMS labs, and exam preparation guided by Coder & AccoTax mentors.",
  },
  "/play": {
    title: "Interactive Web & JavaScript Playground Online | Coder & AccoTax",
    description:
      "Write, format, and test HTML, CSS, and JavaScript live in your browser with Coder & AccoTax interactive coding studio.",
    appType: "DeveloperApplication",
  },
  "/python-play": {
    title: "Online Python Playground & Browser Compiler | Coder & AccoTax",
    description:
      "Run real Python code directly in your browser using Pyodide — ideal for Data Analysis, Class XI/XII CS 083, and B.Tech coding practice.",
    appType: "DeveloperApplication",
  },
  "/BinaryTreeVisualizer": {
    title: "Interactive BST & AVL Tree Visualizer (Step-by-Step Animations) | Coder & AccoTax",
    description:
      "Visualize Binary Search Tree & AVL Insert, Delete, LL/RR/LR/RL Rotations, Inorder Successor, Predecessor, Range Query, Diameter, and SVG Export.",
    appType: "EducationalApplication",
  },
  "/AvlTreeVisualizer": {
    title: "AVL Tree Rotation & Balance Factor Visualizer | Coder & AccoTax",
    description:
      "Learn self-balancing AVL trees interactively with step-by-step LL, RR, LR, and RL rotation animations and Balance Factor badges.",
    appType: "EducationalApplication",
  },
  "/LinkedListVisualizer": {
    title: "Singly Linked List Visualizer & Animation Studio | Coder & AccoTax",
    description:
      "Interactive Linked List insertion, deletion, reversal, and traversal step-by-step visualizer for B.Tech, GATE & DSA interviews.",
    appType: "EducationalApplication",
  },
  "/DoublyLinkedListVisualizer": {
    title: "Doubly Linked List Interactive Visualizer | Coder & AccoTax",
    description:
      "Visualize doubly linked list prev/next pointer updates cleanly step-by-step.",
    appType: "EducationalApplication",
  },
  "/GraphVisualizer": {
    title: "Interactive Graph BFS, DFS & Shortest Path Visualizer | Coder & AccoTax",
    description:
      "Explore Graph algorithms, BFS, DFS, and traversals visually in Coder & AccoTax DSA Studio.",
    appType: "EducationalApplication",
  },
  "/HashVisualizer": {
    title: "Hash Table & Collision Resolution Visualizer | Coder & AccoTax",
    description:
      "Interactive hashing, linear probing, quadratic probing, and chaining visualizer for DSA students.",
    appType: "EducationalApplication",
  },
  "/tools/sorting-visualizer": {
    title: "Sorting Algorithms Visualizer (Quick, Merge, Bubble, Insertion) | Coder & AccoTax",
    description:
      "Compare Bubble, Selection, Insertion, Merge, and Quick Sort step-by-step animations and time complexities.",
    appType: "EducationalApplication",
  },
  "/tools/big-o-calculator": {
    title: "Big-O & Time Complexity Analyzer | Coder & AccoTax",
    description:
      "Calculate and understand algorithm Big-O asymptotic time and space complexities interactively.",
    appType: "EducationalApplication",
  },
  "/tools/time-complexity-visualizer": {
    title: "Time Complexity Visualiser (Loops, Curves, Recursion Tree & Race) | Coder & AccoTax",
    description:
      "Visualise Big-O growth curves, step-by-step loop execution matrices, binary search halving, Fibonacci recursion trees, and live algorithm races.",
    appType: "EducationalApplication",
  },
  "/tools/type-test": {
    title: "Online Typing Speed Test (WPM & Accuracy) | Coder & AccoTax",
    description:
      "Practice English & code typing speed with live WPM, CPM, and accuracy analytics.",
    appType: "EducationalApplication",
  },
  "/tools/wampserver-guide": {
    title: "WAMP Server, PHP & MySQL Setup Guide | Coder & AccoTax",
    description:
      "Complete step-by-step guide to installing WAMP, phpMyAdmin, and running local MySQL & web databases.",
  },
  "/vscode": {
    title: "VS Code Keyboard Shortcuts & Pro Developer Guide | Coder & AccoTax",
    description:
      "Master VS Code shortcuts, extensions, debugging, and productive workflows for C, Java, Python, React & SQL.",
  },
  "/certificates": {
    title: "Verify Student Certificate | ISO 9001:2015 Coder & AccoTax",
    description:
      "Verify official student completion certificates issued by Coder & AccoTax (ISO 9001:2015 certified computer institute).",
  },
};

const DEDICATED_SEO_PREFIXES = [
  "/courses/gst-filing",
  "/courses/tds-income-tax",
  "/courses/tally-accounting",
  "/courses/python-programming",
  "/courses/web-development",
  "/courses/c-java-programming",
  "/courses/mysql-database",
  "/courses/data-analysis-excel",
  "/courses/btech-coding",
];

const NOINDEX_PREFIXES = [
  "/login",
  "/admin",
  "/dashboard",
  "/profile",
  "/settings",
  "/payments",
  "/fees-receipts",
  "/students",
  "/users",
  "/backups",
  "/admission",
  "/certificate",
  "/certificates/issue",
  "/certificates/list",
  "/studentFeesReceipt",
  "/menstrual-calendar",
];

const STUDY_TRACK_SEGMENTS = ["/roadmap", "/module/", "/topic/"];

export default function RouteSeo() {
  const { pathname } = useLocation();
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  // Pages with their own dedicated <Helmet> handle SEO directly
  if (
    cleanPath === "/" ||
    DEDICATED_SEO_PREFIXES.includes(cleanPath) ||
    STUDY_TRACK_SEGMENTS.some((seg) => cleanPath.includes(seg))
  ) {
    return null;
  }

  const isPrivate = NOINDEX_PREFIXES.some(
    (prefix) => cleanPath === prefix || cleanPath.startsWith(prefix)
  );

  if (isPrivate) {
    return (
      <Helmet>
        <title>Coder &amp; AccoTax Portal</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
    );
  }

  const matched = ROUTE_META[cleanPath];
  const canonicalUrl = `${SITE_URL}${matched?.canonicalPath || cleanPath}`;
  const title =
    matched?.title ||
    "Coder & AccoTax | Coding, B.Tech, C, Java, MySQL, Data Analysis, Advanced Excel, Tally & GST Institute";
  const description =
    matched?.description ||
    "ISO 9001:2015 certified coding, computer education & corporate accounting institute in Barrackpore teaching C, Java, Python, MySQL, Data Analysis, Advanced Excel, B.Tech, TallyPrime, GST & Income Tax.";
  const keywords =
    matched?.keywords ||
    "coding institute, computer institute, education, C, Java, MySQL, Data Analysis, Advanced Excel, B.Tech, GST, Tally, Income Tax, Coder & AccoTax";
  const ogImage = matched?.ogImage || DEFAULT_IMAGE;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: title.split("|")[0].trim(), item: canonicalUrl },
      ],
    },
  ];

  if (matched?.appType) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: title.split("|")[0].trim(),
      url: canonicalUrl,
      applicationCategory: matched.appType,
      operatingSystem: "Web Browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      provider: { "@type": "EducationalOrganization", name: "Coder & AccoTax", url: `${SITE_URL}/` },
    });
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <script type="application/ld+json">{JSON.stringify(schemas)}</script>
    </Helmet>
  );
}
