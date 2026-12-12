import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set26.json';

export default function Topic25() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={26}
      totalSets={50}
      pyqBasis={"Swing CheckBox multi-select billing + Java Overriding + SQL AVG/SUM (Tested 2018, 2021, 2024, 2026)"}
    />
  );
}
