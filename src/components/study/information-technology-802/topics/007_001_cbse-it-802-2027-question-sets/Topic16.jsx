import React from 'react';
import QuestionSetView from './QuestionSetView';
import paperData from './sets/set17.json';

export default function Topic16() {
  return <QuestionSetView paperData={paperData} setNumber={17} totalSets={20} />;
}
