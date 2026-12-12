import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2017_board_paper.json';

export default function Topic9() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2017}
      paperIndex={9}
      totalPapers={10}
    />
  );
}
