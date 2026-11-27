import axios from "axios";
import { tokenStorage } from "./tokenStorage";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

/** Axios instance used for every API call. */
const api = axios.create({ baseURL, timeout: 30000 });

// Attach the access token to every request.
api.interceptors.request.use((config) => {
  const token = tokenStorage.getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// When the access token has expired, try ONE refresh, then repeat the request.
let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const isAuthCall = original?.url?.includes("/auth/");

    if (error.response?.status === 401 && !original._retried && !isAuthCall && tokenStorage.getRefresh()) {
      original._retried = true;
      try {
        refreshPromise =
          refreshPromise ||
          axios.post(`${baseURL}/auth/refresh/`, { refresh: tokenStorage.getRefresh() });
        const { data } = await refreshPromise;
        tokenStorage.save({ access: data.access, refresh: data.refresh });
        original.headers.Authorization = `Bearer ${data.access}`;
        return api(original);
      } catch (refreshError) {
        tokenStorage.clear();
        window.dispatchEvent(new Event("sinfotech:logout"));
        return Promise.reject(refreshError);
      } finally {
        refreshPromise = null;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
