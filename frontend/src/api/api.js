import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1/", 
  withCredentials: true,
});

api.interceptors.response.use(
  response => response,
  async (error) => {
    const originalRequest = error.config;

 
    const refreshToken = document.cookie.includes("refresh_token");
    if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
      originalRequest._retry = true;
      try {
        await api.post("auth/refresh/"); 
        return api(originalRequest);     
      } catch (refreshError) {
        localStorage.removeItem("user");
        window.location.href = "/Login"; 
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;



axios.post()