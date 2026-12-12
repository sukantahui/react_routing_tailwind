import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set20.json';

export default function Topic19() {
  return <QuestionSetView paperData={paperData} setNumber={20} totalSets={20} />;
}
