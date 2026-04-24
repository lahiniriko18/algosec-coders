import axios from "axios";
import interceptor from "./Interceptor";

const baseURL = import.meta.env.VITE_API_BACKEND_URL;

console.log("VITE_API_BACKEND_URL =", baseURL);

if (!baseURL) {
  throw new Error(
    "VITE_API_BACKEND_URL est undefined. Vérifie le fichier .env et redémarre Vite.",
  );
}

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

interceptor(api);

export default api;
