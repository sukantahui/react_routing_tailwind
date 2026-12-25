import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-01.json";

export default function Topic1() {
  return <SchoolPreboardView paperData={paperData} />;
}
