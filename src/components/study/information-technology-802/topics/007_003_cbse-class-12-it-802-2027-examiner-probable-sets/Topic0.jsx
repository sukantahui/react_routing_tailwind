import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set01.json';

export default function Topic0() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={1}
      totalSets={50}
      pyqBasis={"High-weightage RDBMS Equi-Joins + Swing concession validation + Thread lifecycle (Tested 2018, 2021, 2024, 2026)"}
    />
  );
}
