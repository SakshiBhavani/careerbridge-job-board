import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: apiBaseUrl
});

export const apiAssetBase = apiBaseUrl.replace(/\/api$/, "");

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("careerbridge_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong.";

export const authApi = {
  login: async (payload) => (await api.post("/auth/login", payload)).data,
  register: async (payload) => (await api.post("/auth/register", payload)).data,
  me: async () => (await api.get("/auth/me")).data,
  updateProfile: async (payload) => (await api.put("/auth/profile", payload)).data
};

export const jobsApi = {
  featured: async () => (await api.get("/jobs/featured")).data,
  list: async (params) => (await api.get("/jobs", { params })).data,
  getById: async (jobId) => (await api.get(`/jobs/${jobId}`)).data,
  create: async (payload) => (await api.post("/jobs", payload)).data,
  update: async (jobId, payload) => (await api.put(`/jobs/${jobId}`, payload)).data
};

export const applicationsApi = {
  my: async () => (await api.get("/applications/my")).data,
  apply: async ({ jobId, coverLetter, resume }) => {
    const formData = new FormData();
    formData.append("jobId", jobId);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);

    const response = await api.post("/applications", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data;
  },
  updateStatus: async (applicationId, status) =>
    (await api.patch(`/applications/${applicationId}/status`, { status })).data
};

export const dashboardApi = {
  candidate: async () => (await api.get("/dashboard/candidate")).data,
  employer: async () => (await api.get("/dashboard/employer")).data
};

export default api;
