import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set45.json';

const Topic44 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={45}
    focusArea="Mock Set 45 (Python\u2013MySQL Connectivity): Python CSV Filtering, Syntax Debugging, Hub vs Switch, Two-Table Supplier-Item SQL Joins & CASE Logic"
  />
);

export default Topic44;
