import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set07.json';

export default function Topic6() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={7}
      totalSets={30}
      pyqBasis={"Green Skills EV IT + StringBuffer reverse + MySQL LIKE pattern queries (Tested 2019, 2022, 2025, 2026)"}
    />
  );
}
