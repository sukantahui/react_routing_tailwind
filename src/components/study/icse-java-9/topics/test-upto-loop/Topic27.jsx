import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper28.json';

export default function Topic27() {
  return <QuestionPaperView paperData={paperData} paperNumber={28} totalPapers={30} />;
}
