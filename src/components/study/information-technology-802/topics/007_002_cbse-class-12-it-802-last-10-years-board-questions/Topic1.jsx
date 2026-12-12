import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2025_board_paper.json';

export default function Topic1() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2025}
      paperIndex={1}
      totalPapers={10}
    />
  );
}
