import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
});

// TODO (auth step): once an auth provider is wired in, add a request
// interceptor here that attaches the current user's token to every request,
// e.g.:
//
// api.interceptors.request.use(async (config) => {
//   const token = await getCurrentUserToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default api;
