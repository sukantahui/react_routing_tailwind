import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper15.json';

export default function Topic14() {
  return <QuestionPaperView paperData={paperData} paperNumber={15} totalPapers={30} />;
}
