import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set05.json';

export default function Topic4() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={5}
      totalSets={50}
      pyqBasis={"Aggregate AVG(NULL) rules + 2D array sums + B2B portal checks (Tested 2017, 2020, 2023, 2026)"}
    />
  );
}
