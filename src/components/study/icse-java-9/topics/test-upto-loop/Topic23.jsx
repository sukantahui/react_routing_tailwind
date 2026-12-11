import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper24.json';

export default function Topic23() {
  return <QuestionPaperView paperData={paperData} paperNumber={24} totalPapers={30} />;
}
