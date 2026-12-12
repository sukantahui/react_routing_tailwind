import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set06.json';

export default function Topic5() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={6}
      totalSets={30}
      pyqBasis={"Swing Radio/CheckBox discount + Arrays.sort & binarySearch + Equi-Join (Tested 2018, 2021, 2024)"}
    />
  );
}
