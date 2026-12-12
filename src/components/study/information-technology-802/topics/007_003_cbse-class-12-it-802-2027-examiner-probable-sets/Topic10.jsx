import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set11.json';

export default function Topic10() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={11}
      totalSets={50}
      pyqBasis={"SWAYAM/NPTEL Web concepts + Static vs Instance methods + Equi-Join (Tested 2017, 2020, 2024, 2026)"}
    />
  );
}
