import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set12.json';

export default function Topic11() {
  return <QuestionSetView paperData={paperData} setNumber={12} totalSets={20} />;
}
