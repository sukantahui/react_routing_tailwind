import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper06.json';

export default function Topic5() {
  return <QuestionPaperView paperData={paperData} paperNumber={6} totalPapers={30} />;
}
