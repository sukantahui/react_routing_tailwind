import React from 'react';
import BoardSetView from './BoardSetView';
import csPaperData from './sets/set14.json';

const Topic13 = () => (
  <BoardSetView
    data={csPaperData}
    setNumber={14}
    focusArea="Mock Set 14 (Binary Pickle CRUD): LEGB Scope, File Modes r+/w+, Stack Underflow Traces, EMI-Immune Backbone & Customer-Orders SQL"
  />
);

export default Topic13;
