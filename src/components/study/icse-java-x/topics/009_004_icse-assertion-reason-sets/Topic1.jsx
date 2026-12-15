import React from "react";
import AssertionReasonPaperWrapper from "./AssertionReasonPaperWrapper";
import paperData from "./papers/ar-set-02.json";

export default function Topic1() {
  return <AssertionReasonPaperWrapper paper={paperData} />;
}
