import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set27.json';

const Topic26 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={27}
    focusArea="Mock Set 27 (Binary Pickle CRUD): Mutable Default Trap, Random/Randrange Ranges, Binary CRUD, Repeater 100m Rule & Member-Issue SQL"
  />
);

export default Topic26;
