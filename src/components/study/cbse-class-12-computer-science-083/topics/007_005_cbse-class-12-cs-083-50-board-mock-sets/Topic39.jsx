import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set40.json';

const Topic39 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={40}
    focusArea="Mock Set 40 (Python\u2013MySQL Connectivity): Assertion-Reason Deep Dive, MySQL Functions, Star Cable Calculation, Binary EOF Loops & Student SQL"
  />
);

export default Topic39;
