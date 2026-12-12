import React from 'react';
import JavaQuestionPaperTemplate from '../../../JavaQuestionPaperTemplate';

const ORGANIZATION_DETAILS = {
  name: 'Coder & AccoTax',
  address: '25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India',
  logo: '/logo.png',
};

/**
 * Shared viewer for CBSE Class XII Information Technology (Code 802)
 * 50 Examiner Probable Question Sets for 2027 Board Exam (Predicted from 2017–2026 PYQ Trends).
 */
const ProbableSetView = ({ paperData, setNumber = 1, totalSets = 50, pyqBasis = '' }) => {
  return (
    <div className="container mx-auto py-6 px-2 sm:px-4 max-w-5xl space-y-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-2 px-4 py-3 rounded-xl bg-slate-900/90 border border-indigo-500/30 text-xs text-slate-300 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
              CBSE IT (802) 2027 Probable • Set {setNumber} of {totalSets}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
              2017–2026 PYQ Trend Prediction
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">
            {paperData?.totalMarks || 60} Marks &bull; {paperData?.duration || '3 Hours'}
          </span>
        </div>
        {pyqBasis && (
          <div className="text-[11px] text-slate-400">
            <strong className="text-cyan-300">Examiner Trend Focus:</strong> {pyqBasis}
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

export default ProbableSetView;
