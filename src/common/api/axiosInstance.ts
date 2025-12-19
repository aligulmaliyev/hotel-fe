import { BASE_URL } from "@/constants/api";
import { ACCESS_TOKEN_KEY, USER_KEY } from "@/constants/auth";
import axios from "axios";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    console.log("[API ERROR]", { status, url });

    if (status === 401) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(USER_KEY); 
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }

    if (status === 403) {
      window.dispatchEvent(
        new CustomEvent("auth:forbidden", { detail: { url } })
      );
    }

    return Promise.reject(error);
  }
);


export default api;
