import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set07.json';

export default function Topic6() {
  return <QuestionSetView paperData={paperData} setNumber={7} totalSets={20} />;
}
