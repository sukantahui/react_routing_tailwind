import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set28.json';

export default function Topic27() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={28}
      totalSets={30}
      pyqBasis={"Communication 7 Cs + National Career Service `ncs.gov.in` + Java Array Merge/Stats (Tested 2019, 2022, 2024, 2026)"}
    />
  );
}
