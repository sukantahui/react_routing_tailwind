import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set29.json';

export default function Topic28() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={29}
      totalSets={30}
      pyqBasis={"Critical Path & Gantt Milestones + Java Thread.sleep + Equi-Join filter (Tested 2018, 2021, 2025, 2026)"}
    />
  );
}
