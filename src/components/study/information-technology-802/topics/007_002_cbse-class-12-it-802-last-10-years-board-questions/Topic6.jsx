import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2020_board_paper.json';

export default function Topic6() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2020}
      paperIndex={6}
      totalPapers={10}
    />
  );
}
