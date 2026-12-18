import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set22.json';

const Topic21 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={22}
    focusArea="Mock Set 22 (Binary Pickle CRUD): String Step-Slicing, Tuple Mutation, Exception Blocks, Optical Fibre Campus & SQL Aggregate Grouping"
  />
);

export default Topic21;
