import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper30.json';

export default function Topic29() {
  return <QuestionPaperView paperData={paperData} paperNumber={30} totalPapers={30} />;
}
