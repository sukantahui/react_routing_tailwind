import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set24.json';

export default function Topic23() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={24}
      totalSets={30}
      pyqBasis={"G2B Port Customs Portal + Java Custom Exception + Alter Table DDL (Tested 2017, 2020, 2023, 2026)"}
    />
  );
}
