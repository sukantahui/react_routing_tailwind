import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set37.json';

const Topic36 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={37}
    focusArea="Mock Set 37 (Python\u2013MySQL Connectivity): Mutable Default Trap, Random/Randrange Ranges, Binary CRUD, Repeater 100m Rule & Member-Issue SQL"
  />
);

export default Topic36;
