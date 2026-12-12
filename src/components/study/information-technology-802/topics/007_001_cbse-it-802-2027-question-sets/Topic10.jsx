import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set11.json';

export default function Topic10() {
  return <QuestionSetView paperData={paperData} setNumber={11} totalSets={20} />;
}
