import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper13.json';

export default function Topic12() {
  return <QuestionPaperView paperData={paperData} paperNumber={13} totalPapers={30} />;
}
