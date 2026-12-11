import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper26.json';

export default function Topic25() {
  return <QuestionPaperView paperData={paperData} paperNumber={26} totalPapers={30} />;
}
