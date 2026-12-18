import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set08.json';

const Topic7 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={8}
    focusArea="Mock Set 8 (Binary Pickle CRUD): Dictionary Aliasing, Assert/Raise Errors, CSV Header Skipping, DNS/VoIP Protocols & Employee SQL"
  />
);

export default Topic7;
