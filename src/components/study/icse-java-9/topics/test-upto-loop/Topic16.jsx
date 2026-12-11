import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper17.json';

export default function Topic16() {
  return <QuestionPaperView paperData={paperData} paperNumber={17} totalPapers={30} />;
}
