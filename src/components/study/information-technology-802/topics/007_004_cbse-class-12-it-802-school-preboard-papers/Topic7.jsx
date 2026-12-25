import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-07.json";

export default function Topic7() {
  return <SchoolPreboardView paperData={paperData} />;
}
