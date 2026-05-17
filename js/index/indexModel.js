import { apiClient } from '../apiClient/apiClient.js';

export const getAds = async () => {
  return await apiClient('http://localhost:8000/api/ads');
};