import React from 'react';
import ProbableSetView from './ProbableSetView';
import paperData from './sets/set14.json';

export default function Topic13() {
  return (
    <ProbableSetView
      paperData={paperData}
      setNumber={14}
      totalSets={30}
      pyqBasis={"DMA Escalation & FCR KPI + Queue/String verification + Multi-catch Java (Tested 2019, 2022, 2024, 2026)"}
    />
  );
}
