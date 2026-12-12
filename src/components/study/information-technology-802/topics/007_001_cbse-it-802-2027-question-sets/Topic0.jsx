import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set01.json';

export default function Topic0() {
  return <QuestionSetView paperData={paperData} setNumber={1} totalSets={20} />;
}
