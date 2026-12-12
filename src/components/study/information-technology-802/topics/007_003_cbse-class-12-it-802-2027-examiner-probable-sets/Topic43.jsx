import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set44.json';

export default function Topic43() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={44}
      totalSets={50}
      pyqBasis={"Critical Path Scheduling + Java Palindrome/StringBuilder + TRUNCATE vs DELETE (2027 Trend Predictor)"}
    />
  );
}
