import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set15.json';

export default function Topic14() {
  return <QuestionSetView paperData={paperData} setNumber={15} totalSets={20} />;
}
