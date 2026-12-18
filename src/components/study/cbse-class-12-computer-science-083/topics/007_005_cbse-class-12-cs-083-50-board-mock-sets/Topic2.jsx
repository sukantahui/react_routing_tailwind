import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set03.json';

const Topic2 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={3}
    focusArea="Mock Set 3 (Binary Pickle CRUD): Dict Setdefault/Pop, Recursive Traces, Binary seek/tell Update, Protocol Stacks & Doctor-Ward SQL"
  />
);

export default Topic2;
