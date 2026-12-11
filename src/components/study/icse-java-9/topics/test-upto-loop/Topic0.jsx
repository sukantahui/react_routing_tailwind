import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper01.json';

export default function Topic0() {
  return <QuestionPaperView paperData={paperData} paperNumber={1} totalPapers={30} />;
}
