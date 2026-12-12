import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set13.json';

export default function Topic12() {
  return <QuestionSetView paperData={paperData} setNumber={13} totalSets={20} />;
}
