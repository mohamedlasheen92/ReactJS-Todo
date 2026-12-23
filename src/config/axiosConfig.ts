import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://strapi-todo-production-c5738523.up.railway.app",
  timeout: 1000,
});

export default axiosInstance;
