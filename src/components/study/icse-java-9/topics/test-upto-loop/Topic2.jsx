import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper03.json';

export default function Topic2() {
  return <QuestionPaperView paperData={paperData} paperNumber={3} totalPapers={30} />;
}
