import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set50.json';

export default function Topic49() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={50}
      totalSets={50}
      pyqBasis={"NSP/DigiLocker E-Gov Verification + Binary Search & Override + Complete 2027 60M Mock"}
    />
  );
}
