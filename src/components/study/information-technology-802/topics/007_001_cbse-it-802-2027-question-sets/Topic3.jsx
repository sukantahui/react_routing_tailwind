import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set04.json';

export default function Topic3() {
  return <QuestionSetView paperData={paperData} setNumber={4} totalSets={20} />;
}
