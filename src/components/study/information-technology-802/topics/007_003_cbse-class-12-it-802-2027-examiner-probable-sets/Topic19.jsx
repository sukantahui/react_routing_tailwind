import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set20.json';

export default function Topic19() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={20}
      totalSets={30}
      pyqBasis={"Self-Management Eustress vs Distress + Java Interface polymorphism + SUBSTR (Tested 2018, 2020, 2023)"}
    />
  );
}
