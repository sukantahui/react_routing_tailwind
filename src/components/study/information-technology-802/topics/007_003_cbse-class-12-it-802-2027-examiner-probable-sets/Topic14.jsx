import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set15.json';

export default function Topic14() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={15}
      totalSets={30}
      pyqBasis={"Bubble Sort implementation + SQL MOD/LENGTH + Phishing domain detection (Tested 2018, 2021, 2023, 2025)"}
    />
  );
}
