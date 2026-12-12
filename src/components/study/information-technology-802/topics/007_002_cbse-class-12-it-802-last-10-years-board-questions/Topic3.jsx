import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2023_board_paper.json';

export default function Topic3() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2023}
      paperIndex={3}
      totalPapers={10}
    />
  );
}
