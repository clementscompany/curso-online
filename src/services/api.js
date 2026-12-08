import axios, { AxiosError } from 'axios';
import { storage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/utils/constants';
import handleRequest from './mockServer';

/**
 * The application consumes a single axios instance.
 * When VITE_API_URL is provided the real backend is used; otherwise a bundled
 * in-memory adapter serves the same contract so the platform runs offline.
 */
const baseURL = import.meta.env.VITE_API_URL || '/api';
const useMockAdapter = !import.meta.env.VITE_API_URL;

const mockAdapter = async (config) => {
  const result = await handleRequest({
    method: config.method ?? 'get',
    url: config.url ?? '/',
    params: config.params,
    body: typeof config.data === 'string' ? JSON.parse(config.data) : config.data,
  });

  if (result.error) {
    const response = {
      data: { message: result.error.message },
      status: result.error.status,
      statusText: 'Mock Error',
      headers: {},
      config,
      request: {},
    };
    throw new AxiosError(result.error.message, String(result.error.status), config, {}, response);
  }

  return {
    data: result.data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: {},
  };
};

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
  ...(useMockAdapter ? { adapter: mockAdapter } : {}),
});

api.interceptors.request.use((config) => {
  const token = storage.get(STORAGE_KEYS.token);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      storage.remove(STORAGE_KEYS.token);
    }
    const message =
      error?.response?.data?.message ?? error?.message ?? 'Nao foi possivel comunicar com o servidor.';
    return Promise.reject(new Error(message));
  },
);

export default api;
