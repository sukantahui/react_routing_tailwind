import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-06.json";

export default function Topic6() {
  return <SchoolPreboardView paperData={paperData} />;
}
