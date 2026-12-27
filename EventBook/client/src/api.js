import axios from "axios";
const apiBaseUrl = (import.meta.env.VITE_API_URL || "https://event-book-backend-mnea.onrender.com").replace(/\/+$/, "");
const api = axios.create({ baseURL: apiBaseUrl.endsWith("/api") ? apiBaseUrl : `${apiBaseUrl}/api` });
api.interceptors.request.use(config => {
  const token = localStorage.getItem("eventbook_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;
