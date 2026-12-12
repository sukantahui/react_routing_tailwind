import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set18.json';

export default function Topic17() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={18}
      totalSets={50}
      pyqBasis={"B2B Wholesale portal + Constructor Overloading + LIKE '_' wildcard (Tested 2017, 2021, 2024, 2025)"}
    />
  );
}
