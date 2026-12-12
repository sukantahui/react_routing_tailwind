import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set08.json';

export default function Topic7() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={8}
      totalSets={30}
      pyqBasis={"E-Governance G2C/G2B portals + Loop conversion do-while/for + NOT NULL constraints (Tested 2017, 2021, 2024)"}
    />
  );
}
