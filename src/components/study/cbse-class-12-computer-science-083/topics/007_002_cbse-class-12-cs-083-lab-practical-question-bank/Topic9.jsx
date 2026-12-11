import React from 'react';
import PythonQuestionPaperTemplate from '../../../../../common/PythonQuestionPaperTemplate';
import csPaperData from './topic9_files/set10_practical_sample_paper.json';

const Topic9 = () => {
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

export default Topic9;
