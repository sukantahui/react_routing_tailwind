import React from "react";
import ListTopicShell from "./ListTopicShell";
import { LIST_TOPICS_PART_1 } from "./listTopicsData_part1";

export default function Topic2() {
  return <ListTopicShell topicData={LIST_TOPICS_PART_1[2]} />;
}
