import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set02.json';

const Topic1 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={2}
    focusArea="Mock Set 2 (Binary Pickle CRUD): String Step-Slicing, Tuple Mutation, Exception Blocks, Optical Fibre Campus & SQL Aggregate Grouping"
  />
);

export default Topic1;
