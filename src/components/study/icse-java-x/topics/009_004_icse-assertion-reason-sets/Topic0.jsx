import React from "react";
import AssertionReasonPaperWrapper from "./AssertionReasonPaperWrapper";
import paperData from "./papers/ar-set-01.json";

export default function Topic0() {
  return <AssertionReasonPaperWrapper paper={paperData} />;
}
