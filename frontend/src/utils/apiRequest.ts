
import axios from "axios";
import { useAuthStore } from "../store/authStore";

const apiRequest = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

// Add interceptor for requests
apiRequest.interceptors.request.use(
  (config) => {
    const {token}= useAuthStore.getState().getUserDetails();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

//  Add interceptor for responses
apiRequest.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle token expiration
      if (status === 401 && data?.message === "Token expired") {
        useAuthStore.getState().logout();
        window.location.href = "/login";
      }

      // Handle rate limit
      if (status === 429) {
        alert(data?.error || "Too many attempts. Retry later.");
      }
    }

    return Promise.reject(error);
  },
);

export default apiRequest;