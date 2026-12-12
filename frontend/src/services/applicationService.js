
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

/**
 * Turn an axios error into a message a user can act on.
 * Handles server messages, network failures (backend down) and timeouts.
 */
export const getApiErrorMessage = (err, fallback) => {
  const serverMessage = err?.response?.data?.message;

  if (serverMessage) {
    return serverMessage;
  }

  if (err?.code === "ECONNABORTED" || err?.message?.includes("timeout")) {
    return "The request timed out. Please check your connection and try again.";
  }

  if (!err?.response) {
    return "Cannot reach the server. Please make sure the backend is running.";
  }

  return fallback;
};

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
