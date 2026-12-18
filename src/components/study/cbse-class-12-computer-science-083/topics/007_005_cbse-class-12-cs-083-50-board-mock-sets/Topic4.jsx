import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set05.json';

const Topic4 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={5}
    focusArea="Mock Set 5 (Binary Pickle CRUD): Python CSV Filtering, Syntax Debugging, Hub vs Switch, Two-Table Supplier-Item SQL Joins & CASE Logic"
  />
);

export default Topic4;
