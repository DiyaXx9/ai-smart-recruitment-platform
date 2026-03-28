const API_URL = "http://localhost:8080/resume";

export const uploadResume = async (file, jobDescription) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("job_description", jobDescription);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`, // ✅ JWT
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.text();
    console.error(error);
    throw new Error("Upload failed");
  }

  return await response.json();
};

export const getRankedCandidates = async (jobDescription) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `http://localhost:8080/resume/ranked-candidates?job_description=${encodeURIComponent(jobDescription)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error(error);
    throw new Error("Failed to fetch candidates");
  }

  return await response.json();
};