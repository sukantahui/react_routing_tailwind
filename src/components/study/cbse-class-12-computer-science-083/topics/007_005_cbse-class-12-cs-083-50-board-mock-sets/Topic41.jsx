import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set42.json';

const Topic41 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={42}
    focusArea="Mock Set 42 (Python\u2013MySQL Connectivity): String Step-Slicing, Tuple Mutation, Exception Blocks, Optical Fibre Campus & SQL Aggregate Grouping"
  />
);

export default Topic41;
