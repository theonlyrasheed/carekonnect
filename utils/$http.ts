import axios, {
  AxiosResponse,
  AxiosRequestConfig,
  AxiosResponseHeaders,
  AxiosError,
  Axios,
} from "axios";
import { getUser, getAuthToken } from "@/store/user";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import Toast from "react-native-toast-message";
import { loader } from "@/libs/loader";
import { trackError } from "@/services/mixpanel";
import { getLocation } from "@/store/location";
import $http from "@/services/$http";
import { logout } from "./auth";
const MAX_RETRIES = 4;

export const requestInterceptor = async (config: AxiosRequestConfig & any) => {
  try {
    if (config.method !== "get" && config.method !== "delete") {
      if (config.data) {
        config.data = { ...(config?.data ?? {}) };
      }
      // @ts-ignore
      config.body = config.data;
    }

    if (["get", "head"].includes(config?.method!.toLowerCase())) {
      Reflect.deleteProperty(config, "body");
    }

    if (!config.timeout && config.method === "get") {
      config.timeout = 3000; // timeout after 3 seconds of no response
    }
    if (!config.headers?.["authorization"]) {
      const accessToken = await getAuthToken();
      if (config.headers?.set) {
        // @ts-ignore
        config.headers?.set("Authorization", "Bearer " + accessToken?.token);
      } else {
        config.headers!["authorization"] = `Bearer ${accessToken?.token}`;
      }
    }

    if (
      !config.headers?.["X-User-Latitude"] ||
      !config.headers?.["X-User-Longitude"]
    ) {
      const location = await getLocation();
      if (config?.headers?.set) {
        config.headers?.set("X-User-Latitude", location?.latitude);
        config.headers?.set("X-User-Longitude", location?.longitude);
      } else {
        config.headers!["X-User-Latitude"] = location?.latitude;
        config.headers!["X-User-Longitude"] = location?.longitude;
      }
    }

    if (!config.headers?.["x-tenant-domain"]) {
      if (config?.headers?.set) {
        // config.headers?.set(
        //   "x-tenant-domain",
        //   "care-providers.azurewebsites.net"
        // );
        config.headers?.set("x-tenant-domain", "localhost:9003");
      } else {
        // config.headers!["x-tenant-domain"] = "care-providers.azurewebsites.net";
        config.headers!["x-tenant-domain"] = "localhost:9003";
      }
    }

    if (config.headers?.get?.("loader") || loader.withHttp) {
      const loaderId = Date.now() + "--" + Math.random();
      if (config.headers?.set) {
        config.headers.set("loader-id", loaderId);
      }
      loader.show(loaderId);
    }
  } catch (e) {
    console.table({ error: e, code: "Interceptor handler" });
  }
  return config;
};

export const responseErrorInterceptor =
  ($http: Axios) => async (axiosResponse: AxiosResponseHeaders) => {
    const response = axiosResponse?.response || axiosResponse;
    // loader screen
    const loaderId = axiosResponse?.config?.headers?.get?.(
      "loader-id"
    ) as string;
    loader.hide(loaderId);
    loader.noHttp();

    // analytics
    trackError("axios-error", {
      json: axiosResponse.toJSON(),
      message: response?.data?.message || axiosResponse.message,
    });

    if (response?.status === 401) {
      logout();
    }
    // If no config or retry attempts exceeded, reject
    if (
      !axiosResponse.config ||
      axiosResponse?.config._retryCount >= MAX_RETRIES
    ) {
      throw response?.data ?? axiosResponse;
    }

    // Check if the error is a network error
    if (
      (!response?.data && response.message === "Network Error") ||
      !response.status
    ) {
      axiosResponse.config._retryCount =
        (axiosResponse.config._retryCount || 0) + 1;
      const delay = 1000 * Math.pow(2, axiosResponse.config._retryCount); // Exponential backoff

      trackError("Network error", {
        config: axiosResponse.config,
        message: `Retrying request... Attempt ${axiosResponse.config._retryCount}`,
      });

      await new Promise((resolve) => setTimeout(resolve, delay));
      return axios(axiosResponse.config); // Retry the request
    }

    throw response?.data ?? axiosResponse;
  };

export const getHttpErrorMessage = (error: any) => {
  return (
    error?.response?.data?.errors?.[0]?.message ??
    error?.response?.data?.message ??
    error?.message ??
    "Something went wrong"
  );
};
