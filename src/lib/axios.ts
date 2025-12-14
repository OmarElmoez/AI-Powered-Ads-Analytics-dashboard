import type { AxiosInstance } from "axios";
import axios from "axios";



export type ApiError = {
  message: string
}


const applyInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        window.location.href = "/sign-in";
        return new Promise(() => {});
      }

      const normalizedError : ApiError = {
        message: error.response?.data?.message || error.response?.data || error.message || "Something went wrong."
      };

      return Promise.reject(normalizedError);
    }
  );
};


export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});
applyInterceptors(apiClient);


export const promptClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL_PROMPT,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});
applyInterceptors(promptClient);
