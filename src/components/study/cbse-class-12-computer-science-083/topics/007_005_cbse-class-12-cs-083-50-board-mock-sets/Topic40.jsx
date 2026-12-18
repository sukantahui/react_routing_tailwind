import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set41.json';

const Topic40 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={41}
    focusArea="Mock Set 41 (Python\u2013MySQL Connectivity): Python Functions, Text/Binary/CSV Files, LIFO Stack, Star Campus LAN & Single/Two-Table SQL Joins"
  />
);

export default Topic40;
