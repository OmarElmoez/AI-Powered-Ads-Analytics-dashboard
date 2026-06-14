import type { AxiosInstance } from "axios";
import axios from "axios";
import { getNewToken } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";
import { useBrandStore } from "@/features/brands/store";

export type ApiError = {
  message: string;
  billingUrl?: string;
  returnUrl?: string;
  [key: string]: unknown;
};

const applyInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      const brandIdChat = useBrandStore.getState().selectBrand?.id;
      const brandIdConnection =
        useBrandStore.getState().selectBrandForConnection;
      const { user, accessToken } = useAuthStore.getState();

      const url = config.url ?? "";
      const method = config.method?.toLowerCase();
      const isSpecialEndpoint =
        url.includes("connection") || url.includes("brand-profile");
      const isShopifyEndpoint = url.startsWith("/shopify");

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      const skipBrandLogic = method === "get" && url === "/connection";

      if (user?.organization_type === "Agency" && !skipBrandLogic) {
        const existingBrandHeader =
          config.headers["x-brand-id"] || config.headers["X-Brand-Id"];

        if (existingBrandHeader) {
          return config;
        }

        if (isSpecialEndpoint || isShopifyEndpoint) {
          config.headers["x-brand-id"] = brandIdConnection;
        } else if (brandIdChat) {
          config.headers["x-brand-id"] = brandIdChat;
        }
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const { refreshToken, setTokens, clearTokens } = useAuthStore.getState();
      if (
        error.response?.status === 401 &&
        !originalRequest._retry &&
        refreshToken
      ) {
        originalRequest._retry = true;
        try {
          const res = await getNewToken({ refreshToken: refreshToken! });
          const newAccessToken = res?.data.accessToken;
          setTokens({
            accessToken: newAccessToken,
            refreshToken: refreshToken!,
          });
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } catch {
          clearTokens();
          window.location.href = "/auth/sign-in";
          return new Promise(() => {});
        }
      }

      const normalizedError: ApiError = {
        message: "Something went wrong.",
      };
      const responseData = error?.response?.data;

      if (responseData && typeof responseData === "object") {
        Object.assign(normalizedError, responseData);
      }

      if (error?.response?.data?.message) {
        normalizedError.message = Array.isArray(error.response.data.message)
          ? error.response.data.message.join(", ")
          : error.response.data.message;
      } else if (error?.message) {
        normalizedError.message = error.message;
      }

      return Promise.reject(normalizedError);
    },
  );
};

export const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

applyInterceptors(apiClient);

export const promptClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL_PROMPT,
  headers: { "Content-Type": "application/json" },
});

applyInterceptors(promptClient);
