import React from "react";
import { Link } from "react-router-dom";

const Study = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex items-center justify-center p-6">
      <div className="bg-gray-800 border border-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-2 text-blue-400 tracking-wide">
          📘 Coding, B.Tech &amp; Computer Education Study Hub
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Structured learning roadmaps, board question banks, and practical notes for Programming, Databases, Excel, Tally &amp; Competitive CS.
        </p>

        <ul className="list-disc pl-6 space-y-3 text-gray-300">
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/study/class11">Class XI Computer Science &amp; Application</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/study/class12">Class XII Board Preparation</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/study/btech">B.Tech (CSE / IT) Programming &amp; Core CS</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/study/bca">BCA Programming, Java &amp; DBMS</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/c-language/roadmap">C Programming Mastery Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/java-core/roadmap">Core Java Programming Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/rdbms-mysql/roadmap">MySQL &amp; Relational Database (RDBMS) Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/excel/roadmap">Advanced Excel &amp; Data Analysis Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/tally/roadmap">TallyPrime, GST &amp; Income Tax Accounting Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/dsa/roadmap">Data Structures &amp; Algorithms (DSA) Roadmap</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/information-technology-802/roadmap">CBSE Information Technology (802) – 2027 Question Bank</Link>
          </li>
          <li className="hover:text-blue-400 transition duration-200 cursor-pointer">
            <Link to="/cbse-class-11-computer-science-083/roadmap">CBSE Class XI Computer Science (083)</Link>
          </li>
          <li className="hover:text-sky-400 transition duration-200 cursor-pointer">
            <Link to="/cbse-class-12-computer-science-083/roadmap">CBSE Class XII Computer Science (083)</Link>
          </li>
          <li className="hover:text-cyan-400 transition duration-200 cursor-pointer">
            <Link to="/gate/roadmap">GATE CSE 2027 – Question Bank &amp; Roadmap</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Study;
