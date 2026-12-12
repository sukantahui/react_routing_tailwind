import React from 'react';
import PythonQuestionPaperTemplate from '../../../../../common/PythonQuestionPaperTemplate';
import csPaperData from './topic18_files/probable_set_19.json';

const Topic18 = () => {
  const organizationDetails = {
    name: "Coder & AccoTax",
    address: "25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",
    logo: "/logo.png"
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <PythonQuestionPaperTemplate
        data={csPaperData}
        isLoggedIn={true}
        organizationDetails={organizationDetails}
      />
    </div>
  );
};

export default Topic18;
