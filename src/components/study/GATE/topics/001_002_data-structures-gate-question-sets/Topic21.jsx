import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic21() {
  return <GateSyllabusTopicPage data={getDsSetData(21)} />;
}
