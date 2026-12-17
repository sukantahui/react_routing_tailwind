import React from "react";
import TupleTopicShell from "./TupleTopicShell";
import { TUPLE_TOPICS_PART_1 } from "./tupleTopicsData_part1";

export default function Topic1() {
  return <TupleTopicShell topicData={TUPLE_TOPICS_PART_1[1]} />;
}
