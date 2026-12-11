import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper16.json';

export default function Topic15() {
  return <QuestionPaperView paperData={paperData} paperNumber={16} totalPapers={30} />;
}
