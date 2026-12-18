import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set15.json';

const Topic14 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={15}
    focusArea="Mock Set 15 (Binary Pickle CRUD): Python CSV Filtering, Syntax Debugging, Hub vs Switch, Two-Table Supplier-Item SQL Joins & CASE Logic"
  />
);

export default Topic14;
