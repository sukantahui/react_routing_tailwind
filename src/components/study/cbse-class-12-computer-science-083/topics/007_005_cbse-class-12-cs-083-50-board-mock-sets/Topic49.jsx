import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set50.json';

const Topic49 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={50}
    focusArea="Mock Set 50 (Python\u2013MySQL Connectivity): Assertion-Reason Deep Dive, MySQL Functions, Star Cable Calculation, Binary EOF Loops & Student SQL"
  />
);

export default Topic49;
