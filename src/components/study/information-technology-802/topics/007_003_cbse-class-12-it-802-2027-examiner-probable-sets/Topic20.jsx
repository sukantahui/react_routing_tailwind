import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set21.json';

export default function Topic20() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={21}
      totalSets={50}
      pyqBasis={"Green Water Sustainability + Java 1D Min/Max loop + Entity Integrity (Tested 2017, 2021, 2024, 2026)"}
    />
  );
}
