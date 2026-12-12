import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set19.json';

export default function Topic18() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={19}
      totalSets={30}
      pyqBasis={"UPI/HTTPS safety + Java Thread priority & sleep + GROUP BY HAVING sum (Tested 2019, 2022, 2025, 2026)"}
    />
  );
}
