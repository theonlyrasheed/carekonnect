import { AxiosRequestConfig } from "axios";
import $http from "./$http";

export default class ApiService {
  baseURL = $http.defaults.baseURL;
  $http = $http;
  async headers() {
    return {};
  }
  static async get<T>(
    url: string,
    params?: Record<string, any>,
    useAxios?: boolean,
  ): Promise<T | null> {
    try {
      const response = await $http.get(url, { params });
      if (response.status !== 200) {
        if (useAxios) {
          return response;
        }
        throw new Error(`Failed to fetch data from ${url}`);
      }
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async post<T>(url: string, data: object): Promise<T | null> {
    try {
      console.log("POST", url, data);
      const response = await $http.post(url, data);
      console.log("response: ", response);
      if (response.status !== 200 && response.status !== 201) {
        throw new Error(`Failed to post data to ${url}`);
      }
      console.log("response", response.data);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async put<T>(
    url: string,
    data: object,
    config?: AxiosRequestConfig,
  ): Promise<T | null> {
    try {
      const response = await $http.put(url, data, config && config);
      if (response.status !== 200) {
        throw new Error(`Failed to update data at ${url}`);
      }
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch<T>(url: string, data: object): Promise<T | null> {
    try {
      const response = await $http.patch(url, data);
      if (response.status !== 200) {
        throw new Error(`Failed to update data at ${url}`);
      }
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete<T>(url: string): Promise<T | null> {
    try {
      const response = await $http.delete(url);
      if (response.status !== 200) {
        throw new Error(`Failed to delete data from ${url}`);
      }
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async formData<T>(
    method: "POST" | "UPDATE",
    url: string,
    data: FormData,
  ): Promise<T | null> {
    try {
      const response = await $http({
        method,
        url,
        data,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.status !== 200) {
        throw new Error(`Failed to ${method} data to ${url}`);
      }
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }
}
