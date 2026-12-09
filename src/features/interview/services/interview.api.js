// eslint-disable no-unused-vars */
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://ai-resume-backend-06fz.onrender.com",
  withCredentials: true,
});

/**
 * @description Generates an interview report by sending the job description, self-description, and resume file to the backend API.
 */

export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resumeFile", resumeFile);

  const response = await api.post("/api/interview/", formData)
  // console.log(response.data);
  return response.data;
};
/**
 * @description Fetches the interview report by its ID from the backend API.
 */

export const generateInterviewReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);
  return response.data;
};

/**
 * @description Fetches all interview reports from the backend API.
 */

export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/");
  return response.data;
};


/**
 * @description Generates a PDF of the resume associated with a specific interview report ID by sending a GET request to the backend API.
 */
export const generateResumePdf=async ({interviewReportId}) => {
  const response = await api.get(`/api/interview/resume/pdf/${interviewReportId}`, {
    responseType: "blob", // Important for handling binary data
  });
  return response.data;
}