/** @format */

import axios from 'axios';
import queryString from 'query-string';


/**
 *
 * This module sets up a customized Axios client for making HTTP requests.
 * Features:
 * - Uses query-string for serializing query parameters.
 * - Automatically attaches JWT access token from localStorage to Authorization header.
 * - Handles response formatting and error extraction.
 *
 * Usage:
 *   import axiosClient from './apis/axiosClient';
 *   axiosClient.get('/endpoint');
 *
 * Guidelines:
 * 1. Store your JWT access token in localStorage under the key 'accessToken'.
 * 2. Use axiosClient for all API requests to ensure consistent headers and error handling.
 * 3. The response interceptor returns only the 'data' property from the API response.
 * 4. Errors are returned as rejected Promises with the error message.
 * 5. You can customize the baseURL by uncommenting and editing the baseURL property.
 */

// const axiosClient = axios.create({
// 	// baseURL: 'http://192.168.1.42:3001', // base url server
// 	paramsSerializer: (params) => queryString.stringify(params),
// });

// axiosClient.interceptors.request.use(async (config: any) => {
// 	const accesstoken = localStorage.getItem('accessToken');

// 	// console.log(accesstoken);
// 	config.headers = {
// 		Authorization: accesstoken ? `Bearer ${accesstoken}` : '',
// 		Accept: 'application/json',
// 		...config.headers,
// 	};
// 	config.data;
// 	return config;
// });


// const axiosClient = axios.create({
// 	baseURL: 'http://localhost:8080',
// 	paramsSerializer: (params) => queryString.stringify(params),
// 	withCredentials: true,
// });

// axiosClient.interceptors.request.use(async (config: any) => {
// 	config.headers = {
// 		Accept: 'application/json',
// 		...config.headers,
// 	};
// 	return config;
// });

// axiosClient.interceptors.response.use(
// 	(res) => {
// 		if (res.data && res.status >= 200 && res.status < 300) {
// 			return res.data.result;
// 		} else {
// 			return Promise.reject(res.data);
// 		}
// 	},
// 	async (error) => {
// 		const originalRequest = error.config;

// 		// Handle 401 Unauthorized - but only for non-auth endpoints
// 		const isAuthEndpoint = originalRequest.url?.includes('/auth/');

// 		if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
// 			originalRequest._retry = true;
// 			try {
// 				// Call refresh endpoint - cookie is sent automatically due to withCredentials
// 				await axiosClient.post('/auth/refresh');
// 				// Retry original request
// 				return axiosClient(originalRequest);
// 			} catch (refreshError) {
// 				// If refresh fails, reject the original request
// 				return Promise.reject(refreshError);
// 			}
// 		}

// 		const { response } = error;
// 		return Promise.reject(response?.data?.message || "Something went wrong");
// 	}
// );


let isLoggingOut = false;

export const setLoggingOut = (value: boolean) => {
  isLoggingOut = value;
};

const axiosClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  paramsSerializer: (params) => queryString.stringify(params),
  withCredentials: true,
});

axiosClient.interceptors.request.use((config: any) => {
  config.headers = {
    Accept: 'application/json',
    ...config.headers,
  };
  config.withCredentials = true;
  return config;
});

axiosClient.interceptors.response.use(
  (res) => {
    if (res.data && res.status >= 200 && res.status < 300) {
      return res.data;
    }
    return Promise.reject(res.data);
  },
  async (error) => {
    const originalRequest = error.config;
    const isAuthEndpoint = originalRequest.url?.includes('/auth/');

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isAuthEndpoint &&
      !isLoggingOut
    ) {
      originalRequest._retry = true;
      try {
        await axiosClient.post('/auth/refresh');
        return axiosClient(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(
      error.response?.data?.message || 'Something went wrong'
    );
  }
);

export default axiosClient;