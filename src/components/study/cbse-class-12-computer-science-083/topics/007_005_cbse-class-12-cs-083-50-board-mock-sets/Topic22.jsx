import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set23.json';

const Topic22 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={23}
    focusArea="Mock Set 23 (Binary Pickle CRUD): Dict Setdefault/Pop, Recursive Traces, Binary seek/tell Update, Protocol Stacks & Doctor-Ward SQL"
  />
);

export default Topic22;
