import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `https://scholarship-budge-server.vercel.app/`,
});

const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
