import React from 'react';
import ProbablePaperWrapper from './ProbablePaperWrapper';
import paperData from './papers/probable-set-01.json';

export default function Topic0() {
  return <ProbablePaperWrapper paper={paperData} />;
}
