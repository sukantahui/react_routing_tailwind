import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set17.json';

const Topic16 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={17}
    focusArea="Mock Set 17 (Binary Pickle CRUD): Mutable Default Trap, Random/Randrange Ranges, Binary CRUD, Repeater 100m Rule & Member-Issue SQL"
  />
);

export default Topic16;
