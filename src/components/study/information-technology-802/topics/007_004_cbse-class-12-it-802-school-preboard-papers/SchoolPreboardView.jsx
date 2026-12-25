import React from "react";
import JavaQuestionPaperTemplate from "../../../JavaQuestionPaperTemplate";

const ORGANIZATION_DETAILS = {
  name: "Coder & AccoTax",
  address: "25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",
  logo: "/logo.png",
};

/**
 * Extensible shared viewer for CBSE Class XII Information Technology (Code 802)
 * School Pre-Board & Selection Examination Question Papers Archive.
 * Add future papers under ./papers/*.json and register TopicN.jsx files in this folder.
 */
const SchoolPreboardView = ({ paperData }) => {
  return (
    <div className="container mx-auto py-6 px-2 sm:px-4 max-w-5xl space-y-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-2 px-4 py-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs text-slate-300 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold">
              {paperData?.schoolName || "CBSE School Archive"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
              {paperData?.examSession || "Pre-Board Examination (2026–27)"}
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">
            {paperData?.totalMarks || 60} Marks &bull; {paperData?.duration || "3 Hours"}
          </span>
        </div>
        {paperData?.paperDate && (
          <div className="text-[11px] text-slate-400">
            <strong className="text-sky-300">Exam Date:</strong> {paperData.paperDate} &bull;{" "}
            <strong className="text-sky-300">Subject Code:</strong> Information Technology (802)
          </div>
        )}
      </div>

      <JavaQuestionPaperTemplate
        data={paperData}
        isLoggedIn={true}
        organizationDetails={ORGANIZATION_DETAILS}
      />
    </div>
  );
};

export default SchoolPreboardView;
