import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set38.json';

export default function Topic37() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={38}
      totalSets={50}
      pyqBasis={"Try-Catch Expiry/Format Validation + Constructor Overloading + NULL Constraint Checks (2027 Trend Predictor)"}
    />
  );
}
