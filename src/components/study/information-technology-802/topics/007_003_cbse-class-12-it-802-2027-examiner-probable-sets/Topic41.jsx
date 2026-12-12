import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set42.json';

export default function Topic41() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={42}
      totalSets={50}
      pyqBasis={"E-Governance & Digital Evidence + String Split/Reverse Words + UPDATE WHERE Safety (2027 Trend Predictor)"}
    />
  );
}
