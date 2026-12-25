import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-05.json";

export default function Topic5() {
  return <SchoolPreboardView paperData={paperData} />;
}
