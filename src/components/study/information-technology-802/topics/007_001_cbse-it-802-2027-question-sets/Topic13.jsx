import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set14.json';

export default function Topic13() {
  return <QuestionSetView paperData={paperData} setNumber={14} totalSets={20} />;
}
