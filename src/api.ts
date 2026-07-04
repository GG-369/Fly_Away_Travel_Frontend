import axios from "axios";
import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { getToken } from "./utils/storage";

const api: AxiosInstance = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken();

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

export default api;