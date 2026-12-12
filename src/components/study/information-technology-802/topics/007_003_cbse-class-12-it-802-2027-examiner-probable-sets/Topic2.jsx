import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set03.json';

export default function Topic2() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={3}
      totalSets={50}
      pyqBasis={"String parsing & validation + E-Governance portal safety + Binary Search (Tested 2019, 2022, 2025, 2026)"}
    />
  );
}
