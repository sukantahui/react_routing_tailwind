import React from 'react';
import JavaQuestionPaperTemplate from '../../../JavaQuestionPaperTemplate';

const ORGANIZATION_DETAILS = {
  name: 'Coder & AccoTax',
  address: '25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India',
  logo: '/logo.png',
};

/**
 * Shared viewer for CBSE Class XII Information Technology (Code 802)
 * Last 10 Years Solved Board Question Papers (2017–2026).
 * Uses JavaQuestionPaperTemplate for toggleable answers, Java/SQL highlighting, and hint-free print mode.
 */
const BoardPaperView = ({ paperData, year, paperIndex = 0, totalPapers = 10 }) => {
  return (
    <div className="container mx-auto py-6 px-2 sm:px-4 max-w-5xl space-y-4">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-indigo-500/30 text-xs text-slate-300 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
            CBSE IT (802) • Board Paper {year} ({paperIndex + 1} of {totalPapers})
          </span>
          <span className="text-slate-400">
            Skill Education • Domestic IT Helpdesk Assistant • Section A (30M) + Section B (30M)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">
            {paperData?.totalMarks || 60} Marks &bull; {paperData?.duration || '3 Hours'}
          </span>
        </div>
      </div>

      <JavaQuestionPaperTemplate
        data={paperData}
        isLoggedIn={true}
        organizationDetails={ORGANIZATION_DETAILS}
      />
    </div>
  );
};

export default BoardPaperView;
