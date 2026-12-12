import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2022_board_paper.json';

export default function Topic4() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2022}
      paperIndex={4}
      totalPapers={10}
    />
  );
}
