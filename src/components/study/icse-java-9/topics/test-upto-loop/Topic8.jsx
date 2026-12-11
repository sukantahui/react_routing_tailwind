import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper09.json';

export default function Topic8() {
  return <QuestionPaperView paperData={paperData} paperNumber={9} totalPapers={30} />;
}
