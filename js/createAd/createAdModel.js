import { apiClient } from '../apiClient/apiClient.js';

export const createAd = async (adData) => {
  const token = localStorage.getItem('token');

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(adData)
  };

  return await apiClient('http://localhost:8000/api/ads', options);
};