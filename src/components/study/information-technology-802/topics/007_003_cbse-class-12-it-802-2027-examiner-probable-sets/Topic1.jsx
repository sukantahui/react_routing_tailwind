import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set02.json';

export default function Topic1() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={2}
      totalSets={50}
      pyqBasis={"GROUP BY HAVING count/sum + Switch-Case slab conversion + Exception handling (Tested 2017, 2020, 2023, 2025)"}
    />
  );
}
