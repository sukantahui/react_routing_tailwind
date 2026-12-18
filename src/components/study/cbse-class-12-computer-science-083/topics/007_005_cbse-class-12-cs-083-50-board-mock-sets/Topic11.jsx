import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set12.json';

const Topic11 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={12}
    focusArea="Mock Set 12 (Binary Pickle CRUD): String Step-Slicing, Tuple Mutation, Exception Blocks, Optical Fibre Campus & SQL Aggregate Grouping"
  />
);

export default Topic11;
