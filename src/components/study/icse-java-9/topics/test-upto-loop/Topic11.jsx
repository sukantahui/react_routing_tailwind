import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper12.json';

export default function Topic11() {
  return <QuestionPaperView paperData={paperData} paperNumber={12} totalPapers={30} />;
}
