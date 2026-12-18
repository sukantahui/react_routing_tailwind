import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set32.json';

const Topic31 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={32}
    focusArea="Mock Set 32 (Binary Pickle CRUD): String Step-Slicing, Tuple Mutation, Exception Blocks, Optical Fibre Campus & SQL Aggregate Grouping"
  />
);

export default Topic31;
