import axios from "axios";

const api = axios.create({
  baseURL: "https://reqres.in/api",
});

api.interceptors.request.use((config) => {
  config.headers["x-api-key"] =
    "free_user_3G5YUeaI4bMQJPy1R9yDpiVyzbf";

  return config;
});

export default api;