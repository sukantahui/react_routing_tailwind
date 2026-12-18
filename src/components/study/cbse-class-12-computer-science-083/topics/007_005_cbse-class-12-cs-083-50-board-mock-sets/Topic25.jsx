import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set26.json';

const Topic25 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={26}
    focusArea="Mock Set 26 (Binary Pickle CRUD): Precedence & Math/Statistics, Text Vowel Parsing, LIFO Nested Lists, Gateway/Router & Library SQL"
  />
);

export default Topic25;
