import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set16.json';

export default function Topic15() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={16}
      totalSets={30}
      pyqBasis={"WIL Internship Governance + Assert validation + Primary vs Candidate Key (Tested 2017, 2019, 2022, 2026)"}
    />
  );
}
