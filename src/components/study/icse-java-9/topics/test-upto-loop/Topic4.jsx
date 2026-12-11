import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper05.json';

export default function Topic4() {
  return <QuestionPaperView paperData={paperData} paperNumber={5} totalPapers={30} />;
}
