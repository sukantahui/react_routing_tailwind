import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-10.json";

export default function Topic10() {
  return <SchoolPreboardView paperData={paperData} />;
}
