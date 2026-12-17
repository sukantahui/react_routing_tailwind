import React from "react";
import EngineeringTopicShell from "./EngineeringTopicShell";
import { ENG_TOPICS_PART_1 } from "./engTopicsData_part1";

export default function Topic2() {
  return <EngineeringTopicShell topicData={ENG_TOPICS_PART_1[2]} />;
}