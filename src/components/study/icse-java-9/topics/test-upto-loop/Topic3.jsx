import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper04.json';

export default function Topic3() {
  return <QuestionPaperView paperData={paperData} paperNumber={4} totalPapers={30} />;
}
