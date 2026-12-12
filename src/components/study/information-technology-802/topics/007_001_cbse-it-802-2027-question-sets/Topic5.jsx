import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set06.json';

export default function Topic5() {
  return <QuestionSetView paperData={paperData} setNumber={6} totalSets={20} />;
}
