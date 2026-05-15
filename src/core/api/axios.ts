import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../constants";
import { getAuthTokenForApi, notifyUnauthorizedFromApi } from "./authBridge";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 20_000,
});

api.interceptors.request.use((config) => {
  const token = getAuthTokenForApi();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;
    if (status === 401) {
      await notifyUnauthorizedFromApi();
    }
    return Promise.reject(error);
  }
);
