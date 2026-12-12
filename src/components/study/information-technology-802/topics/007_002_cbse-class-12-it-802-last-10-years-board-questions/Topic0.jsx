import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2026_board_paper.json';

export default function Topic0() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2026}
      paperIndex={0}
      totalPapers={10}
    />
  );
}
