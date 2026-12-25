import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-04.json";

export default function Topic4() {
  return <SchoolPreboardView paperData={paperData} />;
}
