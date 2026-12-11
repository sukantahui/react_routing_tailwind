import React from 'react';
import QuestionPaperView from './QuestionPaperView';
import paperData from './papers/paper18.json';

export default function Topic17() {
  return <QuestionPaperView paperData={paperData} paperNumber={18} totalPapers={30} />;
}
