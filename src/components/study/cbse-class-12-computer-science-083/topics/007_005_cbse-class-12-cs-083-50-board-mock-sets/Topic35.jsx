import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set36.json';

const Topic35 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={36}
    focusArea="Mock Set 36 (Python\u2013MySQL Connectivity): Precedence & Math/Statistics, Text Vowel Parsing, LIFO Nested Lists, Gateway/Router & Library SQL"
  />
);

export default Topic35;
