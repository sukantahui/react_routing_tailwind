import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper25.json';

export default function Topic24() {
  return <QuestionPaperView paperData={paperData} paperNumber={25} totalPapers={30} />;
}
