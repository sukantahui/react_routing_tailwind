import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-08.json";

export default function Topic8() {
  return <SchoolPreboardView paperData={paperData} />;
}
