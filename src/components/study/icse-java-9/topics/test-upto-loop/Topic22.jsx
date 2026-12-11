import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper23.json';

export default function Topic22() {
  return <QuestionPaperView paperData={paperData} paperNumber={23} totalPapers={30} />;
}
