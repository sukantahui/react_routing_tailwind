import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set11.json';

const Topic10 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={11}
    focusArea="Mock Set 11 (Binary Pickle CRUD): Python Functions, Text/Binary/CSV Files, LIFO Stack, Star Campus LAN & Single/Two-Table SQL Joins"
  />
);

export default Topic10;
