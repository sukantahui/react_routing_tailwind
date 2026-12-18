import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set13.json';

const Topic12 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={13}
    focusArea="Mock Set 13 (Binary Pickle CRUD): Dict Setdefault/Pop, Recursive Traces, Binary seek/tell Update, Protocol Stacks & Doctor-Ward SQL"
  />
);

export default Topic12;
