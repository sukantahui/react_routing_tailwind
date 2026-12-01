import React, { useEffect, useState } from "react";
import CProjectAnswerTemplateEnhanced from "../../../CProjectAnswerTemplateEnhanced";
import projectsData from "./topic7_files/dsa-avl-projects.json";
import { AvlModuleNav } from "./avlShared";

export default function Topic7() {
  const [enhancedData, setEnhancedData] = useState(null);

  useEffect(() => {
    const modules = import.meta.glob("./topic7_files/answers/*.c", {
      query: "?raw",
      import: "default",
      eager: true,
    });

    const fileMap = {};
    Object.keys(modules).forEach((p) => {
      fileMap[p.split("/").pop()] = modules[p];
    });

    const enhancedProjects = projectsData.projects.map((proj) => {
      const fileName = (proj.answerFile || "").split("/").pop();
      return {
        ...proj,
        answer: fileMap[fileName] || `// Source file "${fileName}" not found`,
      };
    });

    setEnhancedData({
      ...projectsData,
      projects: enhancedProjects,
    });
  }, []);

  if (!enhancedData) {
    return (
      <div className="p-6 text-slate-400 flex items-center justify-center min-h-[300px]">
        <span>Loading AVL Tree Practical Lab (12 C Projects)...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <AvlModuleNav current={7} />
      </div>
      <CProjectAnswerTemplateEnhanced data={enhancedData} />
    </div>
  );
}
