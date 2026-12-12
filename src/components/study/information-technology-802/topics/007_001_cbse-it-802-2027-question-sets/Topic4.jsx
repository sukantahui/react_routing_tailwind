import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set05.json';

export default function Topic4() {
  return <QuestionSetView paperData={paperData} setNumber={5} totalSets={20} />;
}
