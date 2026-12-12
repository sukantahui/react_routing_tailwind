import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set03.json';

export default function Topic2() {
  return <QuestionSetView paperData={paperData} setNumber={3} totalSets={20} />;
}
