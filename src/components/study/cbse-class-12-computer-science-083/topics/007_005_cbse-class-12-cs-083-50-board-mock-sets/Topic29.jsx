import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set30.json';

const Topic29 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={30}
    focusArea="Mock Set 30 (Binary Pickle CRUD): Assertion-Reason Deep Dive, MySQL Functions, Star Cable Calculation, Binary EOF Loops & Student SQL"
  />
);

export default Topic29;
