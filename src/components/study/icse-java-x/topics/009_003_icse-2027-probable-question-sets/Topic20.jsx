import React from 'react';
import ProbablePaperWrapper from './ProbablePaperWrapper';
import paperData from './papers/probable-set-21.json';

export default function Topic20() {
  return <ProbablePaperWrapper paper={paperData} />;
}
