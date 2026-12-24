import React, { useState } from "react";
import JavaQuestionPaperTemplate from "../../../JavaQuestionPaperTemplate";
import paperData from "./topic10_files/selection-paper-10.json";
import SelectionPaperDiagrams from "./topic0_files/SelectionPaperDiagrams";

export default function Topic10() {
  const [currentPaper] = useState(paperData);

  const organizationDetails = {
    name: "Coder & AccoTax",
    address: "25(10/A) Shibtala Road, PO - N.C. Pukur, Barrackpore, Kol-122",
    phone: "+91 7003756860",
    email: "contact@codernaccotax.co.in",
    website: "www.codernaccotax.co.in",
  };

  return (
    <div className="container mx-auto py-6 px-2 sm:px-4">
      <JavaQuestionPaperTemplate
        data={currentPaper}
        isLoggedIn={true}
        organizationDetails={organizationDetails}
      />
      <SelectionPaperDiagrams showTreeTab={false} />
    </div>
  );
}
