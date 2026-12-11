import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper10.json';

export default function Topic9() {
  return <QuestionPaperView paperData={paperData} paperNumber={10} totalPapers={30} />;
}
