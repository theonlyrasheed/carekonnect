import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { requestInterceptor, responseErrorInterceptor } from "../utils/$http";
import env from "@/env";
import { loader } from "@/libs/loader";

const cacheSetup = (axiosConfig: AxiosRequestConfig) => {
  const $axios = axios.create(axiosConfig);
  // $axios.header = ()=>{
  //   {
  //     headers: { loader: "true" },
  //   }
  // }
  return {
    $http: $axios,
    $axios,
  };
};
console.log(env.BASE_API_URL, "env.BASE_API_URL");

export const { $http, $axios } = cacheSetup({
  // baseURL: env.BASE_API_URL,
  baseURL: "https://api.carekonnect.hexifysolutions.com/v1",
  // baseURL: "http://care-api.azurewebsites.net/v1/",
  // baseURL: "http://localhost:9002/v1",
  // baseURL: "carekonnect-web.azurewebsites.net/v1",
  headers: {
    requestSession: JSON.stringify({
      processId: Date.now(),
      userSystemId: Date.now(),
    }),
  },
  timeout: 10000000,
});

export const Axios = axios;

$http.interceptors.request.use(requestInterceptor as any);

$http.interceptors.response.use((res) => {
  // loader screen
  const loaderId = res?.config?.headers?.get?.("loader-id") as string;
  loader.hide(loaderId);
  return res;
}, responseErrorInterceptor($http));

export default $http;
