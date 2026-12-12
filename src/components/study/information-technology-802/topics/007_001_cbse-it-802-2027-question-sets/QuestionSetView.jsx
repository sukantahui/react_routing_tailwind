import React from 'react';
import JavaQuestionPaperTemplate from '../../../JavaQuestionPaperTemplate';

const ORGANIZATION_DETAILS = {
  name: 'Coder & AccoTax',
  address: '25(10/A) Shibtala Road, Barrackpore, Kolkata',
  logo: '/logo.png',
};

/**
 * Shared viewer for CBSE Class XII Information Technology (802) 2027 Question Sets.
 * Renders via JavaQuestionPaperTemplate with on-demand answer toggles & printable modes.
 */
const QuestionSetView = ({ paperData, setNumber, totalSets = 20 }) => {
  return (
    <div className="container mx-auto py-6 px-2 sm:px-4 max-w-5xl space-y-4">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-300 no-print">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
            CBSE IT (802) 2027 &bull; Set {setNumber} of {totalSets}
          </span>
          <span className="text-slate-400">
            Section A: Objective (30M) &bull; Section B: Subjective (30M)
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

export default QuestionSetView;
