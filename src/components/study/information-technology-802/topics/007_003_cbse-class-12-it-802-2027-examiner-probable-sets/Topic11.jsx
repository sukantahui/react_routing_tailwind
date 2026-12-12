import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set12.json';

export default function Topic11() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={12}
      totalSets={30}
      pyqBasis={"Character validation methods + SQL TRUNCATE vs ROUND + Active Listening (Tested 2018, 2021, 2023, 2025)"}
    />
  );
}
