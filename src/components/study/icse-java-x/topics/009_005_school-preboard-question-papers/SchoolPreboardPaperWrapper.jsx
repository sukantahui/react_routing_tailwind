import React from "react";
import JavaQuestionPaperTemplate from "../../../JavaQuestionPaperTemplate";

export default function SchoolPreboardPaperWrapper({ paper }) {
  const organizationDetails = {
    name: "Coder & AccoTax",
    address: "Barrackpore, Kolkata",
    logo: "/logo.png",
  };

  return (
    <div className="container mx-auto py-8 space-y-4">
      {paper?.schoolName && (
        <div className="max-w-5xl mx-auto px-4 print:hidden">
          <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-cyan-300 font-bold">
              SCHOOL ARCHIVE: {paper.schoolName}
            </span>
            <span className="text-slate-300">
              {paper.examSession || "Session 2026-27"} · F.M. {paper.totalMarks || 100}
            </span>
          </div>
        </div>
      )}
      <JavaQuestionPaperTemplate
        data={paper}
        isLoggedIn={true}
        organizationDetails={organizationDetails}
      />
    </div>
  );
}
