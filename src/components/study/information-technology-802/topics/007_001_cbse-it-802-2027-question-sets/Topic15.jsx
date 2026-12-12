import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set16.json';

export default function Topic15() {
  return <QuestionSetView paperData={paperData} setNumber={16} totalSets={20} />;
}
