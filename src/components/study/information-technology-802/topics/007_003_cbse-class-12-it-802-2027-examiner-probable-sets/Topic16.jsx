import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set17.json';

export default function Topic16() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={17}
      totalSets={30}
      pyqBasis={"Hourly Swing billing + Java While/Do-While trace + MySQL UPDATE WHERE (Tested 2018, 2020, 2023, 2026)"}
    />
  );
}
