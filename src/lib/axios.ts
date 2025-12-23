import type { AxiosInstance } from "axios";
import axios from "axios";
import { getNewToken } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";



export type ApiError = {
  message: string
}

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



  apiClient.interceptors.response.use(
    response => response,
    async (error) => {
      const originalRequest = error.config;
      const { refreshToken, setTokens, clearTokens } = useAuthStore.getState()
      if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
        originalRequest._retry = true;
        try {
          const res = await getNewToken({ refreshToken: refreshToken! });
          console.log(res, 'yyty')
          const newAccessToken = res?.data.accessToken

          setTokens({
            accessToken: newAccessToken,
            refreshToken: refreshToken!,
          })

          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        } catch {
          clearTokens()
          window.location.href = "/auth/sign-in";
          return new Promise(() => { });
        }
      }

      const normalizedError: ApiError = {
        message: 'Something went wrong.'
      }

      if (error?.response?.data?.message) {
        normalizedError.message = error.response.data.message;
      } else if (error?.message) {
        normalizedError.message = error.message;
      }

      return Promise.reject(normalizedError);
    }
  )

}


export const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});


export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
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
