import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper14.json';

export default function Topic13() {
  return <QuestionPaperView paperData={paperData} paperNumber={14} totalPapers={30} />;
}
