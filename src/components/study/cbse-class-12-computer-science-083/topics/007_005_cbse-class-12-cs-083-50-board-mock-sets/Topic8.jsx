import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set09.json';

const Topic8 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={9}
    focusArea="Mock Set 9 (Binary Pickle CRUD): Extended Unpacking, Text Word Counts, Stack Dict Filter, Circuit vs Packet Switching & Join NULLs"
  />
);

export default Topic8;
