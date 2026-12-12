import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set04.json';

export default function Topic3() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={4}
      totalSets={30}
      pyqBasis={"Method Overloading + DDL ALTER/MODIFY + WIL Triple Constraint (Tested 2018, 2022, 2024, 2026)"}
    />
  );
}
