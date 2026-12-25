import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-03.json";

export default function Topic3() {
  return <SchoolPreboardView paperData={paperData} />;
}
