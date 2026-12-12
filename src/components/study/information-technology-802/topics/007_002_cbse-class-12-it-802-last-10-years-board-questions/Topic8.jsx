import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2018_board_paper.json';

export default function Topic8() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2018}
      paperIndex={8}
      totalPapers={10}
    />
  );
}
