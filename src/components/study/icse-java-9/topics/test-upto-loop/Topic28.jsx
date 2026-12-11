import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper29.json';

export default function Topic28() {
  return <QuestionPaperView paperData={paperData} paperNumber={29} totalPapers={30} />;
}
