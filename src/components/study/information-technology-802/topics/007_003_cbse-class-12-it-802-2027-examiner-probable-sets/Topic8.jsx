import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set09.json';

export default function Topic8() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={9}
      totalSets={50}
      pyqBasis={"3-Tier Web Architecture + Custom Exceptions + GROUP BY aggregate totals (Tested 2019, 2023, 2025, 2026)"}
    />
  );
}
