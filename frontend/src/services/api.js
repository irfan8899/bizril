import axios from "axios";

// 🔥 GANTI localhost dengan IP VPS lo
const API_URL = import.meta.env.VITE_API_URL || "http://103.247.9.189/api";

const api = axios.create({
  baseURL: "http://103.247.9.189/api",
  timeout: 30000,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (process.env.NODE_ENV === "development") {
      console.log("🔑 Token valid:", !!token);
    }

    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Abaikan error Canceled
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
      console.log("Request dibatalkan");
      return Promise.reject(error);
    }
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    
    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error("Akses ditolak");
    }
    
    // Handle 500 Server Error
    if (error.response?.status === 500) {
      console.error("Server error, coba lagi nanti");
    }
    
    return Promise.reject(error);
  }
);

export default api;