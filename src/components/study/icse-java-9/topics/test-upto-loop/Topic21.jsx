import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper22.json';

export default function Topic21() {
  return <QuestionPaperView paperData={paperData} paperNumber={22} totalPapers={30} />;
}
