import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set18.json';

export default function Topic17() {
  return <QuestionSetView paperData={paperData} setNumber={18} totalSets={20} />;
}
