import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper27.json';

export default function Topic26() {
  return <QuestionPaperView paperData={paperData} paperNumber={27} totalPapers={30} />;
}
