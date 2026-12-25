import React from "react";
import SchoolPreboardView from "./SchoolPreboardView";
import paperData from "./papers/aps-barrackpore-preboard-2-2026-27-set-a.json";

export default function Topic0() {
  return <SchoolPreboardView paperData={paperData} />;
}
