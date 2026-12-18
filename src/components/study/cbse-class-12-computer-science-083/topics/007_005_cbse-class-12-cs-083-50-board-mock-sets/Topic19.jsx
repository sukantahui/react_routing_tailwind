import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set20.json';

const Topic19 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={20}
    focusArea="Mock Set 20 (Binary Pickle CRUD): Assertion-Reason Deep Dive, MySQL Functions, Star Cable Calculation, Binary EOF Loops & Student SQL"
  />
);

export default Topic19;
