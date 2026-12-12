import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2024_board_paper.json';

export default function Topic2() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2024}
      paperIndex={2}
      totalPapers={10}
    />
  );
}
