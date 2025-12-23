import type { AxiosInstance } from "axios";
import axios from "axios";
import { getNewToken } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";



export type ApiError = {
  message: string
}

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

const applyInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      const accessToken = useAuthStore.getState().accessToken

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const { refreshToken, setTokens, clearTokens } = useAuthStore.getState()

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({resolve, reject});
          })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return instance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const res = await getNewToken({refreshToken: refreshToken!});
          const newAccessToken = res?.data.accessToken

          setTokens({
            accessToken: newAccessToken,
            refreshToken: refreshToken!,
          })

          processQueue(null, newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
          return instance(originalRequest);
        } catch (refreshError) {
          clearTokens()
          processQueue(refreshError, null);
          window.location.href = "/auth/sign-in";
          return new Promise(() => {
          });
        } finally {
          isRefreshing = false;
        }
      }
    })
}


export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
  timeout: 10000,
});
applyInterceptors(apiClient);


export const promptClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL_PROMPT,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true,
  timeout: 10000,
});
applyInterceptors(promptClient);
