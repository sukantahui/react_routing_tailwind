import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set28.json';

const Topic27 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={28}
    focusArea="Mock Set 28 (Binary Pickle CRUD): Dictionary Aliasing, Assert/Raise Errors, CSV Header Skipping, DNS/VoIP Protocols & Employee SQL"
  />
);

export default Topic27;
