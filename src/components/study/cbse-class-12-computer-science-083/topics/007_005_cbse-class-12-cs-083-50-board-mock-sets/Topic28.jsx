import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set29.json';

const Topic28 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={29}
    focusArea="Mock Set 29 (Binary Pickle CRUD): Extended Unpacking, Text Word Counts, Stack Dict Filter, Circuit vs Packet Switching & Join NULLs"
  />
);

export default Topic28;
