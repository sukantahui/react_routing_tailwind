import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set09.json';

export default function Topic8() {
  return <QuestionSetView paperData={paperData} setNumber={9} totalSets={20} />;
}
