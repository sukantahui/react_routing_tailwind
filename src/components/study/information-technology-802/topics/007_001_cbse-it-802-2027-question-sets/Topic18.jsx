import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set19.json';

export default function Topic18() {
  return <QuestionSetView paperData={paperData} setNumber={19} totalSets={20} />;
}
