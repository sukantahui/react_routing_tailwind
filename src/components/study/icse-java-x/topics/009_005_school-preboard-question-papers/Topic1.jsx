import React from "react";
import SchoolPreboardPaperWrapper from "./SchoolPreboardPaperWrapper";
import paperData from "./papers/st-augustines-selection-2026-27.json";

export default function Topic1() {
  return <SchoolPreboardPaperWrapper paper={paperData} />;
}
