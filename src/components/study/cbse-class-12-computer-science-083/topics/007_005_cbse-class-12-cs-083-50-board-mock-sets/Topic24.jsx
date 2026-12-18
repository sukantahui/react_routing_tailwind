import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set25.json';

const Topic24 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={25}
    focusArea="Mock Set 25 (Binary Pickle CRUD): Python CSV Filtering, Syntax Debugging, Hub vs Switch, Two-Table Supplier-Item SQL Joins & CASE Logic"
  />
);

export default Topic24;
