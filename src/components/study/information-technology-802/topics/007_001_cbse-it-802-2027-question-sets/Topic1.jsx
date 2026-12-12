import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set02.json';

export default function Topic1() {
  return <QuestionSetView paperData={paperData} setNumber={2} totalSets={20} />;
}
