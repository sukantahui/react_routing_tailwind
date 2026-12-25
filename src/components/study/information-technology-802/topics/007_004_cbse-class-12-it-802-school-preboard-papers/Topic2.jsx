import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/preboard-hard-set-02.json";

export default function Topic2() {
  return <SchoolPreboardView paperData={paperData} />;
}
