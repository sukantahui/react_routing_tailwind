import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set30.json';

export default function Topic29() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={30}
      totalSets={30}
      pyqBasis={"Full Grand Synthesis: All 4 IT-802 Units + Binary Search + Swing Try-Catch + Multi-Table SQL (2027 Flagship Predictor)"}
    />
  );
}
