import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set06.json';

const Topic5 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={6}
    focusArea="Mock Set 6 (Binary Pickle CRUD): Precedence & Math/Statistics, Text Vowel Parsing, LIFO Nested Lists, Gateway/Router & Library SQL"
  />
);

export default Topic5;
