import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set24.json';

const Topic23 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={24}
    focusArea="Mock Set 24 (Binary Pickle CRUD): LEGB Scope, File Modes r+/w+, Stack Underflow Traces, EMI-Immune Backbone & Customer-Orders SQL"
  />
);

export default Topic23;
