import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set18.json';

const Topic17 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={18}
    focusArea="Mock Set 18 (Binary Pickle CRUD): Dictionary Aliasing, Assert/Raise Errors, CSV Header Skipping, DNS/VoIP Protocols & Employee SQL"
  />
);

export default Topic17;
