import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set21.json';

const Topic20 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={21}
    focusArea="Mock Set 21 (Binary Pickle CRUD): Python Functions, Text/Binary/CSV Files, LIFO Stack, Star Campus LAN & Single/Two-Table SQL Joins"
  />
);

export default Topic20;
