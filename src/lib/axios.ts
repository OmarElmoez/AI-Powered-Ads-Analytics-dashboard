import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 10000
})

apiClient.interceptors.request.use(
  (config) => {
    // simulate what will happen
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config;
  },
  (error) => Promise.reject(error)
)

export type ApiError = {
  message: string
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "/sign-in"
      return new Promise(() => {});
    }

    const normalizedError: ApiError = {
      message: 'Something went wrong.'
    }

    if (error.response?.data?.message) {
      normalizedError.message = error.response.data.message;
    } else if (typeof error.response?.data === 'string') {
      normalizedError.message = error.response.data;
    } else if (error.message) {
      normalizedError.message = error.message;
    }

    return Promise.reject(normalizedError)
  }
)

export default apiClient