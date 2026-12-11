import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper20.json';

export default function Topic19() {
  return <QuestionPaperView paperData={paperData} paperNumber={20} totalPapers={30} />;
}
