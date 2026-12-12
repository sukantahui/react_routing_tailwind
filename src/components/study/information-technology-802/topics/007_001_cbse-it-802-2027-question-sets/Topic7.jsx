import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set08.json';

export default function Topic7() {
  return <QuestionSetView paperData={paperData} setNumber={8} totalSets={20} />;
}
