import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set07.json';

const Topic6 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={7}
    focusArea="Mock Set 7 (Binary Pickle CRUD): Mutable Default Trap, Random/Randrange Ranges, Binary CRUD, Repeater 100m Rule & Member-Issue SQL"
  />
);

export default Topic6;
