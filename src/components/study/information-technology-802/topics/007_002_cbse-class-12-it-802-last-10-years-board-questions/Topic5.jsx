import React from 'react';
import BoardPaperView from './BoardPaperView';
import paperData from './papers/cbse_2021_board_paper.json';

export default function Topic5() {
  return (
    <BoardPaperView
      paperData={paperData}
      year={2021}
      paperIndex={5}
      totalPapers={10}
    />
  );
}
