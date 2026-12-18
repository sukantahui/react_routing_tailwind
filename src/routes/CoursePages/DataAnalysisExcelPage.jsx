// ============================================================================
// DataAnalysisExcelPage.jsx — Dedicated SEO page for Data Analysis & Advanced Excel
// ============================================================================
import React from "react";
import CoursePage from "./CoursePage";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Data Analysis & Advanced Excel Training — Barrackpore, Kolkata",
    description:
      "Job-ready Data Analysis & Advanced Excel institute course in Barrackpore (Pin 700122) covering XLOOKUP, INDEX-MATCH, Pivot Tables, Power Query, MIS Dashboards, SQL querying, Python Pandas & Power BI.",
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
    educationalLevel: "Beginner to Professional",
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
        name: "Which is the best Advanced Excel and Data Analysis institute near Barrackpore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Coder & AccoTax in Barrackpore offers practical corporate training in Advanced Excel (MIS Dashboards, Pivot Tables, XLOOKUP, Power Query), MySQL, Python Pandas, and Power BI for graduates, analysts, and working professionals.",
        },
      },
    ],
  },
];

export default function DataAnalysisExcelPage() {
  return (
    <CoursePage
      title="Data Analysis & Advanced Excel Course in Barrackpore | MIS, Power BI, SQL & Python | Coder & AccoTax"
      metaDescription="Master Advanced Excel, MIS Reporting, Pivot Tables, XLOOKUP, Power Query, MySQL & Python Data Analysis at Coder & AccoTax (ISO 9001:2015, Barrackpore 700122). Live business datasets & dashboards. Call +91-9432456083."
      metaKeywords="data analysis course near me, advanced excel training Barrackpore, mis excel classes Sodepore, data analytics institute Kolkata, power bi excel python course 700122, business analytics classes Barasat"
      canonical="https://codernaccotax.co.in/courses/data-analysis-excel"
      ogImage="https://codernaccotax.co.in/og-courses.png"
      schema={schema}
      heroIcon="📊"
      heroBadge="Data Analysis & Advanced Excel"
      heroColor="from-emerald-500 to-sky-500"
      heroTitle={
        <>
          Corporate{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">
            Data Analysis &amp; Advanced Excel
          </span>
          <br />
          <span className="text-2xl sm:text-3xl font-semibold text-slate-300">
            MIS Dashboards, Power Query, SQL &amp; Python
          </span>
        </>
      }
      heroSubtitle="Transform raw spreadsheets and databases into executive insights. Master XLOOKUP, nested formulas, Pivot Tables, Power Query ETL, MySQL analytics, Python Pandas, and Power BI visualization."
      highlights={[
        { icon: "📈", label: "Core Tools", value: "Excel + SQL + BI" },
        { icon: "✅", label: "Mode", value: "Offline + Online" },
        { icon: "🏅", label: "Certification", value: "ISO Certified" },
        { icon: "⭐", label: "Google Rating", value: "4.9 / 5" },
      ]}
      audience={[
        "MIS Executive, Data Analyst & Operations job seekers",
        "B.Com, BBA, MBA & B.Tech students",
        "Accountants automating GST, TDS & sales reconciliations",
        "Working professionals upgrading corporate reporting skills",
      ]}
      modules={[
        {
          title: "Advanced Excel Formulas & Automation",
          topics: [
            "Logical, text & date functions (IFS, SUMIFS, COUNTIFS)",
            "VLOOKUP, HLOOKUP, INDEX-MATCH & modern XLOOKUP",
            "Dynamic Data Validation, Conditional Formatting & Protection",
            "Financial & GST reconciliation sheet formulas",
          ],
        },
        {
          title: "Pivot Tables, Power Query & MIS Dashboards",
          topics: [
            "Multi-level Pivot Tables, Calculated Fields & Slicers",
            "Power Query ETL: cleaning, merging & unpivoting files",
            "KPI cards, combo charts & interactive executive dashboards",
            "Recording & customizing productivity Macros",
          ],
        },
        {
          title: "SQL Data Analysis & Python Pandas",
          topics: [
            "Analyzing business sales & finance tables with MySQL",
            "GROUP BY aggregations, KPI ratios & multi-table joins",
            "Python NumPy & Pandas DataFrames for CSV/Excel cleaning",
            "Exploratory Data Analysis (EDA) & visual charting",
          ],
        },
      ]}
      faqs={[
        {
          q: "Do I need prior coding experience to join the Data Analysis & Advanced Excel course?",
          a: "No prior coding experience is needed. We start cleanly from core Excel spreadsheets, formulas, and Pivot Tables before moving step-by-step into Power Query, SQL, and Python Pandas.",
        },
        {
          q: "Is Advanced Excel useful for GST, Accounting, and MIS jobs?",
          a: "Yes! Practically every accounting, GST reconciliation, finance, and MIS role in Kolkata and pan-India requires strong Excel (XLOOKUP, SUMIFS, Pivot Tables, Power Query) proficiency.",
        },
      ]}
      whatsappMessage="Hi Coder & AccoTax! I am interested in the Data Analysis & Advanced Excel course. Please share details."
    />
  );
}
