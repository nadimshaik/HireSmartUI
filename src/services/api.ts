import axios from "axios";
import { ApiResponse } from "../types/candidate";
import { API_BASE } from "../config";

const API = axios.create({
  baseURL: API_BASE,
});

// 🔐 Attach JWT automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const analyzeResumes = async (
  jobDescription: string,
  files: File[],
): Promise<ApiResponse> => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);

  files.forEach((file) => {
    formData.append("cvs", file);
  });

  const response = await API.post<ApiResponse>("/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export default API;
