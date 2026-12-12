import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set25.json';

export default function Topic24() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={25}
      totalSets={30}
      pyqBasis={"ePathshala/Web Stage 1-2 + Java Fibonacci/Armstrong + Cardinality/Degree (Tested 2019, 2022, 2025)"}
    />
  );
}
