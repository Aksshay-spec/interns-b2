import axios from "axios";

const api = axios.create({
  // import.meta.env Vite ke liye use hota hai
  baseURL: import.meta.env.VITE_CONNECTION_URL, 
  headers: {
    "Content-Type": "application/json",
  },
});

// Yeh hai wo  Interceptor (Auto-Token Attacher)
api.interceptors.request.use(
  (config) => {
    // 1. LocalStorage se token nikalo
    const token = localStorage.getItem("token");
    
    // 2. Agar token exist karta hai, toh usko Authorization header mein chipka do
    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;