import React from 'react';
import JavaQuestionPaperTemplate from '../../../JavaQuestionPaperTemplate';

const ORGANIZATION_DETAILS = {
  name: 'Coder & AccoTax',
  address: 'Barrackpore, Kolkata',
  logo: '/logo.png',
};

/**
 * Shared viewer for ICSE Class IX Question Paper topics.
 * Wraps JavaQuestionPaperTemplate so answers remain hidden until the student clicks Show Answer.
 */
const QuestionPaperView = ({ paperData, paperNumber, totalPapers = 30 }) => {
  return (
    <div className="container mx-auto py-6 px-2 sm:px-4 space-y-4">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs text-slate-300 no-print">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 font-semibold">
            Paper {paperNumber} of {totalPapers}
          </span>
          <span className="text-slate-400">
            Syllabus: Data Types, Operators, <code className="text-emerald-400">if</code>, <code className="text-emerald-400">switch</code> &amp; Loops
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">
            {paperData?.totalMarks || 25} Marks
          </span>
          <span className="text-slate-400">Click &ldquo;Show Answer&rdquo; on any question to reveal solution</span>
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

export default QuestionPaperView;
