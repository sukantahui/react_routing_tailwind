import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set22.json';

export default function Topic21() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={22}
      totalSets={30}
      pyqBasis={"Rural Entrepreneurship & e-Business + Java String split/parse + ORDER BY multi (Tested 2019, 2022, 2025)"}
    />
  );
}
