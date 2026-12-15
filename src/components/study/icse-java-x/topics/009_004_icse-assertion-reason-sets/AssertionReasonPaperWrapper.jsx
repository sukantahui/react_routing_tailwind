import React from "react";
import JavaQuestionPaperTemplate from "../../../JavaQuestionPaperTemplate";

export default function AssertionReasonPaperWrapper({ paper }) {
  const organizationDetails = {
    name: "Coder & AccoTax",
    address: "Barrackpore, Kolkata",
    logo: "/logo.png",
  };

  return (
    <div className="container mx-auto py-8">
      <JavaQuestionPaperTemplate
        data={paper}
        isLoggedIn={true}
        organizationDetails={organizationDetails}
      />
    </div>
  );
}
