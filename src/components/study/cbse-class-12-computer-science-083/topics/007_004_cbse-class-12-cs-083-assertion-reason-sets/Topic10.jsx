import React from "react";
import PythonQuestionPaperTemplate from "../../../../../common/PythonQuestionPaperTemplate";
import paperData from "./papers/ar_set_11.json";

export default function Topic10() {
  const organizationDetails = {
    name: "Coder & AccoTax",
    address: "25(10/A) Shibtala Road, PO - N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",
    logo: "/logo.png"
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <PythonQuestionPaperTemplate
        data={paperData}
        isLoggedIn={true}
        organizationDetails={organizationDetails}
      />
    </div>
  );
}
