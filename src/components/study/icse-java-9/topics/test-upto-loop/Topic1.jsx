import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper02.json';

export default function Topic1() {
  return <QuestionPaperView paperData={paperData} paperNumber={2} totalPapers={30} />;
}
