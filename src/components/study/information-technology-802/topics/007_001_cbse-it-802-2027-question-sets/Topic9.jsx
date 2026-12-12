import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set10.json';

export default function Topic9() {
  return <QuestionSetView paperData={paperData} setNumber={10} totalSets={20} />;
}
