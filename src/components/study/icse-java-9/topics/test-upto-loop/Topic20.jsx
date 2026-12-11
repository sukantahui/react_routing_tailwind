import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper21.json';

export default function Topic20() {
  return <QuestionPaperView paperData={paperData} paperNumber={21} totalPapers={30} />;
}
