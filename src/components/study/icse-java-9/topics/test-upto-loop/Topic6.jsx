import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper07.json';

export default function Topic6() {
  return <QuestionPaperView paperData={paperData} paperNumber={7} totalPapers={30} />;
}
