import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper08.json';

export default function Topic7() {
  return <QuestionPaperView paperData={paperData} paperNumber={8} totalPapers={30} />;
}
