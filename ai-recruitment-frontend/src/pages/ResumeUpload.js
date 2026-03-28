import React, { useState } from "react";
import Layout from "../components/Layout/Layout";
import { uploadResume } from "../api/resume";

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file ❌");
      return;
    }

    try {
      await uploadResume(file, jobDescription);
      setMessage("Resume uploaded successfully ✅");
    } catch {
      setMessage("Upload failed ❌");
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Upload Resume
      </h1>

      <div className="bg-white p-8 rounded-xl shadow w-full max-w-lg">
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* File Upload */}
          <input
            type="file"
            className="border p-3 rounded-lg"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {/* Job Description */}
          <textarea
            placeholder="Enter Job Description..."
            className="border p-3 rounded-lg h-28 resize-none"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          {/* Button */}
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
          >
            Upload Resume
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center mt-4 text-sm">{message}</p>
        )}
      </div>
    </Layout>
  );
};

export default ResumeUpload;