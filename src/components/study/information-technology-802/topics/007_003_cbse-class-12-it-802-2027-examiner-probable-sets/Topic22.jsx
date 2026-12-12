import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set23.json';

export default function Topic22() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={23}
      totalSets={50}
      pyqBasis={"Verification vs Validation + Java Array In-Place Reversal + NULL handling (Tested 2018, 2021, 2024, 2026)"}
    />
  );
}
