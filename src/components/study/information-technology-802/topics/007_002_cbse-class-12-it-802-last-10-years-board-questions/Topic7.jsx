import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2019_board_paper.json';

export default function Topic7() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2019}
      paperIndex={7}
      totalPapers={10}
    />
  );
}
