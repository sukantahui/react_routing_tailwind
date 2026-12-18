import React from 'react';
import PythonQuestionPaperTemplate from '../../../../../common/PythonQuestionPaperTemplate';

const ORGANIZATION_DETAILS = {
  name: 'Coder & AccoTax',
  address: '25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India',
  logo: '/logo.png',
};

const BoardSetView = ({ data, setNumber, focusArea }) => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="mb-5 rounded-xl border border-indigo-500/30 bg-slate-900/80 px-5 py-3.5 text-slate-200 shadow-sm no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-md bg-indigo-500/20 px-2.5 py-1 text-xs font-semibold text-indigo-300 border border-indigo-400/30">
              Board Mock Set {setNumber} / 50
            </span>
            <span className="text-sm font-medium text-slate-100">
              {focusArea || 'Full Syllabus CBSE Class XII CS (083) Standard'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="rounded bg-slate-800 px-2 py-0.5 border border-slate-700">Unit I Python: 40M</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 border border-slate-700">Unit II Networks: 10M</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 border border-slate-700">Unit III DBMS/SQL: 20M</span>
          </div>
        </div>
      </div>

      <PythonQuestionPaperTemplate
        data={data}
        isLoggedIn={true}
        organizationDetails={ORGANIZATION_DETAILS}
      />
    </div>
  );
};

export default BoardSetView;
