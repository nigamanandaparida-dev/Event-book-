import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "https://event-book-backend-mnea.onrender.com" });
api.interceptors.request.use(config => {
  const token = localStorage.getItem("eventbook_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;
