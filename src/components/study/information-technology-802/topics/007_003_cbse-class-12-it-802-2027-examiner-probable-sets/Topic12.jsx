import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set13.json';

export default function Topic12() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={13}
      totalSets={30}
      pyqBasis={"Green Skills & Entrepreneurship MUDRA + Abstract Class OOP + BETWEEN clause (Tested 2017, 2022, 2025, 2026)"}
    />
  );
}
