
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 15000
});

// Fetch all applications
export const getApplications = async () => {
  const response = await api.get("/applications");
  return response.data.data;
};

// Fetch dashboard statistics
export const getApplicationStats = async () => {
  const response = await api.get("/applications/stats");
  return response.data.data;
};

// Add a new application
export const createApplication = async (applicationData) => {
  const response = await api.post(
    "/applications",
    applicationData
  );
  return response.data;
};

// Update an application
export const updateApplication = async (id, applicationData) => {
  const response = await api.put(
    `/applications/${id}`,
    applicationData
  );
  return response.data;
};

// Delete an application
export const deleteApplication = async (id) => {
  const response = await api.delete(`/applications/${id}`);
  return response.data;
};

export default api;
