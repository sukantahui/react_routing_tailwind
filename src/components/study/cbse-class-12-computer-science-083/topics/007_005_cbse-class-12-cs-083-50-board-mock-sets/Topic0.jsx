import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set01.json';

const Topic0 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={1}
    focusArea="Mock Set 1 (Binary Pickle CRUD): Python Functions, Text/Binary/CSV Files, LIFO Stack, Star Campus LAN & Single/Two-Table SQL Joins"
  />
);

export default Topic0;
