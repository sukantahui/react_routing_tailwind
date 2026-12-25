import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-09.json";

export default function Topic9() {
  return <SchoolPreboardView paperData={paperData} />;
}
