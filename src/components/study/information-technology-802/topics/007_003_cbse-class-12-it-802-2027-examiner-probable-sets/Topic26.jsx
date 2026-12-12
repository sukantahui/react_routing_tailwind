import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set27.json';

export default function Topic26() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={27}
      totalSets={30}
      pyqBasis={"Cold/Hot Database Backup + Java Math.ceil/pow/abs + GROUP BY SUM (Tested 2017, 2020, 2023, 2025)"}
    />
  );
}
