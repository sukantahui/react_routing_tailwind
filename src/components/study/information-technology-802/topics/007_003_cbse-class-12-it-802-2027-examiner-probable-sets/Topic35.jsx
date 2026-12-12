import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set36.json';

export default function Topic35() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={36}
      totalSets={50}
      pyqBasis={"G2C Smart Card Portals + Switch-Case Tier Routing + Equi-Join SUM (2027 Trend Predictor)"}
    />
  );
}
