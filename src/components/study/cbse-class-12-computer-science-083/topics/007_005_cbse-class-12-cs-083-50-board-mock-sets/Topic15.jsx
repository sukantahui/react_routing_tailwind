import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set16.json';

const Topic15 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={16}
    focusArea="Mock Set 16 (Binary Pickle CRUD): Precedence & Math/Statistics, Text Vowel Parsing, LIFO Nested Lists, Gateway/Router & Library SQL"
  />
);

export default Topic15;
