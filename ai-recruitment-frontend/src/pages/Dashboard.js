import React, { useState } from "react";
import Layout from "../components/Layout/Layout";
import { getRankedCandidates } from "../api/resume";

const Dashboard = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [candidates, setCandidates] = useState([]);

  const handleSearch = async () => {
    try {
      const data = await getRankedCandidates(jobDescription);
      setCandidates(data.ranked_candidates);
    } catch {
      setCandidates([]);
    }
  };

  return (
    <Layout>
      {/* 🔥 Page Title */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Candidate Matching
      </h1>

      {/* 🔥 Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Candidates</p>
          <h2 className="text-2xl font-bold text-indigo-600">
            {candidates.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Avg Score</p>
          <h2 className="text-2xl font-bold text-green-600">
            {candidates.length
              ? (
                  candidates.reduce((a, c) => a + c.match_score, 0) /
                  candidates.length
                ).toFixed(2)
              : 0}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Top Score</p>
          <h2 className="text-2xl font-bold text-purple-600">
            {candidates[0]?.match_score || 0}
          </h2>
        </div>

      </div>

      {/* 🔥 Search Box */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <textarea
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter Job Description..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg"
        >
          Get Candidates
        </button>
      </div>

      {/* 🔥 Candidate Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        
        <div className="p-4 border-b font-semibold text-gray-700">
          Ranked Candidates
        </div>

        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Filename</th>
              <th className="p-3">Score</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((c, i) => (
              <tr
                key={i}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.filename}</td>
                <td className="p-3 font-bold text-indigo-600">
                  {c.match_score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </Layout>
  );
};

export default Dashboard;