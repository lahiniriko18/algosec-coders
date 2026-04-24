import type {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import type { ApiError } from "../utils/types";
export default function interceptor(api: AxiosInstance) {
  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem("access");
      if (token) {
        if (config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  api.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error: AxiosError<ApiError>) => {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      switch (status) {
        case 401:
          console.log("Non autorisé !");
          localStorage.removeItem("token");
          window.location.href = "/login";
          break;

        case 403:
          console.log("Accès interdit !");
          break;

        case 404:
          console.log("Ressource non trouvée !");
          break;

        case 500:
          console.log("Erreur serveur !");
          break;

        default:
          console.log("Erreur inconnue :", message);
          break;
      }

      return Promise.reject(error);
    },
  );
}
