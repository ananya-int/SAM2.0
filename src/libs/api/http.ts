import axios, { AxiosResponse } from "axios";
//import { getSession } from "libs/cognito";
import { AxiosError } from "axios";
const BASE_URL = import.meta.env.VITE_REACT_APP_BASE_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  async (config) => {
    /* const userSession = await getSession();
    const getIdTokenResponse = userSession?.getIdToken();
    const idToken = getIdTokenResponse?.getJwtToken();
    if(idToken) {
      config.headers.Authorization = `Bearer ${idToken}`;
    } */
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    return Promise.reject(error as AxiosError);
  },
);

export default axiosInstance;
