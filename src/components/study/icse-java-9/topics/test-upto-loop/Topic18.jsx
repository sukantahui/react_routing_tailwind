import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper19.json';

export default function Topic18() {
  return <QuestionPaperView paperData={paperData} paperNumber={19} totalPapers={30} />;
}
