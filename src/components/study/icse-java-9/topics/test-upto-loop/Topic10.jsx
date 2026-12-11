import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper11.json';

export default function Topic10() {
  return <QuestionPaperView paperData={paperData} paperNumber={11} totalPapers={30} />;
}
