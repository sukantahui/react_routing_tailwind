import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set10.json';

const Topic9 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={10}
    focusArea="Mock Set 10 (Binary Pickle CRUD): Assertion-Reason Deep Dive, MySQL Functions, Star Cable Calculation, Binary EOF Loops & Student SQL"
  />
);

export default Topic9;
