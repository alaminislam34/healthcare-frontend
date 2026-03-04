import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "NEXT_PUBLIC_API_BASE_URL is not defined in the environment variables",
  );
}

const axiosInstance = () => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  });
  return instance;
};

export interface IHttpOptions {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

const httpGet = async (endpoint: string, options: IHttpOptions = {}) => {
  try {
    const instance = axiosInstance();
    const response = await instance.get(endpoint, {
      params: options?.params,
      headers: options?.headers,
    });
    return response.data;
  } catch (error) {
    console.log(` Error in GET ${endpoint}:`, error);
    throw error;
  }
};

const httpPost = async (
  endpoint: string,
  data: Record<string, unknown>,
  options: IHttpOptions = {},
) => {
  try {
    const instance = axiosInstance();
    const response = await instance.post(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });
    return response.data;
  } catch (error) {
    console.log(` Error in POST ${endpoint}:`, error);
    throw error;
  }
};

const httpPut = async (
  endpoint: string,
  data: Record<string, unknown>,
  options: IHttpOptions = {},
) => {
  try {
    const instance = axiosInstance();
    const response = await instance.put(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });
    return response.data;
  } catch (error) {
    console.log(` Error in PUT ${endpoint}:`, error);
    throw error;
  }
};

const httpPatch = async (
  endpoint: string,
  data: Record<string, unknown>,
  options: IHttpOptions = {},
) => {
  try {
    const instance = axiosInstance();
    const response = await instance.patch(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });
    return response.data;
  } catch (error) {
    console.log(` Error in PATCH ${endpoint}:`, error);
    throw error;
  }
};

const httpDelete = async (endpoint: string, options: IHttpOptions = {}) => {
  try {
    const instance = axiosInstance();
    const response = await instance.delete(endpoint, {
      params: options?.params,
      headers: options?.headers,
    });
    return response.data;
  } catch (error) {
    console.log(` Error in DELETE ${endpoint}:`, error);
    throw error;
  }
};

export const httpClient = {
  get: httpGet,
  post: httpPost,
  put: httpPut,
  patch: httpPatch,
  delete: httpDelete,
};
